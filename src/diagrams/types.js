// Diagram types, the fields each needs, and validation of the specs against
// the module guides. No React here: used by check-data and the unit tests.

// Required fields per type (besides title and desc, which every spec has).
export const TYPES = {
  grid: ["cells"],          // cols?, rows?, highlight?, tag?, notes?
  flow: ["steps"],          // loop?, highlight?, tag?
  layers: ["items", "shape"], // shape: pyramid | iceberg | stack; water? (iceberg), highlight?
  rings: ["items"],         // inside to outside; highlight?
  venn: ["sets", "overlap"],
  equation: ["top", "bottom", "result"],
  tiles: ["items"],         // cols?, foot?
  compare: ["left", "right"], // mid?, highlight?: "left" | "right"
  scale: ["points", "ends"],  // highlight?
  pairs: ["rows"],          // head?, langA?, langB?, foot?
  syllables: ["words"],     // lang
  linking: ["items"],       // lang, foot?
  wave: ["parts"],          // lang?, foot?
  pitch: ["rows"],          // lang?
  pillars: ["roof", "items"],
};

// Longest allowed text per field, in characters (keeps diagrams readable on a phone).
export const MAX = { title: 70, desc: 280, t: 48, d: 130, k: 3, note: 130 };

const isPair = v => v && typeof v === "object" && typeof v.en === "string" && typeof v.fr === "string" && v.en.trim() && v.fr.trim();

// Every bilingual label in a spec, with the field it belongs to.
export function labels(spec) {
  const out = [];
  const walk = (v, field) => {
    if (v == null) return;
    if (isPair(v)) { out.push([field, v]); return; }
    if (Array.isArray(v)) { v.forEach(x => walk(x, field)); return; }
    if (typeof v === "object") for (const [k, x] of Object.entries(v)) walk(x, ["t", "d", "k"].includes(k) ? k : field);
  };
  for (const [k, v] of Object.entries(spec)) if (!["type", "shape", "highlight", "lang", "langA", "langB", "loop", "cols"].includes(k)) walk(v, ["title", "desc"].includes(k) ? k : "note");
  return out;
}

export function validateDiagrams(diagrams, guidesEn, ids) {
  const out = [];
  for (const [mod, concepts] of Object.entries(diagrams)) {
    if (!ids.includes(mod) || !guidesEn[mod]) { out.push("diagrams: unknown module " + mod); continue; }
    const n = guidesEn[mod].concepts.length;
    for (const [key, spec] of Object.entries(concepts)) {
      const at = "diagrams " + mod + ":" + key;
      const i = /^c\d+$/.test(key) ? Number(key.slice(1)) : -1;
      if (i < 0 || i >= n) { out.push(at + ": no such concept"); continue; }
      if (!TYPES[spec.type]) { out.push(at + ": unknown type " + spec.type); continue; }
      for (const f of ["title", "desc", ...TYPES[spec.type]]) if (spec[f] == null) out.push(at + ": missing " + f);
      if (!isPair(spec.title) || !isPair(spec.desc)) out.push(at + ": title and desc need English and French");
      for (const [field, v] of labels(spec)) {
        const max = MAX[field] || MAX.note;
        for (const lang of ["en", "fr"]) if (v[lang].length > max) out.push(at + ": " + field + " too long (" + lang + ", " + v[lang].length + " > " + max + "): " + v[lang].slice(0, 40));
      }
    }
  }
  return out;
}

// Concepts without a diagram.
export const missingDiagrams = (diagrams, guidesEn, ids) =>
  ids.flatMap(id => (guidesEn[id] ? guidesEn[id].concepts.map((_, i) => [id, "c" + i]) : []))
    .filter(([id, c]) => !(diagrams[id] && diagrams[id][c]));
