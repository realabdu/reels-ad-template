// "أي اشتراك ChatGPT تدفع فيه؟" organic reel. Every time below is a SOURCE second of assets/talk.mp4.
// Build: node ad.mjs build gpt-subs      (how to finish the ad: .claude/skills/make-ad/SKILL.md)
const H = 1; // caption highlight flag: ["word", 12.3, H]
export default {
  source: "/home/abdu/Downloads/Abdullah Mosaibah/GPT subs.mp4",
  lang: "ar",
  size: [2560, 1440], // talk.mp4 pixels (the graded, cleaned footage)
  face: [1325, 642], // the nose, median over the cut seconds (work/face.json)
  footage: { backdrop: "library-evening" }, // how talk.mp4 is made: graded in DaVinci Resolve (project "Reels Ads", timeline gpt-subs, CDL slope 1.17, offset -0.166 -0.154 -0.1515, saturation 1.24) to ~/Videos/reels-ads/gpt-subs-graded.mov, then: node ad.mjs footage gpt-subs
  layout: "full", // "full" fills the frame; "safe" keeps everything above Meta's bottom 35%
  rate: 1.08, // speech speed-up, pitch kept (1 = as recorded)
  endHold: 1.6, // seconds the last frame stays up after the speech, so the closing card can be read

  // What plays: [in, out, major]. The take is 248 s with many restarts: each row is the last complete take of its line.
  // The cut points were set on the loudness of the sound (20 ms steps), 0.05 s before the first sound and 0.05-0.08 s after the last.
  // Left out on purpose: "بقولك إياها في آخر المقطع" after the hook (the picture gives the answer early), the end of the Dots line
  // ("اللي يشتغل معاك 24 ساعة وينجز المهام") and of the Projects line ("اللي هي جداً مهمة إذا عندك شغل كثير وثقيل"),
  // the question "طيب إيش الفرق بين Plus و Pro" and the second, longer take of the verdict (197.9-211.4).
  // The cut the scene files were written against (frozen when the dead air was taken out: engine/tighten.py). The engine retimes the scenes from it.
  authored: { rate: 1.08, cuts: [[7.86, 15.03, 1], [62.14, 65.4, 1], [71.69, 73.68, 1], [81.47, 86.05, 1], [95.55, 100.08, 1], [103.2, 106.0, 1], [119.68, 122.92, 1], [158.22, 162.96, 1], [164.09, 169.0], [177.71, 183.72, 1], [188.25, 196.07, 1], [222.88, 227.74, 1], [242.6, 243.94, 1], [244.44, 246.58]] },
  cuts: [
    [7.9, 12.372, 1], // إذا أنت خايف تضيّع فلوسك في اشتراكات ChatGPT، اليوم بشرح لك الفرق بينهم وإيش الباقة اللي أنا أنصح فيها للمبتدئين
    [12.572, 15.01], // (a pause taken out before this)
    [62.17, 65.34, 1], // إذا رحت صفحة الاشتراكات بتحصل 3 اشتراكات مدفوعة   (the third take, the only one said in one go)
    [71.71, 72.602, 1], // اللي هي Go, Plus و Pro
    [72.722, 73.61], // (a pause taken out before this)
    [81.49, 86.04, 1], // مبدئياً كذا Go ما تصلح أبداً، فخيارك أنت يا Pro يا Plus
    [95.57, 100.07, 1], // ليش؟ لأنه Pro و Plus يعطيك أحدث النماذج من ChatGPT
    [103.24, 106.0, 1], // وأيضاً يقدمون لك المساعد الشخصي اللي هو Dots   (ends in the 20 ms dip between the "s" of Dots, 105.88-105.98, and "اللي")
    [119.72, 122.92, 1], // وأيضاً خواص أنا أعتبرها أساسية زي مثلاً الـ Projects   (ends in the 20 ms dip between the "s" of Projects, 122.84-122.90, and "اللي")
    [158.31, 162.93, 1], // باختصار كذا Pro إذا أنت شخص تشتغل 24 ساعة بالـ AI
    [164.11, 164.552], // لأن حدود الاستخدام فيها مرة مرتفعة وتوليد الصور فيها لا نهائي
    [164.682, 166.672], // (a pause taken out before this)
    [166.892, 168.98], // (a pause taken out before this)
    [177.74, 177.812, 1], // وكذلك في الـ Pro يعطونك 2000 ريال هدية في استعمال الـ API حقهم، اللي هو خاص للتقنيين
    [177.952, 183.7], // (a pause taken out before this)
    [188.28, 195.042, 1], // وبالأخير يا جماعة أنا أنصح الجميع يبدأ بباقة الـ Plus، 90 ريال، هي تعتبر أفضل باقة من ناحية القيمة والجودة
    [195.362, 196.02], // (a pause taken out before this)
    [222.92, 227.73, 1], // وإذا كنت بتنطلق في ChatGPT جهزت لك دورة ChatGPT تأخذك من الصفر إلى الاحتراف
    [242.6, 243.94, 1], // وبضمان ذهبي
    [244.47, 246.56], // شيّك الرابط في البايو وحياكم الله جميعاً
  ],

  // Footage layout by source second: ["split", t, faceX] = graphics on the top half, the speaker on the bottom half with no frame,
  // ["anim", t] = full-screen graphics, no speaker (the two stretches where the real pricing page gets the whole frame)
  modes: [["split", 7.86, 1245], ["anim", 62.14], ["split", 81.47, 1341], ["anim", 164.09], ["split", 177.71, 1324]],
  cutout: true, // his head stands above the split panel: node ad.mjs footage gpt-subs cutout (the lead runs it)

  // Graphic scenes (compositions/<id>.html), by the source second each starts on. One idea per scene.
  scenes: [
    ["s01", 7.86], ["s02", 10.5], ["s03", 62.14], ["s04", 81.47], ["s05", 83.68], ["s06", 95.55], ["s07", 103.2], ["s08", 119.68],
    ["s09", 158.22], ["s10", 164.09], ["s11", 177.71], ["s12", 188.25], ["s13", 192.71], ["s14", 222.88], ["s15", 225.17], ["s16", 242.6],
  ],

  // The film's parts (only the timeline view reads them). hook: afraid of wasting money, which plan I recommend · plans: the pricing page,
  // three paid plans · compare: Go is out, what Plus and Pro both give · pro: who Pro is for · verdict: Plus, 90 riyals · ask: the course
  parts: [["hook", 7.86], ["plans", 62.14], ["compare", 81.47], ["pro", 158.22], ["verdict", 188.25], ["ask", 222.88]],

  // Captions: lines of [word, source second, H?]. Brand names stay in Latin letters.
  caps: [
    { m: "card", l: [[["إذا", 7.93], ["أنت", 8.08], ["خايف", 8.24], ["تضيّع", 8.54, H], ["فلوسك", 8.78, H]]] },
    { m: "card", l: [[["في", 9.16], ["اشتراكات", 9.28], ["ChatGPT", 9.68, H]]] },
    { m: "card", l: [[["اليوم", 10.5], ["بشرح", 10.98], ["لك", 11.28], ["الفرق", 11.44, H], ["بينهم", 11.8, H]]] },
    { m: "card", l: [[["وإيش", 12.22], ["الباقة", 12.78]]] },
    { m: "card", l: [[["اللي", 13.24], ["أنا", 13.5], ["أنصح", 13.62, H], ["فيها", 13.9, H], ["للمبتدئين", 14.1]]] },
    { m: "card", l: [[["إذا", 62.2], ["رحت", 62.32], ["صفحة", 62.45, H], ["الاشتراكات", 62.73, H]]] },
    { m: "card", l: [[["بتحصل", 63.33], ["3", 63.83, H], ["اشتراكات", 64.13, H], ["مدفوعة", 64.75, H]]] },
    { m: "card", l: [[["اللي", 71.74], ["هي", 71.86], ["Go", 72.0, H], ["Plus", 72.28, H], ["و", 72.88], ["Pro", 73.2, H]]] },
    { m: "card", l: [[["مبدئياً", 81.52], ["كذا", 81.86], ["Go", 82.22, H], ["ما", 82.66, H], ["تصلح", 82.88, H], ["أبداً", 83.34]]] },
    { m: "card", l: [[["فخيارك", 83.68], ["أنت", 84.48], ["يا", 84.66], ["Pro", 84.8, H], ["يا", 85.12], ["Plus", 85.44, H]]] },
    { m: "card", l: [[["ليش؟", 95.6, H], ["لأنه", 96.18], ["Pro", 96.49], ["و", 96.89], ["Plus", 97.07]]] },
    { m: "card", l: [[["يعطيك", 97.47], ["أحدث", 97.97, H], ["النماذج", 98.43, H]]] },
    { m: "card", l: [[["من", 99.03], ["ChatGPT", 99.25, H]]] },
    { m: "card", l: [[["وأيضاً", 103.26], ["يقدمون", 103.55], ["لك", 104.03], ["المساعد", 104.21, H], ["الشخصي", 104.75, H]]] },
    { m: "card", l: [[["اللي", 105.21], ["هو", 105.37], ["Dots", 105.49, H]]] },
    { m: "card", l: [[["وأيضاً", 119.74], ["خواص", 120.0], ["أنا", 120.38], ["أعتبرها", 120.64], ["أساسية", 121.16, H]]] },
    { m: "card", l: [[["زي", 121.78], ["مثلاً", 122.0], ["الـ Projects", 122.24, H]]] },
    { m: "card", l: [[["باختصار", 158.3], ["كذا", 158.85], ["Pro", 159.21, H]]] },
    { m: "card", l: [[["إذا", 159.73], ["أنت", 160.15], ["شخص", 160.43], ["تشتغل", 160.85]]] },
    { m: "card", l: [[["24", 161.29, H], ["ساعة", 161.71, H], ["بالـ AI", 162.27]]] },
    { m: "card", l: [[["لأن", 164.14], ["حدود", 164.4, H], ["الاستخدام", 164.85, H], ["فيها", 165.37]]] },
    { m: "card", l: [[["مرة", 165.67], ["مرتفعة", 165.97, H]]] },
    { m: "card", l: [[["وتوليد", 166.51], ["الصور", 167.37, H], ["فيها", 167.65], ["لا", 168.05, H], ["نهائي", 168.41, H]]] },
    { m: "card", l: [[["وكذلك", 177.77], ["في", 178.37], ["الـ Pro", 178.51, H], ["يعطونك", 178.77]]] },
    { m: "card", l: [[["2000", 179.43, H], ["ريال", 179.65, H], ["هدية", 180.17, H]]] },
    { m: "card", l: [[["في", 180.51], ["استعمال", 180.87], ["الـ API", 181.35, H], ["حقهم", 181.67]]] },
    { m: "card", l: [[["اللي", 182.17], ["هو", 182.43], ["خاص", 182.51], ["للتقنيين", 182.87, H]]] },
    { m: "card", l: [[["وبالأخير", 188.3], ["يا", 188.77], ["جماعة", 188.85]]] },
    { m: "card", l: [[["أنا", 189.11], ["أنصح", 189.41, H], ["الجميع", 189.81], ["يبدأ", 190.37]]] },
    { m: "card", l: [[["بباقة", 191.01], ["الـ Plus", 191.55, H], ["90", 191.97, H], ["ريال", 192.27, H]]] },
    { m: "card", l: [[["هي", 192.71], ["تعتبر", 192.87], ["أفضل", 193.31, H], ["باقة", 193.71, H]]] },
    { m: "card", l: [[["من", 194.01], ["ناحية", 194.13], ["القيمة", 194.43, H], ["والجودة", 195.42, H]]] },
    { m: "card", l: [[["وإذا", 222.94], ["كنت", 223.11], ["بتنطلق", 223.27, H]]] },
    { m: "card", l: [[["في", 223.77], ["ChatGPT", 223.89, H]]] },
    { m: "card", l: [[["جهزت", 224.65], ["لك", 225.05], ["دورة", 225.17, H], ["ChatGPT", 225.51, H]]] },
    { m: "card", l: [[["تأخذك", 226.05], ["من", 226.37], ["الصفر", 226.51, H], ["إلى", 226.89], ["الاحتراف", 226.99, H]]] },
    { m: "card", l: [[["وبضمان", 242.73], ["ذهبي", 243.33, H]]] },
    { m: "card", l: [[["شيّك", 244.5], ["الرابط", 244.7], ["في", 245.0], ["البايو", 245.11]]] },
    { m: "card", l: [[["وحياكم", 245.5], ["الله", 245.9], ["جميعاً", 246.06]]] },
  ],

  // Sound effects: [file, scene, second inside the scene, volume], only where a sticker visibly lands.
  // Files: pop, click-soft, impact, ping. The whoosh on every layout move is added by the engine.
  sfx: [
    ["pop", "s01", 0.62, 0.28], ["click-soft", "s01", 1.31, 0.42], // the notes fly off; the renewal arrow turns
    ["click-soft", "s02", 2.11, 0.4], ["ping", "s02", 2.91, 0.42], // the cursor tries a plan; the tick lands on Plus
    ["pop", "s03", 1.56, 0.28], ["pop", "s03", 3.31, 0.26], // the badge 1; the first name ticket
    ["impact", "s04", 1.73, 0.28], // the stamp "ما تصلح": the heaviest hit of the film
    ["click-soft", "s05", 1.04, 0.4], ["click-soft", "s05", 1.63, 0.4], // the seesaw tips to Pro, to Plus
    ["pop", "s06", 2.23, 0.3], ["click-soft", "s06", 2.65, 0.4], // the newest model lands; the cables plug in
    ["pop", "s07", 0.94, 0.28], ["click-soft", "s07", 1.46, 0.4], // the Dot; its headset
    ["pop", "s08", 1.37, 0.3], ["pop", "s08", 1.94, 0.26], // the stamp "أساسية"; the folder
    ["pop", "s09", 2.03, 0.26], ["impact", "s09", 2.83, 0.26], ["pop", "s09", 3.74, 0.28], // the person; 24 lands; the AI chip
    ["click-soft", "s10", 1.73, 0.45], ["pop", "s10", 3.03, 0.26], // the needle hits the red; the first picture
    ["pop", "s11", 2.28, 0.28], ["pop", "s11", 4.78, 0.26], // the gift; the developer
    ["pop", "s12", 1.06, 0.26], ["impact", "s12", 3.04, 0.28], ["ping", "s12", 3.56, 0.45], // his bubble; the real Plus card stamps; the tick
    ["pop", "s13", 0.6, 0.3], ["pop", "s13", 1.59, 0.26], ["pop", "s13", 2.51, 0.26], // the crown; the two rosettes
    ["pop", "s14", 0.94, 0.28], ["pop", "s14", 1.64, 0.26], // the mark on the rocket; the wrapped course
    ["ping", "s15", 1.69, 0.42], // the ball lands on the trophy
    ["pop", "s16", 0.68, 0.3], ["click-soft", "s16", 1.48, 0.48], ["click-soft", "s16", 3.7, 0.4], // the gold seal; the press; the press in the hold
  ],
};
