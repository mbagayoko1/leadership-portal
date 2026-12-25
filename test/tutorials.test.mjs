// Unit checks for the module video tutorials. Run: npm run test:tutorials
const L = await import("../src/tutorialsLib.js");
const { TUTORIALS } = await import("../src/tutorials.js");
const EN = (await import("../src/guides/en.js")).default;
const { GUIDE_IDS } = await import("../src/guides/ids.js");
let pass = 0, fail = 0; const ok = (n, c, x = "") => { c ? pass++ : (fail++, console.log("FAIL", n, x)); };

// Lesson keys follow the catalogue's lesson list
ok("m1 has 8 lessons", L.lessonKeys(EN.m1).join() === "what,c0,c1,c2,c3,c4,examples,steps", L.lessonKeys(EN.m1).join());
ok("language modules have 9 lessons", L.lessonKeys(EN.eng).length === 9 && L.lessonKeys(EN.fra).length === 9);

// Video choice and fallback
const both = { lesson: "what", yt: { en: "aaaaaaaaaaa", fr: "bbbbbbbbbbb" }, dur: { en: 192, fr: 205 }, chapters: { en: [[0, "Hook"]], fr: [[0, "Accroche"]] }, transcript: { en: "Hello", fr: "Bonjour" } };
const enOnly = { lesson: "c0", yt: { en: "aaaaaaaaaaa" }, dur: { en: 120 }, transcript: { en: "Hello" } };
ok("video in the interface language", L.videoFor(both, "fr").id === "bbbbbbbbbbb" && !L.videoFor(both, "fr").other);
ok("falls back to the other language", L.videoFor(enOnly, "fr").id === "aaaaaaaaaaa" && L.videoFor(enOnly, "fr").other && L.videoFor(enOnly, "fr").lang === "en");
ok("no video, no player", L.videoFor({ lesson: "c1", yt: {} }, "en") === null && L.videoFor(undefined, "en") === null);
ok("transcript fallback keeps its language", L.transcriptFor(enOnly, "fr").lang === "en" && L.transcriptFor(both, "fr").text === "Bonjour");

// Embed URL: privacy-enhanced domain, captions in the interface language, start time
const u = new URL(L.embedUrl("aaaaaaaaaaa", "fr", 75.6));
ok("nocookie domain", u.hostname === "www.youtube-nocookie.com" && u.pathname === "/embed/aaaaaaaaaaa");
ok("captions on, in French", u.searchParams.get("cc_load_policy") === "1" && u.searchParams.get("cc_lang_pref") === "fr" && u.searchParams.get("hl") === "fr");
ok("starts at the chapter", u.searchParams.get("start") === "75");
ok("no start at 0", !new URL(L.embedUrl("aaaaaaaaaaa", "en")).searchParams.has("start"));

// Sizes and lengths
ok("size estimate", L.sizeMB(240) === 2 && L.sizeMB(10) === 1);
ok("duration format", L.fmtDur(192) === "3:12" && L.fmtDur(65) === "1:05");
ok("module total in minutes", L.totalMinutes([both, enOnly], "en") === 5 && L.totalMinutes([], "en") === 0);

// Validation
const ids = GUIDE_IDS;
const check = t => L.validateTutorials(t, EN, ids);
ok("valid data passes", check({ m1: [both, enOnly] }).length === 0, check({ m1: [both, enOnly] }).join("; "));
ok("unknown module", check({ m99: [both] }).some(p => p.includes("unknown module")));
ok("unknown lesson", check({ m1: [{ ...both, lesson: "c5" }] }).some(p => p.includes("unknown lesson")));
ok("concept c5 exists in language modules", check({ eng: [{ ...both, lesson: "c5" }] }).length === 0);
ok("lesson twice", check({ m1: [both, both] }).some(p => p.includes("twice")));
ok("malformed id", check({ m1: [{ ...both, yt: { en: "https://youtu.be/x" } }] }).some(p => p.includes("malformed")));
ok("missing length", check({ m1: [{ ...enOnly, dur: {} }] }).some(p => p.includes("length")));
ok("chapters out of order", check({ m1: [{ ...both, chapters: { en: [[0, "A"], [0, "B"]] } }] }).some(p => p.includes("chapter times")));
ok("chapter past the end", check({ m1: [{ ...enOnly, chapters: { en: [[0, "A"], [500, "B"]] } }] }).some(p => p.includes("chapter times")));
ok("missing transcript", check({ m1: [{ ...enOnly, transcript: {} }] }).some(p => p.includes("transcript")));
ok("no video id", check({ m1: [{ lesson: "what", yt: {} }] }).some(p => p.includes("no video id")));

// The real data
ok("TUTORIALS is valid", check(TUTORIALS).length === 0, check(TUTORIALS).join("; "));

console.log(pass + " passed, " + fail + " failed");
if (fail) process.exit(1);
