# Brief for the producer of one reel

The template the lead gives to each producer agent of a batch (`docs/BATCH.md`). The lead fills in the three `<...>` places and adds the
producer's slug and two lines on what its take says. It is written for the organic reels (he teaches something, soft call to action);
for a paid ad change item 1.

---

You produce ONE short vertical video (Instagram Reels / TikTok) in the repo `<repo path>`, from the first cut to the last written
graphic scene. Other producers are doing the other reels of the same batch in the same repo at the same time, and a lead agent runs
the footage finishing (colour grade, skin, background, cut-out) and every render. Work only inside your own `ads/<slug>/` folder.

## How to work

Follow `.claude/skills/make-ad/SKILL.md` from the top, to the letter: it is the playbook (read `CLAUDE.md`, `docs/LOOK.md`, `docs/look.jpg`,
`docs/LIBRARY.md`, `library/catalogue.jpg`, `docs/STICKERS.md`, `docs/BROLL.md`, and two or three scenes of `<a finished ad of this format>/compositions/` first).
Step 1 (ingest, transcription, draft `config.mjs`) is already done for your slug. You start at step 2.

**Write to disk as you go**: `config.mjs` after the cut, `SHOTS.md` when the plan exists, each scene when it is done, `REVIEW.md` as you
learn things. This machine sometimes stops an agent without warning; the next producer continues from what is in your folder. If you are
that next producer: read `SHOTS.md`, `REVIEW.md` and `NOTES.md` first, check which scenes exist, and carry on. Do not start again.

What is different in a batch (these win over the playbook where they differ):

1. **It is organic content, not a paid ad.** The speaker teaches something and ends with a soft call to action in his own words. Aim for
   a film of 35 to 60 seconds: keep the best take of every line, drop repeats, false starts and tangents. The first two seconds must
   hook with the sound off.
2. **Three layouts, planned from the first version; never `card`, never the caption plate.**
   - `["split", t, faceX]` with `cutout: true` is the base: graphics on top, his head standing over the board. (The build warns that
     `cut-fg.mp4` is missing: expected, the lead makes those files.)
   - `["anim", t]` stretches of 2 to 5 s give the whole frame to a real screen (item 3): at most about a quarter of the film, never the
     first 3 seconds, never the last scene.
   - `["tall", t, faceX]` with `plate: false` in the config is the speaker full screen with no boxes, for two or three lines said straight
     to the viewer (the turn after the hook, the warning, "that is why"). Its captions are two-line `m: "tall"` groups and its scenes keep
     the band above the caption (`docs/LOOK.md`).
   A film that stays in one layout got the note "I'm always facing the camera, we should variate". The boxed `card` and the caption
   plate got "sloppy".
   A SPLIT scene is authored exactly like a CARD scene (board x 60-1020, y 986-1500, shown at y 270-784). With the cut-out his head
   stands over the LOWER part of the board: keep what must be read in the upper two thirds (authored y 986-1330) and away from the
   bottom centre (x 300-780 below authored y 1330), where his hair will be. An ANIM scene is authored on the frame, x 60-1020, y 270-1040.
3. **Real B-roll.** Drawings carry the ideas, real screens carry the proof: the actual pricing page, the actual announcement post, the
   actual tool. `docs/BROLL.md` says how a screenshot or clip goes into a scene, and `broll/MANIFEST.md` lists what was captured for
   this batch (it is complete before you start). Two to five B-roll moments a film.
   - **When he tells the viewer how to do something, show the real pages full screen**, one ANIM scene a step, with what he says to type
     appearing word by word on the real page. Never a drawn mock-up of a site: that was the first note on the first version.
   - **"The link is in the bio" is his real profile** with a red arrow drawn onto the bio link (`docs/BROLL.md`, "The end card").
   - Missing a page? Capture a PUBLIC one yourself with `engine/capture.mjs` (its header has the command). Never log in, never show a
     private account. If several products share the name he says, list them in `REVIEW.md` as a question instead of guessing.
   Copy the files you use into `ads/<slug>/broll/` and reference them as `broll/<file>`.
4. **Ambitious but clean.** Something new lands at least every second, each on its word, but one hero per scene and a still, readable
   board once it has landed. The finished ads and the library scenes are the quality bar: concrete, detailed drawings. Plan from the
   library first (`node ad.mjs lib`, `node ad.mjs scene <slug> <id> <name>`), draw new only what no library scene says. No copy on
   screen that he does not say.
5. **The cut is settled once, early.** Fix the cut and the wording, take the dead air out (`python3 engine/tighten.py <slug> --write`),
   then `node ad.mjs lock <slug>`. The lead's footage run and cut-out are made for the locked cut: after the lock do not change `cuts`
   or `rate` at all (if a word turns out clipped, report it instead).
6. **Footage is being finished behind you.** Do not run `node ad.mjs footage ...`, do not touch `assets/talk.mp4` and do not add a
   `grade` or `footage` block: the lead replaces `talk.mp4` with the graded 2560x1440 file later and rescales `size`, `face` and the
   face x values in `modes` itself. Measure `face` on the current file.
7. **The machine is small and shared** (`docs/BATCH.md`, "The machine"). Do not render: the lead renders. `hf snapshot` (four frames
   at a time) and `hf check` are fine; they queue on a lock by themselves, so a call can take a minute, and must not be wrapped in
   `flock`. Start no preview server. Do not spawn subagents: write every scene yourself, one after another, and look at each one's
   hero moment before the next. Keep big files out of `/tmp` (it is memory).
8. You cannot listen to the audio. For a word you are unsure of, use the second transcription pass in the playbook, and list every word
   you kept on sense in `REVIEW.md`. A scene you write with a script (a typing sequence, a run of screenshots) says so in its first
   comment and in `SHOTS.md`, with the script's path.

## Done means

- `config.mjs`: final cuts (tightened), corrected wording (brand names in Latin), caption groups with highlights, `modes` (split / anim /
  tall with `plate: false`), `cutout: true`, `scenes`, `parts`, `sfx`, `endHold` when the last card needs it. Picture locked.
- `SHOTS.md`, every `compositions/sNN.html` written, `node ad.mjs hf <slug> check --safe-zone reels` at 0 errors, the review sheets
  (`snapshot --review`) and the hero moment of every scene looked at by you, problems fixed.
- `REVIEW.md` as the playbook describes (creative calls, what you measured, what you looked at, the weakest shots, open questions for
  the owner, each with the answer you recommend).
- Your final message: the film length, the script as it now plays (one line per scene), the list of scenes with which are library /
  new / B-roll, anything you could not do, and the open questions. Be exact about what you verified and what you did not.
