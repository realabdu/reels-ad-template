// "ChatGPT صاير غبي معاك؟" ad. Every time below is a SOURCE second of assets/talk.mp4.
// Build: node ad.mjs build dumb-chatgpt      (how to finish an ad: .claude/skills/make-ad/SKILL.md)
const H = 1; // caption highlight flag: ["word", 12.3, H]
export default {
  // Raw footage (phone, 4K HLG, several takes). talk.mp4 is not the plain conversion of it: it was graded in DaVinci Resolve
  // (project "Reels Ads", timeline ad-a, CDL slope 1.22, offset -0.175 -0.163 -0.1605, saturation 1.18), then engine/retouch.py cleaned the skin and put the room backdrops/library-depth.jpg behind the speaker.
  // One line is borrowed: in this take he said "تبي Gemini" where he meant Claude, so seconds 64.17-68.97 of talk.mp4 (picture and sound)
  // are seconds 116.10-120.90 of the other take (ads/fahad, PXL_20261209_192151387.mp4), enlarged 1.1x and moved so his head matches.
  source: "~/Downloads/PXL_20261209_191726442.mp4",
  footage: { // how talk.mp4 was made: node ad.mjs footage dumb-chatgpt (docs/FOOTAGE.md)
    graded: "~/Videos/reels-ads/dumb-chatgpt-graded-v2.mov", // the Resolve render with the borrowed line cut in
    audio: "~/Videos/reels-ads/dumb-chatgpt-audio-v2.wav", // the clip's sound with the borrowed line cut in
    backdrop: "library-depth",
  },
  lang: "ar",
  size: [2560, 1440], // talk.mp4 pixels
  face: [1350, 745],
  cardZoom: 0.75, // close selfie: more footage in a narrower card so the whole head fits
  tallZoom: 0.8, // close selfie: the speaker a little smaller in TALL, the board shows under the footage
  tallTop: 20, // source row at the top of the TALL crop (the hair starts near row 130)
  layout: "full", // "full" fills the frame; "safe" keeps everything above Meta's bottom 35%
  rate: 1.08, // speech speed-up, pitch kept (1 = as recorded)
  endHold: 1.6, // seconds the last frame stays up after the speech, so the closing card can be read

  // What plays: [in, out, major]. Delete the rows that are flubs, repeated takes or off-script.
  // A major cut (new sentence) gets the punch-in; a trim inside a sentence does not.
  cuts: [
    [16.38, 19.31, 1], // إذا حسيت إن ChatGPT أو Gemini صاير غبي معاك
    [19.31, 20.7, 1], // فعندي لك خبر سيّئ
    [21.19, 24.68], // وهو إنه في ناس غيرك يستعملون نفس الأدوات
    [25.02, 27.88, 1], // وتضاعف إنتاجيتهم 100 ضعف ولا يشتكون منها
    [29.38, 33.3, 1], // أنت تدفع 20 دولار وهم برضو يدفعون 20 دولار، ما في فرق
    [33.64, 34.24], // ولكن
    [34.48, 37.1], // هم يحلّلون فلوسهم ريال ريال
    [39.13, 40.54, 1], // والسر جداً بسيط
    [40.95, 44.76], // إنهم يعرفون يستعملون هالأدوات ويفهمون كيف تشتغل
    [46.75, 50.24, 1], // وأنت في المقابل تستعمل فقط 1% من قدراتها
    [50.86, 52.16, 1], // أنا مهندس AI
    [52.37, 55.24], // وضغطت خبرة 4 سنين من حياتي
    [55.47, 56.76, 1], // في ساعتين فقط
    [56.96, 58.14], // في كورس بسيط
    [58.5, 60.3], // ياخذك من الصفر إلى الاحتراف
    [60.7, 61.88], // في الذكاء الاصطناعي
    [64.407, 65.967, 1], // تختار خطتك التعليمية   (this line comes from the other take, see `source`)
    [66.067, 67.827], // تبي ChatGPT تبي Claude
    [67.927, 68.707], // كله موجود
    [70.68, 75.14, 1], // ولك ضمان ذهبي مني، لو يصير أي شي أرجّع لك فلوسك
    [89.1, 90.92, 1], // والحين يا جماعة في عرض
    [91.12, 92.4], // إذا أخذت الدورة
    [92.56, 94.6], // بعطيك جلسة مجانية
    [94.83, 95.46], // معاي
    [96.11, 97.2], // مدتها نص ساعة
    [98.81, 101.1, 1], // يا جماعة ترى ما أقدر آخذ أكثر من 50
    [101.33, 102.3], // لحقوا على العرض
    [102.64, 104.6, 1], // شيّك الرابط وحياكم الله
  ],

  // Footage layout by source second: ["card", t] = speaker card above the board,
  // ["tall", t, faceX] = close-up under the title plate (captions of that stretch are m: "tall" with two lines)
  modes: [
    ["card", 16.38],
    ["tall", 19.31, 1560],
    ["card", 25.02],
    ["tall", 39.13, 1400],
    ["card", 46.75],
    ["tall", 50.86, 1360],
    ["card", 55.47],
    ["tall", 89.1, 1290],
    ["card", 92.56],
  ],
  // slow follow inside a TALL stretch when the speaker drifts: [source second, source seconds it takes, face x]
  pans: [[21.19, 0.7, 1340], [91.12, 0.5, 1350]],

  // Graphic scenes (compositions/<id>.html), by the source second each starts on
  scenes: [
    ["s01", 16.38], ["s02", 19.31], ["s03", 25.02], ["s04", 29.38], ["s05", 33.64], ["s06", 39.13], ["s07", 46.75], ["s08", 50.86],
    ["s09", 55.47], ["s10", 58.5], ["s11", 64.407], ["s12", 70.68], ["s13", 89.1], ["s14", 92.56], ["s15", 98.81], ["s16", 101.33],
  ],

  // Captions: mode, lines of [word, source second, highlight?]. A TALL group is a plate page (line 1 big, line 2 small).
  caps: [
    { m: "card", end: 17.55, l: [[["إذا", 16.42], ["حسّيت", 16.55], ["إن", 16.78], ["ChatGPT", 16.89, H]]] },
    { m: "card", end: 19.31, l: [[["أو", 17.55], ["Gemini", 17.71, H], ["صاير", 18.13], ["غبي", 18.55, H], ["معاك", 18.85]]] },
    {
      m: "tall", end: 20.7,
      l: [
        [["فعندي", 19.35], ["لك", 19.71]],
        [["خبر", 19.87, H], ["سيّئ", 20.13, H]],
      ],
    },
    {
      m: "tall", end: 24.68,
      l: [
        [["وهو", 21.24], ["إنه", 21.43], ["في", 21.75], ["ناس", 21.93, H], ["غيرك", 22.41, H]],
        [["يستعملون", 22.87], ["نفس", 23.49, H], ["الأدوات", 23.77, H]],
      ],
    },
    { m: "card", end: 26.79, l: [[["وتضاعف", 25.2], ["إنتاجيتهم", 25.47], ["100", 26.09, H], ["ضعف", 26.35, H]]] },
    { m: "card", end: 27.88, l: [[["ولا", 26.79], ["يشتكون", 26.95, H], ["منها", 27.33]]] },
    { m: "card", end: 30.89, l: [[["أنت", 29.44], ["تدفع", 29.57], ["20", 30.09, H], ["دولار", 30.37, H]]] },
    { m: "card", end: 32.63, l: [[["وهم", 30.89], ["برضو", 31.23], ["يدفعون", 31.51], ["20", 31.93, H], ["دولار", 32.15, H]]] },
    { m: "card", end: 33.3, l: [[["ما", 32.63, H], ["في", 32.79, H], ["فرق", 32.89, H]]] },
    { m: "card", end: 35.8, l: [[["ولكن", 33.7], ["هم", 34.52], ["يحلّلون", 34.72, H], ["فلوسهم", 35.24]]] },
    { m: "card", end: 37.1, l: [[["ريال", 35.8, H], ["ريال", 36.46, H]]] },
    {
      m: "tall", end: 40.54,
      l: [
        [["والسر", 39.18, H]],
        [["جداً", 39.64], ["بسيط", 40.0, H]],
      ],
    },
    {
      m: "tall", end: 44.76,
      l: [
        [["إنهم", 41.0], ["يعرفون", 41.41, H], ["يستعملون", 41.91]],
        [["هالأدوات", 42.51], ["ويفهمون", 43.39, H], ["كيف", 43.91], ["تشتغل", 44.21]],
      ],
    },
    { m: "card", end: 48.34, l: [[["وأنت", 46.95], ["في", 47.1], ["المقابل", 47.22], ["تستعمل", 47.66]]] },
    { m: "card", end: 50.24, l: [[["فقط", 48.34], ["1%", 48.62, H], ["من", 49.28], ["قدراتها", 49.56]]] },
    {
      m: "tall", end: 55.24,
      l: [
        [["أنا", 50.91], ["مهندس", 51.09, H], ["AI", 51.51, H]],
        [["وضغطت", 52.42], ["خبرة", 52.87], ["4", 53.21, H], ["سنين", 53.49, H], ["من", 54.05], ["حياتي", 54.25]],
      ],
    },
    { m: "card", end: 56.76, l: [[["في", 55.67], ["ساعتين", 55.8, H], ["فقط", 56.21, H]]] },
    { m: "card", end: 58.14, l: [[["في", 57.0], ["كورس", 57.06, H], ["بسيط", 57.49]]] },
    { m: "card", end: 60.3, l: [[["ياخذك", 58.5], ["من", 58.85], ["الصفر", 58.99, H], ["إلى", 59.41], ["الاحتراف", 59.53, H]]] },
    { m: "card", end: 61.88, l: [[["في", 60.75], ["الذكاء", 60.8, H], ["الاصطناعي", 61.11, H]]] },
    { m: "card", end: 65.967, l: [[["تختار", 64.467], ["خطتك", 64.767, H], ["التعليمية", 65.147, H]]] },
    { m: "card", end: 67.827, l: [[["تبي", 66.087], ["ChatGPT", 66.267, H], ["تبي", 66.897], ["Claude", 67.257, H]]] },
    { m: "card", end: 68.707, l: [[["كله", 67.967, H], ["موجود", 68.197, H]]] },
    { m: "card", end: 72.44, l: [[["ولك", 70.74], ["ضمان", 70.96, H], ["ذهبي", 71.56, H], ["مني", 72.0]]] },
    { m: "card", end: 73.74, l: [[["لو", 72.44], ["يصير", 72.72], ["أي", 73.16], ["شي", 73.32]]] },
    { m: "card", end: 75.14, l: [[["أرجّع", 73.74], ["لك", 74.3], ["فلوسك", 74.48, H]]] },
    { m: "tall", end: 89.84, l: [[["والحين", 89.2]], [["يا", 89.46], ["جماعة", 89.54]]] },
    { m: "tall", end: 90.92, l: [[["في", 89.86], ["عرض", 90.2, H]]] }, // the offer word gets the big line to itself
    {
      m: "tall", end: 92.4,
      l: [
        [["إذا", 91.18], ["أخذت", 91.32]],
        [["الدورة", 91.64, H]],
      ],
    },
    { m: "card", end: 95.46, l: [[["بعطيك", 92.78], ["جلسة", 93.0, H], ["مجانية", 93.5, H], ["معاي", 94.88]]] },
    { m: "card", end: 97.2, l: [[["مدتها", 96.18], ["نص", 96.5, H], ["ساعة", 96.7, H]]] },
    { m: "card", end: 100.15, l: [[["يا", 98.88], ["جماعة", 98.95], ["ترى", 99.23], ["ما", 99.45], ["أقدر", 99.57], ["آخذ", 99.89]]] },
    { m: "card", end: 101.1, l: [[["أكثر", 100.15], ["من", 100.31], ["50", 100.49, H]]] },
    { m: "card", end: 102.3, l: [[["لحقوا", 101.38], ["على", 101.65], ["العرض", 101.77, H]]] },
    { m: "card", l: [[["شيّك", 102.7], ["الرابط", 102.93], ["وحياكم", 103.58], ["الله", 104.01]]] },
  ],

  // Sound effects: [file in kit/sfx, scene, second inside that scene, volume]. Only where a sticker visibly lands.
  sfx: [
    ["pop", "s01", 0.45, 0.3], ["pop", "s01", 1.2, 0.26], ["impact", "s01", 2.18, 0.3], // the wrong answer "= 5"; the Gemini mark; the "غبي" stamp
    ["pop", "s02", 0.52, 0.3], ["pop", "s02", 1.92, 0.26],
    ["impact", "s03", 0.98, 0.28], ["pop", "s03", 1.59, 0.26],
    ["impact", "s04", 0.68, 0.26], ["impact", "s04", 2.38, 0.26], ["click-soft", "s04", 3.11, 0.4],
    ["impact", "s05", 0.8, 0.26], ["click-soft", "s05", 1.77, 0.45], ["ping", "s05", 2.38, 0.45], // the press; a coin on each "ريال"
    ["pop", "s06", 0.1, 0.3], ["click-soft", "s06", 1.67, 0.45],
    ["impact", "s07", 1.74, 0.28], ["pop", "s07", 2.55, 0.26],
    ["pop", "s08", 0.17, 0.3], ["pop", "s08", 1.63, 0.26],
    ["pop", "s09", 0.3, 0.3], ["pop", "s09", 1.28, 0.28],
    ["ping", "s10", 0.98, 0.45], ["pop", "s10", 1.78, 0.28],
    ["click-soft", "s11", 1.63, 0.45], ["click-soft", "s11", 2.54, 0.45], ["ping", "s11", 3.34, 0.45], // a tap on each plan; the tick on "موجود"
    ["pop", "s12", 0.81, 0.32], ["ping", "s12", 3.54, 0.45], // the gold seal; the money back
    ["pop", "s13", 0.98, 0.3], ["click-soft", "s13", 2.17, 0.45],
    ["pop", "s14", 0.86, 0.32], ["click-soft", "s14", 1.87, 0.4],
    ["click-soft", "s15", 1.24, 0.45], ["impact", "s15", 1.56, 0.3],
    ["pop", "s16", 0.41, 0.26], ["pop", "s16", 1.18, 0.3], ["click-soft", "s16", 1.54, 0.5], ["click-soft", "s16", 3.02, 0.4], // the link button and the tap
  ],
};
