# The scene library

`library/scenes/<name>.html` are finished scenes taken from the ads that were signed off: the drawings, the layout on the board and the
choreography, with everything an ad changes (the words, the beat times, the length) in one block at the top of the script.
A new ad is planned from this list first; a scene is drawn from nothing only when no library scene says the line.

```bash
node ad.mjs lib                                # the list: name, length, the kind of spoken line it fits
node ad.mjs lib <name> snap 0.4,1.2,2.0        # frames of one scene alone (seconds inside the scene) -> library/.try/<name>/snap/
node ad.mjs lib <name> check                   # the layout and motion check of that scene
node ad.mjs lib snap                           # the finished picture of every scene (or film seconds of the reel) -> library/reel/snap/
node ad.mjs lib check                          # the check of the whole reel
node ad.mjs lib render                         # library/reel.mp4 (every scene, under its name) and library/catalogue.jpg
node ad.mjs lib catalogue                      # the catalogue again from the reel that is already rendered
node ad.mjs scene <slug> <id> <name>           # copy a scene into an ad as compositions/<id>.html, with that scene's cues pasted in
```

## Using a scene in an ad

1. Add the scene to `scenes` in the ad's `config.mjs` and build, so `cues.txt` has its length and word times.
2. `node ad.mjs scene <slug> s05 hero-number`.
3. In the new file, change only the block under `// ── yours to change`:
   - `TEXT`: the words on the stickers. Only what the speaker says.
   - `AT`: the beats, in seconds inside the scene, read from the cue line pasted above the block. Each beat is named after what lands on it.
   - `LEN`: the scene's length from `cues.txt`. The scene leaves in its last 0.22 s.
   - any other switch the scene lists in its header (`Takes:`).
4. Build, then look at the hero moment (`node ad.mjs hf <slug> snapshot --no-end --at <film second>`).

Below the block the file is the proven scene. Change it when the line needs something the block cannot say (another drawing in a slot, one more
beat); when the result is good and would serve another ad, put it back in the library as a new scene.

## The form of a library scene

```html
<!-- library scene: hero-number
     use: a number the speaker says. It counts up while bars grow and an arrow shoots up, then lands red on the word.
     group: numbers            (numbers | story | offer | tall)
     from: ads/fahad s04
     len: 2.6                  the length it plays at in the reel (= the default LEN)
     hero: 1.45                the second inside the scene at which it is fully built (the catalogue frame)
     mode: card                card (drawn on the board) or tall (drawn in the band above the plate, around the speaker)
     holds: no                 yes for an end card: no exit, it stays to the last frame
     Takes: TEXT.tag, N.from / N.to, AT.start / AT.tag / AT.land, WHO.
     Board: x 60-1020, y 952-1440. -->
<template> ... the scene, every id and class starting with sNN ... </template>
```

Rules, on top of the scene rules in `.claude/skills/make-ad/SKILL.md` (step 4):

- The token is `sNN`: every id, class, the composition id and the timeline key. Taking the scene replaces it with the scene's id.
- A word that an ad may change sits in an element with the id `sNN-t-<key>` and is listed in `TEXT`; `K.words("sNN", TEXT)` fills them. Words that
  belong to the drawing (a brand name under its logo) stay in the markup.
- Every time in the timeline is a beat of `AT` plus or minus a fixed offset, or `LEN` minus an offset. No other absolute second, except set-up at 0.
  A run of things between two beats takes its step from the beats, so the run still ends on the word when the speech is slower or faster.
- The default `AT` and `LEN` are the source ad's, so the scene plays in the reel exactly as it played in the ad. `LEN` is longer than the ad's only
  when the ad handed the finished picture to its next scene and it would otherwise be gone a few frames after it is built.
- It stands alone: nothing is carried in from a scene before it or handed to the one after. It enters by itself and clears the board in its
  last 0.22 s (`K.out`), unless `holds: yes`. A hook scene may be on the board from its first frame (it is the film's cover); a scene whose
  set-up was left over from the scene before it in the ad gets a short entrance of its own.
- A switch (`WHO`, `TOOLS`, `EVEN_IF`...) leaves a part out and the rest still fills the board. A limit on the words (how many letters fit) is
  written in the header, next to the key it limits.
- The drawings and the feel of the motion are not changed when a scene is taken into the library. The ad it came from is the reference.

## Adding a scene

Copy the ad's scene to `library/scenes/<name>.html`, replace its id with `sNN`, write the header, move the words into `TEXT` and the times onto
`AT` beats, give it an entrance and an exit of its own. Then prove it: `node ad.mjs lib <name> snap ...` at the same scene seconds as the ad's
own frames (`node ad.mjs hf <slug> snapshot --no-end --at <the scene's film start + second>`) must show the same picture; `node ad.mjs lib <name> check`
must report 0 errors; and with every beat and `LEN` stretched by half, the scene must still build in order and leave cleanly.
(The white name on a brand's own colour is reported as a contrast error or warning; it is the brand's mark and stays.) Keep no second `.html`
with a `data-composition-id` in `library/.try/<name>/`: the check then fails with `multiple_root_compositions`.
Then `node ad.mjs lib render`, so the reel and the catalogue show it, and `node test.mjs`, which checks the form of every scene.

Helpers every scene can use (`kit/kit.js`): `K.pop`, `K.slide`, `K.out`, `K.stamp`, `K.shake`, `K.draw`, `K.count`, `K.boil`, `K.show` (appear at
once, for things drawn or stamped right after), `K.words`, and `K.retime` on the last line.

## Layouts and moves, for a scene that is not here yet

A new scene starts from the closest library scene, not from an empty board: copy it, keep its arrangement and its moves, change the drawings.

Where a scene is drawn (`docs/LOOK.md` has the two layouts of the film):

| Place | Scenes to start from |
| --- | --- |
| CARD board, one sticker over all of it (x 60-1020, y 986-1486) | `iceberg`, `zero-to-pro`, `replaced-at-desk` |
| CARD board, the number on one side and its drawing on the other | `hero-number`, `scarcity-seats` |
| CARD board, two equal cards side by side | `versus-receipts`, `choose-plan` |
| CARD board, one big thing (x 56-716) and a column of two small ones (x 730-1020) | `bonus-ticket` |
| CARD board, a row of tiles and a person on the right rail | `plug-in-tools`, `lineup-pick`, `objection-bubbles` |
| CARD board, three things read right to left: the paper, what comes back, the buyer | `guarantee` |
| CARD board, the end card: a recap row, the button under it, an arrow at the platform's button | `cta-button` |
| TALL, a row of stickers in the band above the caption plate (x 56-1050, y 40-270), read right to left | `verdict-row`, `offer-announce`, `broken-chip` |

Each scene's header gives its exact extent (`Board:`). Everything that is read stays left of x 940 below y 1100 (the platform's buttons) and above y 1500.

Moves that are already written, and the scene to copy each from:

| Move | Helper or scene |
| --- | --- |
| a sticker pops, slides in, leaves | `K.pop`, `K.slide`, `K.out` |
| a stamp hits and shakes what it lands on | `K.stamp` with `shake` (`percent-meter` flag, `bonus-ticket`, `wrong-answer`) |
| a line, an arrow or a bracket draws itself | `K.draw` (`hero-number` arrow, `plug-in-tools` cable, `replaced-at-desk` arrow) |
| a number counts and lands red on its word | `K.count` (`hero-number`, `scarcity-seats`) |
| a run of things fills between two beats and ends on the word | `percent-meter` cells, `scarcity-seats` seats, `hero-number` bars |
| a red X or a green tick gives the verdict | `verdict-row`, `lineup-pick`, `choose-plan` |
| a hand cursor comes up and presses | `cta-button`, `choose-plan` |
| typing dots, then the answer | `objection-bubbles`, `wrong-answer` |
| a face changes with the line | `objection-bubbles`, `guarantee`, `broken-chip` |
| things are pressed into one | `squeeze-into-course` |
| a hand-drawn line boils | `K.boil` |
