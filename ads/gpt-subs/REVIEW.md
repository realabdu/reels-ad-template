# Review: `gpt-subs` ("أي اشتراك ChatGPT تدفع فيه؟")

State: picture locked on 2026-12-12 (14 cuts, speed 1.08), 16 scenes written, 39 caption groups, film length 56.6 s (55.0 s of speech
plus a 1.6 s hold on the end card). Not rendered (the lead renders). `assets/cut-fg.mp4` and `cut-hole.mp4` do not exist yet, so nobody
has seen the film with his head cut out over the board. Nobody has listened to the audio and nobody has watched the film move: everything
below was judged from the transcripts, the check and still frames.

Two producers worked on this ad. The first chose the takes, locked the cut, wrote the shot plan and scenes s01 to s04, and was killed by
the machine's memory guard. The second (this file) wrote s05 to s16, the sound list, and this review. Where a statement is about the
first producer's work it says so.

## Creative calls

- **The real pricing page is the spine.** It is on screen six times: the row of plans (s03, full screen), the Go card struck out (s04),
  the Plus card's "Dots" and "Projects" lines (s07, s08, one window that stays across both), the Pro card's "Unlimited and faster image
  creation" (s10, full screen), the Pro card's "Up to SAR 2,150 in monthly API credits" (s11), and the top of the Plus card with
  "SAR 90 / month" at the verdict (s12). Each time a red chalk ring or underline lands on the exact word as he says it.
- **Three plan tickets carry the comparison.** Go sky, Plus mint, Pro lavender, in the page's order. Big in s02, s05, s12 and s13; as a
  tracker of three small tickets on the right rail in s04, s06 and s09 (a red pointer on the plan he is talking about); as one small
  ticket pinned to the corner of the real-page window in s07, s08, s10 and s11. Go carries a red X from s04, Plus a green tick from s02.
- **The answer is shown before it is said.** The tick lands on Plus on "أنصح" at 5.3 s. He says the verdict at 43 s, on the real price.
  A viewer who leaves at 20 s has seen Go crossed out and Plus ticked.
- **s07 and s08 use a wide strip of the card, not the whole card.** At full card size the feature lines would be about 20 px tall. The
  strip (952 px wide) shows one or two lines at about 45 px, which is readable on a phone.
- **s10 is in two halves.** His first clause ("usage limits are very high") has no single line on the card, so it is a drawn gauge under
  the real card top ("Pro · From SAR 430 / month"). The gauge leaves, the window pushes to the real "Unlimited" line for his second clause.
- **s06 names no models.** He says "the latest models" and names none. The chips on the shelf are faces without version numbers. The card
  texts ("GPT-6.3", "GPT-6 Astra") are not shown in this scene.
- **s12 was changed from the plan.** The plan had the avatar and people only, with the real card arriving at 3.0 s, which left the left
  half of the board empty for 2.5 s. The three tickets now stand there from the first frame and the real Plus card stamps over them.
- **s16 is built from the library's `cta-button`, re-laid.** The library's arrow points down at the bio, which in this format is his
  head. It is replaced by a small drawn bio card with a red ring round its link. The course tile and the gold seal sit on the right.
- **Layout.** `split` with `cutout: true`, two `anim` stretches (s03 4.86 s, s10 4.54 s: 9.4 s, 17 % of the film), neither in the first
  3 s, the last scene is not one. Captions `m: "card"`.
- **Library.** s15 is `zero-to-pro` whole (ChatGPT tile only, the Claude tile removed). s16 is from `cta-button`. New: s01, s02, s05, s06,
  s09, s13, s14. B-roll: s03, s04, s07, s08, s10, s11, s12. The hand cursor, the avatar, the Dot and the day-and-night clock are the
  drawings of the library and of `ads/dots-plus`.
- **Takes (first producer).** Dropped from the recording: "بقول لك في آخر المقطع" (a promise the film then keeps at 43 s without the
  tease), "Go لا تستعملها لأنها جداً سيئة" (the later "Go ما تصلح أبداً" is used), and "اللي هي جداً مهمة إذا أنت عندك شغل كثير وثقيل"
  after Projects.
- **Captions.** Two lines were wider than the card holds (36 and 33 letters) and were split: "يعطيك أحدث النماذج" / "من ChatGPT" and
  "وإذا كنت بتنطلق" / "في ChatGPT". The widest line is now 32 letters.

## Words on screen

Every word and number on screen is one he says, or is the real page. Drawn text: "ما تصلح" (s04), "ليش؟" (s06), "مساعد شخصي" (s07),
"أساسية" (s08), "24" and "ساعة" and "AI" (s09), "حدود الاستخدام" and "∞" (s10), "API" (s11), "القيمة" and "الجودة" (s13), "0" and "الصفر"
and "الاحتراف" (s15), "ضمان ذهبي" and "شيّك الرابط" (s16), the plan names Go, Plus, Pro, and the numerals 1 2 3 (s03 badges, s13 podium).
Two things he does not say:

- The window title "chatgpt.com/pricing" (s03, s10). The manifest says no capture shows the address bar; the address comes from the
  brief. It is the page's public address.
- The whole of each real line is visible, not only the ringed word: "Dots, your proactive assistant", "Projects, scheduled tasks, and
  custom GPTs", "Dots that can take on more", "Unlimited and faster image creation", "Maximum deep research", "Up to SAR 2,150 in monthly
  API credits to build your own apps and agents.****", "Expanded access", "Maximize your productivity", "From SAR 430 / month".

## What was measured

- **The check**, last run after every edit in this file's history: `node ad.mjs hf gpt-subs check --safe-zone reels` passed. Lint 0 errors
  0 warnings, Layout 0 issues across 9 samples, Motion 0, Contrast 27 of 27, Craft 0, Audio 0. Runtime 0 errors and 7 warnings, all seven
  the same "GSAP target .vpop not found" from the engine's own `index.html` (the cut-out layer that does not exist until the lead makes
  the cut-out files). One earlier run of the same check failed with "Page crashed" while the machine had under 2 GB free; the rerun passed.
- **Regions of the real page** (`broll/cards-row-en-sar.png`, 5700 x 3506): each was cropped with a grid and looked at before use. They
  are listed at the foot of `SHOTS.md`. Ring and underline positions were computed from the region and the window and then looked at on a
  still.
- **Pacing** (`node ad.mjs timeline`): 2.73 words a second, 3.54 s a scene, first landing at 0.34 s, 17.6 landings in 10 s, longest
  stretch with none 1.3 s (at 0:53, on the end card), 6.2 sounds in 10 s. All inside the range of the finished ads. One item is still listed:
  s11 is 5.59 s (see the weakest shots).
- **Face** (first producer): `face: [985, 470]`, measured on twelve frames of the 1920 x 1080 file. Not re-measured.
- **Cut edges** (first producer): chosen from three transcription passes and sound-level files in `work/`. Not re-measured and not
  changed. No word is known to be clipped; nobody has checked by ear.

## What was looked at

- The hero moment of every scene on stills, s05 to s16 as they were written, and again after each fix. s01 to s04 on the first producer's
  sheets and on new stills after the two small edits to s02 and s04.
- The seam between s07 and s08 (the window must not jump): one still at 22.56 s, no jump.
- The three phone review sheets of the whole film (`work/snap/review/review-phone-1..3.jpg`), after the sound list was added.
- Ten more stills after the last fixes: 5.6, 13.3, 19.45, 29.0, 31.3, 34.15, 36.35, 48.4, 49.25 and 54.0 s (`work/snap/fix`, `fix2`).

## What nobody checked

- **The audio, by ear.** No transcription was run by the second producer (the machine's memory). The words below were kept on sense.
- **The film in motion.** No render, no preview. Timing was judged from the cue sheet and from stills at the beat times.
- **The cut-out.** The board was authored so that everything read sits in y 986 to 1330 and the lower centre stays clear, but no frame
  has been seen with his head over it. Three places come closest: the foot of the podium in s13 (to y 1352, x 96 to 716, no text), the Dot
  in s07 (to y 1415 at x 100 to 332, no text), and s15, a library scene whose stairs fill the board (its words are above y 1330).
- **The `review-beats` and `review-seam` sheets** in `work/snap/review/` were made but not read; the phone sheets and the stills above
  were read instead.
- **The sound levels** of the effects against his voice.

## Words kept on sense

The three passes in `work/` (`cut.txt`, `slices.txt`, `slices-slow.txt`) disagree on these, or all heard something else:

| In the captions | Heard as | Why kept |
| --- | --- | --- |
| خواص (s08) | "خلاص" twice, "خواص" once | "features I consider essential" is the only reading that makes a sentence |
| المساعد الشخصي (s07) | "المساعدة الشخصية" in all three | he continues "اللي هو Dots" (masculine); the page says "assistant" |
| الـ API (s11) | "API", "الAI", "ABI" | "for technical people" and the page's "API credits" |
| Dots, الـ Projects | "Dot" / "دوتس", "البروجيكت" / "البروجكتس" | the page's spellings |
| Pro | "Bro" in one pass, twice | the plan's name |
| أنصح فيها (s02) | "فيه" in all three | agrees with "الباقة"; a one-letter difference |
| رحت (s03) | "رحصت", "رح" | "if you went to the page" |
| تعتبر (s13), جهزت (s14), تأخذك (s15), شيّك (s16) | "تتبر", "جهس", "تخذك" / "تاخذك", "شايك" / "شيك" | the only real words near them |

## Weakest shots

1. **s11 (5.59 s)** is the longest scene and over the 5 s guide. It has six landings (ticket, ring, gift, underline and code window,
   arrow, developer), so it does not stand still, but it is the densest board in the film. Splitting it at "اللي هو خاص للتقنيين" would
   leave a 1.46 s scene, which is why it was left whole.
2. **s14**: the wrapped course card is fully in for under half a second before the scene ends. It reads as "something arrives", not as a course.
   s15 and s16 then show the course properly.
3. **s12**: the green tick after the price ring is up for about 0.4 s before the scene's exit. The ring on "SAR 90" is the beat that
   matters and it has about 0.5 s before the exit.
4. **s06**: the model chips are generic by design (no names said). It is the least specific board in the film.
5. **s15** is the library scene as it is. Depending on where his head sits, the lower steps of the stairs may be behind it.

## Questions for the owner

1. **"2000 ريال هدية" against the page.** The Pro card says "Up to SAR 2,150 in monthly API credits". The comparison table on the same
   page says "SAR 430 with Pro 100, SAR 900 with Pro 200, or SAR 2,150 with Pro 500", and the footnote says activation and eligibility
   requirements apply. So the roughly 2000 riyals belongs to the highest Pro tier, not to the SAR 430 one, and s10 shows "From SAR 430"
   five seconds earlier. The film shows the page's own line with "Up to" visible and rings "SAR 2,150" while he says "2000". Is that
   acceptable, or should the line be re-recorded or cut?
2. **"Pro" is "From SAR 430"**, with three usage tiers. He gives no Pro price; the film shows the page's "From SAR 430 / month" in s03
   and s10. Fine as it is?
3. **"أحدث النماذج" for Plus and Pro.** The cards name different models for each plan (Plus "Advanced reasoning models with GPT-6.3",
   Pro "Pro reasoning powered by GPT-6 Astra") and the Free card names "GPT-6". The film shows no model names. His claim, his call.
4. **Projects.** The cards list Projects from Plus up, but the page's comparison table ticks Projects on all four plans. The film shows
   the real Plus line and does not say Projects is Plus only; his sentence could still be heard that way.
5. **"لا نهائي".** The page's footnote: "Unlimited subject to abuse guardrails." And for Dots on Plus: "Dots include extended usage for a
   limited time." Neither footnote is on screen.
6. **Other companies' marks.** The ChatGPT mark (s01, s06, s14, s15, s16) and OpenAI's pricing page are on screen throughout. This is
   planned as an organic reel; if it is ever boosted as a paid placement, that needs a decision.
7. **The cover.** The first frame is made to be one (the wallet with notes flying and the ChatGPT subscription card). An alternative is
   2.9 s into s02 (film 5.3 s): the three tickets with the tick on Plus, which gives the answer away.
8. **The dropped tease** "بقول لك في آخر المقطع" (first producer's call): keep it out?
