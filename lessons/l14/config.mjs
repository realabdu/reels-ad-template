// Lesson 14 of the Claude course: Claude in Chrome (the extension, Claude drives the browser) and computer use (Claude drives the Mac:
// the permissions, then the App Store and a prayer-times app).
// Every time below is a SOURCE second of assets/talk.mp4 (the camera's clock). After an edit: node lesson.mjs build l14
export default {
  title: "Claude يتحكم بجهازك",
  number: 14,
  source: "/home/abdu/course-recordings/PXL_20261216_161012153.mp4",
  screen: "/home/abdu/course-recordings/2026-12-16_19-10-17_screen.mkv",
  lang: "ar",
  endHold: 1.5,

  // What stays: the last complete take of every line. The build trims the pauses inside each take.
  takes: [
    [14.3, 22.6, "opening"],
    [30.0, 56.95, "the two features; the icon, the Chrome tile (ends before the phone-cast window shows)"],
    [88.3, 97.3, "Add to Chrome, Add extension (after he removed it to install it again)"],
    [101.9, 104.6, "sign in, second take (the Google account chooser after it is cut: other e-mails)"],
    [125.0, 135.3, "installed; back to Claude for a simple request"],
    [173.1, 185.3, "the dictated request (the Gmail / bank attempt before it is cut)"],
    [200.8, 202.4, "Send"],
    [221.1, 228.2, "it started, opened Chrome"],
    [260.7, 282.0, "Claude is working here, the tab group (his follow-up question before it is cut)"],
    [284.1, 327.0, "what it is good for"],
    [330.0, 337.3, "how to turn it on"],
    [338.1, 348.6, "the second feature, Mac and Windows"],
    [389.0, 410.1, "the dictated request, second take"],
    [412.8, 427.0, "computer use is off at first"],
    [430.3, 466.4, "the permissions"],
    [470.7, 481.3, "restart, Continue (not «والآن بنشوف Claude يتحكم بالجهاز»: said again right after)"],
    [490.8, 512.0, "Allow (the stretch where his other windows show is dropped)"],
    [517.2, 564.6, "Claude in the App Store"],
    [590.9, 602.6, "done, Install, the password"],
    [613.3, 640.2, "apps without a connector; try it"],
    [645.0, 665.6, "permissions; goodbye"],
  ],

  drop: [
    [30.2, 31.12], // «والخاصي»
    [133.72, 135.3], // «ممكن بداخل المشروع»
    [173.5, 174.78], // «توني ربطت أو»
    [175.85, 176.5], [182.8, 183.02], // «آآآ», «آآ»
    [266.9, 267.5], [271.6, 271.98], // «آآ إذا», «آآ»
    [280.42, 282.0], // «إنك تخليه لـ..» abandoned
    [311.5, 312.92], // «Cl.. آآ Clo» before «Claude»
    [343.1, 344.0], // «آآآ»
    [395.5, 396.3], // «فاا»
    [398.8, 402.85], // «ويحمل تطبيق قد يفيدني», said again
    [447.2, 450.1], // «طبعًا من هنا بختار comp بخت»
    [491.9, 492.08], // «آآآ»
    [496.5, 505.5], // his other windows (Codex, Chrome) show while Claude hides them
    [524.3, 533.1], // «في البحث فوق كتب» twice before the complete line
    [536.0, 536.45], [539.0, 539.42], [543.9, 545.15], [549.2, 550.6], // «آآآه»
    [556.35, 559.1], // «خل نكبر هذي الشاشة شوي برضو», said again
    [602.4, 613.4], // «الجميل أيضًا» three false starts
    [628.85, 629.2], // «آآآه»
    [646.0, 646.72], // «تأكدوا» twice
  ],

  parts: [["المقدمة", 14.3], ["إضافة Chrome", 44.1], ["Claude في Chrome", 173.1], ["التحكم بالجهاز", 338.1], ["جرّبوها", 613.42]],

  modes: [
    ["full", 14.3], ["board", 30.0], ["screen", 43.9], ["board", 284.1], ["screen", 389.0], ["board", 412.8], ["screen", 430.3],
    ["board", 613.42], ["full", 663.0],
  ],

  scenes: [
    ["s01", 30.0, { kind: "versus", head: "خاصيتين", a: ["يستخدم المتصفح", 33.82, "browser"], b: ["يستخدم جهازك", 37.12, "laptop"], vs: "و" }],
    ["s02", 284.1, { kind: "note", text: ["Chrome يسوي", "اللي *أنت* تسويه"], drawing: "browser", sub: "موقع ما تفهم له؟", subAt: 290.72 }],
    ["s03", 295.4, { kind: "flow", head: "أعطه المهمة", items: [["الرابط", 296.98, "browser"], ["ادخل بحسابي", 298.34, "key"], ["نفّذ المهمة", 300.44, "check"], ["المخرج", 301.98, "file"]] }],
    ["s04", 304.7, { kind: "points", head: "أي موقع", items: [["إيميل", 306.46, "mail"], ["أداة", 308.0, "wrench"], ["Twitter", 309.72, "chat"]] }],
    ["s05", 312.0, { kind: "note", text: ["يتحكم بالـ*mouse*", "داخل Chrome"], drawing: "mouse", sub: "وينفّذ أي مهمة تخطر في بالك", subAt: 316.86 }],
    ["s06", 319.9, { kind: "versus", head: "mouse و keyboard", a: ["أنت", 321.0, "person"], b: ["Claude", 323.52, "robot"], vs: "=" }],
    ["s07", 330.0, { kind: "note", text: ["كيف تفعّلها؟"], drawing: "chat", sub: "«افتح Chrome الخاص فيني ونفّذ المهمة»", subAt: 333.84 }],
    ["s08", 338.1, { kind: "title", text: "Claude يتحكم بجهازك", n: 2, sub: "Mac و Windows", subAt: 345.52 }],
    ["s09", 412.8, { kind: "term", term: "Computer use", drawing: "gear", def: "غالبًا ما تتفعّل لحالها", defAt: 415.79 }],
    ["s10", 418.0, { kind: "list", head: "تفعّلها", items: [["من Settings", 418.09], ["أو من خيار يعطيك إياه Claude", 420.69]] }],
    ["s11", 613.42, { kind: "note", text: ["تطبيق ما له ربط", "مع Claude؟"], drawing: "puzzle", sub: "استعمل Computer Use", subAt: 620.93 }],
    ["s12", 626.6, { kind: "note", text: ["خاصية *رائعة*"], drawing: "sparkle", sub: "جرّبوها على أي تطبيق عندكم", subAt: 629.23 }],
    ["s13", 631.4, { kind: "number", to: 3, at: 632.43, label: "تطبيقات من جهازك", sub: "جرّبوا عليها Computer Use", subAt: 634.49 }],
    ["s14", 645.0, { kind: "list", head: "تأكدوا", items: [["إذا فعّلتوا الخاصية", 647.85], ["أعطوا Claude الصلاحية الكاملة", 651.45], ["فعّلوا اللي يطلبه في النظام", 656.73]] }],
  ],

  // The screen: the Claude app (Apps and extensions, chats), the Chrome Web Store page, Chrome driven by Claude, macOS settings, the App Store.
  marks: [
    [45.4, 48.3, [0.15, 0.875, 0.19, 0.925], "الأيقونة"],
    [49.5, 56.8, [0.135, 0.36, 0.49, 0.62], "Chrome"],
    [90.1, 92.4, [0.72, 0.215, 0.815, 0.265], "Add to Chrome"],
    [93.1, 97.0, [0.41, 0.345, 0.59, 0.58], "Add extension"],
    [125.2, 128.6, [0.69, 0.22, 0.815, 0.265], "مثبّتة"],
    [173.2, 185.0, [0.32, 0.46, 0.87, 0.62], "الطلب"],
    [225.3, 228.0, [0.29, 0.4, 0.9, 0.545], "Chrome on your computer"],
    [266.9, 274.3, [0.45, 0.08, 0.545, 0.12], "Claude is working here"],
    [275.9, 279.4, [0.138, 0.02, 0.2, 0.05], "التبويب"],
    [389.3, 409.9, [0.32, 0.46, 0.87, 0.62], "الطلب"],
    [432.5, 436.8, [0.82, 0.45, 0.895, 0.51], "Turn on"],
    [436.8, 439.3, [0.62, 0.585, 0.705, 0.645], "Turn on"],
    [450.0, 452.8, [0.555, 0.255, 0.745, 0.292], "Claude"],
    [459.8, 462.5, [0.29, 0.6, 0.895, 0.675], "Let Claude see your screen"],
    [478.0, 481.0, [0.795, 0.735, 0.895, 0.785], "Continue"],
    [491.8, 494.5, [0.73, 0.735, 0.9, 0.785], "Allow"],
    [517.5, 521.6, [0.785, 0.03, 0.997, 0.545], "Claude يشتغل"],
    [533.1, 535.5, [0.295, 0.125, 0.39, 0.158], "prayer times"],
    [545.1, 547.2, [0.72, 0.3, 0.96, 0.365], "Prayer Times Today"],
  ],
  zooms: [],
  // His Apple account e-mail: in the App Store's password dialog, and in Claude's reply under it.
  hide: [
    [586.5, 656.0, [0.445, 0.415, 0.64, 0.47]],
    [592.4, 601.5, [0.415, 0.375, 0.56, 0.44]],
  ],

  swap: [
    ["Let Claude see your screen", "Let Claude see your screen"], ["Claude is working here", "Claude is working here"],
    ["Turn on computer use", "Turn on computer use"], ["Turn on Computer use", "Turn on computer use"], ["Turn on", "Turn on"],
    ["Add to Chrome", "Add to Chrome"], ["Add Extension", "Add Extension"], ["App Store", "App Store"],
    ["Prayer Time Today", "Prayer Time Today"], ["Prayer Times", "Prayer Times"], ["Computer use", "Computer use"], ["Computer Use", "Computer use"],
    ["كلود", "Claude"], ["Clo-Claude", "Claude"], ["ممتاز。", "ممتاز"], ["بإمكانة", "بإمكانه"]],
  fix: [],
  add: [[312.97, "Claude", 0.35]],
  key: [16.64, 52.06, 433.07],
  breaks: [35.34, 39.82, 44.44, 49.56, 53.14, 88.54, 90.22, 93.16, 95.22, 102.2, 125.22, 128.96, 174.8, 200.96, 201.8, 221.34, 225.48,
    260.96, 262.2, 267.52, 275.94, 279.66, 284.36, 289.0, 295.52, 304.82, 312.97, 320.0, 323.36, 330.18, 330.94, 332.28, 338.82, 344.08,
    389.49, 396.33, 402.87, 413.01, 417.11, 425.93, 430.95, 432.61, 436.99, 439.49, 444.83, 450.11, 458.85, 459.87, 462.53, 471.29, 476.73,
    491.03, 494.69, 505.61, 509.69, 517.61, 523.35, 533.23, 536.47, 539.45, 545.21, 550.71, 552.97, 555.23, 559.21, 561.03, 591.51, 594.89,
    596.51, 598.53, 613.53, 619.03, 626.75, 629.23, 631.53, 634.49, 645.29, 652.79, 659.43, 662.03, 663.19],
  sfx: [],
};
