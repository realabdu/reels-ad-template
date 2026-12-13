# Review: `start-over` ("لو ببدأ من الصفر: 3 أشياء من أول يوم")

State: picture locked (49.167 s of speech, 17 cuts, speed 1.08), 16 scenes written, film length 50.767 s. Not rendered (the lead renders).
Nobody has listened to the audio and nobody has watched the film move: everything below was judged from the two transcripts, sound-level
measurements and still frames.

## Creative calls

- **The film is a checklist.** A dark pill with 1, 2, 3 sits at the top right of the graphics from s03 to s13, in the same place in SPLIT
  and in ANIM. The number being explained is red and bigger, a finished one is green with a tick. It changes on the words "الأول", "2"
  and "3"; after "كتاباتي" all three are ticked and it leaves. With the sound off the three parts can still be followed.
- **Each thing shows its actual step, full screen (ANIM), once.**
  1. s04: ChatGPT's own start screen (real capture, public and logged out) with a weekly task typed into the box, the cursor on send,
     then a finished report with a tick.
  2. s08: the project, drawn: an open folder named "شغلي", three work files dropping in, the assistant's bubble named "السياق" filling
     with the same three files.
  3. s11: a page of text wearing the red AI badge; the pen strikes out three tell-tale habits in red and an ordinary line is written in
     their place.
- **No credentials beat.** He states none in this recording, so none is shown. The expert feel comes from the checklist and the real steps.
- **Hook.** First clause from take 1 (2.5-5.27, he looks into the camera from the first frame), second clause from take 2 (11.9-14.6,
  the only complete one, three fingers up). In take 2 he looks down at his notes for the first half second, which is why its first clause
  is not used.
- **Thing 1.** "الشي الأول رح أختار مهمة تتكرر بشكل أسبوعي في دوامي وبجرب أسويها بـChatGPT وأشوف النتائج" (18.6-26.3), then its reason
  "والفكرة هنا أنك تتعلم على الأداة شوي شوي، كل أسبوع تضيف مهمة أو مهمتين في شغلك" (36.8-42.7). See the first open question.
- **Thing 2 and thing 3** are the last complete take of each (98.1-107.9 and 117.6-133.5). Dropped: "ثاني شي ... أتمتها بشكل يومي
  باستعمال Claude" (67.4-77.2, a different second thing), two earlier takes of 2, and "رقم 3 رح أشبك البلغينز على ChatGPT" (110.5-116.4,
  a different third thing).
- **Close.** The last take (152.0 on). Of the two "الرابط في البيو" the first (159.2-160.2) is dropped, so the order is: the course, its
  gold guarantee, the link, the goodbye.
- **Layout.** `split` with `cutout: true` throughout, three `anim` stretches of 3.3 s, 3.3 s and 3.4 s (10.1 s, 20 % of the film), none
  in the first 3 s, the last scene is not one. Captions `m: "card"`.
- **Sister reel.** The Unslop cartridge, the page with the AI badge, the pen and the drawing of his face are copied from `ads/unslop`
  (its s02 and s05), so the skill looks the same in both films. s12 uses the choreography of its s02, s13 the layout of its s05.
- **Library.** s01 is `zero-to-pro` (a briefcase named "شغلي" in place of the trophy; the stairs and the "0 الصفر" sign are on the first
  frame, as the cover). s14 is `plug-in-tools` (no name tag, no names on the tiles, a graduation cap on "بتتعلم", ticks on "إنجاز المهام").
  s15 and s16 use the course card and the gold seal of `guarantee`. `cta-button` was not used: its button sits in the bottom centre,
  where the head is in this format, so the end card is new.

## Things on screen that he does not say (please confirm or change)

- **s04: the example task.** He says "a task that repeats weekly". The typed sentence "اكتب لي التقرير الأسبوعي" and the report page
  (s03, s04, s06) are my illustration of it. Nothing was sent to ChatGPT: the result card is a drawing, not a real answer.
- **s07: the proof line.** The real line "Projects, scheduled tasks, and custom GPTs" is from the Plus card of ChatGPT's public pricing
  page (`broll/pricing/line-plus-projects.png`, copied into the ad). It shows that Projects is a real feature; it also implies the Plus
  plan, which he does not mention. Claude's Projects are represented only by Claude's mark.
- **s14: three marks** (ChatGPT, Claude, Gemini) stand for "الذكاء الاصطناعي". He never names Gemini in this film. The names were removed
  from the tiles; the Gemini mark is still there.
- **s11: the three habits** (a long dash, a stock line, a list of three) are the sister reel's; he does not list them here.
- English on screen is only what real pages show ("What are you working on?", the pricing line) and "AI", "Unslop", "ChatGPT".

## What was measured

- Cut points: `silencedetect` at -32 dB over the whole file and a 40 ms loudness profile around every in and out point. Every in point
  sits about 0.06 s before the first sound of its word.
- Whisper's word times were corrected where it attaches a word to the far side of a pause ("لو" at 9.05, "وإذا" at 152.0).
- `face: [955, 460]`, on frames at 2.5, 20, 40, 100, 125 and 163 s of the current 1920 x 1080 `talk.mp4`. No grade, no footage block.
- `node ad.mjs timeline start-over`: 50.767 s, 2.75 words a second, 2.89 s a shot, 3.17 s a scene, longest scene s14 at 4.46 s,
  first landing at 0.56 s, longest stretch with no landing 1 s, 8.9 sounds in 10 s. Nothing listed under "to look at".
- `node ad.mjs hf start-over check --safe-zone reels` on the final state: **0 errors**. Layout 0 issues, motion 0, contrast 15 of 15,
  craft 0, audio 0. The 10 runtime warnings are the engine's own "GSAP target .vpop not found" console lines, not from the scenes.
  The check's browser page crashed twice ("Page crashed") while other jobs held most of the machine's memory; the same command
  passed when run again, with no change in between.
- After the lock only captions, scenes and sounds changed. `cuts` and `rate` are as locked.

## What was looked at

- `hf snapshot --review`: the three phone sheets (45 beats at 360 px) and eight of the 23 seam sheets (the hook splice at 2.57 s, 5.1,
  12.03, 14.39, 17.4, 36.8, 39.7 and 47.27 s).
- The hero moments of every scene at full size, two to seven frames a scene (the frame each word lands on).
- Found and fixed from the frames: the ChatGPT window cut a chip in half (s04); the pricing line was too small (s07, now about 38 px);
  the three files were drawn outside the folder (s08); the red strikes were gone too fast (s11, each now holds 0.3 s); the page left a
  third of the board empty (s12); his face drew as a black shape (s09, s16); "شغلي" was on screen 0.37 s (s09, now about 0.5 s, it comes a little ahead of its word); the caption
  "في ChatGPT أو Claude" was 33 letters wide (now two groups).

## What nobody checked

- **The audio, by ear.** Clipped words, breaths at the joins, whether the two halves of the hook sound like one sentence.
- **Motion.** Only still frames were looked at; no preview was run and nothing was rendered.
- **The cutout.** `assets/cut-fg.mp4` and `cut-hole.mp4` do not exist yet (`node ad.mjs footage start-over cutout` is the lead's), so every
  frame was seen with his head inside the panel. In these frames his hair is about 100 px below the top of the panel, far from the graphics.
- **The sounds.** 44 effects are placed on visible landings; none was heard.
- 15 of the 23 seam sheets.
- A sealed viewer: nobody who had not read the script has watched it.

## Words kept on sense (the transcripts disagree or are wrong)

| In the film | Heard by whisper | Why kept |
| --- | --- | --- |
| هذي ثلاث أشياء | حدي / هذه | opening of the sentence |
| وأشوف النتائج | النتاج (pass 2) | pass 1 has النتائج |
| أشرح له مين أنا أو وش شغلي | لمن أنا أو الشغلي (three passes) | the sense of the sentence; the least certain line |
| Unslop | أنسلوب | the brief names the skill |
| إيميلاتي الرسمية | عميلاتي (pass 1) | pass 2 and the brief |
| وإذا كنت بتتعلم | بيعلم / بيعلمك | the sense; second least certain |
| يفيدك في وظيفتك | يفيدك ويفدك / فضيفتك / في ضئيفتك | a slowed slice gave "في" + a word ending "ـيفتك" |
| جهزت لكم | جهز / جهس لكم | the sense |
| الذكاء الاصطناعي | ذكاء | the article is swallowed |
| البيو | البايو (pass 2) | spelling only |

Whisper was run again only on three slices of 3 to 6 s (large-v3-turbo, under the shared lock, one at a time).

## Weakest shots

1. **The hook splice (2.57 s).** His head jumps right and his hand comes up between the two clauses. It is marked as a major cut, so the
   engine covers it with a move, but it is the join most likely to be felt.
2. **s16, first half second.** He points down across his face as he says "الرابط في البيو". It is his gesture, in the only kept take.
3. **s06.** The task rows are 44 px high: clear as shapes, small as drawings.
4. **s10.** Only the cartridge and its name tag; the right third under the tracker is empty.
5. **s16.** The waving hand reads as a raised palm in a still; it depends on the motion.
6. **s04 to s08.** Two real moments only (the start screen, the pricing line). The Projects screen itself is drawn.

## Open questions

1. **Thing 1, which take?** Used: the first complete statement plus the reason. He later says the statement again, more fluently:
   "رقم واحد، رح أختار مهمة تتكرر في شغلي بشكل أسبوعي وأجرب أنجزها باستعمال ChatGPT أو حتى Claude" (52.8-60.0). It matches "رقم 2" and
   "رقم 3" better, but it comes after the reason in the recording and the engine plays the source in order, so using it means losing
   "والفكرة هنا أنك تتعلم على الأداة شوي شوي ..." (or borrowing the line, which changes `talk.mp4`). I kept the reason because it is the
   idea of the first thing. As it stands the film says "الشي الأول", then "رقم 2", "رقم 3".
2. **The hook splice**: keep it, or use take 2 whole (his eyes are down for the first half second)?
3. **The example task** in s03, s04 and s06 (a weekly report): is that the task he wants shown?
4. **The pricing line in s07**: fine as the proof that Projects exists, or does it say "Plus" too loudly?
5. **Gemini's mark in s14**: keep three assistants, or only ChatGPT and Claude?
6. Length is 50.8 s at speed 1.08, inside the 35 to 60 s the brief asks for. Nothing was cut for time.
