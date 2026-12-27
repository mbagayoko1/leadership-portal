// Captures the diagrams and emblems drawn by render.jsx as PNG files in
// .decks-build/img/<lang>/. Needs the dev server (npm run dev, port 3005)
// and local Chrome.
import puppeteer from "puppeteer-core";
import { mkdirSync, writeFileSync } from "node:fs";
const ROOT = new URL("../../", import.meta.url).pathname;
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
let n = 0;
for (const lang of ["en", "fr"]) {
  const out = `${ROOT}.decks-build/img/${lang}`;
  mkdirSync(out, { recursive: true });
  const page = await browser.newPage();
  await page.setViewport({ width: 1000, height: 1200, deviceScaleFactor: 3 });
  await page.goto(`http://localhost:3005/scripts/decks/render.html?lang=${lang}`, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForSelector("[data-shot] figure");
  const manifest = {};
  for (const el of await page.$$("[data-shot]")) {
    const id = await el.evaluate(e => e.dataset.shot);
    const target = (await el.$("figure")) || el;
    // Width in CSS pixels and the smallest text a reader needs, so the
    // generator can work out the text size in points once the image is placed.
    manifest[id] = await target.evaluate(f => {
      let min = Infinity;
      for (const e of f.querySelectorAll("*")) {
        if (e.closest("[aria-hidden='true'], .sr-only")) continue;
        const own = [...e.childNodes].some(c => c.nodeType === 3 && c.textContent.trim());
        if (own) min = Math.min(min, parseFloat(getComputedStyle(e).fontSize));
      }
      return { cssW: f.getBoundingClientRect().width, minPx: min === Infinity ? null : min };
    });
    await target.screenshot({ path: `${out}/${id}.png`, omitBackground: true });
    n++;
  }
  writeFileSync(`${out}/manifest.json`, JSON.stringify(manifest, null, 1));
  await page.close();
}
await browser.close();
console.log(`Captured ${n} images in .decks-build/img/`);
