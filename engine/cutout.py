# /// script
# requires-python = ">=3.10,<3.13"
# dependencies = ["opencv-python-headless>=4.8", "numpy", "onnxruntime>=1.17"]
# ///
"""The speaker cut out of his background, for the SPLIT layout: his head stands above the rounded panel, over the board.

    uv run engine/cutout.py <assets/talk.mp4> <out folder> --only 40.1-43.5,46.7-52.2 [--threads 8]
    uv run engine/cutout.py <assets/talk.mp4> --still 47.5 --out check.jpg     # one frame over a flat colour, to judge the outline
    uv run engine/cutout.py <assets/talk.mp4> <out folder> --track work/face.json --remask   # only redo the head limit on clips already made

Writes two clips with the same frames as talk.mp4, which the page lays over the board (no transparent video needed):
  cut-fg.mp4    the speaker on black (his colour times the matte), added to the board
  cut-hole.mp4  white where the board shows, black where he is (1 - matte), multiplied onto the board first
Outside `--only` (the source seconds of the SPLIT stretches) the frames are empty: nothing is cut out there.
The matte is Robust Video Matting, the model `engine/retouch.py` uses for a new room.
With `--track` (the face track `engine/retouch.py` writes) only his head is kept, in a second pass over the two clips: a raised hand
or arm stays inside the panel like the rest of him, instead of standing over the board as a loose piece next to the panel's round corner.
That pass ends with `cutout-check.jpg` next to the track: his head over green on the frames where the limit did the most (he leans in, a
hand crossed his face, a finger or a loose piece was taken out) and on a spread of ordinary ones. Look at it before rendering.
"""
import argparse, os, subprocess, sys, urllib.request, json

import cv2
import numpy as np

p = argparse.ArgumentParser()
p.add_argument("video")
p.add_argument("out", nargs="?")
p.add_argument("--only", help="source-second ranges to cut out, e.g. 16.3-20.7,21.2-27.9 (default: everything)")
p.add_argument("--still", type=float)
p.add_argument("--out", dest="still_out", default="cutout.jpg")
p.add_argument("--threads", type=int, default=0)
p.add_argument("--track", help="work/face.json: keep only the head (nose and eye distance per frame)")
p.add_argument("--remask", action="store_true", help="apply the head limit to cut-fg.mp4 and cut-hole.mp4 that already exist, without matting again")
a = p.parse_args()

CACHE = os.path.expanduser("~/.cache/reels-ads")
path = os.path.join(CACHE, "rvm_mobilenetv3_fp32.onnx")
if not os.path.exists(path):
    os.makedirs(CACHE, exist_ok=True)
    urllib.request.urlretrieve("https://github.com/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_mobilenetv3_fp32.onnx", path)
net = None
if not a.remask:
    import onnxruntime as ort
    so = ort.SessionOptions()
    if a.threads: so.intra_op_num_threads = a.threads
    net = ort.InferenceSession(path, so, providers=["CPUExecutionProvider"])

s = json.loads(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,nb_frames", "-of", "json", a.video], capture_output=True, text=True, check=True).stdout)["streams"][0]
W, H, N = int(s["width"]), int(s["height"]), int(s.get("nb_frames") or 0)
MW = 1280 if W >= H else 720
SIZE = (MW, round(H * MW / W))
rec = None

# The head limit. His outline, taken as the average matte of the whole clip with every frame moved so the nose sits on one point
# (the face track), grown a little and softened: what is inside it on a frame stays, what is outside (a hand that comes up now and
# then) goes. The nose is smoothed over five frames; a frame with no face borrows the nearest one. When he leans in to the camera his
# head is bigger than usual (the eye distance of the frame over E): the outline grows with it, or it would cut his forehead off.
TRACK = None
if a.track and os.path.exists(a.track):
    fr = json.load(open(a.track))["frames"]
    ok = np.array([k for k, f in enumerate(fr) if f])
    if len(ok):
        E = float(np.percentile([fr[k][2] for k in ok], 80))  # eye distance: the size of his head (a turned head shortens it)
        at = np.clip(np.searchsorted(ok, np.arange(len(fr))), 1, len(ok) - 1) if len(ok) > 1 else np.zeros(len(fr), int)
        if len(ok) > 1: at = np.where(np.abs(ok[at - 1] - np.arange(len(fr))) <= np.abs(ok[at] - np.arange(len(fr))), at - 1, at)
        full = np.array([fr[ok[k]][:3] for k in at], np.float32)
        pad = np.pad(full, ((2, 2), (0, 0)), mode="edge")
        TRACK = np.median(np.stack([pad[k:k + len(full)] for k in range(5)]), 0)
LW = 640 if W >= H else 360
LH, Q = round(H * LW / W), W / LW
SHAPE = None


def nose(i): return TRACK[min(max(i, 0), len(TRACK) - 1)][:2]


def grow(i):
    """How much bigger than usual his head is on frame i (he leans in to the camera): never smaller, a turned head only looks it."""
    return float(min(2.2, max(1.0, TRACK[min(max(i, 0), len(TRACK) - 1)][2] / E)))


STABLE, REF, FIXED = {}, {}, set()
TOP = LH // 4 - 10  # rows of the half-size picture kept for REF: the nose sits on row LH / 4, so this ends above his eyebrows


def steady():
    """The face track put right where a hand covers his face. The detector then slides off his nose for a few frames and the outline
    would slide with it, cutting his hair on one side. Where the nose leaves its one-second median, the places between and round the two
    are tried against the matte: the right one has his hair filling the top of the outline and nothing just outside it."""
    hw, hh, q = LW // 2, LH // 2, 2 * Q
    d = subprocess.Popen(["ffmpeg", "-v", "error", "-i", origin("cut-hole"), "-vf", f"scale={hw}:{hh}", "-f", "rawvideo", "-pix_fmt", "gray", "-"], stdout=subprocess.PIPE, bufsize=hw * hh)
    small, i = {}, 0
    while True:
        raw = d.stdout.read(hw * hh)
        if len(raw) < hw * hh: break
        al = 255 - np.frombuffer(raw, np.uint8).reshape(hh, hw)
        if al.max() > 60: small[i] = al
        i += 1
    d.wait()
    if len(small) < 30: return
    put = lambda at, g: np.float32([[1 / g, 0, hw / 2 - at[0] / q / g], [0, 1 / g, hh / 2 - at[1] / q / g]])
    acc = sum(cv2.warpAffine(al, put(nose(k), grow(k)), (hw, hh), borderMode=cv2.BORDER_REPLICATE).astype(np.float32) for k, al in small.items()) / len(small) / 255
    usual = (acc > 0.5).astype(np.uint8)
    disc = lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * max(1, round(r)) + 1,) * 2)
    above = (np.arange(hh) < hh / 2 - 1.3 * E / q)[:, None]  # from the middle of his forehead up: a hand rarely comes from above
    cap = (usual > 0) & above
    ring = (cv2.dilate(usual, disc(0.22 * E / q)) > 0) & (cv2.dilate(usual, disc(0.05 * E / q)) == 0) & above
    if cap.sum() < 20 or ring.sum() < 20: return
    weigh = (cap / cap.sum() - ring / ring.sum()).astype(np.float32).ravel()  # his hair filling the top of the outline, nothing just outside it
    pad = np.pad(TRACK[:, :2], ((15, 15), (0, 0)), mode="edge")
    slow = np.median(np.stack([pad[k:k + len(TRACK)] for k in range(31)]), 0)
    fixed, step, far = [], 0.05 * E, 0.15 * E
    for k, al in small.items():
        if k >= len(TRACK) or np.hypot(*(TRACK[k, :2] - slow[k])) < 0.12 * E: continue
        g = grow(k)
        fit = lambda at: float(np.dot(cv2.warpAffine(al, put(at, g), (hw, hh), borderMode=cv2.BORDER_REPLICATE).ravel(), weigh)) / 255
        lo, hi = np.minimum(TRACK[k, :2], slow[k]) - far, np.maximum(TRACK[k, :2], slow[k]) + far
        tries = [(x, y) for x in np.arange(lo[0], hi[0] + 1, step) for y in np.arange(lo[1], hi[1] + 1, step)]
        fits = [fit(at) for at in tries]
        best = int(np.argmax(fits))
        if fits[best] > fit(TRACK[k, :2]) + 0.05:
            TRACK[k, :2] = tries[best]
            fixed.append(k)
    if fixed:  # the places found sit on a grid: smooth them like the track itself
        pad = np.pad(TRACK[:, :2], ((2, 2), (0, 0)), mode="edge")
        TRACK[:, :2] = np.median(np.stack([pad[k:k + len(TRACK)] for k in range(5)]), 0)
    FIXED.update(fixed)
    runs = [k for k in fixed if k - 1 not in set(fixed)]
    if runs: print(f"the nose put back on {len(fixed)} frames where the face track slid off it, from second " + ", ".join(f"{k / 30:.1f}" for k in runs[:40]), flush=True)


def learn():
    """His usual outline round the nose, from the matte (the one kept in work/, or cut-hole.mp4 as it stands), and for every frame what stays put round it for half a second."""
    global SHAPE
    d = subprocess.Popen(["ffmpeg", "-v", "error", "-i", origin("cut-hole"), "-vf", f"scale={LW}:{LH}", "-f", "rawvideo", "-pix_fmt", "gray", "-"], stdout=subprocess.PIPE, bufsize=LW * LH)
    c = subprocess.Popen(["ffmpeg", "-v", "error", "-i", origin("cut-fg"), "-vf", f"scale={LW}:{LH}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE, bufsize=LW * LH * 3)
    acc, n, i, seen, hue = np.zeros((LH, LW), np.float32), 0, 0, {}, {}
    while True:
        raw, col = d.stdout.read(LW * LH), c.stdout.read(LW * LH * 3)
        if len(raw) < LW * LH or len(col) < LW * LH * 3: break
        al = 255 - np.frombuffer(raw, np.uint8).reshape(LH, LW)
        if al.max() > 60:
            (nx, ny), g = nose(i), grow(i)
            put = np.float32([[1 / g, 0, LW / 2 - nx / Q / g], [0, 1 / g, LH / 2 - ny / Q / g]])  # the nose on one point, his head one size
            moved = cv2.warpAffine(al, put, (LW, LH), borderMode=cv2.BORDER_REPLICATE)
            acc += moved.astype(np.float32) / 255
            seen[i] = cv2.resize(moved, (LW // 2, LH // 2), interpolation=cv2.INTER_AREA)
            pic = cv2.warpAffine(np.frombuffer(col, np.uint8).reshape(LH, LW, 3), put, (LW, LH), borderMode=cv2.BORDER_REPLICATE)
            hue[i] = cv2.resize(pic, (LW // 2, LH // 2), interpolation=cv2.INTER_AREA)[:TOP]
            n += 1
        i += 1
    d.wait(); c.wait()
    if not n: return
    r = max(2, round(0.12 * E / Q))
    core = cv2.dilate((acc / n > 0.2).astype(np.float32), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1)))
    SHAPE = cv2.GaussianBlur(core, (0, 0), max(1.0, 0.07 * E / Q))
    # a hand passes in a few frames, his head (held on the nose) does not: the median matte of the 17 frames round each one
    r = max(2, round(0.1 * E / Q / 2))
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))
    for i in seen:
        near = [seen[j] for j in range(i - 8, i + 9) if j in seen]
        if len(near) < 7: continue
        still = cv2.dilate((np.median(np.stack(near), 0) > 110).astype(np.float32), k)
        STABLE[i] = (cv2.GaussianBlur(still, (0, 0), max(1.0, 0.05 * E / Q / 2)) * 255).astype(np.uint8)
        # and over 41 frames, his colour and matte from the eyebrows up: what is there when a finger rests on his temple for a third
        # of a second (see the patch in limit)
        far = [j for j in range(i - 20, i + 21) if j in seen]
        if len(far) >= 15: REF[i] = (np.median(np.stack([hue[j] for j in far]), 0).astype(np.uint8), np.median(np.stack([seen[j][:TOP] for j in far]), 0).astype(np.uint8))


def head(i):
    """The head limit of frame i, 0..1."""
    (nx, ny), g = nose(i), grow(i) * Q
    shape = SHAPE * cv2.resize(STABLE[i], (LW, LH), interpolation=cv2.INTER_LINEAR) / 255 if i in STABLE else SHAPE
    m = cv2.warpAffine(shape, np.float32([[g, 0, nx - g * LW / 2], [0, g, ny - g * LH / 2]]), (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    return m[..., None]


def reset():
    global rec
    rec = [np.zeros((1, 1, 1, 1), np.float32)] * 4


def cut(frame8):
    """One frame (RGB, 8 bit) -> the speaker on black and the hole he leaves, both 8 bit."""
    global rec
    small = cv2.resize(frame8, SIZE, interpolation=cv2.INTER_AREA)
    src = (small.astype(np.float32) / 255).transpose(2, 0, 1)[None]
    fgr, pha, *rec = net.run(None, {"src": src, "r1i": rec[0], "r2i": rec[1], "r3i": rec[2], "r4i": rec[3], "downsample_ratio": np.array([0.4], np.float32)})
    al = cv2.resize(pha[0, 0], (W, H), interpolation=cv2.INTER_CUBIC)
    al = np.clip((al - 0.14) / 0.8, 0, 1)[..., None]  # pulled in a little: the outermost edge still carries the room behind him
    t = np.clip((al - 0.8) / 0.195, 0, 1)
    solid = t * t * (3 - 2 * t)  # inside the body the picture itself; at the soft edge the model's own guess of his colour
    img = frame8.astype(np.float32) / 255
    fg = img * solid + cv2.resize(fgr[0].transpose(1, 2, 0), (W, H), interpolation=cv2.INTER_LINEAR) * (1 - solid)
    return (np.clip(fg * al, 0, 1) * 255 + 0.5).astype(np.uint8), np.repeat(((1 - al) * 255 + 0.5).astype(np.uint8), 3, 2)


reset()
if a.still is not None:
    raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(max(0, a.still - 0.2)), "-i", a.video, "-frames:v", "7", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True, check=True).stdout
    for k in range(len(raw) // (W * H * 3)):  # a few frames, so the model's memory settles
        fg, hole = cut(np.frombuffer(raw, np.uint8, W * H * 3, k * W * H * 3).reshape(H, W, 3))
    board = np.full((H, W, 3), (43, 44, 50), np.float32)
    res = board * (hole.astype(np.float32) / 255) + fg
    cv2.imwrite(a.still_out, cv2.cvtColor(np.clip(res, 0, 255).astype(np.uint8), cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, 95])
    print(a.still_out)
    sys.exit()

if not a.out: sys.exit("give an output folder")
only = [tuple(float(v) for v in r.split("-")) for r in a.only.split(",")] if a.only else None
used = lambda t: only is None or any(lo - 0.3 <= t <= hi + 0.3 for lo, hi in only)
enc = lambda path: subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", "30", "-i", "-",
                                     "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-c:v", "libx264", "-crf", "16", "-preset", "medium", "-g", "30",
                                     "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-an", "-movflags", "+faststart", path], stdin=subprocess.PIPE)
black, white = bytes(W * H * 3), b"\xff" * (W * H * 3)
# With a face track the matte as the model gave it is kept in work/ (cut-fg.raw.mp4, cut-hole.raw.mp4) and the head limit always starts
# from it: --remask can then be run again and again after a change to the limit, and never works on its own earlier result.
clip = lambda n: os.path.join(a.out, n + ".mp4")
kept = lambda n: os.path.join(os.path.dirname(a.track), n + ".raw.mp4")
origin = lambda n: kept(n) if a.track and os.path.exists(kept(n)) else clip(n)
def limit():
    """Keep only his head in the clips that exist: fg * m, hole -> 1 - (1 - hole) * m."""
    steady()
    learn()
    if SHAPE is None: return print("no matte to learn his outline from: the clips stay as they are")
    src = lambda name: subprocess.Popen(["ffmpeg", "-v", "error", "-i", origin(name), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE, bufsize=W * H * 3)
    d_fg, d_hole = src("cut-fg"), src("cut-hole")
    e_fg, e_hole = enc(clip("cut-fg.new")), enc(clip("cut-hole.new"))
    i = done = 0
    patched = []
    looks, last = [], {}  # for the check sheet: (frame, why, his head over green)
    while True:
        rf, rh = d_fg.stdout.read(W * H * 3), d_hole.stdout.read(W * H * 3)
        if len(rf) < W * H * 3 or len(rh) < W * H * 3: break
        hole = np.frombuffer(rh, np.uint8).reshape(H, W, 3)
        if hole[::8, ::8].min() > 250:  # nothing cut out on this frame
            e_fg.stdin.write(black); e_hole.stdin.write(white)
        else:
            m = head(i)
            why = ("L" if grow(i) >= 1.12 else "") + ("N" if i in FIXED else "")
            # a piece that is inside his outline but not joined to him (a fingertip over his hair) goes too
            n, lab, st, _ = cv2.connectedComponentsWithStats((cv2.resize((255 - hole[..., 0]) * m[..., 0], (LW, LH), interpolation=cv2.INTER_AREA) > 40).astype(np.uint8), 8)
            if n > 2 and st[1:, cv2.CC_STAT_AREA].sum() - st[1:, cv2.CC_STAT_AREA].max() > 12: why += "P"
            if n > 2:
                loose = ((lab > 0) & (lab != 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA])))).astype(np.float32)
                loose = np.clip(cv2.GaussianBlur(cv2.dilate(loose, np.ones((7, 7), np.uint8)), (0, 0), 1.5) * 1.5, 0, 1)
                m = m * (1 - cv2.resize(loose, (W, H), interpolation=cv2.INTER_LINEAR))[..., None]
            # and a finger on his hair or his temple. What his head looks like without it: the 41 frames round this one (REF).
            fgf = np.frombuffer(rf, np.uint8).reshape(H, W, 3)
            (nx, ny), g = nose(i), grow(i)
            isskin = lambda c: (c[..., 0] > 105) & (c[..., 0] > c[..., 2] + 25)
            refc = refa = None
            if i in REF:
                back = np.float32([[2 * g, 0, nx / Q - g * LW / 2], [0, 2 * g, ny / Q - g * LH / 2]])
                refc = cv2.warpAffine(REF[i][0], back, (LW, LH), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
                refa = cv2.warpAffine(REF[i][1], back, (LW, LH), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
            # skin colour above the hairline goes (his hair is dark, his forehead ends lower), unless it is joined to his forehead
            top = min(LH - 4, max(0, int((ny - 1.9 * E * g) / Q)))
            if top:
                deep = min(LH, top + max(6, round(0.25 * E / Q)))  # a little of his forehead below the line, to tell what joins it
                skin = isskin(cv2.resize(fgf[:int(deep * Q)], (LW, deep), interpolation=cv2.INTER_AREA).astype(np.int16))
                nl, lab = cv2.connectedComponents(skin.astype(np.uint8), connectivity=8)
                own = np.unique(lab[top + 2:])  # skin that runs down into his forehead is his forehead, on a head tipped back
                skin = (skin & ~np.isin(lab, own[own > 0]))[:top]
                if skin.sum() > 3:
                    why += "S"
                    skin = np.clip(cv2.GaussianBlur(cv2.dilate(skin.astype(np.float32), np.ones((9, 9), np.uint8)), (0, 0), 1.5) * 1.5, 0, 1)
                    m = m.copy()
                    m[:int(top * Q)] *= (1 - cv2.resize(skin, (W, int(top * Q)), interpolation=cv2.INTER_LINEAR))[..., None]
            # a finger that rests on his temple for a third of a second lies inside his outline, so the limit keeps it: from the top of
            # his forehead up (lower down the panel covers him), a patch of skin colour the 41 frames do not show is a finger. It and
            # the blur round it take what the 41 frames show there: his hair, or nothing.
            alpha = 255 - hole[..., :1].astype(np.float32)
            fgo = fgf
            rows = min(max(0, int((ny - 1.05 * E * g) / Q)), LH)
            if refc is not None and rows > 8:
                r = max(2, round(0.15 * E / Q))  # well clear of where his forehead is on the 41 frames: his hairline moves a little as he talks
                brow = cv2.dilate(isskin(refc[:rows].astype(np.int16)).astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1)))
                seed = isskin(cv2.resize(fgf[:int(rows * Q)], (LW, rows), interpolation=cv2.INTER_AREA).astype(np.int16)) & (brow == 0)
                seed = cv2.morphologyEx(seed.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
                if seed.sum() > 20:
                    r = max(3, round(0.3 * E / Q))
                    w = cv2.GaussianBlur(cv2.dilate(seed.astype(np.float32), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))), (0, 0), r / 3)
                    w[-6:] *= np.linspace(1, 0, 6, dtype=np.float32)[:, None]  # no edge where the patch stops
                    big = (W, int(rows * Q))
                    w = cv2.resize(w, big, interpolation=cv2.INTER_LINEAR)[..., None]
                    fgo = fgf.astype(np.float32)
                    fgo[:big[1]] = fgo[:big[1]] * (1 - w) + cv2.resize(refc[:rows], big, interpolation=cv2.INTER_CUBIC) * w
                    alpha[:big[1]] = alpha[:big[1]] * (1 - w) + cv2.resize(refa[:rows], big, interpolation=cv2.INTER_CUBIC)[..., None] * w
                    fgo, alpha = np.clip(fgo, 0, 255), np.clip(alpha, 0, 255)
                    patched.append(i)
                    why += "F"
            out_fg, out_al = (fgo * m + 0.5).astype(np.uint8), alpha * m
            e_fg.stdin.write(out_fg.tobytes())
            e_hole.stdin.write(np.repeat((255 - out_al + 0.5).astype(np.uint8), 3, 2).tobytes())
            if i - last.get(why, -99) >= (6 if why else 15):  # each kind of frame a few times a second at most
                last[why] = i
                w, h = min(W, int(4.8 * E * g) // 2 * 2), min(H, int(3.6 * E * g) // 2 * 2)
                x, y = int(min(max(nx - w / 2, 0), W - w)), int(min(max(ny - 2.8 * E * g, 0), H - h))
                al = out_al[y:y + h, x:x + w] / 255
                looks.append((i, why, cv2.resize((out_fg[y:y + h, x:x + w] + np.float32([106, 143, 106]) * (1 - al)).astype(np.uint8), CELL, interpolation=cv2.INTER_AREA)))
            done += 1
        i += 1
        if i % 300 == 0: print(f"head limit {i}/{N} frames", flush=True)
    for e in (e_fg, e_hole): e.stdin.close(); e.wait()
    for d in (d_fg, d_hole): d.wait()
    for n in ("cut-fg", "cut-hole"): os.replace(clip(n + ".new"), clip(n))
    print(f"{a.out}/cut-fg.mp4 and cut-hole.mp4: only his head kept on {done} of {i} frames")
    runs = [k for k in patched if k - 1 not in patched]
    if runs: print(f"a finger patched out on {len(patched)} frames, from second " + ", ".join(f"{k / 30:.1f}" for k in runs[:40]))
    sheet(looks)


CELL = (240, 180)


def sheet(looks):
    """cutout-check.jpg: the frames where the limit did something, and a spread of the rest, so a fault is seen before a render is made."""
    thin = lambda rows, many: [rows[round(k * (len(rows) - 1) / max(1, many - 1))] for k in range(min(many, len(rows)))]
    hard = thin([l for l in looks if l[1]], 40)
    rows = sorted(hard + thin([l for l in looks if not l[1]], 56 - len(hard)), key=lambda l: l[0])
    if not rows: return
    cells = []
    for i, why, pic in rows:
        cell = cv2.cvtColor(pic, cv2.COLOR_RGB2BGR)
        cv2.rectangle(cell, (0, 0), (96 if why else 62, 20), (0, 0, 0), -1)
        cv2.putText(cell, f"{i / 30:.1f} {why}", (4, 15), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (90, 200, 255) if why else (255, 255, 255), 1, cv2.LINE_AA)
        cells.append(cell)
    while len(cells) % 8: cells.append(np.zeros_like(cells[0]))
    out = os.path.join(os.path.dirname(a.track), "cutout-check.jpg")
    cv2.imwrite(out, np.vstack([np.hstack(cells[r:r + 8]) for r in range(0, len(cells), 8)]), [cv2.IMWRITE_JPEG_QUALITY, 88])
    print(f"{out}: his head over green at {len(rows)} source seconds. L he leans in, N the nose was put back, P a loose piece went, S skin above his hairline went, F a finger was patched out. Look for a cut forehead, a bite in his hair, a piece that is not him.")


if a.remask:
    if TRACK is None: sys.exit("--remask needs --track work/face.json")
    limit()
    sys.exit()
dec = subprocess.Popen(["ffmpeg", "-v", "error", "-i", a.video, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE, bufsize=W * H * 3)
dest = kept if TRACK is not None else clip
e_fg, e_hole = enc(dest("cut-fg")), enc(dest("cut-hole"))
i, done, prev = 0, 0, False
while True:
    raw = dec.stdout.read(W * H * 3)
    if len(raw) < W * H * 3: break
    now = used(i / 30)
    if now:
        if not prev: reset()
        fg, hole = cut(np.frombuffer(raw, np.uint8).reshape(H, W, 3))
        e_fg.stdin.write(fg.tobytes()); e_hole.stdin.write(hole.tobytes())
        done += 1
    else:
        e_fg.stdin.write(black); e_hole.stdin.write(white)
    prev = now
    i += 1
    if i % 300 == 0: print(f"{i}/{N} frames", flush=True)
for e in (e_fg, e_hole): e.stdin.close(); e.wait()
dec.wait()
print(f"{dest('cut-fg')} and {dest('cut-hole')}: {i} frames, {done} cut out")
if TRACK is not None: limit()
