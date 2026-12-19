# /// script
# requires-python = ">=3.10,<3.13"
# dependencies = ["opencv-python-headless>=4.8", "numpy"]
# ///
"""Where the speaker's face is, five times a second: the course layouts keep him centred in the panel and in the small picture.

    uv run engine/facetrack.py <talk.mp4> <face.json>

Writes {"fps": 5, "size": [W, H], "pts": [[nose x, nose y, eye distance] | null, ...]} in the video's pixels, smoothed over about 1.6 s
(a median, then an average), so a nod or a word does not move the picture but a shift in the chair does.
"""
import json, os, subprocess, sys, urllib.request

import cv2
import numpy as np

video, out = sys.argv[1], sys.argv[2]
CACHE = os.path.expanduser("~/.cache/reels-ads")
MODEL = os.path.join(CACHE, "yunet.onnx")
if not os.path.exists(MODEL):
    os.makedirs(CACHE, exist_ok=True)
    urllib.request.urlretrieve("https://github.com/opencv/opencv_zoo/raw/main/models/face_detection_yunet/face_detection_yunet_2023mar.onnx", MODEL)
W, H = map(int, subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", video], capture_output=True, text=True, check=True).stdout.strip().split(","))
FPS, DW = 5, 640
DH = round(H * DW / W)
det = cv2.FaceDetectorYN.create(MODEL, "", (DW, DH), 0.6, 0.3, 50)
pipe = subprocess.Popen(["ffmpeg", "-v", "error", "-i", video, "-vf", f"fps={FPS},scale={DW}:{DH}", "-f", "rawvideo", "-pix_fmt", "bgr24", "-"], stdout=subprocess.PIPE)
raw = []
while True:
    buf = pipe.stdout.read(DW * DH * 3)
    if len(buf) < DW * DH * 3: break
    _, faces = det.detect(np.frombuffer(buf, np.uint8).reshape(DH, DW, 3))
    if faces is None or not len(faces): raw.append(None); continue
    f = max(faces, key=lambda r: r[2] * r[3])
    p = f[4:14].reshape(5, 2) * (W / DW)
    raw.append([float(p[2][0]), float(p[2][1]), float(np.linalg.norm(p[0] - p[1]))])
# fill the gaps with the nearest find, then smooth
idx = [i for i, r in enumerate(raw) if r]
if not idx: sys.exit("no face found")
a = np.array([raw[min(idx, key=lambda j: abs(j - i))] for i in range(len(raw))])
K = 4  # frames each side: 1.6 s
med = np.array([np.median(a[max(0, i - K):i + K + 1], axis=0) for i in range(len(a))])
ker = np.ones(2 * K + 1) / (2 * K + 1)
sm = np.stack([np.convolve(np.pad(med[:, c], K, mode="edge"), ker, mode="valid") for c in range(3)], axis=1)
json.dump({"fps": FPS, "size": [W, H], "found": len(idx), "pts": [[round(float(v), 1) for v in r] for r in sm]}, open(out, "w"))
print(f"{out}: {len(raw)} samples, face found in {len(idx)}; nose median {np.median(sm[:, 0]):.0f}, {np.median(sm[:, 1]):.0f}, eyes {np.median(sm[:, 2]):.0f} px apart")
