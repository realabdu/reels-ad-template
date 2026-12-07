---
name: make-ad
description: Turn a raw talking-head video into a finished vertical ad (chalkboard and paper-sticker look, word-by-word captions, a graphic on every spoken line) with this repo's engine. Use when the person gives footage and asks for an ad, a reel or "the video", or asks to change an ad that already lives in ads/.
---

# Make an ad from raw footage

Input: one talking-head video (any phone or camera file, landscape or portrait, Arabic unless told otherwise).
Output: `ads/<slug>/renders/<slug>-vN.mp4`, 1080x1920, 30 fps, with the look in `docs/LOOK.md`.

Read first, in this order: `docs/LOOK.md`, the picture `docs/look.jpg`, then the worked example `ads/ai-course/`
(`config.mjs`, `SHOTS.md`, two or three files in `compositions/`, `REVIEW.md`).

Load the `hyperframes` skill for the composition contract only (timed elements, `window.__timelines`, deterministic and seekable animation).
Where its work loop differs from this file, this file wins: run every CLI command through `node ad.mjs hf <slug> ...`, plan in `SHOTS.md`
(no SPEC or storyline files), start no preview server unless the person asks for one, and send no usage or feedback note without asking them first.

The engine (`engine/gen.mjs`) owns the footage layout, the cuts, the speed, the captions, the sound placement and the kit. Never edit
`index.html`, `compositions/captions.html`, `cues.txt` or `assets/` in an ad: they are rebuilt from `config.mjs`.
You own four things: which words stay, how the captions read, where the layout changes, and one graphic scene per spoken idea.

## 1. Ingest and draft (automatic, about a minute)

```bash
node ad.mjs new <slug> <video> [--lang ar]
```

It converts the footage (HDR to SDR, 30 fps, voice at -15 LUFS) to `assets/talk.mp4`, transcribes it to `words.json`, finds the pauses and
drafts `config.mjs`: a tight cut list, caption groups and one scene per sentence. The ad already renders as a captions-only cut.
Each step is skipped when its output exists, so a failed run resumes; delete `config.mjs` to draft again.
If `mlx_whisper` is missing: `uv tool install mlx-whisper` (Apple Silicon), or set `AD_WHISPER` to any openai-whisper compatible command.

## 2. Fix the cut and the words (`config.mjs`)

Every time in `config.mjs` is a source second of `assets/talk.mp4`. After each edit: `node ad.mjs build <slug>` and read what it prints.

1. **Cuts.** Each row carries its transcript as a comment. Delete rows that are flubs, repeated takes (keep the last good one) or off-script chatter.
   Deleting the row is enough: the build drops the caption words, scenes and sounds that pointed into it and lists them.
   The draft already trims pauses inside sentences and breaths after a sentence (marked "cut N s of sound after the last word"; raise that row's
   `out` if a frame or a transcript shows a word was clipped). The person wants tight speech and has approved `rate: 1.08`.
   The film ends when the last cut ends. If the closing line needs longer on screen, raise the last `out` into the silence after it and look at those frames first.
2. **Wording.** Whisper gets dialect and brand names wrong. Correct every caption by reading the whole script for sense; write brand names in Latin
   (`ChatGPT`, not its Arabic spelling: merge the pieces into one word that keeps the first piece's time). For a word you are unsure of,
   transcribe its slice again with the second model and with slowed audio, and keep what repeats:
   ```bash
   cd ads/<slug> && ffmpeg -y -ss 27 -to 32 -i assets/talk.mp4 -vn -ac 1 -ar 16000 work/x.wav        # add -af atempo=0.8 for the slowed pass
   mlx_whisper work/x.wav --model mlx-community/whisper-large-v3-turbo --language ar --output-format txt --output-dir work
   ```
   You cannot listen: list the words you kept on sense in `REVIEW.md`.
3. **Caption groups.** One clause per group, in the order spoken. A CARD line holds about 30 Arabic characters; Latin words are twice as wide.
   Mark the one to three key words of a group with `H` (the words the graphic lands on). A group stays until the next one comes in;
   `end: <source second>` makes it leave earlier.
4. **Face and card.** Grab a frame from the start, the middle, the end and each planned TALL stretch
   (`ffmpeg -y -ss 5 -i assets/talk.mp4 -frames:v 1 work/f5.jpg`) and read them. Set `face: [x, y]` to where the nose sits on average:
   x centres the card crop and the punch-in, y sets how high the crop sits in both layouts. Then build, snapshot a few CARD moments, and if the
   head does not fit the card lower `cardZoom` (1 for landscape, 0.8 by default for portrait, 0.6 for a close selfie): it shows more footage in a narrower card.
5. **Layout.** `modes` switches between CARD and TALL by source second. Use TALL for lines aimed straight at the viewer (the turn after the hook,
   bad news, the guarantee, "that is why"): roughly every third or fourth sentence, at least 2.5 s long, changing only on a major cut.
   Captions inside a TALL stretch are `m: "tall"` groups with two lines (line 1 short, line 2 the rest), see the example.
   With landscape footage give each TALL entry the face x of that stretch (the speaker drifts: check a frame from it) and add a `pans` entry for a
   drift inside one stretch; portrait footage has no room to pan, so leave them out.
   `layout: "full"` is the person's preference; `"safe"` keeps everything above Meta's bottom 35% and leaves the bottom third empty.
6. **Colour.** If the footage looks hazy, dark or tinted, add `grade: { exposure, contrast, blacks, highlights, shadows, temperature, tint, vibrance }`
   (each about -0.3 to 0.3, see the example) and judge it on a snapshot: skin natural, whites white. Leave it out when the footage already looks right.
7. **Scenes.** `scenes` lists `[id, source second]`. One idea per scene, 2 to 5 s each: split a long sentence at the word where the idea changes
   (use that word's caption time), ids `s01, s02, ...` in order. A scene inside a TALL stretch is a TALL scene.
8. Look at it before writing any scene: `node ad.mjs hf <slug> snapshot --frames 12`, read the contact sheet it prints.

Freeze the cut here. If the speech must be re-cut or re-timed after scenes exist, first copy the current `cuts` and `rate` into
`authored: { rate, cuts }`, then change `cuts` / `rate`: the engine drives each scene through the old timing so graphics, captions and sounds stay on their words.

## 3. Plan the shots (`SHOTS.md`)

One row per scene: what is said, the graphic, and which word each element lands on (`ads/ai-course/SHOTS.md` is the model).

- Show the line literally with a concrete, detailed object (an iceberg for "1% of its power", a stopwatch for "two hours"), not abstract shapes.
- One hero per scene. A spoken number is a hero number that counts and lands on its word.
- Labels name objects; they never add a claim the speaker did not make. Do not invent a call to action the speaker does not say.
- Reuse the drawings in `docs/STICKERS.md`; keep one drawing for one recurring idea (the AI chip returns in four scenes of the example).
- The last scene has no exit: it holds to the final frame.

## 4. Write the scenes (`compositions/sNN.html`)

`cues.txt` lists every scene with its length, where it plays in the film, and the second each word is spoken inside it.
Start each file from `docs/scene-template.html`. Reusing an example scene means copying its drawings and CSS and writing a new timeline
against your own cues (the example's times belong to its own speech).

Write the first scene yourself, check it and look at it. Then write the rest in parallel with subagents, one scene each, giving every one:
the scene's row from `SHOTS.md`, its block from `cues.txt`, `docs/LOOK.md`, `docs/STICKERS.md`, your finished scene as the exemplar,
and the rules below. Review every returned scene yourself in a frame.

Rules that have each broken a render before:

- Structure: `<template>`, kit link, the two `@font-face` lines, `#root` (never styled by class) holding one `.k-scene`, then an IIFE that builds
  ONE paused timeline and ends with `window.__timelines["sNN"] = K.retime("sNN", tl);`. No `Math.random`, no clock, no network.
- Prefix every id and class with the scene id. Position with `left/top/width/height` in frame pixels.
- Animate with `K.*` helpers or `tl.fromTo` (never bare `tl.from`), `transform` and `opacity` only. Text never moves while it is read.
- No negative `z-index` (lint error). A TALL scene's `#root` gets `z-index: 3`.
- Decorative shapes that overlap on purpose (stacked banknotes, tiny numerals) take `data-layout-ignore`.
- Clear the board in the last 0.22 s (`K.out`), except in the final scene.
- CARD: stay inside x 60-1020, y 986-1500; labels above y 1427. TALL: read a TALL frame of this footage first, never draw on the face, nothing readable below y 1250.

After each scene: `node ad.mjs build <slug>`, `node ad.mjs hf <slug> check --safe-zone reels`, then look at its hero moment:
`node ad.mjs hf <slug> snapshot --no-end --at <film seconds>`, where film seconds = the scene's film start in `cues.txt` + the second inside the scene
(in an ad with an `authored` block, scale that second by the scene's film length / authored length).

## 5. Sound (`sfx` in `config.mjs`)

`[file, scene, second inside the scene, volume]`, only where something visibly lands: `pop` (0.26-0.32) for a sticker or a stamp, `click-soft` (0.4-0.5)
for a tap, a tick or a flip, `impact` (0.26-0.3) for a hero number or the one heaviest hit of the film, `ping` (0.45) for a win.
One or two per scene; a run of like things (six tiles flipping) may click once each. The whoosh on each layout move is automatic.
No music bed unless the person asks (the catalog needs the HeyGen CLI and `npx hyperframes auth login`).

## 6. Check, render, review, repeat

```bash
node ad.mjs hf <slug> check --safe-zone reels      # must report 0 errors
node ad.mjs hf <slug> snapshot --review            # every scene at its start and middle, strips around every cut, phone width
node ad.mjs render <slug> draft                    # renders/<slug>-vN.mp4 and its loudness
```

- Read the review sheets, and the hero moment of every scene with `snapshot --at` (the review set samples starts and middles, which often come before the hero lands).
  Per scene: stickers fully in frame, labels readable at phone width, nothing on the face, board clear at the end.
- At each TALL to CARD change, look at the frames just after the cut: if the first caption word sits on the still-moving card, give that word a time 0.2 s after the cut.
- Make a 1.5 fps sheet of the render (`ffmpeg -i renders/x.mp4 -vf "fps=1.5,scale=270:-1,tile=8x4" work/sheet_%02d.jpg`) and read the whole film in order.
- Transcribe the render (the commands in step 2 on the rendered file) and compare it with the script: no word lost at a cut.
- Loudness within 1 LU of -15 is fine; if it is hotter, lower the `sfx` volumes.
- Ask a subagent that has seen none of your work for a frame-by-frame review against `docs/LOOK.md` (and the person's reference video if they gave one). Fix what it finds.
- Warnings that are expected: `outside_safe_zone` at the bottom for board rows in the `"full"` layout and at the top for stickers above the TALL plate,
  `line_unread` on short closing lines, `text_below_floor` for texture numerals, `composition_file_too_large` for a scene with many drawings,
  `contrast_aa_failure` for white on a brand colour. `content_overlap` and `text_occluded` are real unless the shapes are decoration (`data-layout-ignore`).
- Write `REVIEW.md` in the ad: the creative calls, what you measured, what you looked at, what nobody checked (the audio, by ear), the weakest shots.
- Show the person each rendered version and wait for their notes before starting the next round. Final delivery: `node ad.mjs render <slug> looks`.

A render needs about 1 GB free. If it fails with `ENOSPC`, delete `ads/<slug>/.hyperframes/artifacts/snapshots` and `ads/<slug>/work/sdr.mov`.
