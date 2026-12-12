---
name: make-ad
description: Turn a raw talking-head video into a finished vertical ad (chalkboard and paper-sticker look, word-by-word captions, a graphic on every spoken line) with this repo's engine. Use when the person gives footage and asks for an ad, a reel or "the video", or asks to change an ad that already lives in ads/. Also covers finishing the footage itself: a colour grade in DaVinci Resolve, acne and skin clean-up, a replaced background, a line borrowed from another take.
---

# Make an ad from raw footage

Input: one talking-head video (any phone or camera file, landscape or portrait, Arabic unless told otherwise). One clip often holds several takes
of the same script, and one shoot often holds several ads: each ad is its own `ads/<slug>/`, made from the clip that has its best takes.
Output: `ads/<slug>/renders/<slug>-vN.mp4`, 1080x1920, 30 fps, with the look in `docs/LOOK.md`.

Read first, in this order: `docs/LOOK.md`, the picture `docs/look.jpg`, `docs/LIBRARY.md` with the picture `library/catalogue.jpg`
(the finished scenes a new ad is built from), then the worked example `ads/ai-course/` (`config.mjs`, `SHOTS.md`, two or three files in
`compositions/`, `REVIEW.md`).

Load the `hyperframes` skill for the composition contract only (timed elements, `window.__timelines`, deterministic and seekable animation).
Where its work loop differs from this file, this file wins: run every CLI command through `node ad.mjs hf <slug> ...`, plan in `SHOTS.md`
(no SPEC or storyline files), start no preview server unless the person asks for one, and send no usage or feedback note without asking them first.

The engine (`engine/gen.mjs`) owns the footage layout, the cuts, the speed, the captions, the sound placement and the kit. Never edit
`index.html`, `compositions/captions.html`, `cues.txt` or `assets/` in an ad: they are rebuilt from `config.mjs`.
You own four things: which words stay, how the captions read, where the layout changes, and one graphic scene per spoken idea.

## The stages

The work runs in the order an editor's does. A stage is finished when its gate is passed, not when its files exist.

| Stage | Steps | The gate that ends it |
| --- | --- | --- |
| Assembly | 1 | the words-only cut builds and plays |
| Rough cut, fine cut | 2 | **picture lock**: you have read the whole script for sense, looked at the words-only cut and its numbers, and the cut, the wording and the parts are right. `node ad.mjs lock <slug>` |
| Finishing: footage (2b), graphics (3, 4), sound (5), side by side | 2b to 5 | every scene is written and `node ad.mjs timeline <slug>` lists nothing to look at |
| Quality check | 6 | the check reports 0 errors, the review sheets are read, `REVIEW.md` is written |
| Review | 6 | every note of the person is in `NOTES.md` and closed by a version |
| Delivery | 6 | `node ad.mjs render <slug> looks` |

`node ad.mjs timeline <slug>` is the editor's view at any stage: the tracks of the film (parts, graphics, captions, layout, footage, sound) on one
timeline, the pacing numbers, the open notes and the state of the lock, in `ads/<slug>/timeline.html`. With no slug it prints the numbers of every
ad side by side: the finished ads are the reference a new one is read against.

## 1. Ingest and draft (automatic, about a minute)

```bash
node ad.mjs new <slug> <video> [--lang ar]
```

It converts the footage (HDR to SDR, 30 fps, voice at -15 LUFS) to `assets/talk.mp4`, transcribes it to `words.json`, finds the pauses and
drafts `config.mjs`: a tight cut list, caption groups and one scene per sentence. The ad already renders as a captions-only cut.
Each step is skipped when its output exists, so a failed run resumes; delete `config.mjs` to draft again.
Transcription runs `mlx_whisper` on a Mac (`uv tool install mlx-whisper`) and `engine/whisper.py` everywhere else (run by `uv`, same flags, on the CPU:
a few minutes); `AD_WHISPER` sets any other openai-whisper compatible command.

## 2. Fix the cut and the words (`config.mjs`)

Every time in `config.mjs` is a source second of `assets/talk.mp4`. After each edit: `node ad.mjs build <slug>` and read what it prints.

1. **Cuts.** Each row carries its transcript as a comment. Delete rows that are flubs, repeated takes (keep the last good one) or off-script chatter.
   Deleting the row is enough: the build drops the caption words, scenes and sounds that pointed into it and lists them.
   With several takes, read the whole transcript first and build the script from the best take of each sentence (usually the last complete one;
   a sentence may come from an earlier take when the later one stumbles). A line he gets wrong in every take of this clip but right in another clip
   of the same shoot can be borrowed, picture and sound: `docs/FOOTAGE.md`, section 2b.
   The draft already trims pauses inside sentences and breaths after a sentence (marked "cut N s of sound after the last word"; raise that row's
   `out` if a frame or a transcript shows a word was clipped). The person wants tight speech and has approved `rate: 1.08`.
   The film ends when the last cut ends. If the closing card needs longer on screen, set `endHold: 1` (seconds): the last frame stays up after the speech
   and the final scene gets that much longer (give it a small beat there, then stillness). Raising the last `out` into the silence works only if the
   speaker stays put in those frames: look at them first.
   The film's first frame is what the feed shows before it plays: the first caption's opening words and the first scene are on it by construction,
   so start the first cut on a frame where the face is sharp and the eyes are open, a frame or two before the first sound.
2. **Wording.** Whisper gets dialect and brand names wrong. Correct every caption by reading the whole script for sense; write brand names in Latin
   (`ChatGPT`, not its Arabic spelling: merge the pieces into one word that keeps the first piece's time). For a word you are unsure of,
   transcribe its slice again with the second model and with slowed audio, and keep what repeats:
   ```bash
   cd ads/<slug> && ffmpeg -y -ss 27 -to 32 -i assets/talk.mp4 -vn -ac 1 -ar 16000 work/x.wav        # add -af atempo=0.8 for the slowed pass
   mlx_whisper work/x.wav --model mlx-community/whisper-large-v3-turbo --language ar --output-format txt --output-dir work
   # not on a Mac: uv run -q ../../engine/whisper.py work/x.wav --model large-v3-turbo --language ar --output-format txt --output-dir work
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
   Two more modes: `["split", t, faceX]` puts the graphics on the top half and the speaker, with no frame, on the bottom half (its scenes are
   ordinary CARD scenes, shown higher), and `["anim", t]` gives the whole frame to the graphics with no speaker (its scenes are authored on the
   frame, x 60-1020, y 270-1040). Their captions stay `m: "card"`; the engine centres the headline.
   With `cutout: true` the speaker's head stands above the SPLIT panel (run `node ad.mjs footage <slug> cutout` once the cut and modes are settled). See `docs/LOOK.md`.
   Captions inside a TALL stretch are `m: "tall"` groups with two lines (line 1 short, line 2 the rest), see the example.
   With landscape footage give each TALL entry the face x of that stretch (the speaker drifts: check a frame from it) and add a `pans` entry for a
   drift inside one stretch; portrait footage has no room to pan, so leave them out.
   `layout: "full"` is the person's preference; `"safe"` keeps everything above Meta's bottom 35% and leaves the bottom third empty.
   A close selfie (the head fills the footage) also needs `tallZoom` and `tallTop`, and its TALL scenes get only the band above the plate: see `docs/FOOTAGE.md`.
6. **Colour.** If the footage looks hazy, dark or tinted, add `grade: { exposure, contrast, blacks, highlights, shadows, temperature, tint, vibrance }`
   (each about -0.3 to 0.3, see the example) and judge it on a snapshot: skin natural, whites white. Leave it out when the footage already looks right.
   When the person asks for a real grade, clean skin or another background, do step 2b below instead: it replaces `assets/talk.mp4` and needs no `grade`.
7. **Scenes.** `scenes` lists `[id, source second]`. One idea per scene, 2 to 5 s each: split a long sentence at the word where the idea changes
   (use that word's caption time), ids `s01, s02, ...` in order. A scene inside a TALL stretch is a TALL scene.
8. **Parts.** `parts` lists `[name, source second]`: the sections of the script, in the order they play, e.g. `hook`, `proof`, `problem`, `solution`,
   `offer`, `ask` (`ads/fahad/config.mjs`). Only the timeline reads them: it shows how long the hook runs and when the offer starts.
9. Look at it before writing any scene: `node ad.mjs hf <slug> snapshot --frames 12`, read the contact sheet it prints, and
   `node ad.mjs timeline <slug>` for the numbers next to the finished ads' (a hook that runs long, a shot that sits too long).

**Picture lock.** The cut, the wording and the order are cheapest to change now, before any graphic or footage pass is made for them. Settle them
yourself: the person trusts this call and does not want to be stopped for a words-only cut. Read the script once more from top to bottom as a viewer
(no repeated take, no sentence that starts mid-thought, the strongest take of each line), then `node ad.mjs lock <slug>` and carry on.
From then on every build says which source seconds the cut uses that the locked cut did not; those seconds are not covered by a finished
footage. If the speech must still be re-cut or re-timed after scenes exist, first copy the current `cuts` and `rate` into
`authored: { rate, cuts }`, then change `cuts` / `rate` (the engine drives each scene through the old timing so graphics, captions and sounds
stay on their words), run the footage pass again if it was done, and lock again.

## 2b. Finish the footage (when the person asks for a grade, clean skin or another room)

`docs/FOOTAGE.md` is the procedure; read it before starting. In short, once the cut is fixed:

```bash
node ad.mjs footage <slug> prep                  # the raw clip -> work/hlg.mov, a file DaVinci Resolve can read
# grade it in Resolve through the Resolve MCP (one CDL, the approved values are in the doc), render to ~/Videos/reels-ads/<slug>-graded.mov
# pick a room from backdrops/ or generate new ones with backdrops/BRIEF.md, and set footage: { backdrop: "<room>" } in config.mjs
node ad.mjs footage <slug> still <second>        # one frame, before | after: show the person the grade, the skin and the room before the long run
node ad.mjs footage <slug>                       # 35 to 45 minutes: assets/talk.mp4 graded, skin cleaned, in the new room
```

Then set `size` and `face` for the new footage and read frames of the result (the doc lists what has gone wrong before).
The run replaces `talk.mp4` frame for frame, so it does not block anything: write `SHOTS.md` and the scenes while it runs, and run it again
whenever the grade, the room or the cut changes. Changing only the room is one word in `config.mjs` and the same run.

## 3. Plan the shots (`SHOTS.md`)

One row per scene: what is said, the graphic, and which word each element lands on (`ads/ai-course/SHOTS.md` is the model).

- Plan from the library first. `node ad.mjs lib` lists the finished scenes with the kind of line each one fits; `library/catalogue.jpg` shows
  them and `library/reel.mp4` plays them. For every line, take the library scene that says it and write `library: <name>` in its row, with the
  words and the beats it needs. Draw a new scene only for a line no library scene says.

- Show the line literally with a concrete, detailed object (an iceberg for "1% of its power", a stopwatch for "two hours"), not abstract shapes.
- One hero per scene. A spoken number is a hero number that counts and lands on its word.
- Labels name objects; they never add a claim the speaker did not make. Do not invent a call to action the speaker does not say.
- Reuse the drawings in `docs/STICKERS.md`; keep one drawing for one recurring idea (the AI chip returns in four scenes of the example).
- The hook scene is understood in half a second with the sound off: its hero is on the board from the first frame (already placed, then it moves),
  because that frame is the cover the feed shows.
- The last scene has no exit: it holds to the final frame. It is the offer card: what he offers in his own words, the button he names, and one more
  press of that button in the `endHold` (1.6 s has worked), then stillness.

## 4. Write the scenes (`compositions/sNN.html`)

`cues.txt` lists every scene with its length, where it plays in the film, and the second each word is spoken inside it.
A row marked `library: <name>`: `node ad.mjs scene <slug> <id> <name>` writes the file with that scene's cue line pasted in; set `TEXT`, `AT`
and `LEN` in the block at the top of its script (`docs/LIBRARY.md`), build and look at its hero moment. Nothing else in the file needs writing.
A new scene: start the file from `docs/scene-template.html`. When it turns out well and would serve another ad, add it to the library
(`docs/LIBRARY.md`, "Adding a scene"), so the next ad starts with one more. Reusing an example scene means copying its drawings and CSS and writing a new timeline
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
- CARD: stay inside x 60-1020, y 986-1500; labels above y 1427, and from y 1080 down left of x 940 (the platform's like / comment / share buttons cover
  the right edge; wordless art may sit under them). TALL: read a TALL frame of this footage first, never draw on the face, nothing readable below y 1250.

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
- Write `REVIEW.md` in the ad: the creative calls, what you measured, what you looked at, what nobody checked (the audio, by ear), the weakest shots,
  and the questions that are the person's to answer (other companies' logos on screen in a paid placement, which frame to set as the cover).
- Show the person each rendered version and wait for their notes before starting the next round. Write every note into `ads/<slug>/NOTES.md`
  before acting on it, one line each, pinned to a scene or a time: `- [ ] s05+1.2 the tick covers his chin` or `- [ ] 0:12 caption is late`.
  Tick it and name the version that fixed it: `- [x] s05+1.2 the tick covers his chin (v4)`. The timeline shows the open ones as markers.
  A note that has now come up in two ads is a rule: add it to `docs/LOOK.md` or to this file, so the next ad passes it before the person sees it. Every version stays in `renders/`, so two can be
  compared side by side. Final delivery: `node ad.mjs render <slug> looks`.
- While a footage run is using the machine, render with `node ad.mjs hf <slug> render --quality looks --workers 2 --output renders/<slug>-vN.mp4`.

A render needs about 1 GB free. If it fails with `ENOSPC`, delete `ads/<slug>/.hyperframes/artifacts/snapshots` and `ads/<slug>/work/sdr.mov`.
