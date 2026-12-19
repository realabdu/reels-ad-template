# Brief for the producer of one lesson

The lead fills in the three lines below and gives this file, as it is, to one agent per lesson (`docs/COURSE.md`, "A batch of lessons").

- Lesson: `lessons/<slug>/` in `/home/abdu/Work/ads`. Number and working title: `<n>`, `<title>`.
- The take: `<two lines: what he does on the screen, how long, anything the lead already saw: restarts, a private page, a part to drop>`.
- Render at the end: `<draft | looks>` (`looks` only when the person said to skip the draft).

The camera take (`assets/talk.mp4`), the screen recording (`assets/screen.mp4`), the cursor log and the transcript are ingested, and a
two-part lesson is joined into one clock. Follow `.claude/skills/make-lesson/SKILL.md` from section 2 to the end, with `docs/COURSE.md`
beside it. `lessons/l03/config.mjs` is the worked example; `lessons/l10` to `l15` are finished screen lessons of the same course in the
current style (no fast-forward, marks and zooms on the screen, ready-made scenes on the board).

Language: Arabic, Saudi dialect. The audience are beginners. English product names in English. The speaker's surname is «مصيباح».

## What matters most

1. **A tight, clean cut.** He repeats a line until it is right: keep ONE clean take of each line. Waiting for the app, dead air, fillers
   and chatter go. Silent stretches are cut, never played fast (`fast` stays off). After every build, `node lesson.mjs recheck <slug>`,
   and work through every line of it (skill, section 2). Nothing is rendered before every remaining line is one you heard (`hear`) and
   judged natural.
2. **Private details never readable**: an email address, an Organization ID, a QR code, keys, payment details, client names in chat
   titles, other apps' windows. Blur with `hide` or cut (`docs/COURSE.md`, "Private details"). Look at a `frame` every 5 to 10 seconds of
   every screen stretch you keep, not only where you expect them, and at the film after the build.
3. **The viewer sees what he clicks.** The screen is the picture whenever he talks about it, with a `mark` on the thing he names. A zoom
   starts after the click that opens what it shows and ends before the next click outside its box. The build warns about a click outside
   a zoom's box: no such warning may be left.
4. **His words on the board.** A scene's head is the idea in few words, in the words he uses. Do not replace his term with a near one.

## Rules

- Edit only inside `lessons/<slug>/`. Do not edit `lesson.mjs`, `engine/`, `kit/`, the docs or another lesson: other producers work beside
  you. If the engine is wrong or lacks something, work around it inside the lesson when you can, and describe it in your report.
- Every time in `config.mjs` is a source second. `assets/screen.mp4` and `work/cursor.json` are already on that clock: use
  `node lesson.mjs frame <slug> <source seconds>` and never add or subtract the sync offset.
- Builds and renders encode video. Run each in a unit and wait for it:
  `systemd-run --user --wait --collect --unit=<slug>-build-N --working-directory=/home/abdu/Work/ads --setenv=PATH="$PATH" node lesson.mjs build <slug>`
  (Bash timeout 600000; when the call times out the unit is still running: poll `systemctl --user is-active <unit>`, do not start it
  again). No `$variables` inside a `systemd-run bash -c '...'` string. The encodes of all lessons queue behind one lock, so a wait of
  several minutes is normal; twenty minutes with an output file that does not grow is a hang: say so in your report and stop.
- `hear` and `recheck` are hosted and take seconds: use them freely.
- Write `config.mjs` to disk as you go. If you are stopped, the next message continues from what is in the lesson's folder.
- Make no extra copies of the media. Do not start subagents. Do not commit.
- Read every warning the build prints (`docs/COURSE.md`, "What the build warns about") and settle each.
- Finish with `node lesson.mjs render <slug> <draft|looks> --workers 3` (it runs the check and stops on an error), then look at frames of
  the render itself: `node lesson.mjs snap` at every layout, every scene, every `hide`, every zoom's first and last second.

## Report (your last message, plain text)

1. The outline as cut: the parts with film times. The length against the take's length.
2. What you dropped that he might miss (a whole attempt, an aside, an ending), with source seconds.
3. Each private detail: what, where, how it is covered, and the film second of the frame you checked.
4. Every recheck line and build warning left, and why it is natural or harmless.
5. The render file, the check result, the loudness.
6. Open questions for him: a caption you could not hear clearly, something he says that the screen contradicts, a lesson that ends
   before its result is shown.
