# /// script
# requires-python = ">=3.10"
# dependencies = ["numpy"]
# ///
"""Where a screen recording sits on the camera's clock, from the sound both of them heard.

    uv run engine/sync.py <camera file> <screen file> [--track 1]

The camera file carries the narration; the screen file's track (default 1: OBS "Microphone") heard the same voice in the room.
Prints JSON: {"offset": seconds, "checks": [[at, offset], ...], "drift": seconds}. camera time = screen time + offset.
The whole-file match finds the offset; short windows along the take confirm it and show the drift.
"""
import argparse, json, subprocess, sys

import numpy as np

p = argparse.ArgumentParser()
p.add_argument("camera")
p.add_argument("screen")
p.add_argument("--track", type=int, default=1)
a = p.parse_args()
SR = 8000


def sound(path, track):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-map", f"0:a:{track}", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.float32).astype(np.float64)
    return x - x.mean()


def lag(ref, other):
    """seconds by which `other` must be delayed to line up with `ref` (ref time = other time + lag)"""
    n = 1 << int(np.ceil(np.log2(len(ref) + len(other))))
    c = np.fft.irfft(np.fft.rfft(ref, n) * np.conj(np.fft.rfft(other, n)), n)
    k = int(np.argmax(c))
    peak = c[k] / (np.linalg.norm(ref) * np.linalg.norm(other) + 1e-12)
    return (k if k < n // 2 else k - n) / SR, float(peak)


cam, scr = sound(a.camera, 0), sound(a.screen, a.track)
offset, peak = lag(cam, scr)
checks = []
WIN = 20
for at in np.linspace(20, len(scr) / SR - WIN - 20, 5):
    s0 = int(at * SR)
    piece = scr[s0:s0 + WIN * SR]
    c0 = int((at + offset - 2) * SR)
    if c0 < 0 or c0 + (WIN + 4) * SR > len(cam) or np.abs(piece).max() < 1e-3:
        continue
    d, pk = lag(cam[c0:c0 + (WIN + 4) * SR], piece)
    if pk > 0.15:
        checks.append([round(float(at), 1), round(offset - 2 + d, 4)])
drift = round(checks[-1][1] - checks[0][1], 4) if len(checks) > 1 else None
if peak < 0.05:
    print(f"weak match (peak {peak:.3f}): check the offset by eye", file=sys.stderr)
print(json.dumps({"offset": round(float(np.median([c[1] for c in checks])) if checks else offset, 4), "whole": round(offset, 4), "peak": round(peak, 3), "checks": checks, "drift": drift}))
