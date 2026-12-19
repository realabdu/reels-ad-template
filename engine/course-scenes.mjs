// Ready-made board scenes of the course format: a scene in config.mjs with a `kind` is written from this file on every build
// (compositions/<id>.html, generated: change config.mjs, never the file). The look is the ads' (docs/LOOK.md): paper stickers on the
// chalkboard, ink drawings, chalk text, one red. Every time in a scene's options is a SOURCE second of the lesson (the word it lands on).
// The kinds and their options: docs/COURSE.md, "Ready-made scenes". The drawings: ICONS below (node lesson.mjs icons shows them all).

const P = "#fbf7ec", INK = "#1d1a17", RED = "#e5402a", GOLD = "#f6b93b", GREEN = "#2fae66", SKY = "#8ec5e8", GREY = "#c9c4b6";
// ink drawings on a 120 x 120 field. fl = filled shape with the ink outline, ln = ink line, sh = the offset drop shape under an object.
const sh = (d) => `<path class="sh" transform="translate(6 7)" d="${d}"/>`;
const obj = (d, fill = P) => `${sh(d)}<path class="fl" fill="${fill}" d="${d}"/>`;
export const ICONS = {
  browser: () => `${obj("M12 22h96v78H12z")}<path class="fl" fill="${GREY}" d="M12 22h96v20H12z"/><circle cx="24" cy="32" r="4" fill="${RED}"/><circle cx="36" cy="32" r="4" fill="${GOLD}"/><circle cx="48" cy="32" r="4" fill="${GREEN}"/><path class="ln" d="M26 58h46M26 72h68M26 86h34"/>`,
  phone: () => `${obj("M38 8h44a8 8 0 0 1 8 8v88a8 8 0 0 1-8 8H38a8 8 0 0 1-8-8V16a8 8 0 0 1 8-8z")}<path class="fl" fill="${SKY}" d="M38 22h44v68H38z"/><path class="ln" d="M52 15h16"/><circle cx="60" cy="101" r="4" fill="${INK}"/>`,
  laptop: () => `${obj("M24 22h72v54H24z")}<path class="fl" fill="${SKY}" d="M32 30h56v38H32z"/>${obj("M10 80h100l-8 16H18z", GREY)}<path class="ln" d="M50 88h20"/>`,
  brain: () => `${obj("M58 26c-8-12-30-8-30 8c-12 4-14 22-2 28c-6 14 8 28 22 20c2 6 10 6 10 0zM62 26c8-12 30-8 30 8c12 4 14 22 2 28c6 14-8 28-22 20c-2 6-10 6-10 0z", "#f4b6c0")}<path class="ln" d="M42 44c6 0 8 6 4 10M44 68c4-4 10-2 10 4M78 44c-6 0-8 6-4 10M76 68c-4-4-10-2-10 4"/>`,
  bolt: () => obj("M68 8L26 66h28l-10 46l50-62H64z", GOLD),
  coin: () => `${obj("M60 16a44 44 0 1 0 .1 0z", GOLD)}<circle class="ln" cx="60" cy="60" r="31"/><path class="ln" d="M60 42v36M50 52h14a7 7 0 0 1 0 14H50"/>`,
  coins: () => `${obj("M20 78h56v20H20z", GOLD)}${obj("M26 58h56v20H26z", GOLD)}${obj("M20 38h56v20H20z", GOLD)}<path class="ln" d="M34 48h28M40 68h28M34 88h28"/><circle class="fl" fill="${GOLD}" cx="92" cy="34" r="16"/>`,
  file: () => `${obj("M30 10h40l22 22v78H30z")}<path class="ln" d="M70 10v22h22M42 52h36M42 68h36M42 84h22"/>`,
  files: () => `${obj("M44 8h34l18 18v62H44z", GREY)}${obj("M24 28h34l18 18v66H24z")}<path class="ln" d="M58 28v18h18M34 64h30M34 78h30M34 92h18"/>`,
  folder: () => `${obj("M10 34h36l10 12h54v54H10z", GOLD)}<path class="ln" d="M10 56h100"/>`,
  lock: () => `<path class="ln" style="stroke-width:9" d="M40 54V40a20 20 0 0 1 40 0v14"/>${obj("M26 54h68v50H26z", GOLD)}<circle cx="60" cy="74" r="7" fill="${INK}"/><path class="ln" d="M60 78v12"/>`,
  shield: () => `${obj("M60 10l40 14v32c0 26-18 44-40 54C38 100 20 82 20 56V24z", "#9ed8cb")}<path class="ln" style="stroke-width:9" d="M42 58l13 13l24-27"/>`,
  clock: () => `${obj("M60 14a46 46 0 1 0 .1 0z")}<path class="ln" style="stroke-width:7" d="M60 34v28l18 12"/><circle cx="60" cy="62" r="5" fill="${RED}"/>`,
  target: () => `${obj("M56 20a42 42 0 1 0 .1 0z")}<circle class="fl" fill="${RED}" cx="56" cy="62" r="27"/><circle class="fl" fill="${P}" cx="56" cy="62" r="13"/><path class="ln" style="stroke-width:7" d="M56 62l44-44M88 18h14v14"/>`,
  chat: () => `${obj("M12 20h96v60H58L34 102V80H12z", "#c3e0f2")}<circle cx="40" cy="50" r="6" fill="${INK}"/><circle cx="60" cy="50" r="6" fill="${INK}"/><circle cx="80" cy="50" r="6" fill="${INK}"/>`,
  gear: () => `${sh("M60 22a38 38 0 1 0 .1 0z")}<g fill="${GREY}" stroke="${INK}" stroke-width="5" stroke-linejoin="round">${[0, 45, 90, 135].map((a) => `<rect x="50" y="8" width="20" height="104" rx="5" transform="rotate(${a} 60 60)"/>`).join("")}<circle cx="60" cy="60" r="34"/></g><circle class="fl" fill="${P}" cx="60" cy="60" r="14"/>`,
  check: () => `${obj("M60 12a48 48 0 1 0 .1 0z", GREEN)}<path d="M38 62l15 15l30-33" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`,
  cross: () => `${obj("M60 12a48 48 0 1 0 .1 0z", RED)}<path d="M42 42l36 36M78 42L42 78" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/>`,
  person: () => `${obj("M22 108c0-24 16-38 38-38s38 14 38 38z", "#d3c8f4")}${obj("M60 16a22 22 0 1 0 .1 0z", "#f8cdb9")}`,
  people: () => `${obj("M56 104c0-18 10-28 26-28s26 10 26 28z", GREY)}<circle class="fl" fill="${GREY}" cx="82" cy="52" r="15"/>${obj("M12 108c0-22 13-34 32-34s32 12 32 34z", "#d3c8f4")}<circle class="fl" fill="#f8cdb9" cx="44" cy="44" r="19"/>`,
  key: () => `${obj("M38 30a24 24 0 1 0 .1 0z", GOLD)}<circle class="fl" fill="${P}" cx="38" cy="54" r="8"/><path class="ln" style="stroke-width:10" d="M62 54h46M92 54v18M106 54v14"/>`,
  download: () => `${obj("M46 10h28v38h20L60 84L26 48h20z", GREEN)}<path class="ln" style="stroke-width:9" d="M16 84v22h88V84"/>`,
  cloud: () => obj("M34 92a24 24 0 0 1-2-48a30 30 0 0 1 58 4a22 22 0 0 1-2 44z", "#c3e0f2"),
  cursor: () => obj("M30 10v88l22-20l14 32l16-7l-14-31h30z"),
  eye: () => `${obj("M8 60c20-32 84-32 104 0c-20 32-84 32-104 0z")}<circle class="fl" fill="${SKY}" cx="60" cy="60" r="19"/><circle cx="60" cy="60" r="8" fill="${INK}"/>`,
  book: () => `${obj("M10 24c18-6 34-4 50 6c16-10 32-12 50-6v72c-18-6-34-4-50 6c-16-10-32-12-50-6z", "#f7e29b")}<path class="ln" d="M60 30v72M24 46c8-2 16-2 24 2M24 64c8-2 16-2 24 2M72 48c8-4 16-4 24-2M72 66c8-4 16-4 24-2"/>`,
  rocket: () => `<path class="fl" fill="${RED}" d="M40 76l-22 8l10 20zM80 76l22 8l-10 20z"/>${obj("M60 8c22 18 26 52 16 80H44C34 60 38 26 60 8z")}<circle class="fl" fill="${SKY}" cx="60" cy="46" r="11"/><path class="fl" fill="${GOLD}" d="M50 90h20l-10 24z"/>`,
  bulb: () => `${obj("M60 10a34 34 0 0 0-20 61v13h40V71a34 34 0 0 0-20-61z", "#f7e29b")}<path class="ln" d="M44 94h32M48 106h24M52 62l8-14l8 14"/>`,
  search: () => `${obj("M50 12a36 36 0 1 0 .1 0z", "#c3e0f2")}<path class="ln" style="stroke-width:13" d="M78 78l28 28"/><path class="ln" d="M34 42a18 18 0 0 1 14-12"/>`,
  chart: () => `<path class="sh" transform="translate(6 7)" d="M22 66h18v34H22zM50 44h18v56H50zM78 22h18v78H78z"/><path class="fl" fill="${SKY}" d="M22 66h18v34H22z"/><path class="fl" fill="${GOLD}" d="M50 44h18v56H50z"/><path class="fl" fill="${RED}" d="M78 22h18v78H78z"/><path class="ln" style="stroke-width:7" d="M10 14v90h102"/>`,
  robot: () => `<path class="ln" d="M60 12v16"/><circle cx="60" cy="10" r="6" fill="${RED}" stroke="${INK}" stroke-width="4"/>${obj("M22 28h76a8 8 0 0 1 8 8v56a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8V36a8 8 0 0 1 8-8z", "#9ed8cb")}<circle class="fl" fill="${P}" cx="42" cy="56" r="11"/><circle class="fl" fill="${P}" cx="78" cy="56" r="11"/><circle cx="42" cy="56" r="4" fill="${INK}"/><circle cx="78" cy="56" r="4" fill="${INK}"/><path class="ln" d="M44 82h32"/>`,
  star: () => obj("M60 8l15 34l37 4l-28 25l8 37l-32-19l-32 19l8-37L8 46l37-4z", GOLD),
  wrench: () => obj("M84 10a26 26 0 0 0-24 36L14 92l14 14l46-46a26 26 0 0 0 34-32L92 44L76 28l16-16a26 26 0 0 0-8-2z", GREY),
  home: () => `${obj("M60 10L8 56h14v50h76V56h14z", "#f8cdb9")}<path class="fl" fill="${RED}" d="M48 72h24v34H48z"/>`,
  car: () => `${obj("M10 62l14-30h62l22 30v26H10z", SKY)}<path class="fl" fill="${P}" d="M30 40h24v20H24zM62 40h20l14 20H62z"/><circle class="fl" fill="${INK}" cx="34" cy="90" r="12"/><circle class="fl" fill="${INK}" cx="88" cy="90" r="12"/>`,
  plane: () => obj("M112 14L8 52l34 14zM112 14L60 104L42 66z", "#c3e0f2"),
  mail: () => `${obj("M10 24h100v72H10z")}<path class="ln" d="M10 26l50 40l50-40"/>`,
  calendar: () => `${obj("M14 22h92v84H14z")}<path class="fl" fill="${RED}" d="M14 22h92v22H14z"/><path class="ln" d="M36 12v18M84 12v18M30 62h14M54 62h14M78 62h14M30 84h14M54 84h14"/>`,
  warn: () => `${obj("M60 10l52 94H8z", GOLD)}<path class="ln" style="stroke-width:10" d="M60 44v30"/><circle cx="60" cy="90" r="6" fill="${INK}"/>`,
  excel: () => `${obj("M30 10h40l22 22v78H30z")}<path class="ln" d="M70 10v22h22"/><path class="fl" fill="${GREEN}" d="M14 50h62v38H14z"/><path d="M34 60l22 18M56 60L34 78" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`,
  pdf: () => `${obj("M30 10h40l22 22v78H30z")}<path class="ln" d="M70 10v22h22"/><path class="fl" fill="${RED}" d="M14 50h62v38H14z"/><text x="45" y="78" text-anchor="middle" font-family="Rubik" font-weight="900" font-size="24" fill="#fff">PDF</text>`,
  slides: () => `${obj("M30 10h40l22 22v78H30z")}<path class="ln" d="M70 10v22h22"/><path class="fl" fill="#e8843c" d="M14 50h62v38H14z"/><text x="45" y="78" text-anchor="middle" font-family="Rubik" font-weight="900" font-size="24" fill="#fff">PPT</text>`,
  mouse: () => `${obj("M60 12c20 0 32 14 32 34v28c0 20-12 34-32 34S28 94 28 74V46c0-20 12-34 32-34z")}<path class="ln" d="M60 12v38M28 50h64"/><rect class="fl" fill="${RED}" x="54" y="24" width="12" height="18" rx="6"/>`,
  mic: () => `${obj("M60 8a18 18 0 0 1 18 18v30a18 18 0 0 1-36 0V26A18 18 0 0 1 60 8z", GREY)}<path class="ln" style="stroke-width:7" d="M28 54a32 32 0 0 0 64 0M60 88v20M42 108h36"/>`,
  image: () => `${obj("M10 20h100v80H10z")}<path class="fl" fill="${GREEN}" d="M10 100l30-36l20 22l16-14l34 28z"/><circle class="fl" fill="${GOLD}" cx="84" cy="44" r="10"/>`,
  code: () => `${obj("M10 20h100v80H10z", "#2b2c32")}<path d="M42 44L26 60l16 16M78 44l16 16l-16 16M66 38L54 82" fill="none" stroke="#f6f0df" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
  sparkle: () => obj("M60 6c6 34 20 48 54 54c-34 6-48 20-54 54c-6-34-20-48-54-54c34-6 48-20 54-54z", GOLD),
  hourglass: () => `${obj("M26 10h68v10c0 22-22 26-22 40s22 18 22 40v10H26v-10c0-22 22-26 22-40S26 42 26 20z")}<path class="fl" fill="${GOLD}" d="M40 100c4-14 16-14 20-26c4 12 16 12 20 26z"/>`,
  gift: () => `${obj("M14 44h92v24H14z", RED)}${obj("M22 68h76v40H22z", "#f8cdb9")}<path class="fl" fill="${GOLD}" d="M52 44h16v64H52z"/><path class="ln" style="stroke-width:7" d="M60 44c-10-24-36-18-22 0M60 44c10-24 36-18 22 0"/>`,
  refresh: () => `<path d="M94 60a34 34 0 1 1-12-26" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path class="fl" fill="${INK}" d="M72 12l22 22l-30 6z"/>`,
  layers: () => `${obj("M60 62l50 22l-50 22L10 84z", GREY)}${obj("M60 38l50 22l-50 22L10 60z", SKY)}${obj("M60 14l50 22l-50 22L10 36z", GOLD)}`,
  puzzle: () => obj("M14 34h28a12 12 0 1 1 24 0h28v26a12 12 0 1 0 0 24v24H14z", "#bfe5c6"),
  hand: () => obj("M46 108V56l-12-10a8 8 0 0 1 12-10l6 5V20a8 8 0 0 1 16 0v26l22 6a12 12 0 0 1 8 14l-6 42z", "#f8cdb9"),
};
const icon = (name, size, extra = "") => {
  if (!name) return "";
  size = Math.round(size);
  if (/\.(svg|png|jpg)$/.test(name)) return `<img class="KID-img" src="${name.includes("/") ? name : `assets/logos/${name}`}" style="${extra}width:${size}px;height:${size}px" />`;
  if (!ICONS[name]) throw new Error(`no drawing "${name}" (have: ${Object.keys(ICONS).join(", ")}, or a file in kit/logos such as claude.svg)`);
  return `<svg class="art" viewBox="0 0 120 120" style="${extra}width:${size}px;height:${size}px">${ICONS[name]()}</svg>`;
};
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
// a label: Latin words and numerals in Rubik, a part between * * in the red box
const txt = (s) => esc(s).replace(/(&[a-z]+;)|([A-Za-z0-9][A-Za-z0-9.%+×:/ -]*[A-Za-z0-9%]|[A-Za-z0-9])/g, (m, ent) => ent ?? `<span class="num">${m}</span>`).replace(/\*([^*]+)\*/g, '<span class="hl-red">$1</span>');
const wide = (s) => { const x = String(s).replace(/\*/g, ""), latin = (x.match(/[A-Za-z0-9]/g) ?? []).length; return x.length + latin * 0.35; }; // Latin letters (Rubik, heavy) are about a third wider
const fit = (s, size, room) => Math.round(Math.min(size, room / (wide(s) * 0.5))); // the font size at which the text fits `room` px on one line
const PAPERS = ["mint", "peach", "sky", "butter", "lav", "teal"];
const TILT = [-2.5, 1.8, -1.2, 2.4, -1.8, 1.2];

const shell = (id, css, html, js, len, last, exit) => `<!-- Written by engine/course-scenes.mjs from config.mjs on every build: change the scene there, not here. -->
<template>
  <link rel="stylesheet" href="assets/kit.css" />
  <style>
    @font-face { font-family: "Lalezar"; src: url("assets/fonts/Lalezar-Regular.ttf") format("truetype"); font-weight: 400; }
    @font-face { font-family: "Rubik"; src: url("assets/fonts/Rubik-wght.ttf") format("truetype"); font-weight: 300 900; }
    #root { position: absolute; inset: 0; }
    .${id}-c { left: 60px; width: 960px; text-align: center; direction: rtl; opacity: 0; }
    .${id}-i { opacity: 0; }
    .${id}-i svg.art, .${id}-i img { position: absolute; left: 50%; translate: -50% 0; }
    .${id}-i .lbl { direction: rtl; }
${css.replace(/KID/g, id)}
  </style>
  <div id="root" data-composition-id="${id}" data-width="1080" data-height="1920">
   <div class="k-scene">
${html.replace(/KID/g, id)}
   </div>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true }), LEN = ${len};
${js.replace(/KID/g, id)}
      ${last ? "// the lesson's last scene holds to the final frame" : `K.out(tl, ${JSON.stringify(exit.replace(/KID/g, id))}, LEN - 0.22, { y: 30, scale: 0.9 });`}
      window.__timelines["${id}"] = K.retime("${id}", tl);
    })();
  </script>
</template>
`;

// the times of a scene: source seconds of config.mjs -> seconds inside the scene, kept inside it and in order
const clock = (at, len) => { let prev = 0.05; return (src, min = 0) => { const t = src == null ? prev + 0.35 : Math.min(Math.max(at(src) - 0.06, min, 0.05), len - 0.5); prev = Math.max(prev, t); return Number(t.toFixed(2)); }; };
const head = (text, top, size = 66) => (text ? `    <div class="chalk KID-c KID-head" style="top:${top}px; font-size:${fit(text, size, 940)}px">${txt(text)}</div>\n` : "");

const KINDS = {
  // { kind: "title", text, sub?, subAt?, n? }  a section opener: the big chalk line with a red stroke under it, a number badge, a smaller line
  title(o, t) {
    const size = fit(o.text, 118, 900), y = o.sub ? 1130 : 1170;
    return {
      css: `    #KID-n { left: 490px; top: 1000px; width: 108px; height: 108px; border-radius: 50%; opacity: 0; }
    #KID-n b { position: absolute; inset: 0; text-align: center; font: 900 68px/104px "Rubik", sans-serif; color: #fff; }
    #KID-u { position: absolute; left: 200px; top: ${y + size * 1.22}px; width: 680px; height: 40px; }`,
      html: `${o.n != null ? `    <div id="KID-n" class="stk c-red"><b>${esc(o.n)}</b></div>\n` : ""}    <div class="chalk KID-c" id="KID-t" style="top:${y}px; font-size:${size}px">${txt(o.text)}</div>
    <svg id="KID-u" viewBox="0 0 680 40"><path class="ring" d="M10 22c110-16 220 14 330 0s220-14 330 2"/></svg>
${o.sub ? `    <div class="chalk KID-c" id="KID-s" style="top:${y + size * 1.22 + 52}px; font-size:${fit(o.sub, 60, 920)}px; color:#e9e2cf">${txt(o.sub)}</div>\n` : ""}`,
      js: `${o.n != null ? `      K.pop(tl, "#KID-n", 0.05, { rot: -6 });\n` : ""}      K.slide(tl, "#KID-t", ${o.n != null ? 0.18 : 0.05}, { y: 50 });
      K.draw(tl, "#KID-u path", ${o.n != null ? 0.5 : 0.38}, 0.4);
${o.sub ? `      K.slide(tl, "#KID-s", ${t(o.subAt, 0.7)}, { y: 30 });\n` : ""}`,
      exit: `#KID-n, #KID-t, #KID-u, #KID-s`,
    };
  },
  // { kind: "points", head?, items: [[label, second, drawing?, paper?], ...] }  two to four stickers in a row, each landing on its word (the first on the right)
  points(o, t) {
    const n = o.items.length, gap = 26, w = Math.min(300, Math.floor((960 - gap * (n - 1)) / n)), top = o.head ? 1100 : 1050, h = o.head ? 330 : 380;
    const x0 = 60 + (960 - (n * w + gap * (n - 1))) / 2, art = Math.min(w - 70, h - 130);
    return {
      css: `    .KID-i .lbl { bottom: 10px; }`,
      html: head(o.head, 992) + o.items.map(([label, , ic, paper], i) =>
        `    <div class="stk c-${paper ?? PAPERS[i % 6]} KID-i" id="KID-i${i}" style="left:${Math.round(x0 + (n - 1 - i) * (w + gap))}px; top:${top}px; width:${w}px; height:${h}px">${icon(ic, art, "top:18px;")}<div class="lbl" style="font-size:${fit(label, 50, w - 30)}px">${txt(label)}</div></div>`).join("\n") + "\n",
      js: `${o.head ? `      K.slide(tl, ".KID-head", 0.05, { y: 30 });\n` : ""}${o.items.map(([, at], i) => `      K.pop(tl, "#KID-i${i}", ${t(at)}, { rot: ${TILT[i % 6]} });`).join("\n")}\n`,
      exit: `.KID-head, .KID-i`,
    };
  },
  // { kind: "list", head?, items: [[text, second, mark?], ...], ticks? }  two to four paper strips, numbered (or ticked, or crossed: mark "x"), each sliding in on its word
  list(o, t) {
    const n = o.items.length, top = o.head ? 1090 : 1010, room = 1500 - top, step = Math.min(118, Math.floor(room / n)), h = step - 18;
    return {
      css: `    .KID-r { left: 100px; width: 880px; height: ${h}px; border-radius: 18px; opacity: 0; }
    .KID-r > span { position: absolute; right: ${h + 22}px; left: 20px; top: 0; line-height: ${h + 4}px; text-align: right; direction: rtl; white-space: nowrap; color: #1d1a17; }
    .KID-r b { position: absolute; right: 10px; top: ${Math.round((h - (h - 22)) / 2) - 4}px; width: ${h - 22}px; height: ${h - 22}px; border-radius: 50%; background: #e5402a; border: 4px solid #1d1a17; color: #fff; text-align: center; font: 900 ${Math.round(h * 0.46)}px/${h - 28}px "Rubik", sans-serif; }
    .KID-r b.ok { background: #1f8a4c; } .KID-r b.no { background: #1d1a17; }`,
      html: head(o.head, 992) + o.items.map(([text, , mark], i) =>
        `    <div class="stk c-${["paper", "butter", "mint", "sky"][i % 4]} KID-r" id="KID-r${i}" style="top:${top + i * step}px"><b class="${mark === "x" ? "no" : o.ticks || mark === "ok" ? "ok" : ""}">${mark === "x" ? "✕" : o.ticks || mark === "ok" ? "✓" : i + 1}</b><span style="font-size:${fit(text, Math.min(54, h * 0.62), 760)}px">${txt(text)}</span></div>`).join("\n") + "\n",
      js: `${o.head ? `      K.slide(tl, ".KID-head", 0.05, { y: 30 });\n` : ""}${o.items.map(([, at], i) => `      K.slide(tl, "#KID-r${i}", ${t(at)}, { x: 140, y: 0, rot: ${[-0.8, 0.6, -0.5, 0.7][i % 4]} });`).join("\n")}\n`,
      exit: `.KID-head, .KID-r`,
    };
  },
  // { kind: "versus", head?, a: [label, second, drawing?, "x"|"ok"?, markSecond?], b: [...] }  two big stickers side by side (a on the right), a cross or a tick stamped on each
  versus(o, t) {
    const top = o.head ? 1100 : 1050, h = o.head ? 340 : 390, w = 400;
    const side = (k, it, x, paper) => `    <div class="stk c-${paper} KID-i" id="KID-${k}" style="left:${x}px; top:${top}px; width:${w}px; height:${h}px">${icon(it[2], h - 140, "top:20px;")}<div class="lbl" style="font-size:${fit(it[0], 56, w - 40)}px; bottom:12px">${txt(it[0])}</div></div>
${it[3] ? `    <div class="${it[3] === "x" ? "xb" : "tb"}" id="KID-${k}m" style="left:${x + (k === "a" ? w - 60 : -20)}px; top:${top - 26}px; opacity:0; scale:1.25"></div>\n` : ""}`;
    const ta = t(o.a[1]), tb = t(o.b[1]);
    return {
      css: `    #KID-vs { left: 500px; top: ${top + h / 2 - 55}px; width: 80px; font-size: 64px; text-align: center; opacity: 0; color: #f6f0df; }`,
      html: head(o.head, 992) + side("a", o.a, 580, o.a[3] === "x" ? "peach" : "butter") + side("b", o.b, 100, o.b[3] === "x" ? "peach" : "mint") + (o.vs === false ? "" : `    <div class="chalk" id="KID-vs">${esc(o.vs ?? "أو")}</div>\n`),
      js: `${o.head ? `      K.slide(tl, ".KID-head", 0.05, { y: 30 });\n` : ""}      K.pop(tl, "#KID-a", ${ta}, { rot: 2 });
      K.pop(tl, "#KID-b", ${tb}, { rot: -2 });
${o.vs === false ? "" : `      K.pop(tl, "#KID-vs", ${Math.max(0.05, tb - 0.25)});\n`}${o.a[3] ? `      K.stamp(tl, "#KID-am", ${o.a[4] != null ? t(o.a[4]) : ta + 0.5}, { rot: 8, shake: "#KID-a", amp: 5 });\n` : ""}${o.b[3] ? `      K.stamp(tl, "#KID-bm", ${o.b[4] != null ? t(o.b[4]) : tb + 0.5}, { rot: -8, shake: "#KID-b", amp: 5 });\n` : ""}`,
      exit: `.KID-head, .KID-i, #KID-vs, #KID-am, #KID-bm`,
    };
  },
  // { kind: "number", to, from?, suffix?, at, label, sub?, subAt? }  the spoken number, counted up and landed in red on its word
  number(o, t) {
    const at = t(o.at), s = `${o.to}${o.suffix ?? ""}`, size = Math.min(300, Math.round(520 / Math.max(2, s.length) * 1.5));
    return {
      css: `    #KID-n { left: 60px; width: 960px; top: ${o.sub ? 1010 : 1040}px; text-align: center; direction: ltr; font: 900 ${size}px/1.1 "Rubik", sans-serif; color: #f6f0df; text-shadow: 8px 10px 0 rgba(0, 0, 0, 0.45); opacity: 0; font-variant-numeric: tabular-nums; }`,
      html: `    <div class="chalk" id="KID-n"><span id="KID-v">${o.from ?? 0}</span>${esc(o.suffix ?? "")}</div>
    <div class="chalk KID-c" id="KID-l" style="top:${(o.sub ? 1010 : 1040) + size * 1.12 + 6}px; font-size:${fit(o.label, 70, 920)}px">${txt(o.label)}</div>
${o.sub ? `    <div class="chalk KID-c" id="KID-s" style="top:${1010 + size * 1.12 + 96}px; font-size:${fit(o.sub, 52, 920)}px; color:#e9e2cf">${txt(o.sub)}</div>\n` : ""}`,
      js: `      K.show(tl, "#KID-n", ${Math.max(0.05, at - 0.7)});
      K.count(tl, "#KID-v", ${o.from ?? 0}, ${o.to}, ${Math.max(0.05, at - 0.7)}, 0.7);
      tl.to("#KID-n", { color: "#e5402a", duration: 0.05 }, ${at});
      K.shake(tl, "#KID-n", ${at}, 9);
      K.slide(tl, "#KID-l", ${o.labelAt != null ? t(o.labelAt) : at + 0.25}, { y: 30 });
${o.sub ? `      K.slide(tl, "#KID-s", ${t(o.subAt, at + 0.6)}, { y: 30 });\n` : ""}`,
      exit: `#KID-n, #KID-l, #KID-s`,
    };
  },
  // { kind: "term", term, def, defAt?, drawing?, more?, moreAt? }  a word being defined: the word on a paper card, its meaning in chalk under it
  term(o, t) {
    const w = Math.min(880, Math.max(380, wide(o.term) * 46 + 150 + (o.drawing ? 150 : 0)));
    return {
      css: `    #KID-k { left: ${540 - w / 2}px; top: 1030px; width: ${w}px; height: 190px; opacity: 0; }
    #KID-k > span { position: absolute; left: ${o.drawing ? 20 : 0}px; right: ${o.drawing ? 170 : 0}px; top: 0; line-height: 190px; text-align: center; direction: rtl; white-space: nowrap; color: #1d1a17; }
    #KID-k svg.art, #KID-k img { position: absolute; left: auto; right: 22px; top: 22px; }`,
      html: `    <div class="stk c-butter" id="KID-k">${icon(o.drawing, 146)}<span style="font-size:${fit(o.term, 104, w - (o.drawing ? 230 : 70))}px">${txt(o.term)}</span></div>
    <div class="chalk KID-c" id="KID-d" style="top:1262px; font-size:${fit(o.def, 68, 930)}px">${txt(o.def)}</div>
${o.more ? `    <div class="chalk KID-c" id="KID-m" style="top:1370px; font-size:${fit(o.more, 56, 930)}px; color:#e9e2cf">${txt(o.more)}</div>\n` : ""}`,
      js: `      K.pop(tl, "#KID-k", 0.05, { rot: -1.5 });
      K.slide(tl, "#KID-d", ${t(o.defAt, 0.6)}, { y: 30 });
${o.more ? `      K.slide(tl, "#KID-m", ${t(o.moreAt, 1.2)}, { y: 30 });\n` : ""}`,
      exit: `#KID-k, #KID-d, #KID-m`,
    };
  },
  // { kind: "flow", head?, items: [[label, second, drawing?], ...], sign? }  two to four stickers joined by chalk arrows (sign: "+" or "=" instead of the arrow), read from the right
  flow(o, t) {
    const n = o.items.length, gap = 84, w = Math.min(250, Math.floor((960 - gap * (n - 1)) / n)), top = o.head ? 1120 : 1080, h = 290;
    const x0 = 60 + (960 - (n * w + gap * (n - 1))) / 2, xs = o.items.map((_, i) => Math.round(x0 + (n - 1 - i) * (w + gap)));
    const signs = (i) => (Array.isArray(o.sign) ? o.sign[i] : o.sign);
    return {
      css: `    .KID-a { position: absolute; top: ${top + h / 2 - 40}px; width: ${gap}px; height: 80px; opacity: 0; color: #f6f0df; font: 900 76px/80px "Rubik", sans-serif; text-align: center; }
    .KID-a svg { position: absolute; left: 8px; top: 10px; width: ${gap - 16}px; height: 60px; }`,
      html: head(o.head, 1000) + o.items.map(([label, , ic], i) =>
        `    <div class="stk c-${PAPERS[(i + 2) % 6]} KID-i" id="KID-i${i}" style="left:${xs[i]}px; top:${top}px; width:${w}px; height:${h}px">${icon(ic, Math.min(w - 60, h - 120), "top:16px;")}<div class="lbl" style="font-size:${fit(label, 48, w - 26)}px; bottom:10px">${txt(label)}</div></div>` +
        (i ? `\n    <div class="KID-a" id="KID-a${i}" style="left:${xs[i] + w}px">${signs(i - 1) ? esc(signs(i - 1)) : `<svg viewBox="0 0 68 60"><path class="chalk-line" style="stroke-width:8" d="M64 30H8M28 10L8 30l20 20"/></svg>`}</div>` : "")).join("\n") + "\n",
      js: `${o.head ? `      K.slide(tl, ".KID-head", 0.05, { y: 30 });\n` : ""}${o.items.map(([, at], i) => { const x = t(at); return `${i ? `      K.show(tl, "#KID-a${i}", ${Math.max(0.05, x - 0.18)});\n` : ""}      K.pop(tl, "#KID-i${i}", ${x}, { rot: ${TILT[(i + 3) % 6]} });`; }).join("\n")}\n`,
      exit: `.KID-head, .KID-i, .KID-a`,
    };
  },
  // { kind: "levels", head?, cols: [name, ...], rows: [[name, [level 0-3, ...], second], ...] }  a small table: things in rows, measures in columns, each cell a bar of up to three pips
  levels(o, t) {
    const nr = o.rows.length, nc = o.cols.length, top = o.head ? 1090 : 1030, rowH = Math.min(120, Math.floor((1490 - top - 70) / nr)), colW = Math.floor(640 / nc);
    const pip = (lv) => [0, 1, 2].map((k) => `<i class="${k < lv ? (lv >= 3 ? "hi" : "on") : ""}"></i>`).join("");
    return {
      css: `    .KID-col { top: ${top}px; width: ${colW}px; text-align: center; font-size: ${Math.min(50, Math.floor(colW / 4.2))}px; direction: rtl; opacity: 0; }
    .KID-row { left: 70px; width: 940px; height: ${rowH - 16}px; border-radius: 18px; opacity: 0; }
    .KID-row .nm { position: absolute; right: 0; width: 290px; top: 0; line-height: ${rowH - 12}px; text-align: center; font-size: ${Math.min(54, rowH * 0.5)}px; color: #1d1a17; direction: rtl; white-space: nowrap; }
    .KID-row .cell { position: absolute; top: ${(rowH - 16 - 34) / 2 - 4}px; height: 34px; display: flex; gap: 8px; justify-content: center; direction: ltr; }
    .KID-row .cell i { width: ${Math.min(52, Math.floor((colW - 50) / 3))}px; height: 34px; border-radius: 8px; border: 4px solid #1d1a17; background: rgba(29, 26, 23, 0.1); }
    .KID-row .cell i.on { background: #1d1a17; } .KID-row .cell i.hi { background: #e5402a; }`,
      html: head(o.head, 992) + o.cols.map((c, j) => `    <div class="chalk KID-col" style="left:${70 + 650 - (j + 1) * colW}px">${txt(c)}</div>`).join("\n") + "\n" +
        o.rows.map(([name, lv], i) => `    <div class="stk c-${["butter", "sky", "mint", "peach"][i % 4]} KID-row" id="KID-row${i}" style="top:${top + 70 + i * rowH}px"><div class="nm">${txt(name)}</div>${lv.map((v, j) => `<div class="cell" style="left:${650 - (j + 1) * colW}px; width:${colW}px">${pip(v)}</div>`).join("")}</div>`).join("\n") + "\n",
      js: `${o.head ? `      K.slide(tl, ".KID-head", 0.05, { y: 30 });\n` : ""}      K.slide(tl, ".KID-col", ${o.colsAt != null ? t(o.colsAt) : 0.15}, { y: 20 });
${o.rows.map(([, , at], i) => `      K.slide(tl, "#KID-row${i}", ${t(at)}, { x: 120, y: 0 });`).join("\n")}\n`,
      exit: `.KID-head, .KID-col, .KID-row`,
    };
  },
  // { kind: "note", text, drawing?, sub?, subAt?, paper? }  one sentence worth keeping, on a big paper note with a drawing beside it
  note(o, t) {
    const room = o.drawing ? 640 : 820;
    const lines = Array.isArray(o.text) ? o.text : [o.text];
    const size = Math.min(...lines.map((l) => fit(l, lines.length > 1 ? 72 : 84, room)));
    const h = Math.max(230, lines.length * size * 1.32 + 70), top = o.sub ? 1040 : 1243 - h / 2 - 20;
    return {
      css: `    #KID-k { left: 90px; top: ${top}px; width: 900px; height: ${h}px; opacity: 0; }
    #KID-k .tx { position: absolute; left: ${o.drawing ? 230 : 30}px; right: 30px; top: ${(h - lines.length * size * 1.32) / 2 - 4}px; text-align: center; direction: rtl; font-size: ${size}px; line-height: 1.32; color: #1d1a17; white-space: nowrap; }
    #KID-k .tx div { white-space: nowrap; }
    #KID-k svg.art, #KID-k img { position: absolute; left: 28px; right: auto; top: ${(h - 190) / 2 - 6}px; }`,
      html: `    <div class="stk c-${o.paper ?? "paper"}" id="KID-k">${icon(o.drawing, 190)}<div class="tx">${lines.map((l) => `<div>${txt(l)}</div>`).join("")}</div></div>
${o.sub ? `    <div class="chalk KID-c" id="KID-s" style="top:${top + h + 40}px; font-size:${fit(o.sub, 62, 930)}px">${txt(o.sub)}</div>\n` : ""}`,
      js: `      K.pop(tl, "#KID-k", 0.05, { rot: -1.2 });
${o.sub ? `      K.slide(tl, "#KID-s", ${t(o.subAt, 0.8)}, { y: 30 });\n` : ""}`,
      exit: `#KID-k, #KID-s`,
    };
  },
};
export const kinds = () => Object.keys(KINDS);

// id: the scene id; o: its options from config.mjs; at: source second -> second inside the scene; len: its length on the film; last: the lesson's final scene
export function ready(id, o, at, len, last) {
  if (!KINDS[o.kind]) throw new Error(`${id}: no ready-made scene kind "${o.kind}" (have: ${kinds().join(", ")})`);
  const s = KINDS[o.kind](o, clock(at, len));
  return shell(id, s.css, s.html, s.js, len, last, s.exit);
}
// the seconds of a ready-made scene at which something lands (for the pop sounds)
export const beats = (o) => [...(o.items ?? []).map((x) => x[1]), ...(o.rows ?? []).map((x) => x[2]), ...(o.a ? [o.a[1], o.b[1]] : []), ...(o.at != null ? [o.at] : [])].filter((x) => x != null);
