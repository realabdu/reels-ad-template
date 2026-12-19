// Lesson 12 of the Claude course: skills (المهارات): what a skill is, finding one in Plugins, a skill that is not there (ask Claude),
// installing the three Claude found inside the project, and running one with a slash command.
// Every time below is a SOURCE second of assets/talk.mp4 (the camera's clock). After an edit: node lesson.mjs build l12
export default {
  title: "المهارات في Claude",
  number: 12,
  source: "/home/abdu/course-recordings/PXL_20261216_145233225.mp4",
  screen: "/home/abdu/course-recordings/2026-12-16_17-52-38_screen.mkv",
  lang: "ar",
  endHold: 1.5,

  // What stays: the last complete take of every line. The build trims the pauses inside each take.
  takes: [
    [14.26, 493.01, "the whole sitting; restarts and the interruption are dropped below"],
  ],

  // Cut out of the take: a line said twice, a sentence abandoned halfway, the visitor, the first try at the upload.
  drop: [
    [15.35, 18.4], // «والآن بنكمل الشرح»: said again in full
    [24.2, 28.35], // «الـ skills هي عبارة عن مجموعة معرفة»: said again as «ملف فيه معرفة متخصصة»
    [40.35, 42.35], // «بدون أي مهارات في الأمـ..» before the same words again
    [57.7, 58.92], // «وين أحمل هذه المهارات» before «وين أحصلها»
    [71.75, 72.8], // «آه خ..»
    [77.5, 85.5], // «ممكن مثلا أبحث عن الـ finance..»: said again
    [88.6, 95.5], // «وين وين وين» while he looks for it
    [126.3, 138.9], // «تساعد آآ المؤسس على فهم آآ.. هنا مثلا هذه الخص..»: restarted; the clean «تساعد المؤسس على معرفة الدخل» stays
    [144.5, 145.52], // «فحتـ.. تبـ.. تبـ..» before the clean «حتى لو تضغط»
    [160.4, 162.85], // «وبعد ذلك المهارة مضافة في الـ..» before «بعد ذلك تكون المهارة مضافة»
    [178.3, 179.4], // the first «فأذكر»
    [193.8, 201.5], // «بكل بساطة يا جماعة أسأل Claude وأقول له.. حياك الله»: someone came in; said again
    [250.2, 253.55], // «تشرح لكم مهارة معينة بكل..» before the same words again
    [255.5, 258.35], // «فالفكرة باختصار إنه بإمكانك إنك تحـ..»: said again
    [262.7, 263.95], // «فقط خذ» before the same words again
    [281.7, 315.4], // the first try at the upload («أو أقدر إني آخذ رابط..»), the frozen screen, «أو.. أو..»: said again cleanly
    [327.5, 339.9], // «ممتاز بتلاحظون.. شوفوا بتلاحظون الآن إنه هو وش سوى.. ممتاز بت..»: said again
    [383.0, 384.95], // «اللي هي لأتمـ..» before the same words again
    [391.5, 400.7], // «أقدر أقول له.. أقدر في الشات أحط اللي هي الـ dash.. أقدر في الشات»: said again
    [463.8, 469.5], // «طيب، المطلوب منك الآن ثبت ثلاث مهارات»: said in full in the goodbye («فنصيحة ثبتوا ثلاث مهارات..»)
  ],

  parts: [["المقدمة", 14.26], ["الـ Plugins", 57.65], ["مهارة جديدة", 188.9], ["التثبيت", 269.7], ["التفعيل", 389.0], ["دورك", 469.5]],

  modes: [
    ["full", 14.26], ["board", 22.6], ["screen", 57.65], ["board", 164.6], ["full", 188.9], ["screen", 204.3], ["board", 239.6],
    ["screen", 269.7], ["board", 350.75], ["screen", 359.45], ["board", 435.3], ["full", 469.5], ["board", 478.4], ["full", 490.4],
  ],

  scenes: [
    ["s01", 22.6, { kind: "term", term: "Skills", def: "ملف فيه معرفة متخصصة", defAt: 29.62, more: "تثبّته في Claude", moreAt: 31.66, drawing: "book" }],
    ["s02", 36.1, { kind: "note", text: ["أنت شغال في *المالية*"], drawing: "chart" }],
    ["s03", 39.2, { kind: "note", text: ["Claude بدون مهارات"], drawing: "brain", sub: "يعتمد على ذكاء النموذج البحت", subAt: 48.4 }],
    ["s04", 50.6, { kind: "flow", head: "كيف أخليه أفضل في المالية؟", items: [["Claude", 51.98, "claude.svg"], ["معرفة متخصصة", 55.32, "book"]], sign: "+" }],
    ["s05", 164.6, { kind: "list", head: "بعد ما تضيفها", items: [["تطلب أي مهمة مالية", 165.58], ["Claude يستعملها تلقائيًا", 172.1, "ok"], ["أو تقول له: استعمل مهارة Equity Research", 180.06, "ok"]] }],
    ["s06", 239.6, { kind: "points", head: "وين تلقى مهارات؟", items: [["اسأل Claude", 240.26, "claude.svg"], ["Google", 242.86, "search"], ["مقاطع التواصل", 245.36, "phone"]] }],
    ["s07", 258.3, { kind: "note", text: ["مهارات في أي مكان", "*في الإنترنت*"], drawing: "browser", sub: "خذ رابطها وأعطه Claude.. وهو يثبتها", subAt: 264.9 }],
    ["s08", 350.75, { kind: "note", text: ["مهارة داخل المشروع", "*في سياق المشروع*"], drawing: "folder", sub: "Claude يثبتها ويعدّلها لمشروعك", subAt: 354.5 }],
    ["s09", 435.3, { kind: "list", head: "قوة الـ Skills", items: [["تفعّلها أنت بأمر", 438.33, "ok"], ["أو Claude يفعّلها بنفسه", 439.65, "ok"], ["أقوى في سياق المشروع", 442.33, "ok"]] }],
    ["s10", 446.0, { kind: "versus", head: "وين تستعملها؟", a: ["داخل المشروع", 447.63, "folder"], b: ["برا المشروع", 449.53, "file"], vs: "أو" }],
    ["s11", 452.4, { kind: "note", text: ["مهام ثقيلة؟"], drawing: "folder", sub: "الأفضل تستعملها في سياق المشروع", subAt: 453.95 }],
    ["s12", 478.4, { kind: "list", head: "واجبك", items: [["ثبّت 3 مهارات في مجالك", 479.49], ["أعطِ Claude رابطها", 482.31], ["أو من الـ Plugins", 486.81]] }],
  ],

  // The screen: Plugins (search, categories, Finances, equity-research), the project «المالية» (the request, Claude's answer,
  // the three skills it wrote and he saves), then the slash command.
  marks: [
    [62.0, 63.4, [0.005, 0.325, 0.166, 0.365], "Plugins"],
    [63.5, 66.9, [0.258, 0.155, 0.698, 0.19], "financial"],
    [67.0, 69.2, [0.26, 0.2, 0.7, 0.7]],
    [72.8, 74.8, [0.25, 0.42, 0.91, 0.66], "التخصصات"],
    [74.8, 76.0, [0.84, 0.425, 0.915, 0.455], "Show all"],
    [95.6, 97.6, [0.43, 0.62, 0.53, 0.67], "Finances"],
    [101.1, 104.1, [0.7, 0.19, 0.84, 0.245], "Connectors و Skills"],
    [106.9, 111.7, [0.255, 0.395, 0.85, 0.92], "الربط الخارجي"],
    [124.0, 126.3, [0.255, 0.12, 0.43, 0.2], "Equity Research"],
    [138.9, 145.8, [0.255, 0.39, 0.685, 0.66], "Skills"],
    [146.3, 153.8, [0.265, 0.445, 0.685, 0.6], "معرفة عميقة"],
    [157.4, 158.8, [0.87, 0.145, 0.91, 0.185], "Add"],
    [162.9, 164.5, [0.86, 0.035, 0.995, 0.105], "مضافة"],
    [205.8, 207.3, [0.255, 0.205, 0.585, 0.29], "المالية"],
    [270.0, 272.9, [0.225, 0.52, 0.645, 0.71], "3 مهارات"],
    [273.6, 278.6, [0.185, 0.78, 0.655, 0.875]],
    [315.5, 317.0, [0.865, 0.155, 0.91, 0.19], "Add"],
    [317.0, 319.0, [0.77, 0.205, 0.91, 0.24], "Upload plugin"],
    [319.0, 321.4, [0.255, 0.38, 0.91, 0.49], "ملفات الـ skill"],
    [340.0, 345.4, [0.205, 0.13, 0.64, 0.7], "Save plugin"],
    [345.4, 350.7, [0.205, 0.205, 0.635, 0.255], "في سياق الرواد"],
    [361.9, 364.3, [0.205, 0.175, 0.34, 0.2], "Sales Forecasting"],
    [370.8, 372.0, [0.59, 0.655, 0.635, 0.705], "Save"],
    [375.8, 378.4, [0.205, 0.17, 0.34, 0.2], "Sales Dashboard"],
    [378.8, 380.4, [0.59, 0.655, 0.635, 0.705], "Save"],
    [382.1, 386.0, [0.205, 0.445, 0.34, 0.475], "Finance Automation"],
    [386.0, 387.8, [0.59, 0.575, 0.635, 0.615], "Save"],
    [389.1, 391.4, [0.205, 0.14, 0.64, 0.48], "3 مهارات محفوظة"],
    [401.6, 403.2, [0.19, 0.83, 0.22, 0.88], "+"],
    [405.8, 408.4, [0.2, 0.755, 0.35, 0.79], "Slash commands"],
    [409.0, 414.7, [0.205, 0.5, 0.385, 0.67], "Skills"],
    [416.2, 417.5, [0.205, 0.525, 0.385, 0.57]],
    [427.5, 431.0, [0.505, 0.61, 0.64, 0.66], "الأمر"],
  ],
  zooms: [
    [211.5, 232.8, [0.1, 0.45, 0.7, 0.95]],
  ],

  // Private details on the screen, blurred for the seconds they show.
  hide: [
    [57.0, 62.6, [0.36, 0.66, 0.81, 0.88]], // the home page's "Recent artifacts" (titles of his other work)
    [61.9, 67.2, [0.255, 0.468, 0.6, 0.566]], // "Your plugins": the custom connector with his company's dev server address
    [314.9, 317.6, [0.255, 0.468, 0.6, 0.566]], // the same row behind the Add menu
    [205.3, 207.4, [0.585, 0.205, 0.91, 0.47]], [205.3, 207.4, [0.255, 0.295, 0.585, 0.47]], // the names of his other projects
    [325.4, 327.6, [0.585, 0.205, 0.91, 0.47]], [325.4, 327.6, [0.255, 0.295, 0.585, 0.47]],
    [449.7, 454.0, [0.585, 0.205, 0.91, 0.47]], [449.7, 454.0, [0.255, 0.295, 0.585, 0.47]],
  ],

  // Whisper's mistakes, everywhere in the lesson. Phrases before the single words they contain.
  swap: [
    ["كلود", "Claude"], ["claude", "Claude"], ["اه", ""], ["خ", ""],
    ["هي ندخل", "هنا ندخل"],
  ],
  fix: [[144.56, "حتى"], [326.26, "خلنا"], [326.42, "نشوف وش"], [390.37, "أفعّل"], [447.63, "في المشروع"]],
  add: [],
  key: [21.46, 172.1, 436.63],
  breaks: [],
  sfx: [],
};
