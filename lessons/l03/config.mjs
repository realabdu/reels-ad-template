// Lesson 3 of the Claude course: where to use Claude (the browser, the phone, the desktop app). The worked example of the course format.
// Every time below is a SOURCE second of assets/talk.mp4 (the camera's clock). After an edit: node lesson.mjs build l03
export default {
  fast: true, // approved and final with silent mouse work played fast; newer lessons cut it
  title: "وين نستعمل Claude؟",
  number: 3,
  source: "/home/abdu/course-recordings/PXL_20261214_215513547.mp4",
  screen: "/home/abdu/course-recordings/2026-12-15_00-55-19_screen.mkv",
  lang: "ar",
  endHold: 1.5,

  // What stays: the last good take of every line. The build trims the pauses inside each take.
  takes: [
    [79.0, 93.4, "third opening, up to «طرق استعمال Claude مختلفة»"],
    [100.0, 118.6, "«كل طريقة لها هدف معين يختلف» (the complete take of three), the three places"],
    [124.9, 149.95, "the browser: cannot reach the files on the computer (second start)"],
    [160.5, 175.0, "the web suits tasks whose files are in the cloud (second start)"],
    [200.2, 209.95, "on the web it cannot control the computer"],
    [228.8, 313.15, "the browser is limited (third wording); number two: the phone; the third way: the app, up to «أقصد بذلك»"],
    [318.6, 340.3, "the app on Windows or Mac controls the computer"],
    [343.3, 396.3, "the first key: install the app; is it safe; two requests"],
    [400.0, 441.25, "the cloud is for later; one step at a time; advanced lessons: work from anywhere; thanks"],
    [445.7, 451.6, "the closing (second take)"],
  ],

  // Cut out of the takes, on the quiet dips: a stumble; the phone line, whose first take stops after «ولكن بالجوال ممتاز جدا» and whose
  // second take carries on from «في سياق»; a false start before «ويكون»; «لكن هذا» said twice; a line said twice.
  drop: [[83.4, 86.5], [258.32, 274.76], [370.9, 371.47], [377.9, 378.4], [411.2, 412.97], [420.95, 426.1]],

  parts: [["المقدمة", 79], ["المتصفح", 124.9], ["الجوال", 243.08], ["التطبيق", 298.69], ["الأمان", 355.41], ["الخلاصة", 386.72]],

  modes: [
    ["full", 79], ["board", 89.93], ["screen", 127.3], ["board", 131.45], ["full", 282.05], ["board", 298.69], ["screen", 318.6], ["board", 326.3],
    ["full", 355.41], ["board", 359.79], ["full", 399.54], ["board", 404.02], ["full", 416.18], ["board", 430.31], ["full", 439.35], ["board", 445.7],
  ],

  scenes: [
    ["s01", 89.93, { kind: "note", text: ["طرق استعمال Claude", "*مختلفة*"], sub: "كل طريقة لها هدف معين", subAt: 99.9 }],
    ["s02", 103.13, { kind: "points", head: "عندنا مهمة.. وين نشغّلها؟", items: [["المتصفح", 110.05, "browser"], ["اللابتوب", 112.9, "laptop"], ["الجوال", 115.0, "phone"]] }],
    ["s03", 125.0, { kind: "title", n: 1, text: "المتصفح" }],
    ["s04", 131.49, { kind: "points", head: "ما يوصل لملفات جهازك", items: [["ملفات الشركة", 141.1, "folder"], ["Excel", 142.6, "excel"], ["PowerPoint", 143.1, "slides"], ["PDF", 144.9, "pdf"]] }],
    ["s05", 160.6, { kind: "points", head: "الويب ممتاز لما الملفات على الكلاود", items: [["الكلاود", 170.9, "cloud"], ["Google Drive", 171.9, "folder"], ["OneDrive", 173.1, "folder"]] }],
    ["s06", 200.3, { kind: "list", head: "ومن الويب ما يقدر", items: [["يتحكم بجهازك", 203.4, "x"], ["يفتح المتصفح", 204.9, "x"], ["ينجز مهام داخل الجهاز", 207.5, "x"]] }],
    ["s07", 228.9, { kind: "list", head: "المتصفح محدود في", items: [["المهام الثقيلة", 234.0], ["اللي تأخذ وقت طويل", 236.3], ["اللي تتطلب التحكم بجهازك", 237.8]] }],
    ["s08", 243.08, { kind: "title", n: 2, text: "Claude بالجوال", sub: "تقريبا نفس اللي بالمتصفح", subAt: 253 }],
    ["s09", 274.8, { kind: "note", text: ["ممتاز وانت", "*برا البيت*"], drawing: "phone", sub: "تبي تنجز مهمة معينة", subAt: 277.6 }],
    ["s10", 298.69, { kind: "title", n: 3, text: "تطبيق Claude", sub: "أفضل طريقة وأكثرها اعتمادية", subAt: 301.5 }],
    ["s11", 306.35, { kind: "note", text: ["تطبيق Claude", "على *الجهاز نفسه*"], drawing: "laptop", sub: "Windows أو Mac", subAt: 310.0 }],
    ["s12", 326.3, { kind: "points", head: "تخيّل Claude يتحكم بجهازك", items: [["الماوس", 329.7, "mouse"], ["التطبيقات", 331.7, "layers"], ["المهام", 333.1, "check"], ["الإيميلات", 338.3, "mail"]] }],
    ["s13", 343.3, { kind: "term", term: "أول مفتاح", drawing: "key", def: "حمّل التطبيق على جهازك", defAt: 348.2, more: "تعطيه صلاحيات لإنجاز مهام كثير", moreAt: 353.1 }],
    ["s14", 359.79, { kind: "note", text: ["Claude يطلب منك", "*الإذن*"], drawing: "shield", sub: "ونتحكم بصلاحياته مع بعض", subAt: 365.9 }],
    ["s15", 371.5, { kind: "list", head: "عن تجربة سنين", items: [["ما عانيت من مشاكل أمنية", 376.6, "ok"], ["ولا من حذف ملفات", 379.7, "ok"]] }],
    ["s16", 386.72, { kind: "list", head: "أطلب منكم أمرين", items: [["حمّلوا Claude على اللابتوب", 391.2], ["حمّلوا Claude على الجوال", 394.6]] }],
    ["s17", 404.02, { kind: "term", term: "الكلاود", drawing: "cloud", def: "سيرفرات Claude نفسها", defAt: 407.6, more: "شيء متقدم.. نبدأ حبة حبة", moreAt: 413.7 }],
    ["s18", 430.31, { kind: "points", head: "تنجز المهام من أي مكان", items: [["بالجوال", 431.9, "phone"], ["مسافر", 433.0, "plane"], ["بالسيارة", 434.0, "car"]] }],
    ["s19", 445.7, { kind: "flow", head: "حمّلوا التطبيق", items: [["الجوال", 447.7, "phone"], ["اللابتوب", 448.7, "laptop"]], sign: "+" }],
  ],

  marks: [[127.5, 131.3, [0.36, 0.38, 0.86, 0.68], "claude.ai"], [319.2, 326.2, [0.318, 0.365, 0.872, 0.685], "تطبيق Claude"]],

  // Whisper's mistakes, everywhere in the lesson.
  swap: [
    ["cloud", "Claude"], ["كلود", "Claude"], ["كلاود", "Claude"], ["وكلود", "وClaude"], ["لكلود", "لـClaude"],
    ["اكسلو لبوربوينت", "Excel أو PowerPoint"], ["بي دي افس", "PDF"], ["جوجل درايف", "Google Drive"], ["وين درايف", "OneDrive"],
    ["تاخذها", "تاخذ"], ["الكلود", "الكلاود"], ["تحكم بجهازك", "يتحكم بجهازك"], ["يبتح", "يفتح"], ["لتأخذ", "اللي تأخذ"], ["لتطلب", "اللي تتطلب"], ["لأنهاءها", "لإنهائها"],
    ["بالماوسف", "بالماوس في"], ["ايميات", "إيميلات"], ["وأدني", "وأدري"], ["وحبطا منكم", "وأحب أطمنكم"], ["ما بعضك ينفذ تحكم", "مع بعض كيف نتحكم"],
    ["لدي", "لي"], ["أجل", "أشياء"], ["وتقدم", "متقدم"], ["ستعملونها", "تستعملونها"], ["أضيكم", "يعطيكم"], ["مع المكتب", "على المكتب"], ["هدف معينة", "هدف معين"], ["شي معينة", "شي معين"],
  ],
  // Words whisper did not hear, and words it timed inside the pause before them (their captions came out in the wrong order):
  // those are taken out with fix and put back with add on the second they are spoken.
  add: [[78.2, "في", 1.1], [160.8, "لذلك", 0.4], [328.18, "ان", 0.14], [328.44, "Claude", 0.3], [382.3, "معه", 0.14],
    [413.0, "لكن", 0.2], [413.2, "هذا", 0.3], [413.52, "شيء", 0.2], [439.06, "في", 0.08], [439.16, "البيت", 0.22]],
  fix: [[99.85, "كل طريقة"], [274.03, ""], [327.66, "", 2], [394.64, "حملوا"], [404.02, "زي مثلا"], [411.2, "", 3], [438.63, "", 2]],
  key: [92.49, 231.71, 344.24, 364.75],
  sfx: [],
};
