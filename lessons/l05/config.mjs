// Lesson 5 of the Claude course: the tool and the models (Sonnet, Opus, Fable), which one to use, effort, and the usage limits.
// Every time below is a SOURCE second of assets/talk.mp4 (the camera's clock). After an edit: node lesson.mjs build l05
export default {
  fast: true, // approved and final with silent mouse work played fast; newer lessons cut it
  title: "أي نموذج أستعمل؟",
  number: 5,
  source: "/home/abdu/course-recordings/PXL_20261214_221658449.mp4",
  screen: "/home/abdu/course-recordings/2026-12-15_01-16-54_screen.mkv",
  lang: "ar",
  endHold: 1.5,

  // What stays: the last complete take of every line. The build trims the pauses inside each take.
  takes: [
    [54.3, 111.6, "fifth opening; Anthropic made a tool and a model; three families; versions"],
    [119.1, 163.7, "tool against model: the model is the brain behind the tool"],
    [169.3, 195.5, "the question: which model; by subscription (90 riyals: Opus, above: Fable)"],
    [207.5, 220.2, "nobody should use Sonnet (the 'number one' start before it is out)"],
    [228.3, 256.5, "the three families: three criteria (the second start of the sentence)"],
    [258.8, 294.2, "Sonnet, Opus, Fable by cost, speed, intelligence"],
    [295.5, 334.5, "when to use each: Claude's own descriptions in the model menu"],
    [338.3, 406.1, "mostly Opus is enough; effort: stay on Recommended, High when stuck, never Extra or Max"],
    [407.7, 438.9, "the recap: Opus medium, Opus high, Fable medium, Fable high"],
    [445.25, 560.8, "the usage limits page: weekly, Claude Duet credit, Fable, the limit reset (second start)"],
    [562.3, 589.66, "sorry it was long; step by step; goodbye"],
  ],

  // Cut out of the takes: a line said twice, a sentence abandoned halfway.
  drop: [
    [102.27, 107.25], // «كل نموذج له» twice more
    [134.2, 139.1], // «لذلك النموذج هو العقل» said again
    [141.62, 145.73], // «غير Claude ونلاحظ أنها مبنية، أدوات»: abandoned, said again (cut in the dip before each «غير», not inside «Claude»)
    [149.7, 153.8], // «Fable هو نموذج أو.. Claude»: abandoned
    [179.2, 180.45], // «مثل ما قلنا» before «مثل ما قلنا سابقا»
    [185.3, 190.7], // «فأنت مالك إلا Opus» again, «أو»
    [215.2, 218.1], // «ولكن في بعض الأحيان يكون»: abandoned
    [242.0, 243.18], // «والمعيار» before «والمعيار الثاني»
    [249.88, 252.97], // «لأنها بتأثر على أداء النموذج» the first of two
    [316.9, 322.0], // «Opus كاتبين أن للتاسكات المعقدة»: said again in full
    [345.2, 348.2], // «ولكن» alone
    [390.8, 392.2], // «إذا أنت في مهـ»: abandoned, said again in full
    [402.2, 403.92], // «ما تحتاجهم، في الغالب» before «في الغالب أنك ما تحتاجهم»
    [418.9, 421.79], // «إذا حسيت أن الأمور عاقت، استـ» before the same sentence with «ما ضبطت»
    [487.3, 489.0], // «كذلك» alone
    [492.3, 496.6], // «كان موجود بس الآن شالوه، بعض الأحيان يكون موجود» (he had folded the row himself)
    [543.5, 552.15], // «وشوف إذا Claude معطينك حد استخدام»: said again with the right word, and «وشوف إذا» once more before it
    [567.05, 576.9], // «لا تشيلون هم» twice before the complete one
    [583.95, 585.62], // «وتستوعبـ، وتستوعبها» twice more after the complete «وتستوعبها», before «حبة حبة»
  ],

  parts: [["المقدمة", 54.5], ["الأداة والنموذج", 67.4], ["العوائل الثلاث", 169.4], ["Effort", 348.25], ["الخلاصة", 407.75], ["حدود الاستخدام", 445.3]],

  modes: [
    ["full", 54.3], ["board", 67.4], ["screen", 78.95], ["board", 83.95], ["full", 169.4], ["board", 180.45], ["screen", 295.6], ["full", 338.3],
    ["screen", 348.25], ["board", 407.75], ["full", 445.3], ["screen", 454.3], ["board", 489.1], ["screen", 510.3], ["full", 560.7],
  ],

  scenes: [
    ["s01", 67.4, { kind: "note", text: ["شركة اسمها", "*Anthropic*"], drawing: "anthropic.svg", sub: "شركة AI", subAt: 71.05 }],
    ["s02", 73.0, { kind: "flow", head: "قدّمت شيئين", items: [["أداة", 76.12, "wrench"], ["نموذج", 77.72, "brain"]], sign: "+" }],
    ["s03", 83.95, { kind: "points", head: "نماذج Claude", items: [["Fable", 86.35, "rocket"], ["Opus", 87.31, "brain"], ["Sonnet", 88.59, "bolt"]] }],
    ["s04", 94.0, { kind: "flow", head: "كل نموذج له إصدارات", items: [["Fable 5", 95.95], ["Fable 6", 97.75], ["Fable 7", 98.71]] }],
    ["s05", 107.3, { kind: "note", text: ["يهمنا", "*العوائل الثلاث*"], sub: "Sonnet · Opus · Fable", subAt: 109.59 }],
    ["s06", 118.75, { kind: "versus", head: "أداة ونماذج", a: ["الأداة: Claude", 120.56, "laptop"], b: ["النماذج", 122.16, "brain"], vs: "و" }],
    ["s07", 127.75, { kind: "term", term: "النموذج", drawing: "brain", def: "العقل اللي يشتغل ورا الأداة", defAt: 129.03, more: "والأداة هي الأداة نفسها", moreAt: 132.3 }],
    ["s08", 139.2, { kind: "note", text: ["أدوات غير Claude", "والنموذج وراها *Fable*"], drawing: "wrench", sub: "شيء عادي جدا", subAt: 148.4 }],
    ["s09", 153.85, { kind: "note", text: ["نماذج Claude تشتغل", "مع *أي أداة*"], drawing: "puzzle", sub: "وأفضل مكان لها: نفس الأداة", subAt: 161.05 }],
    ["s10", 180.45, { kind: "list", head: "حسب اشتراكك", items: [["أبو 90 ريال: ما لك إلا Opus", 183.0], ["فوق 90 ريال: تقدر تستعمل Fable", 192.61]], ticks: false }],
    ["s11", 207.5, { kind: "list", head: "لا أحد يستعمل Sonnet", items: [["غير مكلف", 213.2, "ok"], ["ذكاءه منخفض", 218.62, "x"]] }],
    ["s12", 228.3, { kind: "title", text: "العوائل الثلاث", sub: "وش الفرق بينها ومتى أستعملها", subAt: 231.35 }],
    ["s13", 234.1, { kind: "points", head: "ثلاث معايير", items: [["الذكاء", 240.99, "brain"], ["السرعة", 244.35, "bolt"], ["التكلفة", 246.55, "coin"]] }],
    ["s14", 247.7, { kind: "note", text: ["تأثر على", "*أداء النموذج*"], drawing: "target", sub: "في المهمة اللي تحتاجها", subAt: 254.9 }],
    ["s15", 258.85, { kind: "list", head: "Sonnet", items: [["تكلفة منخفضة", 262.39], ["سرعة عالية", 263.76], ["ذكاء منخفض إلى حد ما", 265.22]] }],
    ["s16", 270.2, { kind: "list", head: "Opus", items: [["سرعة متوسطة", 272.93], ["ذكاء مرتفع", 274.72], ["تكلفة متوسطة ومعقولة", 277.79]] }],
    ["s17", 286.2, { kind: "levels", head: "الثلاثة جنب بعض", cols: ["الذكاء", "السرعة", "التكلفة"], rows: [["Sonnet", [1, 3, 1], 286.4], ["Opus", [2, 2, 2], 286.9], ["Fable", [3, 1, 3], 288.79]] }],
    ["s18", 407.75, { kind: "list", head: "من وين أبدأ؟", items: [["Opus على Medium: كافي غالبا", 411.97], ["ما ضبطت؟ Opus على High", 424.29], ["بعدها Fable على Medium", 429.39], ["وآخر شيء Fable على High", 432.79]] }],
    ["s19", 489.1, { kind: "note", text: ["Fable له", "حد استخدام *منفصل*"], drawing: "chart", sub: "شوف كل يوم كم بقى لك", subAt: 505.07 }],
  ],

  // The screen: the model menu (x 0.56-0.80), the effort menu beside it (x 0.30-0.555), the settings window's usage page.
  marks: [
    [80.0, 83.4, [0.19, 0.36, 0.87, 0.68], "تطبيق Claude"],
    [303.5, 316.6, [0.562, 0.385, 0.798, 0.445]],
    [321.7, 330.4, [0.562, 0.32, 0.798, 0.378]],
    [330.8, 334.2, [0.562, 0.25, 0.798, 0.312]],
    [348.9, 351.6, [0.562, 0.522, 0.798, 0.568]],
    [352.5, 358.9, [0.302, 0.535, 0.553, 0.6]],
    [360.2, 372.9, [0.302, 0.632, 0.553, 0.672], "Recommended"],
    [379.0, 384.3, [0.302, 0.632, 0.553, 0.672]],
    [396.9, 398.7, [0.302, 0.675, 0.553, 0.713], "High"],
    [399.3, 405.9, [0.302, 0.715, 0.553, 0.795], "Extra · Max"],
    [454.3, 455.95, [0.008, 0.872, 0.135, 0.93], "اسمك"],
    [456.3, 460.4, [0.012, 0.513, 0.19, 0.557], "Usage"],
    [465.0, 472.8, [0.27, 0.22, 0.91, 0.375], "الحد الأسبوعي"],
    [474.9, 486.2, [0.27, 0.44, 0.91, 0.775], "حد المنتجات"],
    [513.3, 519.6, [0.27, 0.32, 0.91, 0.51], "Limit resets"],
    [520.6, 537.5, [0.805, 0.412, 0.908, 0.47], "تصفير الحد"],
    [541.0, 560.4, [0.27, 0.32, 0.91, 0.51]],
  ],
  zooms: [
    [300.7, 334.3, [0.5, 0.2, 0.94, 0.66]],
    [348.4, 405.9, [0.28, 0.22, 0.82, 0.82]],
    [461.6, 488.9, [0.26, 0.12, 0.93, 0.88]],
    [513.2, 560.5, [0.26, 0.12, 0.93, 0.88]],
  ],

  // Whisper's mistakes, everywhere in the lesson. Phrases before the single words they contain.
  swap: [
    ["بكلود", "بـClaude"], ["كلود", "Claude"], ["خمسة", "5"], ["فيبل ستة", "Fable 6"], ["فيبل سبعة", "Fable 7"], ["أوبس ثلاثة", "Opus 3"], ["أربعة", "4"],
    ["Claude فيبل", "Claude Fable"], ["Claude أوبس", "Claude Opus"], ["Claude دويت", "Claude Duet"], ["5 .5", "5.5"],
    ["فيبل", "Fable"], ["وفيبل", "وFable"], ["فابل", "Fable"], ["سونت", "Sonnet"], ["سونيت", "Sonnet"], ["أوبس", "Opus"], ["وأوبس", "وOpus"],
    ["أنثروبيك", "Anthropic"], ["بخصارة", "باختصار"], ["الايفون", "الآيفون"],
    ["الأداء", "الأداة"], ["والأداء", "والأداة"], ["لأستعمالها", "لاستعمالها"], ["بيصرح", "بشرح"], ["وميتها", "ومتى"], ["أستحمل", "أستعمل"],
    ["مهن", "ما هي"], ["للتسكات", "للتاسكات"], ["تسكاتنا", "تاسكاتنا"], ["فممكننا", "فممكن أننا"], ["كتبين", "كاتبين"], ["عامل", "عام"], ["باللاحظ", "بتلاحظ"],
    ["ال Recommended", "الـ Recommended"], ["ال Medium", "الـ Medium"], ["ريكميندد", "Recommended"], ["الميديم", "الـ Medium"], ["هاي", "High"], ["الهاي", "الـ High"],
    ["الاكسفة", "الـ Extra"], ["الماكس", "الـ Max"], ["الhigh", "الـ High"], ["الmedium", "الـ Medium"], ["الـ usage", "الـ Usage"],
    ["الآية", "الـ AI"], ["مجد", "مجدي"], ["المساعدة", "المساعد"], ["الكريدتس", "الـ Credits"], ["المتريست", "الـ Limit Reset"],
    ["100 %", "100%"], ["0 %", "0%"], ["عطتك", "عطاك"],
  ],
  // A word whisper timed inside the pause before its sentence is taken out (fix "") and put back on the sentence's first frame (add).
  fix: [[70.17, ""], [88.97, ""], [93.42, ""], [227.49, ""], [285.38, ""], [296.41, ""], [327.02, ""], [384.99, ""], [414.45, ""], [468.55, ""], [519.54, ""], [521.15, ""],
    [149.32, ""], [249.52, ""], [178.82, ""], [179.44, ""], [179.48, ""], [179.72, ""], [450.47, ""], [403.09, ""], [403.43, ""], [241.65, ""], [242.83, ""], [533.51, "وبإمكانك"], [312.02, "خل"], [125.97, "وش"], [368.11, "وبيقفل"], [390.25, ""], [391.09, ""], [391.37, ""], [391.55, ""], [583.58, ""], [549.44, ""], [550.46, ""], [551.52, ""], [491.84, ""], [566.58, ""], [424.29, "Opus 5.5", 2], [58.64, "عشان نقدر"], [228.95, "عن"], [357.97, "هذه"], [536.23, "لذلك"], [578.36, "وأنت"], [587.3, "يعطيكم"]],
  add: [[180.56, "مثل", 0.2], [180.8, "ما", 0.08], [180.89, "قلنا", 0.22], [181.13, "سابقا", 0.35], [454.33, "لو", 0.06], [403.95, "في", 0.08], [404.04, "الغالب", 0.5], [243.25, "والمعيار", 0.45], [243.75, "الثاني", 0.33], [68.3, "حنا", 0.04], [312.2, "نقول", 0.2], [312.42, "معقدة", 0.42], [392.3, "إذا", 0.18], [392.5, "أنت", 0.2], [392.72, "في", 0.1], [392.85, "مهمة", 0.45], [585.66, "حبة", 0.3], [552.25, "وشوف", 0.3], [552.6, "إذا", 0.2], [552.85, "Claude", 0.3],
    [71.0, "هذه", 0.2], [90.67, "وهذه", 0.3], [94.03, "كل", 0.2], [119.3, "فحنا", 0.08], [228.5, "بما", 0.1], [228.55, "أننا", 0.05], [286.27, "أما", 0.12], [296.97, "متى", 0.06],
    [327.97, "Claude", 0.15], [386.15, "طيب", 0.25], [415.6, "في", 0.03], [469.22, "يعني", 0.02], [520.53, "هذا", 0.09], [521.82, "هو", 0.03]],
  key: [63.19, 129.03, 343.75, 362.53, 522.5],
  // Caption lines start on a sentence (whisper's times alone run two sentences into one line).
  breaks: [61.51, 62.35, 72.34, 75.16, 79.58, 99.31, 127.83, 131.99, 148.32, 158.23, 172.73, 174.4, 181.52, 210.25, 230.19, 233.85, 239.21, 243.25, 244.77, 247.28, 252.64,
    325.78, 330.7, 351.51, 357.65, 360.05, 363.07, 368.11, 376.57, 381.71, 387.41, 392.3, 395.47, 398.47, 410.61, 430.29, 432.33, 433.51, 455.55, 460.33, 464.85,
    478.56, 483.95, 507.15, 516.4, 523.92, 525.41, 528.59, 533.51, 536.23, 540.31, 555.99, 558.29, 565.7, 580.02, 587.3],
  sfx: [],
};
