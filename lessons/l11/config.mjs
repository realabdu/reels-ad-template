// Lesson 11 of the Claude course: plugins (الإضافات): Connectors and Skills; the Plugins page as a supermarket; connecting Google Sheets,
// Gmail, Google Docs; categories (marketing: Klaviyo, TikTok); a tool that is not in the directory (Zid): ask Claude, MCP, Add custom connector.
// Every time below is a SOURCE second of assets/talk.mp4 (the camera's clock). After an edit: node lesson.mjs build l11
//
// PRIVACY: his Google email shows on the Google sign-in pages (131.6-142.7 for Sheets, 181.9-184.5 for Docs) and masked on Claude's
// "One last check" page: blurred with `hide`. A camera-app window (130.2-131.6) is blurred whole. The TikTok login page (253.5 on) is cut
// before its email field fills; a hide is kept on the field anyway. The second TikTok visit, the Google page and the other apps'
// windows (286-347, 458-486) are outside the takes.
export default {
  title: "اربط Claude بأدواتك",
  number: 11,
  source: "/home/abdu/course-recordings/PXL_20261216_143859841.mp4",
  screen: "/home/abdu/course-recordings/2026-12-16_17-39-05_screen.mkv",
  lang: "ar",
  endHold: 1.5,

  // What stays: the last complete take of every line. The build trims the pauses inside each take.
  takes: [
    [23.9, 286.6, "opening, Connectors and Skills, the Plugins page, Google Sheets, Gmail, Docs, Shopify, local services, categories, TikTok, not every service is there"],
    [347.8, 458.6, "Zid (third start; the Salla take before it is abandoned), ask Claude, MCP, the reply, Add custom connector"],
    [486.0, 527.7, "same steps as the marketplace; do not worry; homework and goodbye"],
  ],

  // the Ninja search results on screen after «أذكر إن Ninja عندهم»: the gap is kept, then all but 2.6 s of it dropped
  keep: [[213.2, 226.0]],

  drop: [
    [45.7, 53.1], // «النوع الأول اللي هي Connectors.. أو», said again
    [62.0, 71.4], // «والمهارات باختصار هي عبارة عن مجموعة ملفات», said again
    [86.7, 92.4], // «طيب السؤال كيف أركب هذه المهارات.. طيب»: abandoned (skills come later)
    [98.9, 101.2], // «تفتح الصفحة هذه إنكـ», restarted
    [104.15, 104.38], // «آآ»
    [105.45, 109.82], // «بعد ذلك إذا نزل تقدر تشوف جميع الـ», restarted
    [127.3, 127.58], // «آآ»
    [136.4, 138.7], // «وتوافق على ربط», said again with «هذا»
    [165.1, 165.22], // «آآ»
    [173.9, 174.42], // «خ»
    [183.6, 184.8], // «بعدين»
    [192.4, 195.42], // «لو مثلا أنت تتكلم على آآ», restarted
    [199.1, 199.4], // «آآ»
    [213.5, 216.0], // the search being typed
    [218.6, 225.9], // waiting (screen 3:30)
    [226.7, 226.92], // «آآ»
    [230.62, 230.78], // «آآ»
    [231.88, 232.2], // «آآ»
    [236.7, 237.58], // «آآ ممكن», said twice
    [246.14, 246.28], // «آآ»
    [248.96, 249.18], // «آآ»
    [251.38, 251.6], // «آآ»
    [255.2, 267.35], // waiting (screen 4:10)
    [351.44, 351.9], // «آآ»
    [364.4, 367.2], // «مثلا.. آآ» while he starts dictating
    [389.95, 399.7], // «إن المهم إنك تعرف عن كلمة MCP ... الواجهة اللي تقدمها», said again
    [435.1, 435.28], // «آآ»
    [436.24, 436.44], // «آآ»
    [439.8, 440.75], // «تمام»
    [488.25, 495.42], // «زي ما أنت ضغطت على Connector هنا أو آآآ ربط من صفحة آآ المـ Marketplace», said again
  ],

  parts: [["المقدمة", 24.0], ["سوق الإضافات", 92.4], ["أول ربط", 125.5], ["خارج السوق", 275.3], ["الربط بـMCP", 380.4]],

  modes: [
    ["full", 0], ["board", 30.1], ["screen", 97.7], ["board", 114.85], ["screen", 125.45],
    ["board", 188.9], ["screen", 211.5], ["board", 267.2], ["screen", 353.8], ["board", 384.7],
    ["screen", 420.9], ["board", 509.0], ["full", 519.45],
  ],

  scenes: [
    ["s01", 30.1, { kind: "term", term: "الإضافات", drawing: "puzzle", def: "قدرات تضيفها لـClaude", defAt: 33.32, more: "مهام جديدة أو متخصصة، أو ربط مع أنظمة خارجية", moreAt: 37.96 }],
    ["s02", 43.1, { kind: "versus", head: "لها نوعين", a: ["Connectors", 54.82, "puzzle"], b: ["المهارات", 61.14, "book"], vs: "و" }],
    ["s03", 71.4, { kind: "term", term: "المهارات Skills", drawing: "files", def: "ملفات تثبت في Claude", defAt: 72.78, more: "معرفة *متخصصة* في مجال معين", moreAt: 82.88 }],
    ["s04", 92.4, { kind: "title", text: "الربط: Connectors", n: 1 }],
    ["s05", 114.85, { kind: "note", text: ["افتح صفحة Plugins", "كأنك في *supermarket*"], drawing: "search" }],
    ["s06", 120.1, { kind: "note", text: ["اختر الأدوات اللي", "تستعملها كل *يوم*"], drawing: "check", sub: "توفر لك جهد كبير", subAt: 123.78 }],
    ["s07", 188.9, { kind: "note", text: ["اربط *كل* أداة", "تستعملها"], drawing: "puzzle" }],
    ["s08", 195.3, { kind: "flow", head: "مثال: متجر Shopify", items: [["متجرك", 196.08, "home"], ["Claude", 200.0, "claude.svg"], ["تحكم كامل", 201.64, "check"]] }],
    ["s09", 203.7, { kind: "note", text: ["خدمات *سعودية*", "عندها الربط"], drawing: "star", sub: "ابحث عنها", subAt: 210.36 }],
    ["s10", 267.2, { kind: "note", text: ["النوع الأول:", "*سوق* إضافات Claude"], drawing: "puzzle" }],
    ["s11", 275.1, { kind: "note", text: ["مش كل الخدمات", "*موجودة* في Claude"], drawing: "search", sub: "Connector خارجي؟", subAt: 277.46 }],
    ["s12", 347.8, { kind: "note", text: ["متجرك على *زد*؟"], drawing: "home", sub: "مو موجودة في الخيارات", subAt: 356.68 }],
    ["s13", 384.7, { kind: "term", term: "MCP", drawing: "code", def: "الواجهة اللي تقدمها الخدمات للربط مع Claude", defAt: 400.02, more: "مصطلح تقني", moreAt: 389.08 }],
    ["s14", 406.5, { kind: "flow", head: "الأداة مو في السوق؟", items: [["توفر MCP", 413.02, "gear"], ["خذ الرابط", 416.32, "key"], ["حطه في Claude", 417.68, "claude.svg"]] }],
    ["s15", 509.0, { kind: "note", text: ["ما لقيت الأداة؟", "*لا تخاف*"], drawing: "shield", sub: "اربطها بنفسك", subAt: 512.95 }],
  ],

  marks: [
    [101.2, 104.6, [0.005, 0.325, 0.166, 0.365], "Plugins"],
    [151.5, 161.2, [0.255, 0.295, 0.69, 0.445], "قدرات الربط"],
    [233.0, 236.4, [0.595, 0.582, 0.745, 0.622], "Marketing"],
    [240.0, 244.0, [0.588, 0.37, 0.918, 0.475], "Klaviyo"],
    [246.0, 250.4, [0.25, 0.585, 0.58, 0.69], "TikTok"], // the list scrolls up at 245.9
    [443.2, 445.2, [0.862, 0.152, 0.912, 0.193], "Add"],
    [445.25, 448.6, [0.765, 0.238, 0.905, 0.27], "Add custom connector"],
    [449.2, 454.4, [0.27, 0.375, 0.73, 0.425], "رابط الـMCP"],
    [500.6, 503.4, [0.27, 0.375, 0.73, 0.425], "رابط الـMCP"],
  ],
  zooms: [[421.0, 438.95, [0.17, 0.06, 0.87, 0.76]]],

  // Blurred: the camera-app window; his email on the Google sign-in pages (three layouts) and on Claude's "One last check" page.
  hide: [
    [129.9, 131.7, [0, 0, 1, 1]],
    [131.5, 135.6, [0.49, 0.39, 0.71, 0.485]], // Choose an account (Sheets)
    [134.3, 138.6, [0.30, 0.51, 0.43, 0.61]], // You're signing back in
    [137.8, 142.8, [0.30, 0.49, 0.43, 0.585]], // wants additional access
    [142.3, 144.8, [0.43, 0.44, 0.57, 0.535]], // One last check
    [180.9, 181.8, [0.43, 0.44, 0.57, 0.535]], // One last check (Docs)
    [181.8, 184.6, [0.49, 0.39, 0.71, 0.485]], // Choose an account (Docs)
    [183.6, 185.8, [0.30, 0.51, 0.43, 0.61]],
    [185.0, 188.6, [0.30, 0.49, 0.43, 0.585]],
    [253.0, 257.0, [0.27, 0.40, 0.44, 0.495]], // TikTok login email field
    [347.8, 354.75, [0.365, 0.70, 0.805, 0.875]], // the same, before he opens Plugins (seen as the board gives way to the screen)
    [359.3, 381.0, [0.365, 0.70, 0.805, 0.875]], // the home page's "Recent artifacts" (titles of his other work)
    [440.0, 441.7, [0.255, 0.43, 0.91, 0.93]], // Your library, opened by mistake: his artifacts
    // the custom connector row "Rihla · mcp-dev.sadaa.com" in "Your plugins" (found by template match every 0.25 s; it moves as he scrolls)
    [97.50, 104.15, [0.255, 0.494, 0.52, 0.556]],
    [103.9, 106.7, [0.255, 0.24, 0.52, 0.57]], // he scrolls: the row passes through the whole band
    [125.6, 127.1, [0.255, 0.32, 0.52, 0.57]],
    [164.2, 165.1, [0.255, 0.32, 0.52, 0.42]],
    [178.2, 179.1, [0.255, 0.37, 0.52, 0.57]],
    [489.1, 489.7, [0.255, 0.46, 0.52, 0.57]],
    [125.85, 126.75, [0.255, 0.499, 0.52, 0.562]],
    [126.60, 127.00, [0.255, 0.334, 0.52, 0.397]],
    [126.85, 130.25, [0.255, 0.326, 0.52, 0.389]],
    [144.35, 148.50, [0.255, 0.326, 0.52, 0.389]],
    [162.10, 164.50, [0.255, 0.326, 0.52, 0.389]],
    [164.35, 164.75, [0.255, 0.338, 0.52, 0.401]],
    [164.60, 165.00, [0.255, 0.349, 0.52, 0.412]],
    [166.35, 170.50, [0.255, 0.499, 0.52, 0.562]],
    [176.60, 178.50, [0.255, 0.499, 0.52, 0.562]],
    [178.35, 178.75, [0.255, 0.404, 0.52, 0.467]],
    [178.60, 179.00, [0.255, 0.391, 0.52, 0.454]],
    [178.85, 181.25, [0.255, 0.377, 0.52, 0.440]],
    [188.35, 189.00, [0.255, 0.377, 0.52, 0.440]],
    [354.6, 357.50, [0.255, 0.499, 0.52, 0.562]],
    [359.60, 360.00, [0.255, 0.499, 0.52, 0.562]],
    [441.45, 448.10, [0.255, 0.499, 0.52, 0.562]],
    [485.20, 489.35, [0.255, 0.499, 0.52, 0.562]],
    [489.20, 489.60, [0.255, 0.471, 0.52, 0.534]],
  ],


  swap: [
    ["كلود", "Claude"], ["MCB", "MCP"], ["ZED", "زد"], ["القرافات", "الإضافات"], ["ال-Connectors", "الـConnectors"], ["ال-Connector", "الـConnector"],
    ["ال-skills", "الـSkills"], ["وـ-وتوافق", "وتوافق"], ["نن-نربط", "نربط"], ["إنكـ", ""], ["آآ", ""], ["آآآ", ""], ["خ", ""],
    ["Google Sheet", "Google Sheets"], ["Google Documents", "Google Docs"], ["market", "Market"], ["شو", "وش"],
  ],
  fix: [[211.74, "أذكر"], [212.22, "إن"], [212.40, "Ninja"]],
  add: [],
  breaks: [],
  key: [28.16, 54.82, 61.14, 384.98],
  sfx: [],
};
