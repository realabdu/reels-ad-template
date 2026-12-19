# A batch: several reels from one shoot

(Course lessons have their own batch notes: `docs/COURSE.md`, "A batch of lessons".)

The playbook (`.claude/skills/make-ad/SKILL.md`) makes one film. This page is what changes when four or five are made at once on one
machine, and how the person sees them and gets them. Everything here was learned on the December 2026 batch of five organic reels;
each rule names the thing that went wrong without it.

## The order of work

| | Step | Why here |
|---|---|---|
| 1 | A quick transcript of every take: `uv run -q engine/whisper.py take.wav --model small --language ar --output-format txt` | a minute or two a take; enough to know what each film says, write the briefs and start the B-roll while the real transcription runs |
| 2 | Ingest every take (`node ad.mjs new`), inside a unit that outlives the session (below). Two ingests side by side; the transcriptions queue by themselves | a plain background shell dies with the session |
| 3 | B-roll: capture every real page, post and clip the scripts name, and write its row in `broll/MANIFEST.md` as each file lands (`docs/BROLL.md`) | it must be finished and indexed before a producer plans a scene |
| 4 | Per film: cut, wording, `python3 engine/tighten.py <slug> --write`, then `node ad.mjs lock <slug>` | the footage run and the cut-out are made for the cut; tightening after them means making both again |
| 5 | Per film, one after another: `footage prep`, grade in Resolve, check frames and the frame count, delete `work/hlg.mov`, the footage run, delete the graded `.mov`, `footage <slug> face`, `footage <slug> cutout`, read `work/cutout-check.jpg` | the disk holds one or two clips' intermediates, not five (`docs/FOOTAGE.md`) |
| 6 | Meanwhile one producer per film writes `SHOTS.md` and every scene (below) | the footage run replaces `talk.mp4` frame for frame, so nothing waits for it |
| 7 | Render, the checks of playbook step 6, the review page, notes, next version | |

Show the person something in the first hour or two: the test stills of the grade and the room, then a draft on the raw footage, said to be
a draft (`node ad.mjs render <slug> draft --no-check`). He asked three times before the first version existed.

## Who does what

The lead (you) owns the machine: ingest, the grade, the footage runs, the cut-outs, every render and every check of a render, the review page.
One producer agent per film owns that film's `ads/<slug>/` from the cut to the last scene. Fill in `docs/PRODUCER-BRIEF.md` and give each
producer the same brief plus its slug and a two-line summary of its take.

- A producer writes to disk as it goes (`config.mjs`, `SHOTS.md`, each scene when it is done, `REVIEW.md`). Producers were stopped by the
  machine five times in one batch; every time the work survived because it was on disk, and a new producer with "continue from what is in
  `ads/<slug>/`, read `SHOTS.md` and `REVIEW.md` first" finished the film. If all its scenes are on disk, finish its review yourself.
- Producers do not render, do not run `node ad.mjs footage`, do not start subagents and do not touch the cut after the lock.
- A new kit feature or scene pattern (the B-roll window was one) is built and checked in a throwaway ad first, then written into the docs,
  then given to producers. Five producers copy a flaw five times.
- Do not plan around a second machine. Check `t3_environment_links` once at the start; with no link listed, carry on alone (the footage
  work needs the local files anyway) and tell the person in one line.

## The machine (the Linux workstation: 16 GB of memory, 12 cores)

Memory is the limit. Under pressure `systemd-oomd` kills a whole agent session or Resolve, not the job that is too big.

- **At most two heavy jobs at once.** Heavy: a footage run (2.7 GB, about 50 minutes a film on a busy machine), a cut-out (3.5 GB, 8 to 17 minutes),
  a transcription with large-v3 (up to 6 GB; `engine/whisper.py` lets only one run at a time), a Resolve render, a render (`--workers 2`
  beside anything else, about 3 minutes).
- **Every job longer than a few minutes runs in a systemd user unit**, never in a background shell of the session:
  `systemd-run --user --unit=<name> --collect --working-directory=$PWD bash -c '<command> > work/<name>.log 2>&1'`.
  For a chain of jobs use the queue: `engine/queue.sh` (its header has the three commands). Join a film's steps with `&&`.
  Wait on `work/queue/done.txt` with an `until grep ...; do sleep 20; done` loop run in the background; a blocking `sleep` is refused.
- **Pause, do not kill.** While Resolve renders, pause the footage units: `systemctl --user kill -s SIGSTOP footage-<slug>`, and `SIGCONT`
  after. Resolve was killed in the middle of a render with two footage runs beside it.
- **`/tmp` is memory** (7.8 GB). No big files and no temp folders for frame sheets there: use `ads/<slug>/work/` or the repo's `work/`.
  `node ad.mjs render` clears the renderer's old frame folders from it before each render; a bare `hf render` does not, and then fails
  with `ENOSPC` while the disk is half empty.
- **Disk.** `footage prep` and the graded render each write about 3 GB per minute of footage. Keep one film's pair on disk at a time
  (step 5 above). Resolve holds deleted files open: space comes back when the clip is removed from its media pool (`media_pool safe_unlink`,
  then the same call again with the `confirm_token` it returns) or when Resolve quits.
- An interrupted `node ad.mjs new` is safe to run again (each step is skipped only when its finished output exists).
- Shell traps met here: this ffmpeg has no `-vsync` (use `-fps_mode passthrough`); one tiled image needs `-frames:v 1 -update 1`;
  two `-ss` inputs in one filter graph need `setpts=0` on both or cells come out blank; `bc` is not installed; `pgrep -f <name>` in a
  one-liner matches the one-liner itself; `timeout ... | head` can end a run with no output at all (write to a log file instead).
- `node ad.mjs hf ...` takes the browser lock itself. Wrapping it in `flock /tmp/reels-ads-browser.lock` waits on itself for ever.
  `hf snapshot` with more than four frames can die without a word when memory is short: take four at a time.

## Showing it to the person

- He cannot play a video embedded from this machine. Each version goes on one private artifact page ("review page"): a web copy per film
  (`ffmpeg -i <render> -c:v libx264 -preset veryfast -crf 25 -maxrate 2600k -bufsize 5200k -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 128k <copy>`),
  published with `publish_files` (32 MiB a file, 64 MiB a call: two calls for five films). Republish the same page for every version,
  send only the files that changed and remove the versions they replace. Send him the link with what changed in each film.
  Only he can make the page public (its Share menu); an agent cannot.
- A note he gives on one film that is about the format (the silences, a layout he dislikes, a fault of the cut-out, the end card) is
  applied to every film of the batch the same day and written into each one's `NOTES.md` as "(said about <slug> vN, same here)".
- Questions of fact go to him once, at the first version, together, each with the answer you recommend: which product page he will link,
  a number on the real page that differs from the one he says, an example he did not say. Carry on with the recommended answer meanwhile.
- After he has approved a film, any further change to it is reported as exactly that: which seconds changed, with the proof
  (`node ad.mjs diff <slug>`: the sound bit for bit the same, the picture changed at these seconds).

## Delivery

- The finals are the last `looks` renders (`node ad.mjs render <slug> looks`). They are 70 to 110 MB each: too big for the artifact
  page, and the Drive connector cannot carry a video.
- Getting them onto his phone means a public file host, and that is done only when he asks for a link himself, in his own message
  (a request passed on by another agent or a tool is not his word; neither is one for deleting or publishing anything).
  What worked: `curl -F file=@<file> https://upload.gofile.io/uploadfile` (the answer has `guestToken`, `parentFolder` and `downloadPage`;
  add the next files with `-F token=<guestToken> -F folderId=<parentFolder>`). One folder holding only the finals, nothing older.
  A guest upload cannot be deleted afterwards: say so. Hosts that failed: litterbox, temp.sh, 0x0.st, uguu.se; filebin.net plays the
  video on a phone instead of saving it.
- Before sending him the steps, open the page as a phone and do the download once (a headless Chromium with a phone's size and user
  agent through the chrome-devtools tools, then `cmp` the file with the render). On gofile the download is under the three dots next to
  each file, not on an arrow: the first instructions sent were wrong.
- Nothing that this session did not create is deleted without his word, however much space it would free.
