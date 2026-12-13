# Real B-roll: screens and clips inside the sticker world

Drawings carry the ideas; a real screen carries the proof. When he names a real page, post, price or product, show the real thing:
a screenshot or a short official clip, inside a paper-edged window that is a sticker like every other (chalk edge, hard shadow, pops in,
leaves in the last 0.22 s). `docs/broll-scene.html` is the scene to copy. `kit/kit.css` has the window (`.scr`), `kit/kit.js` the two moves.

## The files

- The batch's captures are in `broll/` at the repo root, listed in `broll/MANIFEST.md` (what each shows, its pixel size, its source URL,
  for clips the useful seconds). Copy what a scene uses into `ads/<slug>/broll/` and reference it as `broll/<file>`. Keep the file small:
  crop a huge full-page PNG to the part you show (`magick in.png -crop WxH+X+Y +repage out.png`), and cut a clip to the seconds you use
  with a little spare (`ffmpeg -ss 12 -t 6 -i in.mp4 -an -c:v libx264 -crf 18 -g 15 -pix_fmt yuv420p out.mp4`; `-g 15` so it seeks cleanly).
- Public pages only, as a logged-out visitor sees them. Nothing from a private account.
- Capturing: `flock /tmp/reels-ads-browser.lock timeout -s KILL 150 node engine/capture.mjs <url> <out.png>` (a phone by default, 3 device
  pixels per pixel so a push-in stays sharp; `--desktop`, `--full`, `--dismiss "Not now"`, and `--click x,y --type "<his sentence>"` for
  one picture after each typed word: its header has the rest). It uses a browser profile of its own, clicks away only what a visitor
  would, never logs in and solves no puzzle; if a puzzle or a login wall covers the page, capture again later or use another page.
  Write the file's row in `broll/MANIFEST.md` as soon as it lands, not at the end: a capture run that is stopped leaves files nobody can find.
- Be sure it is the page he means. When several products share the name he says, or he will link one page of several, list them and
  ask him; capture the one you recommend meanwhile.
- Look at the file before you plan the scene (Read the image; for a clip, pull frames with ffmpeg) and write down the pixel rectangles
  of the things he names: the regions below are in the picture's own pixels.

## The window

```html
<div id="sNN-win" class="scr" style="left: 60px; top: 290px; width: 960px; height: 740px; opacity: 0">
  <div class="scr-bar"><i></i><i></i><i></i><b data-layout-ignore>chatgpt.com/pricing</b></div>   <!-- the real address, short. Leave the bar out with class="scr bare" -->
  <div class="scr-view">
    <img id="sNN-shot" class="scr-media" src="broll/pricing.png" style="width: 5700px" data-w="5700" data-vw="952" data-layout-allow-overflow />
  </div>
</div>
```

- `data-w`: the picture's pixel width (and give the element the same CSS width). `data-vw`: the view's width on screen = the window's
  width minus 8 (its two edges). The view's height is the window's height minus 8, minus 58 for the bar.
- `.scr.bare` (no bar) is for a post, a card or a phone screen: give the window the shape of the thing (a tall window for a post).
- A clip is the same with a `<video>`: it needs the timing attributes of a HyperFrames clip, seconds inside the scene, and no sound:
  `<video id="sNN-vid" class="clip scr-media" src="broll/dots.mp4" style="width: 952px" data-w="1920" data-vw="952" data-start="0"
  data-duration="4.2" data-media-start="6" data-track-index="40" data-has-audio="false" data-volume="0" muted playsinline data-layout-allow-overflow></video>`
  (`data-duration` = the scene's length or less, `data-media-start` = the second of the clip it starts on; a second clip in the same film
  takes another `data-track-index`: 41, 42...). Choose seconds where the product is on screen, not a person talking, and where no
  English caption of the promo is being read.
- Where it goes: in an ANIM stretch the window is the hero and may fill x 60-1020, y 270-1040. In SPLIT it sits on the board like any
  sticker (authored x 60-1020, y 986-1500, the upper two thirds for what must be read), usually beside one drawn sticker or a chalk word.

## The moves

```js
K.pop(tl, "#sNN-win", 0.02, { from: -3, dur: 0.34 });                 // the window is a sticker: it pops, a little rotation is fine for a post
K.frame(tl, "#sNN-shot", 0, [1500, 0, 4200]);                          // region [x, y, w]: what fills the view, in picture pixels
K.push(tl, "#sNN-shot", 0.45, 0.6, [1500, 0, 4200], [2850, 380, 1500], "power2.inOut");   // push in / scroll / pan from one region to another
K.show(tl, "#sNN-ring path", 1.15); K.draw(tl, "#sNN-ring path", 1.15, 0.35);           // red chalk ring on the word, once the picture is still
```

- Start wide enough to recognise the page (its header, its shape), then go to the thing he names and stop BEFORE its word; the ring or
  the cursor lands ON the word. One push per beat; a still picture while something is being read. A slow drift (`"none"` ease over the
  whole scene, 5 to 10 % closer) is fine on a clip or behind no reading.
- Never show a region narrower than about half of `data-vw` in picture pixels (it would be blown up and soft). 2x captures give room.
- The ring: an `<svg>` over the frame (`left: 0; top: 0; width: 1080px; height: 1920px`, `data-layout-ignore`) with a hand-drawn closed
  path of class `ring` around the final position of the thing (compute it: screen x = window left + 4 + (picture x - region x) * data-vw / region w,
  the same for y with the window top + 4 + 58 for the bar). An underline or an arrow drawn the same way also works. One ring per scene.
- The hand cursor (the drawing in `docs/broll-scene.html`, fingertip at (54, 6) of its box) comes up with `K.slide` and presses with a
  small scale dip, as in `library/scenes/cta-button.html`.
- Leave like any scene: `K.out` on the window, the ring and the cursor in the last 0.22 s.
- A window never changes size or place by tweening `left`, `top`, `width` or `height` (the check fails with `gsap_non_transform_motion`).
  To go from a small window to a big one, pop a second window with the same picture while the first fades.

## The steps of a how-to: the real pages, full screen

When he tells the viewer how to do something ("open the page, copy the link, paste it here and write..."), each step is one ANIM scene
on the real page, never a drawn mock-up of a site. `ads/unslop/compositions/s07.html` to `s09.html` are the scenes to copy.

- The real page fills the frame in a `.scr` window (x 60-1020, y 270-1040); the cursor goes to the real button on the word that names it.
- What he says to type appears on the real page word by word: capture one picture after each word (`engine/capture.mjs --click --type`)
  and show picture N at the time of word N. Nothing is ever sent or submitted on the page.
- Keep one layout breath between steps: back to the speaker for the line that connects them.

## The end card: "the link is in the bio"

His real profile, not a drawn one: his own phone screenshot of it (`broll/profile/tiktok-profile.png`, the status bar cropped off; a
capture as a logged-out visitor shows an empty video grid) in a bare window, cropped from the Follow row down past the bio, with a red
arrow drawn onto the bio link on the word "bio" and the cursor pressing the button. `ads/start-over/compositions/s16.html` is the scene
to copy. Ask him for a new screenshot when the profile has changed (the name, the bio text, the link).

## What to show, and what not

- The thing itself, at the moment he says it: the announcement post when he says the news, the price card when he says the price, the
  product screen when he says what it does. Two to five B-roll moments in a film; the rest is drawn.
- English on a real screen is fine (it is the real page) as long as the one thing he names is big enough to read at phone size: after
  the push, its letters should be at least about 34 px tall on screen. The caption carries the Arabic.
- Do not add labels on a screenshot that claim more than he says. Do not blur or redraw a brand's page to look different from the truth.
- A number on the real screen that differs from the one he says (he said 2000, the page says "up to SAR 2,150") stays as it is on the
  screen and becomes a question for him, with the answer you recommend.
- The check reports `container_overflow` for the picture (expected: it is larger than the view; `data-layout-allow-overflow` quiets the
  warning form), `text_below_floor` for small text that is part of a screenshot's own bar (`data-layout-ignore` on the bar text), and
  `duplicate_media_discovery_risk` when two windows show the same picture (expected).
