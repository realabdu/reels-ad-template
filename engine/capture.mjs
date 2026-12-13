#!/usr/bin/env node
// A real page as a visitor who is not logged in sees it, for B-roll (docs/BROLL.md). Public pages only: it never logs in and solves no puzzle.
//
//   node engine/capture.mjs <url> <out.png> [--desktop] [--scale 3] [--wait 6] [--full] [--dismiss "Not now"] [--click 200,421 --type "the sentence he says"]
//
// Default: a phone (430 x 900 CSS px, 3 device pixels each, so a push-in stays sharp). --desktop: 1440 x 1800 at 2. --full: the whole page, not
// only the first screen. --dismiss: click a button with exactly this text (what a visitor would click away; give it more than once).
// --click x,y --type "...": click there (CSS px) and type, saving <out>-00.png (empty box), <out>-01.png after the first word, and so on:
// the pictures of a typing scene. Nothing is sent. Spell-check is switched off in the box, or the words get red underlines.
// Run it under the lock the renderer uses, with a time limit that is long enough (a short one kills it without a word):
//   flock /tmp/reels-ads-browser.lock timeout -s KILL 150 node engine/capture.mjs ...
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";

const args = process.argv.slice(2), flag = (n) => args.includes(n), opt = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const all = (n) => args.flatMap((a, i) => (a === n ? [args[i + 1]] : []));
const [url, outArg] = args;
if (!url || !outArg || url.startsWith("--")) { console.error("usage: node engine/capture.mjs <url> <out.png> [--desktop] [--scale 3] [--wait 6] [--full] [--dismiss <text>] [--click x,y --type <text>]"); process.exit(1); }
const out = resolve(outArg), wait = (s) => new Promise((r) => setTimeout(r, s * 1000));
// puppeteer-core comes with the renderer (npx keeps it); any copy will do
const npx = join(homedir(), ".npm/_npx");
const lib = (existsSync(npx) ? readdirSync(npx) : []).map((d) => join(npx, d, "node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js")).find(existsSync);
if (!lib) { console.error("puppeteer-core not found under ~/.npm/_npx: run any `node ad.mjs hf <slug> check` once, it installs the renderer"); process.exit(1); }
const chrome = ["/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find(existsSync);
if (!chrome) { console.error("no Chrome or Chromium found"); process.exit(1); }
const puppeteer = (await import(lib)).default;
const phone = !flag("--desktop"), [w, h] = phone ? [430, 900] : [1440, 1800], scale = Number(opt("--scale", phone ? 3 : 2));
mkdirSync(dirname(out), { recursive: true });
// its own profile, so nothing of the person's own browser (a login, a cookie) can show. No --disable-gpu: at 3 device pixels the screenshot then fails.
const browser = await puppeteer.launch({ executablePath: chrome, headless: true, userDataDir: join(tmpdir(), "reels-ads-capture-profile"), args: ["--no-first-run", "--disable-blink-features=AutomationControlled", `--window-size=${w},${h}`] });
let failed = false;
try {
  const page = await browser.newPage();
  await page.setUserAgent(phone ? "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1"
    : "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36");
  await page.setViewport({ width: w, height: h, deviceScaleFactor: scale, isMobile: phone, hasTouch: phone });
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await wait(Number(opt("--wait", 6)));
  for (const text of all("--dismiss")) {
    const n = await page.evaluate((t) => { let n = 0; for (const b of document.querySelectorAll("button, [role=button], a")) if ((b.innerText || "").trim().toLowerCase() === t.toLowerCase()) { b.click(); n++; } return n; }, text);
    console.log(`dismissed "${text}": ${n}`);
    await wait(2);
  }
  console.log(`title: ${await page.title()}`);
  if (flag("--type")) {
    const [x, y] = opt("--click", "").split(",").map(Number), words = opt("--type").split(" "), name = (i) => out.replace(/\.png$/, `-${String(i).padStart(2, "0")}.png`);
    if (!(x >= 0 && y >= 0)) throw new Error("--type needs --click x,y: where the text box is, in CSS pixels");
    await page.mouse.click(x, y);
    await wait(0.4);
    await page.evaluate(() => document.querySelectorAll("textarea, input, [contenteditable=true]").forEach((t) => { t.spellcheck = false; }));
    await page.screenshot({ path: name(0) });
    for (let i = 0; i < words.length; i++) {
      await page.keyboard.type((i ? " " : "") + words[i], { delay: 20 });
      await wait(0.5);
      await page.screenshot({ path: name(i + 1) });
    }
    console.log(`${name(0)} to ${name(words.length)}: one picture after each word`);
  } else {
    await page.screenshot({ path: out, fullPage: flag("--full"), captureBeyondViewport: flag("--full") });
    console.log(`${out}  (${w * scale} px wide). Read it before using it: a cookie banner, a login wall or a puzzle over the page means capture again or take another page.`);
  }
} catch (e) { failed = true; console.error("failed:", e.message); }
await browser.close();
process.exit(failed ? 1 : 0);
