# Review: "فهد راح يستبدلك" ad

Final render: v7 (1080x1920, 30 fps, 64.1 s): draft v6 with the footage re-run to remove the old room's lamp, at delivery quality. Before it:
v1 (first full cut), v2-v4 (scene fixes after the first independent review), v5 (third footage pass, end hold, second round of scene fixes),
v6 (third round of scene fixes, one repaired frame).

## Creative calls

- **Cut.** 155 s of raw footage with several takes to 34 cuts, 64.1 s: flubs, repeated takes and pauses out, speech 1.08x with pitch kept.
  "وتحس وتقول إنها عبارة عن غباء اصطناعي" is the second take of that sentence. The last cut runs 0.16 s past the final word to his closed-mouth look
  at the camera, and the film holds 1.6 s there on the end card (`endHold`), with a second press on the button.
- **Footage.** Graded in DaVinci Resolve (warm and creamy, the person's choice between the phone's yellow and a neutral white), then
  `engine/retouch.py`: acne and blotches out with pores, stubble and brows kept; the bedroom replaced by `backdrops/library-evening.jpg` (a library with
  depth, on a senior editor's note that a flat wall reads as fake), room and speaker colour-matched to each other.
- **Layout.** `layout: "full"`, the person's standing choice. CARD for the argument, TALL close-ups for the turns ("ما راح يستبدلك", "مو لأن فهد أذكى منك",
  "غباء اصطناعي", "في عرض"). Close selfie, so `cardZoom 0.75`, `tallZoom 0.8`; TALL stickers are wordless and sit in the band above the plate.
- **Hook.** From frame 0 the board shows a worried worker at his desk and the AI chip already coming for his chair along a dotted path; the chip takes
  the chair on "يستبدلك". The twist (s02b) is the same desk with Fahad dropped into the chair and "أنت" standing beside it.
- **Fahad** is one recurring character (green shirt with a chip badge): he takes the chair, multiplies his bars, is picked by the magnifying glass of
  the job market, and is "not a genius" in the close-up.
- **Offer and close.** Gold only on the guarantee seal, the consultation ticket and the seats. The end card recaps "كورس ساعتين", "ضمان ذهبي",
  "استشارة مجانية", "50 شخص" and ends on one red button "سجّلوا" with a hand pressing it and an arrow toward the platform's own button.
- **Sound.** Voice at -14.6 LUFS, 41 bundled effects on landings. No music bed, as in the worked example.

## Measured / looked at / not checked

- Measured: `hyperframes check --safe-zone reels` 0 errors; the v6 draft re-transcribes to the full script with no word lost at any cut;
  on the final footage the microphone is present wherever the source shows it (`miccheck`: 1,443 frame-regions, 9 flagged, of which 8 are the lamp
  shade being removed and 1 a wall shadow); the final measures -14.6 LUFS, peak -1.0 dBFS.
- Looked at: four rounds of independent frame-by-frame review (fresh reviewers each time, ffmpeg only). The last one, on v6, confirmed the earlier
  faults gone (a frame with the microphone missing and the acne back, text under the platform's right-hand buttons, the late hook, bare boards at two
  scene starts, an end card that did not name the course) and found one must-fix: the old room's floor lamp kept beside his left shoulder at
  5.4-6.9, 21.4-22.1 and 40.7-41.0 s. Cause: the rule that keeps his grey microphone in the cut-out also kept the grey lamp shade. The rule now
  refuses smooth, faintly coloured patches; the footage was re-run, old and new compared frame by frame at all three places (lamp gone, microphone
  intact), every used frame scanned for the lamp's dark stem (none left), and the final read end to end on contact sheets.
- Not checked: nobody has listened to it. The effects and the caption wording against the voice are judged from transcripts and frames only.
  No real Reels overlay was composited; safe zones are by coordinates. After the last footage run no independent reviewer looked again (the person
  asked for a single final round); the check of that run is mine.

## Weakest shots

- 5.4-6.3 s: faint marks on his left cheek when he turns his head; barely visible at phone size.
- 3.67-3.83 and 28.79-28.82 s: his fast hand is a dark, half-transparent smear for three or four frames. It is motion blur from the camera, not the cut-out.
- The end card's recap labels are small (42 px): four items had to fit in one row left of the platform's buttons.
- The first 0.4 s of footage is soft in the source.
- TALL close-ups: the forehead is smooth. The acne is what was removed there, and phone footage holds little pore detail under it.

## Warnings kept on purpose

- `outside_safe_zone` (Reels, bottom edge) on "إنتاجيته" and the "×" counter (s04), "عبدالله" (s10), "0" and "الصفر" (s12), "سجّلوا" (s18): with the full layout
  the board's lower labels sit below the strict line by design; all are left of x 940 where the platform's buttons are.
  `(right edge)` on a caption's first word and `(left edge)` on "50 شخص": inside the frame, a few pixels past the 6% side margin.

## Kept on sense

- "إنتاجيته" (transcripts hear "إنتاجيتها"), "ضغطتها لك" as "ضغطت لك إياها" (heard "تغط لك اياها"), "ولا لأنه" (heard "ولأنه"),
  "تبي ChatGPT تبي Claude" (heard "تبتش اجيبيتي تبتش"; the same sentence reads "تبي تشجي بيتي تبي كلود" in the other ad's transcript),
  "هو" before "إنه ترى".

## Open questions for the person

- **Other companies' marks.** The ChatGPT, Gemini and Claude marks appear on the board as the tools he names. A paid placement can be flagged for
  third-party logos; generic chips are a small change.
- **Cover frame.** Frame 0 is fine here (eyes open); a frame from the Fahad twist (about 6 s) says more.
