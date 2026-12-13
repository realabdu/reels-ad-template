# /// script
# requires-python = ">=3.10,<3.13"
# dependencies = ["faster-whisper>=1.1"]
# ///
"""Transcriber for machines without mlx_whisper (Linux, Windows). Takes the same flags ad.mjs and the playbook pass to mlx_whisper:

    uv run engine/whisper.py <audio> [--model large-v3] --language ar [--word-timestamps True]
        --output-format json|txt --output-dir <dir> [--output-name <name>]

Runs on the CPU (a few minutes per ad). For an NVIDIA GPU add the CUDA libraries, which are a 1.3 GB download:
    uv run --with nvidia-cublas-cu12 --with "nvidia-cudnn-cu12>=9,<10" engine/whisper.py ...
Writes openai-whisper shaped JSON (segments[].words[] with start, end, probability).
One transcription runs at a time on a machine: a second call waits for the first (large-v3 holds up to 6 GB, and three at once beside a
footage run brought a 16 GB machine to a stop).
"""
import argparse, ctypes, glob, json, os, subprocess, sys, tempfile

import numpy as np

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

try:
    import fcntl
    _one = open(os.path.join(tempfile.gettempdir(), "reels-ads-whisper.lock"), "w")
    fcntl.flock(_one, fcntl.LOCK_EX)  # held until this process ends
except ImportError:  # Windows: no lock
    pass

# mlx model ids name the same weights: mlx-community/whisper-large-v3-mlx -> large-v3, ...-large-v3-turbo -> large-v3-turbo
model = a.model.split("/")[-1].removeprefix("whisper-").removesuffix("-mlx")


def load():
    from faster_whisper import WhisperModel
    try:
        import nvidia.cublas.lib, nvidia.cudnn.lib  # the pip wheels are not on the loader path: load them by hand
        for lib in (nvidia.cublas.lib, nvidia.cudnn.lib):
            for so in sorted(glob.glob(os.path.join(list(lib.__path__)[0], "*.so*"))):
                ctypes.CDLL(so, mode=ctypes.RTLD_GLOBAL)
        m = WhisperModel(model, device="cuda", compute_type="float16")
        list(m.transcribe(audio[:16000], language=a.language, condition_on_previous_text=False)[0])  # fails here if CUDA cannot run
        return m
    except Exception as e:
        if not isinstance(e, ImportError): print(f"GPU unavailable ({type(e).__name__}: {str(e)[:120]}), using the CPU", file=sys.stderr)
        return WhisperModel(model, device="cpu", compute_type="int8", cpu_threads=os.cpu_count() or 4)


# ffmpeg decodes (it is part of the pipeline anyway), so any audio or video file works
audio = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", a.audio, "-vn", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
words = a.word_timestamps.lower() == "true"
segments, info = load().transcribe(
    audio, language=a.language, word_timestamps=words, beam_size=5,
    condition_on_previous_text=False,  # repeated takes otherwise get "corrected" into each other
    vad_filter=True, vad_parameters={"min_silence_duration_ms": 400, "speech_pad_ms": 250},  # without it a silent start makes large-v3 skip the first 30 s and invent a line
    initial_prompt=a.initial_prompt,
)
out = {"text": "", "language": a.language, "segments": []}
for s in segments:
    seg = {"id": len(out["segments"]), "start": s.start, "end": s.end, "text": s.text}
    if words:
        seg["words"] = [{"word": w.word, "start": w.start, "end": w.end, "probability": w.probability} for w in (s.words or [])]
    out["segments"].append(seg)
    out["text"] += s.text
    print(f"[{s.start:7.2f} -> {s.end:7.2f}] {s.text}", flush=True)

name = a.output_name or os.path.splitext(os.path.basename(a.audio))[0]
os.makedirs(a.output_dir, exist_ok=True)
path = os.path.join(a.output_dir, f"{name}.{a.output_format}")
with open(path, "w", encoding="utf8") as f:
    if a.output_format == "json":
        json.dump(out, f, ensure_ascii=False, indent=1)
    else:
        f.write("\n".join(s["text"].strip() for s in out["segments"]) + "\n")
