// Engine self-check: node test.mjs
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gen } from "./engine/gen.mjs";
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
rmSync(tmp, { recursive: true });
console.log("ok");
