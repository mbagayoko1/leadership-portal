// The visual identity of each module (prompts/module-visual-design.md): its
// phase colour, its emblem and its signature diagram, plus small text helpers
// for the Study Guide. No React here: used by check-data and the unit tests.

// phase: colour group; emblem: drawing in Emblem.jsx; model: the concept whose
// diagram is the module's signature, shown at the top of the guide.
export const LOOK = {
  m1: { phase: "foundation", emblem: "window", model: "c1" },
  m2: { phase: "foundation", emblem: "pillars", model: "c0" },
  m3: { phase: "skills", emblem: "pyramid", model: "c0" },
  m4: { phase: "skills", emblem: "network", model: "c1" },
  m5: { phase: "skills", emblem: "three", model: "c1" },
  m6: { phase: "advanced", emblem: "memo", model: "c0" },
  m7: { phase: "advanced", emblem: "loop", model: "c4" },
  m8: { phase: "advanced", emblem: "rings", model: "c0" },
  m9: { phase: "mastery", emblem: "iceberg", model: "c0" },
  m10: { phase: "mastery", emblem: "bridge", model: "c2" },
  m11: { phase: "mastery", emblem: "seedling", model: "c0" },
  vocal: { phase: "language", emblem: "wave", model: "c3" },
  eng: { phase: "language", emblem: "bubble", model: "c2" },
  fra: { phase: "language", emblem: "quotes", model: "c0" },
  reading: { phase: "language", emblem: "book" },
};

// From the existing palette (tailwind.config.js). ink: text and strokes on
// white or soft; soft: tile background; line: borders and bars.
export const PHASES = {
  foundation: { ink: "#8A6418", soft: "#FBF6EA", line: "#E3BF63" }, // millet gold
  skills: { ink: "#34508A", soft: "#EFF3FB", line: "#94AEDC" },     // indigo blue
  advanced: { ink: "#941C4A", soft: "#FCEFF3", line: "#E58AA8" },   // hibiscus
  mastery: { ink: "#25624A", soft: "#EEF6F2", line: "#86BFA3" },    // baobab green
  language: { ink: "#1C2541", soft: "#F2F4FA", line: "#9AA6CB" },   // indigo ink
};

export const lookOf = id => LOOK[id] || { phase: "language", emblem: "book" };
export const phaseOf = id => PHASES[lookOf(id).phase];

// WCAG contrast ratio of two #RRGGBB colours.
export function contrast(a, b) {
  const lum = h => {
    const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

// Minutes in a step's time ("20 minutes", "One hour", "Une heure", "15 minutes
// to send"). Recurring or open-ended times ("10 minutes daily", "During
// meetings", "Three rehearsals") return null: they are practice, not a task.
const WORDS = { one: 1, a: 1, an: 1, two: 2, three: 3, un: 1, une: 1, deux: 2, trois: 3 };
export function parseMinutes(s) {
  const t = String(s || "").toLowerCase().replace(/[\u00a0\u202f]/g, " ").trim();
  if (/daily|weekly|per |each|every|par |chaque|pendant|during/.test(t)) return null;
  const m = /^(\d+(?:[.,]\d+)?|one|two|three|an?|une?|deux|trois)\s*(minutes?|mins?|hours?|heures?|h)\b(?:\s*(\d+))?/.exec(t);
  if (!m) return null;
  const n = WORDS[m[1]] ?? Number(m[1].replace(",", "."));
  const hours = /^h/.test(m[2]);
  return Math.round(hours ? n * 60 + (m[3] ? Number(m[3]) : 0) : n);
}
export function stepMinutes(steps) {
  let min = 0, ongoing = 0;
  for (const s of steps || []) { const m = parseMinutes(s.time); if (m == null) ongoing++; else min += m; }
  return { min, ongoing };
}
// "1 h 40", "45 min" (same in English and French).
export const fmtMinutes = m => (m >= 60 ? Math.floor(m / 60) + "\u00a0h" + (m % 60 ? " " + String(m % 60).padStart(2, "0") : "") : m + "\u00a0min");

// Who and where, from an example's first sentence, only when it says so
// plainly: "Aminata, a monitoring and evaluation analyst in Dakar, is asked…"
// gives { who: "Aminata, monitoring and evaluation analyst", where: "Dakar" }.
export function sceneMeta(scene) {
  const first = String(scene || "").split(/(?<=[.!?])\s/)[0];
  const m = /^([A-ZÀ-Ý][\p{L}'-]+(?: [A-ZÀ-Ý][\p{L}'-]+)?), (?:an? |une? |the |le |la |l')?([^,]{3,70}?) (in|at|à|au|aux|en|from|de) ([A-ZÀ-Ý][\p{L}'-]+(?:[ -][A-ZÀ-Ý][\p{L}'-]+)?)(?:,| whose | who )/u.exec(first);
  if (!m) return null;
  const where = (m[3] === "au" ? "Le " : m[3] === "aux" ? "Les " : "") + m[4];
  return { who: m[1] + ", " + m[2], where };
}

// Links "What changed" to the stronger version: a change that quotes words
// found word for word in the stronger version gets a numbered marker there.
// Returns { parts: [string | { text, n }], marked: Set of change indexes }.
const QUOTE = /"([^"]{6,})"|“([^”]{6,})”|«\s*([^»]{6,}?)\s*»/g;
export function markChanges(better, changes) {
  const hits = [];
  (changes || []).forEach((c, i) => {
    for (const m of String(c).matchAll(QUOTE)) {
      const q = (m[1] || m[2] || m[3]).replace(/[.,;:!?]+$/, "").trim();
      const at = better.toLowerCase().indexOf(q.toLowerCase());
      if (q && at >= 0 && !hits.some(h => at < h.end && at + q.length > h.at)) { hits.push({ at, end: at + q.length, n: i + 1 }); break; }
    }
  });
  hits.sort((a, b) => a.at - b.at);
  const parts = [];
  let pos = 0;
  for (const h of hits) { if (h.at > pos) parts.push(better.slice(pos, h.at)); parts.push({ text: better.slice(h.at, h.end), n: h.n }); pos = h.end; }
  if (pos < better.length) parts.push(better.slice(pos));
  return { parts, marked: new Set(hits.map(h => h.n - 1)) };
}

// First sentence of a definition, for the module header.
export const firstSentence = s => (String(s || "").match(/^.*?[.!?](?=\s|$)/) || [s])[0];
