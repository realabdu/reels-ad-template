// "نصيحة للمبتدئين: برنامج واحد فقط" organic reel. Every time below is a SOURCE second of assets/talk.mp4.
// Build: node ad.mjs build beginner-advice      (how to finish an ad: .claude/skills/make-ad/SKILL.md)
const H = 1; // caption highlight flag: ["word", 12.3, H]
export default {
  source: "/home/abdu/Downloads/Abdullah Mosaibah/advice for beginners.mp4",
  lang: "ar",
  size: [2560, 1440], // talk.mp4 pixels (the graded, cleaned footage)
  face: [1273, 679], // the nose, median over the cut seconds (work/face.json)
  footage: { backdrop: "library-depth" }, // how talk.mp4 is made: graded in DaVinci Resolve (project "Reels Ads", timeline beginner-advice, CDL slope 1.17, offset -0.166 -0.154 -0.1515, saturation 1.24) to ~/Videos/reels-ads/beginner-advice-graded.mov, then: node ad.mjs footage beginner-advice
  layout: "full", // "full" fills the frame; "safe" keeps everything above Meta's bottom 35%
  rate: 1.08, // speech speed-up, pitch kept (1 = as recorded)
  endHold: 1.6, // the follow card stays up after "وحياك الله": one more press of the button, then stillness

  // What plays: [in, out, major]. One take of every line. Dropped: "أهم نصيحة أوصلك إياها" (23.8-25.5, the third time he says it),
  // the second "same level" take (58.4-61.9, it names two tools; the first names all three) except its ending "اللي يفرق ...",
  // takes 1 and 2 of "لأنها راح تشتتك" (80.6-93.5), the tail of take 3 (99.3-103.3, "وراح تقدر تنجز المهام ... 100%"),
  // and the first closing (104.8-112.8).
  // The cut the scene files were written against (frozen when the dead air was taken out: engine/tighten.py). The engine retimes the scenes from it.
  authored: { rate: 1.08, cuts: [[2.27, 7.93, 1], [11.7, 16.18, 1], [16.39, 17.24, 1], [17.71, 21.87], [22.94, 23.57], [25.86, 29.38, 1], [29.7, 34.49, 1], [34.64, 35.26], [35.45, 35.95, 1], [36.22, 38.47], [38.76, 39.37], [44.3, 50.72, 1], [51.67, 52.54, 1], [52.65, 54.13], [54.28, 55.8], [61.94, 65.32, 1], [67.48, 71.69, 1], [71.95, 73.47], [76.64, 80.57, 1], [95.9, 98.89, 1], [116.46, 120.83, 1], [120.99, 121.74], [123.29, 124.82, 1]] },
  cuts: [
    [2.42, 7.91, 1], // هذه أهم نصيحة أعطيها لكل الناس اللي يبون يبدؤون بـClaude وChatGPT وما يعرفون وش يسوون
    [11.75, 16.17, 1], // أكبر مشكلة الناس تسألني أبدأ في وش ChatGPT ولا Gemini ولا Claude
    [16.42, 17.18, 1], // وبالأخير
    [17.74, 21.84], // ما يسوون شي ولا يشتركون فيه ولا واحد ولا حتى يستغلونه أقصى استفادة، شوف
    [22.97, 23.56], // يا حبيبي
    [25.89, 27.762, 1], // اشترك في برنامج واحد فقط واقعد معاه شهر
    [28.062, 29.34], // (a pause taken out before this)
    [29.72, 32.422, 1], // تعلّم هالبرنامج، تعلّم أساسيات هالبرنامج، حاول تنجز في هالبرنامج
    [32.652, 34.48], // (a pause taken out before this)
    [34.66, 35.18], // مهامك
    [35.46, 35.88, 1], // مثلاً
    [36.24, 38.45], // ChatGPT؟ خلاص استمر في ChatGPT
    [38.78, 39.33], // كمّل فيه
    [44.5, 50.68, 1], // لأن أكبر عائق لك في تعلّم أدوات الذكاء الاصطناعي هو التشتت وليس هل الأداة قوية أو لا
    [51.69, 52.53, 1], // الصراحة
    [52.67, 54.11], // ChatGPT Gemini وClaude
    [54.3, 55.73], // ترى تقريباً في نفس المستوى
    [61.94, 64.162, 1], // اللي يفرق حاجات بسيطة يمكن أنت ما تستعملها أو حتى ما تهمك   (from the second take: starts in the 60 ms dip after "تقريباً")
    [64.372, 65.3], // (a pause taken out before this)
    [67.5, 71.68, 1], // لذلك أهم نصيحة أوصلها لك اليوم: اختار برنامج واحد فقط
    [71.97, 73.43], // وادعس فيه وتعمّق فيه
    [76.66, 80.57, 1], // وحرفياً سكّر إذنك عن البرامج الباقية وتحديثات الباقية
    [95.93, 98.82, 1], // لأنها راح تشتتك أكثر من أنها تفيدك
    [116.49, 120.74, 1], // وبالأخير حسابي هذا مخصص لك أنت أنك تتعلم هذه الأدوات تستفيد منها
    [121.0, 121.71], // أقصى استفادة
    [123.5, 124.7, 1], // تابعني وحياك الله
  ],

  // Footage layout by source second: ["split", t, faceX] = graphics on the top half, the speaker on the bottom half with no frame,
  // ["anim", t] = full-screen graphics, no speaker (the real screens: the three tools he is asked about, the one he stays with)
  modes: [["split", 2.27, 1270], ["anim", 13.76], ["split", 17.71, 1227], ["anim", 35.45], ["split", 44.3, 1286]],
  cutout: true, // his head stands above the split panel: node ad.mjs footage beginner-advice cutout

  // Graphic scenes (compositions/<id>.html), by the source second each starts on. One idea per scene.
  scenes: [
    ["s01", 2.27], ["s02", 11.7], ["s03", 13.76], ["s04", 17.71], ["s05", 21.5], ["s06", 29.7], ["s07", 32.3], ["s08", 35.45], ["s09", 44.3],
    ["s10", 48.68], ["s11", 52.65], ["s12", 61.94], ["s13", 67.48], ["s14", 69.82], ["s15", 76.64], ["s16", 95.9], ["s17", 116.46], ["s18", 123.29],
  ],

  // The film's parts (only the timeline view reads them). hook: the advice for people who want to start and do not know how ·
  // problem: they ask which tool, and end up using none · advice: one tool, one month · why: the obstacle is distraction, the tools are level ·
  // recap: pick one, go deep, close your ears to the rest · ask: follow
  parts: [["hook", 2.27], ["problem", 11.7], ["advice", 21.5], ["why", 44.3], ["recap", 67.48], ["ask", 116.46]],

  // Captions: lines of [word, source second, H?].
  caps: [
    { m: "card", l: [[["هذه", 2.44], ["أهم", 2.6, H], ["نصيحة", 2.97, H], ["أعطيها", 3.49]]] },
    { m: "card", l: [[["لكل", 3.99], ["الناس", 4.33], ["اللي", 4.81], ["يبون", 4.95], ["يبدؤون", 5.15]]] },
    { m: "card", l: [[["بـClaude", 5.57, H], ["وChatGPT", 5.97, H]]] },
    { m: "card", l: [[["وما", 6.77], ["يعرفون", 6.97], ["وش", 7.31, H], ["يسوون", 7.47, H]]] },
    { m: "card", l: [[["أكبر", 11.76], ["مشكلة", 11.99, H], ["الناس", 12.45], ["تسألني", 12.69]]] },
    { m: "card", l: [[["أبدأ", 13.17], ["في", 13.53, H], ["وش؟", 13.65, H]]] },
    { m: "card", l: [[["ChatGPT", 13.83, H], ["ولا", 14.65], ["Gemini", 14.87, H]]] }, // a group never crosses a layout move: it would leave with it
    { m: "card", l: [[["ولا", 15.35], ["Claude", 15.63, H], ["وبالأخير", 16.45]]] },
    { m: "card", l: [[["ما", 17.75, H], ["يسوون", 17.82, H], ["شي", 18.12, H], ["ولا", 18.26], ["يشتركون", 18.58], ["فيه", 18.96]]] },
    { m: "card", l: [[["ولا", 19.2, H], ["واحد", 19.32, H]]] },
    { m: "card", l: [[["ولا", 19.66], ["حتى", 19.88], ["يستغلونه", 20.24], ["أقصى", 20.98], ["استفادة", 21.1]]] },
    { m: "card", l: [[["شوف", 21.56], ["يا", 23.0], ["حبيبي", 23.15]]] },
    { m: "card", l: [[["اشترك", 25.93], ["في", 26.25], ["برنامج", 26.39, H], ["واحد", 26.93, H], ["فقط", 27.25, H]]] },
    { m: "card", l: [[["واقعد", 28.09], ["معاه", 28.45], ["شهر", 28.95, H]]] },
    { m: "card", l: [[["تعلّم", 29.76, H], ["هالبرنامج", 29.95]]] },
    { m: "card", l: [[["تعلّم", 30.59], ["أساسيات", 31.13, H], ["هالبرنامج", 31.63]]] },
    { m: "card", l: [[["حاول", 32.37], ["تنجز", 32.97], ["في", 33.35], ["هالبرنامج", 33.47], ["مهامك", 34.69, H]]] },
    { m: "card", l: [[["مثلاً", 35.5], ["ChatGPT؟", 36.28, H]]] },
    { m: "card", l: [[["خلاص", 36.75], ["استمر", 37.21, H], ["في", 37.55], ["ChatGPT", 37.69]]] },
    { m: "card", l: [[["كمّل", 38.82], ["فيه", 39.01]]] },
    { m: "card", l: [[["لأن", 44.52], ["أكبر", 44.67, H], ["عائق", 45.25, H], ["لك", 45.71]]] },
    { m: "card", l: [[["في", 46.05], ["تعلّم", 46.13], ["أدوات", 46.47], ["الذكاء", 46.75], ["الاصطناعي", 47.13]]] },
    { m: "card", l: [[["هو", 47.77], ["التشتت", 48.05, H]]] },
    { m: "card", l: [[["وليس", 48.73], ["هل", 49.43], ["الأداة", 49.6], ["قوية", 49.87, H], ["أو", 50.25, H], ["لا", 50.43, H]]] },
    { m: "card", l: [[["لأن", 50.59], ["الصراحة", 51.73]]] },
    { m: "card", l: [[["ChatGPT", 52.7], ["Gemini", 53.24], ["وClaude", 53.54]]] },
    { m: "card", l: [[["ترى", 54.34], ["تقريباً", 54.5], ["في", 54.8], ["نفس", 54.94, H], ["المستوى", 55.16, H]]] },
    { m: "card", l: [[["اللي", 61.98], ["يفرق", 62.08], ["حاجات", 62.28, H], ["بسيطة", 62.5, H]]] },
    { m: "card", l: [[["يمكن", 63.19], ["أنت", 63.3], ["ما", 63.5, H], ["تستعملها", 63.6, H]]] },
    { m: "card", l: [[["أو", 64.04], ["حتى", 64.46], ["ما", 64.68], ["تهمّك", 64.8]]] },
    { m: "card", l: [[["لذلك", 67.54], ["أهم", 67.86, H], ["نصيحة", 68.16, H], ["أوصلها", 68.72], ["لك", 69.16], ["اليوم", 69.28]]] },
    { m: "card", l: [[["اختار", 69.88], ["برنامج", 70.28, H], ["واحد", 70.8, H], ["فقط", 71.14, H]]] },
    { m: "card", l: [[["وادعس", 72.0], ["فيه", 72.32], ["وتعمّق", 72.54, H], ["فيه", 73.17]]] },
    { m: "card", l: [[["وحرفياً", 76.69], ["سكّر", 77.02, H], ["إذنك", 77.65, H]]] },
    { m: "card", l: [[["عن", 78.22], ["البرامج", 78.36], ["الباقية", 78.82]]] },
    { m: "card", l: [[["وتحديثات", 79.26, H], ["الباقية", 79.82]]] },
    { m: "card", l: [[["لأنها", 95.96], ["راح", 96.33], ["تشتتك", 96.65, H]]] },
    { m: "card", l: [[["أكثر", 97.25], ["من", 97.8], ["أنها", 97.95], ["تفيدك", 98.25]]] },
    { m: "card", l: [[["وبالأخير", 116.52], ["حسابي", 116.96, H], ["هذا", 117.34]]] },
    { m: "card", l: [[["مخصص", 117.5], ["لك", 118.08, H], ["أنت", 118.26, H]]] },
    { m: "card", l: [[["أنك", 118.64], ["تتعلم", 118.82], ["هذه", 119.28], ["الأدوات", 119.44]]] },
    { m: "card", l: [[["تستفيد", 119.82], ["منها", 120.3], ["أقصى", 121.04], ["استفادة", 121.18]]] },
    { m: "card", l: [[["تابعني", 123.35], ["وحياك", 123.91], ["الله", 124.39]]] },
  ],

  // Sound effects: [file, scene, second inside the scene, volume], only where a sticker visibly lands.
  // Files: pop, click-soft, impact, ping. The whoosh on every layout move is added by the engine.
  sfx: [
    ["pop", "s01", 0.66, 0.3], // the note "أهم نصيحة" stamps
    ["click-soft", "s01", 3.04, 0.4], // Claude lights
    ["click-soft", "s01", 3.41, 0.4], // ChatGPT lights
    ["pop", "s02", 0.86, 0.28], // the question bubble
    ...[0.02, 0.97, 1.67].map((t) => ["pop", "s03", t, 0.24]), // the three real windows, each on its name
    ...[1.16, 1.33, 1.49].map((t) => ["click-soft", "s04", t, 0.36]), // a red X on each subscription card
    ["click-soft", "s05", 1.01, 0.45], // the hand presses one tool
    ["impact", "s05", 1.93, 0.28], // the red 1: the advice
    ...[1.0, 1.12, 1.24].map((t) => ["pop", "s06", t, 0.22]), // the three basics
    ...[1.02, 1.48, 1.94].map((t) => ["click-soft", "s07", t, 0.36]), // each task ticked
    ["click-soft", "s08", 1.37, 0.45], // the hand presses the prompt box
    ["ping", "s08", 2.6, 0.45], // the green tick: stay with it
    ["impact", "s09", 0.88, 0.28], // the barrier drops
    ["pop", "s09", 2.22, 0.22], // the tools on the far side of it
    ["pop", "s09", 3.47, 0.3], // its name: التشتت
    ["pop", "s10", 0.78, 0.26], // the tool
    ["click-soft", "s10", 1.5, 0.36], // the needle falls back
    ...[0.02, 0.5, 0.78].map((t) => ["pop", "s11", t, 0.22]), // the three bars
    ["pop", "s11", 2.19, 0.3], // about equal
    ...[0.32, 0.52, 0.7].map((t) => ["pop", "s12", t, 0.22]), // three small things
    ["pop", "s13", 0.46, 0.3], // the note comes back
    ["click-soft", "s13", 1.64, 0.4], // the calendar leaf flips
    ["click-soft", "s14", 0.43, 0.45], // the hand picks one
    ["pop", "s14", 1.02, 0.28], // the red 1
    ["impact", "s14", 1.86, 0.28], // the foot floors the pedal
    ["click-soft", "s15", 0.96, 0.45], // the ear-muffs clamp
    ["pop", "s15", 2.76, 0.28], // the bell on the real update banner
    ...[0.74, 0.9, 1.06].map((t) => ["click-soft", "s16", t, 0.34]), // each bell lands in the pan
    ["pop", "s16", 2.18, 0.24], // the one small bulb
    ["pop", "s17", 0.58, 0.28], // حسابي
    ...[2.16, 2.44, 2.72].map((t) => ["pop", "s17", t, 0.22]), // the three lessons
    ["ping", "s17", 4.18, 0.45], // the needle reaches the top
    ["pop", "s18", 0.09, 0.3], // the follow button
    ["click-soft", "s18", 0.58, 0.5], // pressed
    ["pop", "s18", 1.01, 0.26], // the arrow
  ],
};
