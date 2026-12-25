// Teaching videos for module lessons. Produce them with
// prompts/module-video-tutorials.md (Part A), host one YouTube video per
// language, then add one entry per lesson here. A lesson without an entry
// shows no video; videos can be added one by one. Checked by npm run check:data.
//
//   m3: [
//     { lesson: "what",                  // "what" | "c0".."c5" (concept index) | "examples" | "steps"
//       yt: { en: "VIDEO_ID_11", fr: "VIDEO_ID_11" },   // either language may be missing
//       dur: { en: 192, fr: 205 },       // length in seconds, per language with a video
//       chapters: { en: [[0, "Hook"], [15, "The idea"]], fr: [[0, "Accroche"], [16, "L'idée"]] },
//       transcript: { en: "…", fr: "…" } },
//   ],
//
// Loaded on demand (see loadTutorials in ModuleGuide.jsx), so transcripts
// stay out of the main bundle.
export const TUTORIALS = {};
