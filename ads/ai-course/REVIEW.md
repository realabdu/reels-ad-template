# Review: AI course ad

Signed-off render: v3 (1080x1920, 30 fps, 57.3 s). Before it: v2 (57.3 s, strict ad-safe layout) and v1 (64.2 s). This ad was made before the template existed; `config.mjs` and the scenes here rebuild v3 exactly.

## Creative calls

- **Cut.** 104 s of raw footage to 57.3 s: pauses between sentences, two flubs (source 0:33 and 1:16-1:22) and the off-script tail removed (v1), then pauses inside sentences trimmed to ~0.08 s (sentence ends keep ~0.14 s) and the speech sped up 1.08x with pitch kept (v2, on the person's request to tighten).
- **Look.** The reference's grammar (chalkboard, framed speaker card, red-highlight word captions, paper stickers, card <-> close-up changes), with our own drawings. The job scene flips each tile to an "AI took it" face instead of the reference's red X badges.
- **Layout.** v3 uses `layout: "full"` in `config.mjs`, after the person said the bottom was empty at all times: speaker card 1000x650 at y 200-850, headline y 876-974, board y 1010-1524, bottom ~20% left to the app UI with faint doodles. v2 was `"safe"` (card y 150-645, board y 807-1321, everything above Meta's bottom 35%); switching back is that one setting. TALL: plate y 280-464, stickers only around the plate, never on the face.
- **v3 changes from the second review.** Restored the dropped "والحين في عرض" caption; captions now leave with the scene's stickers instead of 0.3 s early; highlight boxes grow word by word; every scene's exit always plays after retiming; the guarantee is split: seal on the close-up (s14), then a 440 px seal with returning banknotes on the board (s14b); flipped job tiles stay recognisable (grey job + red AI badge); brighter, cooler footage grade; "يا أخي" and "سيّئ" in captions; plain captions over the CTA so the button is the only red.
- **Sound.** Voice at -15.1 LUFS, 42 bundled effects (whoosh on layout moves, pop/click/impact where a sticker lands). No music bed, on purpose: the reference has none either (its quietest 2% of audio sits at -62 dB and its quietest 10% at -41 dB, which a continuous bed would not allow; ours measures -52 / -39 dB). If one is wanted later, the catalog needs the HeyGen CLI (https://developers.heygen.com/cli) and `npx hyperframes auth login`.
- **How scenes stay in sync.** Scene files are authored against the v1 timing (`authored` in `config.mjs`, cue sheet `cues.txt`); the engine writes `window.RETIME` and `K.retime` drives each scene's timeline through it. Change `cuts` or `rate`, run `node ad.mjs build ai-course`, and graphics, captions and effects follow.

## Measured / looked at / not checked

- Measured (v3): `hyperframes check --safe-zone reels` 0 errors; loudness -15.1 LUFS, peak -1.0 dBFS; the render re-transcribes to the full script with no lost words; voice pitch unchanged by the speed-up (median 119.4 Hz before and after); no clicks at the cuts (cut points sit at -35 dB or lower).
- Looked at: every scene at hero moments, 1.5 fps sheets of the whole film, transition strips, phone-width sheet (v1), an independent frame-by-frame review of v1 against the reference whose notes drove v2.
- Not checked: nobody has listened to it. Caption wording comes from a transcript corrected by reading, not listening. "ومتأكد إنك أنت ما تحس" came back identical in six passes (two models, normal and slowed, short and long slices); "يا أخي" in four. No real Reels UI overlay was composited; safe zones are by coordinates.

## Weakest shots

- s10 (close-up, "عشان كذا"): only the plate for the first 1.2 s; the calendars sit in the band above the plate because his head leaves no side room.
- s15 (offer): six stickers on one board is the densest frame in the film.
- TALL scenes use the top 14% of the frame for supporting stickers (never for the caption).

## Warnings kept on purpose

- `outside_safe_zone` (Reels, bottom): with the full layout the lowest row of board labels sits below the strict 35% line on purpose (see Layout); `(left edge)` for the hero "50" in s16.
- `line_unread` on the closing lines: a false reading, the button and link row are on screen for the last 1.5-2.7 s.
- `composition_file_too_large`: s02 holds six job drawings twice (colour and grey faces).
- `text_below_floor`: tiny numerals on the calculator, calendars and banknotes are texture, not reading text.
- `contrast_aa_failure`: white "ChatGPT" on its brand teal.
- Labels that name objects without being spoken: "مطلوب", "النتيجة 0", "عرض خاص", "اختر خطتك", "مقعد فقط", "30 دقيقة", "المهام", "الإنتاجية".

## Sign-off

On 2026-12-04 the person approved v3 as the final ad, kept the 1.08x speed and the full layout.
