// Lesson 7 of the Claude course: the first practical lesson. Messy Excel sales files -> one Excel dashboard -> an interactive dashboard with a link.
// One lesson recorded in two parts, joined on one clock: part 2 starts at source second 480.9.
// Every time below is a SOURCE second of assets/talk.mp4 (the camera's clock). After an edit: node lesson.mjs build l07
export default {
  fast: true, // approved and final with silent mouse work played fast; newer lessons cut it
  title: "من ملفات Excel إلى داشبورد",
  number: 7,
  source: "/home/abdu/course-recordings/PXL_20261215_125901360.mp4 + /home/abdu/course-recordings/PXL_20261215_131340751.mp4",
  screen: "/home/abdu/course-recordings/2026-12-15_15-59-21_screen.mkv + /home/abdu/course-recordings/2026-12-15_16-13-52_screen.mkv",
  lang: "ar",
  endHold: 1.5,

  // What stays: the last complete take of every line. The waits for the app (459-508, 695-736, 815-863, 879-1263, 1385-1399) are between takes.
  takes: [
    [42.2, 90.45, "opening: the practical part, Excel files into an interactive dashboard, follow along"],
    [95.3, 123.42, "the home page, Opus Medium; think first: a command and enough context; the raw sales files"],
    [129.05, 191.75, "what we want from the dashboard; attach the files: Add, Upload, Choose files, Open"],
    [195.95, 199.0, "uploaded to Claude (the take that does not say Excel)"],
    [204.3, 228.75, "the message about Claude inside Excel; he does not use it himself"],
    [229.86, 235.95, "we will see it later; now a simple example"],
    [238.8, 286.5, "something odd: the command, the context, and speaking the prompt instead of typing"],
    [288.6, 341.9, "the prompt, dictated"],
    [352.9, 373.1, "the prompt has three parts; Enter; Claude starts reading (ends before the frozen screen at 373.14)"],
    [386.2, 459.0, "advice for beginners: watch how the tool thinks; the steps; we wait"],
    [508.1, 516.05, "after eight minutes: the result"],
    [527.25, 634.8, "Claude's reply read aloud; always review; the side panel; the workbook and its sheets"],
    [644.8, 654.4, "it used to take three or four days"],
    [661.0, 665.08, "it also made charts"],
    [673.1, 694.2, "download it, or send it to Google Drive"],
    [736.15, 754.7, "the bonus: share the dashboard with the management"],
    [758.6, 801.3, "the second prompt, dictated"],
    [806.2, 815.2, "what happens now: Excel dashboard into an interactive one with a link"],
    [863.5, 879.2, "not finished yet; it opened something called Data"],
    [1262.9, 1342.5, "after seven minutes: Data, the interactive dashboard, the filters, the tabs; the data came from the Excel files"],
    [1344.3, 1384.4, "Listen; Share, anyone with the link, copy the link"],
    [1398.9, 1406.6, "the link in the browser"],
    [1432.1, 1447.0, "the recap (the third start)"],
    [1450.7, 1458.5, "apply it yourselves; goodbye"],
  ],

  // Cut out of the takes: a line said twice, a sentence abandoned halfway.
  drop: [
    [54.9, 59.3], // «واللي هو أن في كثير.. واللي هو»: abandoned
    [243.92, 250.05], // «احنا فكرنا الآن انه حين عندنا الامر واللي هو عندنا»: said again
    [329.4, 333.9], // «على شكل إكسل، كذلك» the first of two
    [269.78, 270.64], // «وأبغى» before «وأبي أطلع تقرير»
    [401.25, 403.5], // «بتلاحظ» alone
    [422.6, 427.0], // «اه بتلاحظ انه يقول، اه»: said again
    [583.3, 585.4], // «إذا أنت الآن في الشات» before he closes the panel; said again after
    [589.05, 593.1], // «بتلاحظ أن هذا»، «بتلاحظ إنه»: said again
    [681.84, 689.0], // «طبعا هذا ينفتح لك إذا أنت ربطت Google Drive.. وبنشوف الربط بإذن الله في»: said again
    [795.2, 799.2], // «وسهلة، وقابلة» before «وفيها قابلية عالية للنشر»
    [1284.2, 1286.5], // «بناخذها بإذن الله في التفصيل لاحق» the first of two
    [1347.8, 1359.5], // «يعني هو الآن شفوي.. خلنا نقول سمعيا راح يشرح الأدوات هذي كلها أو»: said again
    [1362.6, 1364.08], // «ولكن بكل بساطة» the first of two
    [1442.5, 1445.97], // «في.. تحليل لجميع البيانات خلال»: the sentence restarted in the middle
    // found by the recheck (the cut transcribed on its own): restarts and fillers the first transcript hid
    [70.6, 72.45], [81.08, 83.86], [101.9, 102.45], [114.9, 116.0], [140.6, 141.35], [147.9, 148.85], [156.55, 160.02], [176.65, 177.86],
    [254.97, 255.92], [354.9, 356.25], [511.5, 512.98], [534.3, 534.68], [549.9, 550.5], [610.38, 611.4], [616.9, 617.3], [620.5, 620.78],
    [622.25, 622.75], [678.15, 679.74], [740.15, 741.15], [771.0, 776.55], [781.7, 782.67], [865.54, 868.3], [876.12, 876.96],
    [1299.8, 1300.45], [1302.7, 1305.14], [1310.3, 1311.84], [48.8, 50.8], [132.2, 133.02], [418.5, 419.08],
  ],

  parts: [["المقدمة", 42.2], ["الملفات", 95.3], ["البرومت", 238.8], ["كيف يفكر", 386.2], ["ملف Excel", 508.1], ["داشبورد برابط", 736.15]],

  modes: [
    ["full", 42.2], ["board", 59.3], ["full", 75.0], ["screen", 95.3], ["board", 106.4], ["screen", 162.55], ["full", 213.85],
    ["board", 250.05], ["full", 276.8], ["screen", 288.6], ["board", 357.45], ["screen", 363.85], ["board", 386.2], ["screen", 395.2],
    ["board", 431.55], ["full", 454.4], ["screen", 508.1], ["board", 563.5], ["screen", 578.2], ["board", 644.8], ["screen", 661.0],
    ["board", 736.15], ["full", 743.4], ["screen", 758.6], ["board", 806.2], ["screen", 863.5], ["board", 1275.5], ["screen", 1288.3],
    ["full", 1326.15], ["screen", 1344.3], ["board", 1432.1], ["full", 1450.7],
  ],

  scenes: [
    ["s01", 59.3, { kind: "flow", head: "في هذا الدرس", items: [["ملفات Excel", 61.65, "excel"], ["داشبورد تفاعلية", 65.31, "chart"]] }],
    ["s02", 67.0, { kind: "points", head: "وش أسوي فيها؟", items: [["أشوفها", 67.97, "eye"], ["أشاركها", 68.47, "people"], ["أتخذ قرارات", 72.6, "target"]] }],
    ["s03", 106.4, { kind: "flow", head: "نرجع نفكر", items: [["أمر", 111.07, "target"], ["سياق كافي", 112.27, "book"]], sign: "+" }],
    ["s04", 113.2, { kind: "note", text: ["أول خطوة", "*نفكر* مع بعض"], drawing: "bulb", sub: "عندنا ملفات مبيعات الفريق، بشكل خام", subAt: 118.67 }],
    ["s05", 129.05, { kind: "list", head: "وش نحتاج من الداشبورد؟", items: [["الموظف الأفضل أداءً", 133.63], ["مبيعاته في كل شهر", 138.69], ["المبيعات المتوقعة", 141.25], ["أي مشاكل في المبيعات", 150.77]] }],
    ["s06", 153.0, { kind: "note", text: ["بيانات كثيرة؟", "صعب *تراجعها* كلها"], drawing: "files", sub: "وتتأكد أنها صحيحة", subAt: 160.15 }],
    ["s07", 250.05, { kind: "list", head: "الأمر", items: [["يحلل البيانات", 253.3], ["يسوي داشبورد", 256.74], ["على شكل Excel", 260.5]] }],
    ["s08", 262.8, { kind: "list", head: "السياق", items: [["الملفات", 265.07], ["أنا مدير المبيعات", 267.43], ["تقرير لمجلس الإدارة", 271.95]] }],
    ["s09", 357.45, { kind: "points", head: "3 عناصر في البرومت", items: [["السياق", 360.44, "book"], ["الأمر", 361.24, "target"], ["شكل المخرج", 361.98, "file"]] }],
    ["s10", 386.2, { kind: "note", text: ["نصيحة", "*للمبتدئين*"], drawing: "brain", sub: "اعرف الأدوات كيف تفكر", subAt: 391.39 }],
    ["s11", 431.55, { kind: "list", head: "ليش أشوف تفكيره؟", items: [["تعرف كيف تشرح له الأمر", 436.11], ["وكيف تشرح له البيانات", 437.91], ["تأثير مباشر على البرومت", 444.73]] }],
    ["s12", 563.5, { kind: "list", head: "راجع ورا النموذج", items: [["كلامه مو دائما صحيح", 567.41, "x"], ["ولا دائما مكتمل", 570.71, "x"], ["لازم تراجع وراه", 573.73, "ok"]] }],
    ["s13", 644.8, { kind: "versus", head: "بناء داشبورد مثل هذي", a: ["السابق: 3-4 أيام", 649.33, "calendar", "x"], b: ["اليوم: 8 دقايق", 650.83, "bolt", "ok"], vs: "vs" }],
    ["s14", 736.15, { kind: "title", text: "بونص", sub: "قدرات Claude العظيمة", subAt: 741.66 }],
    ["s15", 806.2, { kind: "flow", head: "اللي بيصير", items: [["داشبورد Excel", 808.92, "excel"], ["داشبورد تفاعلية", 810.68, "chart"], ["رابط للإدارة", 812.16, "people"]] }],
    ["s16", 1275.5, { kind: "term", term: "Data", drawing: "chart", def: "خاصية في Claude", defAt: 1276.46, more: "إنشاء ومشاركة لوحات البيانات", moreAt: 1278.72 }],
    ["s17", 1432.1, { kind: "flow", head: "وبكذا", items: [["ملفات مبعثرة", 1434.55, "files"], ["داشبورد تفاعلية", 1437.01, "chart"], ["تحليل المبيعات", 1440.07, "search"]] }],
  ],

  // The screen (2560 x 1440). Boxes in fractions of its width and height, read from frames of assets/screen.mp4.
  marks: [
    [99.3, 106.2, [0.685, 0.625, 0.8, 0.672], "Opus · Medium"],
    [164.4, 166.0, [0.33, 0.56, 0.362, 0.61], "Add"],
    [166.9, 168.9, [0.335, 0.215, 0.578, 0.255]],
    [204.4, 213.6, [0.328, 0.36, 0.862, 0.418], "Claude داخل Excel"],
    [364.0, 366.4, [0.825, 0.665, 0.862, 0.71], "Enter"],
    [399.0, 401.2, [0.355, 0.57, 0.9, 0.645], "رد عليك"],
    [403.7, 406.5, [0.29, 0.395, 0.63, 0.445], "قاعد يفكر"],
    [409.0, 415.6, [0.325, 0.46, 0.56, 0.51]],
    [416.5, 422.4, [0.325, 0.515, 0.45, 0.563], "مهارة"],
    [427.3, 431.4, [0.325, 0.353, 0.54, 0.402]],
    [529.6, 536.3, [0.02, 0.39, 0.49, 0.49], "رد Claude"],
    [550.2, 560.9, [0.02, 0.505, 0.49, 0.83], "تنظيف البيانات"],
    [579.2, 583.2, [0.5, 0.1, 0.995, 0.87], "القائمة"],
    [593.2, 600.6, [0.3, 0.65, 0.72, 0.745], "Spreadsheet"],
    [607.4, 613.6, [0.47, 0.875, 0.94, 0.92], "الأوراق"],
    [661.3, 665.0, [0.555, 0.15, 0.65, 0.195], "Charts"],
    [673.4, 675.7, [0.968, 0.09, 0.996, 0.134], "تحميل"],
    [679.8, 681.8, [0.94, 0.09, 0.97, 0.134], "Google Drive"],
    [870.6, 875.4, [0.64, 0.028, 0.82, 0.076], "Data"],
    [1269.3, 1275.3, [0.64, 0.028, 0.82, 0.076], "Data"],
    [1292.7, 1295.4, [0.63, 0.69, 0.97, 0.745], "5 تبويبات"],
    [1305.2, 1310.0, [0.47, 0.39, 0.98, 0.66], "الفلاتر"],
    [1321.6, 1324.2, [0.63, 0.32, 0.97, 0.37]],
    [1344.7, 1347.7, [0.475, 0.185, 0.545, 0.235], "Listen"],
    [1365.6, 1367.2, [0.932, 0.09, 0.996, 0.135], "Share"],
    [1368.6, 1371.0, [0.535, 0.335, 0.75, 0.378]],
    [1380.5, 1381.9, [0.835, 0.448, 0.93, 0.492], "Copy link"],
  ],
  zooms: [
    [289.2, 357.4, [0.3, 0.3, 0.89, 0.76]],
    [529.6, 563.4, [0.0, 0.03, 0.5, 0.93]],
    [759.2, 801.2, [0.0, 0.48, 0.5, 0.95]],
  ],

  // Private details on the screen, blurred for the seconds they show.
  hide: [
    [94.0, 191.0, [0.325, 0.795, 0.865, 0.935]], // the home page's "Recent artifacts" (titles of his other work)
    [190.4, 312.0, [0.325, 0.85, 0.865, 0.945]], // the same strip, pushed down by the attached files
    [168.95, 173.3, [0.235, 0.44, 0.765, 0.82]], // the artifact picker's list (client names)
    [175.7, 182.7, [0.205, 0.175, 0.795, 0.775]], // the macOS file dialog while it shows his folders
    [182.6, 190.6, [0.205, 0.175, 0.292, 0.775]], // the dialog's sidebar (the account name)
    [182.6, 190.6, [0.292, 0.14, 0.795, 0.24]], // the dialog's path bar
    [1384.02, 1385.5, [0, 0, 1, 1]], // the browser comes to the front with his other tabs and the camera cast
  ],

  // Whisper's mistakes, everywhere in the lesson. Phrases before the single words they contain.
  swap: [
    ["فاوبوس ميديوم", "فـOpus Medium"], ["جوجل درايف", "Google Drive"], ["بباور بي آي", "بـPower BI"], ["من دوب", "مندوب"], ["الرابع الرابع", "الربع الرابع"],
    ["تقريب من", "تقريبا"], ["تشيروا نهم", "تشيلون هم"], ["سوالي تشارتس", "سوى لي Charts"], ["وخنشوف مبعض", "وخلنا نشوف مع بعض"], ["متت من", "ما أتت من"],
    ["هاد الدشبر", "هالداشبورد"], ["كشي اسم", "كشي اسمه"],
    ["كلود", "Claude"], ["Cloud", "Claude"], ["كلوب", "Claude"], ["إكسل", "Excel"], ["اكسل", "Excel"], ["الإكسل", "Excel"], ["الاكسل", "Excel"], ["الExcel", "Excel"],
    ["للإكسل", "Excel"], ["كإكسل", "كـExcel"], ["اكس", "Excel"], ["إكس", "Excel"],
    ["داشبورت", "داشبورد"], ["الداشبورت", "الداشبورد"], ["الدشبرت", "الداشبورد"], ["هالدشبورد", "هالداشبورد"], ["بدشبور", "بداشبورد"],
    ["مباثرة", "مبعثرة"], ["مباآثرة", "مبعثرة"], ["أداءاً", "أداءً"], ["باللاحظ", "بتلاحظ"], ["باللاحظة", "بتلاحظ"], ["فباللاحظ", "فبتلاحظ"],
    ["يباننا", "يبان لنا"], ["بذوي", "بسوي"], ["ومتازة", "ممتازة"], ["رأى", "ترى"], ["وبيعرف", "وأبي أعرف"], ["عاصر", "عناصر"], ["غنفكر", "خنفكر"],
    ["هيكلت", "هيكلة"], ["للامر", "له الأمر"], ["للبيانات", "له البيانات"], ["الأزلتك", "أسئلتك"], ["عالشتها", "عالجتها"], ["ورا", "وراه"], ["فإننا", "فاحنا"],
    ["خنسك", "خنسكر"], ["معلش", "معليش"], ["بيشتح", "بيفتح"], ["جدس", "جودة"], ["بونس", "بونص"], ["يريكم", "يوريكم"], ["هالي", "هذي"], ["تشارتز", "Charts"],
    ["داتا", "Data"], ["جهاز", "جهز"], ["صف", "صافي"], ["شفاوي", ""], ["وخنجفهم", "وخلنا نشوفه"], ["نفسكم", "بنفسكم"],
  ],
  fix: [[42.71, "حياكم الله"], [89.46, "تتعلمون"], [100.85, "Opus Medium", 2], [132.07, "يطلع"], [133.43, "مين"], [167.23, "Upload or add files", 4], [172.41, "Choose files", 2],
    [364.71, "Enter"], [364.97, "Send message", 2], [368.87, "قراءة"], [409.85, "List uploaded files and check libraries", 6], [418.41, ""], [872.93, "Claude Data", 2],
    [1333.85, "أعطيته"], [1366.12, "Share بعد"], [1380.79, "كوبي لهذا"], [1383.3, "من المتصفح"], [356.66, "سوالف"], [357.12, "أنا أدري"], [1455.6, "يعطيكم"], [390.77, ""], [390.93, "اعرف"], [432.31, "تشوف"], [444.73, "تأثيره"], [450.39, "الأداة"], [531.33, "واحد"], [579.06, "الآن"],
    [608.5, "الورقة"], [609.12, "اسمها"], [609.24, "لوحة"], [649.09, "الأقل"], [864.27, "هو"], [1336.27, "له"], [1337.57, "يقدر"], [1370.34, "أحد"], [1370.58, "معه اللينك"],
    [1399.52, "طبعا هذي في"],
    // captions put back where a restart was cut out (the first transcript had folded two tellings into one)
    [50.39, "ومتكرر في كثير"], [419.21, "الآن Claude"], [1296.31, "لي إياها"], [71.21, "وأتخذ بناء"], [81.78, "والمتابعة والتطبيق"], [115.74, "خلنا نفكر مع بعض"], [129.83, "ونحتاج أننا"], [137.79, "ويطلع"], [138.17, "لي"], [147.57, "أنه يطلع لنا"],
    [159.39, "تراجع هذه البيانات وتتأكد"], [208.98, "Claude داخل"], [215.5, "Claude داخل"], [427.57, "يقول Inspect structure"], [512.29, "لنا هذا المخرج"],
    [592.73, "بتلاحظ إنه في آخر"], [610.64, "فيها إجابات"], [679.37, "أو أني أرفعه"], [773.1, "وأيضا فيها Charts"], [782.29, "فيقدر رئيس"],
    [867.35, "بدينا الآن نشوف مع بعض"], [868.55, "وش قاعد يسوي"], [876.59, "نصبر عليه لين"], [1304.32, "فلتر ممتاز جدا"], [1310.54, "ومع كل"],
    [1345.99, "Listen فبتلاحظ"], [1368.44, "اختار Anyone with the link"], [1439.55, "فيها"]],
  add: [[417.65, "skill", 0.5], [680.75, "على Google Drive", 0.9], [1306.7, "أقدر أختار", 0.3]],
  key: [65.31, 393.29, 574.21, 653.55, 1437.01],
  breaks: [],
  sfx: [],
};
