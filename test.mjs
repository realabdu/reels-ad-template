// Engine self-check: node test.mjs
import assert from "node:assert/strict";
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
  { word: " four", start: 3.0, end: 5.6 },
];
const d = draft([[0, 1.0], [2.0, 2.3], [3.0, 3.6], [3.7, 5.0], [5.7, 6.0]], words, 6);
assert.deepEqual(d.cuts, [[0.94, 2.04, true], [2.26, 3.09, false], [4.94, 5.79, true]]); // the click at 3.6-3.7 is gone
assert.deepEqual(d.caps.map((g) => g.l[0].map(([w]) => w).join(" ")), ["one two", "three", "four"]);
assert.equal(d.caps[0].l[0][0][1], 1); // "one" shows when the speech starts, not where whisper put it
assert.deepEqual(d.scenes, [["s01", 0.94], ["s02", 4.94]]);
console.log("ok");
