// Lesson 10 of the Claude course: Projects. A new project, its context (a linked local folder), introducing the company,
// how the coordinator hands work to side threads, the project settings, and two tasks running at once.
// Every time below is a SOURCE second of assets/talk.mp4 (the camera's clock). After an edit: node lesson.mjs build l10
export default {
  title: "Claude مدير مشاريعك",
  number: 10,
  source: "/home/abdu/course-recordings/PXL_20261216_140039674.mp4",
  screen: "/home/abdu/course-recordings/2026-12-16_17-00-47_screen.mkv",
  lang: "ar",
  endHold: 1.5,

  // What stays: the last complete take of every line. The build trims the pauses inside each take.
  takes: [
    [59.2, 72.6, "third opening (the first two abandoned)"],
    [79.1, 97.6, "the feature is called Projects; open it; new project; «راح نسمي هذا المشروع مثلا»"],
    [126.3, 127.75, "«المالية» (after typing the name)"],
    [129.1, 132.6, "the icon"],
    [133.0, 182.3, "the description; the context: we always explained who we are, now it is shared"],
    [184.5, 204.6, "kinds of context: files, a folder, a local folder"],
    [210.5, 272.6, "Upload Folder against Link Local Folder; today: Link Local Folder"],
    [279.0, 306.8, "the second «بعد ذلك بختار الملف»; the financial folder; the phone can reach it"],
    [307.6, 309.0, "«نفعل هذي الخاصية»"],
    [324.4, 330.5, "Create Project; the first project is made (the second telling dropped)"],
    [340.0, 391.2, "let us introduce ourselves; the dictated introduction"],
    [394.7, 403.2, "the site link; his reply"],
    [411.6, 430.3, "is our identity enough? no"],
    [435.5, 460.5, "the dictated note about the sales file"],
    [464.9, 534.6, "how projects work: one conversation in the middle, side threads, the project manager"],
    [540.8, 600.3, "the second «لو نروح عند الـ settings»: instructions, models"],
    [607.3, 634.6, "memory; project settings are for the project only"],
    [644.7, 667.6, "the context tab and its storage"],
    [677.2, 693.4, "the second telling of the brand identity thread and its result"],
    [695.0, 708.0, "his answer to its questions"],
    [711.7, 747.7, "the great part: a task. The dictated report request"],
    [754.7, 773.9, "it did not find the sales file; where it is"],
    [777.5, 800.7, "the coordinator made a side agent; many tasks at once"],
    [802.9, 826.0, "the second task: the pricing tool"],
    [829.6, 832.1, "«أبغى أوريكم شلون أقدر أشتغل على أكثر من مهمة»"],
    [834.4, 841.9, "two tasks at once"],
    [848.6, 891.9, "why Projects is great"],
    [893.4, 914.3, "try it; goodbye"],
  ],

  // Cut out of the takes: a line said twice, a sentence abandoned halfway, a held «آآ».
  drop: [
    [82.75, 83.85], // «وبنشـ» before «وبنشوف»
    [135.98, 138.8], // «عبارة عن إيش ممكن نكتب إن هذا المشروع» before «عبارة عن جميع التفاصيل»
    [168.5, 171.35], // «عشان يفهم إحنا إيش.. هنا»: said already
    [195.8, 200.1], // «وأقدر أيضًا إني أربط Claude بإيش»: said again in full
    [225.85, 232.6], // «فالملف سيكون موجود في..»: said again
    [237.55, 239.05], // «فيعني»
    [366.1, 369.0], // «إنك تكون المساعد الشخصي تبع»: said again as «.. حقي»
    [437.6, 439.1], [441.7, 442.45], [443.3, 444.2], [452.2, 453.05], [458.7, 459.2], // «آآآ» in the dictation
    [507.3, 508.6], // «طيب»
    [513.1, 518.36], // «الآن ولكن إذا أعطيته مهمة راح راح برضو ولكن»: said again
    [554.5, 559.9], // «بنلاحظ هنا أيضًا إن»: said again
    [575.7, 576.4], // «مثلًا» after «Fable»
    [582.1, 582.8], // «آآآ»
    [590.85, 594.25], // «في الحالة هذه» twice
    [653.0, 655.65], // «طبعًا فيه حد هنا لـ»: said again
    [685.6, 687.2], [688.0, 688.42], [691.8, 692.45], // «بـ آآآ», «آآ», «آآآ»
    [695.4, 695.6], // «أعطى» before «أعطاني»
    [696.9, 697.3], // «آآآ»
    [720.4, 722.3], // «طيب»
    [722.85, 723.18], [726.2, 727.9], [729.6, 729.95], [731.6, 732.3], [736.4, 736.8], // «آآ», «آآآ خليه مثلا», «آآآ» x3 in the dictation
    [737.4, 737.69], // «تق في» before «في تقرير»
    [746.3, 746.65], // «أعط» before «أعطيتها»
    [758.5, 759.54], // «آآ»
    [781.9, 786.45], // «سوى آآآ agent جانبي»: said again
    [804.3, 804.8], [817.0, 817.7], [819.2, 819.58], [821.6, 822.8], // «آآ» in the dictation
    [873.45, 876.72], // «وإني كل مرة أشرح له و»: said again
    [908.6, 912.0], // «وشوفوا بنفسكم الفرق كيف» the second time
  ],

  parts: [["المقدمة", 59.2], ["مشروع جديد", 87.95], ["السياق", 148.0], ["نعرّفه بنا", 340.0], ["كيف يشتغل", 464.9], ["المهام", 711.7]],

  modes: [
    ["full", 59.2], ["screen", 87.95], ["board", 151.7], ["screen", 184.4], ["board", 210.4], ["screen", 269.4],
    ["full", 340.0], ["screen", 348.6], ["board", 411.6], ["screen", 435.4], ["board", 469.8], ["screen", 475.2],
    ["board", 523.3], ["screen", 540.7], ["board", 620.5], ["screen", 644.6], ["full", 711.6], ["screen", 722.2],
    ["board", 793.7], ["screen", 802.8], ["board", 848.5], ["full", 904.0],
  ],

  scenes: [
    ["s01", 151.7, { kind: "list", head: "كل محادثة نشرح لـ Claude", items: [["إحنا مين", 157.26], ["وش شركتنا", 159.14], ["وش هويتها", 161.2], ["رابط موقعنا", 165.94]] }],
    ["s02", 171.3, { kind: "note", text: ["خانة السياق", "*سياق مشترك*"], drawing: "layers", sub: "بين جميع محادثات المشروع", subAt: 179.3 }],
    ["s03", 210.4, { kind: "note", text: ["السياق غالبًا", "*مجموعة ملفات*"], drawing: "files" }],
    ["s03b", 216.5, { kind: "versus", head: "الفرق بين", a: ["Upload Folder", 219.02, "cloud"], b: ["Link Local Folder", 220.24, "laptop"], vs: "و" }],
    ["s04", 223.3, { kind: "points", head: "Upload Folder", items: [["سيرفرات Claude", 235.14, "cloud"], ["من أي مكان", 241.06, "phone"], ["زي iCloud", 247.0, "folder"]] }],
    ["s05", 249.6, { kind: "list", head: "Link Local Folder", items: [["صلاحية على مجلد بجهازك", 252.78], ["مثلًا: مجلد المالية", 259.8], ["يقرأ منه ويسحب بيانات", 263.72]] }],
    ["s06", 411.6, { kind: "note", text: ["أعطيناه هويتنا", "هل هذا *كافي*؟"], drawing: "search" }],
    ["s07", 421.3, { kind: "list", head: "إيش يحتاج Claude؟", items: [["البيانات اللي يحتاجها", 423.06], ["قبل ما يبدأ أي مهمة", 426.0], ["يعرف إيش قاعد تسوي", 427.82]] }],
    ["s08", 469.8, { kind: "note", text: ["فكرة المشاريع", "*محادثة واحدة بالنص*"], drawing: "chat" }],
    ["s09", 523.3, { kind: "flow", head: "بالاختصار", items: [["أنت", 525.06, "person"], ["مدير المشروع", 526.3, "robot"], ["موظفين على جنب", 530.36, "people"]] }],
    ["s10", 620.5, { kind: "note", text: ["إعدادات المشروع", "*لهذا المشروع فقط*"], drawing: "gear" }],
    ["s11", 627.0, { kind: "versus", head: "لا تلخبط بين", a: ["داخل المشروع", 629.6, "folder"], b: ["المحادثات العادية", 632.06, "chat"], vs: "و" }],
    ["s12", 793.7, { kind: "number", from: 4, to: 10, at: 794.66, label: "مهام في نفس الوقت" }],
    ["s13", 848.5, { kind: "note", text: ["Projects", "*عظيمة لإنجاز المهام*"], drawing: "rocket", sub: "أستعملها بشكل يومي", subAt: 855.5 }],
    ["s14", 865.5, { kind: "versus", head: "أتكلم مع مدير المشروع", a: ["موظف واحد فقط", 867.46, "person", "ok"], b: ["chat جديد كل مرة", 872.22, "refresh", "x"] }],
    ["s15", 879.3, { kind: "list", head: "على كثرة الاستعمال", items: [["يتعلم أنت مين", 884.46], ["ذاكرته أشمل وأفضل", 886.36], ["كأنه موظف عندك", 889.5]] }],
    ["s16", 893.4, { kind: "points", head: "سوّها مرة ثانية في Projects", items: [["Excel", 897.96, "excel"], ["تقرير", 899.12, "file"], ["PowerPoint", 901.08, "slides"]] }],
  ],

  // The screen (2560 x 1440, the Claude app): the Projects page and the new-project dialog, then the project's chat (left)
  // with its Threads / Context panel (right), and the project settings.
  marks: [
    [88.3, 91.6, [0.003, 0.16, 0.168, 0.2], "Projects"],
    [92.9, 94.8, [0.135, 0.16, 0.168, 0.2], "مشروع جديد"],
    [95.7, 97.6, [0.341, 0.255, 0.66, 0.302], "الاسم"],
    [129.3, 132.5, [0.341, 0.255, 0.378, 0.302], "الشعار"],
    [133.2, 147.4, [0.341, 0.37, 0.66, 0.47], "الوصف"],
    [148.1, 151.6, [0.341, 0.5, 0.66, 0.615], "Context"],
    [187.4, 191.9, [0.503, 0.59, 0.65, 0.625], "Upload files"],
    [192.0, 195.8, [0.503, 0.625, 0.65, 0.658], "Upload folder"],
    [200.1, 204.6, [0.503, 0.659, 0.65, 0.693], "Link local folder"],
    [269.6, 272.6, [0.503, 0.659, 0.65, 0.693], "Link local folder"],
    [294.0, 306.7, [0.445, 0.355, 0.556, 0.596], "الوصول من الجوال"],
    [307.6, 309.0, [0.498, 0.553, 0.548, 0.584], "Turn on"],
    [324.4, 325.9, [0.583, 0.755, 0.66, 0.792], "Create project"],
    [475.4, 494.0, [0.19, 0.07, 0.665, 0.88], "المحادثة الرئيسية"],
    [494.6, 507.2, [0.675, 0.175, 0.99, 0.24], "محادثة جانبية"],
    [540.9, 542.5, [0.638, 0.028, 0.672, 0.068], "Settings"],
    [545.2, 554.5, [0.31, 0.295, 0.81, 0.475], "Instructions"],
    [566.6, 586.0, [0.31, 0.455, 0.81, 0.515], "Coordinator"],
    [586.0, 600.3, [0.31, 0.52, 0.81, 0.58], "Threads"],
    [607.4, 619.8, [0.31, 0.44, 0.82, 0.6], "الذاكرة"],
    [644.8, 649.9, [0.74, 0.03, 0.81, 0.065], "Context"],
    [650.0, 653.0, [0.675, 0.4, 0.985, 0.57], "السياقات"],
    [655.7, 667.6, [0.675, 0.875, 0.985, 0.915], "مساحة التخزين"],
    [771.2, 773.9, [0.675, 0.435, 0.99, 0.5], "ملف المبيعات"],
    [781.2, 789.5, [0.675, 0.175, 0.99, 0.24], "agent جانبي"],
    [834.4, 841.9, [0.675, 0.13, 0.99, 0.315], "مهمتين"],
  ],
  zooms: [
    [95.0, 151.7, [0.25, 0.12, 0.75, 0.62]],
    [184.4, 204.7, [0.3, 0.38, 0.7, 0.78]],
    [269.4, 272.7, [0.3, 0.38, 0.7, 0.78]],
    [279.0, 290.5, [0.2, 0.2, 0.8, 0.8]],
    [294.0, 309.1, [0.3, 0.25, 0.7, 0.65]],
    [348.6, 403.3, [0.17, 0.45, 0.67, 0.95]],
    [435.4, 460.6, [0.17, 0.45, 0.67, 0.95]],
    [542.8, 619.9, [0.17, 0.08, 0.83, 0.74]], // from the moment the settings dialog is open: he reaches it through the gear at the top, outside this box
    [677.2, 708.1, [0.17, 0.45, 0.67, 0.95]],
    [722.2, 769.6, [0.17, 0.45, 0.67, 0.95]], // ends before he clicks the Context tab (top right)
    [802.9, 826.1, [0.17, 0.45, 0.67, 0.95]],
  ],
  // Private: other projects' names on the Projects page (a client's name), and the folder list of his computer in the file picker.
  hide: [
    [91.4, 94.0, [0.255, 0.2, 0.93, 0.47]],
    [94.0, 324.8, [0.255, 0.2, 0.322, 0.47]],
    [274.5, 282.0, [0.27, 0.25, 0.79, 0.75]],
  ],

  swap: [
    ["لكلود", "لـClaude"], ["كلود", "Claude"], ["الان", "الآن"], ["اول", "أول"], ["ايش", "إيش"], ["أبدا", "أبدأ"],
  ],
  fix: [
    [888.76, "تواصلي"], [387.9, "ومتوائم"], [746.4, ""],
  ],
  add: [],
  key: [80.48, 904.14],
  breaks: [151.98, 192.04, 200.18, 222.32, 239.14, 250.24, 262.66, 269.66, 283.06, 294.02, 307.8, 324.56, 326.42, 340.2, 348.86, 353.36, 364.7, 377.66, 394.86, 401.26, 414.3, 415.52, 421.44, 435.62, 442.52, 453.16, 465.04, 468.76, 470.1, 475.44, 484.74, 494.66, 498.56, 499.5, 508.66, 511.48, 518.38, 523.49, 528.1, 540.92, 545.2, 559.96, 566.62, 570.08, 571.72, 576.48, 579.68, 582.84, 586.04, 594.3, 597.26, 599.08, 607.46, 613.34, 620.66, 621.96, 627.12, 644.84, 655.7, 661.36, 677.32, 684.16, 695.04, 698.69, 700.3, 703.84, 719.02, 722.36, 723.2, 727.96, 729.98, 732.36, 739.32, 746.14, 754.88, 759.56, 765.72, 768.66, 771.26, 777.62, 781.24, 786.6, 789.76, 793.86, 803.04, 804.82, 809.92, 811.06, 820.62, 829.68, 834.48, 837.76, 848.84, 854.36, 865.64, 871.06, 879.33, 893.64, 895.1, 904.14, 912.08],
  sfx: [],
};
