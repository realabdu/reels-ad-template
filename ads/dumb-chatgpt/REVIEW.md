# Review: "ChatGPT صاير غبي معاك؟" ad

Final render: v7 (1080x1920, 30 fps, 54.1 s), the same film as draft v6 at delivery quality. Before it: v1 (first full cut), v2-v4 (scene fixes after
the first independent review), v5 (third footage pass, end hold, second round of scene fixes), v6 (the Claude line, third round of scene fixes).

## Creative calls

- **Cut.** 110 s of raw footage with several takes to 28 cuts, 54.1 s: flubs, repeated takes and pauses out, speech 1.08x with pitch kept. The film
  opens a frame before the first sound of "إذا" and holds 1.6 s on the end card after the last word (`endHold`), with a second tap on the button.
- **One line comes from the other take.** He said "تبي ChatGPT تبي Gemini، كله يمشي" in this take and meant Claude. On the person's request the line
  "تختار خطتك التعليمية، تبي ChatGPT تبي Claude، كله موجود" is cut in, picture and sound, from the `fahad` take (film 33.4-37.2 s): enlarged 1.1x and
  moved so his head matches, raised 1.3 dB to the level of the line it replaces, same room behind him. How: `docs/FOOTAGE.md` section 2b; where: the
  note under `source` in `config.mjs`.
- **Footage.** Graded in DaVinci Resolve (warm and creamy, the person's choice between the phone's yellow and a neutral white), then
  `engine/retouch.py`: acne and blotches out with pores, stubble and brows kept; the bedroom replaced by `backdrops/library-depth.jpg` (a library with
  depth, on a senior editor's note that a flat wall reads as fake), room and speaker colour-matched to each other.
- **Layout.** `layout: "full"`, the person's standing choice. CARD for the argument, TALL close-ups for the four turns ("خبر سيّئ", "السر", "أنا مهندس AI",
  "في عرض"). Close selfie, so `cardZoom 0.75`, `tallZoom 0.8`; TALL stickers are wordless and sit in the band above the plate.
- **Hook.** From frame 0 a chat window asks "2 + 2 = ?"; the assistant answers "= 5" at 0.45 s; the red X and the "غبي" stamp land on "غبي".
  A viewer with the sound off has the joke inside the first second.
- **Offer and close.** Gold only on the guarantee seal and the free-session ticket. The end card names the product ("كورس ساعتين"), repeats the guarantee
  and the free session, and ends on one red button "الرابط" with a hand tapping it and an arrow toward the platform's own button. The "50" seats never
  stand alone beside the offer, where a bare number could read as a price.
- **Sound.** Voice at -14.2 LUFS, 38 bundled effects on landings. No music bed, as in the worked example.

## Measured / looked at / not checked

- Measured: the final is 54.133 s, -14.2 LUFS, peak -1.0 dBFS, H.264 High at 8 Mb/s; `hyperframes check --safe-zone reels` 0 errors; the v6 draft re-transcribes to the full script with no word lost at any cut, the borrowed
  line included ("تبي تشجي بيتي تبي كلود كله موجود"); the microphone is present in the processed footage in every one of the 1,100 source frames that
  show it (`miccheck`); the borrowed line measures -15.0 LUFS between -16.0 before and -13.9 after.
- Looked at: four rounds of independent frame-by-frame review (fresh reviewers each time, ffmpeg only). The last one, on v6, reported no must-fix item
  and confirmed the earlier faults gone: a grey chair back kept beside his shoulder, text under the platform's right-hand buttons, the late hook,
  an empty box on the seats board, an end card that did not name the course.
- Not checked: nobody has listened to it. Lip-sync across the borrowed line, the effects and the caption wording against the voice are judged from
  transcripts and frames only. No real Reels overlay was composited; safe zones are by coordinates.

## Weakest shots

- 36.20-36.23 s: during his fastest hand sweep the hand goes glassy for one frame (motion blur read as transparency). Not visible at speed in the review.
- Frame 0: he lunges in grinning, eyes narrowed, slightly motion-blurred. Good energy in motion, poor as a still: set the cover by hand, from about 0.6 s or 2.2 s.
- TALL close-ups: the forehead is smooth. The acne is what was removed there, and phone footage holds little pore detail under it.
- The last 1.6 s is a near-still of him with his lips parted; there is no closed-mouth frame after the last word, he turns away at once.
- s04: the "=" between the two receipts is complete for only about 0.3 s before the scene clears.

## Warnings kept on purpose

- `outside_safe_zone` (Reels, bottom edge) on "إنتاجيتهم" and "× 100" (s03), "0", "الصفر" and "الاحتراف" (s10), "جلسة" (s14): with the full layout the board's
  lower labels sit below the strict line by design. All are above y 1427 and left of x 940 where the platform's buttons are.

## Kept on sense

- "وضغطت" (transcripts hear "تغطي" or "ضغط"), "خطتك" (one pass hears "خطرتك"), "100 ضعف" (one pass writes "100%").

## Open questions for the person

- **Other companies' marks.** The ChatGPT, Gemini and Claude marks appear on the board, and the hook shows "2 + 2 = 5" and a "غبي" stamp beside the
  ChatGPT mark. That is his spoken line made visible, but a paid placement can be flagged for it. A wordless or generic-chip version of s01 is a small change.
- **A shorter cut.** The stretch 9.8-21.3 s is one idea (same tools, same 20 dollars) and the product is first named at 28.4 s. A 30-35 s cut-down
  (s01-s03, s07, s08-s10, s12, s14-s16) is worth testing against this one.
