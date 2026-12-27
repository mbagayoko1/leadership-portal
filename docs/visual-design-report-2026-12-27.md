# Module visual upgrade: report, 27 December 2026

Built from [`prompts/module-visual-design.md`](../prompts/module-visual-design.md), phases 1 and 2. Phase 3 (scene illustrations) was not started, as the prompt says.

## Before and after

| Area | Before | After |
|---|---|---|
| Module identity | A line of text per module | Each module has an original emblem drawn from its model (`src/modules/Emblem.jsx`), in its phase colour (`src/modules/look.js`): Foundation gold, Skill Building blue, Advanced hibiscus, Mastery green, language modules ink |
| Curriculum | Plain module rows | Emblem tile on every module, a phase-coloured bar beside each phase heading, a phase dot in the route |
| Dashboard, "Your next step" | Hibiscus top line, title | Phase-coloured top line, emblem beside the title |
| Catalogue | Plain cards | Phase-coloured top edge, emblem beside the course title |
| Certificate sample | Course title | Emblem beside the course title |
| Study Guide header | "Weeks 1–2", title, two outline buttons | One block: emblem (draws in once), phase and weeks, title, one-line summary, the module at a glance (lessons, diagrams, steps, quiz, video minutes when any, hours) and one progress bar (steps, videos, quiz). Drive links as quieter text links |
| Study Guide tabs on phones | Cut off with no hint | Fade edges show more tabs, and the active tab scrolls into view |
| Learn: structure | Six cards in a row | A sticky learning path: 1 Understand, 2 See it done, 3 Practise, 4 Check. It marks the current stage (`aria-current="location"`), jumps to a stage, and ticks stages whose progress is complete |
| What this module is about | Text and outcomes | Adds "The model at a glance": the module's signature diagram (for example the Johari window, the pyramid, the iceberg). Outcomes ticked in the phase colour |
| Key concepts | A definition list | Numbered concept cards with the source in the header, a row of chips to jump to each concept, and "Why it matters" and "Common mistake" as two panels. The signature concept links to the model above instead of drawing it twice |
| Vocabulary | A long two-column list | Accent-insensitive search, compact rows, the example opens on demand. A to Z letters appear above 12 words; every module has 8, so they don't show yet |
| Worked examples | Five buttons wrapping onto three rows | A list of titles beside the example (desktop) or a menu (phones). Who and where from the first sentence, for example "Aminata, monitoring and evaluation analyst, Dakar". "What changed" is numbered, and changes that quote the stronger version are highlighted in it with the same number |
| Step by step | A list | A progress bar, the total time of set tasks ("About 2 h 30 of set tasks", with ongoing practice counted apart) and steps on a timeline that turns green as they are done |
| Self-check | A plain list and a note | Numbered questions, each with a notes field saved with your progress. The checkpoint is a closing panel in the phase colour with the quiz button and the best quiz score |
| Loading | "Loading…" text | Skeletons at the final layout, with a screen-reader status |

## Data and code

- **New files:**
  - `src/modules/look.js` (identity, colours and text helpers, no React)
  - `src/modules/Emblem.jsx`
  - `src/modules/ModuleHeader.jsx`
  - `src/guideKit.jsx` (the guide loaders and `Bolded`, moved here so the guide view loads lazily)
- **New labels:** `t.ml` in English and French.
- **Self-check notes:** private to the browser, under `scnotes_<username>` (note key `m1:0`), never in the shared progress record, so they don't sync to a backend. Renaming or deleting an account moves or removes them. Notes saved inside progress by the first published version are moved to the private key at the next sign-in. Empty notes are removed.
- **Checks:**
  - `check-data`: every module has a look, a known phase, a drawn emblem and a signature diagram
  - `test/look.test.mjs` (33 tests):
    - contrast of every phase colour
    - step-time parsing in English and French
    - who-and-where extraction and its fallback
    - change markers that never alter the guide text

## Choices made during the build

- **Route bars keep their status colours** (complete, next, ahead) because the legend explains them. The phase colour appears as a dot by each phase name instead.
- **The learning path sits at the top of the guide, not in a side rail.** On wide screens the left column already holds the module list.
- **Current-stage tracking reads section positions on scroll** (once per frame). The first version used IntersectionObserver, as the prompt said, but stopped updating after the guide re-rendered.
- **Worked examples:** the two attempts are stacked, because they were cramped side by side next to the list of titles.
- **Who and where:** found in 136 of 140 scenes (both languages). The 4 written differently ("Isabel leads a team in Montevideo…") show no line rather than a guess.
- **Change markers:** 20 of 232 changes in each language quote the stronger version word for word and get a marker. The others paraphrase, so their numbers stand alone. No guide text was edited to add markers.
- **Total time:** counts only one-off tasks ("20 minutes", "One hour"). Recurring or open-ended steps ("10 minutes daily", "During meetings") are counted as ongoing practice.

## Checks

- `npm run check`: all pass (including the new 33 look tests). `npm run build`: passes.
- **Bundle:** main 212.55 → 214.26 KB gzipped (+1.7 KB, within the 5 KB budget). The Learn view now loads in its own 6.9 KB chunk.
- **In the browser (localhost):**
  - all 14 guide modules and Reading in English and French at 320 px: no overflow
  - visual review at 320 px (Module 9 in French: header, path strip, iceberg)
  - at the default pane width: Module 1 header, model, concepts, examples, steps, self-check; Curriculum, catalogue, certificate sample, Dashboard
  - at 1280 px: wide layout with the module list, and Module 4's examples
  - path strip: scrolling and jumping update the stage, including after switching modules, and focus moves to the section
  - progress bar: ticking a step updates "1 of 7 done", which was then unticked
  - notes: saved, kept after a reload, then removed
  - locked preview: tested with a temporary local override, removed afterwards. The header shows no progress or Drive links, and the path strip opens only stage 1
  - no console errors
- **Not separately tested:** the reduced-motion setting. The emblem draw-in and the skeleton pulse are switched off by CSS under `prefers-reduced-motion`, but the browser pane can't emulate it.

## Left open

- **Module-specific touches (section 3, last column), not built:**
  - templates styled as a decision memo, STAR blocks or a one-page brief
  - links from steps to the stakeholder diagram or the Voice studio

  The templates are free text in each guide, and splitting them reliably needs per-template data. They stay as copyable text blocks, unchanged.
- **Phase 3 scene illustrations:** only on request.
