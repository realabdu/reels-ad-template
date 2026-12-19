// Lesson 13 of the Claude course: scheduled tasks (a task Claude runs again every day), in a project and in any chat, with a price watch on noon.
// Every time below is a SOURCE second of assets/talk.mp4 (the camera's clock). After an edit: node lesson.mjs build l13
export default {
  title: "مهام تشتغل لحالها",
  number: 13,
  source: "/home/abdu/course-recordings/PXL_20261216_150816629.mp4",
  screen: "/home/abdu/course-recordings/2026-12-16_18-08-25_screen.mkv",
  lang: "ar",
  endHold: 1.5,

  // What stays: the last complete take of every line. The build trims the pauses inside each take.
  takes: [
    [21.5, 65.6, "opening, what a scheduled task is, the + menu in the project"],
    [71.9, 117.9, "the dictated prompt (sales report at 12), Claude starts a side thread; not only in projects, New chat"],
    [131.1, 133.7, "«أقدر إني أطلب منه يجدول المهام» (the fifth, complete take)"],
    [270.5, 290.7, "the price example, second take (the Amazon take before it failed and was redone on noon)"],
    [292.4, 314.2, "back to Claude, the link and the dictated request"],
    [317.0, 320.6, "Claude makes the task"],
    [357.4, 371.0, "the scheduled-task card"],
    [385.2, 438.8, "done; the task page, the library, try it; goodbye"],
  ],

  drop: [
    [26.62, 28.1], // «واللي فعلًا راح» said again
    [29.78, 32.12], // «واللي هي» said again
    [34.2, 38.45], // «جدولة المهام» twice, then the line again
    [45.8, 48.36], // «خل نج.. خل نأخذ عليها مثال»: said again
    [53.97, 54.84], // «خا.. في» before «قائمة» (the speaker heard the «خا» left in)
    [89.6, 90.66], // «كل يوم اثن..» before «كل يوم الساعة»
    [101.1, 101.75], [104.45, 106.15], [111.5, 111.82], [116.4, 116.86], // «آآآ»
    [273.25, 273.56], [277.2, 277.36], // «آآآ»
    [280.7, 282.4], // «هذه مـ-هذه مهمة» before «هذه مهمة ممتازة»
    [283.75, 285.0], // «إن نعطيها Claude ويش» before the same again
    [298.4, 298.66], [299.95, 300.42], [307.9, 308.85], // «آآآ», «إذا منتـ», «أمم»
    [362.75, 362.96], [367.0, 367.24], [386.6, 386.98], [393.1, 393.5], // «آآآ»
    [406.98, 407.38], // «المكتبة» twice
    [409.05, 409.4], // «أي أي»
    [416.0, 416.38], [420.6, 420.74], [424.7, 425.0], // «آآآ»
    [428.95, 429.76], // «مش مش» before «مو لازم»
    [434.9, 435.18], // «آآآ»
  ],

  parts: [["المقدمة", 21.5], ["في المشروع", 48.36], ["أي محادثة", 108.2], ["متابعة سعر", 270.5], ["المكتبة", 404.8]],

  modes: [
    ["full", 21.5], ["board", 32.0], ["screen", 48.2], ["board", 86.0], ["screen", 97.8], ["board", 108.2], ["screen", 114.85],
    ["board", 282.3], ["screen", 288.75], ["full", 385.2], ["screen", 391.5], ["board", 423.8], ["full", 435.95],
  ],

  scenes: [
    ["s01", 32.0, { kind: "term", term: "جدولة المهام", drawing: "clock", def: "تعطي Claude أمر", defAt: 40.44, more: "يشتغل في وقت معين.. ويتكرر", moreAt: 43.3 }],
    ["s02", 86.0, { kind: "flow", head: "Claude فهم وش تبي", items: [["كل يوم", 90.68, "calendar"], ["12 الظهر", 91.62, "clock"], ["ينفّذ المهمة", 92.54, "check"]] }],
    ["s03", 108.2, { kind: "versus", head: "مو بس في المشاريع", a: ["داخل مشروع", 111.84, "folder"], b: ["أي محادثة", 112.78, "chat"], vs: "و" }],
    ["s04", 282.3, { kind: "note", text: ["مهمة ممتازة", "*لـClaude*"], drawing: "search", sub: "كل يوم صباح يشيك على السعر", subAt: 286.08 }],
    ["s05", 423.8, { kind: "list", head: "جرّبوها في شغلكم", items: [["مهمة أو مهمتين تتكرر", 425.5], ["مو لازم شي خارجي", 429.78], ["مثلًا: بناء dashboard", 432.8]] }],
  ],

  // The screen: the Claude app (project «المالية», the + menu by Threads), the noon product page, Claude's home, the task page, the library.
  marks: [
    [51.3, 52.9, [0.8, 0.025, 0.84, 0.07], "+"],
    [53.1, 57.3, [0.805, 0.075, 0.92, 0.115], "Scheduled tasks"],
    [58.6, 63.6, [0.7, 0.4, 0.98, 0.58], "فاضية"],
    [72.0, 83.4, [0.18, 0.74, 0.66, 0.89], "الأمر"],
    [100.2, 107.6, [0.672, 0.08, 0.995, 0.6], "thread جانبي"],
    [116.5, 117.8, [0.003, 0.075, 0.17, 0.12], "New chat"],
    [274.2, 280.4, [0.38, 0.31, 0.52, 0.38], "السعر"],
    [289.0, 290.6, [0.03, 0.02, 0.45, 0.05], "الرابط"],
    [357.6, 364.0, [0.33, 0.48, 0.68, 0.57], "مهمة تتكرر"],
    [396.0, 397.6, [0.33, 0.145, 0.69, 0.235], "العلامة"],
    [399.7, 404.0, [0.24, 0.24, 0.64, 0.46], "History"],
    [405.3, 408.3, [0.005, 0.2, 0.165, 0.24], "Your library"],
    [415.0, 417.7, [0.4, 0.14, 0.47, 0.17], "Scheduled"],
    [418.9, 421.0, [0.245, 0.235, 0.925, 0.32], "مفعّلة"],
  ],
  zooms: [
    [294.6, 314.2, [0.28, 0.28, 0.9, 0.7]],
  ],
  hide: [],

  swap: [
    ["كلود", "Claude"], ["الـ taskat", "الـtasks"], ["taskat", "الـtasks"], ["on", "one"], ["بديك", "بيدك"], ["المطلب", "المضرب"], ["اثنعش", "12"],
  ],
  fix: [],
  add: [],
  key: [29.46, 55.6, 394.32],
  breaks: [38.5, 42.56, 48.42, 51.36, 53.1, 57.38, 58.64, 61.78, 63.84, 72.12, 76.9, 86.22, 94.24, 97.96, 106.3, 108.44, 114.94, 131.52,
    270.78, 273.58, 277.38, 282.46, 288.9, 292.72, 294.76, 296.18, 298.68, 308.88, 317.34, 319.46, 357.66, 361.46, 367.26, 369.44,
    385.42, 388.92, 390.04, 391.7, 396.02, 398.22, 399.74, 404.96, 413.78, 418.96, 422.12, 423.96, 429.78, 431.62, 436.1],
  sfx: [],
};
