// "لو ببدأ من الصفر: 3 أشياء من أول يوم" organic reel. Every time below is a SOURCE second of assets/talk.mp4.
// Edit this file, then: node ad.mjs build start-over      (how to finish the ad: .claude/skills/make-ad/SKILL.md)
const H = 1; // caption highlight flag: ["word", 12.3, H]
export default {
  source: "/home/abdu/Downloads/Abdullah Mosaibah/3 advices if i were to start over.mp4",
  lang: "ar",
  size: [2560, 1440], // talk.mp4 pixels (the graded, cleaned footage)
  face: [1306, 667], // the nose, median over the cut seconds (work/face.json)
  footage: { backdrop: "study-depth" }, // how talk.mp4 is made: graded in DaVinci Resolve (project "Reels Ads", timeline start-over, CDL slope 1.17, offset -0.166 -0.154 -0.1515, saturation 1.24) to ~/Videos/reels-ads/start-over-graded.mov, then: node ad.mjs footage start-over
  layout: "full", // "full" fills the frame; "safe" keeps everything above Meta's bottom 35%
  rate: 1.08, // speech speed-up, pitch kept (1 = as recorded)
  endHold: 1.6, // seconds the last frame stays up after the speech, so the closing card can be read

  // What plays: [in, out, major]. Three numbered things, one take of each.
  // Hook: the first clause is take 1 (2.5-5.27: he looks into the camera from the first frame; in take 2 he reads off his notes for the first
  //   half second), the second clause is take 2 (11.9-14.6, the only complete one, with three fingers up on "ثلاث أشياء").
  // 1: "الشي الأول ..." (18.6-26.3) and its reason "والفكرة هنا ..." (36.8-42.7, the complete take; 32.7-35.7 is the abandoned one).
  //   Dropped: the two later takes of the statement alone, "رقم واحد رح أختار مهمة ..." (47.7-51.1 abandoned, 52.8-60.0 complete,
  //   "... باستعمال ChatGPT أو حتى Claude"): the engine plays the source in order, so that take cannot be followed by the reason he gave before it.
  // Dropped alternatives: "ثاني شي ... أتمتها بشكل يومي باستعمال Claude، افتح إيميلي وعطيني ملخص" (67.4-77.2),
  //   two earlier takes of 2 (85.9-88.7, 89.7-96.2), "رقم 3 رح أشبك البلغينز على ChatGPT" (110.5-116.4).
  // Close: the last take (152.0 on); the first one (145.3-149.7) and the first of the two "الرابط في البيو" (159.2-160.2) are dropped.
  // The cut the scene files were written against (frozen when the dead air was taken out: engine/tighten.py). The engine retimes the scenes from it.
  authored: { rate: 1.08, cuts: [[2.5, 5.274, 1], [11.905, 14.627, 1], [18.639, 25.034, 1], [25.187, 26.26], [36.799, 41.903, 1], [42.038, 42.729], [98.114, 107.934, 1], [117.56, 118.667, 1], [119.86, 128.533], [128.694, 130.022], [130.17, 131.829], [131.996, 133.452], [151.944, 156.75, 1], [156.953, 159.011], [160.372, 161.701], [161.873, 162.773], [162.907, 164.06]] },
  cuts: [
    [2.56, 5.274, 1], // لو ببدأ من الصفر بالذكاء الاصطناعي في شغلي
    [11.935, 14.587, 1], // هذي ثلاث أشياء راح أسويها من أول يوم
    [18.669, 22.711, 1], // الشي الأول رح أختار مهمة تتكرر بشكل أسبوعي في دوامي وبجرب أسويها بـChatGPT
    [22.951, 25.034], // (a pause taken out before this)
    [25.187, 26.19], // وأشوف النتائج
    [36.819, 41.883, 1], // والفكرة هنا أنك تتعلم على الأداة شوي شوي، كل أسبوع تضيف مهمة أو مهمتين
    [42.058, 42.659], // في شغلك
    [98.144, 102.146, 1], // رقم 2 رح أستعمل خاصية المشاريع في ChatGPT أو Claude وأعطيه ملفات عن شغلي بحيث يقدر يفهم السياق، مو بكل مرة أشرح له مين أنا أو وش شغلي
    [102.356, 107.854], // (a pause taken out before this)
    [117.63, 118.607, 1], // رقم 3 رح
    [119.93, 123.102], // أستعمل مهارة Unslop وهي مهارة مختصة في إعادة كتابة الكلام بالـAI بحيث ما يبان أن الـAI سوى هذا الكلام
    [123.372, 128.393], // (a pause taken out before this)
    [128.704, 129.962], // أنا أستعمل هالمهارة
    [130.23, 131.779], // في جميع إيميلاتي الرسمية
    [132.006, 133.402], // وجميع كتاباتي
    [151.974, 156.71, 1], // وإذا كنت بتتعلم كيف تخلي الذكاء الاصطناعي يفيدك في وظيفتك ويساعدك في إنجاز المهام
    [157.023, 158.981], // جهزت لكم دورة في ChatGPT
    [160.382, 161.651], // دورة عليها ضمان ذهبي
    [161.883, 162.763], // الرابط في البيو
    [162.927, 163.97], // وحياكم الله جميعا
  ],

  // Footage layout by source second: ["split", t, faceX] = graphics on the top half, the speaker on the bottom half with no frame,
  // ["anim", t] = full-screen graphics, no speaker: one real step for each of the three things
  // (22.57 the task typed into ChatGPT, 101.97 the project with his work files, 121.59 the text before and after Unslop)
  modes: [["split", 2.5, 1346], ["anim", 22.57], ["split", 36.799, 1305], ["anim", 101.97], ["split", 105.57, 1331], ["anim", 121.59], ["split", 125.31, 1292]],
  cutout: true, // his head stands above the split panel: node ad.mjs footage start-over cutout (the lead runs it)

  // Graphic scenes (compositions/<id>.html), by the source second each starts on. One idea per scene.
  scenes: [
    ["s01", 2.5], ["s02", 11.905], ["s03", 18.639], ["s04", 22.57], ["s05", 36.799], ["s06", 39.34],
    ["s07", 98.114], ["s08", 101.97], ["s09", 105.57], ["s10", 117.56], ["s11", 121.59], ["s12", 125.31], ["s13", 128.694],
    ["s14", 151.944], ["s15", 156.953], ["s16", 161.873],
  ],

  // The film's parts (only the timeline view reads them). hook: from zero, three things from day one · one: a weekly task, done with ChatGPT,
  // a task or two more each week · two: Projects, with files about his work · three: the Unslop skill · ask: the course, the guarantee, the link
  parts: [["hook", 2.5], ["one", 18.639], ["two", 98.114], ["three", 117.56], ["ask", 151.944]],

  // Captions: lines of [word, source second, H?].
  caps: [
    { m: "card", l: [[["لو", 2.58], ["ببدأ", 2.68], ["من", 2.98], ["الصفر", 3.1, H]]] },
    { m: "card", l: [[["بالذكاء", 3.52, H], ["الاصطناعي", 3.96, H], ["في", 4.56], ["شغلي", 4.7]]] },
    { m: "card", l: [[["هذي", 11.96], ["ثلاث", 12.04, H], ["أشياء", 12.34, H]]] },
    { m: "card", l: [[["راح", 12.74], ["أسويها", 12.98], ["من", 13.44], ["أول", 13.74, H], ["يوم", 14.18, H]]] },
    { m: "card", l: [[["الشي", 18.7], ["الأول", 18.9, H], ["رح", 19.23], ["أختار", 19.47], ["مهمة", 19.93, H]]] },
    { m: "card", l: [[["تتكرر", 20.45], ["بشكل", 21.03], ["أسبوعي", 21.39, H], ["في", 21.89], ["دوامي", 22.03]]] },
    { m: "card", l: [[["وبجرب", 22.6], ["أسويها", 23.43], ["بـChatGPT", 23.95, H]]] },
    { m: "card", l: [[["وأشوف", 25.227], ["النتائج", 25.49, H]]] },
    { m: "card", l: [[["والفكرة", 36.859], ["هنا", 37.2], ["أنك", 37.4], ["تتعلم", 37.88, H]]] },
    { m: "card", l: [[["على", 38.32], ["الأداة", 38.46], ["شوي", 38.72, H], ["شوي", 39, H]]] },
    { m: "card", l: [[["كل", 39.36], ["أسبوع", 39.72, H], ["تضيف", 40.22]]] },
    { m: "card", l: [[["مهمة", 40.56, H], ["أو", 40.96], ["مهمتين", 41.08, H], ["في", 42.078], ["شغلك", 42.16]]] },
    { m: "card", l: [[["رقم", 98.18], ["2", 98.43, H], ["رح", 98.63], ["أستعمل", 99.11], ["خاصية", 99.51], ["المشاريع", 99.87, H]]] },
    { m: "card", l: [[["في", 100.51], ["ChatGPT", 100.63, H]]] },
    { m: "card", l: [[["أو", 101.33], ["Claude", 101.61, H]]] },
    { m: "card", l: [[["وأعطيه", 102.0], ["ملفات", 102.73, H], ["عن", 103.25], ["شغلي", 103.55, H]]] },
    { m: "card", l: [[["بحيث", 104.07], ["يقدر", 104.47], ["يفهم", 104.81], ["السياق", 105.09, H]]] },
    { m: "card", l: [[["مو", 105.6], ["بكل", 105.77], ["مرة", 105.95], ["أشرح", 106.19], ["له", 106.57]]] },
    { m: "card", l: [[["مين", 106.68, H], ["أنا", 106.86, H], ["أو", 107.1], ["وش", 107.33, H], ["شغلي", 107.48, H]]] },
    { m: "card", l: [[["رقم", 117.66], ["3", 117.85, H], ["رح", 118.09]]] },
    { m: "card", l: [[["أستعمل", 120.03], ["مهارة", 120.45], ["Unslop", 120.93, H]]] },
    { m: "card", l: [[["وهي", 121.62], ["مهارة", 121.99], ["مختصة", 122.43]]] },
    { m: "card", l: [[["في", 123.2], ["إعادة", 123.45, H], ["كتابة", 124.03, H], ["الكلام", 124.51], ["بالـAI", 124.97]]] },
    { m: "card", l: [[["بحيث", 125.34], ["ما", 125.93, H], ["يبان", 126.09, H], ["أن", 126.59], ["الـAI", 126.81, H]]] },
    { m: "card", l: [[["سوى", 127.27], ["هذا", 127.71], ["الكلام", 127.91]]] },
    { m: "card", l: [[["أنا", 128.734], ["أستعمل", 128.85], ["هالمهارة", 129.27, H]]] },
    { m: "card", l: [[["في", 130.23], ["جميع", 130.32], ["إيميلاتي", 130.57, H], ["الرسمية", 131.11, H]]] },
    { m: "card", l: [[["وجميع", 132.036], ["كتاباتي", 132.47, H]]] },
    { m: "card", l: [[["وإذا", 152.0], ["كنت", 152.17], ["بتتعلم", 152.41], ["كيف", 153.2]]] },
    { m: "card", l: [[["تخلي", 153.39], ["الذكاء", 153.67, H], ["الاصطناعي", 153.93, H]]] },
    { m: "card", l: [[["يفيدك", 154.39], ["في", 154.69], ["وظيفتك", 154.8, H]]] },
    { m: "card", l: [[["ويساعدك", 155.27], ["في", 155.79], ["إنجاز", 155.89, H], ["المهام", 156.17, H]]] },
    { m: "card", l: [[["جهزت", 157.04], ["لكم", 157.21], ["دورة", 157.49, H], ["في", 157.95], ["ChatGPT", 158.07, H]]] },
    { m: "card", l: [[["دورة", 160.412], ["عليها", 160.61], ["ضمان", 160.87, H], ["ذهبي", 161.17, H]]] },
    { m: "card", l: [[["الرابط", 161.913], ["في", 162.17], ["البيو", 162.29]]] },
    { m: "card", l: [[["وحياكم", 162.947], ["الله", 163.21], ["جميعا", 163.39]]] },
  ],

  // Sound effects: [file, scene, second inside the scene, volume], only where a sticker visibly lands.
  // Files: pop, click-soft, impact, ping. The whoosh on every layout move is added by the engine.
  sfx: [
    ["pop", "s01", 0.56, 0.26], ["impact", "s01", 2.04, 0.26], // the ball lands at 0; the briefcase at the top
    ["pop", "s02", 0.13, 0.26], ["impact", "s02", 1.7, 0.28], // the three tiles; the 1 on the calendar page
    ["pop", "s03", 0.24, 0.24], ["click-soft", "s03", 1.2, 0.42], // the tracker turns to 1; the task is picked
    ["click-soft", "s04", 2.0, 0.45], ["ping", "s04", 2.56, 0.42], // the cursor presses send; the result is ticked
    ["pop", "s05", 0.06, 0.26], ["click-soft", "s05", 1.78, 0.38], ["click-soft", "s05", 1.97, 0.38], // the bulb; the two notches of "شوي شوي"
    ["impact", "s06", 0.81, 0.26], ["pop", "s06", 1.13, 0.26], ["pop", "s06", 1.61, 0.26], // the plus; one more task; two more
    ["ping", "s07", 0.25, 0.4], ["pop", "s07", 1.29, 0.26], ["click-soft", "s07", 1.63, 0.42], // 1 ticked, 2 red; the real line; the ring on "Projects"
    ["pop", "s08", 0.7, 0.26], ["impact", "s08", 1.46, 0.26], ["ping", "s08", 2.89, 0.42], // the files drop in; the folder's name; the context is understood
    ["pop", "s09", 0.18, 0.24], ["impact", "s09", 0.57, 0.28], // the pile of messages; the X
    ["ping", "s10", 0.22, 0.4], ["pop", "s10", 0.52, 0.28], ["impact", "s10", 2.02, 0.28], // 2 ticked, 3 red; the cartridge; its name
    ["click-soft", "s11", 1.72, 0.42], ["click-soft", "s11", 2.26, 0.42], ["click-soft", "s11", 2.7, 0.42], // the three strikes of the pen
    ["click-soft", "s12", 0.72, 0.42], ["pop", "s12", 2.22, 0.26], ["ping", "s12", 2.41, 0.42], // the badge is crossed; the author; his tick
    ["pop", "s13", 0.53, 0.26], ["click-soft", "s13", 1.73, 0.4], ["impact", "s13", 2.11, 0.26], ["click-soft", "s13", 3.32, 0.4], // the cartridge; plugged into the emails; the seal; plugged into the writing
    ["pop", "s14", 0.43, 0.26], ["click-soft", "s14", 2.63, 0.4], ["click-soft", "s14", 3.05, 0.4], ["ping", "s14", 3.65, 0.4], // the cap; the first and the last tool light; done
    ["pop", "s15", 1.02, 0.28], ["impact", "s15", 2.33, 0.3], // the ChatGPT mark; the gold seal
    ["impact", "s16", 0.06, 0.26], ["click-soft", "s16", 0.39, 0.45], ["click-soft", "s16", 2.07, 0.36], // the button; pressed; pressed once more, lighter
  ],
};
