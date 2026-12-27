// Prints the sample certificates to PDF, and a grayscale PNG of each, so the
// design can be checked on paper (prompts/certificate-design.md, section 5).
// Needs the dev server (npm run dev, or BASE=<url>) and Google Chrome (set
// CHROME_PATH if it is not in /Applications). Output: docs/certificate-samples/
// (git-ignored).
import puppeteer from "puppeteer-core";
import fs from "fs";

const CHROME = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const BASE = process.env.BASE || "http://localhost:3005/";
const OUT = new URL("../docs/certificate-samples/", import.meta.url);
fs.mkdirSync(OUT, { recursive: true });

const SAMPLES = ["M1", "M3", "M6", "M9", "VOCAL", "PRG"];
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 900 });
const clickText = async text => {
  const ok = await page.evaluate(t => { const b = [...document.querySelectorAll("button")].find(x => x.textContent.trim() === t); if (b) b.click(); return !!b; }, text);
  if (!ok) throw new Error("No button: " + text);
};
const done = [];
for (const s of SAMPLES) {
  for (const first of ["en", "fr"]) {
    await page.goto(BASE + "?verify=KUMA-2026-" + s + "-SAMPLE", { waitUntil: "networkidle0" });
    await clickText("See the sample certificate");
    await page.waitForSelector(".cert-page svg path");
    if (first === "fr") await clickText("French first");
    await page.evaluate(() => document.fonts.ready);
    await new Promise(r => setTimeout(r, 300));
    const name = `certificate-${s.toLowerCase()}-${first}`;
    await page.pdf({ path: new URL(name + ".pdf", OUT).pathname, preferCSSPageSize: true, printBackground: true });
    // Grayscale, at A4 width (300 dpi would be 3508 px; 2x of 96 dpi is enough to read).
    await page.emulateMediaType("print");
    await page.setViewport({ width: 1123, height: 794, deviceScaleFactor: 2 });
    await page.addStyleTag({ content: "html { filter: grayscale(1); }" });
    await (await page.$(".cert-page")).screenshot({ path: new URL(name + "-gray.png", OUT).pathname });
    await page.emulateMediaType(null);
    await page.setViewport({ width: 1280, height: 900 });
    done.push(name);
  }
}
await browser.close();
console.log("Wrote " + done.length + " PDFs and grayscale PNGs to docs/certificate-samples/");
