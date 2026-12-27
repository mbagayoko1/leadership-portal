// Unit checks for the concept diagrams (prompts/module-diagrams.md). Run: npm run test:diagrams
const T = await import("../src/diagrams/types.js");
const { L, pick, frTypo } = await import("../src/diagrams/lang.js");
const { DIAGRAMS } = await import("../src/diagrams/specs.js");
const { DIAGRAM_COUNTS } = await import("../src/diagrams/counts.js");
const EN = (await import("../src/guides/en.js")).default;
const FR = (await import("../src/guides/fr.js")).default;
const { GUIDE_IDS } = await import("../src/guides/ids.js");
let pass = 0, fail = 0; const ok = (n, c, x = "") => { c ? pass++ : (fail++, console.log("FAIL", n, x)); };

// Language helpers
ok("L adds French spacing", L("A: b", "A : b ; « c » ?").fr === "A\u00a0: b\u202f; «\u202fc\u202f»\u202f?");
ok("L leaves English alone", L("A : b", "x").en === "A : b");
ok("frTypo is idempotent", frTypo(frTypo("a : b ?")) === frTypo("a : b ?"));
ok("pick the interface language", pick(L("Open", "Ouvert"), "fr") === "Ouvert" && pick(L("Open", "Ouvert"), "en") === "Open");
ok("pick keeps plain strings", pick("ship", "fr") === "ship");
ok("pick per-language arrays", pick({ en: [1], fr: [2] }, "fr")[0] === 2);

// Validation catches mistakes
const g = { m1: { concepts: [{}, {}] } };
const good = { type: "flow", title: L("T", "T"), desc: L("D", "D"), steps: [{ k: "1", t: L("A", "A") }] };
ok("valid spec passes", T.validateDiagrams({ m1: { c0: good } }, g, ["m1"]).length === 0);
ok("unknown module", T.validateDiagrams({ zz: { c0: good } }, g, ["m1"]).some(x => /unknown module/.test(x)));
ok("concept out of range", T.validateDiagrams({ m1: { c5: good } }, g, ["m1"]).some(x => /no such concept/.test(x)));
ok("unknown type", T.validateDiagrams({ m1: { c0: { ...good, type: "pie" } } }, g, ["m1"]).some(x => /unknown type/.test(x)));
ok("missing field", T.validateDiagrams({ m1: { c0: { type: "grid", title: good.title, desc: good.desc } } }, g, ["m1"]).some(x => /missing cells/.test(x)));
ok("missing French", T.validateDiagrams({ m1: { c0: { ...good, title: { en: "T", fr: "" } } } }, g, ["m1"]).some(x => /English and French/.test(x)));
ok("too long", T.validateDiagrams({ m1: { c0: { ...good, steps: [{ t: L("x".repeat(60), "y") }] } } }, g, ["m1"]).some(x => /too long/.test(x)));
ok("missing list", T.missingDiagrams({ m1: { c0: good } }, g, ["m1"]).join() === "m1,c1");

// The real specs
ok("every spec is valid", T.validateDiagrams(DIAGRAMS, EN, GUIDE_IDS).length === 0, T.validateDiagrams(DIAGRAMS, EN, GUIDE_IDS).slice(0, 3).join(" | "));
ok("every concept has a diagram", T.missingDiagrams(DIAGRAMS, EN, GUIDE_IDS).length === 0, T.missingDiagrams(DIAGRAMS, EN, GUIDE_IDS).join(" "));
const total = Object.values(DIAGRAMS).reduce((n, m) => n + Object.keys(m).length, 0);
ok("72 diagrams", total === 72, total);
ok("catalogue counts match", GUIDE_IDS.every(id => DIAGRAM_COUNTS[id] === Object.keys(DIAGRAMS[id] || {}).length));
ok("French guide has the same concepts", GUIDE_IDS.every(id => FR[id].concepts.length === EN[id].concepts.length));
ok("Johari window is a 2x2 grid", DIAGRAMS.m1.c1.type === "grid" && DIAGRAMS.m1.c1.cells.length === 4 && DIAGRAMS.m1.c1.cols.length === 2);
ok("grids have four cells", Object.values(DIAGRAMS).flatMap(m => Object.values(m)).filter(s => s.type === "grid").every(s => s.cells.length === 4));
ok("highlights point at a real part", Object.values(DIAGRAMS).flatMap(m => Object.values(m)).every(s => s.highlight == null || typeof s.highlight === "string" || (s.cells || s.steps || s.items || s.points || [])[s.highlight]));
ok("example words keep their language", DIAGRAMS.eng.c1.langA === "en" && DIAGRAMS.fra.c1.langA === "fr" && DIAGRAMS.eng.c2.lang === "en");
ok("no middle-dot forms in French", Object.values(DIAGRAMS).flatMap(m => Object.values(m)).every(s => T.labels(s).every(([, v]) => !/\p{L}·\p{L}/u.test(v.fr))));

console.log(`diagrams: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
