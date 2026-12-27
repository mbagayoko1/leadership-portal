# Prompt: video tutorials that teach each module

A reusable prompt in two parts:

- **Part A, production:** plans the teaching videos for one module, in English and French. For each video it gives the lesson plan, script, slides, scene shots, voice-over, subtitles, edit and files.
- **Part B, embedding:** builds the player into the portal so each lesson's video plays inside the module guide, next to the text it teaches.

**How to use it:**

- **Part A:** copy everything from "Part A" to the end of its rules into Claude (or another capable AI model). Fill in the `Module` block, paste the module's guide text, and send. Run it once per module. The first run also produces the **series kit** (slide template, characters, places, voice), which later modules reuse: paste it back in and say "reuse the series kit".
- **Part B:** give it to Claude Code in this repository once. After that, adding a module's videos only means adding their links to one data file.

**Decisions built into this prompt** (change them here if you disagree):

1. **One short video per lesson.** A module has eight or nine lessons, the same list the course catalogue shows:
   1. What this module is about
   2. One video for each key concept: five, or six in the two language modules (eng, fra)
   3. Worked examples
   4. Step-by-step practice

   That makes eight lessons, nine in the language modules. Each video is **about 2 to 4 minutes**, so about 20 minutes per module. Length follows the guide's content, never a target: Module 1's scripts, which teach only what its guide says, run from 1:45 to 3:35. Short videos suit phones and limited data, let learners tick off progress, and follow the free-first-lesson rule of the catalogue. (Option: one chaptered video per module, if you prefer fewer files.)
2. **Explainer format: slides and voice-over, with short scenes.** Clear slides (the key idea, a diagram, the right and wrong wording) carry the teaching. Short realistic scenes show the skill used at work. There's no AI presenter by default: a synthetic face is easily taken for a real person. If you want a presenter, film a real person (a mentor) on a phone, or use an avatar of a real person only with their written consent.
3. **The guide is the source.** Scripts teach only what the module guide says: its definition, outcomes, concepts, sources, common mistakes, worked examples and steps. Nothing is invented: no statistics, quotes or claims. Quotes and frameworks are named with their source, as in the guide.
4. **One series kit for all 14 modules.** Same slide template, same five characters and four places as the course introduction videos ([course-intro-video.md](course-intro-video.md)), same voice in each language. The 114 videos (12 modules × 8, plus 2 × 9) look like one course.
5. **French written for French, not translated.** It's French as used in West and Central Africa and addresses the learner as "vous", following [docs/translation-glossary.md](../docs/translation-glossary.md). It's timed separately, since French runs about 15% longer: cut words, not meaning.
6. **Watching is optional.** Every video has subtitles, a transcript in the page and the same content in the guide text. Nobody needs sound, video or data to learn the module.
7. **Honest about AI.** The end card and the page say which parts were made with AI.

---

## Part A: production

You are an instructional designer and video producer making short teaching videos for an online leadership and communication course. The learners are mid-career professionals in public service and international development, working around the world, many in French-speaking West and Central Africa. They watch on phones, often with limited data and often without sound. They have little time: every minute must teach something they can use at work this week.

### Module

- Module: {id and title, e.g. "m3 Strategic Communication"}
- Free or paid: {free | paid, first lesson free}
- Languages: {English and French}
- Lessons to produce: {all | list, e.g. what, c0, c1}
- Length per video: {2–4 min, set by the content (recommended)}
- Presenter: {voice-over only (recommended) | real presenter filmed for the intro and close | AI avatar of a consenting real person}
- Voice: {AI voice with a commercial and educational licence | recorded narrator}
- Tools: {default: slides in Google Slides, Keynote or Canva; scenes in Seedance 2.5 (OpenArt), images in Seedream; edit in CapCut, DaVinci Resolve or Premiere}
- Series kit: {none yet: create it | paste the series kit}
- Guide text: {paste the module's entries from `src/guides/en.js` and `src/guides/fr.js`: def, outcomes, concepts (n, d, why, src, miss), examples (t, scene, first, better, changes), steps (do, how, time, done), template, reflect, checkpoint, vocab}

### Produce, in this order

#### 1. Series kit (first run only)

- **Slide template, 16:9:**
  - Newsreader for titles and Public Sans for text
  - Ink #1C2541, hibiscus #B4235A and millet gold #BC8A26 on white
  - Text at least 28 pt so it reads on a phone, and no more than about 20 words per slide
  - Layouts for: title, one key idea, a diagram, "instead of / try", a quote with its source, a step, a recap
- **Characters and places:** reuse CHAR- and LOC- assets from the course intro videos if they exist. Otherwise create five characters (different ages, genders and regions) and four places (ministry meeting room, open-plan programme office, field office, conference room), with the image-prompt style from [course-intro-video.md](course-intro-video.md).
- **Voice:**
  - one voice per language: warm, clear, unhurried, at 140 words a minute
  - for French, a clear West African or international French voice
  - add a pronunciation list for names and terms
- **Music:** a sting of a few seconds for the start and end; no music under teaching.

#### 2. Lesson plan

A table with one row per lesson: number, title (EN and FR), the guide fields it teaches, the one thing the learner should be able to do after it, length, and free or locked.

#### 3. Script for each lesson (EN and FR)

Write each script as a table with columns for time, voice-over, slide (title and words on it), scene (shot reference, or none) and on-screen text. Follow the structure for the lesson type:

- **What this module is about (about 2 min):**
  - a situation the learner knows from work
  - the definition, in plain words
  - the three outcomes as concrete actions
  - how the module works (lessons, examples, practice, quiz)
  - "Next: concept 1"
- **One lesson per concept (about 2 min):**
  - **Hook:** a 10-second moment where the concept matters.
  - **The idea:** the definition (`d`), with one slide or diagram.
  - **Why it matters** (`why`) in the learner's work.
  - **The source** (`src`), named as in the guide.
  - **The common mistake** (`miss`), shown as "instead of / try".
  - **One action to try this week.**
  - **Recap:** one sentence.
- **Worked examples (3–4 min):**
  - Take two of the five examples. For each: the scene, the first attempt, the better attempt, and what changed.
  - The scene shows the first attempt, then the better one.
  - Then pause: "Before you watch the better version, what would you change?"
  - Name the other three examples as reading in the guide.
- **Step-by-step practice (about 3 min):**
  - each step (`do`, `how`, `time`, `done`) as a slide
  - the template shown on screen
  - the checkpoint
  - a reflection question
  - "Take the module quiz"

**Rules for scripts:**

- Short sentences and the learner as "you" / "vous".
- One idea per slide.
- Read the key words aloud as they appear.
- Use the examples' names and places from the guide. They are deliberately from around the world: keep that.

#### 4. Scene shots

For each lesson, no more than three scene clips of 5 to 15 seconds each: the hook, and the before/after in a worked example. Write each as one video prompt:

- Opening line: "Generate a realistic video of …".
- The reference map (`@image1`…).
- Timecoded beats, starting each with the shot type.
- Locks: "Keep all screens blank. No text, no logos, no flags or emblems."
- Audio: "No Music." and the sounds of the place.

Dialogue in scenes is added as voice-over or subtitles in the edit, not generated.

#### 5. Edit plan

- **Order:** sting (2 s), title slide (lesson number and title), the script in order, recap slide, end card (5 s): "Next: …", plus the AI line, "Slides and voice: … Images: created with AI." / « Images créées par IA. »
- **On-screen text** is added in the edit, never generated in footage.
- **Subtitles:** burned in for viewing without sound, plus `.vtt` files in EN and FR for the player's captions.
- **Chapters:** a timestamp list matching the script sections (00:00 Hook, 00:15 The idea…), used for YouTube chapters and the transcript.

#### 6. Delivery for each lesson

- **Video:** MP4 (H.264, AAC), at 1080p, plus a 480p or 720p version under about 25 MB for low data.
- **Captions:** `.vtt` captions EN and FR.
- **Transcript:** in EN and FR, as plain text built from the script with the chapter times.
- **Thumbnail:** 1280×720 with the lesson title added in the edit.
- **Description:** one sentence in each language.
- **Hosting:** one YouTube video per language (unlisted or public), with chapters in the description and captions uploaded. Record the video IDs for Part B.

### Rules for Part A

- **Accuracy:** only what the guide contains. If the guide's source is "widely attributed", say so. No invented statistics, testimonials or promises of jobs or promotion.
- **Original and licensed:** no copyrighted footage, music, images or slides from books. Diagrams are redrawn in our own style, with the source named. Check that the tools' terms allow educational and commercial use.
- **People:** fictional characters only, unless a real person has given written consent for their face or voice. No public figures shown or voiced. Quotes are read by the narrator with the author's name on screen.
- **No real branding:** no logos, emblems, flags or organisation names in footage.
- **Inclusive and respectful:** competent professionals in modern workplaces across regions. No clichés of poverty or exoticism, no stereotypes.
- **Accessibility:** subtitles always, large high-contrast text, nothing shown only in colour or only in sound.
- Plain language, British English spelling, natural French with "vous".

---

## Part B: embedding in the portal (for Claude Code)

**Status: built on 25 December 2026.** It's in `src/tutorials.js` (data, empty until videos exist), `src/tutorialsLib.js` (helpers and validation), `src/TutorialVideo.jsx` (player), `ModuleGuide.jsx`, `CourseCatalogue.jsx`, `t.vt` labels, `check-data.mjs` and `test/tutorials.test.mjs`. To add a video, add its entry to `src/tutorials.js` and run `npm run check`. The steps below stay as the specification.

Build the tutorial player into this repository. Read `src/ModuleGuide.jsx`, `src/CourseCatalogue.jsx`, `src/catalogue/access.js`, `src/i18n.js` and `scripts/check-data.mjs` first, and follow their patterns: Tailwind classes, `ldp-card`, labels in `STR.en` / `STR.fr`, and progress through `tp()`.

1. **Data:** create `src/tutorials.js` exporting `TUTORIALS`, keyed by module id. Each lesson entry:

   ```js
   { lesson: "what" | "c0".."c5" | "examples" | "steps",   // c = concept index
     yt: { en: "VIDEO_ID", fr: "VIDEO_ID" },
     dur: { en: 192, fr: 205 },              // seconds
     chapters: { en: [[0, "Hook"], [15, "The idea"]], fr: [...] },
     transcript: { en: "…", fr: "…" } }
   ```

   A lesson without videos is simply absent, so videos can be added one by one. If only one language exists, show it, with a note in the other language ("Video in English, French subtitles").
2. **Player:** create `src/TutorialVideo.jsx`.
   - **Click to load:** draw the poster in the portal's own style: ink background, the lesson title (the module title for the first lesson), the length and a play button. Don't use the YouTube thumbnail: `i.ytimg.com` is a Google request too. Load the iframe only on click, from `https://www.youtube-nocookie.com/embed/<id>?autoplay=1&rel=0&cc_load_policy=1&cc_lang_pref=<lang>&hl=<lang>&playsinline=1`, with `title`, `allow="autoplay; encrypted-media; picture-in-picture; fullscreen"` and `loading="lazy"`. Nothing is fetched from YouTube before the learner chooses to watch, which saves data and keeps their privacy.
   - **16:9 frame** that never overflows at 375 px.
   - **Chapters** as buttons that start the video at that time (`&start=<s>`, reloading the iframe).
   - **"Show transcript"** toggle with the transcript in the page.
   - **Data note:** "About {mb} MB. Prefer reading? The same content is below." Estimate the size at about 0.5 MB a minute for 360p.
   - Keyboard reachable, visible focus, tap targets of at least 24 px, an `aria-label` on play, and `lang` on the transcript.
3. **Placement in `ModuleGuide.jsx`:**
   - the lesson-1 video at the top of "What this module is about"
   - each concept's video inside that concept
   - the examples video above the worked examples
   - the steps video above the step-by-step practice

   No layout change for lessons without a video.
4. **Access:** in `preview` mode (paid course, no access), show only the lesson-1 video. Show the others as locked titles, matching the text. Note in the code that client-side locking and unlisted YouTube links are not real protection; real protection needs signed video URLs from a server.
5. **Progress:** when a learner opens a video, record it in progress category `vt` (key `<module>:<lesson>`), with a helper that only ever sets it (`tp()` toggles, so it doesn't fit). Show "Watched" on the poster. Don't count watch time, and don't track anything else.
6. **Catalogue:** in `CourseCatalogue.jsx`, show a small video icon next to each lesson that has a video, and the module's total video length.
7. **Labels:** add the labels to `STR.en` and `STR.fr` under `t.vt`: play, watched, minutes, show and hide transcript, chapters, data note, video in another language, locked.
   - Follow the glossary and French typography: non-breaking spaces before ":", "?" and "!".
   - The check fails otherwise.
8. **Checks in `scripts/check-data.mjs`:**
   - every `TUTORIALS` key is a real module id and every lesson key exists in that module's guide
   - video IDs match `^[A-Za-z0-9_-]{11}$`
   - chapters are in increasing order and within `dur`
   - each language that has a video also has a transcript
9. **Tests:** pure helpers (lesson key mapping, size estimate, chapter URL) get unit tests in `test/`, added to `npm run check`.
10. **Verify:**
    - `npm run check`, `npm run build` and `npm run check:links`
    - In the browser, in EN and FR, at 375 px and on desktop:
      - The video loads only after the click.
      - Chapters jump to the right time.
      - The transcript toggles.
      - Preview mode locks the right lessons.
      - "Watched" persists after reload.
    - Use a public, Creative Commons test video ID while real videos don't exist, and remove it before committing.
11. **Docs:** add the prompt and the data format to `README.md`.

Don't commit or deploy until asked.

---

## Example of a filled-in module block

```text
- Module: m3 Strategic Communication
- Free or paid: paid, first lesson free
- Languages: English and French
- Lessons to produce: all
- Length per video: 2–4 min, set by the content
- Presenter: voice-over only
- Voice: AI voice with a commercial and educational licence
- Tools: Google Slides; Seedance 2.5 in OpenArt; CapCut
- Series kit: none yet: create it
- Guide text: (paste m3 from src/guides/en.js and src/guides/fr.js)
```
