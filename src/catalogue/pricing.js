// Course pricing in XOF (prompts/online-courses.md, section 3). Pure
// functions: used by the catalogue page, scripts/price-courses.mjs and
// test/catalogue.test.mjs.
//
//   cost per learner = development cost ÷ paying learners
//                    + share of yearly fixed costs ÷ paying learners
//                    + mentor review time
//   computed price   = cost per learner × (1 + reserve) ÷ (1 − payment fee) × (1 + tax)
//   proposed price   = computed price, capped at the affordability limit,
//                      rounded to the nearest 500 XOF
import { ASSUMPTIONS as A, WEEKS, FREE, COURSES, BUNDLES, PASS_DISCOUNT, ORG_SEAT } from "./config.js";

export const round = (x, step = A.rounding) => Math.round(x / step) * step;
const PAID = COURSES.filter(c => !FREE.includes(c));

export function costCourse(id) {
  const dev = WEEKS[id] * A.devCostPerWeek;
  const devPerLearner = dev / A.payingLearnersPerCourse;
  const fixedPerLearner = A.yearlyFixedCosts / PAID.length / A.payingLearnersPerCourse;
  const mentor = A.mentorHoursPerLearner * A.mentorHourlyRate;
  const costPerLearner = devPerLearner + fixedPerLearner + mentor;
  const computed = round(costPerLearner * (1 + A.reserveShare) / (1 - A.paymentFeeShare) * (1 + A.taxShare));
  const free = FREE.includes(id);
  const proposed = free ? 0 : round(Math.min(computed, A.affordabilityCap));
  // Share of the full cost each sale recovers at the proposed price.
  const recovery = free ? 0 : proposed / computed;
  // Paying learners needed for the proposed price to recover the full cost.
  const factor = (1 + A.reserveShare) / (1 - A.paymentFeeShare) * (1 + A.taxShare);
  const margin = proposed / factor - mentor;
  const breakEven = free ? null : margin > 0 ? Math.ceil((dev + A.yearlyFixedCosts / PAID.length) / margin) : Infinity;
  return { id, free, dev, costPerLearner: Math.round(costPerLearner), computed, proposed, recovery, breakEven };
}

export const PRICES = Object.fromEntries(COURSES.map(c => [c, costCourse(c).proposed]));

export function bundlePrice(courses, discount) {
  const full = courses.reduce((n, c) => n + PRICES[c], 0);
  return { full, price: round(full * (1 - discount)), saving: full - round(full * (1 - discount)) };
}
export const BUNDLE_PRICES = Object.fromEntries(BUNDLES.map(b => [b.id, bundlePrice(b.courses, b.discount)]));
export const PASS = bundlePrice(PAID, PASS_DISCOUNT);
export const orgSeat = id => round(PRICES[id] * (1 - ORG_SEAT.discount));

// 25 000 F CFA (French) or XOF 25,000 (English); whole francs only.
export function formatXOF(n, lang) {
  return lang === "fr"
    ? new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(n) + " F CFA"
    : "XOF " + new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 }).format(n);
}
