// Text helpers for the concept diagrams (prompts/module-diagrams.md).
// L(en, fr) makes a bilingual label; French spacing is applied here, so the
// specs can be written with ordinary spaces and still pass the French rules
// in check-data (non-breaking space before ":", narrow one before ; ! ? and
// inside « »).
export const frTypo = s => s
  .replace(/ :/g, "\u00a0:")
  .replace(/ ([;!?])/g, "\u202f$1")
  .replace(/« /g, "«\u202f")
  .replace(/ »/g, "\u202f»");

export const L = (en, fr) => ({ en, fr: frTypo(fr) });

// A label in the interface language. Plain strings (example words shown as
// they are, such as "ship") are returned unchanged.
export const pick = (v, lang) => (v && typeof v === "object" && "en" in v ? v[lang] || v.en : v);
