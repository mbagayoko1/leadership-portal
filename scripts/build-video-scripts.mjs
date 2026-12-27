// Builds the video production documents of each module from
// docs/videos/<module>/source.txt (prompts/module-video-tutorials.md, Part A):
// one Markdown file per lesson (scripts EN/FR with timings, slides, scenes,
// YouTube chapters, transcripts), a plan, and entries.json for src/tutorials.js.
// Timings assume 140 words a minute. Run: npm run videos:build
import fs from "fs";
import path from "path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const DIR = path.join(ROOT, "docs/videos");
const WPS = 140 / 60;              // words per second
const INTRO = 5, OUTRO = 5;        // sting + title card; end card (seconds)
const MIN_CHAPTER = 10;            // YouTube: chapters of at least 10 s

// French spacing: non-breaking space before ":", narrow one before ; ! ? and inside « ».
const frTypo = s => s.replace(/ :/g, "\u00a0:").replace(/ ([;!?])/g, "\u202f$1").replace(/« /g, "«\u202f").replace(/ »/g, "\u202f»");
const words = s => (s.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length;
const secs = s => Math.ceil(words(s) / WPS + 1); // one second of pause per segment
const clock = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
const cell = s => (s || "").replace(/\|/g, "\\|").split(" / ").join("<br>");

function parse(text) {
  const doc = { lessons: [] };
  let cur = doc, lesson = null;
  for (const raw of text.split("\n")) {
    const line = raw.trimEnd();
    if (!line || line.startsWith("#")) continue;
    let m;
    if ((m = line.match(/^=== (\S+)/))) { lesson = { key: m[1], segs: [], scenes: [] }; doc.lessons.push(lesson); cur = lesson; continue; }
    if (line === "--- seg") { cur = {}; lesson.segs.push(cur); continue; }
    if ((m = line.match(/^--- scene (\S+)/))) { cur = { code: m[1] }; lesson.scenes.push(cur); continue; }
    if ((m = line.match(/^([a-z_]+): (.*)$/))) { cur[m[1]] = m[2]; continue; }
    throw new Error("Cannot read line: " + line);
  }
  return doc;
}

// Timings and chapters for one language.
function timeline(lesson, lang) {
  let t = INTRO;
  const rows = lesson.segs.map(s => { const d = secs(s[lang]); const row = { start: t, d, s }; t += d; return row; });
  const total = t + OUTRO;
  const chapters = [];
  rows.forEach((r, i) => {
    const end = i + 1 < rows.length ? rows[i + 1].start : total;
    const name = r.s["ch_" + lang];
    if (i === 0) chapters.push([0, name]);
    else if (end - r.start >= MIN_CHAPTER) chapters.push([r.start, name]);
  });
  // The last chapter must also last 10 s (it always includes the end card).
  return { rows, total, chapters };
}

function lessonDoc(doc, L) {
  const fileBase = doc.module + "-" + String(L.n).padStart(2, "0") + "-" + L.key;
  const en = timeline(L, "en"), fr = timeline(L, "fr");
  const sceneByCode = Object.fromEntries(L.scenes.map(s => [s.code, s]));
  const table = (tl, lang) => [
    lang === "fr" ? "| Minutage | Voix off | Diapositive | Scène |" : "| Time | Voice-over | Slide | Scene |", "|---|---|---|---|",
    ...tl.rows.map(r => "| " + clock(r.start) + " | " + cell(r.s[lang]) + " | " + cell(r.s["slide_" + lang]) + " | " + (r.s.scene || "") + " |"),
  ].join("\n");
  const chapterList = tl => tl.chapters.map(([s, n]) => clock(s) + " " + n).join("\n");
  const transcript = (tl, lang) => tl.rows.map(r => r.s[lang]).join("\n\n");
  const scenes = L.scenes.map(s => [
    "### " + s.code + " (" + s.dur + " s)",
    "",
    "- **Who:** " + s.who,
    "- **Where:** " + s.where,
    "- **Upload:** the character sheet(s) and the place, in the order of the @image tags.",
    "",
    "```text",
    s.open,
    "",
    ...s.beats.split(" || "),
    "",
    "Keep all screens blank. No text, no logos, no flags or emblems.",
    "No Music.",
    "Sounds: " + s.sounds,
    "```",
    "",
    "Settings: Seedance 2.5, 16:9, " + s.dur + " s, audio on, 720p draft then 1080p.",
  ].join("\n")).join("\n\n");

  const md = [
    "# " + doc.module_en + ", lesson " + L.n + ": " + L.title_en,
    "",
    "French: **" + doc.module_fr + ", leçon " + L.n + " : " + L.title_fr + "**",
    "",
    "> Generated from [source.txt](source.txt) by `npm run videos:build`. Edit the source, not this file.",
    "",
    "| | |",
    "|---|---|",
    "| Teaches (guide fields) | " + L.teaches + " |",
    "| After it, the learner can | " + L.goal_en + " / " + L.goal_fr + " |",
    "| Length | EN about " + clock(en.total) + ", FR about " + clock(fr.total) + " (at 140 words a minute, with title and end card) |",
    "| Access | " + (doc.access === "free" || L.n === 1 ? "free" : "full course") + " |",
    "| Files | `" + fileBase + "-en.mp4`, `" + fileBase + "-fr.mp4`, `.vtt` captions in both languages |",
    "| Scenes | " + (L.scenes.length ? L.scenes.map(s => s.code).join(", ") : "none: slides only") + " |",
    "",
    "Structure: sting (2 s) and title slide (3 s), the script below, end card (5 s) with the next lesson and the AI credit (see [series kit](../series-kit.md)).",
    "",
    "## English script",
    "",
    table(en, "en"),
    "",
    "## Script français",
    "",
    table(fr, "fr"),
    "",
    "## Chapters for YouTube",
    "",
    "Paste into each video's description. Re-time them if the edit changes the length.",
    "",
    "English:",
    "",
    "```text", chapterList(en), "```",
    "",
    "Français :",
    "",
    "```text", chapterList(fr), "```",
    "",
    "## Scenes",
    "",
    scenes || "This lesson uses slides only.",
    "",
    "## Transcript (English)",
    "",
    transcript(en, "en"),
    "",
    "## Transcription (français)",
    "",
    transcript(fr, "fr"),
    "",
  ].join("\n");
  return { fileBase, md, en, fr };
}

function planDoc(doc, built) {
  const allScenes = doc.lessons.flatMap(L => L.scenes.map(s => ({ ...s, lesson: L.n })));
  const chars = [...new Set(allScenes.flatMap(s => s.who.match(/CHAR-[A-Z]+/g) || []))];
  const locs = [...new Set(allScenes.map(s => s.where))];
  const sum = lang => built.reduce((n, b) => n + b[lang].total, 0);
  return [
    "# " + doc.module_en + ": video production plan",
    "",
    "French: **" + doc.module_fr + "**. Module `" + doc.module + "`, " + (doc.access === "free" ? "free course" : "paid course, first lesson free") + ".",
    "",
    "> Generated from [source.txt](source.txt) by `npm run videos:build`. Shared assets and settings: [series kit](../series-kit.md). Prompt: [module-video-tutorials.md](../../../prompts/module-video-tutorials.md).",
    "",
    "## Lessons",
    "",
    "| # | Lesson | Leçon | EN | FR | Scenes | Script |",
    "|---|---|---|---|---|---|---|",
    ...built.map((b, i) => { const L = doc.lessons[i]; return "| " + L.n + " | " + L.title_en + " | " + L.title_fr + " | " + clock(b.en.total) + " | " + clock(b.fr.total) + " | " + (L.scenes.map(s => s.code).join(", ") || "none") + " | [" + b.fileBase + ".md](" + b.fileBase + ".md) |"; }),
    "| | **Total** | | **" + clock(sum("en")) + "** | **" + clock(sum("fr")) + "** | " + allScenes.length + " clips | |",
    "",
    "## Assets this module needs",
    "",
    "- Characters: " + chars.join(", ") + (allScenes.some(s => /extras|manager/.test(s.who)) ? ", plus extras as described in each scene" : ""),
    "- Places: " + locs.join(", "),
    "- Slide masters, voice and music from the series kit.",
    "",
    "## Scene clips",
    "",
    "| Clip | Lesson | Length | Who | Where |",
    "|---|---|---|---|---|",
    ...allScenes.map(s => "| " + s.code + " | " + s.lesson + " | " + s.dur + " s | " + s.who + " | " + s.where + " |"),
    "",
    "## Production order",
    "",
    "1. **Series kit** (first module only): slide masters, character sheets and place images, voice choice, sting.",
    "2. **Scene clips:** generate each clip in the table above (draft, then 1080p) and keep the best take.",
    "3. **Slides:** build each lesson's slides from the Slide column, in both languages.",
    "4. **Voice-over:** record or generate each script, one file per lesson and language.",
    "5. **Edit:**",
    "   - lay the voice first, then slides and clips on top, following the Time column",
    "   - add on-screen text and the burned-in subtitles",
    "   - export `.vtt` captions",
    "6. **Check each video:**",
    "   - the length is within about 10% of the plan",
    "   - text is readable on a phone",
    "   - no text or logos appear in the generated footage",
    "   - subtitles match the voice",
    "   - the end card carries the AI credit",
    "7. **Upload** to YouTube as unlisted, with captions and the chapter list.",
    "8. **Send back** the YouTube ID and real length of each lesson and language. They go into `src/tutorials.js`, using [entries.json](entries.json), and the videos appear in the module guide.",
    "",
  ].join("\n");
}

for (const mod of fs.readdirSync(DIR)) {
  const src = path.join(DIR, mod, "source.txt");
  if (!fs.existsSync(src)) continue;
  const doc = parse(fs.readFileSync(src, "utf8"));
  // French spacing on every French field
  for (const L of doc.lessons) {
    for (const k of Object.keys(L)) if (/_fr$/.test(k)) L[k] = frTypo(L[k]);
    for (const s of L.segs) for (const k of Object.keys(s)) if (k === "fr" || /_fr$/.test(k)) s[k] = frTypo(s[k]);
    L.n = Number(L.n);
  }
  doc.module_fr = frTypo(doc.module_fr || "");
  const built = doc.lessons.map(L => lessonDoc(doc, L));
  for (const b of built) fs.writeFileSync(path.join(DIR, mod, b.fileBase + ".md"), b.md);
  fs.writeFileSync(path.join(DIR, mod, "00-plan.md"), planDoc(doc, built));
  // Entries for src/tutorials.js: fill in yt (and real dur) when the videos are on YouTube.
  const entries = built.map((b, i) => {
    const L = doc.lessons[i];
    return {
      lesson: L.key,
      yt: { en: "", fr: "" },
      dur: { en: b.en.total, fr: b.fr.total },
      chapters: { en: b.en.chapters, fr: b.fr.chapters },
      transcript: { en: L.segs.map(s => s.en).join("\n\n"), fr: L.segs.map(s => s.fr).join("\n\n") },
    };
  });
  fs.writeFileSync(path.join(DIR, mod, "entries.json"), JSON.stringify({ [doc.module]: entries }, null, 2) + "\n");
  console.log(mod + ": " + built.length + " lessons, " + built.map(b => clock(b.en.total) + "/" + clock(b.fr.total)).join(" "));
}
