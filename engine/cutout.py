# /// script
# requires-python = ">=3.10,<3.13"
# dependencies = ["opencv-python-headless>=4.8", "numpy", "onnxruntime>=1.17"]
# ///
"""The speaker cut out of his background, for the SPLIT layout: his head stands above the rounded panel, over the board.

    uv run engine/cutout.py <assets/talk.mp4> <out folder> --only 40.1-43.5,46.7-52.2 [--threads 8]
    uv run engine/cutout.py <assets/talk.mp4> --still 47.5 --out check.jpg     # one frame over a flat colour, to judge the outline

Writes two clips with the same frames as talk.mp4, which the page lays over the board (no transparent video needed):
  cut-fg.mp4    the speaker on black (his colour times the matte), added to the board
  cut-hole.mp4  white where the board shows, black where he is (1 - matte), multiplied onto the board first
Outside `--only` (the source seconds of the SPLIT stretches) the frames are empty: nothing is cut out there.
The matte is Robust Video Matting, the model `engine/retouch.py` uses for a new room.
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
a = p.parse_args()

CACHE = os.path.expanduser("~/.cache/reels-ads")
path = os.path.join(CACHE, "rvm_mobilenetv3_fp32.onnx")
if not os.path.exists(path):
    os.makedirs(CACHE, exist_ok=True)
    urllib.request.urlretrieve("https://github.com/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_mobilenetv3_fp32.onnx", path)
import onnxruntime as ort
so = ort.SessionOptions()
if a.threads: so.intra_op_num_threads = a.threads
net = ort.InferenceSession(path, so, providers=["CPUExecutionProvider"])

s = json.loads(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,nb_frames", "-of", "json", a.video], capture_output=True, text=True, check=True).stdout)["streams"][0]
W, H, N = int(s["width"]), int(s["height"]), int(s.get("nb_frames") or 0)
MW = 1280 if W >= H else 720
SIZE = (MW, round(H * MW / W))
rec = None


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
dec = subprocess.Popen(["ffmpeg", "-v", "error", "-i", a.video, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE, bufsize=W * H * 3)
enc = lambda name: subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", "30", "-i", "-",
                                     "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-c:v", "libx264", "-crf", "16", "-preset", "medium", "-g", "30",
                                     "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-an", "-movflags", "+faststart", os.path.join(a.out, name)], stdin=subprocess.PIPE)
e_fg, e_hole = enc("cut-fg.mp4"), enc("cut-hole.mp4")
black, white = bytes(W * H * 3), b"\xff" * (W * H * 3)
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
print(f"{a.out}/cut-fg.mp4 and cut-hole.mp4: {i} frames, {done} cut out")
