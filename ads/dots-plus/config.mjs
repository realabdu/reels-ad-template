// "Dots صار في Plus" organic reel. Every time below is a SOURCE second of assets/talk.mp4.
// Edit this file, then: node ad.mjs build dots-plus      (how to finish the ad: .claude/skills/make-ad/SKILL.md)
const H = 1; // caption highlight flag: ["word", 12.3, H]
export default {
  source: "/home/abdu/Downloads/Abdullah Mosaibah/dots added to plus.mp4",
  lang: "ar",
  size: [2560, 1440], // talk.mp4 pixels (the graded, cleaned footage)
  face: [1291, 719], // the nose, median over the cut seconds (work/face.json)
  // cardZoom: 1, // lower it when the head does not fit the speaker card: more footage in a narrower card
  layout: "full", // "full" fills the frame; "safe" keeps everything above Meta's bottom 35%
  rate: 1.08, // speech speed-up, pitch kept (1 = as recorded)
  endHold: 1.0, // seconds the last frame stays up after the speech, so the closing card can be read
  footage: { backdrop: "living-depth" }, // how talk.mp4 is made: graded in DaVinci Resolve (project "Reels Ads", timeline dots-plus, CDL slope 1.17, offset -0.166 -0.154 -0.1515, saturation 1.24) to ~/Videos/reels-ads/dots-plus-graded.mov, then: node ad.mjs footage dots-plus

  // What plays: [in, out, major]. Delete the rows that are flubs, repeated takes or off-script.
  // A major cut (new sentence) gets the punch-in; a trim inside a sentence does not.
  // What plays: [in, out, major]. One take of every line (the last complete one). Dropped: a lone "هذا" (13.2-13.8: he starts the line again at 15.2), three earlier takes of "هذا الخبر خلى..."
  // (23.6-33.5), the false start "ولكن هذا" (52.3-53.8: he says the whole sentence again right after), "وصار بإمكانك استخدام هذي الخاصية..."
  // (65.6-71.2: it repeats "24 ساعة" and the next line says it better), the false start "ترى المستقبل رايح لهذا النوع من الوكلاء"
  // (88.3-92.7) and the first take of the closing line (104.5-106.1).
  // The cut the scene files were written against (frozen when the dead air was taken out: engine/tighten.py). The engine retimes the scenes from it.
  authored: { rate: 1.08, cuts: [[15.2, 19.62, 1], [35.06, 41.483, 1], [42.514, 46.873, 1], [47.099, 48.257], [54.738, 59.704, 1], [61.023, 64.39, 1], [72.994, 75.627, 1], [75.852, 81.99], [82.234, 85.993], [93.434, 97.898, 1], [98.143, 101.236], [101.516, 102.266], [107.841, 110.62, 1]] },
  cuts: [
    [15.26, 19.58, 1], // هذا أحلى خبر لمستخدمين ChatGPT اللي اشتراكهم Plus
    [35.09, 40.382, 1], // هذا الخبر خلى اشتراك Plus اللي بـ90 ريال في ChatGPT تتضاعف قيمتها يمكن 3 مرات، وأشرح لكم ليش
    [40.552, 41.423], // (a pause taken out before this)
    [42.544, 46.863, 1], // كلنا سمعنا عن خاصية Dots واللي هو المساعد الشخصي اللي يشتغل 24 ساعة
    [47.109, 48.207], // بداخل ChatGPT
    [54.758, 59.664, 1], // ولكن هذي الخاصية كانت متاحة فقط للاشتراكات أم 400 ريال وفوق
    [61.313, 64.17, 1], // ولكن الحمد لله الجماعة نزلوها في باقة الـ90 ريال
    [73.024, 75.627, 1], // أنا شخصياً أعامل Dots كمساعد شخصي
    [75.862, 80.524], // يرد على الناس، يرد على إيميلاتي، يجدول مواعيدي ويشتغل 24 ساعة. إذا في منتج في بالي
    [80.794, 81.97], // (a pause taken out before this)
    [82.244, 85.943], // مو موجود في أمازون هو يدور لي في نون وباقي المتاجر الإلكترونية، يا
    [93.464, 97.888, 1], // جماعة بكل أمانة أنا أشوف مستقبل الذكاء الاصطناعي ليس محادثات
    [98.153, 101.216], // ولكن مساعدين شخصيين يشتغلون 24 ساعة
    [101.526, 102.196], // بدال عنك
    [108.141, 110.53, 1], // جربوا خاصية Dots يا جماعة وعطوني رأيكم فيها
  ],

  // Footage layout by source second: ["split", t, faceX] = graphics on the top half, the speaker on the bottom half with no frame,
  // ["anim", t] = full-screen graphics, no speaker: the real announcement post (35.06), the real Dots clips (75.852)
  modes: [["split", 15.2, 1280], ["anim", 35.06], ["split", 38.23, 1292], ["anim", 75.852], ["split", 80.37, 1285]],
  cutout: true, // his head stands above the split panel: node ad.mjs footage dots-plus cutout (the lead runs it)

  // Graphic scenes (compositions/<id>.html), by the source second each starts on. One idea per scene.
  scenes: [
    ["s01", 15.2], ["s02", 35.06], ["s03", 38.23], ["s04", 42.514], ["s05", 45.32], ["s06", 54.738], ["s07", 61.023],
    ["s08", 72.994], ["s09", 75.852], ["s10", 80.37], ["s11", 93.434], ["s12", 98.143], ["s13", 107.841],
  ],

  // The film's parts (only the timeline view reads them). hook: the best news for Plus subscribers · proof: the announcement, value x3 ·
  // what: Dots, the assistant that works 24 hours · news: it was 400 riyals and up, now in the 90 plan · use: what he uses it for ·
  // future: assistants, not chats · ask: try it and tell me
  parts: [["hook", 15.2], ["proof", 35.06], ["what", 42.514], ["news", 54.738], ["use", 72.994], ["future", 93.434], ["ask", 107.841]],

  // Captions: lines of [word, source second, H?].
  caps: [
    { m: "card", l: [[["هذا", 15.28], ["أحلى", 15.56, H], ["خبر", 15.92, H]]] },
    { m: "card", l: [[["لمستخدمين", 16.2], ["ChatGPT", 16.94, H]]] },
    { m: "card", l: [[["اللي", 17.84], ["اشتراكهم", 18.08], ["Plus", 18.74, H]]] },
    { m: "card", l: [[["هذا", 35.12], ["الخبر", 35.4, H], ["خلى", 35.72], ["اشتراك", 35.92], ["Plus", 36.27, H]]] },
    { m: "card", l: [[["اللي", 36.61], ["بـ90", 36.73, H], ["ريال", 37.07, H]]] },
    { m: "card", l: [[["في", 37.33], ["ChatGPT", 37.47]]] },
    { m: "card", l: [[["تتضاعف", 38.26], ["قيمتها", 38.91], ["يمكن", 39.31], ["3", 39.59, H], ["مرات", 39.89, H]]] },
    { m: "card", l: [[["وأشرح", 40.39], ["لكم", 40.81], ["ليش", 41.01]]] },
    { m: "card", l: [[["كلنا", 42.574], ["سمعنا", 42.76], ["عن", 43.12], ["خاصية", 43.2], ["Dots", 43.52, H]]] },
    { m: "card", l: [[["واللي", 43.96], ["هو", 44.22], ["المساعد", 44.28, H], ["الشخصي", 44.8, H]]] },
    { m: "card", l: [[["اللي", 45.32], ["يشتغل", 45.5], ["24", 45.74, H], ["ساعة", 46.02, H]]] },
    { m: "card", l: [[["بداخل", 47.139], ["ChatGPT", 47.48, H]]] },
    { m: "card", l: [[["ولكن", 54.798], ["هذي", 55.44], ["الخاصية", 55.7], ["كانت", 56.28], ["متاحة", 56.58], ["فقط", 57.1]]] },
    { m: "card", l: [[["للاشتراكات", 57.3], ["أم", 57.95], ["400", 58.18, H], ["ريال", 58.55, H], ["وفوق", 59.05]]] },
    { m: "card", l: [[["ولكن", 61.083], ["الحمد", 61.55], ["لله", 61.83], ["الجماعة", 62.09], ["نزلوها", 62.49, H]]] },
    { m: "card", l: [[["في", 62.97], ["باقة", 63.21], ["الـ90", 63.47, H], ["ريال", 63.68, H]]] },
    { m: "card", l: [[["أنا", 73.054], ["شخصياً", 73.15], ["أعامل", 73.57], ["Dots", 74.2, H]]] },
    { m: "card", l: [[["كمساعد", 74.5, H], ["شخصي", 75.08, H]]] },
    { m: "card", l: [[["يرد", 75.912], ["على", 76.1], ["الناس", 76.24, H], ["يرد", 76.64], ["على", 76.95], ["إيميلاتي", 77.1, H]]] },
    { m: "card", l: [[["يجدول", 77.78], ["مواعيدي", 78.28, H]]] },
    { m: "card", l: [[["ويشتغل", 78.95], ["24", 79.5, H], ["ساعة", 79.72, H]]] },
    { m: "card", l: [[["إذا", 80.4], ["في", 80.91], ["منتج", 81.03, H], ["في", 81.35], ["بالي", 81.49]]] },
    { m: "card", l: [[["مو", 82.294], ["موجود", 82.4], ["في", 82.6], ["أمازون", 82.7, H]]] },
    { m: "card", l: [[["هو", 83.05], ["يدور", 83.35, H], ["لي", 83.67], ["في", 83.88], ["نون", 84.1, H]]] },
    { m: "card", l: [[["وباقي", 84.48], ["المتاجر", 84.8], ["الإلكترونية", 85.27]]] },
    { m: "card", l: [[["يا", 85.82], ["جماعة", 93.494], ["بكل", 93.78], ["أمانة", 94.02], ["أنا", 94.45], ["أشوف", 94.68]]] },
    { m: "card", l: [[["مستقبل", 95.1, H], ["الذكاء", 95.68, H], ["الاصطناعي", 96.03, H]]] },
    { m: "card", l: [[["ليس", 96.58, H], ["محادثات", 97.02, H]]] },
    { m: "card", l: [[["ولكن", 98.203], ["مساعدين", 98.52, H], ["شخصيين", 99.25, H]]] },
    { m: "card", l: [[["يشتغلون", 99.8], ["24", 100.22, H], ["ساعة", 100.45, H], ["بدال", 101.576], ["عنك", 101.8]]] },
    { m: "card", l: [[["جربوا", 107.901], ["خاصية", 108.39], ["Dots", 108.68], ["يا", 109.03], ["جماعة", 109.1]]] },
    { m: "card", l: [[["وعطوني", 109.5], ["رأيكم", 109.91], ["فيها", 110.15]]] },
  ],

  // Sound effects: [file, scene, second inside the scene, volume], only where a sticker visibly lands.
  // Files: pop, click-soft, impact, ping. The whoosh on every layout move is added by the engine.
  sfx: [
    ["pop", "s01", 0.93, 0.28], ["impact", "s01", 3.28, 0.28], // the users; the Plus stamp on the card
    ["click-soft", "s02", 1.11, 0.42], ["pop", "s02", 1.54, 0.28], // the ring on "Plus" in the post; the price card
    ["impact", "s03", 1.26, 0.28], ["pop", "s03", 2.0, 0.24], // x3; the question mark
    ["click-soft", "s04", 0.93, 0.42], ["pop", "s04", 1.64, 0.28], // the ring on "dots"; the staff badge
    ["impact", "s05", 0.39, 0.26], ["pop", "s05", 1.77, 0.26], // 24; the ChatGPT mark
    ["pop", "s06", 2.19, 0.28], ["click-soft", "s06", 3.19, 0.42], // the padlock; the ring on SAR 430
    ["pop", "s07", 1.35, 0.3], ["ping", "s07", 2.26, 0.45], // the Dots line lands on the Plus card; SAR 90
    ["pop", "s08", 1.11, 0.28], ["pop", "s08", 1.39, 0.26], // the Dot at its desk; the nameplate
    ["click-soft", "s09", 0.34, 0.4], ["click-soft", "s09", 1.14, 0.4], ["click-soft", "s09", 2.23, 0.4], ["pop", "s09", 3.36, 0.28], // the row under the clips
    ["pop", "s10", 0.61, 0.26], ["click-soft", "s10", 1.93, 0.45], ["ping", "s10", 3.23, 0.45], // the product; the X on Amazon; found on noon
    ["pop", "s11", 1.15, 0.28], ["click-soft", "s11", 2.91, 0.45], // the telescope; the X on the chat
    ["click-soft", "s12", 1.53, 0.4], ["impact", "s12", 1.92, 0.28], ["pop", "s12", 2.93, 0.28], // the ticks; 24; the armchair
    ["click-soft", "s13", 1.17, 0.5], ["pop", "s13", 1.54, 0.26], ["click-soft", "s13", 2.73, 0.4], // the press; the comment; the press in the hold
  ],
};
