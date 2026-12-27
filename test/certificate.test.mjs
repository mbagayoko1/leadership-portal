// Unit checks for the certificate (prompts/certificate-design.md). Run: npm run test:certificate
import fs from "fs";
const { checkChar, makeId, sampleId, checkId, normaliseId } = await import("../src/certificate/ids.js");
const { rosette, field, hash } = await import("../src/certificate/guilloche.js");
const { fitName } = await import("../src/certificate/layout.js");
const { CERT_TEXT } = await import("../src/certificate/text.js");
const { COURSES, WEEKS, HOURS_PER_WEEK, CERT, PROGRAMME } = await import("../src/catalogue/config.js");
const { SM, CI } = await import("../src/data.js");
const { FR_TITLES } = await import("../src/curriculumFr.js");
const { LOOK, PHASES, phaseOf } = await import("../src/modules/look.js");
const { STR } = await import("../src/i18n.js");
let pass = 0, fail = 0; const ok = (n, c, x = "") => { c ? pass++ : (fail++, console.log("FAIL", n, x)); };

// IDs
const A = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
ok("format", /^KUMA-2026-M3-00017-[0-9A-Z]$/.test(makeId(2026, "m3", 17)), makeId(2026, "m3", 17));
ok("sample id", sampleId(2026, "m3") === "KUMA-2026-M3-SAMPLE" && checkId("kuma-2026-m3-sample") === "sample");
ok("programme sample id", checkId(sampleId(2026, "PRG")) === "sample");
ok("normalise", normaliseId("  kuma-2026-m3 -00017-0 ") === "KUMA-2026-M3-00017-0");
ok("garbage is invalid", ["", "hello", "KUMA-2026-M3-17", "KUMA-2026-M3-00017"].every(x => checkId(x) === "invalid"));
let singles = 0, singleMiss = 0, swaps = 0, swapMiss = 0;
for (let n = 0; n < 200; n++) {
  const id = makeId(2026, ["m1", "m10", "vocal", "prg"][n % 4], n * 53);
  ok("valid " + id, checkId(id) === "valid");
  for (let i = 0; i < id.length; i++) {
    if (id[i] === "-") continue;
    for (const c of A) if (c !== id[i]) { singles++; if (checkId(id.slice(0, i) + c + id.slice(i + 1)) === "valid") singleMiss++; }
  }
  const ch = [...id];
  for (let i = 0; i < ch.length - 1; i++) {
    const j = ch[i + 1] === "-" ? i + 2 : i + 1;
    if (ch[i] === "-" || !ch[j] || ch[i] === ch[j]) continue;
    const c = [...ch]; [c[i], c[j]] = [c[j], c[i]]; swaps++;
    if (checkId(c.join("")) === "valid") swapMiss++;
  }
}
ok("every single wrong character is caught (" + singles + ")", singleMiss === 0, singleMiss);
ok("every swap of neighbours is caught (" + swaps + ")", swapMiss === 0, swapMiss);
ok("check character is from the alphabet", A.includes(checkChar("KUMA-2026-M3-00017")));

// Rosette: same ID, same drawing; different IDs, different drawings
const r1 = JSON.stringify(rosette("KUMA-2026-M3-00017-0")), r2 = JSON.stringify(rosette("KUMA-2026-M3-00017-0"));
ok("rosette is stable", r1 === r2);
const many = new Set(Array.from({ length: 50 }, (_, n) => JSON.stringify(rosette(makeId(2026, "m3", n)))));
ok("rosettes differ by ID", many.size === 50, many.size);
ok("rosette stays in its box", rosette("x").every(p => p.d.match(/-?\d+(\.\d+)?/g).map(Number).every(v => v >= -0.5 && v <= 56.5)));
ok("field is stable", JSON.stringify(field("a")) === JSON.stringify(field("a")) && JSON.stringify(field("a")) !== JSON.stringify(field("b")));
ok("hash is 32-bit", hash("abc") >>> 0 === hash("abc") && hash("abc") !== hash("abd"));

// Name fitting (rough measure: half an em per character)
const measure = t => t.length * 0.5;
const opts = { maxWidth: 64, max: 5.4, min: 3.2 };
const short = fitName("Ana", measure, opts);
ok("short name: one line at the largest size", short.lines.length === 1 && short.size === 5.4);
const mid = fitName("Aminata Diallo-Traoré", measure, opts);
ok("usual name: one line", mid.lines.length === 1 && mid.size * measure("Aminata Diallo-Traoré") <= 64.001);
for (const n of ["Marie-Christine Ouédraogo-Kaboré", "Oluwaseun Adebayo-Okonkwo Nnamdi", "Oluwaseun Adebayo-Okonkwo Nnamdi Ouédraogo-Kaboré Diallo Ba"]) {
  const f = fitName(n, measure, opts);
  ok("fits: " + n, f.size >= 3.2 && f.lines.every(l => l.length > 0) && (f.lines.length === 1 ? f.size * measure(n) <= 64.001 : f.size === Math.max(3.2, Math.min(5.4, 64 / Math.max(...f.lines.map(measure))))), JSON.stringify(f));
  ok("nothing lost: " + n, f.lines.join(" ") === n);
}
ok("60-character name splits in two", fitName("A".repeat(29) + " " + "B".repeat(30), measure, opts).lines.length === 2);
ok("one long word stays whole", fitName("X".repeat(80), measure, opts).lines.length === 1);

// Every course can be printed
const emblems = new Set([...fs.readFileSync(new URL("../src/modules/Emblem.jsx", import.meta.url), "utf8").matchAll(/^  (\w+): </gm)].map(m => m[1]));
for (const id of COURSES) {
  const m = [...SM, ...CI].find(x => x.id === id);
  ok(id + " has an English title", m && m.title);
  ok(id + " has a French title", FR_TITLES[id]);
  ok(id + " has a phase", PHASES[phaseOf(id) && LOOK[id].phase]);
  ok(id + " has a drawn emblem", emblems.has(LOOK[id].emblem));
  ok(id + " has hours", WEEKS[id] * HOURS_PER_WEEK > 0);
}
ok("programme modules are courses", PROGRAMME.every(id => COURSES.includes(id)));
ok("programme hours from the data", PROGRAMME.reduce((n, id) => n + WEEKS[id] * HOURS_PER_WEEK, 0) === 68);

// Wording and settings
ok("certificate text in both languages", Object.keys(CERT_TEXT.en).join() === Object.keys(CERT_TEXT.fr).join());
ok("no middle dot on the paper", !JSON.stringify(CERT_TEXT).includes("·"));
ok("not claimed as accredited", /not an academic credit or an accredited/.test(CERT_TEXT.en.footer) && /ni qualification accréditée/.test(CERT_TEXT.fr.footer));
ok("signatory placeholders", CERT_TEXT.en.sigPh.length === CERT.signatories.length);
ok("verification address", CERT.verifyBase.startsWith("https://") && CERT.verifyBase.endsWith("?verify="));
ok("no logo by default", CERT.logo === "");
for (const l of ["en", "fr"]) for (const k of ["verifySample", "verifyInvalid", "verifyPending", "verifyTitle", "sampleProgramme", "enFirst", "frFirst"]) ok(l + " label " + k, typeof STR[l].cat[k] === "string" && STR[l].cat[k].length > 0);

console.log(`certificate: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
