#!/usr/bin/env node
// The course format: one 16:9 lesson per folder in lessons/<slug>/ (docs/COURSE.md, .claude/skills/make-lesson/SKILL.md).
//   node lesson.mjs new <slug> <camera video> [--screen <obs screen.mkv>] [--words <whisper json>] [--lang ar]
//                                                 the take -> lessons/<slug>/: talk.mp4, the screen and the cursor on the camera's clock, words, a draft config
//   node lesson.mjs join <slug> <part> <part>...  a lesson recorded in parts: the parts (each ingested with new) become one lesson on one clock
//   node lesson.mjs build <slug>                  config.mjs -> the cut (assets/cut-*.mp4, when the cut changed), index.html, captions, cues.txt
//   node lesson.mjs hf <slug> <args...>           any hyperframes command inside the lesson
//   node lesson.mjs snap <slug> <film seconds,...>   frames of the film at those seconds -> lessons/<slug>/snap/
//   node lesson.mjs frame <slug> <source seconds,...>   the screen recording (and the camera) at those SOURCE seconds -> snap/src-<s>.jpg: for marks, zooms, hide
//   node lesson.mjs render <slug> [draft|looks] [--from s] [--to s] [--workers N] [--no-check]   check (an error stops it), then -> renders/<slug>-vN.mp4 (a part: renders/<slug>-part.mp4)
//   node lesson.mjs web <slug>... [--to <folder>] a copy of the newest render under 30 MB, for the review page -> work/course/web/<slug>.mp4
//   node lesson.mjs clean <slug>... [--media]     delete the renders a newer one replaced; --media: also the cut and ingest files of a FINISHED lesson
//   node lesson.mjs recheck <slug>                the finished cut transcribed again and compared with the captions: lines said twice, fillers, pauses
//   node lesson.mjs script <slug>                 the kept speech as text with source seconds, for reading the cut
//   node lesson.mjs words <slug> [from to]        every heard word with its second; hear <slug> <from> <to>: a stretch transcribed again
//   node lesson.mjs grade <slug> sample           a sample clip for setting the look in DaVinci Resolve (build puts the look on the cut)
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { homedir, tmpdir } from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";
import { gen, plan } from "./engine/course.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));
const HF = "hyperframes@0.10.15"; // the same pin as ad.mjs
// On a machine with an NVIDIA card the CUDA libraries are added, so whisper runs on the card (about twenty times faster than the CPU);
// engine/whisper.py falls back to the CPU by itself when the card cannot run it.
const CUDA = process.env.AD_CUDA === "1" && process.platform === "linux" && spawnSync("nvidia-smi", ["-L"]).status === 0 ? "--with nvidia-cublas-cu12 --with nvidia-cudnn-cu12>=9,<10 " : "";
const HOSTED = process.env.VENICE_API_KEY || process.env.GROQ_API_KEY || ["venice.key", "groq.key"].some((k) => existsSync(join(homedir(), ".config/reels-ads", k))); // a key: the hosted whisper (engine/stt.py), minutes become seconds
const WHISPER = process.env.AD_WHISPER ?? (HOSTED ? `python3 ${join(ROOT, "engine/stt.py")} --model large-v3` : process.platform === "darwin" ? "mlx_whisper --model mlx-community/whisper-large-v3-mlx" : `uv run -q ${CUDA}${join(ROOT, "engine/whisper.py")} --model large-v3`);
// one whisper on the graphics card at a time; the hosted one needs no queue (a queue behind a stuck job has no end)
const WLOCK = () => (!HOSTED && LOCK.length ? ["flock", join(homedir(), ".cache/reels-ads-whisper.lock")] : []);
const r3 = (t) => Number(t.toFixed(3));
const die = (msg) => { console.error(msg); process.exit(1); };
function run(cmd, args, { show = false, cwd } = {}) {
  const p = spawnSync(cmd, args, { cwd, encoding: "utf8", stdio: show ? "inherit" : "pipe", maxBuffer: 1 << 28 });
  if (p.error) die(`${cmd}: ${p.error.message}`);
  if (p.status !== 0) die(`${cmd} ${args.join(" ")}\n${show ? "" : p.stderr}\nfailed with exit code ${p.status}${p.signal ? ` (signal ${p.signal})` : ""}`);
  return show ? "" : p.stdout + p.stderr;
}
const LOCK = spawnSync("flock", ["--version"]).status === 0 ? ["flock", join(tmpdir(), "reels-ads-browser.lock")] : [];
const hf = (cwd, args, show = true) => { const [cmd, ...pre] = [...LOCK, "npx", "-y", HF, ...args]; return spawnSync(cmd, pre, { cwd, encoding: "utf8", stdio: show ? "inherit" : "pipe", maxBuffer: 1 << 28 }); };
// the long ffmpeg jobs (a cut is two encodes of the whole lesson) run one at a time on the machine, whichever agent starts them
const HEAVY = LOCK.length ? ["flock", [join(homedir(), ".cache/reels-ads-heavy.lock"), "ffmpeg"]] : ["ffmpeg", []];
const dirOf = (slug) => {
  if (!slug || !/^[a-z0-9][a-z0-9-]*$/.test(slug)) die("slug must be lowercase letters, digits and dashes, e.g. l02-first-chat");
  return join(ROOT, "lessons", slug);
};
const home = (p) => resolve(String(p).replace(/^~/, homedir()));
const opt = (rest, name) => (rest.includes(name) ? rest[rest.indexOf(name) + 1] : null);
// A full disk stopped the work four times in one batch (a 4K take is 6 GB, its ingest 2 GB more, a render's frames 3 GB): stop before, not halfway.
const freeGB = () => Number(run("df", ["--output=avail", "-BM", ROOT]).trim().split("\n").at(-1).replace(/\D/g, "")) / 1024;
const room = (gb, what) => { const f = freeGB(); if (f < gb) die(`Only ${f.toFixed(1)} GB free on the disk; ${what} needs about ${gb} GB. Free some first: node lesson.mjs clean <finished lessons> [--media] (docs/COURSE.md, "The disk").`); };

// The narration chain for the DJI MIC MINI on the phone (from the old course repo, where it was tuned by ear): less mud, a little presence and air,
// de-ess, light compression. Loudness is set after it in two passes, so the level is the same in every lesson.
const VOICE = "pan=mono|c0=c0,highpass=f=70,equalizer=f=250:t=q:w=1.2:g=-2.5,equalizer=f=4200:t=q:w=1:g=2,highshelf=f=10000:g=2,deesser=i=0.3,acompressor=threshold=-24dB:ratio=2.2:attack=12:release=150:knee=6";
const TONE = ",zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p";

// ── ingest: the phone take -> assets/talk.mp4 (1920x1080, 30 fps constant, SDR, the voice at -15 LUFS). Its clock is the lesson's clock.
function ingest(dir, video) {
  mkdirSync(join(dir, "assets"), { recursive: true });
  mkdirSync(join(dir, "work"), { recursive: true });
  const st = JSON.parse(run("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,color_transfer", "-of", "json", video])).streams[0];
  const hdr = ["arib-std-b67", "smpte2084"].includes(st.color_transfer);
  console.log(`Measuring the voice...`);
  const m = JSON.parse(run("ffmpeg", ["-hide_banner", "-nostats", "-i", video, "-vn", "-af", `${VOICE},loudnorm=I=-15:TP=-1.5:LRA=11:print_format=json`, "-f", "null", "-"]).match(/\{[^{}]*"input_i"[^{}]*\}/)[0]);
  const loud = `loudnorm=I=-15:TP=-1.5:LRA=11:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true`;
  console.log(`Encoding assets/talk.mp4 (1920x1080, 30 fps${hdr ? ", HDR tone-mapped to SDR" : ""})...`);
  const part = join(dir, "assets/talk.part.mp4");
  run("ffmpeg", ["-y", "-hide_banner", "-nostats", "-hwaccel", "auto", "-i", video, "-vf", `scale=1920:1080:force_original_aspect_ratio=increase:flags=bicubic,crop=1920:1080,fps=30${hdr ? TONE : ""}`,
    "-c:v", "libx264", "-crf", "18", "-preset", "fast", "-g", "30", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
    "-af", `${VOICE},${loud},aresample=48000`, "-ac", "2", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", part]);
  renameSync(part, join(dir, "assets/talk.mp4"));
}

// ── the screen recording and its cursor log, moved onto the camera's clock (camera time = screen time + offset, from the sound both heard)
function screen(dir, video, file) {
  const said = run("uv", ["run", "-q", join(ROOT, "engine/sync.py"), video, file]); // a weak match adds a warning line after the result
  const sync = JSON.parse(said.match(/^\{.*\}$/m)[0]);
  if (/weak match/.test(said)) console.log(said.match(/weak match.*/)[0]);
  const off = Math.round(sync.offset * 30) / 30; // whole frames
  writeFileSync(join(dir, "work/sync.json"), JSON.stringify({ ...sync, used: off }, null, 2) + "\n");
  console.log(`Screen: camera time = screen time ${off >= 0 ? "+" : "-"} ${Math.abs(off).toFixed(3)} s (measured ${sync.offset}, drift ${sync.drift} s over the take)`);
  const shift = off >= 0 ? `tpad=start_duration=${off}:color=black` : `trim=start=${-off},setpts=PTS-STARTPTS`;
  const part = join(dir, "assets/screen.part.mp4");
  run("ffmpeg", ["-y", "-hide_banner", "-nostats", "-i", file, "-map", "0:v:0", "-vf", `fps=30,scale=1920:1080:flags=lanczos,${shift}`,
    "-c:v", "libx264", "-crf", "17", "-preset", "fast", "-g", "30", "-pix_fmt", "yuv420p", "-an", "-movflags", "+faststart", part]);
  renameSync(part, join(dir, "assets/screen.mp4"));
  // the cursor log: [t on the camera clock, x, y, left button] in fractions of the screen, 30 samples a second
  const log = `${file}.cursor.jsonl`;
  if (!existsSync(log)) return console.warn(`no cursor log next to the screen file (${log}): the lesson gets no drawn cursor`);
  const rows = readFileSync(log, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l));
  const meta = rows.find((r) => r.type === "metadata") ?? { width: 2560, height: 1440 };
  const pts = rows.filter((r) => r.t != null).map((r) => [r3(r.t + off), Number((r.x / meta.width).toFixed(4)), Number((r.y / meta.height).toFixed(4)), r.left ? 1 : 0, r.visible === false ? 0 : 1]);
  writeFileSync(join(dir, "work/cursor.json"), JSON.stringify(pts) + "\n");
  console.log(`Cursor: ${pts.length} samples, ${pts.filter((p, i) => p[3] && !(pts[i - 1]?.[3])).length} clicks`);
}

function transcribe(dir, lang) {
  const wav = join(dir, "work/audio.wav");
  run("ffmpeg", ["-y", "-hide_banner", "-nostats", "-i", join(dir, "assets/talk.mp4"), "-vn", "-ac", "1", "-ar", "16000", wav]);
  console.log(`Transcribing (${lang})...`);
  const [cmd, ...args] = WHISPER.split(" ");
  run(cmd, [...args, wav, "--language", lang, "--word-timestamps", "True", "--output-format", "json", "--output-dir", dir, "--output-name", "words"], { show: true });
}

// The pauses: where the voice (20 ms loudness; the voice sits at -15 LUFS in every lesson) stays under -34 dB for a quarter second or more.
// ffmpeg's silencedetect looks at single samples and misses most pauses in a room with a little noise.
function silences(dir) {
  const talk = join(dir, "assets/talk.mp4");
  const p = spawnSync("ffmpeg", ["-v", "error", "-i", talk, "-vn", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], { maxBuffer: 1 << 30 });
  if (p.status !== 0) die(`ffmpeg could not read ${talk}`);
  const x = new Float32Array(p.stdout.buffer, p.stdout.byteOffset, p.stdout.byteLength >> 2), N = 320, list = [];
  const quiet = (k) => { let e = 0; for (let i = k * N; i < (k + 1) * N; i++) e += x[i] * x[i]; return 10 * Math.log10(e / N + 1e-12) < -34; };
  const frames = Math.floor(x.length / N);
  let from = -1;
  for (let k = 0; k <= frames; k++) {
    const q = k < frames && quiet(k);
    if (q && from < 0) from = k;
    if (!q && from >= 0) { if (k - from >= 13) list.push([r3(from * 0.02), r3(k * 0.02)]); from = -1; }
  }
  writeFileSync(join(dir, "work/silences.json"), JSON.stringify({ duration: r3(x.length / 16000), silences: list }) + "\n");
}

function draftConfig(dir, slug, video, screenFile, lang) {
  const { duration } = JSON.parse(readFileSync(join(dir, "work/silences.json"), "utf8"));
  const segs = JSON.parse(readFileSync(join(dir, "words.json"), "utf8")).segments;
  const first = segs[0]?.start ?? 0, last = segs.at(-1)?.end ?? duration;
  const q = JSON.stringify;
  writeFileSync(join(dir, "config.mjs"), `// Drafted by \`node lesson.mjs new\`. Every time below is a SOURCE second of assets/talk.mp4 (the camera's clock).
// Edit, then: node lesson.mjs build ${slug}      (how to finish the lesson: .claude/skills/make-lesson/SKILL.md)
export default {
  title: "", // the lesson's name, on the opening chip
  number: 0, // its number in the course
  source: ${q(video)},${screenFile ? `\n  screen: ${q(screenFile)},` : ""}
  lang: ${q(lang)},
  endHold: 1.5, // seconds the last frame is held

  // What stays, coarsely: [in, out, "what it is"]. The build trims the pauses inside each take by itself (pause, below).
  // Leave out false starts, repeated takes and chatter by ending one take before them and starting the next after.
  takes: [
    [${r3(Math.max(0, first - 0.2))}, ${r3(Math.min(duration, last + 0.3))}, "the whole take"],
  ],

  // Cut out of the takes, to the second: [from, to] (a stumble, a line said twice). Cut on a quiet moment.
  drop: [],
  // Silent stretches are cut in every layout. fast: true plays silent mouse work fast instead: only when the person asks for it.

  // The lesson's parts: ["name", source second it starts]. They are the outline beside the screen and the ticks on the progress line.
  parts: [],

  // Layout by source second: "full" (the speaker fills the frame), "board" (the speaker beside the chalkboard: graphics),
  // "screen" (the screen recording with the cursor, the speaker small beside it).
  modes: [["full", 0]],

  // Graphic scenes on the board (compositions/<id>.html, or a ready-made one: ["s01", t, { kind: "points", ... }]).
  scenes: [],

  // Marks on the screen recording: [from, to, [x0, y0, x1, y1] in fractions of the screen, "label"?]
  marks: [],

  // Boxes are read from: node lesson.mjs frame ${slug} <source seconds,...>  (the screen is already on this clock: no offset to add).
  // zooms: [from, to, box]. A zoom must not hide a click: start it after the click that opens what it shows (the build warns).
  zooms: [],
  // hide: [from, to, box]: blurred in the film. His email, an account or Organization ID, a QR code, a key, client names (docs/COURSE.md).
  hide: [],

  // Whisper's mistakes. swap: everywhere, ["as heard", "as it should read"] (several words -> one caption word; "" removes them).
  // fix: one word, [its source second, "the right word"]. add: a word whisper did not hear, [second, "word", length?].
  // key: source seconds of the few words that go in the red box.
  swap: [["كلود", "Claude"]],
  fix: [],
  add: [],
  key: [],
  sfx: [],
};
`);
}

const versions = (dir, slug) => (existsSync(join(dir, "renders")) ? readdirSync(join(dir, "renders")) : []).flatMap((x) => (new RegExp(`^${slug}-v(\\d+)\\.mp4$`).test(x) ? [Number(x.match(/-v(\d+)\.mp4$/)[1])] : [])).sort((p, q) => p - q);

// ── the cut as files: the kept seconds of talk.mp4 (picture and voice) and screen.mp4 joined into one clip each, frame for frame.
// One long clip per track is what lets a ten minute lesson render: hundreds of separate <video> cuts do not.
function cutMedia(dir, p) {
  const talkStat = statSync(join(dir, "assets/talk.mp4"));
  // the look (docs/COURSE.md, "The grade") goes on in the same encode as the cut: only the kept frames are graded, and the picture is encoded once
  const cube = [join(dir, "grade.cube"), join(ROOT, "kit/grade-sdr.cube")].find(existsSync);
  const look = cube ? `,lut3d=file=${cube}:interp=tetrahedral` : "";
  const hides = p.hasScreen ? p.cfg.hide ?? [] : [];
  const key = JSON.stringify([p.segs.map((s) => [s.f0, s.f1, s.step]), p.hold, p.hasScreen, talkStat.size, Math.round(talkStat.mtimeMs), ...(hides.length ? [hides] : []), cube ? [cube.replace(ROOT + "/", ""), statSync(cube).size, Math.round(statSync(cube).mtimeMs)] : null]);
  const stamp = join(dir, "work/cut.key"), outs = ["cut-talk.mp4", ...(p.hasScreen ? ["cut-screen.mp4"] : [])].map((n) => join(dir, "assets", n));
  if (existsSync(stamp) && readFileSync(stamp, "utf8") === key && outs.every(existsSync)) return false;
  console.log(`Cutting: ${p.segs.length} pieces, ${p.speech} s of ${r3(p.duration)} s${cube ? `, with the look of ${cube.replace(ROOT + "/", "")}` : ""}...`);
  // a fast piece keeps every step-th frame and is silent
  // in groups of 50: ffmpeg refuses a sum of more than 100 terms ("Cannot allocate memory"), and a lesson can have more pieces than that
  const terms = p.segs.map((s) => `between(n\\,${s.f0}\\,${s.f1 - 1})${s.step > 1 ? `*not(mod(n-${s.f0}\\,${s.step}))` : ""}`);
  const sel = Array.from({ length: Math.ceil(terms.length / 50) }, (_, i) => `(${terms.slice(i * 50, i * 50 + 50).join("+")})`).join("+");
  const hold = p.hold ? `,tpad=stop_mode=clone:stop_duration=${p.hold}` : "";
  const wav = join(dir, "work/talk.wav");
  if (!existsSync(wav)) run("ffmpeg", ["-y", "-v", "error", "-i", join(dir, "assets/talk.mp4"), "-vn", "-c:a", "pcm_s16le", wav]);
  // the voice: each piece cut on the sample (1600 samples a frame), 6 ms fades at the joins so no cut clicks
  const N = p.segs.length;
  const au = p.segs.map((s, i) => (s.step > 1
    ? `anullsrc=r=48000:cl=stereo,atrim=end_sample=${s.n * 1600}[a${i}]`
    : `[1:a]atrim=start_sample=${s.f0 * 1600}:end_sample=${s.f1 * 1600},asetpts=PTS-STARTPTS,afade=t=in:d=0.006,afade=t=out:st=${r3((s.f1 - s.f0) / 30 - 0.006)}:d=0.006[a${i}]`)).join(";\n");
  const script = join(dir, "work/cut.filter");
  writeFileSync(script, `[0:v]select='${sel}',setpts=N/30/TB${look}${hold}[v];\n${au};\n${p.segs.map((_, i) => `[a${i}]`).join("")}concat=n=${N}:v=0:a=1${p.hold ? `,apad=pad_dur=${p.hold}` : ""}[a]\n`);
  const enc = (crf) => ["-r", "30", "-c:v", "libx264", "-crf", crf, "-preset", "fast", "-g", "30", "-pix_fmt", "yuv420p", "-movflags", "+faststart"];
  run(HEAVY[0], [...HEAVY[1], "-y", "-hide_banner", "-nostats", "-i", join(dir, "assets/talk.mp4"), "-i", wav, "-/filter_complex", script, "-map", "[v]", "-map", "[a]",
    ...enc("18"), "-c:a", "aac", "-b:a", "192k", "-ar", "48000", outs[0] + ".part.mp4"]);
  renameSync(outs[0] + ".part.mp4", outs[0]);
  if (p.hasScreen) {
    const vs = join(dir, "work/cut-screen.filter");
    // hide: [from, to, box]  that part of the screen is blurred in the file itself, for those source seconds (an email address, an ID)
    // The whole frame is blurred once and each box is cut from that copy: one split per box made a chain ffmpeg never finished at 36 boxes.
    const N = hides.length;
    const blur = !N ? "" : `split[m0][s];[s]boxblur=24:3,split=${N}${hides.map((_, i) => `[s${i}]`).join("")};` + hides.map(([a, b, [x0, y0, x1, y1]], i) => {
      const x = Math.floor(x0 * 960) * 2, y = Math.floor(y0 * 540) * 2, w = Math.ceil((x1 - x0) * 960) * 2, h = Math.ceil((y1 - y0) * 540) * 2;
      return `[s${i}]crop=${w}:${h}:${x}:${y}[b${i}];[m${i}][b${i}]overlay=${x}:${y}:enable='between(t\\,${r3(a - 0.1)}\\,${r3(b + 0.1)})'[m${i + 1}];`;
    }).join("") + `[m${N}]`;
    writeFileSync(vs, `${blur}select='${sel}',setpts=N/30/TB${hold}\n`);
    run(HEAVY[0], [...HEAVY[1], "-y", "-hide_banner", "-nostats", "-i", join(dir, "assets/screen.mp4"), "-/filter:v", vs, "-an", ...enc("17"), outs[1] + ".part.mp4"]);
    renameSync(outs[1] + ".part.mp4", outs[1]);
  }
  writeFileSync(stamp, key);
  return true;
}

async function build(slug) {
  const dir = dirOf(slug);
  if (!existsSync(join(dir, "work/silences.json"))) silences(dir);
  if (!existsSync(join(dir, "work/face.json"))) run("uv", ["run", "-q", join(ROOT, "engine/facetrack.py"), join(dir, "assets/talk.mp4"), join(dir, "work/face.json")], { show: true });
  const p = await plan(dir);
  cutMedia(dir, p);
  return gen(dir, p);
}

const [, , cmd, slug, ...rest] = process.argv;
if (cmd === "new") {
  const dir = dirOf(slug), lang = opt(rest, "--lang") ?? "ar";
  const flags = ["--lang", "--screen", "--words"];
  const video = rest.find((a, i) => !a.startsWith("--") && !flags.includes(rest[i - 1]));
  const scr = opt(rest, "--screen"), words = opt(rest, "--words");
  if (!existsSync(join(dir, "assets/talk.mp4"))) {
    if (!video || !existsSync(home(video))) die("usage: node lesson.mjs new <slug> <camera video> [--screen <obs screen.mkv>] [--words <whisper json>]");
    room(4, "an ingest");
    ingest(dir, home(video));
  }
  if (scr && !existsSync(join(dir, "assets/screen.mp4"))) screen(dir, home(video), home(scr));
  if (!existsSync(join(dir, "words.json"))) {
    if (words && !existsSync(home(words))) die(`lessons/${slug}: the media is in. ${words} is not there yet: run the same command again when it is.`);
    if (words) writeFileSync(join(dir, "words.json"), readFileSync(home(words))); // a transcript of the same phone file: the clock is the same
    else transcribe(dir, lang);
  }
  if (!existsSync(join(dir, "work/silences.json"))) silences(dir);
  if (!existsSync(join(dir, "config.mjs"))) draftConfig(dir, slug, video ?? "", scr, lang);
  console.log(`lessons/${slug}: ingested. Next: node lesson.mjs script ${slug}, then .claude/skills/make-lesson/SKILL.md`);
} else if (cmd === "join") {
  // A lesson recorded in two or more parts: each part is ingested on its own (new <slug>a ..., new <slug>b ...), then joined into one
  // lesson whose clock runs through the parts.   node lesson.mjs join <slug> <part slug> <part slug> ...
  const dir = dirOf(slug), parts = rest.map(dirOf);
  if (parts.length < 2 || parts.some((d) => !existsSync(join(d, "words.json")))) die("usage: node lesson.mjs join <slug> <part slug> <part slug> ...   (every part ingested with `new` first)");
  if (existsSync(join(dir, "assets/talk.mp4"))) die(`lessons/${slug}/assets/talk.mp4 is there already`);
  mkdirSync(join(dir, "assets"), { recursive: true });
  mkdirSync(join(dir, "work"), { recursive: true });
  const frames = (f) => Number(run("ffprobe", ["-v", "error", "-select_streams", "v:0", "-count_packets", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", f]).trim());
  const n = parts.map((d) => frames(join(d, "assets/talk.mp4"))), at = n.map((_, i) => n.slice(0, i).reduce((x, y) => x + y, 0) / 30);
  // the picture is copied; the voice of each part is made exactly as long as its picture, so the clock holds at the joins
  const list = join(dir, "work/join.txt");
  writeFileSync(list, parts.map((d, i) => `file '${join(d, "assets/talk.mp4")}'\nduration ${(n[i] / 30).toFixed(6)}\n`).join("")); // the length of the picture, not of the file
  run("ffmpeg", ["-y", "-hide_banner", "-nostats", "-f", "concat", "-safe", "0", "-i", list, ...parts.flatMap((d) => ["-i", join(d, "assets/talk.mp4")]),
    "-filter_complex", `${parts.map((_, i) => `[${i + 1}:a]apad,atrim=end_sample=${n[i] * 1600},asetpts=PTS-STARTPTS[a${i}]`).join(";")};${parts.map((_, i) => `[a${i}]`).join("")}concat=n=${parts.length}:v=0:a=1[a]`,
    "-map", "0:v:0", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", join(dir, "assets/talk.part.mp4")]);
  renameSync(join(dir, "assets/talk.part.mp4"), join(dir, "assets/talk.mp4"));
  if (parts.every((d) => existsSync(join(d, "assets/screen.mp4")))) {
    run(HEAVY[0], [...HEAVY[1], "-y", "-hide_banner", "-nostats", ...parts.flatMap((d) => ["-i", join(d, "assets/screen.mp4")]),
      "-filter_complex", `${parts.map((_, i) => `[${i}:v]fps=30,tpad=stop_mode=clone:stop_duration=600,trim=end_frame=${n[i]},setpts=PTS-STARTPTS[v${i}]`).join(";")};${parts.map((_, i) => `[v${i}]`).join("")}concat=n=${parts.length}:v=1:a=0[v]`,
      "-map", "[v]", "-c:v", "libx264", "-crf", "17", "-preset", "fast", "-g", "30", "-pix_fmt", "yuv420p", "-an", "-movflags", "+faststart", join(dir, "assets/screen.part.mp4")]);
    renameSync(join(dir, "assets/screen.part.mp4"), join(dir, "assets/screen.mp4"));
    const cur = parts.flatMap((d, i) => (existsSync(join(d, "work/cursor.json")) ? JSON.parse(readFileSync(join(d, "work/cursor.json"), "utf8")).filter((c) => c[0] >= 0 && c[0] < n[i] / 30).map((c) => [r3(c[0] + at[i]), ...c.slice(1)]) : []));
    if (cur.length) writeFileSync(join(dir, "work/cursor.json"), JSON.stringify(cur) + "\n");
  }
  const shift = (o, d) => ({ ...o, start: r3(o.start + d), end: r3(o.end + d) });
  const tx = parts.map((d) => JSON.parse(readFileSync(join(d, "words.json"), "utf8")));
  writeFileSync(join(dir, "words.json"), JSON.stringify({ text: tx.map((t) => t.text).join(" "), language: tx[0].language,
    segments: tx.flatMap((t, i) => t.segments.map((g) => ({ ...shift(g, at[i]), words: (g.words ?? []).map((w) => shift(w, at[i])) }))) }));
  silences(dir);
  const cfgs = await Promise.all(parts.map((d) => import(pathToFileURL(join(d, "config.mjs")).href).then((m) => m.default)));
  if (!existsSync(join(dir, "config.mjs"))) draftConfig(dir, slug, cfgs.map((c) => c.source).join(" + "), cfgs.every((c) => c.screen) ? cfgs.map((c) => c.screen).join(" + ") : null, cfgs[0].lang ?? "ar");
  console.log(`lessons/${slug}: ${parts.length} parts joined, ${r3(n.reduce((x, y) => x + y, 0) / 30)} s. The parts start at source second ${at.map(r3).join(", ")}. Next: node lesson.mjs script ${slug}`);
} else if (cmd === "build") {
  await build(slug);
} else if (cmd === "script") {
  const dir = dirOf(slug), p = await plan(dir);
  console.log(p.script);
} else if (cmd === "words") {
  // node lesson.mjs words <slug> [from to]: every word with the source second it starts on (for scene beats, fix, key, marks)
  const p = await plan(dirOf(slug)), [a, b] = [Number(rest[0] ?? 0), Number(rest[1] ?? 1e9)];
  // a second in brackets is whisper's own, where the build moved the word onto the sound: fix and key take that one
  console.log(p.words.filter((w) => w.s >= a && w.s <= b).map((w) => `${w.s.toFixed(2)}${Math.abs(w.raw - w.s) > 0.05 ? ` [${w.raw.toFixed(2)}]` : ""} ${w.w}`).join("  ·  "));
} else if (cmd === "hear") {
  // node lesson.mjs hear <slug> <from> <to>: transcribe that stretch of the take again, on its own (is the word at the edge of a cut really there?)
  const dir = dirOf(slug), [a, b] = rest.map(Number);
  if (!(b > a)) die("usage: node lesson.mjs hear <slug> <from> <to>   (source seconds)");
  const name = `hear-${a}-${b}-${process.pid}`, wav = join(dir, "work", `${name}.wav`); // its own files: two calls at once used to read each other's sound
  run("ffmpeg", ["-y", "-v", "error", "-ss", String(a), "-to", String(b), "-i", join(dir, "assets/talk.mp4"), "-vn", "-ac", "1", "-ar", "16000", wav]);
  const [c, ...args] = WHISPER.split(" "), lock = WLOCK();
  run([...lock, c][0], [...lock, c, ...args, wav, "--language", "ar", "--output-format", "txt", "--output-dir", join(dir, "work"), "--output-name", name].slice(1));
  console.log(readFileSync(join(dir, "work", `${name}.txt`), "utf8").trim());
  for (const x of [wav, join(dir, "work", `${name}.txt`)]) rmSync(x, { force: true });
} else if (cmd === "recheck") {
  // node lesson.mjs recheck <slug>: the finished cut is transcribed again, on its own, and compared with the captions. The take's transcript
  // hides restarts (a line said twice comes out once, or as one long word); the cut's own transcript shows what a viewer really hears.
  const dir = dirOf(slug);
  const p = await build(slug);
  const out = join(dir, "work/cut-words.json"), cut = join(dir, "assets/cut-talk.mp4");
  if (!existsSync(out) || statSync(out).mtimeMs < statSync(cut).mtimeMs) {
    const wav = join(dir, "work/cut-check.wav");
    run("ffmpeg", ["-y", "-v", "error", "-i", cut, "-vn", "-ac", "1", "-ar", "16000", wav]);
    const [c, ...args] = WHISPER.split(" "), lock = WLOCK();
    run([...lock, c][0], [...lock, c, ...args, wav, "--language", "ar", "--word-timestamps", "True", "--output-format", "json", "--output-dir", join(dir, "work"), "--output-name", "cut-words"].slice(1));
    rmSync(wav, { force: true });
  }
  const heard = JSON.parse(readFileSync(out, "utf8")).segments.flatMap((g) => g.words ?? []).map((w) => ({ w: w.word.trim(), t: w.start, e: w.end })).filter((w) => w.w);
  const shown = p.caps.flatMap((c) => c.words.flatMap(([w, t]) => String(w).split(/\s+/).map((x) => ({ w: x, t }))));
  const norm = (x) => x.normalize("NFKD").replace(/[ً-ْـ]/g, "").replace(/[أإآا]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();
  const src = (film) => { const f = Math.round(film * 30), g = p.segs.findLast((x) => x.film <= f) ?? p.segs[0]; return r3((g.f0 + (f - g.film) * g.step) / 30); };
  const mm = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
  const where = (t) => `film ${mm(t)} (${r3(t)} s), source ${src(t)}`;
  // the longest common run of words, then what lies between the matches
  const A = heard.map((w) => norm(w.w)), B = shown.map((w) => norm(w.w)), n = A.length, m = B.length;
  const L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const diffs = [];
  for (let i = 0, j = 0, d = null; i < n || j < m; ) {
    if (i < n && j < m && A[i] === B[j]) { d = null; i++; j++; continue; }
    if (!d) diffs.push((d = { t: heard[Math.min(i, n - 1)].t, heard: [], shown: [] }));
    if (j >= m || (i < n && L[i + 1][j] >= L[i][j + 1])) d.heard.push(heard[i++].w); else d.shown.push(shown[j++].w);
  }
  const lines = [];
  for (const d of diffs) if (d.heard.length - d.shown.length >= 2) lines.push(`MORE HEARD  ${where(d.t)}: hears "${d.heard.join(" ")}"${d.shown.length ? `, captions "${d.shown.join(" ")}"` : ", no caption"}`);
  for (let i = 0; i < n; i++) { // a phrase said twice close together
    for (let k = Math.min(6, Math.floor((n - i) / 2)); k >= 2; k--) {
      const j = A.slice(i + k, i + k + 14).findIndex((_, o) => A.slice(i, i + k).every((x, q) => x === A[i + k + o + q]));
      if (j >= 0) { lines.push(`SAID TWICE  ${where(heard[i].t)}: "${heard.slice(i, i + k).map((w) => w.w).join(" ")}" again ${r3(heard[i + k + j].t - heard[i].t)} s later\n              … ${heard.slice(Math.max(0, i - 3), i + 2 * k + j + 4).map((w) => w.w).join(" ")} …`); i += k - 1; break; }
    }
  }
  for (const w of heard) if (w.e - w.t > 1.1) lines.push(`LONG WORD   ${where(w.t)}: "${w.w}" lasts ${r3(w.e - w.t)} s (a filler, or words whisper folded into one)\n              … ${heard.slice(Math.max(0, heard.indexOf(w) - 5), heard.indexOf(w) + 6).map((x) => x.w).join(" ")} …`);
  for (let i = 1; i < n; i++) if (heard[i].t - heard[i - 1].e > 0.9) lines.push(`PAUSE       ${where(heard[i - 1].e)}: ${r3(heard[i].t - heard[i - 1].e)} s without a word before "${heard[i].w}"\n              … ${heard.slice(Math.max(0, i - 5), i + 5).map((x) => x.w).join(" ")} …`);
  const small = diffs.filter((d) => d.heard.length - d.shown.length < 2 && (d.heard.length || d.shown.length));
  writeFileSync(join(dir, "work/recheck.txt"), [...lines, "", "Other differences between what is heard and the captions (most are spellings):", ...small.map((d) => `  ${where(d.t)}: hears "${d.heard.join(" ")}", captions "${d.shown.join(" ")}"`)].join("\n") + "\n");
  console.log(lines.length ? lines.join("\n") : "nothing said twice, no long word, no long pause");
  console.log(`\n${slug}: ${n} words heard in the cut, ${m} in the captions, ${small.length} small differences (work/recheck.txt). Listen to every line above: node lesson.mjs hear ${slug} <source from> <to>`);
} else if (cmd === "grade") {
  // The look is set in DaVinci Resolve and comes out of it as a .cube file (docs/COURSE.md, "The grade"). The build puts it on the cut
  // (lessons/<slug>/grade.cube, else kit/grade-sdr.cube); talk.mp4 keeps the phone's colours. This command only makes the clip Resolve needs.
  //   node lesson.mjs grade <slug> sample          eight moments of the phone picture -> ~/Videos/lessons/<slug>-sample.mov, in a codec Resolve reads
  const dir = dirOf(slug), src = join(dir, "assets/talk.mp4");
  if (rest[0] !== "sample") die("usage: node lesson.mjs grade <slug> sample   (the look itself is applied by build)");
  const dur = Number(run("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", src]).trim());
  const out = home(`~/Videos/lessons/${slug}-sample.mov`);
  mkdirSync(dirname(out), { recursive: true });
  const at = Array.from({ length: 8 }, (_, i) => r3((dur * (i + 0.5)) / 8));
  const sel = at.map((t) => `between(t,${t},${t + 1})`).join("+");
  run("ffmpeg", ["-y", "-hide_banner", "-nostats", "-i", src, "-vf", `select='${sel}',setpts=N/30/TB`, "-c:v", "dnxhd", "-profile:v", "dnxhr_sq", "-pix_fmt", "yuv422p", "-an", out]);
  console.log(`${out}  ·  one second each from ${at.map((t) => Math.round(t)).join(", ")} s of the take`);
} else if (cmd === "hf") {
  process.exit(hf(dirOf(slug), rest).status ?? 1);
} else if (cmd === "snap") {
  const dir = dirOf(slug);
  await build(slug);
  for (const f of existsSync(join(dir, "snap")) ? readdirSync(join(dir, "snap")) : []) if (/^(frame-|contact-sheet)/.test(f)) rmSync(join(dir, "snap", f)); // the last run's frames; other files in snap/ stay
  const p = hf(dir, ["snapshot", "--no-end", "--at", rest[0], "-o", "snap"], false);
  if (p.status !== 0) die(p.stdout + p.stderr);
  console.log(readdirSync(join(dir, "snap")).filter((f) => /^(frame|contact)/.test(f)).map((f) => join(dir, "snap", f)).join("\n"));
} else if (cmd === "render") {
  const dir = dirOf(slug);
  const quality = rest.find((a, i) => !a.startsWith("--") && !["--workers", "--from", "--to"].includes(rest[i - 1])) ?? "looks";
  const g = await build(slug);
  const from = opt(rest, "--from"), to = opt(rest, "--to"), part = from != null || to != null;
  if (!part) room(5, "a render");
  // The check decides by its error counts: once it printed "Check failed" with 0 errors everywhere, so its exit code alone is not trusted.
  if (!rest.includes("--no-check")) {
    const c = hf(dir, ["check"], false), said = (c.stdout ?? "") + (c.stderr ?? ""), errors = [...said.matchAll(/(\d+) errors?/g)].reduce((n, m) => n + Number(m[1]), 0);
    writeFileSync(join(dir, "work/check.txt"), said);
    const counted = /\d+ errors?/.test(said);
    if (errors || (!counted && c.status !== 0)) die(`${said.split("\n").filter((l) => /error|✗|failed/i.test(l)).slice(0, 20).join("\n")}\n\nThe check reports errors (lessons/${slug}/work/check.txt): fix them and render again. Nothing was rendered.`);
    console.log(`Check: 0 errors, ${[...said.matchAll(/(\d+) warnings?/g)].reduce((n, m) => n + Number(m[1]), 0)} warnings (lessons/${slug}/work/check.txt)`);
  }
  mkdirSync(join(dir, "renders"), { recursive: true });
  mkdirSync(join(ROOT, "work/frames"), { recursive: true });
  const n = 1 + Math.max(0, ...versions(dir, slug));
  const out = part ? `renders/${slug}-part.mp4` : `renders/${slug}-v${n}.mp4`;
  // the frames of two ten-minute clips do not fit the memory-backed /tmp: they go to the disk, and are cleared when the render is done
  const cache = join(ROOT, "work/frames", slug);
  const args = ["render", "--quality", quality, "--frames-cache-dir", cache, "--workers", opt(rest, "--workers") ?? "3", ...(from != null ? ["--start", from] : []), ...(to != null ? ["--end", to] : []), "--output", out];
  const st = hf(dir, args).status;
  rmSync(cache, { recursive: true, force: true });
  if (st !== 0) die("render failed");
  const lufs = run("ffmpeg", ["-hide_banner", "-nostats", "-i", join(dir, out), "-vn", "-af", "ebur128", "-f", "null", "-"]).match(/I:\s+(-?[\d.]+) LUFS(?![\s\S]*I:\s+-?[\d.]+ LUFS)/)?.[1];
  console.log(`\nlessons/${slug}/${out}  ·  ${part ? `film ${from ?? 0} to ${to ?? g.total} s` : `${g.total} s`}  ·  ${lufs} LUFS (target -15)`);
  if (!part && Math.abs(Number(lufs) + 15) > 0.6) console.warn(`${slug}: ${lufs} LUFS is more than 0.6 from the target: this lesson will sound ${Number(lufs) < -15 ? "quieter" : "louder"} than the others. A cut that keeps mostly quiet lines does it; say so to the person or re-level the take.`);
} else if (cmd === "frame") {
  // node lesson.mjs frame <slug> <source seconds,...>: the screen and the camera as they are at those SOURCE seconds (the seconds of config.mjs).
  // assets/screen.mp4 is already on the camera's clock: never add or subtract the sync offset. Read boxes for marks, zooms and hide from these.
  const dir = dirOf(slug), at = String(rest[0] ?? "").split(",").filter(Boolean).map(Number);
  if (!at.length || at.some(Number.isNaN)) die("usage: node lesson.mjs frame <slug> <source seconds,...>");
  mkdirSync(join(dir, "snap"), { recursive: true });
  const src = ["screen.mp4", "talk.mp4"].map((n) => join(dir, "assets", n)).find(existsSync);
  if (!src) die(`lessons/${slug}: no assets/screen.mp4 or talk.mp4 (the media of a finished lesson may have been cleaned: ingest it again)`);
  for (const t of at) {
    const out = join(dir, "snap", `src-${t}.jpg`);
    // a grid of tenths over the picture, so a box can be read off in fractions
    const grid = Array.from({ length: 9 }, (_, i) => `drawbox=x=iw*${(i + 1) / 10}:y=0:w=1:h=ih:color=red@0.35:t=fill,drawbox=x=0:y=ih*${(i + 1) / 10}:w=iw:h=1:color=red@0.35:t=fill`).join(",");
    run("ffmpeg", ["-y", "-v", "error", "-ss", String(t), "-i", src, "-frames:v", "1", "-vf", rest.includes("--plain") ? "null" : grid, "-q:v", "3", out]);
    console.log(out);
  }
} else if (cmd === "web") {
  // node lesson.mjs web <slug>... [--to <folder>]: the newest render at 1280 x 720, sized to stay under the review page's 32 MiB a file
  const slugs = [slug, ...rest].filter((a, i, all) => a && !a.startsWith("--") && all[i - 1] !== "--to");
  const to = home(opt(rest, "--to") ?? join(ROOT, "work/course/web"));
  mkdirSync(to, { recursive: true });
  for (const s of slugs) {
    const dir = dirOf(s), v = versions(dir, s).at(-1);
    if (!v) die(`lessons/${s}: no render yet`);
    const f = join(dir, "renders", `${s}-v${v}.mp4`), out = join(to, `${s}.mp4`);
    const d = Number(run("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).trim());
    const kb = Math.floor(Math.min(2200, (29.5 * 8388.608) / d - 72)); // 29.5 MiB in all, 64 kb/s of it the voice
    run("ffmpeg", ["-y", "-v", "error", "-i", f, "-vf", "scale=1280:720:flags=lanczos", "-c:v", "libx264", "-preset", "slow", "-b:v", `${kb}k`, "-maxrate", `${Math.floor(kb * 1.5)}k`, "-bufsize", `${kb * 3}k`,
      "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "64k", "-ac", "1", "-movflags", "+faststart", out]);
    const mb = statSync(out).size / 1048576;
    if (mb < 0.5 || mb > 31.5) die(`${out} is ${mb.toFixed(1)} MB: ${mb < 0.5 ? "the render was not complete when it was read (wait for the render unit, then run this again)" : "over the page's limit"}`);
    console.log(`${out}  ·  v${v}, ${Math.floor(d / 60)}:${String(Math.round(d % 60)).padStart(2, "0")}, ${kb} kb/s, ${mb.toFixed(1)} MB${kb < 900 ? "  (a long lesson: small text on the screen is soft in this copy, say so on the page)" : ""}`);
  }
} else if (cmd === "clean") {
  // node lesson.mjs clean <slug>... [--media]: renders a newer one replaced. --media, for a lesson the person has approved and whose final is
  // delivered: also the cut and the ingested take (4 to 6 GB a lesson). After that a change to the lesson needs the recordings and `new` again.
  const slugs = [slug, ...rest].filter((a) => a && !a.startsWith("--"));
  let freed = 0;
  const del = (f) => { if (existsSync(f)) { freed += statSync(f).size; rmSync(f, { force: true }); } };
  for (const s of slugs) {
    const dir = dirOf(s), vs = versions(dir, s);
    for (const v of vs.slice(0, -1)) del(join(dir, "renders", `${s}-v${v}.mp4`));
    del(join(dir, "renders", `${s}-part.mp4`));
    if (rest.includes("--media")) {
      if (!vs.length) die(`lessons/${s}: no render, so its media stays`);
      for (const n of ["assets/cut-talk.mp4", "assets/cut-screen.mp4", "assets/talk.mp4", "assets/screen.mp4", "work/talk.wav", "work/audio.wav", "work/cut.key"]) del(join(dir, n));
    }
  }
  console.log(`${slugs.join(", ")}: ${(freed / 1073741824).toFixed(1)} GB freed, ${freeGB().toFixed(1)} GB free now`);
} else {
  die("usage:\n  node lesson.mjs new <slug> <camera video> [--screen <obs screen.mkv>] [--words <whisper json>]\n  node lesson.mjs join <slug> <part slug> <part slug>...\n  node lesson.mjs script <slug>\n  node lesson.mjs words <slug> [from to]\n  node lesson.mjs hear <slug> <from> <to>\n  node lesson.mjs frame <slug> <source seconds,...>\n  node lesson.mjs build <slug>\n  node lesson.mjs recheck <slug>\n  node lesson.mjs snap <slug> <film seconds,...>\n  node lesson.mjs hf <slug> <hyperframes args...>\n  node lesson.mjs render <slug> [draft|looks] [--from s] [--to s] [--workers N] [--no-check]\n  node lesson.mjs web <slug>... [--to <folder>]\n  node lesson.mjs clean <slug>... [--media]\n  node lesson.mjs grade <slug> sample");
}
