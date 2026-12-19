// Lesson 4 of the Claude course: a tour of the Claude app (the chat box, the model and the permissions, the side menu,
// where to download the desktop app, and the privacy switch).
// Every time below is a SOURCE second of assets/talk.mp4 (the camera's clock). After an edit: node lesson.mjs build l04
export default {
  fast: true, // approved and final with silent mouse work played fast; newer lessons cut it
  title: "نستكشف واجهة Claude",
  number: 4,
  source: "/home/abdu/course-recordings/PXL_20261214_220450618.mp4",
  screen: "/home/abdu/course-recordings/2026-12-15_01-05-02_screen.mkv",
  lang: "ar",
  endHold: 1.5,

  // What stays: the last good take of every line. The build trims the pauses inside each take
  // (on the screen a pause with mouse work is played fast instead).
  takes: [
    [19.74, 52.6, "the opening: what the lesson is, one step at a time"],
    [53.5, 117.9, "the chat box: voice mode, dictation, the microphone, the plus"],
    [118.5, 186.3, "choosing the model; the permission switch (Manual / Auto)"],
    [188.8, 350.6, "the two tabs (Code / Claude), then the side menu: Projects, Your library, Design, Explore, Plugins, Claude Duet"],
    [402.95, 442.95, "downloading the desktop app (second take, in the browser); the recap"],
    [486.5, 539.4, "the last thing: the privacy switch (fourth take), the goodbye"],
  ],

  // Cut out of the takes: a line said twice, a false start.
  drop: [
    [44.62, 47.1], // «لكن بعطيكم», first try (whisper heard it once)
    [78.95, 85.55], // Claude answers aloud from the computer and he talks over it («طيب هذا هو قاعد يتكلم، ما علينا منه»)
    [106.45, 107.32], // «ااه», running into the held first vowel of «استعمل»
    [129.75, 132.45], // the first «ولكن»
    [136.9, 139.74], // «راح يمكنك من اختيار النماذج» said a second time (to the end of «النماذج»)
    [149.9, 153.45], // «هنا راح تلاحظ ان هذا الزر», first try
    [162.31, 165.27], // «راح يسألك ويطلب منك», first try
    [171.96, 173.68], // after «واللي هو Auto»: «تلقـ.. واللي هو..», a stumble before «بمعنى تلقائي»
    [197.3, 201.8], // «Claude Code أتوقع...», first try
    [238.35, 243.9], // «Projects باختصار هي خاصية تمكنك», abandoned
    [267.72, 268.47], // «أو حتى», first try
    [277.58, 279.96], // «وهي بالنسبة لي هي أفضل», first try
    [291.64, 292.68], // «ااه يعني» before «تفكير»
    [318.3, 325.2], // «الـPlugins من أهم الخواص في Claude Code»: he meant Claude
    [336.95, 337.6], // «Claude Duet» read from the menu, then «وClaude Duet يا جماعة»
    [489.95, 492.1], // «وهذا الشيء رح», restarted
  ],

  parts: [["المقدمة", 19.94], ["مربع الشات", 53.88], ["النموذج والصلاحيات", 118.84], ["القائمة الجانبية", 189.04], ["تحميل التطبيق", 403.1], ["الخصوصية", 486.76]],

  modes: [
    ["full", 0], ["board", 26.3], ["full", 32.2], ["board", 38.6], ["screen", 53.7], ["full", 105.3], ["screen", 111.6],
    ["board", 201.9], ["screen", 223.9], ["board", 336.9], ["full", 403.0], ["screen", 412.1], ["full", 433.74],
    ["board", 486.55], ["screen", 498.9], ["full", 533.0],
  ],

  scenes: [
    ["s01", 26.3, { kind: "points", head: "نستكشف واجهة Claude", items: [["الخصائص", 26.88, "sparkle"], ["وين نضغط", 29.6, "cursor"], ["وين نروح", 30.72, "target"]] }],
    ["s02", 38.6, { kind: "list", head: "بناخذ الموضوع حبة حبة", items: [["ما أتوقع تفهمون كل شيء مرة واحدة", 40.6], ["اليوم بس نظرة عامة", 48.23]] }],
    ["s03", 201.9, { kind: "term", term: "Claude Code", drawing: "code", def: "أداة التقنيين لبرمجة المواقع والتطبيقات", defAt: 204.93, more: "أداة متقدمة.. ما تهمنا اليوم", moreAt: 209.97 }],
    ["s04", 215.09, { kind: "versus", head: "تنجز تقريبا كل الأشياء", a: ["Claude Code", 217.89, "code"], b: ["Claude Chat", 219.85, "chat"], vs: "=" }],
    ["s05", 337.62, { kind: "term", term: "Claude Duet", drawing: "robot", def: "المساعد الشخصي حق Claude", defAt: 338.95, more: "توه نازل", moreAt: 340.13 }],
    ["s06", 345.6, { kind: "number", to: 24, at: 347.8, label: "ساعة يشتغل لإنجاز المهام عنك" }],
    ["s07", 486.55, { kind: "note", text: ["باقي شيء *أخير*"], drawing: "lock", sub: "Claude ما يستعمل بياناتك في تدريب النماذج", subAt: 493.57 }],
  ],

  // Marks on the screen: [from, to, box in fractions of the screen, label]
  marks: [
    [54.6, 62.8, [0.322, 0.458, 0.866, 0.625], "مربع الشات"],
    [64.9, 66.6, [0.826, 0.556, 0.86, 0.612], "Voice Mode"],
    [87.2, 91.1, [0.782, 0.556, 0.817, 0.612], "Dictate"],
    [101.6, 103.3, [0.58, 0.612, 0.826, 0.91], "الميكروفون"],
    [112.3, 117.3, [0.333, 0.612, 0.522, 0.895], "رفع الملفات"],
    [119.6, 123.7, [0.7, 0.628, 0.8, 0.67], "النموذج"],
    [132.6, 143.9, [0.553, 0.228, 0.802, 0.625], "النماذج"],
    [153.9, 157.9, [0.8, 0.628, 0.855, 0.67], "الصلاحيات"],
    [158.7, 169.5, [0.626, 0.714, 0.852, 0.808], "يدوي"],
    [170.6, 185.9, [0.626, 0.808, 0.852, 0.902], "تلقائي"],
    [193.3, 197.1, [0.12, 0.028, 0.182, 0.078], "Claude و Code"],
    [228.1, 231.0, [0.12, 0.028, 0.154, 0.078], "Claude"],
    [234.2, 235.9, [0.004, 0.09, 0.186, 0.482], "القائمة الجانبية"],
    [236.1, 238.3, [0.006, 0.189, 0.183, 0.238], "Projects"],
    [256.1, 259.4, [0.006, 0.238, 0.183, 0.287], "Your library"],
    [274.0, 277.5, [0.006, 0.287, 0.183, 0.336], "Design"],
    [301.1, 304.4, [0.006, 0.336, 0.183, 0.385], "Explore"],
    [325.4, 327.7, [0.006, 0.385, 0.183, 0.434], "Plugins"],
    [412.4, 413.6, [0.19, 0.868, 0.224, 0.918], "الأيقونة"],
    [421.1, 425.1, [0.155, 0.485, 0.495, 0.705], "Desktop"],
    [499.0, 500.4, [0.004, 0.872, 0.136, 0.922], "الاسم"],
    [501.95, 504.3, [0.008, 0.442, 0.224, 0.472]],
    [508.9, 511.3, [0.097, 0.598, 0.247, 0.647], "Privacy"],
    [517.6, 523.7, [0.268, 0.712, 0.905, 0.778], "آخر خيار"],
    [523.9, 531.0, [0.268, 0.712, 0.905, 0.778], "ألغوها"],
  ],
  // The account menu shows his e-mail address and the settings page his organisation ID: the zoom keeps both out of the picture.
  // his email (the account menu) and the Organization ID (Settings > Account) are blurred
  hide: [[500.5, 504.9, [0.008, 0.39, 0.2, 0.435]], [504.8, 511.95, [0.63, 0.64, 0.9, 0.7]]],
  zooms: [[498.95, 514.2, [0, 0.435, 0.52, 0.955]], [516.0, 531.3, [0.25, 0.5, 0.93, 0.9]]],

  // Whisper's mistakes, everywhere in the lesson.
  swap: [
    ["كلود", "Claude"], ["cloud", "Claude"], ["لcloud", "لـClaude"], ["لكلود", "لـClaude"], ["بكلود", "بـClaude"], ["وكلود", "وClaude"],
    ["Claude كود", "Claude Code"], ["بـClaude كود", "بـClaude Code"], ["Claude ديزاين", "Claude Design"], ["Claude دويت", "Claude Duet"], ["لـClaude ديسكتوب", "لـClaude Desktop"],
    ["الـ Voice Mode", "الـVoice Mode"], ["الـ Voice Live", "الـVoice Live"], ["يور لابري", "Your library"], ["help improve our AI models", "Help improve our AI models"],
    ["settings", "Settings"], ["privacy", "Privacy"], ["ديسكتوب", "Desktop"], ["البلاغنز", "الـPlugins"], ["البروجيكت", "الـProjects"], ["بروجيكت", "Projects"], ["الديزاين", "الـDesign"],
    ["اه", ""], ["آآ", ""], ["اجماعة", "يا جماعة"], ["مفاجأ", "مفاجئ"], ["فالان", "فالآن"], ["اسالف", "أسولف"], ["لادات", "لأداة"], ["صلحيات", "صلاحيات"],
    ["وتطبيقات", "والتطبيقات"], ["سأتكلم", "بتكلم"], ["وذاكرة", "والذاكرة"], ["الأداء", "الأداة"], ["رائعا", "رائعة"], ["استعمله", "أستعملها"],
    ["زاد", "زالت"], ["قدرون", "يقدرون"], ["بنزع", "بنزّل"], ["وتحكم", "والتحكم"], ["المساعدة", "المساعد"], ["الشخصية", "الشخصي"], ["توا", "توه"],
    ["نتكلمنا", "تكلمنا"], ["بريكم", "بوريكم"], ["وحملوا", "وحملوه"], ["حب حب", "حبة حبة"], ["ضغطوا", "اضغطوا"], ["بعدك", "بعدين"], ["أطيكم", "يعطيكم"], ["أند", "أبد"],
    ["عننا", "عنها"], ["تشيلونها", "لا تشيلون هم"],
  ],
  fix: [
    [35.36, "فيه"], [46.45, ""], [58.11, ""], [72.6, ""], [77.34, "علي"], [93.46, "يعطيك"], [96.64, "أرسلته لك"], [97.58, "أعطيه"], [99.17, "ما علينا"],
    [104.73, "معاه"], [115.64, "منه"], [129.49, ""], [130.58, ""], [139.23, ""], [162.21, ""], [164.43, ""], [168.19, "مهمة"], [168.49, ""], [169.55, ""], [171.37, "Auto"], [202.83, "إن"], [219.85, "Claude Chat"], [224.91, "ممكن مستقبلا"], [228.29, "يهمنا"],
    [246.89, "الشاتات"], [267.82, ""], [275.31, ""], [277.5, ""], [278.78, ""], [291.55, ""], [336.43, ""], [337.49, ""], [339.65, "حق Claude"], [344.07, "فكرته"], [345.41, ""], [406.11, ""], [485.27, ""], [489.63, ""], [519.07, "فيه"],
  ],
  add: [
    [40.2, "ما", 0.35], [47.15, "لكن", 0.3], [47.5, "بعطيكم", 0.5], [48.03, "بس", 0.18], [58.55, "هذا", 0.35], [132.25, "ولكن", 0.35], [159.63, "Manual", 0.04], [165.3, "راح", 0.2], [165.56, "يسألك", 0.38], [165.96, "ويطلب", 0.25], [166.22, "منك", 0.22], [166.46, "الصلاحية", 0.5], [170.2, "اما", 0.33], [173.72, "بمعنى", 0.33], [175.75, "Claude", 0.35],
    [182.1, "Auto", 0.1], [183.42, "Auto", 0.04], [221.0, "اللي", 0.18], [221.2, "احنا", 0.18], [221.4, "فيه", 0.14], [221.55, "اليوم", 0.3], [222.9, "يعني", 0.25],
    [268.5, "أو", 0.15], [268.68, "حتى", 0.35], [276.1, "هنا", 0.35], [280.04, "وهي", 0.16], [280.2, "بالنسبة", 0.36], [280.6, "لي", 0.2], [280.9, "أفضل", 0.42], [292.7, "يعني", 0.14], [292.85, "تفكير", 0.36], [337.64, "وClaude Duet", 0.6], [346.45, "مساعد", 0.35], [403.08, "طيب", 0.3], [406.13, "عليه", 0.28], [486.45, "باقي", 0.35],
  ],
  breaks: [218.95, 221.0, 227.2],
  key: [39.64, 139.99, 140.45, 183.42, 421.21, 494.59],
  sfx: [],
};
