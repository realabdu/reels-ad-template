---
name: make-lesson
description: Turn one sitting of a course recording (the phone camera, the screen recording, the mouse log) into a finished 16:9 lesson in the look of the ads, with this repo's course engine. Use when the person gives course recordings and asks for a lesson, a course video, a batch of lessons, or a change to a lesson that already lives in lessons/.
---

# Make a course lesson

Input: the phone take (the good microphone), and when the lesson shows the computer, the OBS screen recording with its `.cursor.jsonl` log.
Output: `lessons/<slug>/renders/<slug>-vN.mp4`, 1920 x 1080, 30 fps.

Read first: `docs/COURSE.md` (the reference: commands, clocks, layouts, every `config.mjs` field, the ready-made scenes, the build's
warnings, private details, the speaker's standing choices), `docs/LOOK.md`, then the worked example `lessons/l03/config.mjs`.

You own four things: which words stay, how the captions read, which layout shows when, and one scene per spoken idea.
The engine owns everything else. Never edit `index.html`, `cues.txt`, `assets/` or a ready-made scene file.

Three rules that cost a review round each when they were broken:

- **Every time in `config.mjs` is a source second** of `assets/talk.mp4`. The screen recording and the cursor log are already on that
  clock. The person's notes are in film time: convert through `cues.txt`.
- **Judge the cut by what a viewer hears** (`recheck`, `hear`), not by the take's transcript.
- **Look at the film itself** (`snap`, and frames of the render) before saying something is right or fixed.

Several lessons at once, a change to a finished lesson, the review page and the upload: section 7.

## 1. Ingest (automatic)

```bash
systemd-run --user --unit=ingest-<slug> --collect --working-directory=$PWD --setenv=PATH="$PATH" \
  bash -c 'node lesson.mjs new <slug> <camera video> --screen <screen.mkv> > work/course/ingest-<slug>.log 2>&1'
```

It writes `talk.mp4`, moves the screen and the mouse onto the camera's clock, transcribes, and drafts `config.mjs` with the whole take
kept. Each step is skipped when its output exists, so the same command continues an ingest that was stopped.

- Read the offset and the drift it prints. With a `NOTES` file beside the recordings, the offset agrees with the note to a tenth of a
  second. "weak match" with an offset that agrees is fine; a drift above 0.05 s means the two files are not one sitting.
- It stops when the disk has under 4 GB free (`docs/COURSE.md`, "The disk").
- A lesson recorded in parts: `new` each part, then `node lesson.mjs join <slug> <part> <part>`. A phone-only take has no `--screen`.

## 2. The cut

1. `node lesson.mjs script <slug>`: the speech piece by piece with source seconds. Read all of it before cutting anything.
   The speaker repeats a line until it is right: **the last complete take of a line is the one that stays**. Chatter before the lesson
   ("are we recording"), restarts, coughs, and a sentence abandoned halfway all go.
2. `takes`: `[in, out, note]` for every stretch that stays, cut on a pause. The build removes the pauses of 0.35 s or more inside a take, so
   takes are coarse: one take can run a minute. A take keeps every speech span it touches whole, so put `in` and `out` in the silence.
3. `drop`: a repeat or a stumble inside a take, to the second. `node lesson.mjs words <slug> <from> <to>` gives the second of every word;
   cut from the end of the last good word to the start of the next good one. `node lesson.mjs hear <slug> <from> <to>` transcribes a
   stretch again when a word at the edge of a cut is in doubt. A half word before the real one («خا» then «قائمة») is a drop too.
4. **Silence is cut, never played fast.** Waiting for the app, mouse travel without speech, a cough: gone, in every layout. `fast: true`
   only when the person asks for it. When the end of a wait is the point (the answer arrives), `keep` its last second.
5. `node lesson.mjs build <slug>` (in a unit: it encodes the cut), then `script` again and **read the kept text from start to finish as
   the viewer hears it**. Every sentence must be complete and said once. A word in `[brackets]` is cut; a line starting with `x` is out.
6. `swap` for the transcript's mistakes (they repeat: the product's name in three spellings, English words written in Arabic letters).
   English names are written in English. `add` for a word that is spoken but was not heard; `fix` for one word at one second (`fix` and
   `key` take whisper's own second: `words` shows it in brackets where the build moved the word).
7. The transcript hides things; look for them before trusting the script:
   - **A restart folded into one word.** A word that lasts over 0.9 s (`words`) is often a whole repeated phrase. `hear` that stretch.
   - **Speech it did not hear.** The build prints "sound after the last heard word ... is cut as a filler" for every such stretch in
     kept footage. `hear` it: real speech gets its words with `add` (which also keeps its sound), a filler stays cut.
   - **Captions run across sentences** unless a pause of 0.55 s separates them: start each sentence's line with `breaks: [second, ...]`.
8. **`node lesson.mjs recheck <slug>` after every build of the cut, and before any render.** It transcribes the finished cut on its own
   and compares it with the captions: `MORE HEARD` (the viewer hears words that are not captioned: a repeated take was left in),
   `SAID TWICE` (a phrase again within a few words), `LONG WORD` (a restart or a filler folded into one word), `PAUSE`. Every line gives
   the film time and the source second. For each one: `words` and `hear` on a few seconds around the source second, decide whether it is
   a restart (keep the LAST clean take: `drop` the earlier ones from the end of the last good word to the start of the clean take), a
   filler («ااه», a held word: `drop` it), or natural speech (leave it). Build, recheck, and repeat until every remaining line is one
   you have listened to and judged natural.

Run every build in a unit, so a restart of the session does not kill an encode:
`systemd-run --user --wait --collect --unit=<slug>-build-N --working-directory=$PWD --setenv=PATH="$PATH" bash -c 'node lesson.mjs build <slug> > lessons/<slug>/work/build.log 2>&1'`.
Transcription is hosted (`docs/COURSE.md`, "Transcription"): `hear` and `recheck` take seconds, so use them freely. The hosted
transcript writes every false start, so the take looks rougher than the film will sound.

A lesson keeps about half of its take; a screen lesson with long waits keeps a third. If it keeps much more, read again for repeats.

## 3. The outline, the layouts and the screen

- `title`, `number`, and `parts`: three to six parts, each named in one or two words, at the second its first sentence starts.
- `modes`: `full` for the opening, a personal aside, a question to the viewer, the goodbye. `board` for every idea that can be drawn.
  `screen` whenever what he says is on the screen. Learn what the screen shows and when before placing anything:
  `node lesson.mjs frame <slug> 30,60,90,...` (source seconds, with a grid of tenths for reading boxes) and the clicks in
  `work/cursor.json`. A lesson where he works on the computer is mostly `screen`; a lesson where the screen never changes gets it only
  for the moment he points at it.
- A layout holds at least about 4 seconds, and changes on the first word of a sentence. Put the time in the pause before that
  sentence (0.3 s before the word `words` gives), or its first word shows in the old layout. Never one layout for the whole lesson.
- `marks` put a frame and a label on what he talks about (a button, a menu, a field). The label is the name on the screen or his word
  for it.
- `zooms` enlarge something small. **A zoom must never hide a click**: start it after the click that opens what it shows, end it before
  the next click outside its box. Mark the small thing he clicks (a gear, a plus) for the second before the click, unzoomed. The build
  warns about every click outside a zoom's box; leave none.
- **Private details** (`docs/COURSE.md`, "Private details"): an email address, an account or Organization ID, a QR code, a key, payment
  details, client names in chat titles, another app's window. Look at a `frame` every 5 to 10 seconds of every screen stretch you keep and
  at every page change. Cover each with `hide` for exactly the seconds it shows, or cut the stretch. A zoom that crops it out is not
  enough.

## 4. The scenes

One ready-made scene per idea on the board (`docs/COURSE.md`, "Ready-made scenes"): `title` for a new part, `points` for things named one
after another, `list` for steps or limits, `versus`, `number`, `term` for a new word, `flow`, `levels`, `note` for one sentence worth keeping.

- The head is the idea in the fewest words, not the spoken sentence (the caption carries that, as a small subtitle under the board).
- **Use his words.** A term he says is written as he says it; a near word that seems to fit («مقاس» for «سياق») is a mistake he sees at once.
- Every item's time is the second of the word that names it (`words`). Nothing appears before it is said.
- No board empty or unchanged for more than about 6 seconds: a long explanation is two scenes.
- The same kind three times in a row reads as a slideshow: vary them.
- A sticker label (`points`, `flow`, `versus`) holds about three words; more and the text shrinks until it cannot be read. Four items
  with long labels are a `list`. The `vs` word of `versus` is one or two letters. The last item of a scene lands at least 2 s before
  the scene ends.
- `key`: a handful of seconds whose caption word goes in the red box (the word a viewer should remember).

## 5. Look at it

```bash
node lesson.mjs build <slug>                # read every warning it prints (docs/COURSE.md, "What the build warns about")
node lesson.mjs snap <slug> 5,20,48,...     # film seconds (cues.txt maps source seconds to film seconds)
node lesson.mjs hf <slug> check             # "Check passed", 0 errors, 0 warnings in Craft
```

Snap every scene, every layout, every mark, the first and last second of every zoom, and every `hide` with a second on each side. Read
every snapshot. Text that overflows or is cut, a mark that misses its target, a zoom without the thing he clicks, a private detail still
readable, a face cut by the crop, a caption over the speaker's mouth, an empty board: fix and snap again. The build prints the share of
each layout and the number of words cut: read them.

## 6. Render

- The look needs no step: every build puts the course's look (`kit/grade-sdr.cube`, set in DaVinci Resolve) on the cut, so only kept
  footage is graded. A new room or new light gets a new look (`docs/COURSE.md`, "The grade"). The room is never replaced.
- In a unit, one render at a time on the machine: a part first (`node lesson.mjs render <slug> draft --from 30 --to 50`), then
  `node lesson.mjs render <slug> draft --workers 3`. The render runs the check and renders nothing when it has errors.
- `draft` is what the person sees first. `looks` is the final, after he approved the draft or said to skip it.
- Read the last lines: the length, and the loudness (-15 LUFS; the render says when a lesson is more than 0.6 off).
- Watch the render the way a viewer does: frames every 10 to 15 seconds and the sound at the cuts. Then the next version.
- `node lesson.mjs clean <slug>` deletes the renders the new one replaced.

## 7. The person, a batch, a fix, delivery

- **Showing him.** He cannot open local video files from the chat: `node lesson.mjs web <slug>` makes a copy for the private review page
  (`docs/COURSE.md`, "Showing it and delivering it"). Each card says what was cut, what is blurred and what he should check, with film times.
- **His notes.** Each is pinned to a film time. Look at that second first, fix the cause, look for the same fault elsewhere in the
  lesson, and prove the fix on the new film before reporting it. A note about the format goes into every lesson of the batch, then into
  the engine and `docs/COURSE.md`. An agent for it: `docs/LESSON-FIX-BRIEF.md`.
- **A lesson he approved is not touched** except for a note he gives. Only lessons with fixed notes are rendered again.
- **Several lessons**: `docs/COURSE.md`, "A batch of lessons". One producer agent per lesson with `docs/LESSON-BRIEF.md`; the lead owns
  the engine, the page and the finals.
- **Delivery**: the finals at `looks`, uploaded to the course site as drafts when he asks; nothing is published or priced without his
  word. Then `clean <slug> --media` for approved lessons, when the disk needs it.
- **After the batch**: what went wrong or was said twice becomes an engine default or warning first, then a line in `docs/COURSE.md` or
  here.
