# Reels ad template

Raw talking-head footage in, finished vertical ad out. Each ad is a HyperFrames project in `ads/<slug>/`, built by one shared engine.

**Asked to make or change an ad? Follow `.claude/skills/make-ad/SKILL.md` from the top.** Load the `hyperframes` skill before touching any composition.

```bash
node ad.mjs new <slug> <video>      # footage -> ads/<slug>/ with a captions-only cut (ingest, transcribe, draft config)
node ad.mjs build <slug>            # config.mjs -> index.html, captions, cues.txt
node ad.mjs hf <slug> <args...>     # any hyperframes command inside the ad: check --safe-zone reels, snapshot --review, preview --background
node ad.mjs render <slug> [draft] [--workers 2]   # build, check (an error stops it), render to ads/<slug>/renders/<slug>-vN.mp4, compare its sound with the version before
node ad.mjs diff <slug> [vA vB]     # two renders frame by frame: the seconds where the picture changed (with the cut-out: above the panel), and a sheet of them
node ad.mjs footage <slug> [prep | still <second> | cutout | face]   # grade, clean skin, new room: the finishing pass of docs/FOOTAGE.md; cutout: the speaker cut out for the split mode (+ its check sheet); face: the nose position for size, face and modes
node ad.mjs lib [name] [snap <s,...> | check | render]   # the scene library: list it, look at one scene, render the reel and the catalogue
node ad.mjs scene <slug> <id> <name>   # copy a library scene into an ad, ready for its words and beat times
node ad.mjs timeline [slug]         # the editor's view: tracks, pacing numbers, open notes, lock -> ads/<slug>/timeline.html (no slug: every ad's numbers)
node ad.mjs lock <slug>             # picture lock: the cut is agreed; later builds report any change to it
node test.mjs                       # engine self-check
node lesson.mjs                     # the course format: its commands (docs/COURSE.md)
```

- **Course lessons (16:9, camera + screen recording): follow `.claude/skills/make-lesson/SKILL.md`.** `node lesson.mjs` (new, join, script,
  words, hear, frame, build, recheck, snap, render, web, clean), one lesson per `lessons/<slug>/`, engine in `engine/course.mjs` and
  `engine/course-scenes.mjs`. `docs/COURSE.md`: the reference, the build's warnings, private details, the speaker's standing choices, a
  batch of lessons, the review page and delivery. `docs/LESSON-BRIEF.md` and `docs/LESSON-FIX-BRIEF.md`: the briefs for producer agents.
- `library/scenes/`: finished, reusable scenes taken from the signed-off ads (drawings + choreography; the words, beats and length in one
  block at the top). `docs/LIBRARY.md`: how to use one, its form, how to add one. `library/catalogue.jpg` and `library/reel.mp4` show them all.
  New ads are planned from the library first. `engine/lib.mjs` builds the reel and copies a scene into an ad.
- `engine/gen.mjs`: the generator. `kit/`: shared stylesheet, motion helpers, board, fonts, sounds, logos (copied into each ad's `assets/` on build).
- **Several films at once: `docs/BATCH.md`** (the order of work, one producer agent per film with `docs/PRODUCER-BRIEF.md`, the limits of the machine,
  the review page, getting the finals to the person). `engine/queue.sh`: the job queue for the long work. `engine/tighten.py`: dead air out of a cut.
- `docs/BROLL.md`: real screenshots and clips inside the sticker look, the real pages of a how-to, the end card with his real profile.
  `engine/capture.mjs`: a public page captured as a visitor sees it. `broll/`: the captures, listed in `broll/MANIFEST.md`.
- The stages and their gates (assembly, picture lock, finishing, quality check, review, delivery) are at the top of the playbook.
  `engine/timeline.mjs` draws the timeline and computes the numbers. `ads/<slug>/NOTES.md`: the person's notes, one line each, pinned to a scene
  or a time, ticked with the version that fixed them. `ads/<slug>/lock.json`: the locked cut.
- `ads/<slug>/config.mjs`: everything about one ad (cuts, layout, parts, captions, scenes, sounds). `ads/<slug>/compositions/sNN.html`: its hand-written scenes.
- `docs/FOOTAGE.md`: grading in DaVinci Resolve (through its MCP), skin clean-up and background replacement (`engine/retouch.py`), a line borrowed
  from another take, settings for close selfies. `backdrops/`: the rooms that go behind the speaker, and `BRIEF.md` for generating new ones.
- Footage modes (`modes` in `config.mjs`): `card`, `tall`, `split` (graphics on top, speaker below with no frame; `cutout: true` lets his head stand above the panel), `anim` (full-screen graphics, no speaker).
- `docs/LOOK.md`: the look and its rules. `docs/STICKERS.md`: drawings to reuse. `ads/ai-course/`: the worked example.
- Always render with `node ad.mjs render`, never a bare `hf render`: it refuses a film whose check has errors and keeps `/tmp` from filling.
- Generated, never edited by hand and not in git: `index.html`, `compositions/captions.html`, `cues.txt`, `timeline.html`, `assets/`, `work/`, `renders/`.
- Footage is not in git. `config.mjs` records where it came from (`source`); `node ad.mjs new <slug> <video>` restores `assets/talk.mp4`.
