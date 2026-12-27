// Shared by the module guide and the screens around it, kept small so the
// guide view itself can load lazily: the guide and lesson-video loaders
// (each loaded once, outside the main bundle) and the **bold term** renderer.
const loaders = { en: () => import("./guides/en.js"), fr: () => import("./guides/fr.js") };
const cache = {};
// Loads (once per language) the guides of every module.
export const loadGuides = lang => cache[lang] ? Promise.resolve(cache[lang]) : loaders[lang]().then(m => (cache[lang] = m.default));
export const cachedGuides = lang => cache[lang] || null;
// Lesson videos, loaded once on first use (transcripts stay out of the main bundle).
let tutorials = null;
export const loadTutorials = () => tutorials ? Promise.resolve(tutorials) : import("./tutorials.js").then(m => (tutorials = m.TUTORIALS));
export const cachedTutorials = () => tutorials;

// Renders **term** as bold; used for the term inside vocabulary examples.
export function Bolded({ text }) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) => i % 2 ? <strong key={i} className="font-semibold text-gray-900">{part}</strong> : part);
}
