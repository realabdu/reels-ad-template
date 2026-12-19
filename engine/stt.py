#!/usr/bin/env python3
"""Hosted transcription (Venice's Scribe first, then Groq's whisper-large-v3, then this machine) with the command line of engine/whisper.py.

  python3 engine/stt.py <audio> --language ar --word-timestamps True --output-format json --output-dir <dir> --output-name words

About a hundred times faster than whisper on this machine's CPU. The keys are read from $VENICE_API_KEY or ~/.config/reels-ads/venice.key,
and $GROQ_API_KEY or ~/.config/reels-ads/groq.key. Scribe writes every false start and filler, so a take reads rougher than whisper made it.
Long audio is sent in pieces of about eight minutes, each ending in a pause, and the times are shifted back to the whole file.
Writes openai-whisper shaped JSON (segments[].words[] with start, end), or the text alone with --output-format txt.
"""
import argparse, json, os, re, subprocess, sys, tempfile, time, urllib.request, urllib.error, uuid

p = argparse.ArgumentParser()
p.add_argument("audio")
p.add_argument("--model", default="large-v3")
p.add_argument("--language", default="ar")
p.add_argument("--word-timestamps", default="False")
p.add_argument("--output-format", default="json")
p.add_argument("--output-dir", default=".")
p.add_argument("--output-name")
p.add_argument("--initial-prompt")
a = p.parse_args()

def secret(env, name):
    f = os.path.expanduser("~/.config/reels-ads/" + name)
    return os.environ.get(env) or (open(f).read().strip() if os.path.exists(f) else "")

def local():  # no hosted service can take it: this machine's own whisper does it (slower), nobody waits
    here = os.path.join(os.path.dirname(os.path.abspath(__file__)), "whisper.py")
    os.execvp("uv", ["uv", "run", "-q", here] + sys.argv[1:])

# Venice first (no daily cap; ElevenLabs Scribe, which hears every restart; $STT_MODEL for another of its models), then Groq (free, 100 requests a day), then this machine.
VENICE, key = secret("VENICE_API_KEY", "venice.key"), secret("GROQ_API_KEY", "groq.key")
if not VENICE and not key: local()

PIECE = 480.0

def length(path):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path], capture_output=True, text=True).stdout.strip())

def pauses(path):
    err = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-af", "silencedetect=noise=-32dB:d=0.35", "-f", "null", "-"], capture_output=True, text=True).stderr
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", err)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", err)]
    return [(s + e) / 2 for s, e in zip(starts, ends)]

def pieces(path):
    dur = length(path)
    if dur <= PIECE * 1.25: return [(0.0, dur)]
    mids, out, at = pauses(path), [], 0.0
    while dur - at > PIECE * 1.25:
        near = [m for m in mids if at + PIECE * 0.6 < m < at + PIECE * 1.2]
        cut = min(near, key=lambda m: abs(m - at - PIECE)) if near else at + PIECE
        out.append((at, cut)); at = cut
    out.append((at, dur))
    return out

def venice(flac):
    b = uuid.uuid4().hex
    fields = [("model", os.environ.get("STT_MODEL", "elevenlabs/scribe-v2")), ("language", a.language), ("timestamps", "true"), ("response_format", "json")]
    body = b"".join(f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode() for k, v in fields)
    body += f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="audio.flac"\r\nContent-Type: audio/flac\r\n\r\n'.encode() + open(flac, "rb").read() + f"\r\n--{b}--\r\n".encode()
    for attempt in range(5):
        req = urllib.request.Request("https://api.venice.ai/api/v1/audio/transcriptions", data=body,
                                     headers={"Authorization": "Bearer " + VENICE, "Content-Type": "multipart/form-data; boundary=" + b, "User-Agent": "stt-client/1.0"})
        try:
            with urllib.request.urlopen(req, timeout=600) as r: d = json.load(r)
            t = d.get("timestamps") or {}
            # Scribe writes every false start as its own word ("وبإمك-") and gives words only: sentences are made here, at its full stops and at pauses
            words = [dict(w, word=w["word"].strip().rstrip("،,-")) for w in t.get("word") or [] if w.get("word", "").strip(" ،,.-")]
            segs, run = t.get("segment") or [], []
            if not segs:
                for i, w in enumerate(words):
                    run.append(w)
                    gap = words[i + 1]["start"] - w["end"] if i + 1 < len(words) else 9
                    if w["word"][-1:] in ".؟?!" or gap > 0.7:
                        segs.append({"start": run[0]["start"], "end": w["end"], "text": " ".join(x["word"] for x in run)}); run = []
            for w in words: w["word"] = w["word"].rstrip(".؟?!") or w["word"]
            return {"text": d.get("text", ""), "words": words, "segments": segs}
        except urllib.error.HTTPError as e:
            text = e.read().decode(errors="replace")[:300]
            if e.code in (429, 500, 502, 503, 504) and attempt < 4: time.sleep(4 * (attempt + 1)); continue
            print(f"stt.py: Venice {e.code} {text}", file=sys.stderr, flush=True); return None
        except (urllib.error.URLError, TimeoutError) as e:
            if attempt < 4: time.sleep(5); continue
            print(f"stt.py: Venice {e}", file=sys.stderr, flush=True); return None

def send(flac):
    global VENICE
    if VENICE:
        r = venice(flac)
        if r is not None: return r
        VENICE = ""
    if not key: local()
    b = uuid.uuid4().hex
    fields = [("model", "whisper-" + a.model), ("language", a.language), ("response_format", "verbose_json"), ("temperature", "0"),
              ("timestamp_granularities[]", "word"), ("timestamp_granularities[]", "segment")]
    if a.initial_prompt: fields.append(("prompt", a.initial_prompt))
    body = b"".join(f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode() for k, v in fields)
    body += f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="audio.flac"\r\nContent-Type: audio/flac\r\n\r\n'.encode() + open(flac, "rb").read() + f"\r\n--{b}--\r\n".encode()
    for attempt in range(8):
        req = urllib.request.Request("https://api.groq.com/openai/v1/audio/transcriptions", data=body,
                                     headers={"Authorization": "Bearer " + key, "Content-Type": "multipart/form-data; boundary=" + b, "User-Agent": "stt-client/1.0"})
        try:
            with urllib.request.urlopen(req, timeout=600) as r: return json.load(r)
        except urllib.error.HTTPError as e:
            text = e.read().decode(errors="replace")[:400]
            if e.code in (429, 500, 502, 503, 504) and attempt < 7:
                wait = float(e.headers.get("retry-after") or 0) or 15 * (attempt + 1)
                if e.code == 429 and wait > 45: local()  # the free key's daily allowance is used up
                print(f"stt.py: {e.code}, waiting {wait:.0f} s", file=sys.stderr, flush=True); time.sleep(min(wait, 900) + 1); continue
            sys.exit(f"stt.py: {e.code} {text}")
        except (urllib.error.URLError, TimeoutError) as e:
            if attempt < 7: time.sleep(10); continue
            sys.exit(f"stt.py: {e}")

segments, texts = [], []
with tempfile.TemporaryDirectory() as tmp:
    for i, (s, e) in enumerate(pieces(a.audio)):
        flac = os.path.join(tmp, f"{i}.flac")
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", f"{s:.3f}", "-to", f"{e:.3f}", "-i", a.audio, "-vn", "-ac", "1", "-ar", "16000", flac], check=True)
        r = send(flac)
        words = [{"word": " " + w["word"].strip(), "start": round(w["start"] + s, 3), "end": round(w["end"] + s, 3), "probability": 1.0} for w in r.get("words") or []]
        texts.append(r.get("text", "").strip())
        segs = r.get("segments") or [{"start": 0, "end": e - s, "text": r.get("text", "")}]
        for n, g in enumerate(segs):
            a0, b0 = g["start"] + s, g["end"] + s
            last = n == len(segs) - 1
            mine = [w for w in words if (w["start"] + w["end"]) / 2 >= a0 - 1e-6 and ((w["start"] + w["end"]) / 2 < b0 or last)] if n else \
                   [w for w in words if (w["start"] + w["end"]) / 2 < b0 or last]
            words = [w for w in words if w not in mine]
            segments.append({"id": len(segments), "start": round(a0, 3), "end": round(b0, 3), "text": g.get("text", ""), "words": mine})
        print(f"stt.py: {e:.0f} s done", file=sys.stderr, flush=True)

name = a.output_name or os.path.splitext(os.path.basename(a.audio))[0]
os.makedirs(a.output_dir, exist_ok=True)
if a.output_format == "txt":
    open(os.path.join(a.output_dir, name + ".txt"), "w").write("\n".join(g["text"].strip() for g in segments) + "\n")
else:
    json.dump({"text": " ".join(texts), "segments": segments, "language": a.language}, open(os.path.join(a.output_dir, name + ".json"), "w"), ensure_ascii=False, indent=1)
