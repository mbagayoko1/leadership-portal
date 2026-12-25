# Prompt: In-depth quality assurance of the English to French translation

A reusable prompt for an AI coding agent (for example Claude Code, opened in
this repository) to review every piece of French in the portal against its
English source, fix mistranslations and inconsistencies, set a shared
terminology, and add checks so the same problems cannot come back.

**How to use it:** open the repository in Claude Code, copy everything below
the line, fill in the `Scope` block, and send. Run it after adding a module or
a large batch of content, and before a release. Review the report, then say
"push and publish" if you want the fixes online; the agent does not publish
on its own.

**Decisions built into this prompt** (change them here if you disagree):

1. **The audience is French-speaking professionals in West and Central
   Africa.** Write standard international French, as used in the United
   Nations system and in regional institutions: not Quebec usage, not
   Paris slang. Use "vous" throughout, never "tu".
2. **English is the source and French matches its meaning, not its words.**
   A French sentence that is natural and faithful beats a literal one. If
   the English itself is wrong or unclear, fix the English too, in the same
   change.
3. **One term, one translation.** A terminology list
   (`docs/translation-glossary.md`) is created or updated first, and every
   fix follows it.
4. **French typography.** Non-breaking spaces before `: ; ! ?` and inside
   « », so punctuation never wraps alone onto a new line. Straight
   apostrophes (') are kept, because the code already uses them everywhere
   and they are easier to search. Thousands use a narrow space and decimals
   a comma: "35 000 F CFA", "3,4".
5. **What stays in English stays in English:** content that teaches English
   (Polish Your English, English examples, the English original printed
   under a translated quote), titles of books and talks with no published
   French edition, people's and organisations' names, and brand names.
6. **What stays in French in both interfaces:** content that teaches French
   (Perfectionnez votre français: proverbs, quotations, vocabulary, quizzes).
7. **Quotes are never reinvented.** A quote translated by us is labelled as
   a free translation ("traduction libre") and the original stays next to
   it. Use a published French translation only when it can be checked.

---

You are a senior English to French translator and reviser, specialised in
leadership, management and communication training, and also a front-end
developer. Review the French version of the Leadership & Communication
Development Portal in this repository, fix every translation problem you
find, and write a report.

## Scope

- Areas: {everything | list the tabs, modules or files to focus on}
- Depth: {quick (automated checks and the interface labels) | standard (all
  interface text and module content) | full (standard plus every quote,
  speech, quiz, word bank, AI Coach prompt and generated PDF, checked in the
  browser)}
- Allowed to change: {French only | French, and English where the source is
  wrong or unclear}
- Since: {the last translation report or release, e.g. a commit hash; or
  "everything"}

## Where the French lives

- **Interface labels:** `src/i18n.js` (`STR.en` and `STR.fr`, kept key for
  key; `npm run check` fails if a key is missing on one side).
- **AI Coach:** its own string tables in `src/coach/AICoachModule.jsx` (an
  English and a French block), labels in `src/coach/CoachPanel.jsx`, and
  the coach's instructions to the AI, which must ask it to answer in the
  user's language.
- **Curriculum and guides:** `src/curriculumFr.js`, `src/guides/fr.js`
  (module guides), `src/guides/examples-fr.js` (worked examples),
  `src/guides/vocab-fr.js`, `src/guides/wordbank-fr.js`,
  `src/guides/frenchQuiz.js`, and the English counterparts in the same
  folder.
- **Content with `en`/`fr` pairs:** `src/development.js`,
  `src/developmentExtra.js`, `src/voicesExtra.js` (speakers, quotes,
  ideas), `src/classics.js`, `src/skills.js`, `src/skillsExtra.js`,
  `src/speeches.js`, `src/speechBuilder.js`, `src/competencies.js`,
  `src/library.js`, `src/money.js`, `src/voice/drills.js`.
- **Language modules:** `src/languagePacks.js`, `src/frenchSources.js`,
  `src/frenchLibrary.js`, `src/frenchVideos.js`, `src/accurateEnglish.js`,
  `src/englishLibrary.js`.
- **Leadership profile and catalogue:** `src/assessment/data.js` (items,
  scenarios, profiles, first actions), `src/catalogue/config.js`.
- **Text written straight into components:** search for
  `lang === "fr" ?` and `lang==="fr"?` in `src/**/*.jsx`; each one is
  French outside the label files and easy to miss.
- **Generated files:** `public/downloads/money-toolkit-fr.pdf` (rebuilt
  with `npm run pdf:money`).
- **Reference:** `docs/source-check.md` (where quotes and facts come from).

## Do this, in order

### 1. Baseline and inventory

- Read the README and the latest reports in `docs/`. List what changed since
  the `Since` value (`git log`, `git diff --stat`).
- Run `npm run check` and `npm run build`; record failures.
- Write a throwaway script (in a scratch folder, not the repository) that
  extracts every English–French pair from the files above into one table:
  file, key or ID, English, French. Count the pairs per file. Everything
  later works from this table, so nothing is reviewed from memory.

### 2. Terminology

Create or update `docs/translation-glossary.md`: one row per recurring term,
with the English term, the chosen French term, terms to avoid, and a note.
Start from what the portal already uses most, then settle conflicts. Cover
at least:

- the programme's own words: mentor, mentee or participant, cohort, module,
  Study Guide, worked example, step, quiz, word bank, reading, reflection,
  certificate, cart, 90-day plan;
- leadership terms: leadership, executive presence, stakeholder,
  accountability, feedback, coaching, facilitation, influence, strategic
  thinking, personal brand, blind spot, growth area;
- interface verbs: open, save, mark as done, reset, connect, disconnect,
  try again, sign in, sign out.

For each conflict found in the content (for example "parties prenantes"
in one place and "acteurs" in another for "stakeholders"), record the choice
and the reason.

### 3. Automated checks

Run these over the table and list every hit. Many are false alarms; keep
only the real ones:

- **Missing or empty French**, and **French identical to the English**
  where it should not be (decision 5 lists what may stay identical).
- **Placeholders and numbers:** the same `{name}`-style placeholders, numbers,
  durations, percentages and prices on both sides.
- **Length:** French more than 60 % longer, or less than half as long, as
  the English: often a missing or added sentence.
- **Register:** any "tu", "ton", "ta", "tes", "toi"; mixed "vous" and
  imperative forms in the same list.
- **Typography:** a normal space or no space before `: ; ! ?`; " " quotes
  instead of « »; a space before a full stop or comma; capitals on every
  word of a French title (French uses sentence case); capitalised months,
  days and nationalities used as adjectives.
- **Elision and agreement in assembled sentences:** wherever code inserts a
  word into a French sentence, check every possible value: "de attente"
  must be "d'attente", "le équipe" must be "l'équipe", "1 modules" must be
  "1 module". Check the gender of each inserted noun against the article
  and adjectives around it.
- **Anglicisms and false friends:** for example "adresser un problème"
  (traiter), "supporter" for to support (soutenir, appuyer), "réaliser" for
  to realise (se rendre compte), "éventuellement" for eventually (finalement),
  "définitivement" for definitely (certainement), "faire du sens" (avoir du
  sens), "agenda" for a meeting agenda (ordre du jour), "librairie" for a
  library (bibliothèque), "opportunité" overused for opportunity (occasion,
  possibilité), "délivrer un message" (transmettre), "être en charge de"
  (être responsable de), "momentum" (élan, dynamique).
- **Formats produced by code:** numbers, prices and dates must go through
  `toLocaleString`/`Intl` with the French locale, not be joined by hand.
- **Encoding:** French text normalised to NFC (accents as one character).

### 4. Review by a translator's eye

Go through the table area by area. For each pair, check:

1. **Meaning:** nothing added, dropped, reversed or softened. Pay special
   attention to negatives, conditions, numbers, who does what, and
   instructions (a step that says "record five minutes" must not become
   "record for a few minutes").
2. **Terminology:** follows the glossary.
3. **Natural French:** reads as if written in French, not translated. Fix
   calques such as noun chains, passive voice everywhere, "en termes de",
   and literal idioms.
4. **Tone and register:** professional, warm, direct, "vous"; the same
   tone as the English. Buttons are short and use the infinitive
   ("Enregistrer", not "Enregistrez"), consistently across the interface.
5. **Consistency:** the same English sentence is translated the same way
   everywhere; a label and the screen it opens use the same words; a
   button and its confirmation message match ("Publier" → "Publié").
6. **Content that must stay as it is:** decision 5 and 6 items untouched;
   quotes keep their original and the "traduction libre" label; sources and
   attributions match the English.
7. **Inclusive language:** choose one approach and apply it everywhere
   (for example both forms in full, "les participantes et participants",
   or neutral wording, "les personnes inscrites"); do not use the
   "point médian" (participant·e·s) unless the glossary says so, as screen
   readers read it badly.

### 5. Check it in the browser

On the dev server ("Leadership Portal (dev)" in `.claude/launch.json`,
port 3005), sign in locally with a seed account from `src/data.js`, switch
to French and go through every tab and sub-tab (at full depth: every module,
both roles, and 375 px phone width):

- English left on a French screen, or French on an English one, outside
  decision 5 and 6;
- French text that overflows, wraps badly or is cut off (French is often
  20–30 % longer): buttons, tabs, badges, table headers, the side menu;
- punctuation alone at the start of a line;
- `lang="fr"` on the page in French, and `lang="en"` on English passages
  inside French screens, so screen readers pronounce them correctly;
- hidden text: `aria-label`, `title`, `alt`, `placeholder`, error messages,
  empty states, confirmation dialogs, the browser tab title;
- spoken text: the voice studio and AI Coach read French with a French
  voice;
- the AI Coach answers in French when the interface is in French;
- the French money toolkit PDF opens and matches the English one.

### 6. Triage

Give each finding an ID, an area, a severity, the English, the current
French and the proposed French:

| Severity | Meaning |
|---|---|
| Critical | The French says something wrong or harmful: wrong instruction, number, price, legal or safety meaning, or a misattributed quote |
| High | Meaning lost or unclear; a screen or feature partly in the wrong language |
| Medium | Inconsistent terminology; unnatural or literal French; wrong register; broken elision or agreement; text cut off |
| Low | Typography, capitalisation, minor style |

### 7. Fix

- Fix every Critical, High and Medium finding, and the Low ones in bulk
  where a safe rule applies (typography, capitalisation).
- Change text only; never rename keys, IDs or the structure of saved data.
- Where the English source is wrong or unclear and you are allowed to,
  fix it in the same change, keeping British spelling.
- Where meaning depends on a product decision (a price, who has access, a
  claim about results), do not guess: list it under Decisions needed.
- Run `npm run check` and `npm run build` after each batch, and look again
  in the browser at desktop and phone width.

### 8. Guard against the same problems

Add checks to `scripts/check-data.mjs` (or tests in `test/`) for the rules
that a script can enforce without false alarms, for example:

- the same placeholders and numbers in English and French;
- no "tu" forms in French text;
- a non-breaking space before `: ; ! ?` in French interface labels;
- no French text left identical to the English, outside an allow list;
- glossary terms to avoid (from `docs/translation-glossary.md`) do not
  appear in French text.

### 9. Report

Write `docs/translation-qa-<YYYY-MM-DD>.md` with:

- summary: scope, depth, the number of pairs reviewed, results in three
  lines;
- what was checked, and how (scripts, review, browser);
- findings table: ID, area, file, severity, English, French before, French
  after, status (fixed, open, not a problem);
- the terminology decisions made (and a link to the glossary);
- checks added;
- open items and decisions needed;
- backlog, prioritised.

Then reply with the summary, the counts by severity and status, and the
decisions needed.

## Known traps in this codebase

- Phrases inserted into French sentences break elision ("de attente");
  test every value, not one.
- Numbers formatted by hand show "35000" or "3.4"; use the French locale.
- Text pulled from YouTube can be in decomposed Unicode; titles are
  normalised to NFC in the pull scripts.
- The AI Coach keeps its own English and French tables apart from
  `src/i18n.js`; a change in one place is often missing in the other.
- Polish Your English and Perfectionnez votre français deliberately mix
  languages; do not "fix" their teaching content.
- Interface labels must keep the same keys in both languages, or
  `npm run check` fails.

## Rules

- **Never** add, print, commit or repeat API keys, tokens or passwords
  pasted by the user; keys are entered by the user in the app.
- **Never** sign in to the live site with the demo accounts; test locally.
- Do not commit, push or deploy unless the user asks ("push and publish").
- Keep the `ebook/` folder untracked.
- Do not invent quotes, sources, statistics or published translations; mark
  free translations as such.
- Do not weaken a check or a test to make it pass; fix the text or explain.
- Keep English and French in step: every change to meaning is made in both.
