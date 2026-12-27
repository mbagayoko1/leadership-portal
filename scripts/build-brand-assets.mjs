// Exports the Kuma Institute logo files (brand/*.svg) to PNG, with the brand
// fonts loaded, into brand/png/, and the touch icon into public/.
// Needs Google Chrome (set CHROME_PATH if it is not in /Applications) and a
// network connection for the fonts. Run: npm run brand:png
import puppeteer from "puppeteer-core";
import fs from "fs";

const CHROME = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const dir = new URL("../brand/", import.meta.url), out = new URL("png/", dir);
fs.mkdirSync(out, { recursive: true });
const FONTS = '<link href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400..700&family=Public+Sans:wght@400;500;600&display=block" rel="stylesheet">';

// [svg file, output name, width in px, background ("" = transparent)]
const JOBS = [
  ["kuma-logo.svg", "kuma-logo-2000.png", 2000, ""],
  ["kuma-logo.svg", "kuma-logo-600.png", 600, ""],
  ["kuma-logo-dark.svg", "kuma-logo-dark-2000.png", 2000, ""],
  ["kuma-logo-stacked.svg", "kuma-logo-stacked-1200.png", 1200, ""],
  ["kuma-logo-compact.svg", "kuma-logo-compact-600.png", 600, ""],
  ["kuma-logo-compact-dark.svg", "kuma-logo-compact-dark-600.png", 600, ""],
  ["kuma-mark.svg", "kuma-mark-1024.png", 1024, ""],
  ["kuma-mark-dark.svg", "kuma-mark-dark-1024.png", 1024, ""],
  ["kuma-app-icon.svg", "kuma-app-icon-1024.png", 1024, ""],
  ["kuma-app-icon.svg", "kuma-app-icon-512.png", 512, ""],
  ["kuma-app-icon.svg", "kuma-avatar-400.png", 400, ""],
  ["kuma-mark.svg", "kuma-favicon-32.png", 32, ""],
  ["kuma-app-icon.svg", "../../public/apple-touch-icon.png", 180, ""]
];

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage();
for (const [file, name, width, bg] of JOBS) {
  const svg = fs.readFileSync(new URL(file, dir), "utf8").replace(/<!--[\s\S]*?-->/g, "");
  const [, w, h] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  const height = Math.round(width * h / w);
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.setContent(`<!doctype html><html><head>${FONTS}<style>html,body{margin:0;background:${bg || "transparent"}}svg{display:block;width:${width}px;height:${height}px}</style></head><body>${svg}</body></html>`, { waitUntil: "load", timeout: 60000 });
  await page.evaluate(async () => { await document.fonts.load("600 40px Newsreader"); await document.fonts.load("500 12px Newsreader"); await document.fonts.load("500 14px 'Public Sans'"); await document.fonts.ready; });
  await page.screenshot({ path: new URL(name, out).pathname, omitBackground: !bg, clip: { x: 0, y: 0, width, height } });
}
await browser.close();
console.log("Wrote " + JOBS.length + " PNG files to brand/png/ and public/apple-touch-icon.png");
