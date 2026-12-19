// The course format: one 16:9 lesson. plan() turns lessons/<slug>/config.mjs into the cut and everything placed on it;
// gen() writes index.html, compositions/captions.html, the ready-made scenes, assets/cursor.js and cues.txt.
// Run through lesson.mjs (node lesson.mjs build <slug>). The look and the layouts: docs/COURSE.md.
import { writeFileSync, mkdirSync, existsSync, cpSync, readFileSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { ready, beats } from "./course-scenes.mjs";

const KIT = join(dirname(fileURLToPath(import.meta.url)), "..", "kit");
const FPS = 30;
const r3 = (t) => Number(t.toFixed(3));
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const fr = (t) => Math.round(t * FPS);

// ── The frame, 1920 x 1080. Three layouts:
//   full    the speaker fills the frame, captions over the foot of the picture
//   board   the speaker in a tall panel on the left, the chalkboard with a scene's graphics on the right, captions under the board
//   screen  the whole screen recording in a card, the speaker small beside it, captions under the card
// A scene is authored exactly like an ad's CARD scene (a board at x 60-1020, y 986-1500 of a 1080x1920 page): here that board is shown 1.2x at BOARD.
export const G = {
  W: 1920, H: 1080,
  panel: { x: 40, y: 40, w: 600, h: 1000, r: 44 },
  board: { x: 704, y: 168, s: 1.2 }, // the authored board (960 x 514) lands at x 704-1856, y 168-785
  card: { x: 24, y: 24, w: 1568, h: 882, r: 20 },
  pip: { x: 1616, y: 586, w: 280, h: 320, r: 30 },
  cap: { full: [960, 924], board: [1280, 872], screen: [808, 930] }, // caption centre x, top y
  move: 0.6, // seconds a layout change takes
};
const MODES = ["full", "board", "screen"];

export async function plan(dir) {
  const cfg = (await import(pathToFileURL(join(dir, "config.mjs")).href + `?t=${Date.now()}`)).default;
  const slug = basename(dir), notes = [];
  const { duration, silences } = JSON.parse(readFileSync(join(dir, "work/silences.json"), "utf8"));
  const hasScreen = existsSync(join(dir, "assets/screen.mp4"));
  const cursorRaw = existsSync(join(dir, "work/cursor.json")) ? JSON.parse(readFileSync(join(dir, "work/cursor.json"), "utf8")) : [];
  const modesSrc = (cfg.modes?.length ? cfg.modes : [["full", 0]]).map(([m, t]) => {
    if (!MODES.includes(m)) throw new Error(`mode must be one of ${MODES.join(", ")}, got ${m}`);
    if (m === "screen" && !hasScreen) throw new Error(`${slug}: a "screen" stretch needs assets/screen.mp4 (node lesson.mjs new ${slug} <camera> --screen <obs file>)`);
    return [m, t];
  });
  const modeSrcAt = (t) => [...modesSrc].reverse().find(([, mt]) => mt <= t + 1e-6)?.[0] ?? modesSrc[0][0];

  // ── 1. Words: whisper's, with the corrections of config.mjs. fix: [second, "right word", how many words it replaces (1)]; "" removes.
  let words = JSON.parse(readFileSync(join(dir, "words.json"), "utf8")).segments.flatMap((s) => s.words ?? [])
    .filter((w) => w.end - w.start >= 0.03 && (w.probability ?? 1) >= 0.12)
    .map((w) => ({ w: w.word.trim().replace(/[.,،؛:!؟?"«»]+$/g, "").replace(/^["«»]+/, ""), s: w.start, e: w.end, raw: w.start })).filter((w) => w.w);
  // swap: [["what whisper wrote", "what he said"], ...], everywhere in the lesson. Several words on the left become ONE caption word
  // (a Latin name of two words must be one, or the right-to-left line shows it backwards).
  for (const [a, b] of cfg.swap ?? []) {
    const from = a.split(" ");
    for (let i = 0; i + from.length <= words.length; i++) {
      if (!from.every((x, k) => words[i + k].w === x)) continue;
      if (b === "") { words.splice(i, from.length); i--; }
      else words.splice(i, from.length, { w: b, s: words[i].s, e: words[i + from.length - 1].e, raw: words[i].raw });
    }
  }
  for (const [t, text, n = 1] of cfg.fix ?? []) {
    const i = words.reduce((best, w, k) => (Math.abs(w.s - t) < Math.abs(words[best].s - t) ? k : best), 0);
    if (Math.abs(words[i].s - t) > 0.4) { notes.push(`fix at ${t}: no word within 0.4 s. fix and key take whisper's own second: where the build moved a word, \`words\` gives it in brackets`); continue; }
    if (text === "") words.splice(i, n);
    else words.splice(i, n, { w: text, s: words[i].s, e: words[Math.min(words.length - 1, i + n - 1)].e, raw: words[i].raw });
  }
  for (const [t, text, len = 0.4] of cfg.add ?? []) words.push({ w: text, s: t, e: t + len, raw: t }); // a word whisper did not hear
  words.sort((p, q) => p.s - q.s);
  const KEY = cfg.key ?? [];
  for (const w of words) w.key = KEY.some((k) => (typeof k === "number" ? Math.abs(k - w.s) < 0.06 : k === w.w));

  // ── 2. The cut. Sound between the silences is speech when words end in it; everything else is a gap.
  // A gap is cut out (a breath is left on each side). Inside a "screen" stretch a gap with work on the screen is kept and played fast, without sound.
  const P = { min: 0.35, lead: 0.06, tail: 0.08, fastMin: 1.5, fastLen: 2.5, ...(cfg.pause ?? {}) };
  let spans = [], t0 = 0;
  for (const [a, b] of [...silences, [duration, duration]]) {
    if (a - t0 > 0.02) spans.push({ a: t0, b: a, words: [] });
    t0 = Math.max(t0, b);
  }
  const dist = (s, x) => (x < s.a ? s.a - x : x > s.b ? x - s.b : 0);
  if (spans.length) for (const w of words) { const x = Math.max(w.s, w.e - 0.06); spans.reduce((best, s) => (dist(s, x) < dist(best, x) ? s : best)).words.push(w); }
  // Whisper hangs the first word after a pause on the end of the sentence before it (it starts where the last word ended and runs on
  // into the silence). A word that lies mostly in the silence after its piece is the first word of the next piece.
  spans.forEach((s, i) => {
    const w = s.words.at(-1), n = spans[i + 1];
    if (!w || !n) return;
    const inside = Math.min(w.e, s.b) - Math.max(w.s, s.a);
    if (inside < 0.4 * (w.e - w.s) && w.e > s.b + 0.25) { s.words.pop(); n.words.unshift(w); w.s = n.a; w.e = Math.min(n.a + 0.3, n.b); }
  });
  spans = spans.filter((s) => s.words.length);
  // The other way round: whisper times a sentence's first word inside the pause before it. The word is heard in this piece, so its time
  // moves to the piece's start; with its own time it would count as cut and lose its caption.
  for (const s of spans) {
    const early = s.words.filter((w) => Math.max(w.s, w.e - 0.06) < s.a), next = s.words[early.length];
    const base = Math.max(Math.min(s.a, next ? next.s : s.a), s.a - 0.04); // just before the first word that is timed right
    early.forEach((w, i) => { const len = Math.min(0.3, Math.max(0.12, w.e - w.s)); w.s = base - (early.length - i) * 0.01; w.e = Math.min(w.s + len, s.b); });
  }
  words.sort((p, q) => p.s - q.s);
  const tails = [];
  for (const s of spans) { // sound that runs on long after the last word is a breath or a filler; whisper also ends words early, so leave room
    const end = s.words.at(-1).e;
    if (s.b - end > 0.5) {
      if (s.b - end > 1.2) tails.push([end + 0.22, s.b, s.words.at(-1).w]);
      s.b = end + 0.22;
    }
  }
  const takes = (cfg.takes?.length ? cfg.takes : [[0, duration]]).map(([a, b]) => [a, b]);
  const drops = (cfg.drop ?? []).map(([a, b]) => [a, b]), keeps = (cfg.keep ?? []).map(([a, b]) => [a, b]);
  for (const [a, b, w] of tails) if (takes.some(([x, y]) => a >= x && b <= y) && !drops.some(([x, y]) => a < y && b > x))
    notes.push(`${r3(a)} to ${r3(b)}: ${r3(b - a)} s of sound after the last heard word "${w}" is cut as a filler. If it is speech whisper missed, give it words with add`);
  const moved = (a, b) => { // did the cursor work between a and b?
    const pts = cursorRaw.filter((c) => c[0] >= a && c[0] <= b);
    if (pts.length < 2) return false;
    const xs = pts.map((c) => c[1]), ys = pts.map((c) => c[2]);
    return Math.max(...xs) - Math.min(...xs) > 0.03 || Math.max(...ys) - Math.min(...ys) > 0.03 || pts.some((c) => c[3]);
  };
  let pieces = []; // { a, b, step } in source seconds; step > 1 = played that many times faster, silent
  for (const [ta, tb] of takes) {
    const sp = spans.filter((s) => s.b > ta && s.a < tb).map((s) => ({ a: Math.max(s.a, ta), b: Math.min(s.b, tb) }));
    let at = ta;
    const gap = (a, b, first, last) => { // the stretch between two pieces of speech (or a take's edge)
      if (b - a <= 0) return;
      const lead = last ? 0 : P.lead, tail = first ? 0 : P.tail;
      if (keeps.some(([x, y]) => x <= a + 0.01 && y >= b - 0.01)) return pieces.push({ a, b, step: 1 });
      if (b - a < P.min && !first && !last) return pieces.push({ a, b, step: 1 });
      const screenHere = modeSrcAt(a + 0.05) === "screen" && modeSrcAt(b - 0.05) === "screen";
      const fast = cfg.fast === true && screenHere && b - a >= P.fastMin && (moved(a, b) || b - a >= 4); // off unless asked for: the speaker wants silent stretches cut, not played fast
      if (tail) pieces.push({ a, b: Math.min(b, a + tail), step: 1 });
      if (fast && b - lead - (a + tail) > 0.6) pieces.push({ a: a + tail, b: b - lead, step: clamp(Math.ceil((b - a) / P.fastLen), 3, 60) });
      if (lead && b - lead > a + tail) pieces.push({ a: b - lead, b, step: 1 });
    };
    sp.forEach((s, i) => { gap(at, s.a, i === 0, false); pieces.push({ a: s.a, b: s.b, step: 1 }); at = s.b; });
    gap(at, tb, !sp.length, true);
  }
  for (const [x, y] of drops) pieces = pieces.flatMap((p) => (p.b <= x || p.a >= y ? [p] : [...(p.a < x ? [{ ...p, b: x }] : []), ...(p.b > y ? [{ ...p, a: y }] : [])]));
  // onto frames; neighbours that touch become one piece
  const segs = [];
  for (const p of pieces.sort((x, y) => x.a - y.a)) {
    const f0 = Math.max(fr(p.a), segs.at(-1)?.f1 ?? 0), f1 = fr(p.b);
    if (f1 - f0 < 1) continue;
    const last = segs.at(-1);
    if (last && last.step === p.step && last.f1 === f0) last.f1 = f1;
    else segs.push({ f0, f1, step: p.step });
  }
  for (let i = segs.length - 1; i >= 0; i--) if (segs[i].step === 1 && segs[i].f1 - segs[i].f0 < 3 && (segs.splice(i, 1), true)) continue; // a sliver between two cuts
  let film = 0;
  for (const s of segs) { s.n = Math.ceil((s.f1 - s.f0) / s.step); s.film = film; film += s.n; }
  if (!segs.length) throw new Error(`${slug}: the takes keep nothing`);
  const SPEECH = r3(film / FPS), HOLD = cfg.endHold ?? 0, TOTAL = r3(SPEECH + HOLD);
  const LASTSRC = segs.at(-1).f1 / FPS;
  // source second -> film second (a second inside removed footage lands on the next kept frame)
  const T = (src) => {
    const f = src * FPS, s = segs.find((x) => f < x.f1) ?? segs.at(-1);
    return r3((s.film + clamp(Math.floor((f - s.f0) / s.step + 1e-6), 0, s.n)) / FPS);
  };
  const kept = (src) => segs.some((x) => x.step === 1 && src * FPS >= x.f0 - 1 && src * FPS <= x.f1 + 1);
  segs.forEach((s, i) => { s.major = i > 0 && s.step === 1 && segs[i - 1].step === 1 && s.f0 - segs[i - 1].f1 >= 0.6 * FPS; });

  // ── 3. Layouts on the film
  const modes = modesSrc.filter(([, t]) => t <= LASTSRC).map(([m, t], i) => [m, i === 0 ? 0 : T(t)]).filter(([m, t], i, all) => i === 0 || (t - all[i - 1][1] > 0.3 && m !== all[i - 1][0]));
  const modeAt = (t) => [...modes].reverse().find(([, mt]) => mt <= t + 0.001)?.[0] ?? modes[0][0];
  const stretches = modes.map(([m, t], i) => [m, t, modes[i + 1]?.[1] ?? TOTAL]);
  for (const [m, a, b] of stretches) if (b - a < 2.5) notes.push(`the "${m}" layout at film ${a} s holds ${r3(b - a)} s: a layout should hold about 4 s (the cut may have removed most of it)`);

  // ── 4. Captions: the kept words, in groups that fit one line in every layout (about 30 Arabic letters; Latin letters are twice as wide)
  const live = words.filter((w) => kept((w.s + w.e) / 2) || kept(w.e - 0.05)).map((w) => {
    const mid = (w.s + w.e) / 2 * FPS, seg = segs.find((x) => x.step === 1 && mid >= x.f0 - 1 && mid <= x.f1 + 1) ?? segs.find((x) => x.step === 1 && w.e * FPS - 1.5 >= x.f0 - 1 && w.e * FPS - 1.5 <= x.f1 + 1);
    return { ...w, t: T(clamp(w.s, seg.f0 / FPS, seg.f1 / FPS - 0.04)), te: T(clamp(w.e, seg.f0 / FPS, seg.f1 / FPS)) };
  });
  const lost = words.length - live.length;
  // a word that lies mostly inside a drop keeps its caption when its end is kept: the viewer reads a word he does not hear (or hears its tail)
  for (const w of live) {
    const cut = drops.reduce((n, [x, y]) => n + Math.max(0, Math.min(w.e, y) - Math.max(w.s, x)), 0);
    if (w.e - w.s > 0.08 && cut >= 0.6 * (w.e - w.s)) notes.push(`the word "${w.w}" at ${r3(w.s)} lies mostly inside a drop and is still captioned. Is it heard (hear)? If not: fix: [[${r3(w.raw)}, ""]], or end the drop before it`);
  }
  const width = (ws) => ws.map((w) => w.w).join(" ").replace(/[A-Za-z0-9]/g, "xx").length;
  const MAXW = cfg.capWidth ?? 30;
  const sentences = [];
  live.forEach((w, i) => {
    const p = live[i - 1];
    const brk = !p || w.s - p.e > 0.55 || modeAt(w.t) !== modeAt(p.t) || (cfg.breaks ?? []).some((b) => b > p.s + 0.01 && b <= w.s + 0.01);
    if (brk) sentences.push([]);
    sentences.at(-1).push(w);
  });
  const groups = [];
  for (const s of sentences) {
    const n = Math.max(1, Math.ceil(width(s) / MAXW), Math.ceil(s.length / 7));
    let rest = s.slice();
    for (let k = n; k > 0; k--) { // equal shares, by width
      if (k === 1) { groups.push(rest); break; }
      const target = width(rest) / k;
      let j = 1;
      while (j < rest.length - (k - 1) && width(rest.slice(0, j + 1)) <= Math.max(target * 1.12, 8) && width(rest.slice(0, j + 1)) <= MAXW) j++;
      groups.push(rest.slice(0, j));
      rest = rest.slice(j);
    }
  }
  const caps = groups.filter((g) => g.length).map((g, i, all) => {
    const tin = i === 0 && g[0].t < 0.2 ? 0 : r3(Math.max(0.06, g[0].t - 0.04));
    const next = all[i + 1], nextIn = next ? Math.max(0.06, next[0].t - 0.04) : TOTAL;
    return { in: tin, out: r3(Math.min(nextIn - 0.02, g.at(-1).te + 0.9, TOTAL)), pos: modeAt(g[0].t), words: g.map((w) => [w.w, w.t, w.key]) };
  });

  // ── 5. Scenes on the board: [id, source second, { kind, ... } | { end }]
  const scSrc = (cfg.scenes ?? []).filter(([, t]) => t <= LASTSRC);
  const scenes = scSrc.map(([id, src, o = {}], i) => {
    const a = T(src) < 2 / FPS ? 0 : T(src);
    const nextMode = modes.find(([m, t]) => t > a + 0.05 && m !== "board")?.[1] ?? TOTAL;
    const b = Math.min(o.end != null ? T(o.end) : Infinity, i + 1 < scSrc.length ? T(scSrc[i + 1][1]) : TOTAL, nextMode, TOTAL);
    return { id, a, b: r3(b), src, o };
  }).filter((s) => s.b - s.a >= 0.5 || (notes.push(`scene ${s.id} has no room on the film (${s.a} -> ${s.b})`), false));
  for (const s of scenes) if (modeAt(s.a + 0.31) !== "board") notes.push(`scene ${s.id} starts at film ${s.a} s, outside a "board" stretch: it will not be seen`);

  // ── 6. The screen: marks, zooms, the cursor on the film clock, the fast pieces
  const marks = (cfg.marks ?? []).filter(([a]) => a <= LASTSRC).map(([a, b, box, label]) => ({ a: T(a), b: T(Math.min(b, LASTSRC)), box, label: label ?? "" })).filter((m) => m.b - m.a > 0.2);
  const zooms = (cfg.zooms ?? []).filter(([a]) => a <= LASTSRC).map(([a, b, box]) => ({ a: T(a), b: T(Math.min(b, LASTSRC)), box }));
  const fast = segs.filter((s) => s.step > 1).map((s) => [r3(s.film / FPS), r3((s.film + s.n) / FPS), s.step]);
  // a click outside the box of the zoom that is on screen: the viewer does not see what was clicked (the settings gear of lesson 10)
  for (const [a, b, [x0, y0, x1, y1]] of cfg.zooms ?? []) {
    const out = cursorRaw.filter((c, i) => c[3] && !cursorRaw[i - 1]?.[3] && c[0] >= a && c[0] <= b && (c[1] < x0 || c[1] > x1 || c[2] < y0 || c[2] > y1) && segs.some((s) => c[0] * FPS >= s.f0 && c[0] * FPS < s.f1));
    if (out.length) notes.push(`zoom ${a} to ${b}: the click${out.length > 1 ? "s" : ""} at ${out.map((c) => r3(c[0])).join(", ")} ${out.length > 1 ? "land" : "lands"} outside its box and will not be seen. Start the zoom after, end it before, or widen the box`);
  }
  const cursor = [];
  if (cursorRaw.length) {
    const c0 = cursorRaw[0][0];
    // The log runs ahead of the picture: the screen answers a click 0.25-0.3 s after the logged mouse-up, where an app takes a frame or two.
    // Measured on three lessons (the first change of the picture after each mouse-up); the capture's own delay. cursorLag in config.mjs.
    const LAG = cfg.cursorLag ?? 0.2;
    // by its time, never by its place in the list: the log skips samples (a lagged frame, a still mouse), so the n-th entry is not second n/30
    const at = (src) => {
      const t = src - LAG; let lo = 0, hi = cursorRaw.length - 1;
      while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (cursorRaw[mid][0] <= t) lo = mid; else hi = mid - 1; }
      const a = cursorRaw[lo], b = cursorRaw[Math.min(lo + 1, cursorRaw.length - 1)];
      if (b[0] <= a[0] || t <= a[0] || b[0] - a[0] > 0.25) return a;
      const q = Math.min(1, (t - a[0]) / (b[0] - a[0]));
      return [t, a[1] + (b[1] - a[1]) * q, a[2] + (b[2] - a[2]) * q, a[3], a[4] ?? 1];
    };
    for (const [m, a, b] of stretches) {
      if (m !== "screen") continue;
      for (let k = Math.max(0, fr(a) - 15); k < Math.min(film, fr(b) + 15); k++) {
        const s = [...segs].reverse().find((x) => x.film <= k);
        const src = (s.f0 + (k - s.film) * s.step) / FPS;
        if (src < c0 - 0.05 || src > cursorRaw.at(-1)[0] + 0.05) continue;
        let c = at(src), down = c[3];
        if (s.step > 1) for (let j = 0; j < s.step; j++) down = down || at(src + j / FPS)[3]; // a click inside a fast piece still shows
        cursor.push([r3(k / FPS), c[1], c[2], down ? 1 : 0, c[4] ?? 1, k === s.film ? 1 : 0]);
      }
    }
    // The tremor of the hand is rounded off. A click stays exactly where the mouse was, and at a cut the cursor jumps with the picture.
    if (cfg.cursorSmooth !== false) {
      // neighbours: frames of the same piece only, so nothing is averaged across a cut and the cursor is never drawn where the mouse was not
      const N = cursor.length, near = (i, j) => j >= 0 && j < N && Math.abs(cursor[j][0] - cursor[i][0]) < Math.abs(j - i) / FPS + 0.02 && !cursor.slice(Math.min(i, j) + 1, Math.max(i, j) + 1).some((c) => c[5]);
      const raw = cursor.map((c) => [c[1], c[2]]), path = raw;
      const R = 5, W = Array.from({ length: 2 * R + 1 }, (_, d) => Math.exp(-((d - R) ** 2) / 8)); // a bell two frames wide, forward and back: no lag
      const pin = cursor.map((c, i) => Math.max(...[-3, -2, -1, 0, 1, 2, 3].map((d) => (near(i, i + d) && cursor[i + d][3] ? 1 - Math.abs(d) / 4 : 0))));
      cursor.forEach((c, i) => {
        let x = 0, y = 0, w = 0;
        for (let d = -R; d <= R; d++) if (near(i, i + d)) { x += path[i + d][0] * W[d + R]; y += path[i + d][1] * W[d + R]; w += W[d + R]; }
        c[1] = Number((x / w + (raw[i][0] - x / w) * pin[i]).toFixed(5)); c[2] = Number((y / w + (raw[i][1] - y / w) * pin[i]).toFixed(5));
      });
    }
    for (const c of cursor) c.length = 5;
  }
  // the face on the film clock, a sample every 0.2 s and at both sides of every cut (he shifts in the chair between takes)
  const face = [];
  if (existsSync(join(dir, "work/face.json"))) {
    const ft = JSON.parse(readFileSync(join(dir, "work/face.json"), "utf8"));
    const at = (src) => ft.pts[clamp(Math.round(src * ft.fps), 0, ft.pts.length - 1)];
    for (const s of segs) for (let k = 0; ; k = Math.min(k + 6, s.n - 1)) {
      const c = at((s.f0 + k * s.step) / FPS);
      face.push([r3((s.film + k) / FPS), Math.round(c[0]), Math.round(c[1])]);
      if (k >= s.n - 1) break;
    }
    var faceMid = ["0", "1", "2"].map((_, c) => ft.pts.map((q) => q[c]).sort((x, y) => x - y)[ft.pts.length >> 1]);
  }
  const clicks = cursor.filter((c, i) => c[3] && !(cursor[i - 1]?.[3] && c[0] - cursor[i - 1][0] < 0.05)).map((c) => c[0]);

  // the lesson's parts: [name, source second]. They are the outline beside the screen and the ticks on the progress line.
  const parts = (cfg.parts ?? []).filter(([, t]) => t <= LASTSRC).map(([name, t], i) => [name, i === 0 ? 0 : T(t)]);

  // ── 7. Sounds: a whoosh on each layout change, a soft click on each mouse click, and the ones the scenes ask for
  const sceneAt = (id) => scenes.find((s) => s.id === id);
  const sfx = [
    ...modes.slice(1).map(([, t]) => ["whoosh", t, 0.16]),
    ...(cfg.clickSound === true ? clicks.map((t) => ["click-soft", t, 0.3]) : []), // off unless asked for: the speaker found the click sounds and rings distracting
    ...scenes.flatMap((s) => (s.o.kind && cfg.popSound !== false ? beats(s.o).filter((x) => T(x) > s.a + 0.1 && T(x) < s.b - 0.3).map((x) => ["pop", T(x), 0.2]) : [])),
    ...(cfg.sfx ?? []).filter(([, id, src]) => sceneAt(id) && src <= LASTSRC).map(([file, , src, v]) => [file, T(src), v]),
  ];

  // ── the script: every piece of speech (the sound between two pauses) with its source seconds, for reading and fixing the cut.
  // "x" marks a piece the takes or `drop` leave out; an empty line is a pause of 0.6 s or more (a sentence end).
  const fmt = (x) => x.toFixed(2).padStart(7);
  const liveAt = new Set(live.map((w) => w.s));
  const script = spans.map((sp, i) => {
    const on = segs.some((g) => g.step === 1 && g.f0 < sp.b * FPS - 2 && g.f1 > sp.a * FPS + 2);
    const text = sp.words.filter((w) => words.includes(w)).map((w) => (!on || liveAt.has(w.s) ? w.w : `[${w.w}]`)).join(" "); // [word]: cut out of a kept piece by drop
    return `${i && sp.a - spans[i - 1].b >= 0.6 ? "\n" : ""}${on ? " " : "x"} ${fmt(sp.a)}-${fmt(sp.b)} ${on ? `(${String(T(sp.a).toFixed(1)).padStart(5)} ${modeAt(T(sp.a)).padEnd(6)})` : "               "} ${text}`;
  }).join("\n") + `\n\n${slug}: ${TOTAL} s of film from ${r3(duration)} s, ${segs.length} pieces (${fast.length} fast), ${lost} words in removed footage`;
  return { cfg, slug, duration, hasScreen, segs, speech: SPEECH, hold: HOLD, total: TOTAL, T, modes, stretches, modeAt, caps, scenes, marks, zooms, fast, cursor, clicks, sfx, notes, script, live, lost, face, faceMid, parts, words };
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const FONT_FACES = `
    @font-face { font-family: "Lalezar"; src: url("assets/fonts/Lalezar-Regular.ttf") format("truetype"); font-weight: 400; }
    @font-face { font-family: "Rubik"; src: url("assets/fonts/Rubik-wght.ttf") format("truetype"); font-weight: 300 900; }`;

export async function gen(dir, p) {
  p ??= await plan(dir);
  const { cfg, slug, total: TOTAL, speech: SPEECH, segs, modes, stretches, caps, scenes } = p;
  const { W, H } = G;
  const [FX, FY] = cfg.face ?? (p.faceMid ? [Math.round(p.faceMid[0]), Math.round(p.faceMid[1])] : [960, 400]);
  mkdirSync(join(dir, "compositions"), { recursive: true });
  // the outline beside the screen: the parts share the room under the title (which may take two lines)
  const PH = Math.max(40, Math.min(62, Math.floor((G.pip.y - G.card.y - 24 - 128) / Math.max(1, p.parts.length)) - 10));
  cpSync(KIT, join(dir, "assets"), { recursive: true });

  // ── captions.html: one line, each word as it is spoken, the key words in the red box
  let capHtml = "";
  caps.forEach((g, gi) => {
    capHtml += `    <div id="cg${gi}" class="cg cg-${g.pos}" data-in="${g.in}" data-out="${g.out}"><div class="ln" dir="rtl">`;
    let i = 0;
    while (i < g.words.length) {
      const [w, t, key] = g.words[i];
      if (key) {
        let j = i; const parts = [];
        while (j < g.words.length && g.words[j][2]) { parts.push(`<span class="w" data-t="${g.words[j][1]}">${esc(g.words[j][0])}</span>`); j++; }
        capHtml += `<span class="hl" data-t="${t}"><i class="hlb"></i>${parts.join(" ")}</span> `;
        i = j;
      } else { capHtml += `<span class="w" data-t="${t}">${esc(w)}</span> `; i++; }
    }
    capHtml = capHtml.trimEnd() + `</div></div>\n`;
  });
  const capCss = MODES.map((m) => `    .cg-${m} { left: ${G.cap[m][0] - 800}px; top: ${G.cap[m][1]}px; }`).join("\n");
  writeFileSync(join(dir, "compositions/captions.html"), `<template>
  <style>${FONT_FACES}
    #root { position: absolute; inset: 0; }
    .cg { position: absolute; width: 1600px; opacity: 0; font-family: "Lalezar", "Rubik", sans-serif; color: #f6f0df; overflow: visible; }
    .cg .ln { white-space: nowrap; line-height: 1.25; text-align: center; font-size: 66px; text-shadow: 0 4px 0 rgba(0, 0, 0, 0.45); }
    .cg-full .ln { font-size: 72px; text-shadow: 0 4px 0 rgba(0, 0, 0, 0.6), 0 0 18px rgba(0, 0, 0, 0.55); }
    .cg-screen .ln { font-size: 62px; }
    /* on the board the scene's own text is big cream Lalezar: the caption there is a subtitle, smaller, in the plain face, greyer, with no red box,
       so nobody reads it as part of the drawing */
    .cg-board { font-family: "Rubik", sans-serif; color: #c9c3b4; }
    .cg-board .ln { font-size: 44px; font-weight: 600; line-height: 1.3; text-shadow: 0 3px 0 rgba(0, 0, 0, 0.5); }
    .cg-board .hl { padding: 0; margin: 0; color: #fff; }
    .cg-board .hlb { display: none; }
    .cg .w { position: relative; display: inline-block; opacity: 0; }
    .cg .hl { position: relative; isolation: isolate; display: inline-block; padding: 0 14px; margin: 0 2px; color: #fff; }
    .cg .hlb { position: absolute; inset: 9% 0 5% 0; background: #e5402a; border-radius: 7px; transform-origin: 100% 50%; box-shadow: 4px 5px 0 rgba(0, 0, 0, 0.35); }
${capCss}
  </style>
  <div id="root" data-composition-id="captions" data-width="${W}" data-height="${H}">
${capHtml}  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      document.querySelectorAll('[data-composition-id="captions"] .cg').forEach(function (g) {
        const tin = parseFloat(g.dataset.in), tout = parseFloat(g.dataset.out);
        tl.set(g, { opacity: 1 }, tin);
        g.querySelectorAll(".w").forEach(function (w) {
          if (tin === 0 && parseFloat(w.dataset.t) < 0.2) return void tl.set(w, { opacity: 1 }, 0);
          tl.fromTo(w, { opacity: 0, y: 12, scale: 0.88 }, { opacity: 1, y: 0, scale: 1, duration: 0.14, ease: "back.out(2.2)" }, Math.max(tin, parseFloat(w.dataset.t) - 0.03));
        });
        g.querySelectorAll(".hl").forEach(function (h) {
          const ws = Array.prototype.slice.call(h.querySelectorAll(".w")), box = h.querySelector(".hlb");
          const all = ws.reduce(function (n, w) { return n + w.textContent.length + 1; }, 0);
          let seen = 0;
          ws.forEach(function (w, i) {
            seen += w.textContent.length + 1;
            const at = Math.max(tin, parseFloat(w.dataset.t) - 0.01), frac = i === ws.length - 1 ? 1 : seen / all;
            if (i === 0) tl.fromTo(box, { scaleX: 0 }, { scaleX: frac, duration: 0.16, ease: "power3.out" }, at);
            else tl.to(box, { scaleX: frac, duration: 0.16, ease: "power3.out" }, at);
          });
        });
        if (tout < ${TOTAL} - 0.05) {
          tl.to(g, { opacity: 0, duration: 0.08, ease: "power2.in" }, tout - 0.08);
          tl.set(g, { opacity: 0, visibility: "hidden" }, tout);
        }
      });
      window.__timelines["captions"] = tl;
    })();
  </script>
</template>
`);

  // ── the ready-made scenes of config.mjs (a scene with a kind) are written here; a scene without one is a hand-written compositions/<id>.html
  const local = (s) => (src) => r3(p.T(src) - s.a); // source second -> second inside the scene
  for (const s of scenes) if (s.o.kind) writeFileSync(join(dir, `compositions/${s.id}.html`), ready(s.id, s.o, local(s), r3(s.b - s.a), TOTAL - s.b < 0.05));
  const missing = scenes.filter((s) => !existsSync(join(dir, `compositions/${s.id}.html`))).map((s) => s.id);

  // ── the camera in each layout: which part of talk.mp4 shows (a crop that follows his face), and where on the frame.
  // The zooms are set once per lesson from the size of his face (the distance between his eyes), so the picture never breathes.
  const IOD = p.faceMid?.[2] ?? 150;
  const BZ = cfg.boardZoom ?? r3(Math.max(G.panel.h / H, G.panel.w / (4.4 * IOD))), PZ = cfg.pipZoom ?? r3(Math.max(G.pip.h / H, G.pip.w / (4.4 * IOD)));
  const LAY = {
    full: { w: W, h: H, up: 0.5, to: [0, 0, W, H, 0], f: 0, sh: 0 },
    board: { w: r3(G.panel.w / BZ), h: r3(G.panel.h / BZ), up: cfg.boardUp ?? 0.5, to: [G.panel.x, G.panel.y, G.panel.w, G.panel.h, G.panel.r], f: 0, sh: 1 },
    screen: { w: r3(G.pip.w / PZ), h: r3(G.pip.h / PZ), up: 0.47, to: [G.pip.x, G.pip.y, G.pip.w, G.pip.h, G.pip.r], f: 1, sh: 1 },
  };
  const FACE = p.face.length ? p.face : [[0, FX, FY], [TOTAL, FX, FY]];
  const STATES = modes.slice(1).map(([m, t]) => [r3(Math.max(0, t - G.move / 2)), m]);
  // jump cuts: a small punch-in on every second sentence cut, never while the speaker is the small picture beside the screen
  const PUNCH = segs.filter((s) => s.major && p.modeAt(s.film / FPS) !== "screen").map((s) => r3(s.film / FPS));

  const scrClips = stretches.filter(([m]) => m === "screen").map(([, a, b], i) => {
    const s0 = r3(Math.max(0, a - 0.5)), s1 = r3(Math.min(SPEECH, b + 0.5));
    return `          <video id="scr${i + 1}" class="clip" src="assets/cut-screen.mp4" data-start="${s0}" data-duration="${r3(s1 - s0)}" data-media-start="${s0}" data-track-index="5" data-has-audio="false" data-volume="0" muted playsinline></video>`;
  }).join("\n");
  const hosts = scenes.filter((s) => !missing.includes(s.id)).map((s) =>
    `      <div id="${s.id}" class="clip scene" data-composition-id="${s.id}" data-composition-src="compositions/${s.id}.html" data-start="${s.a}" data-duration="${r3(s.b - s.a)}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>`).join("\n");
  const SFX_LEN = { pop: 0.72, whoosh: 0.575, "click-soft": 0.366, impact: 2.116, ping: 1.32 }, SFX_LEAD = { pop: 0.02, whoosh: 0.2, "click-soft": 0, impact: 0.02, ping: 0 };
  const lanes = [];
  const sfxHtml = p.sfx.map(([f, t, v]) => [f, r3(Math.max(0, t - SFX_LEAD[f])), v]).sort((a, b) => a[1] - b[1]).map(([f, start, v], i) => {
    if (!(f in SFX_LEN)) throw new Error(`unknown sfx "${f}"`);
    const dur = r3(Math.min(SFX_LEN[f], TOTAL - start));
    let lane = lanes.findIndex((end) => end <= start);
    if (lane < 0) lane = lanes.length;
    lanes[lane] = start + dur;
    return dur > 0.05 ? `      <audio id="sfx${i + 1}" class="clip" src="assets/sfx/${f}.mp3" data-start="${start}" data-duration="${dur}" data-track-index="${10 + lane}" data-volume="${v}"></audio>` : "";
  }).filter(Boolean).join("\n");
  writeFileSync(join(dir, "assets/cursor.js"), `window.CURSOR = ${JSON.stringify(p.cursor)};\n`);
  const chip = cfg.title ? `${cfg.number ? `<b class="num">${cfg.number}</b>` : ""}<span>${esc(cfg.title)}</span>` : "";
  const B = G.board, C = G.card;

  writeFileSync(join(dir, "index.html"), `<!doctype html>
<html lang="ar" data-resolution="landscape">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=${W}, height=${H}" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <script>
      window.RETIME = {};
    </script>
    <script src="assets/kit.js"></script>
    <script src="assets/cursor.js"></script>
    <style>${FONT_FACES}
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { margin: 0; width: ${W}px; height: ${H}px; overflow: hidden; background: #24252b; }
      #root { position: relative; width: 100%; height: 100%; overflow: hidden; }
      #bg { position: absolute; inset: 0; background: #24252b url("assets/board-wide.png") center / cover no-repeat; }
      /* the speaker: #cam is moved and scaled, #camclip crops it, .vz punches in on a cut */
      #cam { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; transform-origin: 0 0; z-index: 2; }
      #camshadow { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; background: rgba(0, 0, 0, 0.5); }
      #camclip { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; overflow: hidden; }
      .vz { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; transform-origin: ${FX}px ${FY}px; }
      #talk { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; object-fit: cover; }
      #camframe { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; overflow: visible; }
      #camframe rect { fill: none; stroke: #f6f0df; stroke-width: 4; vector-effect: non-scaling-stroke; }
      #scrim { position: absolute; left: 0; right: 0; bottom: 0; height: 300px; z-index: 2; background: linear-gradient(to top, rgba(20, 20, 24, 0.72), rgba(20, 20, 24, 0)); }
      /* the screen recording: the whole screen in a card, with the marks and the cursor drawn over it */
      #scr { position: absolute; left: ${C.x}px; top: ${C.y}px; width: ${C.w}px; height: ${C.h}px; z-index: 2; opacity: 0; }
      #scrshadow { position: absolute; inset: 0; border-radius: ${C.r}px; background: rgba(0, 0, 0, 0.5); translate: 10px 12px; }
      #scrbox { position: absolute; inset: 0; border-radius: ${C.r}px; overflow: hidden; background: #111; }
      #scredge { position: absolute; inset: 0; border-radius: ${C.r}px; border: 4px solid #f6f0df; pointer-events: none; }
      #scrview { position: absolute; left: 0; top: 0; width: ${C.w}px; height: ${C.h}px; transform-origin: 0 0; }
      #scrview video { position: absolute; left: 0; top: 0; width: ${C.w}px; height: ${C.h}px; object-fit: fill; }
      .mark { position: absolute; border: 6px solid #e5402a; border-radius: 16px; opacity: 0; box-shadow: 0 0 0 3000px rgba(20, 20, 24, 0.42), 5px 6px 0 rgba(0, 0, 0, 0.35); }
      .marklblw { position: absolute; } /* the label keeps its size when the screen zooms: it is scaled back by the zoom */
      .marklbl { opacity: 0; direction: rtl; white-space: nowrap; font: 400 44px/1.3 "Lalezar", "Rubik", sans-serif; color: #1d1a17; background: #f7e29b; border: 4px solid #1d1a17; border-radius: 16px; padding: 2px 22px 0; box-shadow: 6px 7px 0 rgba(0, 0, 0, 0.5); }
      #click { position: absolute; left: -45px; top: -45px; width: 90px; height: 90px; border-radius: 50%; border: 7px solid #e5402a; opacity: 0; }
      #cursor { position: absolute; left: 0; top: 0; width: 40px; height: 58px; transform-origin: 0 0; opacity: 0; }
      #fastchip { position: absolute; right: 22px; top: 22px; opacity: 0; font: 900 34px/1.5 "Rubik", sans-serif; color: #1d1a17; background: #f6f0df; border: 4px solid #1d1a17; border-radius: 14px; padding: 0 16px; box-shadow: 5px 6px 0 rgba(0, 0, 0, 0.5); direction: ltr; }
      /* scenes: an ad board (x 60-1020, y 986-1500 of a 1080x1920 page) shown ${B.s}x on the right of the frame */
      #root > .scene { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; transform-origin: 0 0; translate: ${r3(B.x - 60 * B.s)}px ${r3(B.y - 986 * B.s)}px; scale: ${B.s}; z-index: 3; }
      #captions { z-index: 4; }
      /* the lesson's name: a paper chip, top right in the opening, then small above the speaker beside the screen */
      #chip { position: absolute; right: 56px; top: 50px; z-index: 5; opacity: 0; direction: rtl; white-space: nowrap; font: 400 46px/1.35 "Lalezar", "Rubik", sans-serif; color: #1d1a17; background: #fbf7ec; border: 4px solid #1d1a17; border-radius: 20px; padding: 4px 26px 0 26px; box-shadow: 7px 9px 0 rgba(0, 0, 0, 0.5); }
      #chip .num { display: inline-block; font: 900 38px/1 "Rubik", sans-serif; color: #fff; background: #e5402a; border-radius: 12px; padding: 8px 14px; margin-left: 16px; vertical-align: 6px; }
      /* beside the screen: the lesson's name and its parts, the one being taught marked */
      #side { position: absolute; left: ${G.pip.x}px; top: ${C.y}px; width: ${G.pip.w}px; height: ${G.pip.y - C.y - 24}px; z-index: 3; opacity: 0; direction: rtl; font-family: "Lalezar", "Rubik", sans-serif; }
      #side .head { position: absolute; left: 0; right: 0; top: 0; padding: 12px 10px 8px; text-align: center; font-size: 38px; line-height: 1.2; color: #1d1a17; background: #fbf7ec; border: 4px solid #f6f0df; border-radius: 22px; box-shadow: 7px 9px 0 rgba(0, 0, 0, 0.5); }
      #side .head .num { display: inline-block; font: 900 30px/1 "Rubik", sans-serif; color: #fff; background: #e5402a; border-radius: 10px; padding: 7px 12px; margin-left: 10px; vertical-align: 4px; }
      #side .parts { position: absolute; left: 0; right: 0; bottom: 0; }
      #side .part { position: relative; margin-top: 10px; height: ${PH}px; }
      #side .part i { position: absolute; inset: 0; border-radius: 16px; border: 3px solid rgba(246, 240, 223, 0.5); }
      #side .part .on { background: #e5402a; border-color: #f6f0df; box-shadow: 5px 6px 0 rgba(0, 0, 0, 0.45); opacity: 0; }
      #side .part span { position: absolute; inset: 0; text-align: center; font-size: ${Math.min(36, Math.round(PH * 0.6))}px; line-height: ${PH + 2}px; color: #f6f0df; white-space: nowrap; overflow: hidden; }
      .tick { position: absolute; bottom: 0; width: 4px; height: 12px; background: #f6f0df; z-index: 7; opacity: 0.8; }
      #progress { position: absolute; left: 0; bottom: 0; height: 6px; width: ${W}px; background: #e5402a; transform-origin: 0 50%; z-index: 6; opacity: 0.9; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${TOTAL}" data-width="${W}" data-height="${H}">
      <div id="bg"></div>

      <!-- The screen recording (one clip per "screen" stretch of the cut file) -->
      <div id="scr" data-layout-allow-overflow>
        <div id="scrshadow"></div>
        <div id="scrbox">
          <div id="scrview">
${scrClips}
${p.marks.map((m, i) => `            <div class="mark" id="mark${i}" style="left:${r3(m.box[0] * C.w - 8)}px; top:${r3(m.box[1] * C.h - 8)}px; width:${r3((m.box[2] - m.box[0]) * C.w + 16)}px; height:${r3((m.box[3] - m.box[1]) * C.h + 16)}px"></div>${m.label ? `\n            <div class="marklblw" style="${m.box[0] + m.box[2] > 1 ? `right:${r3((1 - m.box[2]) * C.w)}px` : `left:${r3(m.box[0] * C.w)}px`}; ${m.box[1] * C.h > 110 ? `bottom:${r3(C.h - m.box[1] * C.h + 26)}px` : `top:${r3(m.box[3] * C.h + 22)}px`}; transform-origin: ${m.box[0] + m.box[2] > 1 ? "100%" : "0"} ${m.box[1] * C.h > 110 ? "100%" : "0"}"><div class="marklbl" id="marklbl${i}">${esc(m.label)}</div></div>` : ""}`).join("\n")}
            <div id="click"></div>
            <svg id="cursor" viewBox="0 0 22 32"><path d="M2.5 4.5 V28 L8.5 22.5 L12.5 31.5 L16.5 29.8 L12.6 21 H20.5 Z" fill="rgba(0,0,0,0.45)" /><path d="M1.5 1.5 V26 L7.5 20.5 L11.5 29.5 L15.5 27.8 L11.6 19 H19.5 Z" fill="#f6f0df" stroke="#1d1a17" stroke-width="2.2" stroke-linejoin="round" /></svg>
          </div>
          <div id="fastchip"></div>
        </div>
        <div id="scredge"></div>
      </div>

      <!-- The speaker: the cut file, one clip -->
      <div id="cam" data-layout-allow-overflow>
        <div id="camshadow"></div>
        <div id="camclip"><div class="vz">
          <video id="talk" class="clip" src="assets/cut-talk.mp4" data-start="0" data-duration="${TOTAL}" data-media-start="0" data-track-index="0" data-has-audio="true" data-volume="1" playsinline></video>
        </div></div>
        <svg id="camframe" viewBox="0 0 ${W} ${H}"><rect id="camrect" /></svg>
      </div>
      <div id="scrim"></div>

      <!-- Graphic scenes -->
${hosts}

      <!-- Sounds -->
${sfxHtml}

      <div id="captions" class="clip" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0" data-duration="${TOTAL}" data-track-index="2" data-track-kind="captions" data-width="${W}" data-height="${H}"></div>
      ${chip ? `<div id="chip">${chip}</div>` : ""}
      <div id="side">${chip ? `<div class="head">${chip}</div>` : ""}<div class="parts">${p.parts.map(([name], i) => `<div class="part"><i></i><i class="on" id="part${i}"></i><span>${esc(name)}</span></div>`).join("")}</div></div>
${p.parts.slice(1).map(([, t], i) => `      <div class="tick" style="left:${r3(t / TOTAL * W)}px"></div>`).join("\n")}
      <div id="progress"></div>
    </div>
    <script>
      (function () {
        const LAY = ${JSON.stringify(LAY)}, FIRST = ${JSON.stringify(modes[0][0])}, STATES = ${JSON.stringify(STATES)}, PUNCH = ${JSON.stringify(PUNCH)}, FACE = ${JSON.stringify(FACE)};
        const MARKS = ${JSON.stringify(p.marks.map((m) => [m.a, m.b, !!m.label]))}, ZOOMS = ${JSON.stringify(p.zooms)}, FAST = ${JSON.stringify(p.fast)};
        const TOTAL = ${TOTAL}, D = ${G.move}, CW = ${C.w}, CH = ${C.h}, W = ${W}, H = ${H};
        const tl = gsap.timeline({ paused: true });
        const lerp = function (a, b, q) { return a + (b - a) * q; }, c01 = gsap.utils.clamp(0, 1), ease = gsap.parseEase("power3.inOut");
        const seek = function (L, t) { let lo = 0, hi = L.length - 1; if (!L.length || L[0][0] > t) return -1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (L[m][0] <= t) lo = m; else hi = m - 1; } return lo; };
        // the camera: in every layout a crop of the picture that follows his face, placed on the frame. A layout change blends two of them.
        const $ = function (id) { return document.getElementById(id); };
        const cam = $("cam"), camclip = $("camclip"), camshadow = $("camshadow"), camrect = $("camrect"), camframe = $("camframe");
        const geo = function (m, fx, fy) {
          const l = LAY[m], cx = Math.min(Math.max(fx - l.w / 2, 0), W - l.w), cy = Math.min(Math.max(fy - l.h * l.up, 0), H - l.h), s = l.to[2] / l.w;
          return [s, l.to[0] - cx * s, l.to[1] - cy * s, cy, W - cx - l.w, H - cy - l.h, cx, l.to[4] / s, l.f, l.sh];
        };
        const camAt = function (t) {
          const i = Math.max(0, seek(FACE, t)), a = FACE[i], b = FACE[i + 1] || a, q = b[0] > a[0] ? c01((t - a[0]) / (b[0] - a[0])) : 0;
          const fx = lerp(a[1], b[1], q), fy = lerp(a[2], b[2], q);
          const k = seek(STATES, t), now = k < 0 ? FIRST : STATES[k][1], was = k < 1 ? FIRST : STATES[k - 1][1];
          const g = geo(now, fx, fy), pr = k < 0 ? 1 : ease(c01((t - STATES[k][0]) / D));
          if (pr < 1) { const h = geo(was, fx, fy); for (let j = 0; j < g.length; j++) g[j] = lerp(h[j], g[j], pr); }
          const inset = "inset(" + g[3] + "px " + g[4] + "px " + g[5] + "px " + g[6] + "px round " + g[7] + "px)";
          cam.style.transform = "translate(" + g[1] + "px, " + g[2] + "px) scale(" + g[0] + ")";
          camclip.style.clipPath = inset;
          camshadow.style.clipPath = inset;
          camshadow.style.transform = "translate(" + 10 / g[0] + "px, " + 12 / g[0] + "px)";
          camshadow.style.opacity = g[9];
          camframe.style.opacity = g[8];
          camrect.setAttribute("x", g[6]); camrect.setAttribute("y", g[3]); camrect.setAttribute("width", W - g[6] - g[4]); camrect.setAttribute("height", H - g[3] - g[5]);
          camrect.setAttribute("rx", g[7]); camrect.setAttribute("ry", g[7]);
        };
        const go = function (m, t, d) {
          const e = d ? { duration: d, ease: "power3.inOut" } : { duration: 0.001 };
          tl.to("#scrim", Object.assign({ opacity: m === "full" ? 1 : 0 }, e), t);
          tl.to("#scr", { opacity: m === "screen" ? 1 : 0, scale: m === "screen" ? 1 : 0.94, duration: d ? d * 0.8 : 0.001, ease: "power3.inOut" }, m === "screen" ? t + (d ? d * 0.2 : 0) : t);
          tl.to("#side", { opacity: m === "screen" ? 1 : 0, duration: d ? 0.25 : 0.001 }, m === "screen" && d ? t + d - 0.2 : t);
          // the scenes fade as the board is covered or uncovered
          tl.to(".scene", { opacity: m === "board" ? 1 : 0, duration: d ? 0.2 : 0.001 }, m === "board" && d ? t + d - 0.2 : t);
        };
        gsap.set("#scr", { scale: 0.94, transformOrigin: "50% 50%" });
        go(FIRST, 0, 0);
        STATES.forEach(function (st) { go(st[1], st[0], D); });
        PUNCH.forEach(function (t, i) { tl.set(".vz", { scale: i % 2 ? 1 : 1.07 }, t); });
        // the small speaker beside the screen never punches
        STATES.concat([[0, FIRST]]).forEach(function (st) { if (st[1] === "screen") tl.set(".vz", { scale: 1 }, st[0] + 0.01); });
        // marks on the screen: the red box draws on, the rest of the screen dims, a label names it
        MARKS.forEach(function (m, i) {
          tl.fromTo("#mark" + i, { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.7)" }, m[0]);
          tl.to("#mark" + i, { opacity: 0, duration: 0.2 }, m[1] - 0.2);
          if (m[2]) {
            tl.fromTo("#marklbl" + i, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.9)" }, m[0] + 0.12);
            tl.to("#marklbl" + i, { opacity: 0, duration: 0.2 }, m[1] - 0.2);
          }
        });
        // zooms: a part of the screen fills the card for a while, then the whole screen again
        ZOOMS.forEach(function (z) {
          const b = z.box, s = Math.min(1 / (b[2] - b[0]), 1 / (b[3] - b[1]), 3);
          const cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
          const x = Math.min(0, Math.max(CW - CW * s, CW / 2 - cx * CW * s)), y = Math.min(0, Math.max(CH - CH * s, CH / 2 - cy * CH * s));
          tl.to("#scrview", { x: x, y: y, scale: s, duration: 0.7, ease: "power3.inOut" }, z.a);
          tl.to("#scrview", { x: 0, y: 0, scale: 1, duration: 0.7, ease: "power3.inOut" }, z.b - 0.7);
          if (MARKS.length) { tl.to(".marklblw", { scale: 1 / s, duration: 0.7, ease: "power3.inOut" }, z.a); tl.to(".marklblw", { scale: 1, duration: 0.7, ease: "power3.inOut" }, z.b - 0.7); }
        });
        FAST.forEach(function (f) {
          tl.set("#fastchip", { opacity: 1, innerText: "\\u25B6\\u25B6 \\u00D7" + f[2] }, f[0]);
          tl.set("#fastchip", { opacity: 0 }, f[1]);
        });
        // the cursor, from the log: it follows the recorded mouse, fades when it rests, and rings on a click
        // The cursor is drawn from the log (these recordings hold no cursor of their own). cursor: false in config.mjs for a recording
        // made with "Show cursor" on. No ring and no sound on a click unless clickRing / clickSound: true (the speaker asked for none).
        const DRAWN = ${cfg.cursor !== false}, RING = ${cfg.clickRing === true};
        const C = window.CURSOR || [], cur = document.getElementById("cursor"), ring = document.getElementById("click");
        const movedAt = [], pressedAt = [];
        C.forEach(function (c, i) {
          const q = C[i - 1], near = q && c[0] - q[0] < 0.1;
          movedAt[i] = near && Math.hypot(c[1] - q[1], c[2] - q[2]) < 0.0008 ? movedAt[i - 1] : c[0];
          pressedAt[i] = c[3] && !(near && q[3]) ? c[0] : near ? pressedAt[i - 1] : -9;
        });
        const draw = function (t) {
          const i = seek(C, t), c = C[i], n = C[i + 1];
          if (!DRAWN || i < 0 || t - c[0] > 0.1 || !c[4]) { cur.style.opacity = 0; ring.style.opacity = 0; return; }
          const q = n && n[0] - c[0] < 0.1 ? (t - c[0]) / (n[0] - c[0]) : 0;
          const x = lerp(c[1], n && q ? n[1] : c[1], q) * CW, y = lerp(c[2], n && q ? n[2] : c[2], q) * CH;
          const since = t - pressedAt[i], press = since < 0.12 ? 0.86 : 1;
          cur.style.transform = "translate(" + x + "px, " + y + "px) scale(" + press + ")";
          cur.style.opacity = 1 - c01((t - movedAt[i] - 2.5) / 0.4) * 0.65;
          ring.style.opacity = RING && since >= 0 && since < 0.5 ? 1 - since / 0.5 : 0;
          ring.style.transform = "translate(" + x + "px, " + y + "px) scale(" + (0.25 + since * 1.9) + ")";
        };
        let now = 0;
        // a getter/setter target: GSAP sets it on every seek, so the camera and the cursor are right on any frame, in any order
        const drive = { t: function (v) { return v === undefined ? now : (camAt((now = v)), draw(now), now); } };
        tl.fromTo(drive, { t: 0 }, { t: TOTAL, duration: TOTAL, ease: "none" }, 0);
        camAt(0); draw(0);
        ${chip ? `// the lesson chip: in with the opening, out after a few seconds
        tl.fromTo("#chip", { opacity: 0, y: -40, rotation: -3 }, { opacity: 1, y: 0, rotation: 0, duration: 0.45, ease: "back.out(1.8)" }, 0.5);
        tl.to("#chip", { opacity: 0, y: -30, duration: 0.25, ease: "power2.in" }, Math.min(${modes[1]?.[1] ?? 6} - 0.3, 6));` : ""}
        ${JSON.stringify(p.parts.map(([, t]) => t))}.forEach(function (t, i, all) {
          tl.set("#part" + i, { opacity: 1 }, Math.max(0, t));
          if (i + 1 < all.length) tl.set("#part" + i, { opacity: 0 }, all[i + 1]);
        });
        tl.fromTo("#progress", { scaleX: 0 }, { scaleX: 1, duration: TOTAL, ease: "none" }, 0);
        window.__timelines["main"] = tl;
      })();
    </script>
  </body>
</html>
`);
  if (!existsSync(join(dir, "meta.json"))) writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: slug, name: slug }, null, 2) + "\n");

  // ── cues.txt: for the scene authors. Every word of a scene with the second it is spoken inside the scene.
  const cues = "# Seconds inside each scene at which every word is spoken (and the word's source second, for config.mjs).\n" + scenes.map((s) => {
    const ws = p.live.filter((w) => w.t >= s.a - 0.001 && w.t < s.b - 0.001).map((w) => `${w.w} ${r3(w.t - s.a).toFixed(2)} (${w.s.toFixed(2)})`);
    return `${s.id}  ${s.o.kind ? `ready-made: ${s.o.kind}` : "hand-written"}  length ${r3(s.b - s.a)} s  ·  plays at film ${s.a} -> ${s.b}\n    ${ws.join(" · ")}`;
  }).join("\n");
  writeFileSync(join(dir, "cues.txt"), cues + "\n");

  for (const n of p.notes) console.warn(`  ${slug}: ${n}`);
  const board = stretches.filter(([m]) => m === "board"), uncovered = board.flatMap(([, a, b]) => {
    const holes = []; let at = a;
    for (const s of scenes.filter((x) => x.b > a && x.a < b)) { if (s.a - at > 1.5) holes.push(`${at}-${s.a}`); at = Math.max(at, s.b); }
    if (b - at > 1.5) holes.push(`${at}-${b}`);
    return holes;
  });
  if (uncovered.length) console.warn(`  ${slug}: the board is empty at film ${uncovered.join(", ")} s`);
  const share = (m) => Math.round(stretches.filter(([x]) => x === m).reduce((n, [, a, b]) => n + b - a, 0) / TOTAL * 100);
  console.log(`${slug}: ${TOTAL} s (${Math.floor(TOTAL / 60)}:${String(Math.floor(TOTAL % 60)).padStart(2, "0")}) from ${r3(p.duration)} s, ${segs.length} pieces, ${p.fast.length} fast, ${caps.length} captions, ${scenes.length - missing.length}/${scenes.length} scenes${missing.length ? ` (not written: ${missing.join(" ")})` : ""}, full ${share("full")}% board ${share("board")}% screen ${share("screen")}%, ${p.clicks.length} clicks, ${p.lost} words cut`);
  return p;
}
