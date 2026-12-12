// The editor's view of one ad: its tracks on a timeline, the pacing numbers ("scopes"), the review notes as markers,
// and the picture lock. Everything is read from what `gen` returns, so it always shows the film as it builds.
//   node ad.mjs timeline <slug>     ads/<slug>/timeline.html + the numbers
//   node ad.mjs timeline            the numbers of every ad, side by side
//   node ad.mjs lock <slug>         picture lock: remember the cut, so a later change to it is reported
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIB = join(dirname(fileURLToPath(import.meta.url)), "..", "library/scenes");

const r1 = (x) => Math.round(x * 10) / 10, r2 = (x) => Math.round(x * 100) / 100;
const esc = (x) => String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const clock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
// how wide a caption line is, in Arabic letters: a Latin letter or a digit is about twice as wide, marks above the line take no room
const width = (words) => [...words.join(" ").replace(/[ً-ْٰ]/g, "")].reduce((n, c) => n + (/[A-Za-z0-9%$]/.test(c) ? 2 : 1), 0);

// ── picture lock ───────────────────────────────────────────────────────────────────────────────
const PAD = 0.25; // the footage pass also finishes this much around every cut (docs/FOOTAGE.md)
export function lock(dir, g) {
  const data = { locked: new Date().toISOString().slice(0, 10), rate: g.rate, cuts: g.cuts.map(([a, b]) => [a, b]) };
  writeFileSync(join(dir, "lock.json"), JSON.stringify(data) + "\n");
  return data;
}
// what the cut uses now that the locked cut did not: [[from, to], ...] in source seconds (null: never locked)
export function drift(dir, g) {
  const file = join(dir, "lock.json");
  if (!existsSync(file)) return null;
  const was = JSON.parse(readFileSync(file, "utf8")), out = [];
  for (const [a, b] of g.cuts) {
    let t = a;
    for (const [x, y] of was.cuts.filter(([x, y]) => y + PAD > a && x - PAD < b).sort((p, q) => p[0] - q[0])) {
      if (x - PAD > t + 0.001) out.push([r2(t), r2(Math.min(b, x - PAD))]);
      t = Math.max(t, y + PAD);
    }
    if (t < b - 0.001) out.push([r2(t), r2(b)]);
  }
  return { locked: was.locked, added: out, rate: was.rate !== g.rate ? [was.rate, g.rate] : null };
}

// ── the scenes as files: where each came from, and the beats a library scene declares ───────────
function sceneFiles(dir, g) {
  const toFilm = (id, start, local) => { // a second inside the scene, as authored -> film second
    const pieces = g.retime[id];
    if (!pieces || !pieces.length) return start + local;
    const p = pieces.find(([a0, a1]) => local >= a0 - 0.001 && local <= a1 + 0.001) ?? pieces.reduce((best, q) => (Math.abs(q[0] - local) < Math.abs(best[0] - local) ? q : best));
    return start + p[2] + ((Math.min(Math.max(local, p[0]), p[1]) - p[0]) / Math.max(0.001, p[1] - p[0])) * (p[3] - p[2]);
  };
  // library scenes that were lifted from this ad: "from: ads/<slug> s04" in their header
  const gave = {};
  if (existsSync(LIB)) for (const f of readdirSync(LIB).filter((f) => f.endsWith(".html"))) {
    const m = readFileSync(join(LIB, f), "utf8").slice(0, 1500).match(new RegExp(`from:\\s*ads/${basename(dir)} (s\\d+\\w*)`));
    if (m) gave[m[1]] = f.replace(".html", "");
  }
  return g.scenes.map(([id, start, end]) => {
    const file = join(dir, `compositions/${id}.html`), written = existsSync(file), html = written ? readFileSync(file, "utf8") : "";
    const from = html.match(/from library\/scenes\/([\w-]+)\.html/)?.[1] ?? null;
    const block = html.match(/const AT = \{([\s\S]*?)\};/)?.[1] ?? "";
    const beats = [...block.matchAll(/:\s*\[?([\d.,\s]+)/g)].flatMap((m) => m[1].split(",").map(Number)).filter((x) => Number.isFinite(x) && x > 0 && x < end - start + 0.5).map((x) => r2(toFilm(id, start, x)));
    return { id, start, end, len: r2(end - start), written, from, gave: gave[id] ?? null, beats };
  });
}

// ── review notes: ads/<slug>/NOTES.md, one line a note ─────────────────────────────────────────
//   - [ ] s05+1.2 the tick covers his chin        (a scene, optionally seconds into it)
//   - [x] 0:12 the caption is late (v4)           (or a time in the film, m:ss or seconds)
export function notes(dir, g) {
  const file = join(dir, "NOTES.md");
  if (!existsSync(file)) return [];
  return readFileSync(file, "utf8").split("\n").map((line) => {
    const m = line.match(/^\s*-\s*\[( |x|X)\]\s+(\S+)\s+(.*)$/);
    if (!m) return null;
    const [, done, where, text] = m;
    let t = null, sc = where.match(/^(s\d+\w*)(?:\+([\d.]+))?$/), tc = where.match(/^(\d+):(\d+(?:\.\d+)?)$/);
    if (sc) { const s = g.scenes.find(([id]) => id === sc[1]); if (s) t = s[1] + Number(sc[2] ?? 0); }
    else if (tc) t = Number(tc[1]) * 60 + Number(tc[2]);
    else if (/^[\d.]+$/.test(where)) t = Number(where);
    return { done: done !== " ", where, text: text.trim(), t };
  }).filter(Boolean);
}

// ── the numbers ────────────────────────────────────────────────────────────────────────────────
export function scopes(dir, g) {
  const sc = sceneFiles(dir, g), speech = g.speech;
  const words = g.caps.flatMap((c) => c.lines.flat());
  const moves = g.modes.slice(1).map(([, t]) => t);
  const tall = g.modes.reduce((sum, [m, t], i) => sum + (m === "tall" ? (g.modes[i + 1]?.[1] ?? g.total) - t : 0), 0);
  const hits = g.sfx.filter(([f]) => f !== "whoosh").map((x) => x[4]);
  // a landing: something new arrives on screen that we can time (a scene, a layout move, a sound's picture, a declared beat)
  const all = [...sc.map((s) => s.start), ...moves, ...hits, ...sc.flatMap((s) => s.beats)].filter((t) => t <= speech + 0.01).sort((a, b) => a - b);
  const landings = all.filter((t, i) => i === 0 || t - all[i - 1] > 0.15);
  let gap = [0, 0];
  [...landings, speech].reduce((prev, t) => { if (t - prev > gap[1] - gap[0]) gap = [prev, t]; return t; }, 0);
  const cardLines = g.caps.filter((c) => c.m !== "tall").flatMap((c) => c.lines.map((l) => ({ w: width(l.map((x) => x[0])), text: l.map((x) => x[0]).join(" ") })));
  const widest = cardLines.reduce((a, b) => (b.w > a.w ? b : a), { w: 0, text: "" });
  const longCap = g.caps.reduce((a, c) => (c.out - c.in > a.out - a.in ? c : a), { in: 0, out: 0, lines: [] });
  const quiet = sc.filter((s) => s.written && !hits.some((t) => t >= s.start - 0.05 && t < s.end));
  const look = [];
  for (const s of sc) if (s.len > 5.05 || s.len < 1.5) look.push(`${s.id} is ${s.len} s (a scene carries one idea in 2 to 5 s)`);
  for (const l of cardLines) if (l.w > 32) look.push(`caption line is ${l.w} letters wide (about 30 fit): ${l.text}`);
  if (quiet.length) look.push(`no sound lands in ${quiet.map((s) => s.id).join(", ")}`);
  if (g.missing.length) look.push(`not written yet: ${g.missing.join(", ")}`);
  return {
    slug: basename(dir), total: g.total, speech, rate: g.rate, sc,
    cuts: g.segs.length, shot: r2(speech / g.segs.length),
    words: words.length, wps: r2(words.length / speech),
    scenes: sc.length, sceneMean: r2(sc.reduce((n, s) => n + s.len, 0) / Math.max(1, sc.length)), sceneMax: sc.reduce((a, s) => (s.len > a.len ? s : a), { len: 0, id: "" }),
    fromLibrary: sc.filter((s) => s.from).length, inLibrary: sc.filter((s) => s.from || s.gave).length,
    moves: moves.length, tallShare: Math.round((tall / g.total) * 100),
    landings: landings.length, per10: r1((landings.length / speech) * 10), gap: [r1(gap[0]), r1(gap[1])], first: r2(landings.find((t) => t > 0.2) ?? 0),
    sounds: hits.length, soundsPer10: r1((hits.length / speech) * 10),
    widest: widest.w, longCap: r1(longCap.out - longCap.in),
    parts: g.parts.map(([name, a, b]) => [name, r1(b - a)]),
    look,
  };
}

const ROWS = [
  ["length", (s) => `${s.total} s`], ["speech speed", (s) => `×${s.rate}`], ["words a second", (s) => s.wps],
  ["cuts", (s) => s.cuts], ["seconds a shot", (s) => s.shot],
  ["scenes", (s) => s.scenes], ["taken from the library", (s) => `${s.fromLibrary} of ${s.scenes}`], ["in the library", (s) => `${s.inLibrary} of ${s.scenes}`], ["seconds a scene", (s) => s.sceneMean], ["longest scene", (s) => `${s.sceneMax.id} ${s.sceneMax.len} s`],
  ["layout moves", (s) => s.moves], ["close-up share", (s) => `${s.tallShare}%`],
  ["landings in 10 s", (s) => s.per10], ["longest stretch with none", (s) => `${r1(s.gap[1] - s.gap[0])} s (${clock(s.gap[0])})`], ["first landing", (s) => `${s.first} s`],
  ["sounds in 10 s", (s) => s.soundsPer10], ["widest caption line", (s) => `${s.widest} letters`], ["longest caption on screen", (s) => `${s.longCap} s`],
];
export function table(list) {
  const cols = [["", ...list.map((s) => s.slug)], ...ROWS.map(([name, f]) => [name, ...list.map((s) => String(f(s)))])];
  const w = cols[0].map((_, i) => Math.max(...cols.map((c) => c[i].length)));
  return cols.map((c) => c.map((x, i) => (i ? x.padStart(w[i]) : x.padEnd(w[i]))).join("   ")).join("\n");
}

// ── the page ───────────────────────────────────────────────────────────────────────────────────
const SPAN = 15; // seconds a row of the timeline shows
export function page(dir, g, { embed = false } = {}) {
  const s = scopes(dir, g), slug = s.slug, nts = notes(dir, g), d = drift(dir, g);
  const renders = existsSync(join(dir, "renders")) ? readdirSync(join(dir, "renders")).map((f) => Number(f.match(/-v(\d+)\.mp4$/)?.[1])).filter(Boolean) : [];
  const version = renders.length ? `v${Math.max(...renders)}` : "not rendered";
  const lockLine = !d ? "the cut is not locked" : d.added.length || d.rate
    ? `cut changed since the lock of ${d.locked}: ${[...d.added.map(([a, b]) => `${a}-${b}`), d.rate ? `speed ${d.rate[0]} to ${d.rate[1]}` : ""].filter(Boolean).join(", ")}`
    : `picture locked ${d.locked}`;
  const rows = [];
  for (let r0 = 0; r0 < g.total; r0 += SPAN) {
    const r1e = Math.min(g.total, r0 + SPAN), pct = (t) => `${(((t - r0) / SPAN) * 100).toFixed(3)}%`;
    // one block of a track, clipped to this row
    const block = (a, b, cls, label, title) => {
      if (b <= r0 + 0.001 || a >= r0 + SPAN - 0.001) return "";
      const x = Math.max(a, r0), y = Math.min(b, r0 + SPAN);
      return `<div class="b ${cls}${a < r0 - 0.001 ? " cl" : ""}${b > r0 + SPAN + 0.001 ? " cr" : ""}" style="left:${pct(x)};width:${(((y - x) / SPAN) * 100).toFixed(3)}%" title="${esc(title ?? label)}">${a >= r0 - 0.001 ? label : ""}</div>`;
    };
    const mark = (t, cls, label, title, lane = 0) => (t < r0 || t >= r0 + SPAN ? "" : `<div class="m ${cls} l${lane}" style="left:${pct(t)}" title="${esc(title ?? label)}"><span>${label}</span></div>`);
    const track = (name, inner, cls = "") => `<div class="tr ${cls}"><div class="tn">${name}</div><div class="tb">${inner}</div></div>`;
    const ticks = [];
    for (let t = Math.ceil(r0); t <= r1e + 0.001; t++) ticks.push(`<i class="${t % 5 ? "" : "big"}" style="left:${pct(t)}">${t % 5 ? "" : `<em>${clock(t)}</em>`}</i>`);
    const parts = g.parts.length ? track("Part", g.parts.map(([name, a, b]) => block(a, b, "part", esc(name))).join(""), "thin") : "";
    const open = nts.filter((n) => n.t != null);
    const ntrack = open.length ? track("Notes", open.map((n, i) => mark(n.t, n.done ? "note done" : "note", n.done ? "✓" : "!", `${n.where}: ${n.text}`)).join(""), "thin") : "";
    rows.push(`<div class="row"><div class="tr ruler"><div class="tn">${clock(r0)}</div><div class="tb">${ticks.join("")}</div></div>
${parts}${ntrack}
${track("Graphics", s.sc.map((x) => block(x.start, x.end, !x.written ? "g miss" : x.from ? "g lib" : x.gave ? "g gave" : "g", `<b>${x.id}</b> ${esc(x.from ?? x.gave ?? (x.written ? "drawn for this ad" : "not written"))}`, `${x.id} · ${x.len} s · ${x.from ? "taken from the library: " + x.from : x.gave ? "drawn for this ad, now in the library as " + x.gave : x.written ? "drawn for this ad" : "not written"}`) + x.beats.map((t) => mark(t, "beat", "", `beat at ${r2(t - x.start)} s of ${x.id}`)).join("")).join(""))}
${track("Captions", g.caps.map((c) => block(c.in, c.out, "c " + c.m, `<bdi>${esc(c.lines.map((l) => l.map((w) => w[0]).join(" ")).join(" · "))}</bdi>`)).join(""))}
${track("Layout", g.modes.map(([m, t], i) => block(t, g.modes[i + 1]?.[1] ?? g.total, "lay " + m, { tall: "close-up", split: "split", anim: "animation" }[m] ?? "card")).join(""), "thin")}
${track("Footage", g.segs.map((c) => block(c.start, c.start + c.dur, "v" + (c.major ? " major" : ""), `${c.in}`, `${c.id} · source ${c.in}-${c.out} s${c.major ? " · new sentence" : ""}`)).join("") + (g.hold ? block(g.speech, g.total, "v hold", "hold", "the last frame held") : ""))}
${track("Sound", g.sfx.map(([f, , , v, t], i) => mark(t, "sfx " + f, f === "click-soft" ? "click" : f, `${f} at ${clock(t)} (${r2(t)} s), volume ${v}`, i % 2)).join(""), "snd")}
</div>`);
  }
  const tile = (big, small) => `<div class="tile"><b>${big}</b><span>${small}</span></div>`;
  const theme = embed ? "" : `:root { --background:#15161a; --foreground:#ece7d8; --muted-foreground:#9a978c; --card:#1d1e24; --border:#34353d; --code-background:#22232a; --success:#3fae6f; --info:#5b8def; --warning:#e0a13a; --destructive:#e5402a; --radius:10px; --font-sans:system-ui,sans-serif; --font-mono:ui-monospace,monospace; }
  html { background: var(--background); } body { max-width: 1100px; margin: 0 auto; padding: 24px 20px 60px; }`;
  return `<!doctype html>
<html><head><meta charset="utf-8" /><title>${esc(slug)} timeline</title>
<style>
  ${theme}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: var(--font-sans); color: var(--foreground); font-size: 13px; line-height: 1.4; }
  h1 { font-size: 18px; font-weight: 700; } h2 { font-size: 15px; margin: 22px 0 8px; }
  .meta { color: var(--muted-foreground); margin: 2px 0 14px; }
  .tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(128px, 1fr)); gap: 8px; }
  .tile { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 9px 11px; }
  .tile b { display: block; font-size: 19px; font-weight: 700; line-height: 1.15; } .tile span { color: var(--muted-foreground); font-size: 11.5px; }
  ul.look { margin: 10px 0 0 18px; } ul.look li { padding: 1px 0; }
  .key { display: flex; flex-wrap: wrap; gap: 4px 14px; color: var(--muted-foreground); font-size: 12px; margin-bottom: 8px; }
  .key i { display: inline-block; width: 12px; height: 12px; border-radius: 3px; vertical-align: -2px; margin-right: 5px; border: 1.5px solid; }
  .scroll { overflow-x: auto; } .rows { min-width: 620px; }
  .row { margin-bottom: 16px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--card); padding: 6px 8px 8px 0; }
  .tr { display: grid; grid-template-columns: 64px 1fr; align-items: stretch; margin-top: 3px; }
  .tn { font-size: 11px; color: var(--muted-foreground); padding: 0 8px; display: flex; align-items: center; justify-content: flex-end; text-align: right; }
  .tb { position: relative; height: 30px; } .thin .tb { height: 20px; } .snd .tb { height: 34px; } .ruler .tb { height: 18px; }
  .ruler i { position: absolute; top: 10px; width: 1px; height: 6px; background: var(--border); } .ruler i.big { top: 0; height: 16px; background: var(--muted-foreground); }
  .ruler em { position: absolute; left: 4px; top: -2px; font-style: normal; font-size: 10.5px; color: var(--muted-foreground); font-family: var(--font-mono); }
  .b { position: absolute; top: 0; bottom: 0; border: 1.5px solid var(--border); border-radius: 5px; padding: 0 5px; font-size: 11px; line-height: 27px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; background: var(--code-background); }
  .thin .b { line-height: 17px; font-size: 10.5px; } .b.cl { border-left-style: dashed; border-top-left-radius: 0; border-bottom-left-radius: 0; } .b.cr { border-right-style: dashed; border-top-right-radius: 0; border-bottom-right-radius: 0; }
  .b.g { border-color: var(--info); } .b.g.lib { border-color: var(--success); } .b.g.gave { border-color: var(--success); border-style: dashed; } .b.g.miss { border-color: var(--destructive); border-style: dashed; }
  .b.c { direction: rtl; text-align: right; } .b.c.tall { border-color: var(--warning); }
  .b.lay.tall { border-color: var(--warning); } .b.lay.split, .b.lay.anim { border-color: var(--info); } .b.part { border-color: var(--foreground); font-weight: 600; }
  .b.v { font-family: var(--font-mono); font-size: 9.5px; color: var(--muted-foreground); padding: 0 2px; } .b.v.major { border-left: 3px solid var(--foreground); } .b.v.hold { border-style: dashed; }
  .m { position: absolute; top: 0; bottom: 0; width: 0; border-left: 2px solid var(--muted-foreground); } .m span { position: absolute; left: 3px; font-size: 9.5px; color: var(--muted-foreground); white-space: nowrap; }
  .m.l0 span { top: 0; } .m.l1 span { bottom: 0; }
  .m.beat { border-left: 1.5px dotted var(--success); top: 2px; bottom: 2px; pointer-events: none; }
  .m.sfx.impact { border-color: var(--destructive); } .m.sfx.ping { border-color: var(--success); } .m.sfx.whoosh { border-left-style: dashed; }
  .m.note { border-color: var(--destructive); } .m.note span { color: var(--destructive); font-weight: 700; font-size: 12px; top: 1px; } .m.note.done { border-color: var(--success); } .m.note.done span { color: var(--success); }
  .notes li { list-style: none; padding: 2px 0; } .notes code { font-family: var(--font-mono); font-size: 11.5px; color: var(--muted-foreground); }
</style></head>
<body>
<h1>${esc(slug)}</h1>
<p class="meta">${s.total} s · ${version} · ${esc(lockLine)}</p>
<div class="tiles">
${tile(s.per10, "landings every 10 s")}${tile(`${r1(s.gap[1] - s.gap[0])} s`, `longest stretch with none, at ${clock(s.gap[0])}`)}${tile(`${s.first} s`, "first landing")}${tile(s.shot + " s", `a shot (${s.cuts} cuts)`)}${tile(s.sceneMean + " s", `a scene (${s.scenes} scenes)`)}${tile(`${s.inLibrary} of ${s.scenes}`, `scenes in the library (${s.fromLibrary} taken from it)`)}${tile(s.wps, "words a second")}${tile(s.soundsPer10, "sounds every 10 s")}${tile(`${s.tallShare}%`, `in close-up (${s.moves} layout moves)`)}${s.parts.map(([n, len]) => tile(len + " s", esc(n))).join("")}
</div>
${s.look.length ? `<ul class="look">${s.look.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
<h2>Timeline</h2>
<div class="key"><span><i style="border-color:var(--success)"></i>scene from the library</span><span><i style="border-color:var(--success);border-style:dashed"></i>drawn here, now in the library</span><span><i style="border-color:var(--info)"></i>drawn for this ad only</span><span><i style="border-color:var(--warning)"></i>close-up</span><span>thick left edge on a cut = new sentence</span><span>dotted line = a beat the scene lands on</span></div>
<div class="scroll"><div class="rows">
${rows.join("\n")}
</div></div>
${nts.length ? `<h2>Notes</h2><ul class="notes">${nts.map((n) => `<li>${n.done ? "✓" : "○"} <code>${esc(n.where)}${n.t != null ? " · " + clock(n.t) : ""}</code> ${esc(n.text)}</li>`).join("")}</ul>` : ""}
</body></html>
`;
}

export function write(dir, g) {
  const out = join(dir, "timeline.html");
  writeFileSync(out, page(dir, g));
  return out;
}
