// Lesson 15 of the Claude course: think together with the tool (a health-sector project idea, researched in one chat), then turn the
// chat into a visual page to share, and the library where every artifact, chat and scheduled task is kept.
// Every time below is a SOURCE second of assets/talk.mp4 (the camera's clock). After an edit: node lesson.mjs build l15
export default {
  title: "فكّر مع Claude",
  number: 15,
  source: "/home/abdu/course-recordings/PXL_20261216_163008903.mp4",
  screen: "/home/abdu/course-recordings/2026-12-16_19-30-27_screen.mkv",
  lang: "ar",
  endHold: 1.5,

  // What stays. The waits for Claude's answers (87-135, 180-202, 238-246) and the asides go.
  takes: [
    [26.4, 53.4, "opening: think with the tool"],
    [56.6, 77.2, "the first dictated question (health sector in Saudi Arabia)"],
    [79.1, 87.3, "what we are going to do"],
    [135.1, 138.5, "Claude is going through ideas"],
    [143.5, 146.3, "it reads all this data"],
    [149.9, 155.8, "it understood the regulations question"],
    [160.2, 180.0, "the second dictated question (e-commerce, permits)"],
    [201.9, 205.6, "so there are regulations"],
    [212.7, 237.7, "the dictated request: summarise it in a link to share"],
    [246.3, 256.15, "it turns the chat into a visual page; the library"],
    [267.2, 309.3, "the library: artifacts, chats, scheduled"],
    [315.9, 326.5, "Claude makes slides, share by link or PDF"],
    [327.5, 341.4, "try it; goodbye"],
  ],

  drop: [
    [69.8, 70.58], // «آآآ»
    [72.22, 75.12], // «آآآ», then «ممكن تساعد السوق على على» before «ممكن تساعد هذا السوق»
    [164.5, 165.9], // «ممكن توريد الـ» said again
    [220.0, 220.85], // «في في»
    [223.15, 223.58], [225.5, 226.1], [228.2, 228.68], // «آآآ», «الـ», «آآآ»
    [230.3, 230.58], // «فهم دي»: a slip
    [249.65, 252.45], // «أقدر أشارك أشار» before «أقدر أشاركها»
    [273.8, 274.45], // «مثل» before «زي»
    [289.3, 290.78], // «المحادثات» said again after «أو الـchats»
    [330.5, 331.5], // «أي أوووو» before «أي محادثة»
  ],

  parts: [["المقدمة", 26.4], ["مثال عملي", 50.7], ["المشاركة", 212.7], ["المكتبة", 254.0]],

  modes: [
    ["full", 26.4], ["board", 34.2], ["screen", 50.7], ["board", 212.7], ["screen", 246.3], ["board", 270.4], ["screen", 281.2],
    ["board", 295.5], ["screen", 315.9], ["board", 327.5], ["full", 338.9],
  ],

  scenes: [
    ["s01", 34.2, { kind: "note", text: ["فكّر *مع* الأداة"], drawing: "brain", sub: "خلها شريكك في التفكير", subAt: 40.34 }],
    ["s02", 44.2, { kind: "flow", head: "والنتيجة", items: [["مخرجات أفضل", 44.4, "star"], ["تشاركها مع الناس", 45.44, "people"]] }],
    ["s03", 212.7, { kind: "list", head: "اطلب منه يلخّص", items: [["كل التفاصيل في رابط", 217.76], ["فيه المصادر والنصايح", 223.62], ["بصري وسريع الفهم", 228.7], ["أشاركه مع شريكي", 233.1]] }],
    ["s04", 270.4, { kind: "points", head: "أي شي يسويه", items: [["ملف", 272.18, "file"], ["dashboard", 273.28, "chart"], ["design", 276.14, "image"], ["عرض تقديمي", 277.22, "slides"]] }],
    ["s05", 295.5, { kind: "versus", head: "تشتغل على أكثر من شي", a: ["chat", 298.98, "chat"], b: ["ملف", 300.2, "file"], vs: "و" }],
    ["s06", 301.4, { kind: "note", text: ["كل الملفات", "في *مكان واحد*"], drawing: "folder", sub: "وتشاركها مع الناس مباشرة", subAt: 306.5 }],
    ["s07", 327.5, { kind: "list", head: "جرّبوها", items: [["سوّوا بحث معيّن", 328.96], ["حوّلوه لمخرج", 332.8], ["شاركوه مع الناس", 335.7]] }],
  ],

  // The screen: Claude's home (dictation), the chat with its two answers, the slides pane, the library and its tabs.
  marks: [
    [57.0, 63.3, [0.325, 0.46, 0.865, 0.63], "السؤال بالصوت"],
    [162.0, 170.2, [0.27, 0.76, 0.91, 0.88], "سؤال ثاني"],
    [281.4, 285.4, [0.005, 0.24, 0.185, 0.285], "Your library"],
    [286.1, 289.3, [0.27, 0.165, 0.33, 0.205], "Artifacts"],
    [290.8, 292.5, [0.335, 0.165, 0.38, 0.205], "Chats"],
    [293.0, 295.4, [0.385, 0.165, 0.455, 0.205], "Scheduled"],
    [316.1, 320.5, [0.478, 0.1, 0.995, 0.93], "عرض تقديمي"],
    [322.1, 326.3, [0.935, 0.095, 0.99, 0.14], "Share"],
  ],
  zooms: [],
  hide: [
    [50.0, 66.0, [0.33, 0.77, 0.87, 0.935]], // the home page's "Recent artifacts" (titles of his other work)
    [267.0, 290.75, [0.205, 0.51, 0.98, 0.94]], // the library's artifact cards (titles of his other work)
    [290.6, 292.7, [0.205, 0.25, 0.98, 0.95]], // the Chats tab: titles of his other chats
    [301.6, 312.9, [0.205, 0.51, 0.98, 0.94]], // the artifact cards again
    [308.8, 312.9, [0.005, 0.655, 0.187, 0.865]], // the sidebar's Recents list, opened
    [312.7, 327.0, [0.03, 0.21, 0.2, 0.25]], // his answer to the design-system question (a company's design system)
  ],

  swap: [
    ["كلود", "Claude"], ["الـ library", "الـlibrary"], ["الـ artifact", "الـartifact"], ["الـ chats", "الـchats"], ["كـ PDF", "كـPDF"], ["دي الناس", "الناس"],
  ],
  fix: [[80.10, "ببدأ"], [80.40, "بفكرة"]],
  add: [],
  key: [34.42, 255.54, 288.12],
  breaks: [27.64, 34.42, 37.24, 38.74, 44.40, 50.96, 56.86, 58.44, 61.94, 66.62, 79.32, 79.94, 83.38, 86.52, 135.42, 143.68, 150.06,
    160.46, 162.0, 171.76, 177.02, 202.28, 212.92, 215.9, 217.46, 223.62, 228.70, 233.10, 246.44, 252.52, 254.14, 267.34, 270.60,
    278.28, 281.36, 286.12, 295.68, 296.82, 301.54, 304.26, 316.14, 322.18, 327.74, 332.80, 336.16, 339.12, 340.28],
  sfx: [],
};
