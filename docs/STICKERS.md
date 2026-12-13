# Drawings you can reuse

Whole scenes that are ready to use (drawings with their choreography) are in `library/scenes/`: see `docs/LIBRARY.md` and start there.
This page is for single drawings to put into a new scene.

The example ad is the sticker library. Each drawing below is plain inline SVG/HTML inside the named file in
`ads/ai-course/compositions/`. Copy the markup and its CSS into your scene, rename the ids to your scene's prefix,
restyle the paper colour and label. Redraw only what is not here. Copy drawings, not timelines: write every timeline
against your own ad's `cues.txt` (the example's seconds belong to its own speech).

| Drawing | File | Notes |
| --- | --- | --- |
| ChatGPT, Claude, Gemini logo stickers (real marks) | s01 | also `kit/logos/*.svg` (OpenAI, Claude, Anthropic, Gemini, Perplexity) |
| Briefcase, bar board that reshuffles, red swap arrows | s01 | "the market changed" |
| Six job tiles (writer, accountant + coins + receipt, translator, programmer, designer + brush, tech support + chat bubble) that flip to a grey face with a red AI badge | s02 | flip = scaleX through 0; the file is large on purpose |
| Padlock, two avatars (me / you), robot head, big red "؟" | s03 | TALL, around the plate and beside the head |
| Person tokens, arm holding a plug cable, AI chip (traces + pins), ticked task list | s04 | an equation read right to left: people + AI = tasks |
| Growing bars, thick red arrow shooting up-right, hero number counting ×1 -> ×100, chalk burst | s05 | hero-number pattern: `K.count`-style tween, colour flip + shake on the landing |
| Office buildings (wing, glass block, entrance, roof), five candidate tokens, magnifying glass, red stamp | s06 | the stamp uses `K.stamp` |
| Viewer avatar, chat bubble with typing dots, logo chips, result card with a flat line chart and a red 0 | s07 | |
| Pointing hand (sleeve, cuff, index finger), die-cut warning triangle, chalk alert ticks | s08 | TALL, beside the head |
| Iceberg: sky, tip, waterline, underwater body, waves, fish, red flag, 1% / 99% | s09 | fills the whole board |
| Calendar-year sticker (binder rings, red header, ticked cells), chalk ruler | s10, s11 | s10 is TALL (band above the plate) |
| Stopwatch (crown, case, sub-dial, red sector, digital reading), red press arrows, chalk burst | s11 | objects squeezed into one |
| Course card (video thumbnail, play button, progress bar, lesson thumbnails, duration badge), staircase with a hopping red marker, trophy | s12 | |
| Two plan cards with feature chips and radio buttons, hand cursor that taps | s13 | cursor fingertip is at (54, 6) of its svg |
| Gold guarantee seal (scalloped rosette, ribbons, tick), banknotes flying back | s14 (small, TALL), s14b (441 px hero, CARD) | gold is reserved for guarantee/offer |
| Megaphone + offer chip, sign-up clipboard + pencil, gold ticket, clock whose hand sweeps, 1:1 video call | s15 | densest board: six stickers |
| 10 x 5 seat grid filling up, hero number counting to 50 | s16 | |
| Red call-to-action button pressed by a hand cursor, profile + link row, thick red arrow | s17 | last scene: no exit, holds to the final frame |

Kit classes (`kit/kit.css`): `.stk` (+ `.c-mint .c-peach .c-lav .c-sky .c-butter .c-teal .c-paper .c-red .c-gold .c-ink`, `.lbl`),
`svg.art` with `.ln` (ink line), `.fl` (filled shape with ink outline), `.sh` (drop shape), `.xb` (red X badge), `.tb` (green tick badge),
`.chalk` (text on the board), `.chalk-line` (stroke on the board), `.chip` (pill tag), `.hl-red`, `.num` (Rubik numerals).

Kit motion (`kit/kit.js`, global `K`, every call adds seekable tweens to the timeline you pass):
`K.pop(tl, target, t, {rot, from, dur, ease})`, `K.slide(tl, target, t, {x, y, rot})`, `K.out(tl, target, t, {x, y, scale, rot})`,
`K.stamp(tl, target, t, {rot, fromScale, shake, amp})`, `K.shake(tl, target, t, amp)`, `K.draw(tl, strokes, t, dur, ease)`,
`K.count(tl, el, from, to, t, dur, fmt)`, `K.boil(tl, target, t0, t1)`, and `K.retime(id, tl)` (always the last line of a scene).
