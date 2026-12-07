#!/usr/bin/env node
// One CLI for the whole pipeline. An ad lives in ads/<slug>/ (see README.md).
//   node ad.mjs new <slug> <video> [--lang ar]   raw footage -> ads/<slug>/ with a captions-only cut you can already render
//   node ad.mjs build <slug>                     config.mjs -> index.html, compositions/captions.html, cues.txt
//   node ad.mjs hf <slug> <args...>              any hyperframes command inside the ad (check, snapshot, preview, ...)
//   node ad.mjs render <slug> [draft|looks|delivery]   build + render to renders/<slug>-vN.mp4, then measure it
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { homedir } from "node:os";
import { fileURLToPath } from "node:url";
import { gen } from "./engine/gen.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));
const HF = "hyperframes@0.10.15"; // pinned so an ad re-renders the same later
const WHISPER = process.env.AD_WHISPER ?? "mlx_whisper --model mlx-community/whisper-large-v3-mlx"; // any openai-whisper compatible CLI
const r3 = (t) => Number(t.toFixed(3));
const die = (msg) => { console.error(msg); process.exit(1); };

// run a command; returns stdout + stderr (ffmpeg reports on stderr). `show` streams it to the terminal instead.
function run(cmd, args, { show = false, cwd } = {}) {
  const p = spawnSync(cmd, args, { cwd, encoding: "utf8", stdio: show ? "inherit" : "pipe", maxBuffer: 1 << 28 });
  if (p.error) die(`${cmd}: ${p.error.message}`);
  if (p.status !== 0) die(`${cmd} ${args.join(" ")}\n${show ? "" : p.stderr}\nfailed with exit code ${p.status}`);
  return show ? "" : p.stdout + p.stderr;
}
const adDir = (slug) => {
  if (!slug || !/^[a-z0-9][a-z0-9-]*$/.test(slug)) die("slug must be lowercase letters, digits and dashes, e.g. spring-offer");
  return join(ROOT, "ads", slug);
};

// ── ingest: any phone/camera file -> assets/talk.mp4 (SDR H.264, 30 fps, 1920x1080 or 1080x1920, voice at -15 LUFS)
function ingest(dir, video) {
  const work = join(dir, "work");
  mkdirSync(work, { recursive: true });
  mkdirSync(join(dir, "assets"), { recursive: true });
  const st = JSON.parse(run("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,color_transfer:stream_side_data=rotation", "-of", "json", video])).streams[0];
  const turned = Math.abs(st.side_data_list?.find((d) => d.rotation != null)?.rotation ?? 0) % 180 === 90;
  const portrait = turned ? st.width > st.height : st.height > st.width;
  const [W, H] = portrait ? [1080, 1920] : [1920, 1080];
  let input = video;
  if (["arib-std-b67", "smpte2084"].includes(st.color_transfer)) {
    // iPhone HDR (HLG / Dolby Vision) looks washed out unless it is tone-mapped; Apple's converter does that correctly
    if (process.platform !== "darwin") die("This footage is HDR. Convert it to SDR first (on a Mac this step is automatic).");
    input = join(work, "sdr.mov");
    console.log("HDR footage: converting to SDR...");
    run("avconvert", ["--source", video, "--preset", "PresetHighestQuality", "--output", input, "--replace"]);
  }
  console.log("Measuring loudness...");
  const m = JSON.parse(run("ffmpeg", ["-hide_banner", "-nostats", "-i", input, "-vn", "-af", "loudnorm=I=-15:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"]).match(/\{[^{}]*"input_i"[^{}]*\}/)[0]);
  const loud = `loudnorm=I=-15:TP=-1.5:LRA=11:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true`;
  console.log(`Encoding assets/talk.mp4 (${W}x${H})...`);
  run("ffmpeg", ["-y", "-hide_banner", "-nostats", "-i", input, "-vf", `scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},fps=30`,
    "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-g", "30", "-pix_fmt", "yuv420p", // a keyframe every second: the cuts seek cleanly
    "-af", loud, "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", join(dir, "assets/talk.mp4")]);
  return [W, H];
}

// ── transcribe: word-level timestamps -> words.json
function transcribe(dir, lang) {
  const wav = join(dir, "work/audio.wav");
  mkdirSync(join(dir, "work"), { recursive: true });
  run("ffmpeg", ["-y", "-hide_banner", "-nostats", "-i", join(dir, "assets/talk.mp4"), "-vn", "-ac", "1", "-ar", "16000", wav]);
  console.log(`Transcribing (${lang})...`);
  const [cmd, ...args] = WHISPER.split(" ");
  run(cmd, [...args, wav, "--language", lang, "--word-timestamps", "True", "--output-format", "json", "--output-dir", dir, "--output-name", "words"], { show: true });
}

// ── draft: pauses + words -> a first cut list, caption groups and one scene per sentence.
// silences: [[start, end], ...] of talk.mp4; words: [{ word, start, end }, ...]
export function draft(silences, words, duration) {
  // speech = what is left between the silences
  let spans = [], t = 0;
  for (const [a, b] of [...silences, [duration, duration]]) {
    if (a - t > 0.02) spans.push({ a: t, b: a, words: [] });
    t = Math.max(t, b);
  }
  if (!spans.length) return { cuts: [], caps: [], scenes: [] };
  // each word goes to the span it ENDS in (or the nearest one). Whisper stretches the start of a word back
  // over the pause before it, so a word's end is the reliable side.
  const dist = (s, x) => (x < s.a ? s.a - x : x > s.b ? x - s.b : 0);
  for (const w of words) {
    if (w.end - w.start < 0.03 || (w.probability ?? 1) < 0.15) continue; // whisper's stutter: a repeated word with no length
    const x = Math.max(w.start, w.end - 0.06);
    spans.reduce((best, s) => (dist(s, x) < dist(best, x) ? s : best)).words.push(w);
  }
  spans = spans.filter((s) => s.words.length); // breaths, clicks and room noise carry no words
  // pauses of 0.6 s or more are sentence ends (major cuts); shorter ones are trims inside a sentence
  spans.forEach((s, i) => { s.major = i === 0 || s.a - spans[i - 1].b >= 0.6; });
  const cuts = spans.map((s, i) => {
    const endsSentence = i + 1 === spans.length || spans[i + 1].major;
    // sound that runs on long after the last word is a breath or a filler, not speech
    const tail = s.b - s.words.at(-1).end;
    if (tail > 0.45) { s.trimmed = r3(tail - 0.18); s.b = s.words.at(-1).end + 0.18; }
    return [r3(Math.max(0, s.a - (s.major ? 0.06 : 0.04))), r3(Math.min(duration, s.b + (endsSentence ? 0.09 : 0.04))), s.major];
  });
  cuts.forEach((c, i) => { if (i && c[0] < cuts[i - 1][1]) c[0] = cuts[i - 1][1]; });
  // caption groups: at most 6 words / 28 characters (Latin letters and digits are about twice as wide), never across a cut
  const width = (ws) => ws.join(" ").replace(/[A-Za-z0-9]/g, "xx").length;
  const caps = [];
  spans.forEach((s, i) => {
    let g = [];
    const flush = () => { if (g.length) caps.push({ m: "card", cut: i, l: [g] }); g = []; };
    for (const w of s.words) {
      const text = w.word.trim().replace(/[.,،]+$/, "");
      if (!text) continue;
      if (g.length && (g.length >= 6 || width([...g.map((x) => x[0]), text]) > 28)) flush();
      g.push([text, r3(Math.min(Math.max(w.start, s.a), s.b - 0.05))]); // a start inside the pause means "as the speech resumes"
    }
    flush();
    // no one-word orphan at the end of a sentence
    const last = caps[caps.length - 1], prev = caps[caps.length - 2];
    if (last?.cut === i && prev?.cut === i && last.l[0].length === 1 && prev.l[0].length > 2) last.l[0].unshift(prev.l[0].pop());
  });
  const scenes = cuts.filter((c) => c[2]).map((c, i) => ["s" + String(i + 1).padStart(2, "0"), c[0]]);
  return { cuts, caps, scenes, spans };
}

function writeDraft(dir, video, size, lang) {
  const talk = join(dir, "assets/talk.mp4");
  const duration = Number(run("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", talk]).trim());
  const log = run("ffmpeg", ["-hide_banner", "-nostats", "-i", talk, "-vn", "-af", "silencedetect=noise=-35dB:d=0.2", "-f", "null", "-"]);
  const starts = [...log.matchAll(/silence_start: ([\d.]+)/g)].map((x) => Number(x[1]));
  const ends = [...log.matchAll(/silence_end: ([\d.]+)/g)].map((x) => Number(x[1]));
  const silences = starts.map((a, i) => [a, ends[i] ?? duration]);
  const words = JSON.parse(readFileSync(join(dir, "words.json"), "utf8")).segments.flatMap((s) => s.words ?? []);
  const d = draft(silences, words, duration);
  const q = JSON.stringify;
  const cutLines = d.cuts.map(([a, b, major], i) => `    [${a}, ${b}${major ? ", 1" : ""}], // ${d.spans[i].words.map((w) => w.word.trim()).join(" ")}${d.spans[i].trimmed ? `   (cut ${d.spans[i].trimmed} s of sound after the last word)` : ""}`);
  const capLines = d.caps.map((g) => `    { m: "card", l: [[${g.l[0].map(([w, t]) => `[${q(w)}, ${t}]`).join(", ")}]] },`);
  writeFileSync(join(dir, "config.mjs"), `// Drafted by \`node ad.mjs new\`. Every time below is a SOURCE second of assets/talk.mp4.
// Edit this file, then: node ad.mjs build ${dir.split("/").pop()}      (how to finish the ad: .claude/skills/make-ad/SKILL.md)
const H = 1; // caption highlight flag: ["word", 12.3, H]
export default {
  source: ${q(video)},
  lang: ${q(lang)},
  size: [${size.join(", ")}], // talk.mp4 pixels
  face: [${size[0] / 2}, ${Math.round(size[1] * 0.3)}], // TODO measure: where the speaker's face sits in talk.mp4 (x, y)
  // cardZoom: ${size[0] < size[1] ? 0.8 : 1}, // lower it when the head does not fit the speaker card: more footage in a narrower card
  layout: "full", // "full" fills the frame; "safe" keeps everything above Meta's bottom 35%
  rate: 1.08, // speech speed-up, pitch kept (1 = as recorded)

  // What plays: [in, out, major]. Delete the rows that are flubs, repeated takes or off-script.
  // A major cut (new sentence) gets the punch-in; a trim inside a sentence does not.
  cuts: [
${cutLines.join("\n")}
  ],

  // Footage layout by source second: ["card", t] = speaker card above the board,
  // ["tall", t, faceX] = close-up under the title plate (captions of that stretch need m: "tall" and two lines)
  modes: [["card", ${d.cuts[0]?.[0] ?? 0}]],

  // Graphic scenes (compositions/<id>.html), by the source second each starts on. One idea per scene, 2-5 s each.
  scenes: [
    ${d.scenes.map(([id, t]) => `["${id}", ${t}]`).join(", ")},
  ],

  // Captions: lines of [word, source second, H?]. Fix the wording, mark the key words with H.
  caps: [
${capLines.join("\n")}
  ],

  // Sound effects: [file, scene, second inside the scene, volume], only where a sticker visibly lands.
  // Files: pop, click-soft, impact, ping. The whoosh on every layout move is added by the engine.
  sfx: [],
};
`);
  console.log(`Drafted config.mjs: ${d.cuts.length} cuts (${r3(d.cuts.reduce((n, c) => n + c[1] - c[0], 0))} s of ${r3(duration)} s kept), ${d.caps.length} caption groups, ${d.scenes.length} scenes.`);
}

const [, , cmd, slug, ...rest] = process.argv;
if (cmd === "new") {
  const dir = adDir(slug);
  const lang = rest.includes("--lang") ? rest[rest.indexOf("--lang") + 1] : "ar";
  const video = rest.find((a, i) => !a.startsWith("--") && rest[i - 1] !== "--lang");
  // each step is skipped when its output exists, so a failed run picks up where it stopped
  let size;
  if (!existsSync(join(dir, "assets/talk.mp4"))) {
    if (!video) die("usage: node ad.mjs new <slug> <video> [--lang ar]");
    const path = resolve(video.replace(/^~/, homedir()));
    if (!existsSync(path)) die(`no such file: ${path}`);
    size = ingest(dir, path);
  }
  if (!existsSync(join(dir, "words.json"))) transcribe(dir, lang);
  if (!existsSync(join(dir, "config.mjs"))) {
    size ??= run("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", join(dir, "assets/talk.mp4")]).trim().split(",").map(Number);
    writeDraft(dir, video ?? "", size, lang);
  } else console.log("config.mjs exists, kept as is.");
  await gen(dir);
  console.log(`\nNext: read ads/${slug}/config.mjs, then follow .claude/skills/make-ad/SKILL.md`);
} else if (cmd === "build") {
  await gen(adDir(slug));
} else if (cmd === "hf") {
  const p = spawnSync("npx", ["-y", HF, ...rest], { cwd: adDir(slug), stdio: "inherit" });
  process.exit(p.status ?? 1);
} else if (cmd === "render") {
  const dir = adDir(slug);
  await gen(dir);
  mkdirSync(join(dir, "renders"), { recursive: true });
  const n = 1 + Math.max(0, ...readdirSync(join(dir, "renders")).map((x) => Number(x.match(/-v(\d+)\.mp4$/)?.[1] ?? 0)));
  const out = `renders/${slug}-v${n}.mp4`;
  run("npx", ["-y", HF, "render", "--quality", rest[0] ?? "looks", "--output", out], { cwd: dir, show: true });
  const lufs = run("ffmpeg", ["-hide_banner", "-nostats", "-i", join(dir, out), "-vn", "-af", "ebur128", "-f", "null", "-"]).match(/I:\s+(-?[\d.]+) LUFS(?![\s\S]*I:\s+-?[\d.]+ LUFS)/)?.[1];
  console.log(`\nads/${slug}/${out}  ·  ${lufs} LUFS (target -15)`);
} else if (cmd !== undefined || import.meta.url === `file://${process.argv[1]}`) {
  die("usage:\n  node ad.mjs new <slug> <video> [--lang ar]\n  node ad.mjs build <slug>\n  node ad.mjs hf <slug> <hyperframes args...>\n  node ad.mjs render <slug> [draft|looks|delivery]");
}
