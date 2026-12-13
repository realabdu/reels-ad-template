#!/usr/bin/env python3
"""Take the dead air out of an ad's cut list: the silence before the first word of every cut, after its last word, and pauses inside.
    python3 engine/tighten.py <slug> [--write]      (run from the repo root; without --write it only prints what it would do)
Measures the voice in assets/talk.mp4 (10 ms steps, relative to his own speech level), then rewrites `cuts` in config.mjs and freezes
the old list as `authored`, so the scenes (written against the old timing) are retimed by the engine. Captions, scenes and modes are
source seconds and stay as they are. After it: build, footage <slug> cutout (the cut changed), check, render.
    python3 engine/tighten.py <slug> --level 70.9   the voice level in 10 ms steps for 0.25 s either side of a source second: is a word
                                                    clipped at this cut, or does speech (above about -45 dB) only start after it?"""
import re, subprocess, sys, wave, numpy as np
slug = sys.argv[1]; WRITE = "--write" in sys.argv
LEAD, TRAIL, GAP, KEEP = 0.03, 0.05, 0.20, 0.08   # seconds kept before the first sound, after the last, pauses longer than GAP are cut down to KEEP
d = f"ads/{slug}"
wav = f"{d}/work/talk16.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{d}/assets/talk.mp4", "-vn", "-ac", "1", "-ar", "16000", wav], check=True)
w = wave.open(wav); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
hop = sr // 100; n = len(x) // hop
db = 20 * np.log10(np.sqrt((x[: n * hop].reshape(n, hop) ** 2).mean(1) + 1e-12))
if "--level" in sys.argv:
    t = float(sys.argv[sys.argv.index("--level") + 1])
    for i in range(max(0, int(t * 100) - 25), min(n, int(t * 100) + 26)): print(f"{i / 100:.2f} s  {db[i]:6.1f} dB  {'#' * max(0, int((db[i] + 70) / 2))}{'   <- the second asked for' if i == int(t * 100) else ''}")
    sys.exit()
cfg = open(f"{d}/config.mjs").read()
m = re.search(r"\n  cuts: \[\n(.*?)\n  \],\n", cfg, re.S)
rows = [re.match(r"\s*\[([\d.]+), ([\d.]+)(, 1)?\],?\s*(//.*)?$", l) for l in m.group(1).split("\n")]
assert all(rows), "a cut row I cannot read"
cuts = [(float(r[1]), float(r[2]), bool(r[3]), r[4] or "") for r in rows]
ref = np.percentile(np.concatenate([db[int(a * 100):int(b * 100)] for a, b, *_ in cuts]), 90); thr = ref - 22
out, saved = [], 0.0
for a, b, major, note in cuts:
    q = db[int(round(a * 100)):int(round(b * 100))] < thr
    lead = int(np.argmax(~q)) if (~q).any() else 0
    trail = int(np.argmax(~q[::-1])) if (~q).any() else 0
    na, nb = a + max(0, lead / 100 - LEAD), b - max(0, trail / 100 - TRAIL)
    pieces, start, i = [], na, lead
    while i < len(q) - trail:
        if q[i]:
            j = i
            while j < len(q) and q[j]: j += 1
            if (j - i) / 100 >= GAP:
                pieces.append((start, a + i / 100 + KEEP * 0.4)); start = a + j / 100 - KEEP * 0.6
            i = j
        else: i += 1
    pieces.append((start, nb))
    saved += (b - a) - sum(e - s for s, e in pieces)
    for k, (s, e) in enumerate(pieces):
        out.append((round(s, 3), round(e, 3), major and k == 0, note if k == 0 else "// (a pause taken out before this)"))
    print(f"{a:8.3f}-{b:8.3f}  lead {lead/100:.2f} trail {trail/100:.2f}  ->  " + "  ".join(f"{s:.3f}-{e:.3f}" for s, e in pieces))
print(f"{slug}: {len(cuts)} cuts -> {len(out)}, {saved:.2f} s of dead air out of {sum(b - a for a, b, *_ in cuts):.2f} s (speech level {ref:.1f} dB, quiet below {thr:.1f} dB)")
if WRITE:
    new = "\n".join(f"    [{s}, {e}{', 1' if mj else ''}], {note}".rstrip() for s, e, mj, note in out)
    cfg = cfg[: m.start(1)] + new + cfg[m.end(1):]
    if "\n  authored:" not in cfg:
        rate = re.search(r"\n  rate: ([\d.]+)", cfg)
        old = ", ".join(f"[{a}, {b}{', 1' if mj else ''}]" for a, b, mj, _ in cuts)
        cfg = cfg.replace("\n  cuts: [\n", f"\n  // The cut the scene files were written against (frozen when the dead air was taken out: engine/tighten.py). The engine retimes the scenes from it.\n  authored: {{ rate: {rate.group(1) if rate else 1}, cuts: [{old}] }},\n  cuts: [\n", 1)
    open(f"{d}/config.mjs", "w").write(cfg)
    print("written:", f"{d}/config.mjs")
