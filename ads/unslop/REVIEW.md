# Review: Unslop reel

Film: 51.267 s, 21 cuts, 15 scenes, split with the head cut out, two full-screen stretches (s07 the link, s11 the two emails).
Not rendered by me (the lead renders). Nobody has listened to it.

## What is missing: the real link and page of the skill

The film says "روح على هذا اللينك" and the owner asked to "show the actual steps". The real address of the skill, and what its page
looks like, were not given, and I did not invent one.

- s07 (step 1) shows a drawn browser window with a neutral address (bars, a chain mark) and a drawn page.
  Top of `compositions/s07.html`: `LINK = ""` takes the real address, `SHOT = ""` takes a real screenshot copied into `broll/`.
- s08 and s09 (steps 2 and 3) show the link as a butter chip with bars. Top of each: `LINK = ""`.
- In the real ChatGPT screen of s08 and s09 the typed message is his spoken sentence only. If the owner wants the pasted link to be seen
  inside the box, run `work/capture.mjs` again with the link in front of the sentence and replace `broll/chatgpt-type-*.png`.

Until the link is known, step 1 is the weakest shot of the film: it is the one step that is not real.

## Creative calls

- The skill is one recurring object, a butter cartridge with a pen nib and the word "المهارة", so that "install" has something to be
  plugged in (s01, s05, s06, s10).
- "Does not read as AI" is a red AI badge crossed in chalk (s02, s12), and its opposite is his own avatar with a green tick.
- The three steps carry red badges 1 2 3, announced as three empty cards in s06 and then filled by s07, s08, s09.
- Steps 2 and 3 are the real ChatGPT start screen (logged out, public), captured at phone width with his own sentence typed in word by
  word, one picture per word, so each word appears in the box as he says it. The box really grows to two rows on "عندي"; the view
  widens with it. Claude is shown only as its brand chip: claude.ai puts a login wall in front of its composer and the brief forbids
  logging in. The two screenshots in `broll/tools/` were not used: they are desktop width, do not read at phone size and cannot show typing.
- The comparison (s11) is drawn, not captured: two emails to the same person, the short plain one on the right, the padded one on the
  left with its tells boxed in red (a formal opener, a long dash, a list of three, a stock closing). The email text is invented example
  copy, not words he says. It is the content of the picture, the way a screenshot would be; if the owner has a real pair of emails,
  they should replace it.
- s12: the far end of the dial is green, not red, because the big difference is the good news; red stays the colour of "AI tells".
- s15: the button carries his own words "الرابط في البايو"; there is no sign-up word because he does not say one.
- Sounds: one or two a scene where something lands; a soft click on each typed word of step 2 (four), not on step 3 (too many under speech).

## Words kept on sense (nobody listened)

The captions and cuts are the lead's; I changed no caption word, no highlight, no cut, no rate and no mode. I cannot hear the audio, so
these are taken from the transcript and the lead's corrections as they stand in `config.mjs`:

- "ركّبتها", "تثبّتها", "ثبّت لي" (install): the graphics depend on these three.
- "Unslop" (the name stamped in s03 and on the chip in s11).
- "دائماً" (ringed in the real screen in s09).
- "اللينك" and "خذه" (s07), "وحطّه" (s08).
- "مخرجات Claude الحقيقية أو ChatGPT" (s11).
- "للـChatGPT", "من الصفر إلى الاحتراف" (s14), "وحياكم الله جميعاً" (s15).

## Checked, and what it showed

Run with the footage as the lead left it (no cut-out files yet). The build, the check and the timeline were run again after the last
edit; the review sheets were not (see their line).

- `node ad.mjs build unslop`: builds. "51.267 s, 21 cuts, 33 caption groups, 15/15 scenes". One warning, expected: the cut-out
  files `assets/cut-fg.mp4` and `cut-hole.mp4` are missing (the lead makes them).
- `node ad.mjs hf unslop check --safe-zone reels` (last run, after the final edit): **passed, 0 errors**. Lint 0 errors 0 warnings; layout
  0 issues across 9 samples; motion 0; contrast 17 of 17 pass; craft 0; audio 0. Runtime: 7 warnings, all the same line, "GSAP target
  .vpop not found": that is the engine's cut-out layer, absent until the cut-out files exist.
  Two earlier runs also passed with 0 errors and gave three warnings, now fixed: a hidden state set inside the timeline in s15, the
  white "ChatGPT" on the brand green chip (contrast 2.63:1; the word is now ink), and the lit "Claude" tile in s01 standing 0.33 s
  (it now lights 0.07 s ahead of its word and stands 0.4 s).
- `node ad.mjs hf unslop snapshot --review`: 55 beat frames on 4 sheets and 24 seam strips. I looked at every beat frame and every seam
  strip. They were taken before the last fixes to s07, s08, s09 and s01; those four scenes were shot again afterwards (next line).
  The four phone-width sheets were made but I did not open them; I judged legibility on the full-size frames instead.
- Hero frames with `snapshot --no-end --at`: I looked at 38 frames, two or three per scene, every scene, plus one frame of the widest
  caption line. The frames of s07, s08, s09 and s01 are from after their last change (five earlier frames of s07 to s09 were
  superseded and not looked at). The first run of 32 frames was killed by the machine after 8 (exit 137); the rest were shot in
  smaller batches.
- `node ad.mjs timeline unslop`: no change to the locked cut is reported (cuts, rate and modes are untouched). It lists five things:
  - s03 is 5.16 s (the guide says 2 to 5 s). Left as it is: it is the lead's scene boundary, it holds nine landings, and the only
    words I could move the boundary to would put "بالعربي أو الإنجليزي" under the tweezers of s04.
  - Four caption lines counted wider than 30 letters (the ones with "ChatGPT" and "Claude" in them, and the last line). I looked at
    all four in real frames: each fits on one line inside the frame. Not changed.
  - Its count "taken from the library 0 of 15" is the tool's own count; s01 was copied from `plug-in-tools` and redrawn, s13, s14 and
    s15 use library drawings.
- The engine self-check `node test.mjs` was not run (I changed nothing in the engine or the kit).

Not checked by anyone:

- The sound. Every `sfx` time is set from the scenes' own beat times, by eye. Nobody has heard the mix or measured loudness.
- The film in motion. Nothing was rendered; I saw stills only. Easing, the two pushes on the real screen (s08, s09) and the hand-off
  from s08 to s09 were judged from stills 0.1 s apart.
- The cut-out. Every frame I saw has his head inside the lower panel (hair top at about screen y 1015, the board ends at y 784).
  With the cut-out files in place his head stands above the panel; nothing readable sits in the bottom centre of the board, but I
  could not see the real result. At 43.7 s (the start of s14) he lifts his hand above his head: worth a look once the cut-out exists.

## What changed during review

- s07: the link chip landed on top of the name "Unslop"; it now lands at the foot of the page.
- s08, s09: the link chip sat on the board under the window with an arrow that crossed the typed text. It now comes up onto the screen
  and rests against the foot of the box (covering the page's suggestion pill), moves with the push, and leaves when the box grows. No arrow.
- s12: the dial starts in the middle of the board and moves aside for the page; its far end is green.
- s02, s12: thinner chalk cross on the AI badge.
- s15: the avatar sticker is clipped to its card.

## Weakest shots

1. s07 (step 1): a drawn page with no real address. See the first section.
2. s11: the comparison is drawn, with invented example emails. It reads clearly, but it is not a real output of Claude or ChatGPT, and
   the line says "مخرجات Claude الحقيقية".
3. s09 after the box grows: the typed sentence is one long line at about 41 px. Readable, but the smallest text in the film.
4. s05 and s13: for the first 1.3 s only the right third of the board is filled; the rest arrives with the words.
5. s08 and s09: the typed Arabic is in the capture machine's fallback serif face and sits left-aligned in the box. That is how the
   public page rendered in headless Chrome on this machine; on a phone the face would be the system's Arabic face.

## Open questions for the owner

1. What is the real link of the skill, and where does the viewer find it (bio, caption, a comment)? Step 1 is waiting for it, and for
   a screenshot of the page if there is one.
2. Is showing only ChatGPT's real screen acceptable for steps 2 and 3? He says "ChatGPT أو Claude". Claude's composer is behind a
   login, so it appears as a brand chip only. A screenshot from the owner's own Claude account (nothing private in view) could be added.
3. Should the pasted link be visible inside the typed message in steps 2 and 3?
4. The comparison in s11: keep the drawn example, or supply a real before and after of one email?
5. The profile in s14 and s15 is a drawn stand-in (avatar, bars, a link row). A real screenshot of the profile's bio could replace it.

## Files

- `config.mjs`: `sfx` filled (42 cues). Nothing else changed: cuts, rate, modes, captions, scenes, parts and endHold are the lead's.
- `SHOTS.md`, `compositions/s01.html` to `s15.html`.
- `broll/chatgpt-type-00.png` to `-12.png`: the public ChatGPT start screen, logged out, captured with headless Chrome at phone width
  (430 x 860 at 3x), his sentence typed one word per picture. Nothing was submitted and no account was used.
- `work/capture.mjs` (how the captures were made), `work/peek.mjs` (my quick single-scene previewer; not a check).
