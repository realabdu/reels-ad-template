# /// script
# requires-python = ">=3.10,<3.13"
# dependencies = ["opencv-python-headless>=4.8", "numpy"]
# ///
"""Two renders of one film compared frame by frame: the seconds where the picture changed, and a sheet of the frames that changed most.

    uv run engine/vdiff.py old.mp4 new.mp4 out.jpg [--band 880:240] [--cells 24]

`--band y:height` looks only at those screen rows: 880:240 is where his head stands above the SPLIT panel with the cut-out, the place a
matte fault shows and a small contact sheet hides. Without it the whole frame is compared. `node ad.mjs diff <slug>` runs this on the
last two renders of an ad. The two files must have the same cut (with different lengths the frames stop lining up) and the same render
quality (a draft against a looks render differs wherever something moves fast).
"""
import argparse, subprocess, sys

import cv2
import numpy as np

p = argparse.ArgumentParser()
p.add_argument("old"); p.add_argument("new"); p.add_argument("out")
p.add_argument("--band", help="screen rows to compare, y:height")
p.add_argument("--cells", type=int, default=24)
a = p.parse_args()
Y, HH = (int(v) for v in a.band.split(":")) if a.band else (0, 1920)
W, H = (540, HH // 2) if a.band else (270, 480)
FEW = max(12, W * H // 5400)  # this many pixels changed a lot = a real change, not the encoder's noise


def frames(path, keep=None):
    d = subprocess.Popen(["ffmpeg", "-v", "error", "-i", path, "-vf", f"crop=1080:{HH}:0:{Y},scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "bgr24", "-"], stdout=subprocess.PIPE, bufsize=W * H * 3)
    i = 0
    while True:
        raw = d.stdout.read(W * H * 3)
        if len(raw) < W * H * 3: break
        if keep is None or i in keep: yield i, np.frombuffer(raw, np.uint8).reshape(H, W, 3)
        i += 1
    d.wait()


count = lambda path: int(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=nb_frames", "-of", "csv=p=0", path], capture_output=True, text=True).stdout.strip() or 0)
if count(a.old) != count(a.new): print(f"the two renders differ in length ({count(a.old)} and {count(a.new)} frames): the cut changed, so frames only line up until the first change")
diff = [float((np.abs(x.astype(np.int16) - y.astype(np.int16)).max(2) > 40).sum()) for (_, x), (_, y) in zip(frames(a.old), frames(a.new))]
changed = [i for i, d in enumerate(diff) if d >= FEW]
spans = []
for i in changed:  # frames less than a third of a second apart are one change
    if spans and i - spans[-1][1] <= 10: spans[-1][1] = i
    else: spans.append([i, i])
where = "the whole frame" if not a.band else f"rows {Y}-{Y + HH}"
print(f"{len(diff)} frames compared ({where}); the picture changed on {len(changed)}" + (": " + ", ".join(f"{s / 30:.2f}-{(e + 1) / 30:.2f} s" for s, e in spans[:60]) if spans else ""))
if not changed: sys.exit()
picked = []
for i in np.argsort(diff)[::-1]:
    if diff[i] < FEW or len(picked) >= a.cells: break
    if all(abs(int(i) - j) > 4 for j in picked): picked.append(int(i))
picked.sort()
olds, news = dict(frames(a.old, set(picked))), dict(frames(a.new, set(picked)))
cells = []
for i in picked:
    cell = np.vstack([olds[i], news[i]]) if a.band else np.hstack([olds[i], news[i]])  # old above new, or old left of new
    cv2.putText(cell, f"{i / 30:.2f}", (4, 16), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1, cv2.LINE_AA)
    if a.band: cv2.line(cell, (0, H), (W, H), (0, 0, 255), 1)
    else: cv2.line(cell, (W, 0), (W, H), (0, 0, 255), 1)
    cells.append(cell)
cols = 4
while len(cells) % cols: cells.append(np.zeros_like(cells[0]))
cv2.imwrite(a.out, np.vstack([np.hstack(cells[r:r + cols]) for r in range(0, len(cells), cols)]), [cv2.IMWRITE_JPEG_QUALITY, 88])
print(f"{a.out}  (old {'above' if a.band else 'left of'} new, at the {len(picked)} frames that changed most)")
