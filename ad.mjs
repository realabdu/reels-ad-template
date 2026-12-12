#!/usr/bin/env node
// One CLI for the whole pipeline. An ad lives in ads/<slug>/ (see README.md).
//   node ad.mjs new <slug> <video> [--lang ar]   raw footage -> ads/<slug>/ with a captions-only cut you can already render
//   node ad.mjs build <slug>                     config.mjs -> index.html, compositions/captions.html, cues.txt
//   node ad.mjs hf <slug> <args...>              any hyperframes command inside the ad (check, snapshot, preview, ...)
//   node ad.mjs render <slug> [draft|looks|delivery]   build + render to renders/<slug>-vN.mp4, then measure it
//   node ad.mjs footage <slug> [prep | still <second> [backdrop] | cutout]   the finishing pass of docs/FOOTAGE.md (grade in Resolve, skin, backdrop)
//   node ad.mjs lib [name]                       the scene library (library/scenes): list it, build the reel of all scenes or of one
//   node ad.mjs lib [name] snap <seconds,...> | check | render    look at it: frames, the layout check, library/reel.mp4 + library/catalogue.jpg
//   node ad.mjs scene <slug> <id> <name>         copy a library scene into an ad as compositions/<id>.html, ready for its words and times
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { homedir, tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { gen } from "./engine/gen.mjs";
import { names, reel, take } from "./engine/lib.mjs";
import { drift, lock, notes, scopes, table, write as writeTimeline } from "./engine/timeline.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));
const HF = "hyperframes@0.10.15"; // pinned so an ad re-renders the same later
// any openai-whisper compatible CLI. mlx_whisper needs Apple Silicon; everywhere else engine/whisper.py (faster-whisper, run by uv) takes the same flags
const WHISPER = process.env.AD_WHISPER ?? (process.platform === "darwin" ? "mlx_whisper --model mlx-community/whisper-large-v3-mlx" : `uv run -q ${join(dirname(fileURLToPath(import.meta.url)), "engine/whisper.py")} --model large-v3`);
const r3 = (t) => Number(t.toFixed(3));
const die = (msg) => { console.error(msg); process.exit(1); };

// run a command; returns stdout + stderr (ffmpeg reports on stderr). `show` streams it to the terminal instead.
function run(cmd, args, { show = false, cwd } = {}) {
  const p = spawnSync(cmd, args, { cwd, encoding: "utf8", stdio: show ? "inherit" : "pipe", maxBuffer: 1 << 28 });
  if (p.error) die(`${cmd}: ${p.error.message}`);
  if (p.status !== 0) die(`${cmd} ${args.join(" ")}\n${show ? "" : p.stderr}\nfailed with exit code ${p.status}`);
  return show ? "" : p.stdout + p.stderr;
}
// hyperframes drives a browser; two at once run this machine out of memory, so they queue on one lock (where `flock` exists)
const LOCK = spawnSync("flock", ["--version"]).status === 0 ? ["flock", join(tmpdir(), "reels-ads-browser.lock")] : [];
const hf = (cwd, args, show = true) => { const [cmd, ...pre] = [...LOCK, "npx", "-y", HF, ...args]; return spawnSync(cmd, pre, { cwd, encoding: "utf8", stdio: show ? "inherit" : "pipe", maxBuffer: 1 << 28 }); };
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
  let input = video, tone = "";
  if (["arib-std-b67", "smpte2084"].includes(st.color_transfer)) {
    // HDR (HLG / Dolby Vision / HDR10) looks washed out unless it is tone-mapped
    if (process.platform === "darwin") { // Apple's converter does it correctly for iPhone footage
      input = join(work, "sdr.mov");
      console.log("HDR footage: converting to SDR...");
      run("avconvert", ["--source", video, "--preset", "PresetHighestQuality", "--output", input, "--replace"]);
    } else { // elsewhere ffmpeg tone-maps (needs zscale), after the downscale so it stays quick
      console.log("HDR footage: tone-mapping to SDR...");
      tone = ",zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv";
    }
  }
  console.log("Measuring loudness...");
  const m = JSON.parse(run("ffmpeg", ["-hide_banner", "-nostats", "-i", input, "-vn", "-af", "loudnorm=I=-15:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"]).match(/\{[^{}]*"input_i"[^{}]*\}/)[0]);
  const loud = `loudnorm=I=-15:TP=-1.5:LRA=11:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true`;
  console.log(`Encoding assets/talk.mp4 (${W}x${H})...`);
  run("ffmpeg", ["-y", "-hide_banner", "-nostats", "-i", input, "-vf", `scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},fps=30${tone}`,
    "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-g", "30", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", // a keyframe every second: the cuts seek cleanly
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
  // endHold: 1, // seconds the last frame stays up after the speech, so the closing card can be read
  // footage: { backdrop: "library-depth" }, // a real grade, clean skin, another room: docs/FOOTAGE.md, then: node ad.mjs footage ${dir.split("/").pop()}

  // What plays: [in, out, major]. Delete the rows that are flubs, repeated takes or off-script.
  // A major cut (new sentence) gets the punch-in; a trim inside a sentence does not.
  cuts: [
${cutLines.join("\n")}
  ],

  // Footage layout by source second: ["card", t] = speaker card above the board,
  // ["tall", t, faceX] = close-up under the title plate (captions of that stretch need m: "tall" and two lines),
  // ["split", t, faceX] = graphics on the top half, the speaker on the bottom half with no frame, ["anim", t] = full-screen graphics, no speaker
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

// ── footage: the finishing pass of docs/FOOTAGE.md. Settings come from `footage` in config.mjs: { graded, audio, backdrop, skin, match, threads }
//   prep                      the raw clip -> work/hlg.mov, a 10-bit intermediate Resolve can read (the HDR signal is kept, Resolve does the conversion)
//   still <second> [backdrop] one frame of the graded clip, before | after, to judge skin and room before the long run
//   (no step)                 the graded clip -> assets/talk.mp4: skin cleaned, backdrop behind the speaker, only on the seconds the cuts use
async function footage(slug, [step, ...rest]) {
  const dir = adDir(slug), work = join(dir, "work");
  const c = (await import(join(dir, "config.mjs"))).default;
  const f = c.footage ?? {};
  const home = (p) => resolve(String(p).replace(/^~/, homedir()));
  const frames = (file) => run("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,nb_frames", "-of", "csv=p=0", file]).trim().split(",").map(Number);
  mkdirSync(work, { recursive: true });
  if (step === "prep") {
    const src = home(c.source), out = join(work, "hlg.mov");
    if (!existsSync(src)) die(`no such file: ${src} (source in config.mjs)`);
    const st = JSON.parse(run("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,color_primaries,color_transfer,color_space:stream_side_data=rotation", "-of", "json", src])).streams[0];
    const turned = Math.abs(st.side_data_list?.find((d) => d.rotation != null)?.rotation ?? 0) % 180 === 90;
    const portrait = turned ? st.width > st.height : st.height > st.width;
    const tag = (flag, v) => (v && v !== "unknown" ? [flag, v] : []);
    console.log("Writing work/hlg.mov (DNxHR HQX 10-bit, about 3 GB a minute)...");
    run("ffmpeg", ["-y", "-v", "error", "-i", src, "-vf", `scale=${portrait ? "-2:2560" : "2560:-2"}:flags=lanczos,fps=30`, "-c:v", "dnxhd", "-profile:v", "dnxhr_hqx", "-pix_fmt", "yuv422p10le",
      ...tag("-color_primaries", st.color_primaries), ...tag("-color_trc", st.color_transfer), ...tag("-colorspace", st.color_space), "-an", out], { show: true });
    const [w, h, n] = frames(out);
    return console.log(`ads/${slug}/work/hlg.mov  ·  ${w}x${h}, ${n} frames, ${(statSync(out).size / 2 ** 30).toFixed(1)} GB, transfer ${st.color_transfer ?? "unknown"}\nNext: grade it in Resolve and render to ${f.graded ?? `~/Videos/reels-ads/${slug}-graded.mov`} (docs/FOOTAGE.md, step 1)`);
  }
  if (step === "cutout") { // the speaker cut out of his background on the SPLIT stretches -> assets/cut-fg.mp4, cut-hole.mp4 (cutout: true in config.mjs)
    const talk = join(dir, "assets/talk.mp4"), end = c.cuts.at(-1)[1];
    if (!existsSync(talk)) die(`no ${talk}`);
    const only = (c.modes ?? []).flatMap(([m, t], i, all) => (m === "split" ? [[t, all[i + 1]?.[1] ?? end]] : []))
      .flatMap(([a, b]) => c.cuts.filter(([x, y]) => y > a - 0.5 && x < b + 0.5).map(([x, y]) => `${r3(Math.max(x, a - 0.5))}-${r3(Math.min(y, b + 0.5))}`));
    if (!only.length) die("config.mjs has no split stretch in modes: nothing to cut out");
    run("uv", ["run", "-q", "--python", "3.12", join(ROOT, "engine/cutout.py"), talk, join(dir, "assets"), "--only", only.join(","), "--threads", String(f.threads ?? 8)], { show: true });
    return console.log(`Set cutout: true in config.mjs and build. Run this again after the cut, the modes or the footage change.`);
  }
  const graded = home(f.graded ?? `~/Videos/reels-ads/${slug}-graded.mov`);
  if (!existsSync(graded)) die(`no graded clip at ${graded}: grade and render it first (docs/FOOTAGE.md, step 1), or set footage.graded in config.mjs`);
  const room = (name) => (name ? ["--backdrop", /[\/.]/.test(name) ? home(name) : join(ROOT, "backdrops", `${name}.jpg`)] : []);
  const look = [...(f.skin != null ? ["--strength", String(f.skin)] : []), ...(f.match != null ? ["--match", String(f.match)] : [])];
  const tool = ["run", "-q", "--python", "3.12", join(ROOT, "engine/retouch.py"), graded];
  if (step === "still") {
    if (!(Number(rest[0]) >= 0)) die("usage: node ad.mjs footage <slug> still <source second> [backdrop]");
    const name = rest[1] ?? f.backdrop, out = join(work, `still-${rest[0]}${name ? "-" + name.replace(/^.*\//, "").replace(/\.\w+$/, "") : ""}.jpg`);
    run("uv", [...tool, "--still", rest[0], "--out", out, ...room(name), ...look], { show: true });
    return console.log(`ads/${slug}/work/${out.split("/").pop()} (before | after, face crop) and its -full.jpg (the whole frame, to check edges)`);
  }
  if (step !== undefined) die("usage: node ad.mjs footage <slug> [prep | still <second> [backdrop] | cutout]");
  if (!c.cuts?.length) die("config.mjs has no cuts: fix the cut first, only the seconds it uses are processed");
  const talk = join(dir, "assets/talk.mp4"), out = join(work, "talk-new.mp4"), audio = home(f.audio ?? c.source);
  if (!existsSync(audio)) die(`no such file: ${audio} (the voice: footage.audio, or source, in config.mjs)`);
  run("uv", [...tool, out, "--audio", audio, "--only", c.cuts.map(([a, b]) => `${a}-${b}`).join(","), "--track", join(work, "face.json"), "--threads", String(f.threads ?? 8), ...room(f.backdrop), ...look], { show: true });
  const [w, h, n] = frames(out);
  if (existsSync(talk)) { // same frames, or every time in config.mjs would point somewhere else
    const was = frames(talk)[2];
    if (Math.abs(was - n) > 1) die(`work/talk-new.mp4 has ${n} frames, assets/talk.mp4 has ${was}: not installed. The graded clip must be the same clip at 30 fps.`);
    renameSync(talk, join(work, "talk-prev.mp4"));
  }
  renameSync(out, talk);
  console.log(`\nads/${slug}/assets/talk.mp4  ·  ${w}x${h}, ${n} frames (the one before is work/talk-prev.mp4)`);
  if (c.size?.[0] !== w || c.size?.[1] !== h) console.log(`config.mjs says size [${c.size}]: set size: [${w}, ${h}] and measure face again (work/face.json has the nose per frame).`);
}

// library/catalogue.jpg: the hero frame of every library scene (the board part of it), under its name
function catalogue(video, plan) {
  const work = join(ROOT, "library/.try/catalogue");
  rmSync(work, { recursive: true, force: true });
  mkdirSync(work, { recursive: true });
  plan.forEach((s, i) => {
    const png = join(work, `${String(i + 1).padStart(2, "0")}.png`);
    run("ffmpeg", ["-y", "-v", "error", "-ss", String(r3(s.start + s.hero)), "-i", video, "-frames:v", "1", "-vf", `${s.tall ? "crop=1080:340:0:10,pad=1080:680:0:170:color=0x24252b" : "crop=1080:680:0:926"},scale=540:-1`, png]);
    run("magick", [png, "-background", "#191a1f", "-fill", "#f6f0df", "-font", join(ROOT, "kit/fonts/Rubik-wght.ttf"), "-pointsize", "30", "-gravity", "center", "-size", "540x56", `caption:${String(i + 1).padStart(2, "0")}  ${s.name}`, "+swap", "-append", png]);
  });
  const out = join(ROOT, "library/catalogue.jpg");
  run("magick", ["montage", ...plan.map((s, i) => join(work, `${String(i + 1).padStart(2, "0")}.png`)), "-tile", "4x", "-geometry", "+6+6", "-background", "#191a1f", "-quality", "90", out]);
  return out;
}

// after picture lock, say what the cut now uses that the locked cut did not (the footage pass did not finish those seconds)
function warnDrift(dir, g) {
  const d = drift(dir, g);
  if (!d || (!d.added.length && !d.rate)) return;
  console.warn(`  cut changed since picture lock (${d.locked}):${d.rate ? ` speed ${d.rate[0]} -> ${d.rate[1]};` : ""}${d.added.length ? ` source seconds not in the locked cut: ${d.added.map(([a, b]) => `${a}-${b}`).join(", ")} (a finished footage does not cover them: docs/FOOTAGE.md).` : ""} Accept the new cut with: node ad.mjs lock <slug>`);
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
  const dir = adDir(slug);
  warnDrift(dir, await gen(dir));
} else if (cmd === "timeline") {
  // node ad.mjs timeline [slug]: the editor's view of one ad (tracks, pacing numbers, notes, lock), or the numbers of every ad side by side
  if (slug) {
    const dir = adDir(slug), g = await gen(dir), s = scopes(dir, g);
    warnDrift(dir, g);
    console.log("\n" + table([s]));
    if (s.look.length) console.log("\nto look at:\n" + s.look.map((x) => "  - " + x).join("\n"));
    const open = notes(dir, g).filter((n) => !n.done);
    if (open.length) console.log(`\nopen notes (${open.length}):\n` + open.map((n) => `  - ${n.where}  ${n.text}`).join("\n"));
    console.log("\n" + writeTimeline(dir, g));
  } else {
    const list = [];
    for (const a of readdirSync(join(ROOT, "ads")).filter((a) => existsSync(join(ROOT, "ads", a, "config.mjs")))) list.push(scopes(join(ROOT, "ads", a), await gen(join(ROOT, "ads", a))));
    console.log("\n" + table(list));
  }
} else if (cmd === "lock") {
  // node ad.mjs lock <slug>: picture lock. The cut is agreed; the footage pass and the scenes are made for it. A later change to it is reported on every build.
  const dir = adDir(slug), g = await gen(dir), l = lock(dir, g);
  console.log(`${slug}: picture locked ${l.locked} at ${g.speech} s of speech, ${g.segs.length} cuts (lock.json). Change the cut after this only for a reason; node ad.mjs lock ${slug} again to accept the new cut.`);
} else if (cmd === "hf") {
  process.exit(hf(adDir(slug), rest).status ?? 1);
} else if (cmd === "render") {
  const dir = adDir(slug);
  await gen(dir);
  mkdirSync(join(dir, "renders"), { recursive: true });
  const n = 1 + Math.max(0, ...readdirSync(join(dir, "renders")).map((x) => Number(x.match(/-v(\d+)\.mp4$/)?.[1] ?? 0)));
  const out = `renders/${slug}-v${n}.mp4`;
  if (hf(dir, ["render", "--quality", rest[0] ?? "looks", "--output", out]).status !== 0) die("render failed");
  const lufs = run("ffmpeg", ["-hide_banner", "-nostats", "-i", join(dir, out), "-vn", "-af", "ebur128", "-f", "null", "-"]).match(/I:\s+(-?[\d.]+) LUFS(?![\s\S]*I:\s+-?[\d.]+ LUFS)/)?.[1];
  console.log(`\nads/${slug}/${out}  ·  ${lufs} LUFS (target -15)`);
} else if (cmd === "footage") {
  await footage(slug, rest);
} else if (cmd === "lib") {
  // node ad.mjs lib [name] [snap <seconds> | check | render]: with a name, that scene alone (in library/.try/<name>), otherwise the whole reel
  const args = [slug, ...rest].filter((x) => x !== undefined), verbs = ["snap", "check", "render", "catalogue"];
  const name = args[0] && !verbs.includes(args[0]) ? args.shift() : null, [verb, arg] = args;
  if (name && !names().includes(name)) die(`no library scene "${name}" (have: ${names().join(", ")})`);
  let built;
  try { built = reel(name); } catch (e) { die(e.message); }
  const { dir, total, plan } = built;
  if (!verb) {
    const groups = [...new Set(plan.map((s) => s.group))];
    for (const g of groups) { console.log(`\n${g || "scenes"}`); for (const s of plan.filter((x) => x.group === g)) console.log(`  ${s.name.padEnd(20)} ${String(s.len).padStart(4)} s   ${s.use}`); }
    console.log(`\n${plan.length} scene${plan.length === 1 ? "" : "s"}, ${total} s: ${dir.replace(ROOT + "/", "")}/index.html   (look: node ad.mjs lib${name ? " " + name : ""} snap <seconds>, take one: node ad.mjs scene <slug> <id> <name>)`);
  } else if (verb === "snap") {
    // seconds are seconds inside the scene when a name is given (the scene starts at ${plan[0]?.start} s of its page), film seconds of the reel otherwise
    // with no seconds: the hero moment of every scene
    const times = arg ? arg.split(",").map((x) => r3(Number(x) + (name ? plan[0].start : 0))) : plan.map((s) => r3(s.start + s.hero));
    rmSync(join(dir, "snap"), { recursive: true, force: true });
    const p = hf(dir, ["snapshot", "--no-end", "--at", times.join(","), "-o", "snap"], false);
    if (p.status !== 0) die(p.stdout + p.stderr);
    console.log(readdirSync(join(dir, "snap")).filter((f) => /^(frame|contact)/.test(f)).map((f) => join(dir, "snap", f)).join("\n"));
  } else if (verb === "check") {
    process.exit(hf(dir, ["check", "--safe-zone", "reels"]).status ?? 1);
  } else if (verb === "render") {
    const out = name ? join(dir, `${name}.mp4`) : join(ROOT, "library/reel.mp4");
    if (hf(dir, ["render", "--quality", arg ?? "looks", "--workers", "2", "--output", out]).status !== 0) die("render failed");
    console.log(out);
    if (!name) console.log(catalogue(out, plan));
  } else if (verb === "catalogue") {
    // the catalogue again from the reel that is already rendered
    console.log(catalogue(join(ROOT, "library/reel.mp4"), plan));
  }
} else if (cmd === "scene") {
  const [id, name] = rest, dir = adDir(slug);
  if (!id || !name) die("usage: node ad.mjs scene <slug> <id> <name>   (names: node ad.mjs lib)");
  try {
    const t = take(dir, id, name);
    console.log(`${t.out.replace(ROOT + "/", "")}  ·  from library/scenes/${name}.html\n${t.cue ? `${t.cue.head}\n    ${t.cue.words}\nSet LEN = ${t.cue.len} and the AT times from these cues, and the words in TEXT.` : `${id} is not in cues.txt yet: add ["${id}", <source second>] to scenes in config.mjs, build, then set LEN and AT from cues.txt.`}`);
  } catch (e) { die(e.message); }
} else if (cmd !== undefined || import.meta.url === `file://${process.argv[1]}`) {
  die("usage:\n  node ad.mjs new <slug> <video> [--lang ar]\n  node ad.mjs build <slug>\n  node ad.mjs hf <slug> <hyperframes args...>\n  node ad.mjs render <slug> [draft|looks|delivery]\n  node ad.mjs footage <slug> [prep | still <second> [backdrop] | cutout]\n  node ad.mjs lib [name] [snap <seconds,...> | check | render]\n  node ad.mjs scene <slug> <id> <name>\n  node ad.mjs timeline [slug]\n  node ad.mjs lock <slug>");
}
