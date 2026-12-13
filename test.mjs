// Engine self-check: node test.mjs
import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gen } from "./engine/gen.mjs";
import { scenes, take } from "./engine/lib.mjs";
import { drift, lock, notes, page, scopes } from "./engine/timeline.mjs";
import { draft } from "./ad.mjs";

// 1. the worked example still builds to the film that was signed off
const ad = await gen(new URL("./ads/ai-course", import.meta.url).pathname);
assert.equal(ad.total, 57.333);
assert.equal(ad.segs.length, 21);
assert.equal(ad.scenes.length, 18);
assert.deepEqual(ad.retime.s01.at(-1), [2.233, 2.473, 2.09, 2.29]); // a scene's exit always plays in its last 0.2 s

// 2. the draft: two sentences, a breath inside the first, a click with no words between them
const words = [
  { word: " one", start: 0.2, end: 1.4 }, // whisper stretches a word's start back over the pause before it
  { word: " two", start: 1.4, end: 1.9 },
  { word: " three.", start: 2.0, end: 2.9 },
  { word: " four", start: 3.0, end: 5.2 },
  { word: " four", start: 5.2, end: 5.2, probability: 0.8 }, // whisper's stutter
];
const d = draft([[0, 1.0], [2.0, 2.3], [3.0, 3.6], [3.7, 5.0], [5.9, 6.0]], words, 6);
// the click at 3.6-3.7 is gone, and so is the 0.7 s of breath after "four"
assert.deepEqual(d.cuts, [[0.94, 2.04, true], [2.26, 3.09, false], [4.94, 5.47, true]]);
assert.deepEqual(d.caps.map((g) => g.l[0].map(([w]) => w).join(" ")), ["one two", "three", "four"]);
assert.equal(d.caps[0].l[0][0][1], 1); // "one" shows when the speech starts, not where whisper put it
assert.deepEqual(d.scenes, [["s01", 0.94], ["s02", 4.94]]);

// 3. deleting a cut row is enough to remove a flub: the caption words, scene and sound under it go too
const tmp = mkdtempSync(join(tmpdir(), "ad-"));
writeFileSync(join(tmp, "config.mjs"), `export default {
  cuts: [[1, 3, 1], [8, 10, 1]], // the row [4, 6, 1] was a flub and is deleted
  scenes: [["s01", 1], ["s02", 4], ["s03", 8]],
  caps: [{ m: "card", l: [[["keep", 1.2]]] }, { m: "card", l: [[["flub", 4.5]]] }, { m: "card", l: [[["early", 7.8], ["keep", 8.5]]] }],
  sfx: [["pop", "s02", 0.1, 0.3]],
};`);
const t = await gen(tmp);
assert.equal(t.total, 4);
assert.deepEqual(t.scenes, [["s01", 0, 2], ["s03", 2, 4]]);
const caps = readFileSync(join(tmp, "compositions/captions.html"), "utf8");
assert.ok(!caps.includes("flub") && caps.includes("early"));
assert.ok(!readFileSync(join(tmp, "index.html"), "utf8").includes("pop.mp3"));

// 3b. the four footage modes: a headline is placed by the mode of its stretch, a SPLIT scene is lifted to the top half, an ANIM scene is not
const tmp2 = mkdtempSync(join(tmpdir(), "ad-"));
writeFileSync(join(tmp2, "config.mjs"), `export default {
  cuts: [[0, 8, 1]],
  modes: [["card", 0], ["split", 2, 900], ["anim", 4], ["tall", 6]],
  scenes: [["s01", 0], ["s02", 2], ["s03", 4], ["s04", 6]],
  caps: [{ m: "card", l: [[["a", 0.5]]] }, { m: "card", l: [[["b", 2.5]]] }, { m: "card", l: [[["c", 4.5]]] }, { m: "tall", l: [[["d", 6.5]], [["e", 7]]] }],
};`);
mkdirSync(join(tmp2, "compositions"));
for (const id of ["s01", "s02", "s03", "s04"]) writeFileSync(join(tmp2, "compositions", id + ".html"), "<template></template>");
const m = await gen(tmp2), html2 = readFileSync(join(tmp2, "index.html"), "utf8");
assert.deepEqual(m.caps.map((c) => c.pos), ["card", "split", "anim", "tall"]);
assert.ok(/id="s02" class="clip lift-split"/.test(html2) && /id="s03" class="clip"/.test(html2) && /id="s01" class="clip lift"/.test(html2));
const tmp3 = mkdtempSync(join(tmpdir(), "ad-"));
writeFileSync(join(tmp3, "config.mjs"), `export default { cuts: [[0, 2, 1]], modes: [["wide", 0]] };`);
await assert.rejects(() => gen(tmp3), /mode must be one of/);

// 4. the scene library: every scene has its header, uses the sNN token and nothing else, and has the block an ad edits
const lib = scenes();
assert.ok(lib.length >= 1);
for (const s of lib) {
  assert.ok(s.use && s.from && ["numbers", "story", "offer", "tall"].includes(s.group), `${s.name}: header needs use, from and a known group`);
  assert.ok(s.hero > 0 && s.hero <= s.len, `${s.name}: hero must be a second inside the scene`);
  assert.ok(s.html.includes("// ── yours to change") && /const LEN = [\d.]+;/.test(s.html), `${s.name}: the block an ad edits is missing`);
  assert.equal(Number(s.html.match(/const LEN = ([\d.]+);/)[1]), s.len, `${s.name}: header len and the default LEN differ`);
  assert.ok(s.html.includes('data-composition-id="sNN"') && s.html.includes('window.__timelines["sNN"] = K.retime("sNN", tl)'), `${s.name}: composition id and timeline key must be sNN`);
  const ids = [...s.html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]).filter((id) => id !== "root" && !id.startsWith("sNN-"));
  assert.deepEqual(ids, [], `${s.name}: ids that do not start with sNN-`);
  assert.ok(!/\btl\.from\(|Math\.random|Date\.now/.test(s.html), `${s.name}: tl.from, Math.random and the clock are not allowed in a scene`);
}
// taking a scene into an ad: the token becomes the scene id and the scene's cue line is pasted above the block
const t5 = take(tmp, "s03", "hero-number");
const taken = readFileSync(t5.out, "utf8");
assert.ok(!taken.includes("sNN") && taken.includes('window.__timelines["s03"]') && taken.includes("// cues: early") && t5.cue.len === 2);
assert.throws(() => take(tmp, "s03", "hero-number"), /exists/); // never over a scene that is already written

// 5. the editor's view of that small ad: its numbers, a note pinned to a scene, and the picture lock
const sc5 = scopes(tmp, t);
assert.equal(sc5.cuts, 2);
assert.equal(sc5.fromLibrary, 1); // s03, taken from the library just above
assert.ok(sc5.look.some((x) => x.includes("not written yet: s01")));
writeFileSync(join(tmp, "NOTES.md"), "# notes\n- [ ] s03+0.5 the number is late\n- [x] 0:01 fixed already (v2)\n");
assert.deepEqual(notes(tmp, t).map((n) => [n.done, n.t]), [[false, 2.5], [true, 1]]);
assert.equal(drift(tmp, t), null); // never locked
lock(tmp, t);
assert.deepEqual(drift(tmp, t).added, []);
writeFileSync(join(tmp, "config.mjs"), readFileSync(join(tmp, "config.mjs"), "utf8").replace("[8, 10, 1]", "[8, 11, 1]"));
const moved = join(tmp, "moved.mjs"); // a module is read once: read the changed config under another name
writeFileSync(moved, readFileSync(join(tmp, "config.mjs"), "utf8"));
const cutNow = (await import(moved)).default.cuts;
assert.deepEqual(drift(tmp, { ...t, cuts: cutNow }).added, [[10.25, 11]]); // the second the cut now uses beyond what was locked (and finished)
assert.ok(page(tmp, t).includes("the number is late"));
rmSync(tmp, { recursive: true });
console.log("ok");
