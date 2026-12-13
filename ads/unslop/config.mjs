// "مهارة Unslop" organic reel. Every time below is a SOURCE second of assets/talk.mp4.
// Build: node ad.mjs build unslop      (how to finish an ad: .claude/skills/make-ad/SKILL.md)
const H = 1; // caption highlight flag: ["word", 12.3, H]
export default {
  source: "/home/abdu/Downloads/Abdullah Mosaibah/PXL_20261212_124104587.mp4",
  footage: { backdrop: "study-depth" }, // how talk.mp4 is made: graded in DaVinci Resolve (project "Reels Ads", timeline unslop, CDL slope 1.17, offset -0.166 -0.154 -0.1515, saturation 1.24), then node ad.mjs footage unslop (docs/FOOTAGE.md)
  lang: "ar",
  size: [2560, 1440], // talk.mp4 pixels (the graded, cleaned footage)
  face: [1300, 693], // the nose, median over the cut seconds (work/face.json)
  layout: "full", // "full" fills the frame; "safe" keeps everything above Meta's bottom 35%
  rate: 1.08, // speech speed-up, pitch kept (1 = as recorded)
  endHold: 1.6, // seconds the last frame stays up after the speech, so the closing card can be read

  // What plays: [in, out, major]. One take of every line. Dropped: the first "وإذا تبون نصيحتي" (use the desktop app, 50.7-60.2: he
  // says the advice again right after with a better one), and the false start "وفعلاً المهارة" (72.7-74.2).
  // The cut the scene files were written against (frozen when the dead air was taken out: engine/tighten.py). The engine retimes the scenes from it.
  authored: { rate: 1.08, cuts: [[2.319, 8.696, 1], [11.108, 20.661, 1], [23.169, 25.173], [25.379, 27.899], [30.199, 31.919, 1], [33.037, 34.976, 1], [35.163, 35.575], [35.753, 38.794], [38.978, 41.9], [41.9, 42.171, 1], [61.688, 62.959], [63.175, 64.972], [65.126, 69.427], [69.771, 70.63], [70.808, 72.68], [74.565, 76.4], [76.4, 76.7, 1], [82.877, 86.997], [87.172, 89.979], [90.249, 91.897], [92.102, 94.215]] },
  cuts: [
    [2.349, 7.231, 1], // هذه المهارة إذا ركبتها في ChatGPT أو Claude بتخلي كلامك ما يبان إنه AI، تعال خلني أشرح لك إياها
    [7.391, 8.656], // (a pause taken out before this)
    [11.138, 16.74, 1], // اسم المهارة Unslop وهدف هذه المهارة إنها تعالج جميع النصوص سواء كان بالعربي أو الإنجليزي وتشيل منها الأشياء اللي تخليه يبان كأنه AI، أنا
    [17.05, 20.581], // (a pause taken out before this)
    [23.199, 25.143], // شخصياً أستعمل هذه المهارة
    [25.419, 27.759], // في جميع إيميلاتي، في جميع كتاباتي
    [30.229, 31.869, 1], // وخلني أوريك كيف تثبتها
    [33.397, 34.966, 1], // باختصار روح على هذا اللينك
    [35.183, 35.565], // خذه
    [35.763, 38.754], // وحطه في ChatGPT أو Claude وقل له ثبت لي هذه المهارة
    [38.978, 41.9], // واستعملها دائماً إذا أنا عندي أي نص أطلبه منك
    [41.9, 42.091, 1], // وإذا
    [61.718, 62.959], // تبون نصيحتي يا جماعة
    [63.175, 64.952], // جربوا استعمال هذه المهارة مثلاً
    [65.126, 66.588], // مرة واحدة في كتابة إيميل وقارنوا بينها وبين مخرجات Claude الحقيقية
    [66.798, 69.417], // (a pause taken out before this)
    [69.781, 70.59], // أو ChatGPT
    [70.918, 72.68], // بتلاحظون إن الفرق هائل جداً
    [74.575, 76.4], // وفعلاً كلامك صار ما يبان AI
    [76.4, 76.65, 1], // وإذا
    [82.897, 86.977], // تبي تتعلم كيف تخلي الذكاء الاصطناعي يفيدك في وظيفتك ويساعدك في إنجاز المهام
    [87.242, 89.949], // شيّك الرابط في البايو، جاهز لكم دورة للـChatGPT
    [90.279, 91.837], // تاخذك من الصفر إلى الاحتراف
    [92.112, 94.055], // الرابط في البايو وحياكم الله جميعاً
  ],

  // Footage layout by source second: ["split", t, faceX] = graphics on the top half, the speaker on the bottom half with no frame,
  // ["anim", t] = full-screen graphics, no speaker (the real screens: the link, the two emails side by side)
  modes: [
    ["split", 2.319, 1290], ["tall", 20.34, 1300], ["anim", 33.037], ["tall", 41.9, 1316], ["anim", 65.126],
    ["split", 70.808, 1307], ["tall", 76.4, 1307], ["split", 87.172, 1307],
  ],
  plate: false, // no boxes in this film (the person's note on v1): the full-screen stretches have no caption plate and no frame line
  cutout: true, // his head stands above the split panel: node ad.mjs footage unslop cutout

  // Graphic scenes (compositions/<id>.html), by the source second each starts on. One idea per scene.
  scenes: [
    ["s01", 2.319], ["s02", 4.93], ["s03", 11.108], ["s04", 16.68], ["s05", 20.34], ["s06", 30.199], ["s07", 33.037], ["s08", 35.753],
    ["s09", 38.978], ["s10", 41.9], ["s11", 65.126], ["s12", 70.808], ["s13", 76.4], ["s14", 87.172], ["s15", 92.102],
  ],

  // The film's parts (only the timeline view reads them). hook: text that does not read as AI · what: the skill and what it removes ·
  // proof: he uses it everywhere · how: the three steps · tip: try it on one email and compare · ask: the course, link in bio
  parts: [["hook", 2.319], ["what", 11.108], ["proof", 20.34], ["how", 30.199], ["tip", 41.9], ["ask", 76.4]],

  // Captions: lines of [word, source second, H?].
  caps: [
    { m: "card", l: [[["هذه", 2.379], ["المهارة", 2.45, H], ["إذا", 2.99], ["ركّبتها", 3.17]]] },
    { m: "card", l: [[["في", 3.59], ["ChatGPT", 3.67, H], ["أو", 4.37], ["Claude", 4.53, H]]] },
    { m: "card", l: [[["بتخلي", 4.93], ["كلامك", 5.53], ["ما", 6.07, H], ["يبان", 6.29, H], ["إنه", 6.61], ["AI", 6.79, H]]] },
    { m: "card", l: [[["تعال", 6.97], ["خلني", 7.59], ["أشرح", 7.81], ["لك", 8.07], ["إياها", 8.17]]] },
    { m: "card", l: [[["اسم", 11.168], ["المهارة", 11.3], ["Unslop", 11.78, H]]] },
    { m: "card", l: [[["وهدف", 12.22], ["هذه", 12.66], ["المهارة", 12.8], ["إنها", 13.38], ["تعالج", 13.72, H]]] },
    { m: "card", l: [[["جميع", 14.16, H], ["النصوص", 14.44, H], ["سواء", 14.96], ["كان", 15.26]]] },
    { m: "card", l: [[["بالعربي", 15.48, H], ["أو", 15.94], ["الإنجليزي", 16.08, H]]] },
    { m: "card", l: [[["وتشيل", 16.68, H], ["منها", 17.7], ["الأشياء", 18.16]]] },
    { m: "card", l: [[["اللي", 18.72], ["تخليه", 18.9], ["يبان", 19.3], ["كأنه", 19.72], ["AI", 20.12, H]]] },
    { m: "tall", l: [[["أنا", 20.34], ["شخصياً", 23.26, H]], [["أستعمل", 23.8, H], ["هذه", 24.28], ["المهارة", 24.42]]] },
    { m: "tall", l: [[["في", 25.419], ["جميع", 25.46], ["إيميلاتي", 25.94, H]], [["في", 26.7], ["جميع", 26.86], ["كتاباتي", 27.16, H]]] },
    { m: "tall", l: [[["وخلني", 30.259], ["أوريك", 30.45]], [["كيف", 30.91, H], ["تثبّتها", 31.27, H]]] },
    { m: "card", l: [[["باختصار", 33.097], ["روح", 33.77], ["على", 34.03], ["هذا", 34.13], ["اللينك", 34.39, H], ["خذه", 35.203]]] },
    { m: "card", l: [[["وحطّه", 35.793], ["في", 36.03], ["ChatGPT", 36.15, H], ["أو", 36.73], ["Claude", 36.85, H]]] },
    { m: "card", l: [[["وقل", 37.15], ["له", 37.41], ["ثبّت", 37.47, H], ["لي", 37.79], ["هذه", 37.93], ["المهارة", 38.13, H]]] },
    { m: "card", l: [[["واستعملها", 39.018], ["دائماً", 39.53, H]]] },
    { m: "card", l: [[["إذا", 40.11], ["أنا", 40.31], ["عندي", 40.43], ["أي", 40.71], ["نص", 40.85, H], ["أطلبه", 41.11], ["منك", 41.65]]] },
    { m: "tall", l: [[["وإذا", 41.95], ["تبون", 61.85], ["نصيحتي", 62.03, H]], [["يا", 62.37], ["جماعة", 62.49]]] },
    { m: "tall", l: [[["جرّبوا", 63.215, H]], [["استعمال", 63.45], ["هذه", 63.77], ["المهارة", 63.91], ["مثلاً", 64.41]]] },
    { m: "card", l: [[["مرة", 65.166], ["واحدة", 65.33], ["في", 65.67], ["كتابة", 65.77], ["إيميل", 66.11, H]]] },
    { m: "card", l: [[["وقارنوا", 66.49, H], ["بينها", 67.29], ["وبين", 67.71], ["مخرجات", 67.89]]] },
    { m: "card", l: [[["Claude", 68.35, H], ["الحقيقية", 68.65], ["أو", 69.811], ["ChatGPT", 69.83, H]]] },
    { m: "card", l: [[["بتلاحظون", 70.848], ["إن", 71.31], ["الفرق", 71.45, H], ["هائل", 71.93, H], ["جداً", 72.37]]] },
    { m: "card", l: [[["وفعلاً", 74.605], ["كلامك", 74.95], ["صار", 75.53], ["ما", 75.71, H], ["يبان", 75.81, H], ["AI", 76.19, H]]] },
    { m: "tall", l: [[["وإذا", 76.43], ["تبي", 83.03], ["تتعلم", 83.19, H]], [["كيف", 83.53], ["تخلّي", 83.83], ["الذكاء", 84.01], ["الاصطناعي", 84.31]]] },
    { m: "tall", l: [[["يفيدك", 84.73, H], ["في", 85.01], ["وظيفتك", 85.13, H]], [["ويساعدك", 85.65], ["في", 86.11], ["إنجاز", 86.19, H], ["المهام", 86.45, H]]] },
    { m: "card", l: [[["شيّك", 87.212], ["الرابط", 87.45, H], ["في", 87.79], ["البايو", 87.91, H]]] },
    { m: "card", l: [[["جاهز", 88.17], ["لكم", 88.43], ["دورة", 88.67, H], ["للـChatGPT", 89.03, H]]] },
    { m: "card", l: [[["تاخذك", 90.289], ["من", 90.53], ["الصفر", 90.65, H], ["إلى", 91.03], ["الاحتراف", 91.15, H]]] },
    { m: "card", l: [[["الرابط", 92.142], ["في", 92.43], ["البايو", 92.53], ["وحياكم", 92.95], ["الله", 93.37], ["جميعاً", 93.53]]] },
  ],

  // Sound effects: [file, scene, second inside the scene, volume], only where a sticker visibly lands.
  sfx: [
    ["pop", "s01", 0.11, 0.28], // the cartridge jumps
    ["click-soft", "s01", 1.24, 0.42], // plugged into ChatGPT
    ["click-soft", "s01", 1.96, 0.42], // and into Claude
    ["pop", "s02", 0.44, 0.28], // the AI badge
    ["click-soft", "s02", 2.67, 0.4], // the tick: it reads as yours
    ["impact", "s03", 0.62, 0.28], // the name: Unslop
    ["pop", "s03", 4.05, 0.26], // the Arabic page comes out
    ["pop", "s03", 4.6, 0.26], // the English page
    ...[0.72, 1.4, 2.06].map((t) => ["click-soft", "s04", t, 0.34]), // each red piece drops into the basket
    ["pop", "s04", 2.81, 0.28], // the AI badge on the basket
    ["click-soft", "s05", 2.71, 0.42], // plugged into the emails
    ["click-soft", "s05", 3.84, 0.42], // and into the writing
    ...[0.64, 0.8, 0.96].map((t) => ["pop", "s06", t, 0.22]), // the three step cards
    ["pop", "s07", 0.06, 0.26], // the browser window
    ["click-soft", "s07", 1.8, 0.45], // he takes the link
    ["pop", "s08", 0.34, 0.28], // the link lands in the box
    ...[1.58, 1.87, 2.0, 2.19].map((t) => ["click-soft", "s08", t, 0.3]), // his sentence, typed word by word
    ["pop", "s09", 0.18, 0.28], // step 3
    ["click-soft", "s09", 0.51, 0.34], // "always"
    ["ping", "s09", 2.58, 0.4], // the message is complete
    ["pop", "s10", 0.52, 0.28], // the tip
    ["click-soft", "s10", 2.5, 0.42], // try it
    ["pop", "s11", 0.75, 0.28], // written with the skill
    ["pop", "s11", 2.5, 0.28], // the raw output beside it
    ["impact", "s11", 4.26, 0.26], // the verdict
    ["impact", "s12", 1.04, 0.3], // the needle slams: the difference is huge
    ["pop", "s12", 2.4, 0.26], // the AI badge, about to be crossed
    ["pop", "s13", 1.33, 0.28], // the AI chip
    ...[3.01, 3.18, 3.35].map((t) => ["click-soft", "s13", t, 0.34]), // the tasks tick off
    ["click-soft", "s14", 0.92, 0.42], // the link in the bio, pressed
    ["pop", "s14", 1.72, 0.28], // the ChatGPT mark on the course
    ["ping", "s14", 3.44, 0.42], // the trophy
    ["click-soft", "s15", 0.44, 0.45], // the button
  ],
};
