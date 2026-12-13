// Builds one ad: ads/<slug>/config.mjs  ->  index.html, compositions/captions.html and cues.txt in that folder.
// Run: node ad.mjs build <slug>   (the scenes in ads/<slug>/compositions/sNN.html are hand-written)
import { writeFileSync, mkdirSync, existsSync, cpSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const KIT = join(dirname(fileURLToPath(import.meta.url)), "..", "kit");
const FPS = 30;
const f = (t) => Math.round(t * FPS) / FPS; // snap to frame
const r3 = (t) => Number(t.toFixed(3));
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export async function gen(dir) {
const cfg = (await import(pathToFileURL(join(dir, "config.mjs")).href)).default;
// Two CARD layouts. Scene files are always authored on a board at y 986-1500 and shifted as a block:
//   "full": bigger speaker card (1000x650 at y 200), board shown at y 1010-1524. Fills the frame;
//           the lowest row sits where a long Reels ad caption can reach.
//   "safe": short card (1000x495 at y 150), board shown at y 807-1321. Every label clears Meta's bottom 35%; the bottom third stays empty.
const LAYOUT = cfg.layout ?? "full";
const L = { full: { lift: -24, top: 200, h: 650 }, safe: { lift: 179, top: 150, h: 495 } }[LAYOUT];
if (!L) throw new Error(`layout must be "full" or "safe", got ${LAYOUT}`);
const LIFT = L.lift; // px the CARD scenes and headline are raised (negative = lowered)
const CARD_TOP = L.top;
const [W, H] = cfg.size ?? [1920, 1080]; // pixels of assets/talk.mp4
const [FACE_X, FACE_Y] = cfg.face ?? [W / 2, Math.round(H * 0.3)];

// ── 1. Cut lists: source in/out seconds of assets/talk.mp4.
// CUTS is what plays. [in, out, major]: a major cut (a new sentence) gets the punch-in flip; a trim inside a sentence does not.
// cfg.authored (optional) is the cut the scene files were written against, frozen when the speech is re-cut
// or re-timed after the scenes exist (see RETIME below). Without it the scenes are written against the film itself.
const RATE = cfg.rate ?? 1; // constant speed-up of the speech, pitch kept (1 = as recorded)
const CUTS = cfg.cuts;
const AUTHORED = cfg.authored ? cfg.authored.cuts : CUTS;
const LAST = CUTS[CUTS.length - 1][1];
// Deleting a cut row is enough to remove a flub: whatever pointed into it (caption words, a scene, a sound) is dropped here, with a note.
const gone = [];
const inCut = (t) => CUTS.some(([a, b]) => t >= a - 0.3 && t <= b + 0.05); // 0.3: whisper starts a word early, in the pause before it
const build = (cuts, rate) => {
  let frame = 0; // whole frames, so clips butt exactly
  const segs = cuts.map(([a, b, major], i) => {
    const n = Math.round(((f(b) - f(a)) / rate) * FPS);
    const start = r3(frame / FPS), end = r3((frame + n) / FPS);
    frame += n;
    return { id: "c" + String(i + 1).padStart(2, "0"), in: r3(f(a)), out: r3(f(b)), dur: r3(end - start), start, major: !!major };
  });
  return { segs, rate, total: r3(frame / FPS) };
};
const OLD = build(AUTHORED, cfg.authored ? (cfg.authored.rate ?? 1) : RATE), NEW = build(CUTS, RATE);
// source time -> timeline time (a source time inside a removed gap lands on the next kept frame)
const mapT = (tlx, src) => {
  const s = tlx.segs.find((x) => src <= x.out + 0.001);
  if (!s) throw new Error("source time after the last cut: " + src);
  return r3(s.start + Math.max(0, Math.min(src, s.out) - s.in) / tlx.rate);
};
const T = (src) => mapT(NEW, src); // the film
const T1 = (src) => mapT(OLD, src); // the authored timeline
const srcAt1 = (t) => { const s = [...OLD.segs].reverse().find((x) => t >= x.start - 0.0005); return s.in + (t - s.start) * OLD.rate; };
// endHold: the film's last frame stays up this long after the speech ends, so the closing card can be read (0 = none)
const HOLD = cfg.endHold ?? 0;
const segs = NEW.segs, TOTAL = r3(NEW.total + HOLD);

// ── 2. Layout modes of the speaker footage, by source second. CARD = card above the board, TALL = big crop under the title plate,
// SPLIT = graphics on the top half, the speaker on the bottom half with no frame (rounded top), ANIM = the graphics own the whole frame, no speaker
const MODE_NAMES = ["card", "tall", "split", "anim"];
// SPLIT: the scene's board (authored at y 986-1500, like CARD) is shown at y 270-784, the headline under it, the speaker from y 920 to the frame bottom.
// ANIM: scenes are authored on the frame itself (x 60-1020, y 270-1040), the headline sits under them.
const SPLIT = { board: 270, cap: 796, top: 920, h: 1000, r: 120 }, ANIM_CAP = 1076;
// cutout: the speaker is cut out of his background above the SPLIT panel, so the panel starts this many px lower and his head stands over the board.
// Needs assets/cut-fg.mp4 and assets/cut-hole.mp4 (node ad.mjs footage <slug> cutout); without them the panel keeps its full height.
const CUT_OK = ["cut-fg.mp4", "cut-hole.mp4"].every((n) => existsSync(join(dir, "assets", n)));
if (cfg.cutout && !CUT_OK) console.warn(`${basename(dir)}: cutout is set but assets/cut-fg.mp4 and cut-hole.mp4 are missing. Make them: node ad.mjs footage ${basename(dir)} cutout`);
const POP = cfg.cutout && CUT_OK ? (cfg.cutout === true ? 170 : cfg.cutout) : 0;
const live = (what, list, src) => list.filter((x) => src(x) <= LAST || (gone.push(`${what} at ${src(x)}`), false));
const MODES = live("layout change", cfg.modes ?? [["card", CUTS[0][0]]], (x) => x[1]).map(([m, src, fx]) => {
  if (!MODE_NAMES.includes(m)) throw new Error(`mode must be one of ${MODE_NAMES.join(", ")}, got ${m}`);
  return [m, T(src), fx];
});
const D = 0.5; // seconds a layout move takes
const modeAt = (t) => [...MODES].reverse().find(([, mt]) => mt <= t + 0.2)?.[0] ?? MODES[0][0];
// slow follow inside a TALL stretch when the speaker drifts: [timeline start, seconds, face x]
const PANS = live("pan", cfg.pans ?? [], (x) => x[0]).map(([src, d, fx]) => [T(src), r3(d / RATE), fx]);

// ── 3. Scenes (graphics), by the source second each one starts on. A scene left with under 0.3 s of film sat in removed footage.
const SCSRC = live("scene", cfg.scenes ?? [], (x) => x[1]).filter(([id, src], i, all) => {
  const end = i + 1 < all.length ? T(all[i + 1][1]) : TOTAL;
  return end - T(src) >= 0.3 || (gone.push(`scene ${id}`), false);
});
const SC = SCSRC.map(([id, src], i) => [id, T(src) < 1 / FPS ? 0 : T(src), i + 1 < SCSRC.length ? T(SCSRC[i + 1][1]) : TOTAL]); // a scene on the first cut starts on frame 0 (cuts snap to frames, so its time can land a few ms in)
const SC1 = SCSRC.map(([id, src], i) => [id, T1(src) < 1 / FPS ? 0 : T1(src), i + 1 < SCSRC.length ? T1(SCSRC[i + 1][1]) : r3(OLD.total + HOLD)]); // authored
// RETIME: how each scene's authored timeline is driven in the film. [authoredFrom, authoredTo, newFrom, newTo] in scene seconds.
const RETIME = {};
if (cfg.authored) SC1.forEach(([id, a0, a1], i) => {
  const n0 = SC[i][1];
  const pieces = [], K = OLD.rate / RATE; // authored seconds -> film seconds
  NEW.segs.forEach((g) => {
    const o0 = Math.max(T1(g.in), a0), o1 = Math.min(T1(g.out), a1);
    if (o1 - o0 < 0.002) return;
    const m0 = g.start + (o0 - T1(g.in)) * K, m1 = g.start + (o1 - T1(g.in)) * K;
    pieces.push([r3(o0 - a0), r3(o1 - a0), r3(Math.max(0, m0 - n0)), r3(m1 - n0)]);
  });
  if (pieces.length) pieces[0][2] = 0;
  // every scene's authored exit (its last 0.24 s) always plays, in the film's last 0.2 s of that scene,
  // even when the speech before it was trimmed
  const AL = r3(a1 - a0), NL = r3(SC[i][2] - n0), exitO = r3(AL - 0.24), exitN = r3(NL - 0.2);
  const kept = pieces.filter((q) => q[2] < exitN - 0.01).map((q) => {
    if (q[3] > exitN) { q[1] = r3(q[0] + (exitN - q[2]) / K); q[3] = exitN; }
    if (q[1] > exitO) q[1] = exitO;
    return q;
  }).filter((q) => q[1] > q[0]);
  kept.push([exitO, AL, exitN, NL]);
  RETIME[id] = kept;
});

// ── 4. Captions. Each group: mode, lines of [word, sourceStart, highlight?]. A TALL group is a plate page (line 1 big, line 2 small).
// `end` (source second the group leaves) is optional: by default a group stays until the next one comes in.
const CAPS = (cfg.caps ?? [])
  .map((g) => ({ ...g, l: g.l.map((line) => line.filter(([w, t]) => inCut(t) || (gone.push(`"${w}"`), false))).filter((line) => line.length) }))
  .filter((g) => g.l.length);

// ── 5. Sound effects (kit/sfx). Few and exact: a whoosh on each layout move,
// a pop/click/impact only where a sticker visibly lands. [file, timeline second of the picture, volume]
const SFX_LEN = { pop: 0.72, whoosh: 0.575, "click-soft": 0.366, impact: 2.116, ping: 1.32 };
const SFX_LEAD = { pop: 0.02, whoosh: 0.2, "click-soft": 0.0, impact: 0.02, ping: 0.0 }; // seconds before the picture to start the file
const at = (scene, local) => { // authored scene second -> film second (a second inside the end hold has no source: it follows the speech one to one)
  const t1 = SC1.find(([id]) => id === scene)[1] + local;
  return t1 >= OLD.total ? r3(NEW.total + t1 - OLD.total) : T(srcAt1(t1));
};
const SFX = [
  ...MODES.slice(1).map(([, t]) => ["whoosh", t, 0.2]),
  ...(cfg.sfx ?? []).filter(([file, scene]) => {
    if (!(file in SFX_LEN)) throw new Error(`unknown sfx "${file}" (have: ${Object.keys(SFX_LEN).join(", ")})`);
    return SC1.some(([id]) => id === scene) || (gone.push(`sound in ${scene}`), false);
  }).map(([file, scene, local, v]) => [file, at(scene, local), v]),
];
const lanes = []; // lowest Studio lane where the clip overlaps nothing
const SFX_PLACED = SFX.map(([f, t, v]) => {
  const start = r3(Math.max(0, t - SFX_LEAD[f]));
  return [f, start, r3(Math.min(SFX_LEN[f], TOTAL - start)), v, t];
}).sort((p, q) => p[1] - q[1]);
const sfxHtml = SFX_PLACED.map(([f, start, dur, v], i) => {
  let lane = lanes.findIndex((end) => end <= start);
  if (lane < 0) lane = lanes.length;
  lanes[lane] = start + dur;
  return `      <audio id="sfx${i + 1}" class="clip" src="assets/sfx/${f}.mp3" data-start="${start}" data-duration="${dur}" data-track-index="${3 + lane}" data-volume="${v}"></audio>`;
}).join("\n");

// ── captions.html
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
let capHtml = "";
let tout0 = 0; // when the previous caption group left
const CAPS_PLACED = []; // each group as it plays, for the timeline view
// the film opens with its first caption up: no bare first frame (the frame the feed shows before it plays)
const capIn = (g) => (g === CAPS[0] && T(g.l[0][0][1]) < 0.2 ? 0 : r3(Math.max(0.08, T(g.l[0][0][1]) - 0.04)));
CAPS.forEach((g, gi) => {
  const tin = capIn(g);
  const next = CAPS[gi + 1];
  let tout = r3(Math.min(TOTAL, g.end == null ? TOTAL : T(Math.min(g.end, LAST)), next ? capIn(next) - 0.02 : TOTAL));
  const move = MODES.slice(1).map(([, t]) => t).find((t) => t > tin + 0.3 && t <= tout + 0.3);
  if (move) tout = r3(Math.min(tout, move - 0.14)); // leaves with the scene's stickers, as the layout move begins
  // two TALL pages back to back share one plate: the first keeps its plate up until the second is in, the second skips the plate's entrance
  const prevG = CAPS[gi - 1];
  const joins = (a, b) => a && b && a.m === "tall" && b.m === "tall" && !MODES.slice(1).some(([, t]) => t > capIn(a) + 0.3 && t <= capIn(b) + 0.3);
  const hold = joins(g, next) && capIn(next) - tout < 0.4 ? ` data-hold="${capIn(next)}"` : "";
  const join = joins(prevG, g) && capIn(g) - tout0 < 0.4 ? ` data-join="1"` : "";
  tout0 = tout;
  const pos = g.m === "tall" ? "tall" : { split: "split", anim: "anim" }[modeAt(tin)] ?? "card"; // a headline sits where the footage of its stretch leaves room
  CAPS_PLACED.push({ m: g.m, pos, in: tin, out: tout, lines: g.l.map((line) => line.map(([w, t, hl]) => [w, T(t), !!hl])) });
  capHtml += `    <div id="cg${gi}" class="cg cg-${pos}" data-in="${tin}" data-out="${tout}"${hold}${join}>\n`;
  if (g.m === "tall" && cfg.plate !== false) capHtml += `      <div class="plate"></div>\n`;
  g.l.forEach((line, li) => {
    capHtml += `      <div class="ln ln${li + 1}" dir="rtl">`;
    let i = 0;
    while (i < line.length) {
      const [w, t, hl] = line[i];
      if (hl) {
        let j = i;
        const parts = [];
        while (j < line.length && line[j][2]) {
          parts.push(`<span class="w" data-t="${T(line[j][1])}">${esc(line[j][0])}</span>`);
          j++;
        }
        capHtml += `<span class="hl" data-t="${T(t)}"><i class="hlb"></i>${parts.join(" ")}</span> `;
        i = j;
      } else {
        capHtml += `<span class="w" data-t="${T(t)}">${esc(w)}</span> `;
        i++;
      }
    }
    capHtml = capHtml.trimEnd() + `</div>\n`;
  });
  capHtml += `    </div>\n`;
});

const FONT_FACES = `
    @font-face { font-family: "Lalezar"; src: url("assets/fonts/Lalezar-Regular.ttf") format("truetype"); font-weight: 400; }
    @font-face { font-family: "Rubik"; src: url("assets/fonts/Rubik-wght.ttf") format("truetype"); font-weight: 300 900; }`;

const captions = `<template>
  <style>${FONT_FACES}
    #root { position: absolute; inset: 0; }
    .cg { position: absolute; left: 0; width: 1080px; opacity: 0; font-family: "Lalezar", "Rubik", sans-serif; color: #f6f0df; overflow: visible; }
    .cg .ln { white-space: nowrap; line-height: 1.25; }
    .cg .w { position: relative; display: inline-block; opacity: 0; }
    .cg .hl { position: relative; isolation: isolate; display: inline-block; padding: 0 14px; margin: 0 2px; color: #fff; }
    .cg .hlb { position: absolute; inset: 9% 0 5% 0; background: #e5402a; border-radius: 7px; transform-origin: 100% 50%; box-shadow: 4px 5px 0 rgba(0, 0, 0, 0.35); }
    /* CARD: headline under the speaker card, right aligned */
    .cg-card { top: ${852 - LIFT}px; z-index: 1; }
    .cg-card .ln { text-align: right; padding: 0 66px 0 66px; font-size: 76px; text-shadow: 0 4px 0 rgba(0, 0, 0, 0.35); }
    /* SPLIT: headline between the board and the speaker. ANIM: headline under the full-frame graphics. Both centred. */
    .cg-split { top: ${SPLIT.cap}px; z-index: 1; }
    .cg-anim { top: ${ANIM_CAP}px; z-index: 1; }
    .cg-split .ln, .cg-anim .ln { text-align: center; padding: 0 50px; font-size: 76px; text-shadow: 0 4px 0 rgba(0, 0, 0, 0.35); }
    /* TALL: title plate above the speaker */
    .cg-tall { top: 280px; height: 184px; z-index: 1; }
    .cg-tall .plate { position: absolute; left: 96px; top: 0; width: 888px; height: 184px; background: #191a1f; border: 3px solid #f6f0df; border-radius: 22px; box-shadow: 8px 10px 0 rgba(0, 0, 0, 0.45); }
    .cg-tall .ln { position: absolute; left: 96px; width: 888px; text-align: center; }
    .cg-tall .ln1 { top: 12px; font-size: 70px; }
    .cg-tall .ln2 { top: 100px; font-size: 58px; color: #e9e2cf; }
    .cg-tall .ln2 .hl { padding: 0 9px; }${cfg.plate === false ? `
    /* plate: false: the same two lines as plain text on the board, like a SPLIT headline */
    .cg-tall .ln { text-shadow: 0 4px 0 rgba(0, 0, 0, 0.35); }
    .cg-tall .ln1 { top: 0; font-size: 80px; }
    .cg-tall .ln2 { top: 98px; font-size: 62px; }` : ""}
  </style>
  <div id="root" data-composition-id="captions" data-width="1080" data-height="1920">
${capHtml}  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      document.querySelectorAll('[data-composition-id="captions"] .cg').forEach(function (g) {
        const tin = parseFloat(g.dataset.in), tout = parseFloat(g.dataset.out);
        const plate = g.querySelector(".plate");
        tl.set(g, { opacity: 1 }, tin);
        if (plate && !g.dataset.join) tl.fromTo(plate, { scaleX: 0.86, scaleY: 0.6, opacity: 0 }, { scaleX: 1, scaleY: 1, opacity: 1, duration: 0.28, ease: "back.out(1.6)" }, tin);
        g.querySelectorAll(".w").forEach(function (w) {
          if (tin === 0 && parseFloat(w.dataset.t) < 0.2) return void tl.set(w, { opacity: 1 }, 0); // the opening word is there on the first frame
          const t = Math.max(tin, parseFloat(w.dataset.t) - 0.03);
          tl.fromTo(w, { opacity: 0, y: 14, scale: 0.86 }, { opacity: 1, y: 0, scale: 1, duration: 0.14, ease: "back.out(2.2)" }, t);
        });
        g.querySelectorAll(".hl").forEach(function (h) {
          const t = Math.max(tin, parseFloat(h.dataset.t) - 0.05);
          const ws = Array.prototype.slice.call(h.querySelectorAll(".w"));
          const total = ws.reduce(function (n, w) { return n + w.textContent.length + 1; }, 0);
          let seen = 0;
          const box = h.querySelector(".hlb");
          ws.forEach(function (w, i) { // the box reaches each word as it is spoken (RTL: it grows from the right), just after the word starts to show, so it is never an empty red box
            seen += w.textContent.length + 1;
            const at = Math.max(tin, parseFloat(w.dataset.t) - 0.01), frac = i === ws.length - 1 ? 1 : seen / total;
            if (i === 0) tl.fromTo(box, { scaleX: 0 }, { scaleX: frac, duration: 0.16, ease: "power3.out" }, at);
            else tl.to(box, { scaleX: frac, duration: 0.16, ease: "power3.out" }, at);
          });
        });
        if (g.dataset.hold) { // the next TALL page takes over the plate: only the words leave
          tl.to(g.querySelectorAll(".ln"), { opacity: 0, duration: 0.08, ease: "power2.in" }, tout - 0.08);
          tl.set(g, { opacity: 0, visibility: "hidden" }, parseFloat(g.dataset.hold));
        } else if (tout < ${TOTAL} - 0.05) { // the film's last caption holds to the final frame
          tl.to(g, { opacity: 0, duration: 0.08, ease: "power2.in" }, tout - 0.08);
          tl.set(g, { opacity: 0, visibility: "hidden" }, tout);
        }
      });
      window.__timelines["captions"] = tl;
    })();
  </script>
</template>
`;
mkdirSync(join(dir, "compositions"), { recursive: true });
writeFileSync(join(dir, "compositions/captions.html"), captions);

// ── index.html
// Footage geometry, in source pixels (W x H: 1920x1080 landscape or 1080x1920 portrait). vwrap is scaled/translated; vclip crops.
// TALL: the footage fills the frame from y 470 down, the face about 405 px below that line.
// A close selfie fills that crop with the head and pushes the mouth under the app's own buttons. For such footage
// `tallZoom` (below 1) shows the speaker smaller and `tallTop` sets the source row at the top of the crop; the footage then
// ends above the frame bottom, closed by the chalk frame line, and the board shows under it.
const TS = (Math.ceil(Math.max(1080 / W, 1450 / H) * 20 - 1e-9) / 20) * (cfg.tallZoom ?? 1), HALF = r3(540 / TS), TVIS = 1451 / TS;
if (2 * HALF > W) throw new Error(`tallZoom ${cfg.tallZoom} is too small: the footage is not wide enough to fill the frame`);
const TY = cfg.tallTop ?? clamp(Math.round(FACE_Y - 405 / TS), 0, Math.max(0, Math.floor(H - TVIS)));
const TROWS = Math.min(TVIS, H - TY); // source rows on screen
// plate: false = TALL with no boxes: no caption plate and no frame line, the footage has the SPLIT panel's rounded top and the captions are plain text above it
const PLAIN = cfg.plate === false;
const tallGeo = (fx0) => {
  const fx = clamp(fx0 ?? FACE_X, HALF, W - HALF);
  return { s: TS, x: -(fx - HALF) * TS, y: 470 - TY * TS, a: 1, f: PLAIN ? 0 : 1, pop: [TY, W - (fx + HALF), H - TY, fx - HALF], clip: [TY, W - (fx + HALF), Math.max(0, Math.round(H - TY - TVIS)), fx - HALF, PLAIN ? Math.round(SPLIT.r / TS) : 0, 0], rect: [fx - HALF - 30, TY, 2 * HALF + 60, TROWS < TVIS ? Math.round(TROWS) : Math.round(TVIS) + 45, 0] };
};
// CARD: a source crop around the face in the card slot (1000 px wide, top-left at (40, CARD_TOP)).
// cardZoom below 1 shows more of the footage in a narrower, centred card. Portrait footage has no width to spare, so it starts at 0.8.
const CZ = cfg.cardZoom ?? (W < H ? 0.8 : 1);
const CS = (1000 / Math.min(W, 1600)) * CZ, CW = Math.min(W, Math.round(1000 / CS)), CH = Math.min(H, Math.round(L.h / CS)), CR = Math.round(34 / CS);
const CL = 40 + (1000 - CW * CS) / 2; // the card's left edge on screen
const CX = clamp(Math.round(FACE_X - CW / 2), 0, W - CW), CY = clamp(Math.round(FACE_Y - CH * 0.4), 0, H - CH);
const GEO = {
  card: { s: CS, x: CL - CX * CS, y: CARD_TOP - CY * CS, a: 1, f: 1, pop: [CY, W - CX - CW, H - CY, CX], clip: [CY, W - CX - CW, H - CY - CH, CX, CR, CR], rect: [CX, CY, CW, CH, CR] },
};
// SPLIT: the footage fills the frame's width from y ${SPLIT.top} down, top corners rounded, no frame and no shadow (f: 0).
// splitZoom above 1 shows the speaker bigger; splitTop sets the source row at the top of the panel (default: the face 42% down it).
const SS = Math.max(1080 / W, SPLIT.h / H) * (cfg.splitZoom ?? 1), SHALF = r3(540 / SS), SVIS = SPLIT.h / SS;
const SY = cfg.splitTop ?? clamp(Math.round(FACE_Y - SVIS * 0.42), 0, Math.max(0, Math.floor(H - SVIS)));
const splitGeo = (fx0) => {
  const fx = clamp(fx0 ?? FACE_X, SHALF, W - SHALF), top = Math.round(SY + POP / SS), rows = Math.round(SVIS - POP / SS);
  // pop: the part of the footage above the panel where only the cut-out speaker shows (everything over the panel's top edge)
  return { s: r3(SS), x: r3(-(fx - SHALF) * SS), y: r3(SPLIT.top - SY * SS), a: 1, f: 0, pop: [0, r3(W - (fx + SHALF)), H - top, r3(fx - SHALF)], clip: [top, r3(W - (fx + SHALF)), Math.max(0, H - top - rows), r3(fx - SHALF), Math.round(SPLIT.r / SS), 0], rect: [r3(fx - SHALF), top, r3(2 * SHALF), rows, 0] };
};
const geoOf = (m, fx) => (m === "tall" ? tallGeo(fx) : m === "split" ? splitGeo(fx) : GEO.card);
// ANIM has no footage: the speaker drops a little and fades where he stood, and comes back the same way into the next layout
const DROP = 90, away = (g) => ({ ...g, y: r3(g.y + DROP), a: 0 });
const FIRST = MODES[0][0] === "anim" ? away(GEO.card) : geoOf(MODES[0][0], MODES[0][2]);
// each layout state on the timeline: [time, duration, geometry]
let shown = FIRST; // the geometry before each move; [time, duration, geometry, geometry to jump to first (coming back from ANIM)]
const STATES = [
  ...MODES.slice(1).map(([m, t, fx]) => {
    const g = m === "anim" ? away(shown) : geoOf(m, fx), from = m !== "anim" && !shown.a ? away(g) : null;
    shown = g;
    return [r3(t - D / 2), D, g, from];
  }),
  ...PANS.map(([t, d, fx]) => [r3(t), d, tallGeo(fx), null]),
].sort((p, q) => p[0] - q[0]);

// footage correction (media-treatment payload), per ad
const GRADE = cfg.grade ? ` data-color-grading='${JSON.stringify({ adjust: cfg.grade })}'` : "";

const videos = segs
  .map(
    (s, i) =>
      `          <video id="v${s.id}" class="clip cut" src="assets/talk.mp4" data-start="${s.start}" data-duration="${s.dur}" data-media-start="${s.in}" data-playback-rate="${RATE}" data-track-index="0" data-has-audio="true" data-volume="1"${GRADE} playsinline></video>`,
  )
  .join("\n") + (HOLD ? `
          <video id="vhold" class="clip cut" src="assets/talk.mp4" data-start="${NEW.total}" data-duration="${HOLD}" data-media-start="${r3(segs.at(-1).out - 0.1 * HOLD - 1 / FPS)}" data-playback-rate="0.1" data-track-index="0" data-has-audio="false" data-volume="0"${GRADE} playsinline></video>` : ""); // the slowest the player goes: as good as a still

// the cut-out speaker over the board, on the cuts that play in a SPLIT stretch: the same frames as the footage under it, twice
const splitAt = (a, b) => POP && MODES.some(([m, t], i) => m === "split" && a < (MODES[i + 1]?.[1] ?? TOTAL) + D && b > t - D);
// (the end hold too: without its own clip his head dropped back behind the panel edge for the film's last seconds)
const popVideos = (name, file, track) => segs.filter((s) => splitAt(s.start, s.start + s.dur)).map((s) =>
  `          <video id="${name}${s.id}" class="clip cut" src="assets/${file}" data-start="${s.start}" data-duration="${s.dur}" data-media-start="${s.in}" data-playback-rate="${RATE}" data-track-index="${track}" data-has-audio="false" data-volume="0" muted playsinline></video>`).join("\n") + (HOLD && splitAt(NEW.total, TOTAL) ? `
          <video id="${name}hold" class="clip cut" src="assets/${file}" data-start="${NEW.total}" data-duration="${HOLD}" data-media-start="${r3(segs.at(-1).out - 0.1 * HOLD - 1 / FPS)}" data-playback-rate="0.1" data-track-index="${track}" data-has-audio="false" data-volume="0" muted playsinline></video>` : "");
const popHtml = POP ? `
      <!-- The speaker cut out above the SPLIT panel: the board is darkened where he stands (multiply), then he is added on top -->
      <div id="vhole" class="vpop" data-layout-allow-overflow><div class="vz">
${popVideos("h", "cut-hole.mp4", 30)}
      </div></div>
      <div id="vfg" class="vpop" data-layout-allow-overflow><div class="vz">
${popVideos("p", "cut-fg.mp4", 31)}
      </div></div>` : "";
const hosts = SC.filter(([id]) => existsSync(join(dir, `compositions/${id}.html`))).map(
  ([id, a, b]) =>
    `      <div id="${id}" class="clip${{ card: " lift", split: " lift-split" }[modeAt(a)] ?? ""}" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${r3(a)}" data-duration="${r3(b - a)}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>`,
).join("\n");

const cutJs = segs.filter((s) => s.major).map((s) => s.start).join(", ");

const index = `<!doctype html>
<html lang="ar" data-resolution="portrait">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <script>
      window.RETIME = ${JSON.stringify(RETIME)};
    </script>
    <script src="assets/kit.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { margin: 0; width: 1080px; height: 1920px; overflow: hidden; background: #24252b; }
      #root { position: relative; width: 1080px; height: 1920px; overflow: hidden; }
      #bg { position: absolute; inset: 0; background: #24252b url("assets/board.png") center / cover no-repeat; }
      #doodles { position: absolute; inset: 0; width: 1080px; height: 1920px; opacity: 0.13; }
      #vwrap { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; transform-origin: 0 0; z-index: 2; }
      #vshadow { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; background: rgba(0, 0, 0, 0.5); }
      #vclip { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; overflow: hidden; }
      #vzoom, .vz { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; transform-origin: ${FACE_X}px ${FACE_Y}px; }
      .vpop { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; transform-origin: 0 0; z-index: 2; }
      #vhole { mix-blend-mode: multiply; } #vfg { mix-blend-mode: plus-lighter; }
      .cut { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; object-fit: cover; }
      #vframe { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; overflow: visible; }
      #vframe g { filter: url(#vrough); } /* hand-drawn wobble on the card frame */
      #vframe rect { fill: none; vector-effect: non-scaling-stroke; stroke-linejoin: round; }
      #root > [data-track-kind="graphics"] { z-index: 3; }
      #root > .lift { translate: 0 ${-LIFT}px; } /* CARD scenes move as a block with the card */
      #root > .lift-split { translate: 0 ${SPLIT.board - 986}px; } /* SPLIT: the same board, on the top half */
      #doodles .hi { display: ${LAYOUT === "full" ? "none" : "inline"}; } /* the full layout keeps only the lowest doodles */
      #root > [data-track-kind="captions"], #captions { z-index: 4; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${TOTAL}" data-width="1080" data-height="1920">
      <div id="bg">
        <!-- faint chalk doodles in the zone the app's own UI covers: texture only, never information -->
        <svg id="doodles" viewBox="0 0 1080 1920" data-layout-ignore>
          <g fill="none" stroke="#f6f0df" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
            <g class="hi">
            <!-- light bulb -->
            <path d="M168 1560a62 62 0 1 1 84 0c-10 10 -14 22 -14 36h-56c0 -14 -4 -26 -14 -36z" />
            <path d="M186 1616h48M192 1634h36M198 1560l12 -22l12 22" />
            <path d="M210 1448v-22M128 1482l-18 -12M292 1482l18 -12M112 1548h-22M308 1548h22" />
            </g>
            <!-- dotted route with an arrow -->
            <path d="M330 1760c80 -70 150 40 230 -20s120 -90 190 -40" stroke-dasharray="2 22" />
            <path d="M742 1676l22 22l-30 10" />
            <!-- sparkles -->
            <path class="hi" d="M560 1470c4 26 12 34 38 38c-26 4 -34 12 -38 38c-4 -26 -12 -34 -38 -38c26 -4 34 -12 38 -38z" />
            <path d="M930 1650c3 16 8 21 24 24c-16 3 -21 8 -24 24c-3 -16 -8 -21 -24 -24c16 -3 21 -8 24 -24z" />
            <!-- chip -->
            <rect x="820" y="1740" width="110" height="110" rx="18" />
            <rect x="848" y="1768" width="54" height="54" rx="8" />
            <path d="M846 1740v-20M875 1740v-20M904 1740v-20M846 1850v20M875 1850v20M904 1850v20M820 1766h-20M820 1795h-20M820 1824h-20M930 1766h20M930 1795h20M930 1824h20" />
            <!-- scribble underline, plus, cross, ring -->
            <path d="M120 1790c40 -18 60 18 100 0s60 18 100 0" />
            <path class="hi" d="M700 1500h44M722 1478v44" />
            <path d="M436 1642l30 30M466 1642l-30 30" />
            <circle class="hi" cx="1000" cy="1440" r="24" />
            <path d="M70 1700l26 -40l26 40z" />
          </g>
        </svg>
      </div>

      <!-- Speaker footage: one <video> per cut of assets/talk.mp4 -->
      <div id="vwrap" data-layout-allow-overflow>
        <div id="vshadow"></div>
        <div id="vclip">
          <div id="vzoom" class="vz">
${videos}
          </div>
        </div>
        <svg id="vframe" viewBox="0 0 ${W} ${H}">
          <defs>
            <filter id="vrough" filterUnits="userSpaceOnUse" x="-400" y="-400" width="${W + 800}" height="${H + 800}">
              <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="7" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
          <g>
            <rect id="vf1" stroke="#f6f0df" stroke-width="6" />
            <rect id="vf2" stroke="#f6f0df" stroke-width="2" stroke-opacity="0.75" />
          </g>
        </svg>
      </div>${popHtml}

      <!-- Graphic scenes -->
${hosts}

      <!-- Sound effects -->
${sfxHtml}

      <!-- Captions -->
      <div id="captions" class="clip" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0" data-duration="${TOTAL}" data-track-index="2" data-track-kind="captions" data-width="1080" data-height="1920"></div>
    </div>
    <script>
      (function () {
        const CARD = ${JSON.stringify(FIRST)};
        const STATES = ${JSON.stringify(STATES)};
        const CUTS = [${cutJs}];
        const clip = (c) => "inset(" + c[0] + "px " + c[1] + "px " + c[2] + "px " + c[3] + "px round " + c[4] + "px " + c[4] + "px " + c[5] + "px " + c[5] + "px)"; // top corners, bottom corners
        const frame = (r, pad) => ({ attr: { x: r[0] - pad, y: r[1] - pad, width: r[2] + pad * 2, height: r[3] + pad * 2, rx: r[4] + pad, ry: r[4] + pad } });
        const tl = gsap.timeline({ paused: true });
        const pop = (c) => "inset(" + c[0] + "px " + c[1] + "px " + c[2] + "px " + c[3] + "px)";
        const put = function (g, t) { // jump to a geometry
          tl.set(".vpop", { x: g.x, y: g.y, scale: g.s, opacity: g.a, clipPath: pop(g.pop) }, t);
          tl.set("#vwrap", { x: g.x, y: g.y, scale: g.s, opacity: g.a }, t);
          tl.set("#vclip", { clipPath: clip(g.clip) }, t);
          tl.set("#vshadow", { clipPath: clip(g.clip), x: 18, y: 22, opacity: g.f }, t);
          tl.set("#vframe", { opacity: g.f }, t);
          tl.set("#vf1", frame(g.rect, 6), t);
          tl.set("#vf2", frame(g.rect, 20), t);
        };
        put(CARD, 0);
        // layout changes: one move, centred on the cut (and slow follows inside a TALL stretch)
        STATES.forEach(function (st) {
          const t = st[0], d = st[1], g = st[2], e = d > 0.6 ? "power2.inOut" : "power3.inOut";
          if (st[3]) put(st[3], t);
          tl.to("#vwrap", { x: g.x, y: g.y, scale: g.s, opacity: g.a, duration: d, ease: e }, t);
          tl.to(".vpop", { x: g.x, y: g.y, scale: g.s, opacity: g.a, clipPath: pop(g.pop), duration: d, ease: e }, t);
          tl.to("#vclip", { clipPath: clip(g.clip), duration: d, ease: e }, t);
          tl.to("#vshadow", { clipPath: clip(g.clip), opacity: g.f, duration: d, ease: e }, t);
          tl.to("#vframe", { opacity: g.f, duration: d, ease: e }, t);
          tl.to("#vf1", Object.assign(frame(g.rect, 6), { duration: d, ease: e }), t);
          tl.to("#vf2", Object.assign(frame(g.rect, 20), { duration: d, ease: e }), t);
        });
        // jump cuts: alternate a small punch-in so each cut reads as meant
        CUTS.forEach(function (t, i) {
          tl.set(".vz", { scale: i % 2 ? 1.09 : 1 }, t);
        });
        window.__timelines["main"] = tl;
      })();
    </script>
  </body>
</html>
`;
writeFileSync(join(dir, "index.html"), index);
cpSync(KIT, join(dir, "assets"), { recursive: true }); // the shared kit, next to this ad's talk.mp4
const slug = basename(dir);
if (!existsSync(join(dir, "meta.json"))) writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: slug, name: slug }, null, 2) + "\n");

// ── cue sheet for scene authors: every spoken word with its AUTHORED time inside the scene
const words = CAPS.flatMap((g) => g.l.flat().map(([w, t]) => [w, T1(t)]));
const cuesHead = cfg.authored
  ? "# Scene timelines are authored against these times (the frozen `authored` cut). The film may be tighter/faster;\n# index.html RETIME maps authored scene seconds to film seconds, so keep authoring against this sheet.\n"
  : "# Seconds inside each scene at which every word is spoken. Write each scene timeline against these.\n";
const cues = cuesHead + SC1.map(([id, a, b], i) => {
  const ws = words.filter(([, t]) => t >= a - 0.001 && t < b - 0.001).map(([w, t]) => `${w} ${r3(t - a).toFixed(2)}`);
  return `${id}  ${modeAt(SC[i][1]).toUpperCase()}  authored length ${r3(b - a)} s  ·  plays at film ${SC[i][1]} -> ${SC[i][2]}\n    ${ws.join(" · ")}`;
}).join("\n");
writeFileSync(join(dir, "cues.txt"), cues + "\n");

// ── report
const missing = SC.filter(([id]) => !existsSync(join(dir, `compositions/${id}.html`))).map(([id]) => id);
if (gone.length) console.warn(`${slug}: dropped because the footage under them is cut: ${gone.join(", ")}`);
console.log(`${slug}: ${TOTAL} s, ${segs.length} cuts, ${CAPS.length} caption groups, ${SC.length - missing.length}/${SC.length} scenes` + (missing.length ? ` (not written yet: ${missing.join(" ")})` : ""));
// parts (optional): the film's sections by source second, [["hook", 40.08], ["problem", 54.66], ...]. Only the timeline view reads them.
const PARTS = live("part", cfg.parts ?? [], (x) => x[1]).map(([name, src], i, all) => [name, T(src), i + 1 < all.length ? T(all[i + 1][1]) : TOTAL]);
return { total: TOTAL, speech: NEW.total, hold: HOLD, rate: RATE, layout: LAYOUT, segs, scenes: SC, modes: MODES, retime: RETIME, caps: CAPS_PLACED, sfx: SFX_PLACED, parts: PARTS, cuts: CUTS, missing, authored: !!cfg.authored };
}

