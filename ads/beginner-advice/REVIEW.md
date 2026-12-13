# Review: beginner-advice

Producer's notes for the lead. Written 2026-12-12. Nothing was rendered and nobody has heard the audio.

## State

- Film: 58.133 s (56.533 s of speech at rate 1.08, plus the 1.6 s end hold). 23 cuts, 18 scenes, 43 caption groups, 35 sounds.
- Picture locked 2026-12-12 (`lock.json`), before the graphics were written. `cuts` and `rate` have not changed since: the last build
  reports no change to the lock.
- Layout: `split` with `cutout: true`, two `anim` stretches (s03 3.0 s, s08 3.1 s: 6.1 s, 10.5% of the film; the first starts at 7.1 s, the
  last scene is split). No `grade` or `footage` block. `face: [940, 480]`, measured on 12 frames of the current 1920x1080 file.
- `node ad.mjs hf beginner-advice check --safe-zone reels`: **0 errors** on the final build. Warnings left, all expected:
  `GSAP target .vpop not found` x7 (the cutout files do not exist yet), `line_unread` on the closing button word, four `container_overflow`
  infos (portraits clipped by their own sticker on purpose).

## The script as it plays

| Scene | Film s | Line |
| --- | --- | --- |
| s01 | 0.0 | هذه أهم نصيحة أعطيها لكل الناس اللي يبون يبدؤون بـClaude وChatGPT وما يعرفون وش يسوون |
| s02 | 5.2 | أكبر مشكلة الناس تسألني: أبدأ في وش؟ |
| s03 | 7.1 | ChatGPT ولا Gemini ولا Claude؟ وبالأخير |
| s04 | 10.1 | ما يسوون شي، ولا يشتركون فيه ولا واحد، ولا حتى يستغلونه أقصى استفادة |
| s05 | 13.7 | شوف يا حبيبي، اشترك في برنامج واحد فقط واقعد معاه شهر |
| s06 | 17.8 | تعلّم هالبرنامج، تعلّم أساسيات هالبرنامج |
| s07 | 20.2 | حاول تنجز في هالبرنامج مهامك |
| s08 | 22.9 | مثلاً ChatGPT؟ خلاص استمر في ChatGPT، كمّل فيه |
| s09 | 26.0 | لأن أكبر عائق لك في تعلّم أدوات الذكاء الاصطناعي هو التشتت |
| s10 | 30.0 | وليس هل الأداة قوية أو لا، لأن الصراحة |
| s11 | 32.7 | ChatGPT، Gemini وClaude ترى تقريباً في نفس المستوى |
| s12 | 35.5 | اللي يفرق حاجات بسيطة، يمكن أنت ما تستعملها أو حتى ما تهمّك |
| s13 | 38.7 | لذلك أهم نصيحة أوصلها لك اليوم |
| s14 | 40.8 | اختار برنامج واحد فقط وادعس فيه وتعمّق فيه |
| s15 | 44.0 | وحرفياً سكّر إذنك عن البرامج الباقية وتحديثات الباقية |
| s16 | 47.6 | لأنها راح تشتتك أكثر من أنها تفيدك |
| s17 | 50.4 | وبالأخير حسابي هذا مخصص لك أنت، أنك تتعلم هذه الأدوات، تستفيد منها أقصى استفادة |
| s18 | 55.1 | تابعني وحياك الله (then the 1.6 s hold) |

## Creative calls

- **Takes.** The last complete take of each line is the one kept. Exception: "same level" uses take 1 for its opening (the only take that
  names all three tools) and take 2 for its ending, joined at a 60 ms dip at source 61.94. That join is in the middle of a sentence and is the
  cut most worth a listen.
- **Dropped.** The third "أهم نصيحة أوصلك إياها", takes 1 and 2 of "لأنها راح تشتتك", the first closing, and the tail of the distraction line
  ("ولا راح تقدر تنجز المهام ولا تستغل هذه الأدوات 100%"). The tail is a good line; it went for length (with it the film passes 60 s).
- **ChatGPT is the tool that stays** wherever the graphics keep one (s05, s14), because it is his own example in s08. The film does not say
  ChatGPT is the better tool, and s11 shows the three at the same level.
- **Captions** carry the brand names in Latin letters and never cross a layout move (the engine ends a group 0.14 s before a move it spans, so
  the groups were split there).
- **s01 runs 5.23 s**, over the 5 s guide. It is the hook, it is one sentence with no cut inside, and something lands in it every second.
- **s18 is a follow card**: the library's `cta-button` with the recap row and the hourglass off, the button word "تابعني", and his portrait with
  a "+" that becomes a tick when the button is pressed. No sign-up wording anywhere.
- **Sounds** are placed on landings only (35 in 58 s, about 9 in 10 s). Volumes follow the playbook's ranges. Nobody has heard them.

## B-roll (three moments, all public pages, nothing logged in)

| Scene | File | What shows | Note |
| --- | --- | --- | --- |
| s03 | `broll/chatgpt-home.png`, `gemini-home.png`, `claude-ask-section.png` | The three start screens as windows, one per name | Gemini is cropped to the centre of its page, so the promo photo of three people is out; a dog photo and bananas stay at the edge. The Claude picture is only 1000 px tall, so the lower part of its window is plain cream |
| s08 | `broll/chatgpt-home.png` | Full frame: the "ChatGPT" wordmark ringed, then a push to "Where should we begin?" and the box | The "Log in" buttons are outside the crop |
| s15 | `broll/gemini-home.png` | A window on the board with Gemini's own banner "Nano Banana 3 is here" | The headline is about 40 px tall in the frame: it reads as "a real update banner", the words are small |

The manifest records no source URLs for `broll/tools/`. The addresses in the window bars (`chatgpt.com`, `gemini.google.com`, `claude.com`) were
typed by me from what the pages are; `claude.com` for the Claude product page is my assumption.

## What was verified, and how

- **Cuts:** the joined audio of the cut was transcribed (large-v3-turbo) and every line of the script came back; slowed slices were
  transcribed for the doubtful spots. This was done before the lock; the cut has not changed since.
- **First frame:** eyes open at source 2.27 (the blink is at 2.40).
- **Every scene's hero moment was looked at** on snapshots of the final build, at film seconds: s01 0/1.4/3.7/5.0, s02 and s03 (three frames
  each), s04, s05 (review sheet), s06, s07, s08, s09 26.5/29.8, s10 31.2/31.7, s11 33.0/33.8/34.9/35.3, s12 seven frames, s13 five,
  s14 five, s15 seven, s16 six, s17 nine, s18 five.
- **Review sheets** (`snapshot --review`: 57 beats at phone width, 28 seams) were read in full once; the seams at the two layout moves
  around s03 were read at full size. Three scenes changed after that run (s03 crops, s10 labels removed, s18 header) and were looked at
  again one by one, not on a new sheet.
- **Timeline numbers** (`node ad.mjs timeline beginner-advice`): first landing 0.66 s, 11.7 landings in 10 s, longest stretch with none 2.5 s.
  It lists two things to look at: s01 at 5.23 s (above), and the caption `ChatGPT Gemini وClaude` at 41 letters; that line was looked at on
  the frame and fits.

## Not verified

- **Sound.** I cannot listen. Clipped words, the join at 61.94, breaths, the sound effects and the loudness are all unheard.
- **No render**, so no 1.5 fps sheet of a render, no transcription of a render, no loudness figure.
- **The cutout.** `assets/cut-fg.mp4` and `cut-hole.mp4` do not exist (the footage pass is the lead's). Every snapshot shows the split panel
  without his head above it, so whether his head covers the bottom of a graphic has not been seen. Graphics keep to authored y 986-1330.
- **No independent review** by a fresh pair of eyes (no subagents in this batch).

## Words kept on sense

Every word in the captions comes from the transcription model and my reading of it, not from a person's ear. The whole script came back
when the joined cut was transcribed. These are the spots where the model's text was unclear or where the spelling is my choice, so they
are the ones to check by ear:

| Scene | Caption has | What is known |
| --- | --- | --- |
| s04 | يستغلونه | Verb ending written on sense |
| s05 | شوف يا حبيبي | Confirmed on a slowed slice |
| s05 | واقعد معاه | Written as transcribed; the brief paraphrases this line as "اجلس معه شهر" |
| s10 | هل الأداة | The slowed slice gave "هل أدى / أداة"; it could also be "هالأداة" |
| s12 | اللي يفرق | Came back garbled ("للي فريك") at the mid-sentence join; written on sense, and the in-point was then moved one frame earlier |
| s13 | أوصلها لك | Written on sense |
| s14 | وادعس فيه | Dialect word, written as transcribed |
| s15 | وتحديثات الباقية | Written as transcribed; the slice 67.4-73.6 was checked to make sure "وحرفياً" belongs to this row |
| s16 | أكثر من أنها تفيدك | "من أنها" written on sense |

## Weakest shots

1. **s10** ("وليس هل الأداة قوية أو لا"): the dial is crossed out before he has named the tool, so the first half second is abstract.
2. **s13**: for the first 0.3 s only the beginner is on the board, at the left.
3. **s17**: four beats in 4.7 s (card, arrow, lessons, dial). It reads, but it is the densest scene.
4. **s12**: the three small things are small on purpose; at phone width the puzzle piece is the least clear.
5. **s15**: the real banner is English and small.

## Open questions for the owner

1. The film shows the real marks and start screens of ChatGPT, Gemini and Claude. Fine for an organic reel?
2. ChatGPT is the tool the graphics keep. Fine, or should the kept tool be neutral?
3. The dropped line "ولا راح تقدر تنجز المهام ولا تستغل هذه الأدوات 100%": back in (about 63 s) or out?
4. The follow card shows his drawn portrait and no account handle. Add the handle?
5. Cover frame: none chosen.

## Helper files in `work/` (not part of the ad)

`fill.py` (expands the logo and hand-cursor tokens in the scenes; already run, no tokens left), `look.sh` (snapshot crops), `bars.html` and
`person.html` (drawing snippets the scenes were assembled from).
