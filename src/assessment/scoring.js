// Scoring for the leadership self-assessment (rules in
// prompts/leadership-assessment.md). Pure functions, no React: the results
// screen recomputes everything from the saved answers, so a change to these
// rules updates past results too. Tested in test/assessment.test.mjs.
import { SUMMARIES, DIMS, ITEMS, SCENARIOS, OUTCOME, MAPPING, VOCAL_DIMS, PATTERN_PROFILE, THRESHOLDS } from "./data.js";

const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
const DOMAIN = Object.fromEntries(SUMMARIES.map(s => [s.k, s.domain]));
const SUM_OF = Object.fromEntries(DIMS.map(d => [d.k, d.sum]));
export const isCreative = dim => DOMAIN[SUM_OF[dim]] === "creative";
const CREATIVE_DIMS = DIMS.filter(d => isCreative(d.k)).map(d => d.k);
const REACTIVE_DIMS = DIMS.filter(d => !isCreative(d.k)).map(d => d.k);
const CREATIVE_SUMS = SUMMARIES.filter(s => s.domain === "creative").map(s => s.k);
const REACTIVE_SUMS = SUMMARIES.filter(s => s.domain === "reactive").map(s => s.k);

// Common core: dimension scores on the 1–5 scale → summaries, balances,
// each dimension relative to the person's own mean.
function fromDims(dims, source) {
  const sums = Object.fromEntries(SUMMARIES.map(s => [s.k, mean(DIMS.filter(d => d.sum === s.k).map(d => dims[d.k]))]));
  const creativeMean = mean(CREATIVE_DIMS.map(k => dims[k]));
  const reactiveMean = mean(REACTIVE_DIMS.map(k => dims[k]));
  const rel = Object.fromEntries(DIMS.map(d => [d.k, dims[d.k] - (isCreative(d.k) ? creativeMean : reactiveMean)]));
  const balance = creativeMean - reactiveMean;
  const band = balance > THRESHOLDS.creativeLed ? "creative" : balance < THRESHOLDS.reactiveLed ? "reactive" : "mixed";
  const rt = sums.relating - sums.achieving;
  const rtBand = rt > THRESHOLDS.rtBalance ? "relationship" : rt < -THRESHOLDS.rtBalance ? "task" : "balanced";
  const byRel = list => [...list].sort((a, b) => rel[b] - rel[a] || dims[b] - dims[a]);
  // Strengths are above the person's own Creative mean and growth areas below
  // it (at least one of each), so ties never turn an average score into either.
  const ranked = byRel(CREATIVE_DIMS), EPS = 0.05;
  const above = ranked.filter(k => rel[k] > EPS), below = [...ranked].reverse().filter(k => rel[k] < -EPS);
  return {
    source, dims, sums, creativeMean, reactiveMean, rel, balance, band, rt, rtBand,
    strengths: (above.length ? above : ranked).slice(0, 3),
    growth: (below.length ? below : [...ranked].reverse()).slice(0, 3),
    growthAll: [...ranked].reverse(),
    habits: byRel(REACTIVE_DIMS).slice(0, 2),
    scen: {}, blindSpots: [], effectiveness: null
  };
}

function profileOf(r) {
  const confirmed = REACTIVE_SUMS.filter(s => (r.scen[s] || 0) >= THRESHOLDS.scenarioPattern)
    .sort((a, b) => r.scen[b] - r.scen[a] || r.sums[b] - r.sums[a]);
  const top = [...REACTIVE_SUMS].sort((a, b) => r.sums[b] - r.sums[a])[0];
  const pattern = confirmed[0] || (r.sums[top] >= THRESHOLDS.reactivePattern[r.source] ? top : null);
  const lowestCreative = [...CREATIVE_SUMS].sort((a, b) => r.sums[a] - r.sums[b])[0];
  const creativeProfile = r.rtBand === "relationship" && lowestCreative === "achieving" ? "people"
    : r.rtBand === "task" && lowestCreative === "relating" ? "strategic" : null;
  const primary = pattern ? PATTERN_PROFILE[pattern] : creativeProfile || "integrated";
  const otherPattern = confirmed.find(s => s !== pattern);
  const secondary = pattern ? (otherPattern ? PATTERN_PROFILE[otherPattern] : creativeProfile) : null;
  return { primary, secondary, pattern, confirmed };
}

// Self-assessment: answers { itemId: 1–5 }, scen { scenarioId: option index },
// outcome { o1: 1–5, o2: 1–5 }.
export function scoreSelf({ answers, scen = {}, outcome = {} }) {
  const dims = Object.fromEntries(DIMS.map(d => [d.k, mean(ITEMS.filter(i => i.dim === d.k).map(i => answers[i.id]))]));
  const r = fromDims(dims, "self");
  for (const s of SCENARIOS) { const o = s.o[scen[s.id]]; if (o) r.scen[o.sum] = (r.scen[o.sum] || 0) + 1; }
  const out = OUTCOME.map(o => outcome[o.id]).filter(Boolean);
  r.effectiveness = out.length ? mean(out) : null;
  Object.assign(r, profileOf(r));
  return r;
}

// Licensed Leadership Circle Profile™ results typed in by the participant:
// pcts { dim: { self: 0–100, eval?: 0–100 } }. Evaluator percentiles are used
// when given (others' view is the more reliable one); blind spots compare the two.
export function scoreLicensed(pcts) {
  const hasEval = DIMS.some(d => pcts[d.k] && pcts[d.k].eval != null && pcts[d.k].eval !== "");
  const pick = k => Number(hasEval ? pcts[k].eval : pcts[k].self);
  const dims = Object.fromEntries(DIMS.map(d => [d.k, 1 + pick(d.k) / 25]));
  const r = fromDims(dims, "licensed");
  if (hasEval) {
    r.blindSpots = DIMS.map(d => {
      const gap = Number(pcts[d.k].self) - Number(pcts[d.k].eval);
      return isCreative(d.k) ? (gap >= THRESHOLDS.blindSpotPercentile ? { dim: d.k, gap, kind: "over" } : null)
        : (-gap >= THRESHOLDS.blindSpotPercentile ? { dim: d.k, gap: -gap, kind: "under" } : null);
    }).filter(Boolean).sort((a, b) => b.gap - a.gap);
  }
  Object.assign(r, profileOf(r));
  return r;
}

export const scoreAttempt = a => a.source === "licensed" ? scoreLicensed(a.pcts) : scoreSelf(a);

// The customised cart: core (3), recommended (2), ongoing tracks. Each item
// says why it is there: { type: blind | pattern | growth | strength | language, key }.
export function buildCart(r, intake = {}) {
  const used = new Set(), items = [];
  const take = (keys, prio, why) => { const id = keys.find(m => !used.has(m)); if (!id) return false; used.add(id); items.push({ id, prio, why }); return true; };
  const queue = [
    ...r.blindSpots.slice(0, 2).map(b => ({ type: "blind", key: b.dim, mods: MAPPING[isCreative(b.dim) ? b.dim : SUM_OF[b.dim]] })),
    ...(r.pattern ? [{ type: "pattern", key: r.pattern, mods: MAPPING[r.pattern] }] : []),
    ...[...CREATIVE_DIMS].sort((a, b) => r.rel[a] - r.rel[b]).map(k => ({ type: "growth", key: k, mods: MAPPING[k] }))
  ];
  const seen = new Set();
  for (const q of queue) { if (items.length >= 3) break; if (seen.has(q.key)) continue; seen.add(q.key); take(q.mods, "core", { type: q.type, key: q.key }); }
  let rec = 0;
  for (const k of [...CREATIVE_DIMS].sort((a, b) => r.rel[b] - r.rel[a])) { if (rec >= 2) break; if (take(MAPPING[k], "recommended", { type: "strength", key: k })) rec++; }
  const vocalDim = r.growth.find(k => VOCAL_DIMS.includes(k));
  if (vocalDim) take(["vocal"], "ongoing", { type: "growth", key: vocalDim });
  for (const l of intake.langs || []) take([l === "en" ? "eng" : "fra"], "ongoing", { type: "language", key: l });
  return items;
}

// 90-day plan: one module a month (core first, then recommended if the
// participant removed core ones), four practice commitments of three weeks
// each, a check-in at day 45 and a re-assessment at day 90.
export function buildPlan(cart, r, startISO) {
  const core = [...cart.filter(c => c.prio === "core"), ...cart.filter(c => c.prio === "recommended")].map(c => c.id);
  const practices = [...new Set([...(r.habits[0] ? [r.habits[0]] : []), ...r.growth, ...r.growthAll])].slice(0, 4);
  const day = n => { const d = new Date(startISO); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
  return {
    months: [0, 1, 2].map(i => ({ module: core[i] || null })),
    practices: practices.map((k, i) => ({ dim: k, weeks: [i * 3 + 1, i * 3 + 3] })),
    checkIn: day(45), reassess: day(90)
  };
}
