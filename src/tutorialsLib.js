// Pure helpers for the module video tutorials (prompts/module-video-tutorials.md).
// No React here, so the data checks and unit tests can use them.

// Lesson keys of a module, in the order the course catalogue lists them:
// what this module is about, one per concept (c0, c1…), worked examples, steps.
export const lessonKeys = guide => ["what", ...guide.concepts.map((_, i) => "c" + i), "examples", "steps"];

const LANGS = ["en", "fr"];
export const otherLang = lang => (lang === "fr" ? "en" : "fr");

// The video to play for a lesson in the interface language, falling back to
// the other language when only that one exists. null when there is none.
export function videoFor(entry, lang) {
  if (!entry || !entry.yt) return null;
  const use = entry.yt[lang] ? lang : entry.yt[otherLang(lang)] ? otherLang(lang) : null;
  if (!use) return null;
  return {
    id: entry.yt[use],
    lang: use,
    other: use !== lang,
    dur: (entry.dur || {})[use] || 0,
    chapters: (entry.chapters || {})[use] || [],
  };
}

// Transcript in the interface language, else in the video's language.
export function transcriptFor(entry, lang) {
  const t = (entry && entry.transcript) || {};
  if (t[lang]) return { text: t[lang], lang };
  const o = otherLang(lang);
  return t[o] ? { text: t[o], lang: o } : null;
}

// Privacy-enhanced embed; loaded only after the learner presses play, so it
// starts playing at once (autoplay) with captions on in the interface language.
export function embedUrl(id, lang, start = 0) {
  const q = new URLSearchParams({ autoplay: "1", rel: "0", cc_load_policy: "1", cc_lang_pref: lang, hl: lang, playsinline: "1" });
  if (start > 0) q.set("start", String(Math.floor(start)));
  return "https://www.youtube-nocookie.com/embed/" + id + "?" + q.toString();
}

// Rough download size at low quality (about 0.5 MB a minute at 360p), never below 1.
export const sizeMB = seconds => Math.max(1, Math.round((seconds / 60) * 0.5));

// 192 -> "3:12"
export const fmtDur = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");

// Total length in whole minutes of a module's videos in one language (with fallback).
export function totalMinutes(lessons, lang) {
  const s = (lessons || []).reduce((n, e) => n + ((videoFor(e, lang) || {}).dur || 0), 0);
  return s ? Math.max(1, Math.round(s / 60)) : 0;
}

// Problems in the tutorials data, checked against the module guides.
export function validateTutorials(tutorials, guidesEn, ids) {
  const out = [];
  for (const [mod, lessons] of Object.entries(tutorials)) {
    if (!ids.includes(mod) || !guidesEn[mod]) { out.push("tutorials: unknown module " + mod); continue; }
    if (!Array.isArray(lessons)) { out.push("tutorials " + mod + ": lessons must be a list"); continue; }
    const keys = lessonKeys(guidesEn[mod]), seen = new Set();
    for (const e of lessons) {
      const at = "tutorials " + mod + ":" + (e && e.lesson);
      if (!e || !keys.includes(e.lesson)) { out.push(at + ": unknown lesson (use " + keys.join(", ") + ")"); continue; }
      if (seen.has(e.lesson)) out.push(at + ": lesson listed twice");
      seen.add(e.lesson);
      const langs = LANGS.filter(l => e.yt && e.yt[l]);
      if (!langs.length) out.push(at + ": no video id");
      for (const l of langs) {
        if (!/^[A-Za-z0-9_-]{11}$/.test(e.yt[l])) out.push(at + ": malformed video id (" + l + ")");
        const d = (e.dur || {})[l];
        if (!(d > 0)) out.push(at + ": missing length in seconds (" + l + ")");
        const ch = (e.chapters || {})[l] || [];
        ch.forEach((c, i) => {
          if (!Array.isArray(c) || typeof c[0] !== "number" || typeof c[1] !== "string" || !c[1].trim()) out.push(at + ": chapter " + (i + 1) + " must be [seconds, title] (" + l + ")");
          else if ((i && c[0] <= ch[i - 1][0]) || c[0] < 0 || (d > 0 && c[0] >= d)) out.push(at + ": chapter times must increase and stay within the length (" + l + ")");
        });
        if (!(e.transcript && e.transcript[l] && e.transcript[l].trim())) out.push(at + ": missing transcript (" + l + ")");
      }
    }
  }
  return out;
}
