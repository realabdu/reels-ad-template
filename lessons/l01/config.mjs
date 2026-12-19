// Lesson 1 of the Claude course: the course intro (who he is, who the course is for, what it gives, how to follow it). Phone camera only.
// Every time below is a SOURCE second of assets/talk.mp4 (the camera's clock). After an edit: node lesson.mjs build l01
export default {
  title: "حياكم في دورة Claude",
  number: 1,
  source: "/home/abdu/course-recordings/PXL_20261214_200644092.mp4",
  lang: "ar",
  endHold: 1.5,

  // What stays: the last complete take of every line. The build trims the pauses inside each take.
  takes: [
    [61.95, 85.5, "second opening: 1% of Claude today, 150% after the course"],
    [108.3, 113.8, "who he is (third take), up to «ومدير منتجات»"],
    [142.4, 151.5, "the past years spent on these tools (last take)"],
    [203.0, 210.9, "Claude changed his career (last take; its «وبكل أمانة يا جماعة» is dropped: the next line opens with it)"],
    [231.4, 248.7, "not selling dreams: how he uses Claude himself (third take)"],
    [270.7, 305.95, "who the course is for (second take); these tools give bigger chances"],
    [317.3, 349.3, "the presentation built with Claude (second take); financial models"],
    [365.5, 385.9, "the advice: apply, apply, apply"],
    [389.0, 421.9, "the aim: the foundations, so every update is understood; what we will learn"],
    [432.3, 439.11, "the goodbye (third take)"],
  ],

  // Cut out of the takes, on the quiet dips: lines started twice.
  drop: [
    [203.0, 204.64], // «وبكل أمانة يا جماعة», said again at 231.6
    [278.13, 281.76], // «سواء كنت موظف أو حتى غير موظف», said again longer right after (a breath of silence is left before it). «وأعمال» ends at 278.12; from 278.16 the «س» of the dropped «سواء» is already heard
    [289.3, 295.42], // «أنا مؤمن أن استغلال هذا», restarted twice (whisper heard only two of the three)
    [242.58, 246.28], // «بجودة أعلى», said again with «ووقت أقل»
    [341.72, 345.3], // «لكن اليوم الحمد لله Claude تطور وصار», restarted (whisper did not hear the second one)
    [378.45, 382.15], // «لأن التطبيق هي أفضل طريق», restarted
    [396.25, 400.6], // «وتقدر أنت إذا نزل أي تحديث سواء على النموذج», restarted
  ],

  keep: [[280.8, 281.92]], // the silence before the kept «سواء»: with the drop above, 0.14 s of it stays, so the join is not breathless

  parts: [["المقدمة", 62], ["من أنا", 108.76], ["الدورة لمن؟", 271.12], ["تجربتي", 317.74], ["النصيحة", 365.88], ["الهدف", 389.34]],

  modes: [
    ["full", 0], ["board", 70.38], ["full", 108.3], ["board", 204.64], ["full", 317.5], ["board", 330.6], ["full", 388.6], ["board", 399.9], ["full", 431.9],
  ],

  scenes: [
    ["s01", 70.38, { kind: "number", from: 10, to: 1, suffix: "%", at: 72.13, label: "من قدرات Claude", labelAt: 73.03 }],
    ["s02", 77.67, { kind: "number", from: 100, to: 150, suffix: "%", at: 79.31, label: "من قدرات Claude", labelAt: 80.97, sub: "الأداة العظيمة اللي غيّرت حياتنا", subAt: 82.33 }],
    ["s03", 204.64, { kind: "note", text: ["Claude غيّر", "*مساري المهني*"], drawing: "claude.svg", sub: "مهام أكثر.. ومناصب أعلى", subAt: 207.84 }],
    ["s04", 231.62, { kind: "versus", head: "بكل أمانة يا جماعة", a: ["أبيعكم أحلام", 233.91, "sparkle", "x"], b: ["كيف أستعمله", 236.15, "wrench", "ok"], vs: false }],
    ["s05", 239.81, { kind: "flow", head: "أنجز مهامي بـClaude", items: [["جودة أعلى", 246.33, "star"], ["وقت أقل", 247.17, "clock"]], sign: "+" }],
    ["s06", 271.12, { kind: "title", text: "السؤال الأهم", sub: "الدورة هذي لمن؟", subAt: 272.44 }],
    ["s07", 274.32, { kind: "points", head: "لأي شخص يبي ينجز مهام وأعمال", items: [["موظف", 282.49, "laptop"], ["معلم", 282.97, "book"], ["طالب", 283.51, "bulb"], ["دكتور", 285.27, "person"]] }],
    ["s08", 295.42, { kind: "list", head: "تسخير هذه الأدوات يعطيك", ticks: true, items: [["فرص أكبر في المستقبل", 299.06], ["أداء أفضل في الوظيفة", 300.9], ["مخرجات رائعة جداً", 303.32]] }],
    ["s09", 330.6, { kind: "note", text: ["أشياء ما كنت أتخيل", "أني *أسويها*"], drawing: "chart", sub: "مثلاً: النماذج المالية", subAt: 335.66 }],
    ["s10", 339.56, { kind: "flow", head: "Claude زمان.. واليوم", items: [["إضافة Excel", 340.7, "excel"], ["أشياء أعم", 347.69, "rocket"]] }],
    ["s11", 365.88, { kind: "term", term: "نصيحتي", drawing: "bulb", def: "دائماً *طبّق*", defAt: 368.86, more: "كلام بعضه نظري.. وبعضه عملي", moreAt: 371.28 }],
    ["s12", 373.36, { kind: "list", head: "أهم شي لازم تسويه", items: [["تطبّق", 375.76], ["ثم تطبّق", 376.78], ["ثم تطبّق", 377.72]] }],
    ["s13", 382.2, { kind: "note", text: ["التطبيق", "*أفضل طريقة للتعلّم*"], drawing: "target" }],
    ["s14", 399.9, { kind: "flow", head: "إذا نزل أي تحديث", items: [["تحديث جديد", 402.11, "refresh"], ["تفهمه", 406.89, "bulb"], ["تتعامل معه", 407.93, "check"]] }],
    ["s15", 411.81, { kind: "list", head: "بنتعلّم كيف", items: [["تكتب Prompt صح", 413.01], ["تأمر الذكاء الاصطناعي صح", 414.57], ["تتعامل وتتكلم معه", 417.31]] }],
  ],
  marks: [],

  // Whisper's mistakes, everywhere in the lesson.
  swap: [
    ["كلود", "Claude"], ["كلوت", "Claude"], ["Cloud", "Claude"], ["ما هو", "ناوي"], ["الأداء", "الأداة"], ["بصيباح", "مصيباح"], ["أعطيكم", "يعطيكم"],
    ["10 %", "10%"], ["1 %", "1%"], ["100 %", "100%"], ["150 %", "150%"], ["أصطناعي", "اصطناعي"], ["سنين", "السنين"], ["الماضي", "الماضية"],
    ["مسار", "مساري"], ["وخليني", "وخلاني"], ["بجاي", "جاي"], ["بالـ AI", "بالـAI"], ["أبيعلمكم", "أبي أعلمكم"], ["يجمعه", "يا جماعة"],
    ["أخذ", "آخذ"], ["الإكسل", "Excel"], ["تسوي", "تسويه"], ["كالنموذج", "كان النموذج"], ["برامج", "Prompt"], ["في هذا الدورة", "في هذه الدورة"], ["يا جماعة", "يا جماعة"],
  ],
  // Three restarts whisper skipped: its words there sit on the wrong seconds, so they are removed and written again by hand (seconds read from the loudness of the sound).
  fix: [[69.83, ""], [245.63, ""], [294.16, ""], [345.53, ""], // 69.83: «يمكن» is said after the pause, with the board
    [289.15, ""], [344.02, ""], // «أنا» and «يقدر» of dropped restarts: whisper timed them onto kept footage, so the caption showed them twice
    [298.4, "رح يعطيك"], [300.3, "وبيخلي"], [304.12, "بتكون"]], // he speaks dialect here; whisper wrote «سيعطيك», «ويجعل», «ستكون»
  add: [
    [70.39, "يمكن", 0.2],
    [246.33, "بجودة", 0.3], [246.68, "أعلى", 0.35], [247.17, "ووقت", 0.3],
    [295.48, "أنا", 0.3], [295.8, "مؤمن", 0.25], [296.06, "أن", 0.2], [296.3, "استغلال", 0.5], [297.12, "هذه", 0.25], [297.4, "الأدوات", 0.4], [297.92, "وتسخيرها", 0.45],
    [345.36, "ولكن", 0.22], [345.6, "الحمد", 0.2], [345.82, "لله", 0.2], [346.12, "اليوم", 0.25], [346.48, "Claude", 0.28], [346.8, "تطور", 0.22], [347.04, "وصار", 0.2], [347.26, "يقدر", 0.2], [347.48, "ينجز", 0.2],
  ],
  // Caption lines start with the sentence.
  breaks: [65.13, 73.57, 75.73, 81.85, 110.29, 146.27, 206.56, 232.69, 235.07, 239.81, 273.81, 281.92, 286.49, 300.3, 303.32, 323.18, 325.34, 327.22, 330.72, 334.9, 336.94,
    339.08, 345.36, 369.32, 373.36, 391.3, 392.9, 405.93, 408.77, 411.81, 413.91, 416.73, 419.57, 434.13, 436.17, 437.49],
  key: [79.31, 205.76, 368.86, 409.59],
  sfx: [],
};
