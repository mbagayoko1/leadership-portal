// Unit checks for the leadership self-assessment: content integrity, scoring,
// profiles, cart and plan. Synthetic answers only. Run: npm run test:assessment
const D = await import("../src/assessment/data.js");
const S = await import("../src/assessment/scoring.js");
let pass = 0, fail = 0; const ok = (n, c, x = "") => { c ? pass++ : (fail++, console.log("FAIL", n, x)); };
const MODULES = ["m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8", "m9", "m10", "m11", "vocal", "eng", "fra"];

// --- Content integrity
for (const d of D.DIMS) ok("2 items for " + d.k, D.ITEMS.filter(i => i.dim === d.k).length === 2);
ok("58 items", D.ITEMS.length === 58);
ok("item ids unique", new Set(D.ITEMS.map(i => i.id)).size === D.ITEMS.length);
ok("items bilingual", D.ITEMS.every(i => i.en && i.fr));
ok("dims bilingual", D.DIMS.every(d => d.n[0] && d.n[1] && d.p[0] && d.p[1] && ((d.g && d.g[0] && d.g[1]) || (d.r && d.r[0] && d.r[1]))));
for (const s of D.SCENARIOS) {
  const sums = s.o.map(o => o.sum), creative = sums.filter(x => D.SUMMARIES.find(y => y.k === x).domain === "creative");
  ok("scenario " + s.id + " has 4 options", s.o.length === 4);
  ok("scenario " + s.id + " one creative + three reactive", creative.length === 1 && ["complying", "protecting", "controlling"].every(x => sums.includes(x)));
  ok("scenario " + s.id + " bilingual", s.t[0] && s.t[1] && s.o.every(o => o.t[0] && o.t[1]));
}
ok("creative option not always first", new Set(D.SCENARIOS.map(s => s.o.findIndex(o => !["complying", "protecting", "controlling"].includes(o.sum)))).size > 1);
for (const d of D.DIMS.filter(d => S.isCreative(d.k))) ok("mapping for " + d.k, (D.MAPPING[d.k] || []).length > 0);
for (const p of ["complying", "protecting", "controlling"]) ok("mapping for " + p, (D.MAPPING[p] || []).length > 0);
ok("mapped modules exist", Object.values(D.MAPPING).flat().every(m => MODULES.includes(m)));
ok("first action for every module", MODULES.every(m => D.FIRST_ACTION[m] && D.FIRST_ACTION[m][0] && D.FIRST_ACTION[m][1]));
ok("six profiles, complete", D.PROFILES.length === 6 && D.PROFILES.every(p => p.name[1] && p.d[1] && p.s[1].length === 2 && p.risk[1] && p.dir[1]));

// --- Helpers to build answer sets
const answersBy = f => Object.fromEntries(D.ITEMS.map(i => [i.id, f(i.dim, i)]));
const scenAll = sum => Object.fromEntries(D.SCENARIOS.map(s => [s.id, Math.max(0, s.o.findIndex(o => o.sum === sum))]));
const scenCreative = () => Object.fromEntries(D.SCENARIOS.map(s => [s.id, s.o.findIndex(o => !["complying", "protecting", "controlling"].includes(o.sum))]));
const SUM = Object.fromEntries(D.DIMS.map(d => [d.k, d.sum]));
const reactive = k => !S.isCreative(k);

// --- Profiles
let r = S.scoreSelf({ answers: answersBy(k => reactive(k) ? 1 : 5), scen: scenCreative(), outcome: { o1: 5, o2: 4 } });
ok("integrated", r.primary === "integrated" && r.band === "creative" && r.pattern === null, r.primary);
ok("effectiveness", r.effectiveness === 4.5);
r = S.scoreSelf({ answers: answersBy(k => reactive(k) ? (SUM[k] === "complying" ? 4 : 1) : 4), scen: scenCreative() });
ok("harmoniser from items", r.primary === "harmoniser" && r.pattern === "complying", r.primary);
r = S.scoreSelf({ answers: answersBy(k => reactive(k) ? (SUM[k] === "protecting" ? 4 : 1) : 4), scen: scenCreative() });
ok("guarded from items", r.primary === "guarded", r.primary);
r = S.scoreSelf({ answers: answersBy(k => reactive(k) ? (SUM[k] === "controlling" ? 4 : 1) : 4), scen: scenCreative() });
ok("driving from items", r.primary === "driving", r.primary);
r = S.scoreSelf({ answers: answersBy(k => reactive(k) ? 1 : 5), scen: scenAll("complying") });
ok("scenarios confirm a pattern even when items are low", r.primary === "harmoniser" && r.confirmed[0] === "complying", r.primary);
r = S.scoreSelf({ answers: answersBy(k => reactive(k) ? 1 : SUM[k] === "relating" ? 5 : SUM[k] === "achieving" ? 3 : 4), scen: scenCreative() });
ok("people-centred builder", r.primary === "people" && r.rtBand === "relationship", r.primary + " " + r.rtBand);
r = S.scoreSelf({ answers: answersBy(k => reactive(k) ? 1 : SUM[k] === "achieving" ? 5 : SUM[k] === "relating" ? 3 : 4), scen: scenCreative() });
ok("strategic executor", r.primary === "strategic" && r.rtBand === "task", r.primary + " " + r.rtBand);
r = S.scoreSelf({ answers: answersBy(k => reactive(k) ? (SUM[k] === "controlling" ? 4 : 1) : SUM[k] === "relating" ? 5 : SUM[k] === "achieving" ? 3 : 4), scen: scenCreative() });
ok("reactive pattern wins, creative profile is secondary", r.primary === "driving" && r.secondary === "people", r.primary + "/" + r.secondary);

// --- Inflated self-ratings: relative ranking still finds the growth area
r = S.scoreSelf({ answers: answersBy((k, i) => reactive(k) ? 1 : k === "courageousAuthenticity" ? 4 : 5), scen: scenCreative() });
ok("growth area found when all ratings are high", r.growth[0] === "courageousAuthenticity", r.growth.join());
ok("only below-average dimensions are growth areas", r.growth.length === 1, r.growth.join());
ok("strengths are above the person's own mean", r.strengths.every(x => r.rel[x] > 0));

// --- Cart
r = S.scoreSelf({ answers: answersBy(k => reactive(k) ? (SUM[k] === "complying" ? 4 : 1) : k === "composure" ? 3 : 4), scen: scenCreative() });
let cart = S.buildCart(r, { langs: ["fr", "en"] });
const core = cart.filter(c => c.prio === "core");
ok("3 core modules", core.length === 3);
ok("pattern first", core[0].why.type === "pattern" && core[0].id === "m1", JSON.stringify(core[0]));
ok("no duplicate modules", new Set(cart.map(c => c.id)).size === cart.length);
ok("2 recommended", cart.filter(c => c.prio === "recommended").length === 2);
ok("vocal track for composure", cart.some(c => c.id === "vocal" && c.prio === "ongoing"));
ok("language tracks", cart.some(c => c.id === "fra") && cart.some(c => c.id === "eng"));
ok("every item has a reason", cart.every(c => c.why && c.why.type && c.why.key));

// --- Licensed path and blind spots
const pcts = Object.fromEntries(D.DIMS.map(d => [d.k, reactive(d.k) ? { self: 20, eval: 15 } : { self: 70, eval: 65 }]));
pcts.decisiveness = { self: 95, eval: 40 };
pcts.pleasing = { self: 10, eval: 60 };
r = S.scoreLicensed(pcts);
ok("licensed blind spots", r.blindSpots.length === 2 && r.blindSpots[0].dim === "decisiveness" && r.blindSpots[1].kind === "under", JSON.stringify(r.blindSpots));
cart = S.buildCart(r, {});
ok("blind spots first in the cart", cart[0].why.type === "blind" && cart[0].why.key === "decisiveness", JSON.stringify(cart[0]));
ok("a dimension gives at most one core module", new Set(cart.filter(c => c.prio === "core").map(c => c.why.key)).size === cart.filter(c => c.prio === "core").length);
ok("reactive blind spot maps through its summary", cart[1].why.type === "blind" && D.MAPPING.complying.includes(cart[1].id), JSON.stringify(cart[1]));
const selfOnly = Object.fromEntries(D.DIMS.map(d => [d.k, { self: reactive(d.k) ? 10 : 80 }]));
r = S.scoreLicensed(selfOnly);
ok("licensed self-only: no blind spots, integrated", r.blindSpots.length === 0 && r.primary === "integrated", r.primary);

// --- Plan
r = S.scoreSelf({ answers: answersBy(k => reactive(k) ? (SUM[k] === "controlling" ? 4 : 1) : 4), scen: scenCreative() });
cart = S.buildCart(r, {});
const plan = S.buildPlan(cart, r, "2026-01-01T00:00:00.000Z");
{ const trimmed = cart.filter(c => c.id !== cart.find(x => x.prio === "core").id);
  ok("removed core module: next recommended fills the month", S.buildPlan(trimmed, r, "2026-01-01T00:00:00.000Z").months.every(m => m.module)); }
ok("plan follows core order", plan.months.map(m => m.module).join() === cart.filter(c => c.prio === "core").map(c => c.id).join());
ok("four practice blocks of three weeks", plan.practices.length === 4 && plan.practices[3].weeks.join() === "10,12");
ok("check-in and re-assessment dates", plan.checkIn === "2026-02-15" && plan.reassess === "2026-04-01", plan.checkIn + " " + plan.reassess);

console.log(`${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
