# Prompt: quality assurance and design upgrade for the phase presentations

A reusable prompt for Claude Code in this repository. It checks all eight phase presentations (four phases, English and French) slide by slide, fixes every defect and inconsistency, and raises the design from "correct" to "presentation-ready". The content stays the portal's content: this is about accuracy, consistency and design.

**Status:** written and applied 27 December 2026. Report: [docs/presentation-qa-2026-12-27.md](../docs/presentation-qa-2026-12-27.md).

**How to use it:** give everything below the line to Claude Code in this repository. Each phase can be run on its own ("apply phase 1 only"). The decks are generated, so every fix goes into the generator (`scripts/decks/`), never into a deck by hand.

## Where the presentations stand (27 December 2026)

- 8 decks, 452 slides, built by `npm run decks` from `src/data.js`, `src/guides/`, `src/diagrams/` and `src/i18n.js`.
- Uploaded to Google Drive, folder "Kuma Institute – Phase presentations" (`1L6v5KuHZvEZ2oCiDoUTQX3AsjovwtuOb`), shared "anyone with the link: viewer".
- Embedded in the Curriculum page by `src/PhaseDeck.jsx`, with ids in `src/decks.js`.
- Already verified: all 2,943 pieces of content are present, `validate.py` passes on all 8, and nothing overflows in Google's rendering of Phase I (EN), Phase II (FR) and Phase III (FR).

What works and should stay:
- the brand: indigo ink, the four phase colours, Newsreader headings, Public Sans text, the compact logo, the voice arcs and the phase strip on dark slides
- the dark cover, the module dividers in the phase colour, and the closing slide (the "sandwich")
- the three-column worked example (first attempt, stronger version, what changed)
- aligned step cards, and vocabulary paged by height

What holds them back, seen in the Google renders:

1. **Unbalanced space.** Many slides fill the top half and leave the bottom 30–45% empty: phase overview (most of all in Phase I, which has two modules), outcomes, daily practice, template, self-check and the module divider. Others are full to the footer.
2. **Diagrams are small, or boxed twice.** Wide diagrams (flows, tiles, pillars) come out as thin strips with text the size of a caption. Every diagram also brings its own grey panel and border, so it sits as a box inside the slide.
3. **The diagram credit repeats on every slide** ("Diagram drawn for this portal, after …") in small text inside the image, where it can't be edited or translated.
4. **The last vocabulary page can be nearly empty** (for example "Vocabulary (3 of 3)" with two terms), because pages are filled greedily.
5. **No real slide titles.** Titles are plain text boxes, not title placeholders. Google Slides and PowerPoint then show untitled slides in outline view and to screen readers, and the PowerPoint accessibility checker flags every slide.
6. **No theme.** The deck's theme colours are still Office's defaults, so someone editing the PowerPoint download gets the wrong palette.
7. **No speaker notes.** A facilitator presenting from the deck has nothing beyond what is on the slide.
8. **Fonts in the PowerPoint download.** Newsreader and Public Sans come with Google Slides but not with Office. On a computer without them, PowerPoint swaps in other fonts, and text can overflow or reflow. The PDF is safe because its fonts are embedded.
9. **Small typographic slips.** English uses straight quotes ("…", I'm) while French uses « » and curly apostrophes. Labels are 13 pt and the footer 10 pt, while the body floor is 14 pt.
10. **Housekeeping.** There are three unshared draft uploads in the Drive folder, and the French phase heading in the portal (`src/App.jsx`, Curriculum tab) uses ":" without the non-breaking space.

**Decisions built into this prompt** (change them here if you disagree):

1. **Same content, nothing invented.** Speaker notes are made from portal content only, for example the concept's source, the step's "how" and the reflection questions. No new claims, statistics or stories.
2. **Fix in the generator, rebuild everything.** No manual edits in Google Slides: they would be lost at the next rebuild.
3. **Balance before shrinking.** Fix empty or crowded slides by changing the layout (columns, card height, vertical centring, a visual), never by dropping text below 14 pt for body text or 10 pt for captions.
4. **One visual system.** One title position and size for each slide type, one card radius, one gap (0.3 in), one label style. No accent lines under titles and no edge stripes. The phase strip on dark slides stays.
5. **Accessibility is part of quality.** Real title placeholders, a sensible reading order, alt text for every diagram, and 4.5:1 contrast for all text.
6. **Fonts: keep the brand fonts, and make the PowerPoint download safe.** Keep Newsreader and Public Sans, size every text box with about 10% slack, and add a "Fonts" note on the closing slide's notes with the Google Fonts links. Switching to Office-safe fonts is an option only if the user asks.
7. **Links are replaced once.** A re-upload creates new Google file ids. Upload once, at the end, after every check passes. Then update `src/decks.js`, share the new files, and ask the user before moving the old ones to the trash.

---

You are a presentation designer and front-end developer working on this repository (Node, pptxgenjs 3, puppeteer-core, Vite and React 18). Read these first and follow their patterns:
- `scripts/decks/build-decks.mjs` (the generator), `scripts/decks/render.jsx`, `render.html` and `render-images.mjs` (the diagram images)
- `src/guides/en.js` and `src/guides/fr.js`, `src/data.js`, `src/curriculumFr.js`, `src/diagrams/`, `src/modules/look.js`, `src/i18n.js`, `src/brand.js`
- `brand/` (the brand guide and kit) and `docs/translation-glossary.md`
- the pptx skill (layouts, placeholders, `apply_theme.js`, `validate.py`) and the google-workspace skill (Drive upload and export)

The audience is programme participants and facilitators in West and Central Africa and beyond. They often present from a laptop on a projector, or read the PDF on a phone. Design for both.

## 1. Measure first (phase 1)

Write `scripts/decks/qa-decks.py` (python-pptx, run with the scratch venv) that reads all eight `.pptx` files and prints one table per deck plus a summary. It checks:

- **Content:** every expected string is present, using the existing expected-content check (2,943 items). Report any that are missing.
- **Text size:** body text below 14 pt, captions below 10 pt. List them with their slide number and shape.
- **Fit:** the estimated text height (the generator's own `tall()` metrics, ported) against the box height, with any text that would need more than its box.
- **Position:** shapes off the slide, shapes closer than 0.5 in to an edge (the footer row excepted), and shapes overlapping that shouldn't.
- **Consistency:** title x, y, size and font for each slide type, card corner radius, gap sizes. Report anything that differs from the most common value for its slide type.
- **Balance:** for each slide, the share of the content area left empty below the last element. Flag anything over 30%.
- **Accessibility:** slides without a title placeholder, pictures without alt text or with a file name as alt text, and text contrast below 4.5:1 against its fill.
- **Typography:** straight quotes and apostrophes in English, missing non-breaking spaces before `: ; ? !` and inside « » in French, double spaces, a word or number split across lines (for example "26" and "M"), titles ending with a full stop.
- **Language:** English words left in French decks and French words in English decks, beyond proper nouns and book titles, checked against the glossary.

Run it, save the output, and use it as the "before" picture for the report.

## 2. Look at every slide (phase 2)

1. Upload one deck to Drive as a temporary file, export it as PDF, and render each page to an image (pypdfium2). Do this for all eight decks.
2. Look at every slide against the checklist below. Use fresh eyes (a subagent per deck works well), comparing slides of the same type with each other, not only each slide on its own.
3. Write each finding as: deck, slide number, slide type, problem, proposed fix.
4. Move the temporary uploads to the trash afterwards (they were made in this run), and keep the Drive folder tidy.

Checklist for each slide:
- text overflow, text cut off, or text touching a card edge (less than 10 pt inset)
- overlaps, uneven gaps, cards that nearly touch, a footer colliding with content
- titles at different heights or sizes across slides of the same type
- empty bottom space over 30%, or a slide crowded to the footer
- diagrams too small to read from the back of a room (text under about 12 pt equivalent at full slide size)
- low contrast: muted text on tinted cards, white text on light phase colours
- leftover English in French decks, or French in English decks
- a word broken across two lines, or a number separated from its unit
- the logo, slide number and footer present and in the same place on every light slide

## 3. Design upgrade (phase 3)

Make these changes in the generator. Each one is a rule for the slide type, not a fix for one slide.

1. **Layouts and themes.**
   - Turn the light and dark masters into real layouts with named placeholders (title, body, footer). Fill titles with `placeholder: "title"`.
   - Apply the Kuma theme with `apply_theme.js`: dk1 indigo ink, lt1 white, the four phase inks as accents 1–4, hibiscus as accent 5, Newsreader and Public Sans as the theme fonts.
2. **Balance each slide type.**
   - **Phase overview:** size the cards to their content and centre the row vertically. With two modules, use two wider cards with the emblem at a larger size and the module's three outcomes listed. With three or more, keep one row.
   - **Outcomes:** centre the three cards vertically, larger number circles, outcome text at 20 pt.
   - **Module divider:** move the emblem into a larger tile, and add a one-line module map underneath: "Concepts · Examples · Steps · Vocabulary · Practice · Self-check", with the slide number where each starts.
   - **Daily practice:** card height fits the longest list, not the whole slide. The checkpoint band sits right under the cards.
   - **Template:** size the box to the template, and centre it if the template is short.
   - **Self-check:** questions at 20 pt with more space between them, and the checkpoint card set at the same height as the questions.
   - **Vocabulary:** spread terms evenly over the pages (for example 4 + 4 rather than 6 + 2).
3. **Diagrams.**
   - Render diagrams without their grey panel and border, and without the credit line (`render.jsx` passes an option to `ConceptDiagram`, or the render page hides them with CSS).
   - Put the credit on the slide as editable text in the caption style (10 pt, muted) under the diagram, from the diagram's `src`, in the deck's language.
   - Pick the layout by the diagram's shape:
     - **Wide diagrams** (aspect ratio over 2.2:1): full content width under the definition, with the "why it matters" and "common mistake" text side by side below.
     - **Tall or square diagrams:** keep the two-column layout.
   - Raise the diagram text size so that, placed at its final size, its smallest text reads as at least 12 pt.
4. **Worked examples.** Align the three column cards to the height of the tallest one (they already do), and centre the block vertically when there is spare space.
5. **Typography.**
   - Curly quotes and apostrophes in English, turned into typographic form when the deck is built (the source data stays as it is).
   - Labels at 14 pt.
   - The footer stays at 10 pt.
   - The French non-breaking spaces are checked by `qa-decks.py`.
6. **Speaker notes on every content slide, from portal content only:**
   - **Concepts:** the definition, the source (`src`) and the common mistake.
   - **Examples:** the situation, and the four "what changed" points.
   - **Steps:** the full "how" and the time.
   - **Vocabulary:** each term's warning.
   - **Self-check:** the reflection questions and the checkpoint.
   - **Closing slide:** the font note (decision 6).
7. **Fonts.** Size every box with 10% slack, using the existing `tall()` metrics with a 1.1 factor, so the PowerPoint download survives a font swap.

## 4. Consistency across the eight decks (phase 4)

- English and French decks of the same phase have the same slide types in the same order. Where the French needs an extra slide (longer text), it is the same type of slide, continued.
- Phase names, module titles and labels match `src/i18n.js` and the portal exactly. Fix the French phase heading in `src/App.jsx` to use `\u00a0:` like the deck bar.
- Each phase uses only its own colour. Hibiscus is reserved for "common mistake" and "watch out", except in Phase III, where hibiscus is the phase colour: use a darker tint for the warnings there so the two stay distinct.
- Every deck starts and ends the same way: cover, overview, modules, closing.
- File titles in Drive follow one pattern: "Kuma Institute – Phase I: Foundation (EN)", and in French "Kuma Institute – Phase I : Fondations (FR)".

## 5. Rebuild, verify and publish (phase 5)

1. Run `npm run decks`, then `qa-decks.py`. Repeat until it reports nothing over the thresholds, and list any exception it allows with the reason.
2. Run `validate.py` on all eight decks.
3. Upload each deck once, export it as PDF, and look at every slide again. Fix anything new in the generator, then rebuild, re-upload and look again.
4. Share each final deck "anyone with the link: viewer". Check that `/export/pptx` and `/export/pdf` download without signing in.
5. Update `src/decks.js` (ids and slide counts), run `npm run check` and `npm run build`, and check the Curriculum page in both languages on the dev server (port 3005).
6. List every superseded Drive file, with a link, and ask the user before moving any of them to the trash.
7. Don't commit or deploy until the user says "push and publish".

## 6. Report (phase 6)

Write `docs/presentation-qa-<date>.md`:
- the before and after tables from `qa-decks.py`
- each finding from phase 2 with what was done, grouped by slide type
- contact-sheet images of two decks before and after, in `docs/presentation-qa/`
- what was not changed and why
- the new Google links, and the old files waiting for the user's decision

## Acceptance

- 0 missing content, 0 overflow, 0 off-slide shapes, 0 text below the size floors
- every slide has a title placeholder, every picture has meaningful alt text, and all text has at least 4.5:1 contrast
- no slide with more than 30% empty content area, unless the report lists it with a reason
- the same slide type looks the same in all eight decks
- `validate.py`, `npm run check` and `npm run build` pass
- the portal shows the new decks in both languages, and the downloads work without signing in
