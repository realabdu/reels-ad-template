# Finishing the footage: grade, skin, backdrop

`node ad.mjs new` gives a usable `assets/talk.mp4` on its own. Use this page when the person asks for a proper colour grade,
clean skin or a different background. The result replaces `assets/talk.mp4` frame for frame (same length, same frame rate),
so every time in `config.mjs` stays valid and it can be redone at any point, even after the scenes are written.

## The order of work

| | Step | Command or tool | Rough time for a 110 s clip |
|---|---|---|---|
| 0 | Draft the ad and fix the cut (playbook steps 1 and 2.1) | `node ad.mjs new <slug> <video>` | minutes |
| 1 | Make a file Resolve can read | `node ad.mjs footage <slug> prep` | 3 min, 5 GB |
| 2 | Grade it in DaVinci Resolve, render it | Resolve MCP (section 1) | 10 min |
| 3 | Choose the room, or generate a new one | `backdrops/`, `backdrops/BRIEF.md` (section 3) | 10 min |
| 4 | Look at one frame, then run the clip | `node ad.mjs footage <slug> still <second>`, then `node ad.mjs footage <slug>` | 35 to 45 min |
| 5 | Set `size`, `face` and each stretch's face x (`node ad.mjs footage <slug> face`), read the result | section 4 | 10 min |
| 6 | With `cutout: true`: cut him out for the SPLIT stretches, read the check sheet | `node ad.mjs footage <slug> cutout`, `docs/LOOK.md` | 8 to 17 min |

Fix the cut before step 4, tightening included (`engine/tighten.py`): only the seconds the cuts use (and a quarter second around each) are cleaned
and get the room, which is most of the run time saved. A cut that later moves outside those seconds shows the old room and the acne: run step 4 again.
Several films at once: `docs/BATCH.md` has the order that keeps the disk and the memory from running out (one film's `hlg.mov` and graded
file on disk at a time, at most two heavy jobs, footage units paused while Resolve renders).
Everything else (captions, scenes, sound) can be written before, during or after.

The settings live in `config.mjs`, and the comment above `source` says how `talk.mp4` was made:

```js
footage: {
  backdrop: "library-depth",   // a name in backdrops/ or a path; leave it out to keep the real room
  // graded: "~/Videos/reels-ads/<slug>-graded.mov",   the default
  // audio: "<clip with the voice>",                   default: source
  // skin: 1,  match: 0.7,  threads: 8                 retouch strength (0 = off), room-to-speaker colour match, CPU threads
},
```

## 1. Grade in DaVinci Resolve (through the Resolve MCP)

`node ad.mjs footage <slug> prep` writes `work/hlg.mov`: the raw clip at 2560 px, 30 fps, DNxHR HQX 10-bit, colour tags kept (a phone's HDR stays HDR;
Resolve converts it). The free Linux edition cannot open the phone's HEVC file, and 2560 px leaves room to crop a landscape clip to a vertical close-up.

1. **Connect.** `resolve_control get_version` must answer. The free edition talks to the MCP only through the in-app bridge: with a project open, click
   Workspace > Scripts > resolve_bridge once per start (version 21.0.x; 21.1 and later refuse scripting in the free edition).
   An agent can do both without the person, on Linux. Start Resolve in a unit of its own, so it outlives the session and can be found again:
   `systemd-run --user --unit=resolve-app --collect --working-directory=<Resolve 21.0 folder> --setenv=PYTHON3HOME=<a Python 3.11 home> --setenv=DISPLAY="$DISPLAY" --setenv=WAYLAND_DISPLAY="$WAYLAND_DISPLAY" --setenv=XDG_RUNTIME_DIR="$XDG_RUNTIME_DIR" --setenv=HOME="$HOME" --setenv=PATH="$PATH" <Resolve 21.0 folder>/bin/resolve`
   (the two paths of this machine are in the agent's memory note on the footage pipeline; check `systemctl --user is-active resolve-app` first, not `pgrep`).
   Then click with `engine/xwin.py`: `list` finds the windows, `shot` gives a picture of one to read the positions from, `click <x> <y> 2`
   opens the project in the Project Manager, and three clicks open Workspace > Scripts > resolve_bridge. Read the positions from a fresh
   picture every time; then `get_version` must answer. After Resolve has been restarted, set the CDL again and capture a frame before rendering.
2. **Project.** Open "Reels Ads" (`project_manager`), or create it and set, with `project_manager safe_set_project_settings`, before any timeline exists:
   `colorScienceMode: davinciYRGBColorManagedv2`, `isAutoColorManage: 0`, `rcmPresetMode: Custom`, `separateColorSpaceAndGamma: 1`,
   `colorSpaceInput: Rec.2020`, `colorSpaceInputGamma: Rec.2100 HLG` (phone HDR), `colorSpaceTimeline: DaVinci WG`, `colorSpaceTimelineGamma: DaVinci Intermediate`,
   `timelineWorkingLuminanceMode: HDR 1000`, `colorSpaceOutput: Rec.709`, `colorSpaceOutputGamma: Gamma 2.4`, `inputDRT`, `outputDRT` and
   `colorSpaceOutputToneMapping: DaVinci`, `timelineFrameRate` and `timelinePlaybackFrameRate: 30`, timeline and output resolution 2560 x 1440.
3. **Clip and timeline.** `media_pool safe_import_media` with the path of `hlg.mov`, then `media_pool create_timeline_from_clips` named after the slug. One timeline per clip.
4. **Grade** with one CDL on node 1: `timeline_item_color safe_set_cdl` with `{ NodeIndex: 1, Slope, Offset, Power, Saturation }`.
   The grade the person approved for this speaker, phone and room light (warm and creamy, between the phone's yellow and a neutral white):
   **Slope 1.22 1.22 1.22, Offset -0.175 -0.163 -0.1605, Power 1 1 1, Saturation 1.18.** Start there.
   Slope and a lower offset give the flat converted picture its contrast; the differences between the three offsets set the white balance
   (red lower than blue = less yellow). In this working space the offsets are sensitive: 0.001 moves a white by about one point.
   Those values are where to start, not the answer: measure every shoot against the targets in step 5. The December 2026 shoot was brighter
   (forehead highlight 229/186/157) and took Slope 1.17, Offset -0.166 -0.154 -0.1515, Saturation 1.24. One CDL serves every clip of a shoot
   (`safe_set_cdl` with `timeline_name` for each); write the values used into the comment above `footage` in each `config.mjs`.
5. **Judge on captured frames**: `resolve_control open_page` (`color`), then `timeline_frame capture` (`timecode` counts from 01:00:00:00, so second 18 is
   `01:00:18:00`; `quality: preview`, `max_width: 1280`). Look at two or three moments, with numbers and by eye: a white object within about 10 points of
   neutral (for this person a cream: red about 10 above green, blue about 11 below), the forehead near R180 G135 B112, under 2% of the frame clipped.
   Show the person a before and after frame before rendering the clip.
6. **Render**: `timeline set_current`, then `render prepare_render_job` with `target_dir: ~/Videos/reels-ads` (written out in full), `require_temp_target: false`,
   `format: mov`, `codec: DNxHRHQX_10`, `custom_name: <slug>-graded`, `settings: { SelectAllFrames: true, ExportVideo: true, ExportAudio: false,
   FormatWidth: 2560, FormatHeight: 1440, FrameRate: 30 }`, then `render start` with the job id. A couple of minutes a clip. After a change to the CDL,
   start the same job again. On Linux the free edition only writes inside `~/Videos`.
7. The render is finished when the file has the clip's frame count (`ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 <file>`
   answers with the number `footage prep` printed), not when its size stops growing: a render whose Resolve was killed also stops growing.
   Wait on "ffprobe answers, or the `resolve-app` unit is no longer active". The footage run refuses a graded file with the wrong count.
   Then pull a few frames from it and look at them (`ffmpeg -ss 18 -i ~/Videos/reels-ads/<slug>-graded.mov -frames:v 1 x.jpg`). It has no sound: the voice comes from the raw clip in section 2.
   Once the frames look right, remove the clip from the media pool and delete `work/hlg.mov` (Resolve keeps a deleted file's space until then).

Two clips from one shoot take the same project and the same CDL, one timeline each. Scripting can only set the CDL of an existing node: no new nodes,
no Magic Mask, no face refinement, which is why skin and background happen outside Resolve, in section 2.

## 2. Skin and backdrop (`engine/retouch.py`, run by `node ad.mjs footage`)

```bash
node ad.mjs footage <slug> still 18                    # one frame: work/still-18-<room>.jpg (before | after, face crop) and -full.jpg (the whole frame)
node ad.mjs footage <slug> still 18 library-evening    # the same frame in another room, without touching config.mjs
node ad.mjs footage <slug>                             # the clip -> assets/talk.mp4; the one before is kept as work/talk-prev.mp4
```

The long run takes the cut list from `config.mjs`, the voice from `footage.audio` (levelled to -15 LUFS as `new` does), writes `work/face.json`
(nose position and eye distance per frame) and installs the result only if it has the same number of frames as the footage it replaces.
Started from an agent session it must outlive the session: `systemd-run --user --unit=footage-<slug> --collect node ad.mjs footage <slug>`, then wait on
`systemctl --user is-active footage-<slug>`. To call the tool by hand (one piece, other options): `uv run -q --python 3.12 engine/retouch.py --help`.

- Skin: blemishes are taken out and blotches evened; pores, stubble, brows and glasses stay. `footage.skin` scales it. Check a close frame, forehead included,
  and one where the head is turned (the skin area follows the turn). What counts as a blemish is how far a spot stands out from the skin around it
  (`T_DARK`, `T_RED`, `T_LIGHT` in the script); the texture below those thresholds mostly stays (`K_TEX`), or the face turns to wax.
  `--still <second> --mask` on the tool shows what counts as skin.
- Backdrop: the speaker is cut out (Robust Video Matting) and put over the image. `footage.match` (default 0.7) pulls the room's light toward the colour of the
  light on him, keeps the room a little darker than his face, tints his shadows with the room and wraps its light around his outline. Without it he looks pasted on.
- Changing only the room later is one word in `footage.backdrop` and the same long run again; nothing else in the ad moves.
- A 110 s clip at 2560x1440 takes 35 to 45 minutes on 8 threads on a quiet machine, about 50 with agents working beside it. Two clips can run
  side by side only when nothing else heavy does; do not start a full render at the same time (the machine runs out of memory; a render
  with `node ad.mjs render <slug> looks --workers 2` beside one run is fine). While Resolve renders, pause the run
  (`systemctl --user kill -s SIGSTOP footage-<slug>`, `SIGCONT` after).

## 2b. A line from another take

When he says a line wrong in one clip and right in another, the right one can be cut in, picture and sound, without moving any time in `config.mjs`:
overwrite the wrong line's seconds (and the unused footage around it) in the graded file and in the audio, then run section 2 on the result
(`footage.graded` and `footage.audio` point at the two new files).

- Pick a frame-exact offset so the borrowed words start where the old ones did; the piece must fit between the end of the previous cut and the start of the
  next one, with 0.25 s to spare on each side (the tool processes that much around every cut).
- Picture: `ffmpeg -ss <t> -i other-graded.mov -frames:v <n> -vf "crop=...,scale=2560:1440"` to DNxHR HQX, where the crop makes his head the same size and
  place as in the neighbouring cuts (`work/face.json` of both ads gives nose position and eye distance per frame). Then stream-copy the clip's frames before
  and after and join the three with the concat demuxer. Crop first, then scale: ffmpeg 9's DNxHD encoder crashes on a cropped frame.
- Sound: the same three pieces with `atrim` and `concat` into one WAV (`aresample=async=1:first_pts=0` first, so the phone's audio delay is kept), the
  borrowed piece raised or lowered to the loudness of the line it replaces (`ebur128`), with 30 ms fades at its two ends.
- Then new cut rows, caption words and the scene for that line, and a note under `source` in `config.mjs` saying which seconds come from where.
  `ads/dumb-chatgpt` has one ("تبي ChatGPT تبي Claude").

## 3. A believable room

- Use a photographic interior with real depth (shelves or a corridor receding behind him), already blurred as a lens would, lit from the same side as the speaker
  and in the same colour of light. A flat wall of shelves, a dim orange or teal room, or a busy, sharp image reads as a virtual background.
- Leave the centre calm: his head covers it, and in TALL only the middle 45% of the plate is seen.
- 2560x1440 JPEGs live in `backdrops/`: `library-depth` (used by `ads/dumb-chatgpt`), `library-evening` (`ads/fahad`), `living-depth`, `study-depth`.
  `backdrops/flat/` holds the rejected first set, kept as a reminder. Two ads from one shoot get two rooms, so they do not look like one video.
- **A new room** is made with an image generator, not drawn: save a graded frame of the speaker as `backdrops/ref-speaker.jpg`
  (`ffmpeg -ss 18 -i <graded.mov> -frames:v 1 -q:v 2 backdrops/ref-speaker.jpg`), fill in `backdrops/BRIEF.md` and give it to an agent that has image
  generation (in T3 Code: `delegate_task` to the Codex provider, role `design`). Ask for three or four rooms at once.
- Choose on composites, never on the plates alone: `node ad.mjs footage <slug> still <second> <room>` for each candidate, at a CARD moment and at a moment
  with a hand up, tile the `-full.jpg` files side by side and show the person. He must look lit by that room.

## 4. After the run

- `node ad.mjs footage <slug> face` prints, from `work/face.json`, where his nose sits on the seconds the cuts use: for the whole film (`face`)
  and for every SPLIT and TALL stretch (the third value of its `modes` row; he shifts between takes, by up to 100 px). Set `size` to the
  new pixels and those values. A `grade` block is no longer needed.
- Look at the result on frames taken from the middle of cuts. A frame from a second no cut uses shows the old room and the acne, and proves nothing.
- Read a sheet of frames across the film, and a strip of consecutive frames wherever a hand moves fast. Things that have gone wrong:
  the hand-held microphone dropping out of the cut-out (a grey fur ball: `Matte.held` finds it by its colour and keeps it, with its black stem; a prop of another
  colour needs its own rule there), that same rule keeping a grey chair back or the old room's lamp shade beside his shoulder (smooth, faintly coloured
  patches are now refused), light specks in curly hair, a hole in a blurred hand, ears turning to glass when the light wrap was too strong, and one frame with
  the acne back and the microphone gone because the face detector landed on a raised hand (a jump of a whole face width now has to last three frames before
  it is believed; `face.json` shows such frames as a nose position far from its neighbours). The tool handles these; look for the next one.
- After a second run, compare it with `work/talk-prev.mp4` at the moments that were wrong before, and at a few that were right.
- One bad frame does not need the whole run again: copy a two-second piece of the graded file around it (`-c copy`, DNxHR is intra-frame), run the tool on that
  piece with `--balance "<the six numbers from the long run's 'colour match' line>"` so the room comes out the same, and put the frame over `talk.mp4` with
  ffmpeg's `overlay=enable='eq(n,<frame>)'`.
- The big files are scratch once the ad is delivered: `work/hlg.mov`, the graded `.mov` (5 GB each for 110 s), `work/talk-prev.mp4`.

## 5. Close selfies

When the head fills the footage, set in `config.mjs`: `cardZoom: 0.75` (more footage in the card), `tallZoom: 0.8` (the speaker smaller in TALL;
the board shows under the footage) and `tallTop: <source row>` (the top of the TALL crop, a little above the hair).
In TALL such footage leaves no room beside the head: the scene's stage is the band above the caption plate (x 30-1050, y 66-268),
and the platform's own interface covers part of that band, so only wordless stickers go there.
