# /// script
# requires-python = ">=3.10,<3.13"
# dependencies = ["opencv-python-headless>=4.8", "numpy", "onnxruntime>=1.17"]
# ///
"""Footage finishing for talking-head clips, after the colour grade: skin retouch, and optionally a new background.

    uv run engine/retouch.py <graded video> <out.mp4> [--audio <clip with the voice>] [--backdrop <image>] [--only 16.3-20.7,21.2-27.9] [--track face.json]
    uv run engine/retouch.py <graded video> --still 18.5 --out check.jpg [--backdrop <image>] [--mask]    # one frame, before | after

Skin: a face detector (YuNet, 5 points) places a skin mask: a face ellipse minus the eyes and the mouth; hair, brows, beard, glasses
and anything else that is not skin-coloured fall out by colour. Inside it each channel is split into grain (pores, kept), spots
(blemishes, taken out) and the surface under them (blotches evened a little), so it does not look like a blur filter.
Background: Robust Video Matting cuts the speaker out and puts him over the backdrop image (scaled to cover the frame).
`--only` limits the work to the source seconds that are used in the ad (the cuts of config.mjs); other frames pass through untouched.
`--track` writes the nose position and eye distance per frame (for `face`, `modes` and `pans` in config.mjs).
"""
import argparse, json, os, subprocess, sys, urllib.request

import cv2
import numpy as np

p = argparse.ArgumentParser()
p.add_argument("video")
p.add_argument("out", nargs="?")
p.add_argument("--audio")
p.add_argument("--strength", type=float, default=1.0, help="skin retouch strength, 0 turns it off")
p.add_argument("--backdrop", help="image to put behind the speaker")
p.add_argument("--backdrop-gain", type=float, default=1.0, help="brightness of the backdrop (below 1 = darker)")
p.add_argument("--match", type=float, default=0.7, help="how far the backdrop and the speaker are colour-matched to each other (0 = not at all)")
p.add_argument("--balance", help="six numbers from another run's 'colour match' line (backdrop gains, room tint), to match footage processed separately")
p.add_argument("--only", help="source-second ranges to process, e.g. 16.3-20.7,21.2-27.9")
p.add_argument("--track")
p.add_argument("--still", type=float)
p.add_argument("--out", dest="still_out", default="retouch.jpg")
p.add_argument("--crf", default="15")
p.add_argument("--threads", type=int, default=0)
p.add_argument("--mask", action="store_true", help="with --still: show the skin mask instead of the result")
a = p.parse_args()

CACHE = os.path.expanduser("~/.cache/reels-ads")


def model(name, url):
    path = os.path.join(CACHE, name)
    if not os.path.exists(path):
        os.makedirs(CACHE, exist_ok=True)
        urllib.request.urlretrieve(url, path)
    return path


MODEL = model("yunet.onnx", "https://github.com/opencv/opencv_zoo/raw/main/models/face_detection_yunet/face_detection_yunet_2023mar.onnx")
RE, LE, NOSE, MR, ML = range(5)  # the detector's points: right eye, left eye, nose tip, mouth corners (the person's right and left)


def probe(path):
    s = json.loads(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,nb_frames", "-of", "json", path], capture_output=True, text=True, check=True).stdout)["streams"][0]
    return int(s["width"]), int(s["height"]), int(s.get("nb_frames") or 0)


def blur(x, sigma):
    return cv2.GaussianBlur(x, (0, 0), sigma, borderType=cv2.BORDER_REFLECT)


def smooth(x, lo, hi):
    t = np.clip((x - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


T_DARK, T_RED, T_LIGHT = (1.1, 2.8), (0.8, 2.0), (2.6, 5.0)  # how far a spot must stand out from the skin surface to count as a blemish (Lab units: starts, full)
K_TEX = (0.3, 0.6, 0.5)  # how much of the remaining texture is still taken out, for lightness and the two colour channels


def retouch(img, pts, k, show_mask=False):
    """img: HxWx3 float32 RGB 0..1 (display-referred). pts: the 5 face points in pixels. Returns the retouched image."""
    H, W = img.shape[:2]
    eyes, mouth = (pts[RE] + pts[LE]) / 2, (pts[MR] + pts[ML]) / 2
    seen = float(np.linalg.norm(pts[LE] - pts[RE]))
    # eye distance in pixels: every size below scales with it. When the head turns the eyes come closer in the picture while the face
    # stays as large, so the eye-to-mouth distance (1.07 eye distances on a face seen from the front) sets a floor.
    iod = max(seen, float(np.linalg.norm(mouth - eyes)) / 1.07)
    fw = 2.25 * iod  # about the width of the face
    ang = float(np.degrees(np.arctan2(*(pts[LE] - pts[RE])[::-1])))
    down = (mouth - eyes) / max(1.0, float(np.linalg.norm(mouth - eyes)))
    across = (pts[LE] - pts[RE]) / max(1.0, seen)
    turn = across * float(np.clip((pts[NOSE] - eyes) @ across, -0.5 * iod, 0.5 * iod))  # the nose leads a turn: the cheek that comes into view is on the other side
    top, chin = eyes - turn - down * 1.25 * iod, mouth - turn + down * 0.78 * iod  # hairline to chin
    c, ry, rx = (top + chin) / 2, float(np.linalg.norm(chin - top)) / 2, 1.22 * iod
    pad = int(max(rx, ry) + fw * 0.1)
    x0, y0 = np.maximum((c - pad).astype(int), 0)
    x1, y1 = np.minimum((c + pad).astype(int), [W, H])
    if x1 - x0 < 40 or y1 - y0 < 40: return img
    roi = img[y0:y1, x0:x1]
    off = np.array([x0, y0], np.float32)
    ell = lambda m, centre, axes, val: cv2.ellipse(m, tuple(np.round(centre - off).astype(int).tolist()), tuple(int(round(v)) for v in axes), ang, 0, 360, val, -1)

    geo = np.zeros(roi.shape[:2], np.uint8)
    ell(geo, c, (rx, ry), 255)
    for e in (pts[RE], pts[LE]): ell(geo, e - down * 0.04 * iod, (0.33 * iod, 0.2 * iod), 0)  # the eyes (brows and glasses drop out by colour)
    mw = float(np.linalg.norm(pts[ML] - pts[MR]))
    ell(geo, mouth + down * 0.02 * iod, (0.66 * mw, 0.36 * mw), 0)  # the lips
    geo = blur(geo.astype(np.float32) / 255, fw * 0.02)

    lab = cv2.cvtColor(roi, cv2.COLOR_RGB2Lab)  # L 0..100, a/b about -127..127
    L, A, B = lab[..., 0], lab[..., 1], lab[..., 2]
    ref = np.zeros(roi.shape[:2], np.uint8)  # reference skin: the cheeks and the nose bridge, never hair or beard
    ell(ref, eyes - turn + down * 0.62 * iod, (0.85 * iod, 0.22 * iod), 255)
    core = (ref > 0) & (geo > 0.9)
    if core.sum() < 200: return img
    Am, Bm = float(np.median(A[core])), float(np.median(B[core]))
    Cm, hm = float(np.hypot(Am, Bm)), float(np.arctan2(Bm, Am))
    # skin by colour, in light and in shade: its hue, some colour, not black. Hair, brows, glasses frames, the shirt and the wall drop out.
    C = np.hypot(A, B)
    dh = np.abs(np.angle(np.exp(1j * (np.arctan2(B, A) - hm))))
    col = (1 - smooth(dh, 0.38, 0.62)) * smooth(C, 0.38 * Cm, 0.6 * Cm) * (1 - smooth(C, 1.9 * Cm, 2.5 * Cm)) * smooth(L, 12, 22)
    # beard and stubble: many pixels darker than their surroundings close together (a blemish is one dark spot on its own)
    hairs = smooth(blur(L, fw * 0.03) - L, 3.5, 8.0)
    yy, xx = np.mgrid[0:roi.shape[0], 0:roi.shape[1]].astype(np.float32)
    above = -((xx + x0 - eyes[0]) * down[0] + (yy + y0 - eyes[1]) * down[1]) / iod  # eye distances above the eye line
    brow = smooth(above, 0.36, 0.52)  # 1 on the forehead, 0 from the brows down
    col *= 1 - smooth(blur(hairs, fw * 0.03), 0.1, 0.24) * (1 - brow)  # no beard on the forehead: a dark spot there is a blemish, not stubble
    # an inflamed spot is too red to pass as skin colour and would be left alone: small red islands count as skin (large red areas, the lips' edge, do not)
    red = smooth(A - Am, 5, 10) * smooth(L, 18, 28)
    kr = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (int(fw * 0.045) | 1,) * 2)
    col = np.maximum(col, np.clip(red - cv2.dilate(cv2.erode(red, kr), kr), 0, 1) * smooth(blur(col, fw * 0.03), 0.35, 0.6))
    w = geo * col
    if show_mask:
        res = img.copy(); res[y0:y1, x0:x1] = roi * (1 - 0.6 * w[..., None]) + np.array([0, 1, 0], np.float32) * 0.6 * w[..., None]
        return res
    wn = np.maximum(w, 1e-4)

    def nb(x, sigma):  # blur that only averages skin, so hair and glasses never bleed into it
        return blur(x * wn, sigma) / blur(wn, sigma)

    # Three layers per channel: grain (pores, kept), spots (anything smaller than the median window: blemishes, taken out),
    # and the surface under them (the median keeps real edges such as the side of the nose), whose blotches are evened a little.
    # The forehead is plain skin with nothing to protect, so there a second, wider median also takes out the raised blemishes
    # that are larger than the first window.
    ks, ks2 = int(fw * 0.05) | 1, int(fw * 0.12) | 1
    s_grain, s_big = max(0.9, fw * 0.0021), fw * 0.045
    lay = []
    for ch, lo, hi in ((L, 0, 100), (A, -128, 127), (B, -128, 127)):
        fill = ch * w + nb(ch, s_big) * (1 - w)  # what is not skin is filled with nearby skin before the median looks at it
        q = np.clip((fill - lo) * (255 / (hi - lo)), 0, 255)
        med = cv2.medianBlur((q + 0.5).astype(np.uint8), ks)
        surf = blur(med.astype(np.float32), 1.6) * ((hi - lo) / 255) + lo
        wide = blur(cv2.medianBlur(med, ks2).astype(np.float32), 3.0) * ((hi - lo) / 255) + lo
        surf = surf + (wide - surf) * brow
        soft = blur(fill, s_grain)
        lay.append((ch - soft, soft - surf, surf))
    # A blemish stands out from the surface: clearly darker, clearly redder, or a hard bright bump. Skin texture (pores, fine lines,
    # the soft shading of the forehead) deviates only a little, and most of it stays, or the face turns to wax.
    dL, dA = lay[0][1], lay[1][1]
    mark = np.maximum(np.maximum(smooth(-dL, T_DARK[0], T_DARK[1]), smooth(dA, T_RED[0], T_RED[1])), smooth(dL, T_LIGHT[0], T_LIGHT[1]))
    mark = smooth(blur(cv2.dilate(mark, np.ones((int(fw * 0.012) | 1,) * 2, np.uint8)), fw * 0.008), 0.1, 0.6)
    out = []
    for (grain, spots, surf), k_spot, k_tex, k_blotch in zip(lay, (0.9, 0.96, 0.9), K_TEX, (0.3, 0.6, 0.5)):
        broad = nb(surf, s_big)
        out.append(broad + (surf - broad) * (1 - k_blotch * k) + spots * (1 - k * (k_tex + (k_spot - k_tex) * mark)) + grain)
    rgb = cv2.cvtColor(np.stack(out, -1).astype(np.float32), cv2.COLOR_Lab2RGB)
    alpha = blur(w, fw * 0.006)[..., None]
    res = img.copy()
    res[y0:y1, x0:x1] = roi * (1 - alpha) + np.clip(rgb, 0, 1) * alpha
    return res


W, H, N = probe(a.video)
DW = 640; DH = round(H * DW / W)  # the face is found on a small copy
det = cv2.FaceDetectorYN.create(MODEL, "", (DW, DH), 0.6, 0.3, 50)


def landmarks(frame8):
    _, faces = det.detect(cv2.cvtColor(cv2.resize(frame8, (DW, DH), interpolation=cv2.INTER_AREA), cv2.COLOR_RGB2BGR))
    if faces is None or not len(faces): return None
    f = max(faces, key=lambda r: r[2] * r[3])
    return f[4:14].reshape(5, 2).astype(np.float32) * (W / DW)


class Matte:
    """Robust Video Matting on a 720p copy. Keeps its memory from frame to frame, so feed it consecutive frames and reset() at a jump."""
    MW = 1280

    def __init__(self, backdrop, gain):
        import onnxruntime as ort
        so = ort.SessionOptions()
        if a.threads: so.intra_op_num_threads = a.threads
        self.net = ort.InferenceSession(model("rvm_mobilenetv3_fp32.onnx", "https://github.com/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_mobilenetv3_fp32.onnx"), so, providers=["CPUExecutionProvider"])
        self.size = (self.MW, round(H * self.MW / W))
        bg = cv2.imread(backdrop)
        if bg is None: sys.exit(f"cannot read the backdrop {backdrop}")
        k = max(W / bg.shape[1], H / bg.shape[0])  # cover the frame, centred
        bg = cv2.resize(bg, (round(bg.shape[1] * k), round(bg.shape[0] * k)), interpolation=cv2.INTER_LANCZOS4 if k > 1 else cv2.INTER_AREA)
        y, x = (bg.shape[0] - H) // 2, (bg.shape[1] - W) // 2
        self.bg0 = cv2.cvtColor(bg[y:y + H, x:x + W], cv2.COLOR_BGR2RGB).astype(np.float32) * (gain / 255)
        self.bg = None
        self.reset()

    def balance(self, img, al):
        """Once, from the first frame: bring the backdrop and the speaker toward each other so he does not look pasted on.
        The backdrop's light is pulled toward the colour of his light and its brightness under his; his shadows take a little
        of the room's colour (see `over`). Measured in linear light, applied as gains on the display values."""
        lin = lambda x: np.power(np.clip(x, 0, 1), 2.2)
        lum = lambda c: float(c @ np.array([0.2126, 0.7152, 0.0722]))
        small = lambda x: cv2.resize(x, (640, round(640 * H / W)), interpolation=cv2.INTER_AREA)
        subj = lin(small(img)[small(al) > 0.9])
        Y, sat = subj @ np.array([0.2126, 0.7152, 0.0722]), subj.max(1) - subj.min(1)
        white = subj[(Y > np.quantile(Y, 0.8)) & (sat < 0.3 * subj.max(1))]  # his brightest colourless area: the shirt shows the colour of his light
        sub_w, sub_m = (white if len(white) > 50 else subj).mean(0), subj.mean(0)
        P = lin(small(self.bg0)).reshape(-1, 3)
        Yp, satp = P @ np.array([0.2126, 0.7152, 0.0722]), (P.max(1) - P.min(1)) / (P.max(1) + 1e-4)
        walls = P[(Yp > np.quantile(Yp, 0.45)) & (Yp < np.quantile(Yp, 0.92)) & (satp < np.quantile(satp, 0.5))]  # lit plain surfaces, not the lamps themselves
        plate_w, plate_m = walls.mean(0), P.mean(0)
        wb = np.clip(((sub_w / lum(sub_w)) / (plate_w / lum(plate_w))) ** a.match, 0.82, 1.22)  # the room's light toward the colour of his light, never a recolour
        wb = wb / lum(wb)
        r = lum(plate_m * wb) / lum(sub_m)
        gain = (float(np.clip(r, 0.42, 0.62)) / r) ** a.match  # the room a little under him in brightness, never black
        given = [float(v) for v in a.balance.replace(",", " ").split()] if a.balance else None
        if given: wb, gain = np.array(given[:3]), 1.0
        self.bg = np.clip(self.bg0 * np.power(wb * gain, 1 / 2.2).astype(np.float32), 0, 1)
        amb = plate_m * wb * gain
        self.tint = np.power((amb / lum(amb)) / (sub_w / lum(sub_w)), 1 / 2.2).astype(np.float32)  # the room's colour relative to his light
        if given: self.tint = np.array(given[3:], np.float32)
        self.wrap = cv2.resize(blur(small(self.bg), 12), (W, H), interpolation=cv2.INTER_LINEAR)
        print(f"colour match: backdrop gains {np.round(wb * gain, 3).tolist()}, room tint on the speaker's shadows {np.round(self.tint, 3).tolist()}", flush=True)

    def reset(self):
        self.rec = [np.zeros((1, 1, 1, 1), np.float32)] * 4

    def alpha(self, frame8, pts=None):
        small = cv2.resize(frame8, self.size, interpolation=cv2.INTER_AREA)
        src = (small.astype(np.float32) / 255).transpose(2, 0, 1)[None]
        fgr, pha, *self.rec = self.net.run(None, {"src": src, "r1i": self.rec[0], "r2i": self.rec[1], "r3i": self.rec[2], "r4i": self.rec[3], "downsample_ratio": np.array([0.4], np.float32)})
        al = pha[0, 0]
        # Holes inside the body are closed: small ones anywhere (a blurred hand over the shirt), and a larger dark one on the chest
        # (the model sometimes drops the microphone he holds there). Real gaps are open to the outside, or show the light wall.
        k = self.size[0] / W
        if pts is not None: al = np.maximum(al, self.held(small, al, pts * k))
        n, lab, st, cen = cv2.connectedComponentsWithStats((al < 0.8).astype(np.uint8), connectivity=4)
        for j in range(1, n):
            x, y, w, h, area = st[j]
            if x == 0 or y == 0 or x + w >= al.shape[1]: continue  # open to the top or the sides (the bottom edge is his body)
            fill = area < 0.004 * al.size and y + h < al.shape[0]
            if not fill and pts is not None and area < 0.03 * al.size:
                iod = float(np.linalg.norm(pts[LE] - pts[RE])) * k
                on_chest = abs(cen[j][0] - pts[NOSE][0] * k) < 1.6 * iod and cen[j][1] > (pts[MR][1] + pts[ML][1]) / 2 * k
                fill = on_chest and float(small[lab == j].mean()) < 125
            if fill: al = np.maximum(al, cv2.dilate((lab == j).astype(np.uint8), np.ones((5, 5), np.uint8)).astype(np.float32))
        return al, fgr[0].transpose(1, 2, 0)

    def held(self, small, al, pts):
        """The microphone in his hand: a grey fur ball, which the model drops whenever it leaves his outline or sits in front of the shirt.
        Found by what it is: neutral grey (the wall, the shirt and skin are all warmer or lighter), compact, about half a face wide,
        below the eyes, near the chest, touching him, and furry or fully colourless. Returns a matte of it."""
        eyes, mouth = (pts[RE] + pts[LE]) / 2, (pts[MR] + pts[ML]) / 2
        iod = max(float(np.linalg.norm(pts[LE] - pts[RE])), float(np.linalg.norm(mouth - eyes)) / 1.07)
        b = blur(small.astype(np.float32) / 255, max(2.0, 0.045 * iod))
        lum, sat = b.mean(2), b.max(2) - b.min(2)
        grey = ((lum > 0.2) & (lum < 0.6) & (sat < 0.068)).astype(np.uint8)
        grey = cv2.morphologyEx(grey, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (int(0.16 * iod) | 1,) * 2))
        n, lab, st, cen = cv2.connectedComponentsWithStats(grey, connectivity=8)
        out = np.zeros(al.shape, np.float32)
        body = al > 0.6
        fine = blur(small.astype(np.float32) / 255, 1.2)
        fl, fs = fine.mean(2), fine.max(2) - fine.min(2)
        fur = smooth(fl, 0.07, 0.13) * (1 - smooth(fl, 0.66, 0.76)) * (1 - smooth(fs, 0.09, 0.13))  # grey itself: not the black or the light wall behind its rim
        for j in range(1, n):
            x, y, w, h, area = st[j]
            d = 2 * np.sqrt(area / np.pi)
            if not 0.3 * iod < d < 1.5 * iod or area < 0.45 * w * h or not 0.4 < w / h < 2.5: continue
            if x == 0 or y == 0 or x + w >= al.shape[1]: continue
            if cen[j][1] < eyes[1] or abs(cen[j][0] - pts[NOSE][0]) > 3.2 * iod: continue
            m = (lab[y:y + h, x:x + w] == j).astype(np.uint8)
            pad = int(0.3 * iod)
            y0, y1, x0, x1 = max(0, y - pad), min(al.shape[0], y + h + pad), max(0, x - pad), min(al.shape[1], x + w + pad)
            ball = np.pad(m, ((y - y0, y1 - y - h), (x - x0, x1 - x - w)))
            near = cv2.dilate(ball, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * pad + 1,) * 2))
            if (body[y0:y1, x0:x1] & (near > 0)).sum() < 0.25 * area: continue  # not in his hand, not on him
            raw = small[y:y + h, x:x + w].astype(np.float32).mean(2) / 255
            flat = float(np.abs(raw - cv2.GaussianBlur(raw, (0, 0), 2))[m > 0].mean()) < 0.035
            if flat and float(sat[lab == j].mean()) > 0.046: continue  # smooth and faintly coloured: a chair back or a shadow, not fur
            grow = max(3, int(0.12 * iod)) | 1  # the blur above ate the rim of the ball
            rim = cv2.dilate(ball, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (grow, grow))).astype(np.float32)
            keep = np.maximum(ball, rim * fur[y0:y1, x0:x1])
            # its black stem, between the ball and his fingers: dark pixels in the gaps that closing the outline would fill
            solid = (body[y0:y1, x0:x1] | (keep > 0.5)).astype(np.uint8)
            gap = cv2.morphologyEx(solid, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (int(0.3 * iod) | 1,) * 2)) & (1 - solid) & (near > 0)
            gap[:max(0, int(cen[j][1]) - y0)] = 0  # the stem hangs below the ball
            keep = np.maximum(keep, gap * ((fl[y0:y1, x0:x1] < 0.22) & (fs[y0:y1, x0:x1] < 0.12)))
            out[y0:y1, x0:x1] = np.maximum(out[y0:y1, x0:x1], blur(keep.astype(np.float32), 1.2))
        return out

    def over(self, img, frame8, pts=None):
        al, fgr = self.alpha(frame8, pts)
        al = cv2.resize(al, (W, H), interpolation=cv2.INTER_CUBIC)
        al = np.clip((al - 0.14) / 0.8, 0, 1)  # pulled in a little: the outermost edge still carries the old wall
        if pts is not None:
            # the old wall seen through curls of dark hair stays in the matte as light specks: above the eyes, near the outline,
            # where the neighbourhood is dark hair, a bright colourless pixel is background
            y1 = int(min(H, max(8, (pts[RE][1] + pts[LE][1]) / 2)))
            top, at = img[:y1], al[:y1]
            lum, sat = top.mean(2), top.max(2) - top.min(2)
            r = max(3, int(np.linalg.norm(pts[LE] - pts[RE]) * 0.05)) | 1
            hair = cv2.blur(at * (lum < 0.3), (r, r)) / np.maximum(cv2.blur(at, (r, r)), 1e-3)
            edge = cv2.blur(1 - at, (4 * r + 1, 4 * r + 1))
            speck = smooth(lum, 0.36, 0.52) * (1 - smooth(sat, 0.12, 0.2)) * smooth(hair, 0.25, 0.45) * smooth(edge, 0.02, 0.08)
            al[:y1] = at * (1 - cv2.blur(speck, (3, 3)))
        if self.bg is None: self.balance(img, al)
        r = max(5, int(H * 0.012)) | 1
        rim = (cv2.blur(1 - al, (r, r)) * al)[..., None]  # just inside his outline
        al = al[..., None]
        fgr = cv2.resize(fgr, (W, H), interpolation=cv2.INTER_LINEAR)
        solid = smooth(al, 0.8, 0.995)  # inside the body the full-resolution picture; at the soft edge the model's own guess of the foreground colour
        fg = img * solid + fgr * (1 - solid)
        if a.match > 0:
            shade = np.power(1 - np.clip(fg.mean(2, keepdims=True), 0, 1), 1.3) * (0.45 * a.match)
            fg = fg * (1 + (self.tint - 1) * shade)  # his shadows and mid-tones take the room's colour, his highlights keep his light
            fg = fg + (self.wrap - fg) * (rim * 0.5 * a.match)  # the room's light wraps a little around his outline (more and the ears turn to glass)
        return fg * al + self.bg * (1 - al)


matte = Matte(a.backdrop, a.backdrop_gain) if a.backdrop else None

if a.still is not None:
    raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(a.still), "-i", a.video, "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb48le", "-"], capture_output=True, check=True).stdout
    f16 = np.frombuffer(raw, np.uint16).reshape(H, W, 3)
    img, f8 = f16.astype(np.float32) / 65535, (f16 >> 8).astype(np.uint8)
    pts = landmarks(f8)
    if pts is None: sys.exit("no face found in that frame")
    res = retouch(img, pts, a.strength, a.mask) if a.strength > 0 or a.mask else img
    iod = float(np.linalg.norm(pts[LE] - pts[RE]))
    if matte:
        for _ in range(3): matte.alpha(f8)  # let its memory settle on the still
        res = matte.over(res, f8, pts)
        pair = cv2.resize(np.concatenate([img, res], 1), (W, H // 2), interpolation=cv2.INTER_AREA)
    else:
        x0, y0 = np.maximum((pts[NOSE] - [1.7 * iod, 2.3 * iod]).astype(int), 0); x1, y1 = np.minimum((pts[NOSE] + [1.7 * iod, 1.7 * iod]).astype(int), [W, H])
        pair = np.concatenate([img[y0:y1, x0:x1], res[y0:y1, x0:x1]], 1)
    cv2.imwrite(a.still_out, cv2.cvtColor((np.clip(pair, 0, 1) * 255 + 0.5).astype(np.uint8), cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, 95])
    if matte and a.still_out.endswith(".jpg"):  # also the full-size result, to check edges
        cv2.imwrite(a.still_out[:-4] + "-full.jpg", cv2.cvtColor((np.clip(res, 0, 1) * 255 + 0.5).astype(np.uint8), cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, 95])
    print(a.still_out, "eye distance", round(iod), "nose", pts[NOSE].round().tolist())
    sys.exit()

if not a.out: sys.exit("give an output file")
only = [tuple(float(v) for v in r.split("-")) for r in a.only.split(",")] if a.only else None
used = lambda t: only is None or any(lo - 0.25 <= t <= hi + 0.25 for lo, hi in only)
dec = subprocess.Popen(["ffmpeg", "-v", "error", "-i", a.video, "-f", "rawvideo", "-pix_fmt", "rgb48le", "-"], stdout=subprocess.PIPE, bufsize=W * H * 6)
enc_in = ["-f", "rawvideo", "-pix_fmt", "rgb48le", "-s", f"{W}x{H}", "-r", "30", "-i", "-"]
enc_a = []
if a.audio:  # the voice comes from the original clip, levelled to -15 LUFS like `ad.mjs new` does
    m = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", a.audio, "-vn", "-af", "loudnorm=I=-15:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    m = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
    loud = f"loudnorm=I=-15:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
    enc_in += ["-i", a.audio]
    enc_a = ["-map", "0:v", "-map", "1:a", "-af", loud, "-c:a", "aac", "-b:a", "192k", "-ar", "48000"]
enc = subprocess.Popen(["ffmpeg", "-y", "-v", "error", *enc_in, *enc_a, "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
                        "-c:v", "libx264", "-crf", a.crf, "-preset", "medium", "-g", "30", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
                        "-movflags", "+faststart", a.out], stdin=subprocess.PIPE)
track, last, stray, i, done, prev_used = [], None, 0, 0, 0, False
while True:
    raw = dec.stdout.read(W * H * 6)
    if len(raw) < W * H * 6: break
    f16 = np.frombuffer(raw, np.uint16).reshape(H, W, 3)
    f8 = (f16 >> 8).astype(np.uint8)
    pts = landmarks(f8)
    if pts is not None and last is not None and stray < 3 and np.abs(pts - last).max() > np.linalg.norm(last[LE] - last[RE]):
        stray, pts = stray + 1, last  # the detector lands on a hand for a frame or two: a jump of a whole face has to last before it is believed
    elif pts is not None:
        stray = 0
    if pts is not None:
        jump = last is None or np.abs(pts - last).max() > 0.5 * np.linalg.norm(pts[LE] - pts[RE])
        last = pts if jump else last * 0.4 + pts * 0.6  # a little smoothing against detector jitter
        track.append([round(float(last[NOSE][0])), round(float(last[NOSE][1])), round(float(np.linalg.norm(last[LE] - last[RE])))])
    else:
        track.append(None)
    now = used(i / 30)
    if now:
        if matte and not prev_used: matte.reset()
        res = f16.astype(np.float32) / 65535
        if pts is not None and a.strength > 0: res = retouch(res, last, a.strength)
        if matte: res = matte.over(res, f8, last if pts is not None else None)
        enc.stdin.write((np.clip(res, 0, 1) * 65535 + 0.5).astype(np.uint16).tobytes())
        done += 1
    else:
        enc.stdin.write(raw)
    prev_used = now
    i += 1
    if i % 300 == 0: print(f"{i}/{N} frames", flush=True)
enc.stdin.close(); enc.wait(); dec.wait()
if a.track: json.dump({"fps": 30, "size": [W, H], "note": "per frame: nose x, nose y, eye distance (null = no face)", "frames": track}, open(a.track, "w"))
print(f"{a.out}: {i} frames, {done} processed, face found in {sum(t is not None for t in track)}")
