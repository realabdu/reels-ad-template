# The look: paper stickers on a chalkboard

Every ad made here shares this look. `docs/look.jpg` shows it; `ads/ai-course/` is the worked example.
The speaker's voice is the clock: every graphic lands on the word that says it.

## Materials

- Ground: `assets/board.png` (slate #2b2c32, chalk-dust clouds, 90 px cream grid at 6%). Never a flat void: the board is always behind.
- Ink #1d1a17 (outlines, labels on paper). Chalk #f6f0df (text and lines drawn on the board, sticker edge). ONE accent: red #e5402a (highlights, X, alerts, the key number). Gold #f6b93b only for a guarantee or an offer. Sticker papers: mint #bfe5c6, peach #f8cdb9, lavender #d3c8f4, sky #c3e0f2, butter #f7e29b, teal #9ed8cb, paper #fbf7ec.
- Type: Lalezar (Arabic display, every Arabic label and caption), Rubik 800/900 (Latin words and numerals). Sticker labels 40-50 px, chalk headlines 60-110 px, hero numbers 160-260 px. Nothing readable under 34 px.
- Stickers (`.stk`): rounded paper (radius 24), 4 px chalk edge, faint ink grid, HARD offset shadow `8px 10px 0 rgba(0,0,0,.5)`. No blur shadows, no glow, no gradients (except real brand marks), no glass.
- Illustration: flat fills + 5 px ink outline, round caps and joins, an offset darker "drop" shape under objects (class `sh`), small highlight ticks. Detailed enough to read without its label (a calculator has a display and keys; a briefcase has a handle and a clasp). No emoji.
- Western digits (100, 1%, 4, 50, 2:00).
- Real brand marks when a brand is named (`kit/logos/`, or the inline paths in `ads/ai-course/compositions/s01.html`), on their brand colour.

## Layout

The engine owns the footage. It has four modes, set per stretch in `config.mjs` (`modes`):

- **CARD**: a framed speaker card on top, the caption headline under it, and a **board** for the scene's graphics.
  Scene files are always AUTHORED on a board at **x 60-1020, y 986-1500**; the engine shifts every CARD scene as a block to fit the layout
  (`layout: "full"`: card y 200-850, headline y 876-974, board on screen y 1010-1524; `"safe"`: card y 150-645, headline y 673-770, board y 807-1321, all above Meta's bottom 35%).
  Keep every label and numeral above y 1427 in scene coordinates; only wordless art may reach 1500.
  From y 1080 down, keep labels and numerals left of x 940 too: the platform's like / comment / share buttons sit over the right edge there. Wordless art may reach 1020.
- **TALL**: a close-up fills the frame from y 470 down; a title plate at x 96-984, y 280-464 holds the captions.
  NEVER cover the face. Where it sits depends on the footage, so read a TALL frame of the ad first: with landscape footage it is roughly
  x 280-800, y 520-1080, which leaves room beside the head (x 16-250 or x 830-1064, y 500-1000) and over the shoulders (y 1080-1250);
  a portrait close-up can fill the whole width and leave no side room at all. Always free: the band above the plate (y 70-270: small supporting
  stickers, never the caption or a label the viewer must read) and the plate's corners (never its text).
  Nothing readable below y 1250 (the Reels overlay covers it), nothing within 30 px of a frame edge.
  A TALL scene's `#root` needs `z-index: 3` so its stickers sit above the footage.
  `plate: false` in `config.mjs` is TALL with no boxes: no caption plate and no frame line, the footage has the SPLIT panel's rounded top and
  the two caption lines are plain text on the board above it. Use it in a film that is otherwise SPLIT and ANIM (the person finds the boxed
  layouts sloppy next to the cut-out split). Its scenes keep only the band above the caption (y 70-270): draw the scene on the board as usual
  and show it small there with a wrapper (`ads/unslop/compositions/s05.html`, `#s05-lift`).

- **SPLIT**: graphics on the top half, the speaker on the bottom half: full width from y 920 to the frame bottom, top corners rounded, no frame.
  A SPLIT scene is authored exactly like a CARD scene (the same board, x 60-1020, y 986-1500); the engine shows that board at y 270-784,
  so a CARD or library scene plays in SPLIT unchanged. The headline is centred under the board (y 796-894). Captions stay `m: "card"`.
  `cutout: true` cuts the speaker out of his background above the panel: the panel starts 170 px lower (y 1090) and only his head
  stands over the board (a number instead of `true` sets how many px). It needs `node ad.mjs footage <slug> cutout` first, and again after
  the cut, the modes or the footage change. Keep his head under the headline: check a SPLIT frame, and lower `splitZoom` or raise `splitTop` if it reaches y 894.
  `splitZoom` (above 1 = the speaker bigger) and `splitTop` (the source row at the top of the panel) adjust the crop.
  The head limit (`engine/cutout.py`, from `work/face.json`) keeps only his head above the panel: a raised hand stays inside the panel,
  the outline grows with him when he leans in to the camera, a finger resting on his temple is patched out, and the face track is put
  right where a hand crosses his face. The engine also holds the cut-out through the `endHold`.
  **Checking it.** The run writes `work/cutout-check.jpg`: his head over green on the frames where the limit did the most, each marked with
  why (L lean, N nose put back, P loose piece, S skin above the hairline, F finger). Read it before rendering: a forehead cut flat, a
  bite in his hair, a piece that is not him. Then, in the render, full-size frames of the stretches it marks and of the film's last 2.5 s.
  Every fault the person has found in this layout was one of these and none showed on a small sheet of the whole film.
  **Changing it.** Try a change to the limit on a few seconds first (`uv run engine/cutout.py assets/talk.mp4 <scratch folder> --track work/face.json --remask`
  writes there and leaves `assets/` alone; the model's own matte is kept in `work/cut-*.raw.mp4`, so this never mattes again and never
  works on its own result), and look at ordinary frames as much as at the fault: two attempts at a fingertip damaged hundreds of good
  frames. Then render and run `node ad.mjs diff <slug>`: the picture above the panel may change only where the fault was.
  A fault of a third of a second that the person has not noticed is worth one attempt, not an evening.
  From film second to source second: `grep -o 'src="assets/cut-fg.mp4" data-start="[^"]*" data-duration="[^"]*" data-media-start="[^"]*"' ads/<slug>/index.html`,
  then source = media-start + (film second - start) x `rate`.
- **ANIM**: the graphics own the whole frame and the speaker is gone (he fades out and comes back with the next mode); his voice carries on.
  An ANIM scene is authored on the frame itself, not on the board: x 60-1020, y 270-1040. The headline is centred under it (y 1076-1174);
  nothing readable below y 1250. Captions stay `m: "card"`. Keep an ANIM stretch short (one idea, 2 to 5 s): the face is what holds the viewer.

## Motion

- Enter: playful spring, `K.pop` (`back.out(1.9)`, 0.42 s) or `K.slide`; stamps hit with `K.stamp` (0.16 s `power3.in` + shake). Draw strokes with `K.draw`. Numbers count with `K.count`.
- Stagger list items 80-140 ms. One hero move per beat; a landed sticker holds still (no floating, breathing or pulsing loops). Hand-drawn line boil (`K.boil`) is the only continuous motion, on icon art only.
- Exit: every scene clears its stickers in its LAST 0.22 s (`K.out`, 0.2 s), because the next scene's stickers pop in on its first frame and, at a CARD <-> TALL change, the footage is already moving over the board. The last scene of the film holds to the final frame instead.
- Something new at least every ~1 s, each on its word (cue sheet: `ads/<slug>/cues.txt`, seconds inside the scene).
- The first frame of a scene is not empty for more than 0.3 s.

## Captions

- CARD: one headline line, right-aligned under the card, words appear as spoken. Key words sit in a red box that grows word by word.
- SPLIT and ANIM: the same one-line headline, centred (under the board in SPLIT, under the graphics in ANIM). The engine places it; the group stays `m: "card"`.
- TALL: a plate page with two lines (line 1 short and big, line 2 the rest).
- Highlight the one to three words the graphic lands on, not a whole sentence (a punch line of up to three words may be boxed whole). Over a red button (the call to action) leave the caption plain so the button is the only red.

## Banned

Dark void with small floating elements; glow, bloom, neon, particles; purple/blue gradients; glass cards; everything centred or everything fading up the same way;
text that moves while it is read; idle float/pulse loops; emoji as icons; copy the speaker did not say (labels name objects, they do not add claims);
anything over the speaker's face; essential words below y 1430 or outside x 60-1020 (scene coordinates).
