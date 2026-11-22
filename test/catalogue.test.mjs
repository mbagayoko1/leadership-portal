// Unit checks for course pricing in XOF. Run: npm run test:catalogue
const C = await import("../src/catalogue/config.js");
const P = await import("../src/catalogue/pricing.js");
let pass = 0, fail = 0; const ok = (n, c, x = "") => { c ? pass++ : (fail++, console.log("FAIL", n, x)); };

ok("free courses cost nothing", C.FREE.every(id => P.PRICES[id] === 0));
ok("3 or 4 free courses", C.FREE.length >= 3 && C.FREE.length <= 4);
const paid = C.COURSES.filter(c => !C.FREE.includes(c));
ok("paid courses have a price", paid.every(id => P.PRICES[id] > 0));
ok("prices are whole multiples of the rounding step", Object.values(P.PRICES).every(p => p % C.ASSUMPTIONS.rounding === 0));
ok("no price above the affordability limit", paid.every(id => P.PRICES[id] <= C.ASSUMPTIONS.affordabilityCap));
const r = P.costCourse("m3");
ok("formula", r.computed === P.round(r.costPerLearner * (1 + C.ASSUMPTIONS.reserveShare) / (1 - C.ASSUMPTIONS.paymentFeeShare) * (1 + C.ASSUMPTIONS.taxShare)), JSON.stringify(r));
ok("break-even recovers the full cost", (() => { const L = r.breakEven, A = C.ASSUMPTIONS; const cost = (C.WEEKS.m3 * A.devCostPerWeek + A.yearlyFixedCosts / paid.length) / L + A.mentorHoursPerLearner * A.mentorHourlyRate; return cost * (1 + A.reserveShare) / (1 - A.paymentFeeShare) * (1 + A.taxShare) <= r.proposed + 1; })());
ok("longer courses cost more to make", P.costCourse("m5").costPerLearner > P.costCourse("m3").costPerLearner);
for (const b of C.BUNDLES) {
  ok("bundle " + b.id + " cheaper than separately", P.BUNDLE_PRICES[b.id].price < P.BUNDLE_PRICES[b.id].full);
  ok("bundle " + b.id + " only paid courses", b.courses.every(c => !C.FREE.includes(c)));
}
ok("pass cheaper than all bundles' parts", P.PASS.price < paid.reduce((n, c) => n + P.PRICES[c], 0));
ok("org seat discounted", P.orgSeat("m3") < P.PRICES.m3);
ok("XOF in French", P.formatXOF(25000, "fr").replace(/\s/g, " ") === "25 000 F CFA", P.formatXOF(25000, "fr"));
ok("XOF in English", P.formatXOF(25000, "en") === "XOF 25,000");
ok("every course has weeks and level", C.COURSES.every(c => C.WEEKS[c] > 0 && C.LEVEL[c]));

// --- Access rules
const X = await import("../src/catalogue/access.js");
ok("existing account without a setting keeps full access", X.hasFullAccess({ role: "participant" }) && X.canOpen("m5", { role: "participant" }));
ok("new self-registered account: free courses only", !X.canOpen("m5", { role: "participant", fullAccess: false }) && X.canOpen("m1", { role: "participant", fullAccess: false }));
ok("admins and mentors always have full access", X.canOpen("m5", { role: "admin", fullAccess: false }) && X.canOpen("m5", { role: "mentor", fullAccess: false }));
ok("non-course modules are never locked", X.canOpen("reading", { role: "participant", fullAccess: false }));
ok("no user, no paid access", !X.canOpen("m5", null) && X.canOpen("vocal", null));

console.log(`${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
