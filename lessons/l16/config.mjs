// Lesson 16 of the Claude course, the finale: not really the end (the course will be updated), the foundations, apply what you learn,
// keep in touch, goodbye. Phone camera only. Every time below is a SOURCE second of assets/talk.mp4. After an edit: node lesson.mjs build l16
export default {
  title: "مو النهاية!",
  number: 16,
  source: "/home/abdu/course-recordings/PXL_20261216_163745380.mp4",
  lang: "ar",
  endHold: 1.5,

  // Three openings: the third (30.86) is the complete one. Speech ends 92.42; he gets up after, so the take ends in the silence before.
  takes: [
    [30.7, 92.6, "third opening, the updates, the foundations, apply, contact, goodbye"],
  ],

  drop: [
    [63.2, 66.45], // «واللي راح يخلي» abandoned, then «اللي راح يثبت معرفتك» said again: the first «يثبت معرفتك» stays, then «واللي راح يخليك»
    [87.55, 89.55], // «فأنا متاح أعطـ», restarted as «فأنا متاح يعطيكم ألف عافية»
  ],

  parts: [["مو النهاية", 30.86], ["التحديثات", 37.42], ["التطبيق", 55.16], ["التواصل", 82.02]],

  modes: [["full", 0], ["board", 37.2], ["full", 81.8]],

  scenes: [
    ["s01", 37.2, { kind: "flow", head: "الدورة بتتحدّث", items: [["دروس جديدة", 40.68, "book"], ["تعديل الدروس", 41.6, "refresh"], ["خاصية جديدة", 43.88, "sparkle"]] }],
    ["s02", 48.3, { kind: "points", head: "بيوصلك تنبيه", items: [["email", 49.98, "mail"], ["WhatsApp", 50.92, "chat"]] }],
    ["s03", 54.6, { kind: "note", text: ["الدورة هذي", "*أساسيات* المجال"], drawing: "layers", sub: "اللي تثبّت معرفتك", subAt: 61.86 }],
    ["s04", 66.45, { kind: "flow", head: "تتمكّن من الأداة", items: [["إنجاز أكثر", 70.34, "check"], ["وقت أكثر", 71.38, "clock"]], sign: "+" }],
    ["s05", 73.9, { kind: "term", term: "التطبيق", drawing: "target", def: "طبّق على كل درس", defAt: 77.1, more: "وجرّبه في حياتك الحقيقية", moreAt: 78.18 }],
  ],
  marks: [],

  swap: [["كلود", "Claude"], ["بصيباح", "مصيباح"], ["أعطيكم", "يعطيكم"]],
  fix: [[49.08, ""]], // heard as «مكتبة» three times; it does not read in the sentence, so it is left out of the caption (open question)
  add: [],
  breaks: [37.42, 43.18, 45.18, 48.44, 55.16, 66.58, 74.02, 75.2, 78.18, 80.28, 82.02, 84.2, 89.64, 90.54],
  key: [35.24, 83.18],
  sfx: [],
};
