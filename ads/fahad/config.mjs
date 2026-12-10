// "فهد راح يستبدلك" ad. Every time below is a SOURCE second of assets/talk.mp4.
// Build: node ad.mjs build fahad      (how to finish an ad: .claude/skills/make-ad/SKILL.md)
const H = 1; // caption highlight flag: ["word", 12.3, H]
export default {
  // Raw footage (phone, 4K HLG, several takes). talk.mp4 is not the plain conversion of it: it was graded in DaVinci Resolve
  // (project "Reels Ads", timeline ad-b, CDL slope 1.22, offset -0.175 -0.163 -0.1605, saturation 1.18), then engine/retouch.py cleaned the skin and put the room backdrops/library-evening.jpg behind the speaker.
  source: "~/Downloads/PXL_20261209_192151387.mp4",
  footage: { backdrop: "library-evening" }, // how talk.mp4 was made: node ad.mjs footage fahad (docs/FOOTAGE.md)
  lang: "ar",
  size: [2560, 1440], // talk.mp4 pixels
  face: [1440, 715],
  cardZoom: 0.75, // close selfie: more footage in a narrower card so the whole head fits
  tallZoom: 0.8, // close selfie: the speaker a little smaller in TALL, the board shows under the footage
  tallTop: 0, // source row at the top of the TALL crop
  layout: "full", // "full" fills the frame; "safe" keeps everything above Meta's bottom 35%
  rate: 1.08, // speech speed-up, pitch kept (1 = as recorded)
  endHold: 1.6, // seconds the last frame stays up after the speech, so the closing card can be read

  // What plays: [in, out, major]. Delete the rows that are flubs, repeated takes or off-script.
  // A major cut (new sentence) gets the punch-in; a trim inside a sentence does not.
  cuts: [
    [40.08, 43.47, 1], // إذا أنت خايف إن الـAI راح يستبدلك، فأنا عندي لك خبر كويس
    [43.47, 43.6, 1], // هو (the close-up starts on it; the breath after it is cut)
    [44.04, 45.5], // إنه ترى ما راح يستبدلك
    [45.88, 46.54, 1], // ولكن
    [46.74, 48.5], // ترى فهد راح يستبدلك
    [48.86, 51.72, 1], // لأن فهد قدر يسخّر أدوات الـAI
    [52.2, 54.3], // ويضاعف إنتاجيته 100 ضعف
    [54.66, 56.26, 1], // وترى الناس اللي زي فهد هم
    [56.44, 59.04], // اللي يدوّر لهم سوق العمل اليوم
    [66.36, 67.86, 1], // مو لأن فهد أذكى منك
    [67.94, 68.9], // ولا لأنه عبقري
    [69.04, 71.34], // فقط لأنه قدر يستغل هذه الأدوات
    [73.02, 76.64, 1], // وأدري إنك بتقول أنا أستعمل ChatGPT، أنا أستعمل Gemini
    [76.98, 78.76], // وما أشوف الكلام اللي أنت قاعد تقوله
    [79.22, 81.56, 1], // والسبب بكل بساطة هو إنك تستعملها
    [81.72, 83.48], // فقط 1% من قدراتها
    [93.68, 96.76, 1], // وتحس وتقول إنها عبارة عن غباء اصطناعي   (from the second take of this sentence)
    [97.88, 101.48, 1], // أنا عبدالله، مهندس AI، خبرتي 4 سنين
    [101.56, 105.32], // ضغطتها لك في كورس مدته ساعتين
    [105.56, 106.0], // فقط
    [106.34, 107.98, 1], // ياخذك من الصفر إلى الاحتراف
    [108.28, 109.2], // في هذه الأدوات
    [115.54, 116.26, 1], // تدخل
    [116.34, 117.9], // تختار خطتك التعليمية
    [118.0, 119.76], // تبي ChatGPT، تبي Claude
    [119.86, 120.64], // كله موجود
    [123.28, 128.68, 1], // ولك مني ضمان ذهبي، يصير أي شي راح أرجّع لك فلوسك حتى لو ما استفدت من الدورة
    [129.78, 131.2, 1], // والحين يا جماعة في عرض
    [131.36, 132.84], // إذا سجلت في الدورة
    [137.32, 141.0], // فبتاخذ معي استشارة مجانية مدتها نص ساعة
    [141.28, 141.9, 1], // يا جماعة
    [144.28, 146.9], // ترى ما أقدر آخذ أكثر من خمسين شخص
    [147.2, 148.1, 1], // لحقوا على العرض
    [148.28, 150.46], // وسجلوا معنا، حياكم الله   (runs on a moment past the last word, to his closed-mouth look at the camera: the end hold rests there)
  ],

  // Footage layout by source second: ["card", t] = speaker card above the board,
  // ["tall", t, faceX] = close-up under the title plate (captions of that stretch are m: "tall" with two lines)
  modes: [
    ["card", 40.08],
    ["tall", 43.47, 1570],
    ["card", 46.74],
    ["tall", 66.36, 1370],
    ["card", 73.02],
    ["tall", 93.68, 1380],
    ["card", 97.88],
    ["tall", 129.78, 1480],
    ["card", 137.32],
  ],
  // slow follow inside a TALL stretch when the speaker drifts: [source second, source seconds it takes, face x]
  pans: [[45.88, 0.5, 1485], [131.36, 0.5, 1425]],

  // Graphic scenes (compositions/<id>.html), by the source second each starts on
  scenes: [
    ["s01", 40.08], ["s02", 43.47], ["s02b", 46.74], ["s03", 48.86], ["s04", 52.2], ["s05", 54.66], ["s06", 66.36], ["s07", 73.02], ["s08", 79.22], ["s09", 93.68],
    ["s10", 97.88], ["s11", 101.56], ["s12", 106.34], ["s13", 115.54], ["s14", 123.28], ["s15", 129.78], ["s16", 137.32], ["s17", 141.28], ["s18", 147.2],
  ],

  // The film's parts, by the source second each starts on. Only the timeline view reads them (node ad.mjs timeline fahad): how long the hook
  // runs, when the offer starts. hook: the fear and the twist · proof: why Fahad wins · problem: you use 1% · solution: the course · offer: guarantee,
  // free session, 50 places · ask: sign up
  parts: [["hook", 40.08], ["proof", 48.86], ["problem", 73.02], ["solution", 97.88], ["offer", 123.28], ["ask", 147.2]],

  // Captions: mode, lines of [word, source second, highlight?]. A TALL group is a plate page (line 1 big, line 2 small).
  caps: [
    { m: "card", end: 40.81, l: [[["إذا", 40.14], ["أنت", 40.25], ["خايف", 40.41, H]]] },
    { m: "card", end: 42.03, l: [[["إن", 40.81], ["الـ", 40.87], ["AI", 40.89, H], ["راح", 41.29], ["يستبدلك", 41.49, H]]] },
    { m: "card", end: 43.47, l: [[["فأنا", 42.03], ["عندي", 42.47], ["لك", 42.65], ["خبر", 42.81, H], ["كويس", 43.09, H]]] },
    {
      m: "tall", end: 45.5,
      l: [
        [["هو", 43.5], ["إنه", 44.09], ["ترى", 44.33]],
        [["ما", 44.61, H], ["راح", 44.73, H], ["يستبدلك", 44.95, H]],
      ],
    },
    { m: "tall", end: 46.54, l: [[["ولكن", 45.94, H]]] },
    { m: "card", end: 48.5, l: [[["ترى", 46.94], ["فهد", 47.04, H], ["راح", 47.56], ["يستبدلك", 47.92, H]]] },
    { m: "card", end: 50.63, l: [[["لأن", 48.92], ["فهد", 49.23, H], ["قدر", 49.73], ["يسخّر", 50.27, H]]] },
    { m: "card", end: 51.72, l: [[["أدوات", 50.63], ["الـ", 51.19], ["AI", 51.21, H]]] },
    { m: "card", end: 54.3, l: [[["ويضاعف", 52.26], ["إنتاجيته", 52.79], ["100", 53.47, H], ["ضعف", 53.71, H]]] },
    { m: "card", end: 56.26, l: [[["وترى", 54.72], ["الناس", 54.95], ["اللي", 55.37], ["زي", 55.53], ["فهد", 55.67, H], ["هم", 56.13]]] },
    { m: "card", end: 59.04, l: [[["اللي", 56.6], ["يدوّر", 57.03, H], ["لهم", 57.29], ["سوق", 57.61, H], ["العمل", 57.99, H], ["اليوم", 58.45]]] },
    {
      m: "tall", end: 68.9,
      l: [
        [["مو", 66.42], ["لأن", 66.58], ["فهد", 66.74], ["أذكى", 67.12, H], ["منك", 67.36]],
        [["ولا", 68.0], ["لأنه", 68.1], ["عبقري", 68.24, H]],
      ],
    },
    {
      m: "tall", end: 71.34,
      l: [
        [["فقط", 69.1], ["لأنه", 69.35], ["قدر", 69.61]],
        [["يستغل", 69.83, H], ["هذه", 70.27], ["الأدوات", 70.57, H]],
      ],
    },
    { m: "card", end: 73.91, l: [[["وأدري", 73.22], ["إنك", 73.38], ["بتقول", 73.55]]] },
    { m: "card", end: 75.29, l: [[["أنا", 73.91], ["أستعمل", 74.17], ["ChatGPT", 74.65, H]]] },
    { m: "card", end: 76.64, l: [[["أنا", 75.29], ["أستعمل", 75.51], ["Gemini", 75.97, H]]] },
    { m: "card", end: 77.75, l: [[["وما", 77.04, H], ["أشوف", 77.19, H], ["الكلام", 77.45]]] },
    { m: "card", end: 78.76, l: [[["اللي", 77.75], ["أنت", 77.87], ["قاعد", 77.95], ["تقوله", 78.15]]] },
    { m: "card", end: 80.29, l: [[["والسبب", 79.28], ["بكل", 79.59], ["بساطة", 79.75, H]]] },
    { m: "card", end: 81.56, l: [[["هو", 80.29], ["إنك", 80.47], ["تستعملها", 80.73]]] },
    { m: "card", end: 83.48, l: [[["فقط", 81.78], ["1%", 82.0, H], ["من", 82.68], ["قدراتها", 82.98]]] },
    {
      m: "tall", end: 96.76,
      l: [
        [["وتحس", 93.77], ["وتقول", 94.55], ["إنها", 94.93]],
        [["عبارة", 95.21], ["عن", 95.65], ["غباء", 95.77, H], ["اصطناعي", 96.07, H]],
      ],
    },
    { m: "card", end: 99.77, l: [[["أنا", 98.08], ["عبدالله", 98.2, H], ["مهندس", 98.61, H], ["AI", 99.17, H]]] },
    { m: "card", end: 101.48, l: [[["خبرتي", 99.77], ["4", 100.33, H], ["سنين", 100.63, H]]] },
    { m: "card", end: 102.85, l: [[["ضغطت", 101.62], ["لك", 101.97], ["إياها", 102.25]]] },
    { m: "card", end: 106.0, l: [[["في", 102.85], ["كورس", 103.11], ["مدته", 103.73], ["ساعتين", 104.23, H], ["فقط", 105.62, H]]] },
    { m: "card", end: 107.98, l: [[["ياخذك", 106.4], ["من", 106.66], ["الصفر", 106.78, H], ["إلى", 107.18], ["الاحتراف", 107.36, H]]] },
    { m: "card", end: 109.2, l: [[["في", 108.3], ["هذه", 108.42], ["الأدوات", 108.6, H]]] },
    { m: "card", end: 117.9, l: [[["تدخل", 115.6], ["تختار", 116.4], ["خطتك", 116.7, H], ["التعليمية", 117.08, H]]] },
    { m: "card", end: 119.76, l: [[["تبي", 118.02], ["ChatGPT", 118.2, H], ["تبي", 118.83], ["Claude", 119.19, H]]] },
    { m: "card", end: 120.64, l: [[["كله", 119.9, H], ["موجود", 120.13, H]]] },
    { m: "card", end: 124.92, l: [[["ولك", 123.34], ["مني", 123.74], ["ضمان", 124.2, H], ["ذهبي", 124.54, H]]] },
    { m: "card", end: 125.8, l: [[["يصير", 124.92], ["أي", 125.4], ["شي", 125.66]]] },
    { m: "card", end: 127.06, l: [[["راح", 125.8], ["أرجّع", 126.1], ["لك", 126.35], ["فلوسك", 126.58, H]]] },
    { m: "card", end: 128.68, l: [[["حتى", 127.06], ["لو", 127.42], ["ما", 127.5], ["استفدت", 127.6, H], ["من", 127.96], ["الدورة", 128.14]]] },
    { m: "tall", end: 130.63, l: [[["والحين", 129.86]], [["يا", 130.12], ["جماعة", 130.23]]] },
    { m: "tall", end: 131.2, l: [[["في", 130.65], ["عرض", 130.79, H]]] }, // the offer word gets the big line to itself
    {
      m: "tall", end: 132.84,
      l: [
        [["إذا", 131.4], ["سجلت", 131.51, H]],
        [["في", 131.99], ["الدورة", 132.09]],
      ],
    },
    { m: "card", end: 139.59, l: [[["فبتاخذ", 137.56], ["معي", 137.93], ["استشارة", 138.25, H], ["مجانية", 138.91, H]]] },
    { m: "card", end: 141.0, l: [[["مدتها", 139.59], ["نص", 140.29, H], ["ساعة", 140.51, H]]] },
    { m: "card", end: 145.4, l: [[["يا", 141.3], ["جماعة", 141.4], ["ترى", 144.34], ["ما", 144.5], ["أقدر", 144.6], ["آخذ", 145.06]]] },
    { m: "card", end: 146.9, l: [[["أكثر", 145.4], ["من", 145.58], ["50", 145.7, H], ["شخص", 146.14, H]]] },
    { m: "card", end: 148.1, l: [[["لحقوا", 147.26], ["على", 147.5], ["العرض", 147.58, H]]] },
    { m: "card", l: [[["وسجلوا", 148.34], ["معنا", 148.64], ["حياكم", 149.0], ["الله", 149.44]]] },
  ],

  // Sound effects: [file in kit/sfx, scene, second inside that scene, volume]. Only where a sticker visibly lands.
  sfx: [
    ["pop", "s01", 1.3, 0.3], ["pop", "s01", 2.53, 0.3], // the chip takes the chair; the good-news card
    ["pop", "s02", 0.67, 0.3], ["pop", "s02", 1.56, 0.26],
    ["pop", "s02b", 0.28, 0.32], ["impact", "s02b", 1.09, 0.28], // Fahad takes the chair: the twist
    ["pop", "s03", 0.36, 0.28], ["click-soft", "s03", 1.61, 0.45],
    ["impact", "s04", 1.18, 0.28],
    ["pop", "s05", 0.93, 0.28], ["click-soft", "s05", 1.35, 0.4], ["ping", "s05", 3.33, 0.45],
    ["pop", "s06", 0.7, 0.28], ["pop", "s06", 1.68, 0.28], ["ping", "s06", 3.72, 0.45],
    ["pop", "s07", 1.5, 0.28], ["pop", "s07", 2.72, 0.28], ["pop", "s07", 4.43, 0.3],
    ["pop", "s08", 1.15, 0.26], ["impact", "s08", 2.42, 0.28],
    ["pop", "s09", 0.81, 0.26], ["pop", "s09", 1.94, 0.32],
    ["pop", "s10", 0.3, 0.28], ["pop", "s10", 1.75, 0.26],
    ["pop", "s11", 0.2, 0.28], ["pop", "s11", 2.47, 0.3],
    ["ping", "s12", 0.94, 0.45], ["pop", "s12", 1.66, 0.26],
    ["click-soft", "s13", 2.29, 0.45], ["click-soft", "s13", 3.21, 0.45], ["ping", "s13", 4.0, 0.45],
    ["pop", "s14", 1.17, 0.32], ["ping", "s14", 3.07, 0.45], // the gold seal; the money back
    ["pop", "s15", 0.94, 0.3], ["click-soft", "s15", 1.9, 0.45],
    ["pop", "s16", 1.46, 0.3], ["click-soft", "s16", 2.74, 0.4],
    ["impact", "s17", 1.92, 0.3],
    ["pop", "s18", 0.9, 0.3], ["click-soft", "s18", 1.18, 0.5], ["click-soft", "s18", 3.0, 0.4], // the press on the button
  ],
};
