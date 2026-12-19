// Lesson 2 of the Claude course: which plan to subscribe to (Free, Team and Enterprise, Pro, Max and Ultra), on the pricing page.
// Every time below is a SOURCE second of assets/talk.mp4 (the camera's clock). After an edit: node lesson.mjs build l02
export default {
  fast: true, // approved and final with silent mouse work played fast; newer lessons cut it
  title: "وش الباقة المناسبة لك؟",
  number: 2,
  source: "/home/abdu/course-recordings/PXL_20261214_201615275.mp4",
  screen: "/home/abdu/course-recordings/2026-12-14_23-16-28_screen.mkv",
  lang: "ar",
  endHold: 1.5,

  // What stays: the last good take of every line. The build trims the pauses inside each take.
  takes: [
    [23.2, 67.95, "the opening; why the free plan is bad"],
    [92.3, 145.05, "to Team and Enterprise: who it is for, try it yourself first (the first try at 76-85 is out)"],
    [164.9, 208.9, "the line on the page: no training on your data; back to the ordinary plans"],
    [226.8, 230.1, "the first plan: Pro"],
    [237.6, 244.9, "17 dollars written, 20 in fact, 90 riyals"],
    [267.5, 289.9, "the two usage limits (second take; 252-267 is the first)"],
    // 292.8-318.4: his first wording about Fable in Pro; 320-423: he checks it in another app, no speech. The line he says after checking stays.
    [423.8, 473.6, "Fable is not inside Pro, Opus covers the need; every feature is open"],
    [477.3, 529.3, "Max and Ultra: do I need them; when Pro runs out; the API credit"],
    [539.0, 556.3, "the biggest difference: Fable inside Max"],
    [562.6, 586.27, "in short (the complete take), goodbye"],
  ],

  // Cut out of the takes: a line begun twice, a stumble.
  drop: [
    [45.62, 47.5], // «بنشوفها» said twice
    [57.96, 64.62], // the usage-limit line, first wording, and a stumble
    [109.84, 115.6], // «وتبي تعطي access» and the restart «إذا أنت شركة أو أنت مدير»
    [121.7, 126.34], // «وبإمكانكم» begun four times (122.06, 123.58, 124.70, 125.66); the whole sentence starts at 126.38
    [171.9, 181.2], // «وهذا النص يعني..» abandoned
    [194.15, 197.95], // «وهذه الميزة تقدر تفعلها في باقات الاشتراك» said again
    [203.52, 206.14], // «نرجع لبقات» (203.76) and «نرجع» (205.58): false starts; «نرجع الآن للباقات العادية» starts at 206.17
    [276.46, 279.4], // «إذا خلص يتجدد بعده» said again better
    [281.3, 282.5], // «وعندك» twice
    [426.14, 427.92], // «واللي هي الخط» corrected to «النص» («الباقة» ends at 426.12)
    [447.7, 448.66], // «ممكن» said twice
    [479.58, 480.18], // a short sound alone in the pause before «وبجاوب»
    [485.5, 495.38], // «أنا أنصح الجميع يبدأ بالبرو يتأكد أنه..» abandoned, then begun again at 493.0; the complete take starts at 495.46 («لا» ends at 485.4)
    [565.62, 569.26], // «واستعمال باقة البرو» said twice (and a breath at 568.9)
  ],

  parts: [["المقدمة", 23.4], ["المجانية", 51.84], ["Team", 95.7], ["Pro", 227.36], ["Max و Ultra", 477.6], ["الخلاصة", 562.8]],

  modes: [
    ["full", 23], ["board", 33.25], ["screen", 47.55], ["board", 54.95], ["screen", 95.55], ["board", 107.6], ["screen", 165.2], ["board", 187.5],
    ["full", 206.14], ["screen", 227.0], ["board", 267.7], ["screen", 423.9], ["board", 440.2], ["screen", 460.4], ["board", 477.5],
    ["full", 495.38], ["board", 506.6], ["screen", 517.05], ["board", 539.2], ["screen", 550.38], ["board", 562.7], ["full", 583.8],
  ],

  scenes: [
    ["s01", 33.25, { kind: "list", head: "أول شي لازم تفهمونه", items: [["المجانية ما لها أي فائدة", 37.7, "x"], ["باقة للتجربة فقط", 39.67, "x"], ["الجاد يبدأ بالمدفوعة", 43.03, "ok"]] }],
    ["s02", 54.95, { kind: "points", head: "ليش المجانية سيئة؟", items: [["مو أفضل النماذج", 56.03, "brain"], ["الحد غير منطقي", 65.15, "hourglass"]] }],
    ["s03", 107.6, { kind: "points", head: "Team: لشركة أو مدير", items: [["اشتراك للقسم", 116.0, "people"], ["خصوصي لكم", 120.2, "lock"], ["مشاركة الملفات", 127.35, "files"]] }],
    ["s04", 131.4, { kind: "flow", head: "وإذا أنت مدير", items: [["جرّب بنفسك", 133.2, "person"], ["تأكد من القيمة", 134.62, "check"], ["وزّع على الفريق", 139.9, "people"]] }],
    ["s05", 187.5, { kind: "note", text: ["بياناتك محفوظة", "في *مكان خاص*"], drawing: "lock", sub: "نماذج Claude ما تتدرب عليها", subAt: 190.2 }],
    ["s06", 198.1, { kind: "note", text: ["تتفعّل حتى", "*بدون Team*"], drawing: "shield", sub: "بوريكم إياها في الدورة", subAt: 201.8 }],
    ["s07", 267.7, { kind: "flow", head: "حدود أعلى.. وهي نوعين", items: [["كل 5 ساعات", 271.9, "clock"], ["أسبوعي", 283.5, "calendar"]], sign: "+" }],
    ["s08", 440.2, { kind: "versus", head: "من ضمن باقة Pro؟", a: ["Fable", 440.4, "sparkle", "x"], b: ["Opus", 441.84, "star", "ok"] }],
    ["s09", 448.7, { kind: "note", text: "السلبية الوحيدة في Pro", sub: "ما هي كبيرة.. تمشّي أمورك بـOpus", subAt: 451.65 }],
    ["s10", 477.5, { kind: "title", text: "Max و Ultra", sub: "هل أحتاج هذه الباقة؟", subAt: 481.2 }],
    ["s11", 506.6, { kind: "flow", head: "الحالة الثانية", items: [["اشتراك Pro", 509.23, "person"], ["الحد يخلص", 512.0, "hourglass"], ["رقّي إلى Max", 515.7, "rocket"]] }],
    ["s12", 539.2, { kind: "versus", head: "Fable ضمن الاشتراك؟", a: ["Max", 542.9, "sparkle", "ok"], b: ["Pro", 547.6, "coin", "x"] }],
    ["s13", 562.7, { kind: "list", head: "باختصار", items: [["اشترك في Claude بباقة Pro", 564.5], ["رقّي إلى Max إذا الحد يخلص عليك", 571.8], ["إذا 480 ريال تسوى معك", 581.25]] }],
  ],

  // On the pricing page (boxes read from frames of assets/screen.mp4 at those seconds; he scrolls between them).
  marks: [
    [47.7, 50.8, [0.04, 0.6, 0.96, 0.93], "الباقات"],
    [53.0, 54.8, [0.04, 0.17, 0.265, 0.93], "Free"],
    [95.9, 98.0, [0.465, 0.465, 0.553, 0.51], "Team & Enterprise"],
    [106.0, 107.55, [0.165, 0.185, 0.495, 0.93], "Team"],
    [169.4, 187.4, [0.195, 0.487, 0.44, 0.533]],
    [227.5, 230.0, [0.27, 0.19, 0.492, 0.93], "Pro"],
    [238.1, 244.6, [0.285, 0.395, 0.49, 0.6], "فعليا 20 دولار"],
    [427.9, 439.2, [0.3, 0.64, 0.47, 0.715], "مو ضمن الباقة"],
    [466.2, 473.4, [0.3, 0.655, 0.45, 0.815], "كل الخصائص مفتوحة"],
    [517.3, 519.4, [0.5, 0.21, 0.955, 0.93], "Max و Ultra"],
    [522.0, 523.35, [0.535, 0.57, 0.7, 0.655], "100$"],
    [523.4, 529.1, [0.765, 0.51, 0.93, 0.575], "200$"],
    [550.9, 556.1, [0.535, 0.48, 0.71, 0.56], "ضمن الباقة"],
  ],
  zooms: [
    [168.6, 187.4, [0.07, 0.36, 0.57, 0.66]],
    [237.9, 244.6, [0.14, 0.38, 0.64, 0.68]],
    [427.9, 439.2, [0.14, 0.52, 0.64, 0.82]],
    [465.3, 473.4, [0.13, 0.55, 0.63, 0.85]],
    [521.8, 529.1, [0.48, 0.42, 0.98, 0.72]],
    [550.8, 556.1, [0.38, 0.37, 0.88, 0.67]],
  ],

  // Whisper's mistakes, everywhere in the lesson.
  swap: [
    ["كلود", "Claude"], ["Cloud Code", "Claude Code"], ["Claude كود", "Claude Code"], ["Claude دويت", "Claude Duet"], ["لوت ساينس", "Claude Science"], ["البروجيكتس", "Projects"],
    ["الـ", ""], ["التيمز", "Team"], ["تيمز", "Team"],
    ["البرو", "Pro"], ["بالبرو", "بـPro"], ["ببرو", "بـPro"], ["برو", "Pro"], ["pro", "Pro"], ["max", "Max"], ["الماكس", "Max"], ["ماكس", "Max"], ["والألترا", "وUltra"], ["والالترا", "وUltra"],
    ["فيبل", "Fable"], ["Febl", "Fable"], ["أوبس", "Opus"], ["الابي اي", "الـAPI"], ["ب20", "بـ20"],
    ["جات", "جاد"], ["الإختيار", "الاختيار"], ["لا نصح", "أنا أنصح"], ["بريكم", "بوريكم"], ["لباقات", "للباقات"], ["وحين عندنا", "وحنا عندنا"],
    ["هذا الباقة", "هذه الباقة"], ["بهذا الباقة", "بهذه الباقة"], ["بديك", "بيدك"], ["امورك", "أمورك"], ["المساعدة الشخصية", "المساعد الشخصي"],
    ["ايضا", "أيضا"], ["ان", "أن"], ["بامكانك", "بإمكانك"], ["او", "أو"], ["الى", "إلى"], ["انك", "أنك"], ["افضل", "أفضل"], ["اصلا", "أصلا"], ["اذا", "إذا"],
    ["انصح", "أنصح"], ["وانصحكم", "وأنصحكم"], ["وبجواب", "وبجاوب"], ["في اقتصارة", "فباختصار"], ["بيتكرار", "بتكرار"], ["فبلاحظ", "فبتلاحظ"],
    ["تكملوا في عافية", "يعطيكم العافية"], ["ونتقل", "وننتقل"],
  ],
  fix: [
    [98.3, ""], // «في» belongs to the next sentence (added at 105.9)
    [57.75, ""], // the first «وحد» is in the dropped stretch
    [109.46, ""], // the first «وتبي» is in the dropped stretch
    [144.36, "لـClaude", 2],
    [122.84, ""], [204.54, ""], [448.05, ""], [496.75, ""], // timed by whisper inside a dropped restart: given again with add, at the second they are heard
    [475.54, ""], // «نتكلم» of the try before the take
    [541.18, "Max"], [541.52, "وPro"], [542.6, "هو أن باقة"], [546.34, "ومع اشتراكك"], [547.44, "ما تضطر"], [549.16, "لاستخدام"], [553.75, "وله"],
  ],
  add: [
    [105.94, "وفي", 0.1], [477.62, "طيب", 0.2], [477.84, "نتكلم", 0.2],
    [126.4, "وبإمكانكم", 0.7], [127.35, "مشاركة", 0.5],
    [206.18, "نرجع", 0.3], [206.52, "الآن", 0.15], [206.69, "للباقات", 0.5], [207.23, "العادية", 0.45],
    [448.7, "ممكن", 0.2], [448.92, "تكون", 0.25],
    [495.46, "أنا", 0.15], [495.62, "أنصح", 0.25], [495.9, "الجميع", 0.4], [496.32, "يبدأون", 0.6], [496.95, "بـPro", 0.38], [497.36, "أولا", 0.32],
    [563.26, "يا", 0.1],
  ],
  breaks: [131.36],
  key: [38.49, 242.24, 484.69, 570.07],
  sfx: [],
};
