# Prompt: a visual upgrade for every module

A reusable prompt for Claude Code in this repository. It improves how each module looks and reads, from its card in the Curriculum and the catalogue to every section of its Study Guide. Each module gets its own visual identity, and the guide gets a clear path through it. The content stays the same: this is about presentation.

**Status:** phases 1 and 2 built on 27 December 2026; see `docs/visual-design-report-2026-12-27.md` for what changed and what is left open.

**How to use it:** give everything below the line to Claude Code in this repository. Each phase can be run on its own ("apply phase 1 only"). To change one module's look later, change its row in section 3 and in `src/modules/look.js`, then run `npm run check`.

## What the portal looks like now (27 December 2026)

What works and should stay:
- the palette (indigo ink, hibiscus, millet gold, baobab green), Newsreader headings, Public Sans text
- quiet cards
- the "First attempt / Stronger version" comparison in the worked examples
- the new concept diagrams

What holds the modules back:

1. **Every module looks the same.** A module is a line of text: "Weeks 1–2", a serif title, two Drive buttons. Nothing tells Module 1 from Module 9 at a glance, in the Curriculum, the Study Guide, the catalogue or the certificate.
2. **The guide is one long column with no map.** Six cards in a row (about it, concepts, vocabulary, examples, steps, self-check), often 6 to 10 screens long. There is no way to see what's inside, jump to a part or know how far you are.
3. **The order of learning is invisible.** The sections follow a real sequence: understand, see it done, practise, check. The design doesn't show it.
4. **Progress is scattered.** Ticked steps, watched videos, the quiz score and the self-check live in different places, and the module header shows none of them.
5. **Some parts are dense.** Five example buttons wrap onto three rows. "What changed" is a separate list that isn't linked to the stronger version. The vocabulary is a long two-column list. The self-check is a plain list.
6. **On phones the module tabs are cut off.** The seven tabs (Learn, Quiz, Resource Guide, Videos, Articles, Readings, Reflect) scroll sideways with no sign that more exist.
7. **Loading shows plain text.** "Loading…" appears while a guide loads, and the page jumps when it arrives.

**Decisions built into this prompt** (change them here if you disagree):

1. **One emblem per module, drawn from its own model.** A small original line drawing based on the module's signature idea, for example a 2×2 window for Module 1 (Johari) or a pyramid for Module 3. It's used wherever the module appears. No icons from icon sets for this, no clip art, no stock photos.
2. **Phase colour, not module colour.** Fourteen colours would be noise. The four phases each take one colour from the existing palette, and modules share their phase's colour. The language and voice modules share a fifth.
3. **No new fonts, no new palette, no images by default.** Everything is drawn in SVG or CSS with the colours already in `tailwind.config.js`. Illustrated scene pictures are an optional last phase, off unless asked for.
4. **Structure only where the content has it.** Numbers appear only for true sequences (the learning path, the steps). No all-caps labels, no decorative dividers, no effects on every card.
5. **One moment of motion.** A short reveal when the module header first appears, and none elsewhere. All motion is off under `prefers-reduced-motion`.
6. **Same content, same data.** No guide text is rewritten. New labels go in `src/i18n.js` in English and French, following the glossary.

---

You are a front-end developer and visual designer working on this repository (Vite, React 18, Tailwind 3, lucide-react). Read these first and follow their patterns:
- `src/App.jsx` (the Curriculum and Study Guide views)
- `src/ModuleGuide.jsx`, `src/CourseCatalogue.jsx`, `src/CertificateSample.jsx`
- `src/diagrams/`
- `src/i18n.js`, `src/data.js`, `tailwind.config.js`, `src/index.css`
- `docs/translation-glossary.md`

The portal serves programme participants in West and Central Africa and beyond, often on phones and slow connections. Design for that first.

## 1. Module identity (phase 1)

Create `src/modules/look.js`, with no React, exporting `LOOK`, keyed by module id:

```js
export const LOOK = {
  m1: { phase: "foundation", emblem: "window", model: "c1" }, // model: the concept whose diagram is the module's signature
  ...
};
export const PHASES = {
  foundation: { ink: "#9E721E", soft: "#FBF6EA", line: "#EED89A" }, // millet gold
  skills:     { ink: "#34508A", soft: "#EFF3FB", line: "#BFCFEC" }, // indigo blue
  advanced:   { ink: "#941C4A", soft: "#FCEFF3", line: "#F0B8CB" }, // hibiscus
  mastery:    { ink: "#25624A", soft: "#EEF6F2", line: "#B6DAC8" }, // baobab green
  language:   { ink: "#1C2541", soft: "#F2F4FA", line: "#C6CEE4" }, // indigo ink
};
```

Check every `ink` against white and against its `soft` for 4.5:1 contrast, and adjust within the palette if one fails.

Create `src/modules/Emblem.jsx`: one component, `<Emblem id size />`, with one original SVG drawing per module:
- simple line drawings on a 48×48 grid, 2 px strokes, one fill
- they read clearly at 20 px and at 96 px
- `aria-hidden="true"`, because the module title always appears next to it

Use the module identity in five places:
- **Curriculum:** each module card shows its emblem in a phase-coloured tile. The four phase bars at the top take the phase colours.
- **Study Guide header:** see section 2.
- **Catalogue:** each course card shows the emblem and a thin phase-coloured top edge.
- **Certificate sample:** the emblem, small, next to the course title.
- **Dashboard:** "Next up" shows the emblem of the next module.

## 2. The Study Guide page (phase 2)

### 2.1 Module header

Replace the current header ("Weeks 1–2", title, Drive buttons) with one block, without making the page longer on phones:
- **Left:** emblem (56 px on desktop, 40 px on phones) in a phase-coloured tile. Then the phase and weeks ("Foundation, weeks 1–2") in small text, and the title in Newsreader.
- **Below the title:** the module's first sentence (from the guide's `def`) as a one-line summary. On phones it wraps to two lines at most, then is cut with an ellipsis. The full text stays in "What this module is about".
- **At a glance,** one line of plain facts, each with its own icon:
  - "8 lessons, 5 diagrams, 6 steps, 1 quiz"
  - total video minutes when videos exist
  - about how many hours (from the catalogue's `WEEKS × HOURS_PER_WEEK`)
- **Progress:** one bar made of the module's parts (steps ticked, videos watched, quiz passed), with a text label: "4 of 13 done". It uses the existing progress data, not a new store.
- **Drive buttons:** keep them, but make them quieter (text buttons on the right on desktop, under the facts on phones).
- **Motion:** the one reveal on first view. The emblem draws its stroke over 400 ms, nothing else moves. None under reduced motion.

### 2.2 Tabs

- **Desktop:** keep the tabs in one row.
- **Phones:** show fade edges with a scroll hint when tabs are hidden, scroll the active tab into view, and keep the 24 px minimum tap target. Use `role="tablist"` if the tabs are tabs (check how they behave now and keep that behaviour). Don't rename them.

### 2.3 Learning path inside "Learn"

The sections are a sequence, so show it.

- **A path strip under the tabs** with four stages, grouping the existing sections:

  | Stage | Sections |
  |---|---|
  | 1 Understand | What this module is about, Key concepts |
  | 2 See it done | Worked examples |
  | 3 Practise | Step by step, with the template |
  | 4 Check | Self-check, quiz |

  Vocabulary sits with Understand, as a reference. Each stage links to its section and shows a tick when its part of the progress is complete. The stages follow the page as you scroll:
  - **Desktop:** a slim sticky rail beside the guide column, if the layout has room at `lg`, otherwise sticky at the top.
  - **Phones:** a compact sticky bar under the header that shows the current stage. Tapping it opens the list.
- **Wayfinding:** the current section is marked with `aria-current="location"`, found with IntersectionObserver, not scroll handlers.
- **Section headings:** each heading takes its stage number and name ("1 Understand: Key concepts"). Keep the numbering light: a small phase-coloured number, not a big badge.

### 2.4 Section by section

- **What this module is about:**
  - Show the module's signature diagram (`LOOK[id].model`) here as a large "model at a glance", above the outcomes, using the existing `ConceptDiagram`.
  - In Key concepts, that concept then shows a short "See the model above" link instead of drawing it twice.
  - Outcomes become a checklist with the phase-coloured tick.
- **Key concepts:**
  - Each concept becomes a card with a header: its number in the module (they are taught in order), its name, and the source on the right in small text.
  - Above the list, an index of the concept names as chips that jump to each card. On phones the chips scroll sideways.
  - "Why it matters" and "Common mistake" become two side-by-side panels on desktop and stacked on phones. The mistake panel uses the hibiscus line already used for "Stronger version", so the two meanings stay distinct.
- **Vocabulary:**
  - A search box (accent-insensitive, using the existing `fold` helper if present) and A to Z jump letters when there are more than 12 words.
  - Each word is a compact row: the word and part of speech, the definition, and the example on demand. Keep the bold term inside the example.
- **Worked examples:**
  - Replace the wrapping buttons with a selector that stays on one line: a segmented control on desktop, a select-style menu on phones.
  - The scene line gets a small heading with who and where, taken from the scene's first sentence. Don't invent new facts.
  - In "Stronger version", number the passages that "What changed" explains: add markers ①②③ in the text that match the numbered changes below. Mark them by hand in the data only if the guide's sentences make the match clear. Otherwise keep the list as it is for that example and record it in the report.
  - Keep the first attempt on a grey panel and the stronger version on white with the hibiscus line.
- **Step by step:**
  - A progress bar and the total time ("about 2 h 10 in all", summed from the steps).
  - Each step as a row on a vertical line that connects the step circles, with a done step filled in green.
  - The template block gets a heading and the existing copy button.
- **Self-check:**
  - The reflection questions become numbered prompts, each with a short note field. Save the notes with the existing progress data (a new category such as `sc`, key `m1:0`), in localStorage only.
  - The checkpoint becomes a highlighted closing panel with the phase colour, the flag icon and the quiz button. When the quiz has been passed, the panel shows the score.

### 2.5 Loading

- **Skeleton:** replace "Loading…" with a skeleton of the header and the first card, at the final height so nothing jumps. Keep `role="status"` with a visually hidden "Loading".
- **Pages without a guide:** "reading" and any module without a guide keep their current pages, with the new header only.

## 3. The plan for each module

The emblem is an original line drawing of each module's signature idea. Signature diagram = `LOOK[id].model`.

| Module | Phase | Emblem (what to draw) | Signature diagram | Module-specific touch |
|---|---|---|---|---|
| m1 Self-Awareness & Personal Brand | foundation | a window split in four, one pane filled | c1 Johari window | worked examples: a small "Blind spot" note where an example is about feedback received |
| m2 Executive Presence Fundamentals | foundation | three columns under a roof line | c0 three pillars | the steps of composure practice show a "say it out loud" marker where the guide asks you to speak |
| m3 Strategic Communication | skills | a pyramid of three tiers | c0 pyramid principle | the template block is styled as a one-page brief (heading, answer first, three supports) |
| m4 Influence Without Authority | skills | three linked nodes around a centre | c1 stakeholder map | if a step asks you to map stakeholders, link the step to the stakeholder diagram |
| m5 Public Speaking Mastery | skills | three rising bars (rule of three) | c1 motivated sequence | the template block shows the five stages as headed blocks |
| m6 Senior Leadership Engagement | advanced | a page with an arrow up into a tick | c0 decision-ready | the template is styled as a decision memo (question, options, recommendation, risks) |
| m7 Crisis Communication & Adaptability | advanced | a circular arrow with four ticks | c4 after-action review | the holding-statement template looks like a message card |
| m8 Visionary Leadership | advanced | three concentric rings | c0 start with why | — |
| m9 Organisational Navigation | mastery | an iceberg with a waterline | c0 three levels of culture | — |
| m10 Representative-Level Readiness | mastery | a bridge arc between two posts | c2 STAR | the STAR template shows the four parts as headed blocks |
| m11 Legacy & Sustainable Impact | mastery | a seedling growing from a curved line | c0 GROW | — |
| vocal Vocal Training | language | a sound wave with a pause gap | c3 pace and pause | steps that ask you to record link to the Voice studio |
| eng Polish Your English | language | a speech bubble with a stress mark | c2 word stress | — |
| fra Polish Your French | language | guillemets « » | c0 register | — |

Rules for the module-specific touches:
- Use only what the guide's own data supports.
- If a template doesn't split cleanly into the parts named, keep the plain copy block and list it in the report.
- Keep the copied text the same as now, for every template: only the display changes.

## 4. Optional phase 3: scene illustrations (only if asked)

Each worked example could get a small header illustration of its scene, using the cast and places in `docs/videos/series-kit.md`, so videos and guides match.

- **Original images only:**
  - drawn or AI-generated by the team, with the generator's terms checked
  - no stock photos, no real people, and no logos or organisation branding
- **One style for all:** flat, warm, the portal palette, realistic and modern settings in West and Central Africa and elsewhere, people shown with dignity.
- **Weight:** WebP, at most 60 KB each, at most 640 px wide, `loading="lazy"`, `width` and `height` set, with alt text in both languages describing the scene.
- **Data:** add `img` to the example data only after the files exist. Missing images show nothing.

Do not start this phase unless the request says so.

## 5. Accessibility and quality floor

- **Contrast:** 4.5:1 for text and 3:1 for the parts of controls and progress bars.
- **Keyboard:** every new control works by keyboard with a visible focus ring. The path strip, chips and example selector have correct roles and `aria-current` or `aria-selected`.
- **Screen readers:** emblems are hidden from them; progress bars carry text ("4 of 13 done") as well as the bar; skeletons are `aria-busy` on the region.
- **Small screens:** nothing overflows at 320 px, text is at least 13 px, and tap targets are at least 24 px.
- **Motion:** none under reduced motion.
- **Both languages:** English and French labels, French typography as enforced by `check-data` (non-breaking spaces), and the glossary.
- **Bundle:** keep the main bundle within 5 KB gzipped of its current size. Emblems are small SVG components, and the guide view stays lazy-loaded.

## 6. Checks and tests

- **`scripts/check-data.mjs`:**
  - every module in the curriculum and catalogue has a `LOOK` entry
  - every `emblem` exists in `Emblem.jsx`
  - every `model` names a concept that has a diagram
  - every phase exists in `PHASES`
- **`test/look.test.mjs`** (added to `npm run check`):
  - the phase colours pass contrast
  - the step time sum parses the guide's time strings in English and French ("10 min", "1 h", "1 h 30", "20 minutes")
  - the who-and-where line falls back to nothing when the first sentence doesn't fit

## 7. Verify

1. `npm run check`, `npm run build` (report the main bundle size before and after) and `npm run check:links`.
2. **In the browser on localhost,** in English and French, at 320 px, 375 px, 768 px and desktop:
   - **Curriculum:** emblems and phase colours.
   - **Study Guide:** for Module 1, one module from each phase (m3, m6, m9) and Polish Your French, check the header, the path strip (scrolling, jumping, current stage), each section and the self-check notes. Reload to confirm the notes are kept.
   - **Catalogue and certificate sample.**
   - **Keyboard only:** go through one full guide.
   - **Reduced motion:** turn it on and confirm nothing moves.
3. **Locked preview:** a paid course without access shows the new header, the path strip limited to what is open, and the existing preview content. Test it without creating accounts, with a temporary local override removed afterwards.
4. **Report:** write `docs/visual-design-report-<YYYY-MM-DD>.md` with:
   - before and after descriptions per area
   - screenshots reviewed (described, not stored, unless asked)
   - templates and examples left plain, and why
   - bundle sizes
   - anything left open

Don't commit or deploy until asked.
