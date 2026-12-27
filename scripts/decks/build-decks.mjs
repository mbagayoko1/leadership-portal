// Builds one presentation per phase and language (8 decks) from the portal's
// own content, so the slides always match the Study Guide:
//   curriculum (src/data.js, src/curriculumFr.js), module guides (src/guides),
//   concept diagrams (captured by render-images.mjs) and the brand (brand/).
// Output: .decks-build/out/*.pptx plus a .json manifest per deck (slide types,
// diagram text sizes) read by qa-decks.py. The decks are uploaded to Google
// Slides and embedded in the Curriculum page (src/decks.js).
// Run: npm run decks (dev server running). Design rules: prompts/presentation-qa.md.
import pptxgen from "pptxgenjs";
import JSZip from "jszip";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";

const ROOT = new URL("../../", import.meta.url).pathname;
const src = p => import(ROOT + "src/" + p);
const GUIDES = { en: (await src("guides/en.js")).default, fr: (await src("guides/fr.js")).default };
const { localizeCurriculum } = await src("curriculumFr.js");
const { STR } = await src("i18n.js");
const { PHASES, firstSentence } = await src("modules/look.js");
const { DIAGRAMS } = await src("diagrams/specs.js");
const { pick } = await src("diagrams/lang.js");
const { BRAND } = await src("brand.js");

// ── Brand ────────────────────────────────────────────────────────────────
const INK = "1C2541", SLATE = "434860", MUTED = "5F6680", HAZE = "F4F5F9", LINE = "DCDFEA";
const MIST = "C6CEE4", GOLD_L = "E3BF63", HIB_DARK = "941C4A", HIB_SOFT = "FCEFF3", WHITE = "FFFFFF";
const HEAD = "Newsreader", BODY = "Public Sans", MONO = "Courier New";
const PH_KEY = { p1: "foundation", p2: "skills", p3: "advanced", p4: "mastery" };
const STRIP = ["8A6418", "34508A", "941C4A", "25624A"];
const ROMAN = { p1: "I", p2: "II", p3: "III", p4: "IV" };
const IMG = ROOT + ".decks-build/img/";
const LOGO_DARK = ROOT + "brand/png/kuma-logo-dark-2000.png";   // 2000×787
const LOGO_COMPACT = ROOT + "brand/png/kuma-logo-compact-600.png"; // 600×237
// Theme colours written into the deck, so editing in PowerPoint or Google
// Slides offers the Kuma palette.
const THEME = {
  dk1: INK, lt1: WHITE, dk2: SLATE, lt2: HAZE,
  accent1: STRIP[0], accent2: STRIP[1], accent3: STRIP[2], accent4: STRIP[3],
  accent5: "E58AA8", accent6: GOLD_L, hlink: STRIP[1], folHlink: MUTED,
};

// ── Slide geometry (16:9 wide, inches) ───────────────────────────────────
const W = 13.333, X0 = 0.6, CW = W - 2 * X0, BOTTOM = 6.72, TITLE_Y = 0.45, TITLE = 30, GAP = 0.3;

// Words the guides do not already provide.
const UI = {
  en: {
    overview: "What this phase covers", practice: "Your daily practice", situation: "Situation",
    steps: (a, b) => `Step by step: steps ${a} to ${b}`, vocabOf: (i, n) => `Vocabulary (${i} of ${n})`,
    cont: "continued", reflect: "Reflect", checkpoint: "Checkpoint", module: "Module", weeks: "weeks",
    next: (r, name) => `Next: Phase ${r}, ${name}`, end: "You have completed the programme",
    modules: n => `${n} modules`, title: (r, name) => `Phase ${r}: ${name}`,
    arcs: "Kuma voice arcs", emblem: n => `Module ${n} emblem`, source: "Source", diagram: "Diagram",
    inModule: "In this module, by slide number",
    map: ["Key concepts", "Worked examples", "Step by step", "Vocabulary", "Daily practice", "Self-check"],
    fonts: "Fonts: this deck uses Newsreader and Public Sans, free from Google Fonts (https://fonts.google.com/specimen/Newsreader and https://fonts.google.com/specimen/Public+Sans). Install them before presenting the PowerPoint file. Google Slides and the PDF already show them.",
  },
  fr: {
    overview: "Ce que couvre cette phase", practice: "Votre pratique quotidienne", situation: "Situation",
    steps: (a, b) => `Étape par étape\u00a0: étapes ${a} à ${b}`, vocabOf: (i, n) => `Vocabulaire (${i} sur ${n})`,
    cont: "suite", reflect: "Réflexion", checkpoint: "Point d'étape", module: "Module", weeks: "semaines",
    next: (r, name) => `Prochaine étape\u00a0: phase ${r}, ${name}`, end: "Vous avez terminé le programme",
    modules: n => `${n} modules`, title: (r, name) => `Phase ${r}\u00a0: ${name}`,
    arcs: "Arcs de la voix Kuma", emblem: n => `Emblème du module ${n}`, source: "Source", diagram: "Schéma",
    inModule: "Dans ce module, par numéro de diapositive",
    map: ["Concepts clés", "Exemples commentés", "Étape par étape", "Vocabulaire", "Pratique quotidienne", "Auto-évaluation"],
    fonts: "Polices\u00a0: cette présentation utilise Newsreader et Public Sans, gratuites sur Google Fonts (https://fonts.google.com/specimen/Newsreader et https://fonts.google.com/specimen/Public+Sans). Installez-les avant de présenter le fichier PowerPoint. Google Slides et le PDF les affichent déjà.",
  },
};

// ── Text measuring (Google Slides never shrinks text, so boxes must fit) ──
// Average glyph width in em, measured on Google Slides' rendering, times a
// 10% slack so the PowerPoint download survives a font swap; line height 1.22.
const EM = { [BODY]: 0.46, [HEAD]: 0.47, [MONO]: 0.61 }, SLACK = 1.1;
function lines(text, size, width, font = BODY) {
  const perLine = Math.max(1, Math.floor(width / (size * EM[font] * SLACK / 72)));
  return String(text).split("\n").reduce((n, p) => {
    // Word wrap: count words that would not fit on the current line.
    let line = 0, count = 1;
    for (const w of p.split(/\s+/)) {
      const len = w.length + (line ? 1 : 0);
      if (line + len > perLine && line) { count++; line = w.length; } else line += len;
    }
    return n + count;
  }, 0);
}
const lh = size => size * 1.22 / 72;
const tall = (text, size, width, font) => lines(text, size, width, font) * lh(size);

// Typographic quotes and apostrophes; the source data keeps plain ones.
const smart = s => String(s)
  .replace(/(^|[\s([«—–-])"/g, "$1\u201C").replace(/"/g, "\u201D")
  .replace(/(^|[\s([—–-])'/g, "$1\u2018").replace(/'/g, "\u2019");

// "**word**" in the guides marks the term in an example sentence.
const runs = (s, opt = {}) => String(s).split(/\*\*(.+?)\*\*/).map((t, i) => ({ text: t, options: { ...opt, bold: i % 2 === 1 || !!opt.bold } })).filter(r => r.text);

// ── Images ───────────────────────────────────────────────────────────────
function pngSize(path) {
  const b = readFileSync(path);
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
}
function fit(path, box) {
  const { w, h } = pngSize(path);
  const s = Math.min(box.w / w, box.h / h);
  return { path, w: w * s, h: h * s };
}

// Splits items into n consecutive pages with the most even heights.
function balance(items, n, height) {
  const pre = [0];
  items.forEach(v => pre.push(pre[pre.length - 1] + height(v)));
  const N = items.length, best = Array.from({ length: n + 1 }, () => Array(N + 1).fill(Infinity)), cut = best.map(r => r.map(() => 0));
  best[0][0] = 0;
  for (let k = 1; k <= n; k++) for (let j = 1; j <= N; j++) for (let i = k - 1; i < j; i++) {
    const v = Math.max(best[k - 1][i], pre[j] - pre[i]);
    if (v < best[k][j]) { best[k][j] = v; cut[k][j] = i; }
  }
  const pages = [];
  for (let k = n, j = N; k > 0; j = cut[k][j], k--) pages.unshift(items.slice(cut[k][j], j));
  return pages;
}

// ── Builders ─────────────────────────────────────────────────────────────
function deck(pk, lang) {
  const t = STR[lang], ui = UI[lang], g = GUIDES[lang];
  const cur = localizeCurriculum(lang).CUR;
  const ph = cur[pk], look = PHASES[PH_KEY[pk]];
  const P = look.ink.slice(1), SOFT = look.soft.slice(1), PLINE = look.line.slice(1);
  // Hibiscus marks mistakes and warnings; Phase III is itself hibiscus, so
  // its warnings take a deeper tint to stay distinct from its own cards.
  const MISS = pk === "p3" ? { ink: "6E1236", fill: "F6DDE6" } : { ink: HIB_DARK, fill: HIB_SOFT };
  const phaseName = t["phase" + pk.slice(1)].replace(/^[─\s]*Phase \d+\s*:\s*/, "");
  const months = ((/\(([^)]*)\)/.exec(ph.name) || [])[1] || "").replace("Months", t.route.months).replace(/(\d)-(\d)/, "$1–$2");
  const modNum = id => id.slice(1);
  const manifest = { kinds: [], diagrams: [] };
  const man = JSON.parse(readFileSync(`${IMG}${lang}/manifest.json`, "utf8"));

  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.title = `${BRAND.name}: ${ui.title(ROMAN[pk], phaseName)}`;
  pres.author = BRAND.name; pres.company = BRAND.name; pres.subject = BRAND.programme[lang];
  pres.theme = { headFontFace: HEAD, bodyFontFace: BODY };
  // Sections must exist before their first slide.
  const sections = new Set();
  const slide = opts => {
    if (!sections.has(opts.sectionTitle)) { pres.addSection({ title: opts.sectionTitle }); sections.add(opts.sectionTitle); }
    manifest.kinds.push(opts.kind);
    const s = pres.addSlide({ masterName: opts.masterName, sectionTitle: opts.sectionTitle });
    s.kumaIndex = manifest.kinds.length;
    return s;
  };

  // Layouts: real title placeholders, so every slide has a title for screen
  // readers, the outline view and the accessibility checkers.
  const titlePh = (x, y, w, h, color, size) => ({ placeholder: { options: { name: "title", type: "title", x, y, w, h, fontFace: HEAD, fontSize: size, bold: true, color, align: "left", valign: "top", margin: 0 }, text: "" } });
  pres.defineSlideMaster({
    title: "KUMA_LIGHT", background: { color: WHITE },
    objects: [{ image: { path: LOGO_COMPACT, x: X0, y: 6.93, w: 1.05, h: 1.05 * 237 / 600, altText: BRAND.name } }, titlePh(X0, TITLE_Y, CW, 1.05, INK, TITLE)],
    slideNumber: { x: 12.1, y: 6.95, w: 0.63, h: 0.3, fontFace: BODY, fontSize: 10, color: MUTED, align: "right" },
  });
  pres.defineSlideMaster({
    title: "KUMA_DARK", background: { color: INK },
    objects: [...STRIP.map((c, i) => ({ rect: { x: i * W / 4, y: 7.38, w: W / 4, h: 0.12, fill: { color: c }, line: { color: c } } })), titlePh(0.75, 3.2, 8.4, 2.0, WHITE, 54)],
  });
  pres.defineSlideMaster({
    title: "KUMA_CLOSE", background: { color: INK },
    objects: [...STRIP.map((c, i) => ({ rect: { x: i * W / 4, y: 7.38, w: W / 4, h: 0.12, fill: { color: c }, line: { color: c } } })), titlePh(0.75, 3.2, 8.4, 2.0, WHITE, 40)],
  });
  pres.defineSlideMaster({
    title: "KUMA_MODULE", background: { color: P },
    objects: [titlePh(X0 + 0.15, 1.45, 8.2, 1.6, WHITE, 44)],
  });

  const fix = v => typeof v === "string" ? smart(v) : v.map(r => ({ ...r, text: smart(r.text) }));
  const text = (s, str, o) => s.addText(fix(str), { fontFace: BODY, color: INK, margin: 0, valign: "top", isTextBox: true, ...o });
  const title = (s, str, size) => s.addText(smart(str), { placeholder: "title", fontFace: HEAD, fontSize: size, bold: true, align: "left" });
  const notes = (s, parts) => s.addNotes(smart(parts.filter(Boolean).join("\n\n")));
  const card = (s, x, y, w, h, fill, line) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill }, line: { color: line || fill, width: 0.75 } });
  const L = s => s + t.mg.c; // "Label: " with the language's colon
  let footer = "";
  // A light content slide with a title; returns the y where content starts.
  function light(section, str, kind) {
    const s = slide({ masterName: "KUMA_LIGHT", sectionTitle: section, kind });
    title(s, str, TITLE);
    text(s, footer, { x: 1.85, y: 6.96, w: 10, h: 0.28, fontSize: 10, color: MUTED, objectName: "Footer" });
    return { s, y: TITLE_Y + tall(str, TITLE, CW, HEAD) + 0.3 };
  }
  // Top of a block of height h placed at the optical centre of the space
  // from y to the bottom: 40% of the spare room above it, 60% below.
  const centre = (y, h) => y + Math.max(0, (BOTTOM - y - h) * 0.4);
  // Label + paragraph(s) stacked; returns the new y.
  const LS = 14;
  function block(s, x, y, w, label, body, o = {}) {
    const bs = o.size || 15;
    text(s, label, { x, y, w, h: lh(LS) + 0.02, fontSize: LS, bold: true, color: o.labelColor || P });
    y += lh(LS) + 0.08;
    const items = Array.isArray(body) ? body : [body];
    const sp = o.space ?? 6;
    const opts = { fontSize: bs, color: o.color || SLATE, paraSpaceAfter: items.length > 1 ? sp : 0 };
    const h = items.reduce((a, it) => a + tall(it.replace(/\*\*/g, ""), bs, w - (o.bullet ? 0.3 : 0)), 0) + (items.length - 1) * sp / 72;
    text(s, items.flatMap((it, i) => runs(it, { ...opts, bullet: o.bullet ? { indent: 15 } : false, breakLine: i < items.length - 1 })), { x, y, w, h, ...opts });
    return y + h;
  }
  const blockH = (w, body, o = {}) => {
    const items = Array.isArray(body) ? body : [body], bs = o.size || 15, sp = o.space ?? 6;
    return lh(LS) + 0.08 + items.reduce((a, it) => a + tall(it.replace(/\*\*/g, ""), bs, w - (o.bullet ? 0.3 : 0)), 0) + (items.length - 1) * sp / 72;
  };

  // 1. Cover
  {
    const s = slide({ masterName: "KUMA_DARK", sectionTitle: ui.title(ROMAN[pk], phaseName), kind: "cover" });
    s.addImage({ path: LOGO_DARK, x: 0.75, y: 0.65, w: 3.4, h: 3.4 * 787 / 2000, altText: `${BRAND.name}. ${BRAND.motto}` });
    text(s, `${t.phaseLabel} ${ROMAN[pk]}`, { x: 0.75, y: 2.7, w: 8, h: 0.45, fontSize: 22, bold: true, color: GOLD_L });
    title(s, phaseName, 54);
    const y = 3.2 + tall(phaseName, 54, 8.4, HEAD) + 0.2;
    text(s, `${months} · ${ui.modules(ph.modules.length)}`, { x: 0.75, y, w: 8, h: 0.45, fontSize: 20, color: MIST });
    text(s, BRAND.programme[lang], { x: 0.75, y: 6.45, w: 8, h: 0.4, fontSize: 16, color: MIST });
    const a = fit(IMG + lang + "/arcs.png", { w: 3.6, h: 4.8 });
    s.addImage({ ...a, x: 9.4 + (3.6 - a.w) / 2, y: 1.0, altText: ui.arcs });
    notes(s, [`${ui.title(ROMAN[pk], phaseName)}. ${months}, ${ui.modules(ph.modules.length)}.`, BRAND.programme[lang]]);
  }

  // 2. Phase overview: the richest card content that fits every card.
  {
    footer = `${t.phaseLabel} ${ROMAN[pk]} · ${phaseName}`;
    const { s, y } = light(ui.title(ROMAN[pk], phaseName), ui.overview, "overview");
    const n = ph.modules.length, w = (CW - GAP * (n - 1)) / n, iw = w - 0.5;
    const levels = [
      m => ({ def: g[m.id].def, out: g[m.id].outcomes }),
      m => ({ def: g[m.id].def, out: null }),
      m => ({ def: firstSentence(g[m.id].def), out: g[m.id].outcomes }),
      m => ({ def: firstSentence(g[m.id].def), out: null }),
    ];
    const head = m => 1.25 + lh(LS) + 0.12 + tall(m.title, 22, iw, HEAD) + 0.15;
    const bodyH = c => tall(c.def, 14, iw) + (c.out ? 0.2 + blockH(iw, c.out, { size: 14, bullet: true }) : 0);
    const room = BOTTOM - y - 0.1;
    const lv = levels.find(f => Math.max(...ph.modules.map(m => head(m) + bodyH(f(m)) + 0.25)) <= room) || levels[3];
    const ch = Math.min(room, Math.max(...ph.modules.map(m => head(m) + bodyH(lv(m)) + 0.25)));
    const y0 = centre(y, ch);
    ph.modules.forEach((m, i) => {
      const x = X0 + i * (w + GAP), c = lv(m);
      card(s, x, y0, w, ch, HAZE);
      card(s, x + 0.25, y0 + 0.25, 0.85, 0.85, SOFT, PLINE);
      s.addImage({ path: `${IMG}${lang}/${m.id}-emblem-ink.png`, x: x + 0.35, y: y0 + 0.35, w: 0.65, h: 0.65, altText: ui.emblem(modNum(m.id)) });
      let yy = y0 + 1.25;
      text(s, `${ui.module} ${modNum(m.id)} · ${m.weeks} ${ui.weeks}`, { x: x + 0.25, y: yy, w: iw, h: lh(LS) + 0.02, fontSize: LS, bold: true, color: P });
      yy += lh(LS) + 0.12;
      const th = tall(m.title, 22, iw, HEAD);
      text(s, m.title, { x: x + 0.25, y: yy, w: iw, h: th, fontFace: HEAD, fontSize: 22, bold: true });
      yy += th + 0.15;
      const dh = tall(c.def, 14, iw);
      text(s, c.def, { x: x + 0.25, y: yy, w: iw, h: dh, fontSize: 14, color: SLATE });
      if (c.out) block(s, x + 0.25, yy + dh + 0.2, iw, t.mg.outcomes.replace(/\s*:\s*$/, ""), c.out, { size: 14, bullet: true, color: INK });
    });
    notes(s, ph.modules.map(m => `${ui.module} ${modNum(m.id)}${t.mg.c}${m.title} (${m.weeks} ${ui.weeks}). ${g[m.id].def}`));
  }

  for (const m of ph.modules) {
    const G = g[m.id], num = modNum(m.id), sec = `${ui.module} ${num}${t.mg.c}${m.title}`;
    footer = `${t.phaseLabel} ${ROMAN[pk]} · ${sec}`;
    const starts = [];

    // Module divider, in the phase colour, with a map of the module.
    const divider = slide({ masterName: "KUMA_MODULE", sectionTitle: sec, kind: "divider" });
    {
      const s = divider;
      text(s, `${ui.module} ${num} · ${m.weeks} ${ui.weeks}`, { x: X0 + 0.15, y: 0.9, w: 8, h: 0.4, fontSize: 18, bold: true, color: WHITE });
      title(s, m.title, 44);
      const th = tall(m.title, 44, 8.2, HEAD);
      let y = 1.45 + th + 0.4;
      text(s, t.mg.what, { x: X0 + 0.15, y, w: 8, h: lh(LS) + 0.02, fontSize: LS, bold: true, color: WHITE });
      y += lh(LS) + 0.12;
      let ds = 18;
      while (ds > 15 && y + tall(G.def, ds, 8.0) > 5.45) ds--;
      text(s, G.def, { x: X0 + 0.15, y, w: 8.0, h: tall(G.def, ds, 8.0), fontSize: ds, color: WHITE });
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 9.3, y: 1.3, w: 3.4, h: 3.4, rectRadius: 0.08, fill: { color: WHITE, transparency: 86 }, line: { color: WHITE, transparency: 70, width: 1 } });
      s.addImage({ path: `${IMG}${lang}/${m.id}-emblem-light.png`, x: 9.65, y: 1.65, w: 2.7, h: 2.7, altText: ui.emblem(num) });
      notes(s, [`${ui.module} ${num}${t.mg.c}${m.title}`, L(t.mg.what) + G.def]);
    }

    // Outcomes
    {
      const { s, y } = light(sec, t.mg.outcomes.replace(/\s*:\s*$/, ""), "outcomes");
      const n = G.outcomes.length, w = (CW - GAP * (n - 1)) / n;
      const h = Math.max(...G.outcomes.map(o => tall(o, 20, w - 0.5))) + 1.55;
      const y0 = centre(y, h);
      G.outcomes.forEach((o, i) => {
        const x = X0 + i * (w + GAP);
        card(s, x, y0, w, h, HAZE);
        s.addShape(pres.shapes.OVAL, { x: x + 0.25, y: y0 + 0.25, w: 0.7, h: 0.7, fill: { color: P }, line: { color: P } });
        text(s, String(i + 1), { x: x + 0.25, y: y0 + 0.25, w: 0.7, h: 0.7, fontFace: HEAD, fontSize: 24, bold: true, color: WHITE, align: "center", valign: "middle" });
        text(s, o, { x: x + 0.25, y: y0 + 1.25, w: w - 0.5, h: tall(o, 20, w - 0.5), fontSize: 20 });
      });
      notes(s, [t.mg.outcomes, ...G.outcomes.map((o, i) => `${i + 1}. ${o}`)]);
    }

    // Key concepts: one slide each, with the concept's diagram. The layout
    // (diagram beside the text, or full width under it) is the one that
    // gives the diagram's smallest text the larger size.
    G.concepts.forEach((c, i) => {
      const { s, y } = light(sec, c.n, "concept");
      if (!i) starts.push(s.kumaIndex);
      const spec = (DIAGRAMS[m.id] || {})["c" + i];
      const credit = c.src ? t.dg.after(c.src) : t.dg.own, CRED = 0.32;
      const shot = v => `${m.id}-c${i}-${v}`;
      const file = v => `${IMG}${lang}/${shot(v)}.png`;
      const ptOf = (v, w) => man[shot(v)] ? man[shot(v)].minPx * w / man[shot(v)].cssW * 72 : 0;
      // Side by side
      const lw = 4.3, sx = X0 + lw + 0.4, sw = W - X0 - sx;
      const missH = w => blockH(w - 0.4, c.miss) + 0.36;
      const leftH = tall(c.d, 17, lw) + 0.3 + blockH(lw, c.why) + (c.miss ? 0.3 + missH(lw) : 0);
      const side = existsSync(file("side")) ? fit(file("side"), { w: sw, h: BOTTOM - y - CRED }) : null;
      // Full width
      const topH = tall(c.d, 17, CW);
      const halfW = (CW - GAP) / 2;
      const botH = Math.max(blockH(halfW, c.why), c.miss ? missH(halfW) : 0);
      const wideBox = { w: CW, h: BOTTOM - y - topH - 0.3 - CRED - 0.3 - botH };
      const wide = wideBox.h > 1.2 && existsSync(file("wide")) ? fit(file("wide"), wideBox) : null;
      const useWide = wide && side && ptOf("wide", wide.w) > ptOf("side", side.w) + 0.5;
      const alt = spec ? `${pick(spec.title, lang)}. ${pick(spec.desc, lang)}` : c.n;
      const missCard = (x, yy, w) => {
        card(s, x, yy, w, missH(w), MISS.fill);
        block(s, x + 0.2, yy + 0.18, w - 0.4, t.mg.miss, c.miss, { labelColor: MISS.ink });
      };
      if (useWide) {
        const total = topH + 0.3 + wide.h + CRED + 0.3 + botH;
        let yy = centre(y, total);
        text(s, c.d, { x: X0, y: yy, w: CW, h: topH, fontSize: 17 });
        yy += topH + 0.3;
        const ix = X0 + (CW - wide.w) / 2;
        s.addImage({ ...wide, x: ix, y: yy, altText: alt });
        text(s, credit, { x: ix, y: yy + wide.h + 0.08, w: wide.w, h: 0.2, fontSize: 10, color: MUTED, objectName: "Caption credit" });
        yy += wide.h + CRED + 0.3;
        block(s, X0, yy, halfW, t.mg.why, c.why);
        if (c.miss) missCard(X0 + halfW + GAP, yy, halfW);
        manifest.diagrams.push({ slide: s.kumaIndex, id: shot("wide"), pt: ptOf("wide", wide.w), layout: "wide" });
      } else {
        const rightH = side ? side.h + CRED : 0, h = Math.max(leftH, rightH);
        const y0 = centre(y, h);
        let yy = y0;
        const dh = tall(c.d, 17, lw);
        text(s, c.d, { x: X0, y: yy, w: lw, h: dh, fontSize: 17 });
        yy += dh + 0.3;
        yy = block(s, X0, yy, lw, t.mg.why, c.why) + 0.3;
        if (c.miss) missCard(X0, yy, lw);
        if (side) {
          const ix = sx + (sw - side.w) / 2, iy = y0 + (h - rightH) / 2;
          s.addImage({ ...side, x: ix, y: iy, altText: alt });
          text(s, credit, { x: ix, y: iy + side.h + 0.08, w: side.w, h: 0.2, fontSize: 10, color: MUTED, objectName: "Caption credit" });
          manifest.diagrams.push({ slide: s.kumaIndex, id: shot("side"), pt: ptOf("side", side.w), layout: "side" });
        }
      }
      notes(s, [c.d, L(t.mg.why) + c.why, c.miss && L(t.mg.miss) + c.miss, spec && L(ui.diagram) + pick(spec.desc, lang), L(ui.source) + credit]);
    });

    // Worked examples
    G.examples.forEach((e, ei) => {
      const cols = [3.55, 4.45, 3.7], gap = 0.2, pad = 0.2;
      const colH = [blockH(cols[0] - 2 * pad, e.first, { size: 14 }), blockH(cols[1] - 2 * pad, e.better, { size: 14 }), blockH(cols[2] - 2 * pad, e.changes, { size: 14, bullet: true })];
      const sceneH = blockH(CW, e.scene);
      const yTitle = TITLE_Y + tall(e.t, TITLE, CW, HEAD) + 0.3;
      const one = yTitle + sceneH + 0.3 + Math.max(...colH) + 2 * pad <= BOTTOM;
      const { s, y } = light(sec, e.t, "example");
      if (!ei) starts.push(s.kumaIndex);
      notes(s, [L(ui.situation) + e.scene, L(t.mg.first) + e.first, L(t.mg.better) + e.better, L(t.mg.changed) + "\n" + e.changes.map(c => "• " + c).join("\n")]);
      if (one) {
        const h = Math.max(...colH) + 2 * pad;
        let yy = centre(y, sceneH + 0.3 + h);
        yy = block(s, X0, yy, CW, ui.situation, e.scene) + 0.3;
        let x = X0;
        [[t.mg.first, e.first, HAZE, SLATE], [t.mg.better, e.better, SOFT, INK]].forEach(([l, b, fill, color], k) => {
          card(s, x, yy, cols[k], h, fill);
          block(s, x + pad, yy + pad, cols[k] - 2 * pad, l, b, { size: 14, color });
          x += cols[k] + gap;
        });
        card(s, x, yy, cols[2], h, WHITE, LINE);
        block(s, x + pad, yy + pad, cols[2] - 2 * pad, t.mg.changed, e.changes, { size: 14, bullet: true });
      } else {
        // Too long for one slide: the two versions here, what changed next.
        const w2 = (CW - gap) / 2;
        const h = Math.max(blockH(w2 - 2 * pad, e.first, { size: 14 }), blockH(w2 - 2 * pad, e.better, { size: 14 })) + 2 * pad;
        let yy = centre(y, sceneH + 0.3 + h);
        yy = block(s, X0, yy, CW, ui.situation, e.scene) + 0.3;
        card(s, X0, yy, w2, h, HAZE);
        block(s, X0 + pad, yy + pad, w2 - 2 * pad, t.mg.first, e.first, { size: 14 });
        card(s, X0 + w2 + gap, yy, w2, h, SOFT);
        block(s, X0 + w2 + gap + pad, yy + pad, w2 - 2 * pad, t.mg.better, e.better, { size: 14, color: INK });
        const n2 = light(sec, `${e.t} (${ui.cont})`, "example");
        notes(n2.s, [L(t.mg.changed) + "\n" + e.changes.map(c => "• " + c).join("\n")]);
        const cw = (CW - GAP) / 2, ch = Math.max(...e.changes.map(c => tall(c, 18, cw - 2 * pad))) + 2 * pad;
        const y2 = centre(n2.y, lh(LS) + 0.2 + 2 * ch + GAP);
        text(n2.s, t.mg.changed, { x: X0, y: y2, w: CW, h: lh(LS) + 0.02, fontSize: LS, bold: true, color: P });
        e.changes.forEach((c, k) => {
          const x = X0 + (k % 2) * (cw + GAP), yk = y2 + lh(LS) + 0.2 + Math.floor(k / 2) * (ch + GAP);
          card(n2.s, x, yk, cw, ch, HAZE);
          text(n2.s, c, { x: x + pad, y: yk + pad, w: cw - 2 * pad, h: ch - 2 * pad, fontSize: 18 });
        });
      }
    });

    // Step by step, three steps per slide (two when three don't fit), rows
    // aligned across the cards.
    const stepRows = (part, per) => {
      // The number sits beside the step's name, not above it.
      const iw = (CW - GAP * (per - 1)) / per - 0.5;
      const r = {
        doH: Math.max(...part.map(p => tall(p.do, 18, iw - 0.7, HEAD))), howH: Math.max(...part.map(p => tall(p.how, 15, iw))),
        timeH: Math.max(...part.map(p => blockH(iw, p.time))), doneH: Math.max(...part.map(p => blockH(iw, p.done))), iw,
      };
      r.top = Math.max(0.55, r.doH + 0.1);
      return { ...r, h: 0.25 + r.top + 0.2 + r.howH + 0.3 + r.timeH + 0.2 + r.doneH + 0.3 };
    };
    const stepRoom = BOTTOM - (TITLE_Y + tall(ui.steps(4, 6), TITLE, CW, HEAD) + 0.3);
    let per = 3;
    for (let a = 0; a < G.steps.length; a += 3) if (stepRows(G.steps.slice(a, a + 3), 3).h > stepRoom) per = 2;
    for (let a = 0; a < G.steps.length; a += per) {
      const part = G.steps.slice(a, a + per);
      const { s, y } = light(sec, ui.steps(a + 1, a + part.length), "steps");
      if (!a) starts.push(s.kumaIndex);
      const w = (CW - GAP * (per - 1)) / per;
      const { iw, doH, howH, timeH, top, h } = stepRows(part, per);
      const y0 = centre(y, h);
      part.forEach((st, k) => {
        const x = X0 + k * (w + GAP);
        card(s, x, y0, w, h, HAZE);
        s.addShape(pres.shapes.OVAL, { x: x + 0.25, y: y0 + 0.25, w: 0.55, h: 0.55, fill: { color: P }, line: { color: P } });
        text(s, String(a + k + 1), { x: x + 0.25, y: y0 + 0.25, w: 0.55, h: 0.55, fontFace: HEAD, fontSize: 20, bold: true, color: WHITE, align: "center", valign: "middle" });
        text(s, st.do, { x: x + 0.95, y: y0 + 0.25 + (tall(st.do, 18, iw - 0.7, HEAD) > lh(18) ? 0 : 0.12), w: iw - 0.7, h: doH, fontFace: HEAD, fontSize: 18, bold: true });
        let yy = y0 + 0.25 + top + 0.2;
        text(s, st.how, { x: x + 0.25, y: yy, w: iw, h: howH, fontSize: 15, color: SLATE });
        yy += howH + 0.3;
        block(s, x + 0.25, yy, iw, t.mg.time, st.time, { color: INK });
        block(s, x + 0.25, yy + timeH + 0.2, iw, t.mg.done, st.done, { color: INK });
      });
      notes(s, part.map((st, k) => `${a + k + 1}. ${st.do}\n${st.how}\n${L(t.mg.time) + st.time}\n${L(t.mg.done) + st.done}`));
    }

    // Vocabulary, spread evenly over as few slides as needed.
    {
      const tw = 3.0, cw2 = CW - tw - 0.3;
      const rowH = v => Math.max(tall(v.w, 18, tw, HEAD), tall(v.d, 15, cw2) + 0.05 + tall(v.ex.replace(/\*\*/g, ""), 14, cw2) + (v.warn ? 0.06 + tall(L(t.mg.warn) + v.warn, 14, cw2) : 0)) + 0.35;
      const room = BOTTOM - (TITLE_Y + tall(ui.vocabOf(1, 3), TITLE, CW, HEAD) + 0.3);
      let n = 1, used = 0;
      for (const v of G.vocab) { if (used && used + rowH(v) > room) { n++; used = 0; } used += rowH(v); }
      const pages = balance(G.vocab, n, rowH);
      pages.forEach((list, pi) => {
        const { s, y } = light(sec, pages.length > 1 ? ui.vocabOf(pi + 1, pages.length) : t.mg.vocab, "vocab");
        if (!pi) starts.push(s.kumaIndex);
        let yy = centre(y, list.reduce((a, v) => a + rowH(v), 0) - 0.35);
        list.forEach((v, k) => {
          if (k) s.addShape(pres.shapes.LINE, { x: X0, y: yy - 0.18, w: CW, h: 0, line: { color: LINE, width: 0.75 } });
          text(s, v.w, { x: X0, y: yy, w: tw, h: tall(v.w, 18, tw, HEAD), fontFace: HEAD, fontSize: 18, bold: true, color: P });
          let y2 = yy;
          const dh = tall(v.d, 15, cw2);
          text(s, v.d, { x: X0 + tw + 0.3, y: y2, w: cw2, h: dh, fontSize: 15 });
          y2 += dh + 0.05;
          const eh = tall(v.ex.replace(/\*\*/g, ""), 14, cw2);
          text(s, runs(v.ex, { fontSize: 14, color: SLATE, italic: true }), { x: X0 + tw + 0.3, y: y2, w: cw2, h: eh, fontSize: 14, color: SLATE });
          y2 += eh + 0.06;
          if (v.warn) {
            const wh = tall(L(t.mg.warn) + v.warn, 14, cw2);
            text(s, [{ text: L(t.mg.warn), options: { bold: true, color: MISS.ink } }, { text: v.warn, options: { color: SLATE } }], { x: X0 + tw + 0.3, y: y2, w: cw2, h: wh, fontSize: 14 });
          }
          yy += rowH(v);
        });
        notes(s, list.map(v => `${v.w}${t.mg.c}${v.d}\n${L(t.mg.vocabEx) + v.ex.replace(/\*\*/g, "")}${v.warn ? "\n" + L(t.mg.warn) + v.warn : ""}`));
      });
    }

    // Daily practice (curriculum)
    {
      const { s, y } = light(sec, ui.practice, "practice");
      starts.push(s.kumaIndex);
      const w = (CW - 2 * GAP) / 3, iw = w - 0.5;
      const lists = [[t.dailyTasks, m.dt], [t.vocalTraining, m.ve], [t.readingsLabel, m.rd.map(r => r.c ? `${r.t} (${r.c})` : r.t)]];
      const colH = Math.max(...lists.map(([, items]) => blockH(iw, items, { size: 16, bullet: true, space: 8 }))) + 0.5;
      const cpH = tall(t.checkpointLabel + " " + m.cp, 17, CW - 0.5) + 0.44;
      const y0 = centre(y, colH + GAP + cpH);
      lists.forEach(([l, items], k) => {
        const x = X0 + k * (w + GAP);
        card(s, x, y0, w, colH, HAZE);
        block(s, x + 0.25, y0 + 0.25, iw, l, items, { size: 16, bullet: true, color: INK, space: 8 });
      });
      card(s, X0, y0 + colH + GAP, CW, cpH, SOFT);
      text(s, [{ text: t.checkpointLabel + " ", options: { bold: true, color: P } }, { text: m.cp, options: { color: INK } }], { x: X0 + 0.25, y: y0 + colH + GAP + 0.22, w: CW - 0.5, h: cpH - 0.44, fontSize: 17 });
      notes(s, [t.checkpointLabel + " " + m.cp, L(t.readingsLabel) + m.rd.map(r => r.c ? `${r.t} (${r.c})` : r.t).join("; ")]);
    }

    // Template to copy
    {
      const { s, y } = light(sec, t.mg.template, "template");
      const rowsT = G.template.split("\n"), longest = Math.max(...rowsT.map(l => l.length));
      let size = 18;
      while (size > 12 && (longest * size * EM[MONO] * SLACK / 72 > CW - 0.6 || rowsT.length * lh(size) > BOTTOM - y - 0.5)) size--;
      const h = rowsT.length * lh(size) + 0.5, y0 = centre(y, h);
      card(s, X0, y0, CW, h, HAZE, LINE);
      // A blank line keeps the template's size only if it holds a character.
      text(s, rowsT.map(l => l || "\u00a0").join("\n"), { x: X0 + 0.3, y: y0 + 0.25, w: CW - 0.6, h: h - 0.5, fontFace: MONO, fontSize: size, color: INK });
      notes(s, [t.mg.template, G.template]);
    }

    // Self-check
    {
      const { s, y } = light(sec, t.mg.self, "self");
      starts.push(s.kumaIndex);
      const lw = 7.0, rx = X0 + lw + 0.4, rw = CW - lw - 0.4;
      const qs = G.reflect.map((r, i) => `${i + 1}. ${r}`);
      const qH = blockH(lw, qs, { size: 20, space: 14 });
      const cH = lh(LS) + 0.12 + tall(G.checkpoint, 20, rw - 0.6) + 0.6;
      const h = Math.max(qH, cH), y0 = centre(y, h);
      block(s, X0, y0, lw, ui.reflect, qs, { size: 20, color: INK, space: 14 });
      card(s, rx, y0, rw, h, P);
      text(s, ui.checkpoint, { x: rx + 0.3, y: y0 + 0.3, w: rw - 0.6, h: lh(LS) + 0.02, fontSize: LS, bold: true, color: WHITE });
      text(s, G.checkpoint, { x: rx + 0.3, y: y0 + 0.3 + lh(LS) + 0.12, w: rw - 0.6, h: tall(G.checkpoint, 20, rw - 0.6), fontSize: 20, color: WHITE });
      notes(s, [ui.reflect, ...qs, L(ui.checkpoint) + G.checkpoint]);
    }

    // The module map on the divider, now that the slide numbers are known.
    {
      const y = 5.75, cw = CW / ui.map.length;
      text(divider, ui.inModule, { x: X0 + 0.15, y, w: CW, h: lh(LS) + 0.02, fontSize: LS, bold: true, color: WHITE });
      ui.map.forEach((label, k) => {
        const x = X0 + 0.15 + k * cw;
        text(divider, String(starts[k]), { x, y: y + 0.35, w: cw - 0.2, h: lh(22), fontFace: HEAD, fontSize: 22, bold: true, color: WHITE });
        text(divider, label, { x, y: y + 0.35 + lh(22), w: cw - 0.2, h: tall(label, 14, cw - 0.2), fontSize: 14, color: WHITE });
      });
    }
  }

  // Closing
  {
    const s = slide({ masterName: "KUMA_CLOSE", sectionTitle: "Conclusion", kind: "closing" });
    s.addImage({ path: LOGO_DARK, x: 0.75, y: 0.65, w: 3.4, h: 3.4 * 787 / 2000, altText: `${BRAND.name}. ${BRAND.motto}` });
    const keys = Object.keys(cur), nk = keys[keys.indexOf(pk) + 1];
    const line = nk ? ui.next(ROMAN[nk], t["phase" + nk.slice(1)].replace(/^[─\s]*Phase \d+\s*:\s*/, "")) : ui.end;
    title(s, line, 40);
    text(s, lang === "fr" ? BRAND.mottoFr : BRAND.motto, { x: 0.75, y: 3.2 + tall(line, 40, 8.4, HEAD) + 0.25, w: 8.4, h: 0.5, fontFace: HEAD, fontSize: 22, color: GOLD_L });
    text(s, BRAND.programme[lang], { x: 0.75, y: 6.45, w: 8, h: 0.4, fontSize: 16, color: MIST });
    const a = fit(IMG + lang + "/arcs.png", { w: 3.6, h: 4.8 });
    s.addImage({ ...a, x: 9.4 + (3.6 - a.w) / 2, y: 1.0, altText: ui.arcs });
    notes(s, [line, ui.fonts]);
  }
  return { pres, manifest };
}

// pptxgenjs cannot write theme colours: put the Kuma palette in the theme.
async function applyTheme(file) {
  const zip = await JSZip.loadAsync(readFileSync(file));
  const path = Object.keys(zip.files).find(f => /^ppt\/theme\/theme\d+\.xml$/.test(f));
  let xml = await zip.file(path).async("string");
  for (const [k, v] of Object.entries(THEME)) {
    xml = xml.replace(new RegExp(`<a:${k}>[\\s\\S]*?</a:${k}>`), `<a:${k}><a:srgbClr val="${v}"/></a:${k}>`);
  }
  xml = xml.replace(/<a:clrScheme name="[^"]*">/, '<a:clrScheme name="Kuma Institute">');
  zip.file(path, xml);
  writeFileSync(file, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
}

mkdirSync(ROOT + ".decks-build/out", { recursive: true });
const only = process.argv[2]; // e.g. "p1-en" to build one deck
for (const pk of ["p1", "p2", "p3", "p4"]) for (const lang of ["en", "fr"]) {
  if (only && only !== `${pk}-${lang}`) continue;
  const { pres, manifest } = deck(pk, lang);
  const file = `${ROOT}.decks-build/out/kuma-phase-${pk.slice(1)}-${lang}.pptx`;
  await pres.writeFile({ fileName: file });
  await applyTheme(file);
  // Folder entries in the zip stop some cloud services from opening the file.
  try { execFileSync("zip", ["-dq", file, "*/"]); } catch { /* none to remove */ }
  writeFileSync(file.replace(/\.pptx$/, ".json"), JSON.stringify(manifest));
  console.log(`${file.split("/").pop()}: ${pres.slides.length} slides`);
}
