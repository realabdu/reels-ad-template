# The course format

A course lesson is a 16:9 film (1920 x 1080, 30 fps) made from three recordings of one sitting: the phone camera with the good microphone,
the screen recording, and the log of the mouse. It uses the look of the ads (`docs/LOOK.md`: chalkboard, paper stickers, Lalezar and Rubik,
one red) and the same HyperFrames engine. One lesson is one folder, `lessons/<slug>/`. `lessons/l03/` is the worked example.

How to produce a lesson, step by step: `.claude/skills/make-lesson/SKILL.md`. This file is the reference.
Several lessons at once: "A batch of lessons" below, with `docs/LESSON-BRIEF.md` for each producer.

```bash
node lesson.mjs new <slug> <camera video> [--screen <obs screen.mkv>] [--words <whisper json>]   # ingest, sync, transcribe, draft config
node lesson.mjs join <slug> <part> <part>...   # a lesson recorded in parts (each ingested with new) becomes one lesson on one clock
node lesson.mjs script <slug>              # the speech, piece by piece, with source seconds: for reading and making the cut
node lesson.mjs words <slug> [from to]     # every word with the second it starts on (for scene beats, fix, key)
node lesson.mjs hear <slug> <from> <to>    # transcribe that stretch again on its own (is the word at the edge of a cut really there?)
node lesson.mjs frame <slug> <source s,...>   # the screen recording at those SOURCE seconds, with a grid of tenths -> snap/src-<s>.jpg (boxes for marks, zooms, hide)
node lesson.mjs build <slug>               # config.mjs -> the cut, index.html, captions, the ready-made scenes, cues.txt; prints its warnings
node lesson.mjs recheck <slug>             # the finished cut transcribed again and compared with the captions: said twice, fillers, pauses
node lesson.mjs snap <slug> <film s,...>   # frames of the film at those seconds -> lessons/<slug>/snap/ (and a contact sheet)
node lesson.mjs hf <slug> check            # the HyperFrames check
node lesson.mjs grade <slug> sample        # a sample clip for setting the look in DaVinci Resolve (below); build puts the look on the cut
node lesson.mjs render <slug> [draft|looks] [--from s] [--to s]   # check (an error stops it), then -> renders/<slug>-vN.mp4 (a part: renders/<slug>-part.mp4)
node lesson.mjs web <slug>... [--to <folder>]   # the newest render as a copy under 30 MB for the review page -> work/course/web/<slug>.mp4
node lesson.mjs clean <slug>... [--media]  # delete the renders a newer one replaced; --media: also the cut and the ingested take of a finished lesson
```

`draft` is for looking; `looks` is the final quality (it is the default: say `draft` for a draft).

## The clocks

- **The camera's clock is the lesson's clock.** `assets/talk.mp4` is the phone take at 1920 x 1080, 30 fps, with the voice cleaned and set
  to -15 LUFS. Every time in `config.mjs` is a second of this file (a "source second").
- **The screen and the mouse are moved onto it.** The screen recording has a guide microphone on its second audio track. `engine/sync.py`
  finds the offset between that track and the camera's sound (cross-correlation, checked in five windows; the drift over ten minutes is a
  few milliseconds). `assets/screen.mp4` and `work/cursor.json` are written already shifted, so second 100 of the screen is second 100 of
  the camera. `work/sync.json` holds the offset and the checks. A drift above 0.05 s means the recordings are not from the same sitting.
  So a frame of `assets/screen.mp4` at second 100 belongs to `config.mjs` second 100: never add or subtract the offset again
  (`node lesson.mjs frame` reads it for you). A zoom of lesson 10 was set 8 s wrong that way.
- **The film's clock** exists only after the cut. `cues.txt` gives, for every scene, the film second of every word next to its source second.
  `snap` and `render --from/--to` take film seconds; `config.mjs` never does. The person gives notes in film time ("at 0:22"):
  find the source second in `cues.txt` before touching `config.mjs`.

## What the build does with the take

1. **The cut.** `takes` say what stays, coarsely. Inside a take the build removes every pause of 0.35 s or more (it leaves a breath on each
   side). `drop` removes a stretch to the second. The kept pieces are joined into `assets/cut-talk.mp4` (picture and voice) and
   `assets/cut-screen.mp4`, frame for frame, so the page plays two long clips instead of hundreds of cuts.
   A silent pause is cut in every layout. Only with `fast: true` in `config.mjs` is a silent pause with mouse work in a `screen` stretch
   played fast instead (with a "fast" chip): the speaker asked for these to be cut, so leave it off (lessons 1 to 9 were approved with it on).
   What a silent stretch loses is the mouse travelling to the next thing; the click itself is heard about in the next sentence. When the
   result of a wait matters (an answer arrives, a page loads), `keep` the last second of it.
2. **The camera follows the face.** `engine/facetrack.py` tracks the nose and the eyes (`work/face.json`). The crop keeps the face in the
   middle of whatever shape the layout gives the speaker, and it re-centres across a cut when he has moved in the chair.
3. **Captions.** One line, each word as it is spoken, placed for the layout. Key words go in the red box.
   Captions on the board are subtitles: small, plain face, grey, no red box. The board's own text is big cream Lalezar, and a caption in
   the same style read as part of the drawing (the speaker's note on the first nine lessons).
4. **Scenes, marks, the cursor.** Board scenes play on the chalkboard. On the screen a mark dims everything but one area.
   The cursor is drawn from the log, because OBS records the screen without it: smoothed inside each piece
   (`cursorSmooth: false` for the raw path), and 0.2 s later than the log, which runs ahead of the picture (`cursorLag`). No ring and no
   sound on a click (the speaker asked for none; `clickRing: true`, `clickSound: true`). `cursor: false` for a recording made with
   "Show cursor" ticked, where the real cursor is in the picture.

## The three layouts (`modes`)

| mode | what the viewer sees | when |
|---|---|---|
| `full` | the speaker fills the frame, the caption low in the middle | the opening, a personal aside, a question to the viewer, the goodbye |
| `board` | the speaker in a tall panel on the left, the chalkboard with a scene on the right | every idea that can be drawn: most of a talking lesson |
| `screen` | the whole screen in a card, the speaker small beside it, the lesson's outline above him | whenever what he says is on the screen |

The screen is always shown whole: it is never cropped. Detail is pointed at with `marks` (and `zooms` for something small).
A layout should hold for at least about 4 seconds. A lesson that is one layout from start to finish is not finished.

## config.mjs

```js
export default {
  title: "وين نستعمل Claude؟", number: 3,       // the opening chip and the outline's heading
  source: "<phone take>", screen: "<obs mkv>", lang: "ar",
  endHold: 1.5,                                  // seconds the last frame is held
  takes: [[79.0, 93.4, "third opening"], ...],   // what stays: [in, out, note]
  drop: [[83.4, 86.5]],                          // cut out of a take, on a quiet moment
  keep: [[a, b]],                                // a pause that must stay (he waits for the screen)
  parts: [["المقدمة", 79], ["المتصفح", 124.9]], // the outline and the ticks on the progress line
  modes: [["full", 79], ["board", 89.93], ["screen", 127.3], ...],
  scenes: [["s01", 89.93, { kind: "note", ... }], ["s02", 103.13, { kind: "points", ... }]],
  marks: [[127.5, 131.3, [0.36, 0.38, 0.86, 0.68], "claude.ai"]],   // [from, to, box in fractions of the screen, label?]
  zooms: [[a, b, [x0, y0, x1, y1]]],             // the screen card zooms to that box
  hide: [[a, b, [x0, y0, x1, y1]]],              // that part of the screen is blurred for those source seconds (his email, an ID)
  swap: [["كلود", "Claude"], ["بي دي افس", "PDF"]],  // whisper's mistakes, everywhere
  fix: [[101.15, "معين"]], add: [[99.7, "كل", 0.5]], key: [92.49],   // fix and key take whisper's own second (in [brackets] in `words` where the build moved the word)
  breaks: [t],                                   // a caption line starts at this second (the first word of a sentence)
  sfx: [["whoosh.wav", "s05", 170.9, 0.2]], clickSound: true, popSound: true,
  pause: { min: 0.35 },                          // the pause rule, when a speaker needs another
  fast: true,                                    // silent mouse work played fast instead of cut. Off unless the person asks (lessons 2 to 9 keep it: approved that way)
};
```

- A scene starts at its second and plays until the next scene, the next layout change, or the end. A scene with a `kind` is a ready-made
  one (below). Without it, `compositions/<id>.html` is a hand-written scene on the ad board, exactly as in the ads; a library scene is
  copied in with `node ad.mjs scene`-style edits (same board: x 60-1020, y 986-1500 of a 1080 x 1920 page).
- `swap` takes a phrase: several heard words become ONE caption word (`["جوجل درايف", "Google Drive"]`), and `""` removes them.
  English product names are written in English.
- In `script`, a word in `[brackets]` sits in a kept piece but is cut by `drop`; a line starting with `x` is not in the film.

## What the build warns about

Every line the build prints under the lesson's name is a fault in the film or a question to settle. None is left unread before a render.

| warning | what it means | what to do |
|---|---|---|
| `zoom A to B: the click at T lands outside its box` | the viewer does not see what was clicked (the settings gear of lesson 10) | start the zoom after the click, end it before, or widen the box; a `mark` on the thing clicked helps |
| `the word "X" lies mostly inside a drop and is still captioned` | a caption for a word that is cut, or half of one | `hear` it; `fix: [[t, ""]]` or move the drop's edge |
| `sound after the last heard word ... is cut as a filler` | whisper heard nothing there | `hear` it: speech gets `add`, a filler stays cut |
| `scene sNN starts ... outside a "board" stretch` / `has no room` | the cut or a layout time moved under the scene | move the scene or the layout |
| `the "X" layout at film T holds N s` | a layout shorter than 2.5 s flickers | merge it into its neighbour |
| `fix at T: no word within 0.4 s` | the second is the moved one, not whisper's | take the second in brackets from `words` |

The render adds two: it stops when the check has errors (`work/check.txt`), and it says when the loudness is more than 0.6 from -15 LUFS.

## Private details

The screen is the speaker's real computer. Never readable in a film: an email address, an account or Organization ID, a QR code, a key or
token, a phone number, payment details, the names of his other chats and files when they are a client's, another app's window.

- `hide: [[from, to, [x0, y0, x1, y1]]]` blurs that box in `cut-screen.mp4` itself, for those source seconds. Any number of boxes is fine
  (the frame is blurred once and each box is cut from that copy).
- Look for them in the whole kept screen footage, not only where they are expected: one `frame` every 5 to 10 seconds of every `screen`
  stretch, and every time the page changes (a settings page, an account menu, a sign-in dialog, a list of connectors, the Recents list).
  The same detail returns: the account chip at the foot of the sidebar is in every frame of some apps.
- A zoom that crops the detail out is not a cover: the zoom has an entry and an exit.
- When blurring would hide the lesson itself, cut the stretch. When in doubt, blur and say so on the review page; he will say what can stay.
- After the render, look at the film (`snap`) at every `hide`, and one second before and after it.

## The speaker's standing choices

Said about one lesson, true for all of them. A new course or speaker starts from these and changes what its person says.

- A tight cut: one clean take of each line, no dead air, no fillers, no fast-forward.
- The virtual cursor stays, exactly where the mouse was; no ring and no sound on a click.
- A zoom never hides what is clicked. The screen is shown whole.
- Captions on the board are small plain subtitles, so they are not read as part of the drawing; the board says the idea in other words.
- Words on a board or a mark are his words: a term he says («سياق») is written as he says it, never a near word («مقاس»).
- English product names in English. The surname is «مصيباح».
- The room as shot, the warm creamy look of `kit/grade-sdr.cube`.
- Drafts before finals, until he says otherwise for a lesson ("skip drafts"). An approved lesson is not rendered again without a note.

## Ready-made scenes

Written by `engine/course-scenes.mjs` into `compositions/<id>.html` on every build (never edit those files). Every time is a source second:
the second of the word the thing should land on (`node lesson.mjs words`). `*word*` in a text puts it in the red box.

| kind | options | use it for |
|---|---|---|
| `title` | `text, sub?, subAt?, n?` | a new part of the lesson (`n` is its number in a red disc) |
| `points` | `head?, items: [[label, t, drawing?, paper?]]` (2 to 4) | things named one after another, each a sticker with a drawing |
| `list` | `head?, items: [[text, t, "x"\|"ok"?]], ticks?` (2 to 4) | steps, reasons, limits; `x` and `ok` make it a do / don't list |
| `versus` | `head?, a: [label, t, drawing?, "x"\|"ok"?], b, vs?` | two things against each other |
| `number` | `to, from?, suffix?, at, label, sub?, subAt?` | one number worth remembering, counted up |
| `term` | `term, def, defAt?, drawing?, more?, moreAt?` | a new word and what it means |
| `flow` | `head?, items: [[label, t, drawing?]], sign?` (2 to 4) | steps in order (arrows), or a sum (`sign: "+"`) |
| `levels` | `head?, cols, rows: [[name, [0-3, ...], t]]` | a comparison table with filled dots |
| `note` | `text \| [line, line], drawing?, sub?, subAt?, paper?` | one sentence worth keeping |

Drawings (`engine/course-scenes.mjs`, `ICONS`): browser phone laptop brain bolt coin coins file files folder lock shield clock target chat
gear check cross person people key download cloud cursor eye book rocket bulb search chart robot star wrench home car plane mail calendar
warn excel pdf slides mouse mic image code sparkle hourglass gift refresh layers puzzle hand, or a logo file in `kit/logos` (`"claude.svg"`).

What makes a scene land: the head is the idea in the fewest words (it is not the spoken sentence: the caption carries that), every item
appears on the word that names it, and no board stays empty or unchanged for more than about 6 seconds. One scene per idea; a new
sentence that brings a new idea gets a new scene.

## The grade

The room stays as it was shot: no background replacement, no skin pass. The look is set in DaVinci Resolve, through its MCP (connecting to
Resolve on this machine: `docs/FOOTAGE.md`, section 1, step 1), and leaves Resolve as a `.cube` file. **The cut comes first:** the build puts the look on in the same encode that makes
the cut, so only the kept seconds are graded and `assets/talk.mp4` keeps the phone's colours. Resolve does not render the lessons: a ten-minute take through it needs 20 GB of intermediates and the render was killed for
memory on the 16 GB machine.

1. `node lesson.mjs grade <slug> sample` writes `~/Videos/lessons/<slug>-sample.mov`: eight one-second moments of the phone picture
   (`talk.mp4`, so an HDR take is already tone-mapped to SDR), in a codec the free Resolve reads (150 MB).
2. Project "Course Lessons": 1920 x 1080, 30 fps, **`colorScienceMode: davinciYRGB` (not colour managed)**. Only then is the exported
   file the whole look: with colour management on, what Resolve shows and what the exported file does differ by the project's own transforms.
   Import the sample, put it on the timeline "look".
3. One CDL on node 1 (`timeline_item_color safe_set_cdl`), judged on `timeline_frame capture` frames (Color page), by eye and with numbers.
   The December 2026 takes (warm room lamps, a strong yellow cast from the phone), all six lessons:
   **Slope 0.966 1.04 1.115, Offset 0.0075 -0.004 -0.014, Power 1, Saturation 1.10.** The three slopes are the white balance (blue up =
   less yellow); the offsets keep the black chair neutral. Result: the wall a cream (about 230 / 213 / 198), the chair 57 / 53 / 55, under
   2% of the frame clipped. The speaker likes it warm and creamy: between the phone's yellow and a neutral white.
4. `timeline_item_color safe_export_lut` with `type: "33PTCUBE"`, `require_temp_path: false`, a path inside `~/Videos/lessons` (Color page
   only). Copy it to `kit/grade-sdr.cube` (the look of the course) or to `lessons/<slug>/grade.cube` (a look for one lesson).
   Check once that it is the look Resolve showed: the same frame through `ffmpeg -vf lut3d=file=...:interp=tetrahedral` is within about
   2 points of Resolve's capture on every channel.
5. `node lesson.mjs build <slug>` applies it: `lessons/<slug>/grade.cube` when the lesson has one, else `kit/grade-sdr.cube`. A changed
   look makes the cut again. `snap` and the render show the graded picture.

Save the project and quit Resolve before rendering: it holds 2.5 GB.

## Transcription

`engine/stt.py` sends the sound to a hosted service and falls back by itself: Venice (ElevenLabs Scribe; the key in
`~/.config/reels-ads/venice.key`), then Groq (`groq.key`, 100 requests a day), then this machine's whisper (minutes instead of seconds).
Scribe writes every false start and every «ااه» where whisper smoothed them away, so the take's transcript looks rougher than the film
will sound: judge the cut from `recheck`, not from the count of odd words in `script`. A key is never asked for in the chat and never
printed.

## The disk

One lesson in work holds about 8 GB: the phone take (4K HEVC, 6 GB for fifteen minutes) and the OBS file outside the repo, `talk.mp4`
and `screen.mp4` (2 GB), the cut (1 GB), each render (0.3 to 0.6 GB), and 3 GB of frames while a render runs. Sixteen lessons do not fit a
250 GB disk beside everything else: the disk filled four times.

- `new` and `render` stop when there is no room (4 and 5 GB), before they start.
- After each version: `node lesson.mjs clean <slug>` (the renders a newer one replaced).
- After the person approved a lesson and its final is delivered: `clean <slug> --media`, and the recordings of that lesson may go too.
  From then on a change to that lesson needs the recordings again, so ask before deleting anything of his that is not on the phone or
  another disk. Keep the `.cursor.jsonl` logs and the `NOTES` files: they are small.
- The frames of a render go to `work/frames/<slug>` on the disk, never to `/tmp` (it is memory).

## A batch of lessons

One sitting gives four to seven recordings. The order that worked for sixteen lessons:

1. **Copy from the phone** (`adb pull` of the takes he names), check each file's length against the phone, then tell him the phone can be
   unplugged. The OBS files and cursor logs are already on the machine (`~/course-recordings`), with a `NOTES` file per sitting that gives
   each pair and its sync offset: the offset `new` measures must agree with it to a tenth of a second.
2. **Ingest all of them in one unit, one after another** (a script of `node lesson.mjs new ...` lines, each with its own log): an ingest
   is two encodes of the whole take and the machine does one at a time anyway. A phone-only take (an intro, the goodbye) has no `--screen`.
3. **One producer agent per lesson**, with `docs/LESSON-BRIEF.md`, its slug, and two lines about its take. Three or four at once: they
   share one encode lock and one render at a time, so more only wait. Producers edit only their lesson; the lead owns `lesson.mjs`,
   `engine/`, the docs, the review page and every final render.
4. **Everything long runs in a `systemd-run --user` unit** and writes to a log. An agent or the whole session can be stopped by a restart
   (it happened three times); a unit keeps running, and an agent is resumed with a message, or a new one continues from the lesson's folder.
5. **Drafts on the review page as they finish**, each with what was cut, what is blurred, and the open questions. His notes come in film
   time, often with a screenshot.
6. **A note about the format is applied to every lesson of the batch**, then built into the engine as a default or a warning, then written
   here. "Do not play it fast, cut it" was said about one lesson and was true of all.
7. **Finals** (`render <slug> looks`) only for approved lessons, or for lessons whose notes are fixed and checked. Check a fix on frames of
   the final file itself, at the film second of the note, before saying it is fixed.

Time: a lesson takes a producer 40 to 70 minutes from an ingested take to a draft; a draft render about 2.5 s a second of film, a final
about 4; a batch of seven lessons was a little over four hours with three producers.

## Showing it and delivering it

- **The review page.** He cannot open a video file from this machine. Each batch has one private artifact page with a card per lesson:
  number, title, length against the take's length, the `web` copy, and a short note (what changed, what is blurred, what to check, with
  film times). Limits: 32 MiB a file, 64 MiB a publish call (two lessons a call), 256 MiB a page (seven or eight lessons: start a new page
  for the next batch and link the pages to each other). Republish the same page for every version; add `?v=N` to a video's address when
  the file changes, or the browser plays the old one. A card for a lesson that is not ready says so.
- **The finals** are `lessons/<slug>/renders/<slug>-vN.mp4` at `looks`. The web copies are for looking only: on a long lesson small screen
  text is soft in them, and the page says so.
- **The course site** (his community's owner view, driven in his Chrome when he asks): the course's units and lessons are created as
  drafts, one lesson row per film with the lesson's title, and the final file is uploaded into the row. Nothing is published and no price
  is set unless he says so. The upload of a big file takes minutes: poll in short steps, never one long wait (a five-minute wait crashed
  the tab and left a broken upload that had to be sent again), and after the last one reload and read every row: each must say its video
  is ready, and the count of published lessons must be what it was.

- **Skool** (his community's classroom, also in his Chrome): one course, one page per lesson, the final file as a native video
  (the page editor, "Add video", the file input that accepts `video/*`; make that hidden input visible to hand it the file when the
  "select file" link does not open a chooser). The toggle in the "Add course" dialog did not hold: the course was created published while
  the dialog said Draft, and members could see it for forty minutes. After creating a course, read its state from the classroom page's
  data (`state` 1 is a draft, 2 is published) before uploading anything, and again at the end with every page's video.

## Rendering and the machine

- A lesson renders at about 2.5 seconds of work per second of film in `draft` (`--workers 3`). Render a part first (`--from 30 --to 50`).
- `render` runs the check first and renders nothing when it has errors (`--no-check` for a rough part). It reads the error counts, not the
  exit code: the check once printed "Check failed" with 0 errors everywhere.
- The render workers hold 4 to 5 GB of graphics memory while they run. That is the render, not another app to close.
- Build, cut and render are heavy jobs: run them in a `systemd-run --user` unit, never more than two at once on a 16 GB machine
  (`docs/BATCH.md`). The frames of a render go to `work/frames/<slug>` on the disk, never to `/tmp`.
- Generated, never edited by hand and not in git: `assets/`, `work/`, `renders/`, `snap/`, `index.html`, `cues.txt`, `words.json`,
  `compositions/captions.html` and every ready-made scene file.
