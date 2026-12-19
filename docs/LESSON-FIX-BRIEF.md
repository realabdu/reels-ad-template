# Brief for fixing one finished lesson

For an agent that changes a lesson which already has a cut, scenes and a render: the person's notes on a draft, or a fault found in
several lessons at once. The lead fills in the two lines and gives the file as it is.

- Lesson: `lessons/<slug>/` in `/home/abdu/Work/ads`. Render at the end: `<draft | looks>`.
- The notes, word for word, each with its film time: `<...>`.

Read `.claude/skills/make-lesson/SKILL.md` section 2 and the `config.mjs` block of `docs/COURSE.md` first.

## A note from the person

1. His time is a film time of the render he watched. Find the source second: `cues.txt` (film second next to source second for every
   word), or `node lesson.mjs words <slug> <from> <to>` around it. Every time in `config.mjs` is a source second.
2. Look before changing: `node lesson.mjs snap <slug> <film second>` for a note about the picture, `hear` for a note about the sound.
   Say what you see or hear. A note such as "the zoom does not show the settings" means the thing he clicked is outside the zoom box.
3. Fix the cause in `config.mjs`. Then ask whether the same fault sits elsewhere in this lesson (another zoom, the same word on another
   board) and fix those too.
4. Build, read the warnings, `recheck` when the cut changed.
5. Prove it on the film: `snap` at the note's second for the picture; for a removed sound, the line of the fresh cut transcript
   (`work/cut-words.json`, through `recheck`) with the word gone. "Fixed" in the report means you saw this.

## Repeated takes and unclean joins

The take's own transcript hides restarts (a line said twice comes out once, or as one long word). The test is what a viewer hears.

1. `node lesson.mjs recheck <slug>`: MORE HEARD, SAID TWICE, LONG WORD, PAUSE, each with film time and source second.
2. For every line: `words` and `hear` on a few seconds around the source second (also on narrower windows, to find where one attempt ends
   and the next begins). Decide:
   - a restart or repeated take: keep ONE clean complete take (normally the last), `drop` the others, from the end of the last good word
     to the start of the clean take. Never cut inside a word: a stop consonant has a short silence inside it.
   - a filler («ااه», a held word, a breath that reads as a word, a half word such as «خا» before «قائمة»): `drop`.
   - a long pause in kept footage: find why it was kept, and remove it.
   - natural speech («حبة حبة», a term repeated on purpose, the same noun in two sentences): leave it, and say so in the report.
3. Read `node lesson.mjs script <slug>` once from start to finish as the viewer hears it: every sentence complete, said once.
4. Captions match what is heard: `swap`, `fix`, `add` where the recheck shows a real difference (not a spelling variant).
5. Build, recheck, repeat until every remaining line is one you heard and judged natural. Cuts move film times; scenes, marks and layouts
   are source seconds and follow, but read the build's warnings: no scene or mark may now sit on dropped footage.

## Rules

- Edit only `lessons/<slug>/config.mjs` (and its `compositions/` when a hand-written scene needs retiming). Not `lesson.mjs`, `engine/`,
  `kit/`, the docs or another lesson. If the engine is wrong, describe it in your report.
- Change only what the notes ask for and what the same fault touches. An approved stretch stays as it is.
- Builds and renders run in a unit, and you wait for it:
  `systemd-run --user --wait --collect --unit=<slug>-build-N --working-directory=/home/abdu/Work/ads --setenv=PATH="$PATH" node lesson.mjs build <slug>`
  (Bash timeout 600000; on a timeout the unit is still running: poll `systemctl --user is-active <unit>`, do not start it again).
  No `$variables` inside a `systemd-run bash -c '...'` string.
- Keep `hide` working: after a change to the cut, look at the film at every `hide` again.
- Do not start subagents. Do not commit.
- Finish with `node lesson.mjs render <slug> <draft|looks> --workers 3`.

## Report (your last message, plain text)

- Every note: what you found, what you changed, and the proof (the frame or the transcript line), with the film time in the NEW render.
- Every other change: film time in the old render, what was heard or seen, what is now.
- Every recheck line and build warning left, with the reason.
- The render file, its length, the check result, and anything you could not fix.
