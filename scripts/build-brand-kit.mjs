// Exports the Kuma Institute brand kit samples (brand/kit/templates/*.html)
// to PNG and PDF in brand/kit/out/: letterhead, business card, website,
// social media, slides, email signature and roll-up banner.
// Needs Google Chrome (set CHROME_PATH if it is not in /Applications) and a
// network connection for the fonts. Run: npm run brand:kit
import puppeteer from "puppeteer-core";
import fs from "fs";

const CHROME = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const tpl = new URL("../brand/kit/templates/", import.meta.url), out = new URL("../brand/kit/out/", import.meta.url);
fs.mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage();

async function open(file, width, height, scale = 1) {
  await page.setViewport({ width, height, deviceScaleFactor: scale });
  await page.goto(new URL(file, tpl).href, { waitUntil: "load", timeout: 60000 });
  await page.evaluate(async () => {
    await document.fonts.load("600 40px Newsreader"); await document.fonts.load("500 16px 'Public Sans'");
    await document.fonts.ready;
    await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
  });
}
const shot = async (id, name) => (await page.$("#" + id)).screenshot({ path: new URL(name, out).pathname });
const files = [];

// Letterhead: print-ready A4 PDF and a preview
await open("letterhead.html", 794, 1123, 1.5625);
await page.pdf({ path: new URL("kuma-letterhead.pdf", out).pathname, format: "A4", printBackground: true, preferCSSPageSize: true });
await page.screenshot({ path: new URL("kuma-letterhead.png", out).pathname });
files.push("kuma-letterhead.pdf", "kuma-letterhead.png");

// Business card, front and back, 85 × 55 mm at about 300 dpi
await open("business-card.html", 1020, 1400);
await shot("front", "kuma-business-card-front.png"); await shot("back", "kuma-business-card-back.png");
files.push("kuma-business-card-front.png", "kuma-business-card-back.png");

// Website homepage, desktop and phone
await open("website-home.html", 1440, 900);
await page.screenshot({ path: new URL("kuma-website-desktop.png", out).pathname, fullPage: true });
await open("website-home.html", 390, 844, 2);
await page.screenshot({ path: new URL("kuma-website-mobile.png", out).pathname, fullPage: true });
files.push("kuma-website-desktop.png", "kuma-website-mobile.png");

// Social media
await open("social.html", 1700, 1000);
for (const id of ["linkedin-banner", "post-link", "insta-vision", "insta-value", "insta-programme", "story", "youtube"]) {
  await shot(id, "kuma-social-" + id + ".png"); files.push("kuma-social-" + id + ".png");
}

// Slides, roll-up banner, and the email signature at double size
await open("print-and-slides.html", 2000, 1100);
for (const id of ["slide-title", "slide-content", "rollup-banner"]) { await shot(id, "kuma-" + id + ".png"); files.push("kuma-" + id + ".png"); }
await open("print-and-slides.html", 2000, 1100, 2);
await shot("email-signature", "kuma-email-signature.png"); files.push("kuma-email-signature.png");

await browser.close();
console.log("Wrote " + files.length + " files to brand/kit/out/");
