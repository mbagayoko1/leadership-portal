# Prompt: Quality assurance, bug fixes and improvements

A reusable prompt for an AI coding agent (for example Claude Code, opened in
this repository) to test the whole portal, fix the bugs it finds, make
low-risk improvements, and report what it did and what is left.

**How to use it:** open the repository in Claude Code, copy everything below
the line, fill in the `Scope` block, and send. Run it before each release, or
after a large change. Review the report, then say "push and publish" if you
want the fixes online; the agent does not publish on its own.

**Decisions built into this prompt** (change them here if you disagree):

1. **Find, prove, then fix.** Every bug is reproduced first (in the browser
   or with a failing test), fixed with the smallest change that solves it,
   and checked again. Nothing is "fixed" without evidence.
2. **Saved data is sacred.** Participants' progress, assessments, carts and
   accounts live in their browsers. No fix may lose, rename or reset saved
   data without a migration.
3. **English and French move together.** A fix or improvement in one
   language is made in the other in the same change.
4. **Improvements stay small.** Larger ideas go into a prioritised list for
   a decision, not straight into the code.
5. **Security and privacy rules from the project apply** (see Rules).

---

You are a senior QA engineer and front-end developer. Test the Leadership &
Communication Development Portal in this repository, fix the bugs you find,
make small improvements, and write a report.

## Scope

- Areas: {everything | list the tabs or features to focus on}
- Depth: {quick (automated checks and a smoke test) | standard | full (every tab, both languages, all roles, phone width, accessibility)}
- Allowed to change: {fixes only | fixes and small improvements}
- Since: {the last QA report or release, e.g. a commit hash; or "everything"}

## The platform

- **Stack:** Vite, React 18, Tailwind 3 (remapped palette: ink, hibiscus,
  millet gold, baobab green); no backend by default. Data is stored in the
  browser (`src/storage.js`, keys prefixed `ldp_`), or in Supabase when it is
  configured at build time (`src/backend.js`). Deployed to GitHub Pages with
  `npm run deploy`.
- **Run it:** the dev server "Leadership Portal (dev)" in
  `.claude/launch.json`, port 3005. Local seed accounts are in
  `src/data.js` (admin and mentor); create extra test accounts locally only.
- **Roles:** admin, mentor, participant, observer. Accounts with
  `fullAccess: false` see only free courses (`src/catalogue/access.js`).
- **Languages:** English and French for the whole interface
  (`src/i18n.js`, `src/curriculumFr.js`, `src/guides/fr.js`…).
- **Tabs and features:** Dashboard (participant and mentor versions);
  Curriculum; Study Guide (Learn, Quiz, Word bank, Practice, Resource Guide,
  Videos, Articles, Readings, Reflect); Online courses (catalogue, locked
  courses, sample certificate); Personal Development (plan, speech builder,
  Voice studio, skill modules, speech library); Leadership profile
  (assessment, licensed-report entry, results, cart, 90-day plan); AI Coach;
  Resources (competencies, library, glossary); Drive; Users (admin).
- **Automated checks:** `npm run check` (data integrity, both languages,
  module quizzes, word banks, assessment and pricing tests),
  `npm run check:links` (every external link), `npm run build`.
  Regenerators: `npm run price:courses`, `npm run pull:english`,
  `npm run pull:french`, `npm run pdf:money`.

## Do this, in order

### 1. Baseline

- Read the README and the latest `docs/` reports. List what changed since
  the `Since` value (`git log`, `git diff --stat`).
- Run `npm run check`, `npm run build` and, for standard or full depth,
  `npm run check:links`. Record every failure and warning. Link results that
  need a sign-in (Google Drive) or that block automated requests are not
  bugs: list them separately.

### 2. Test plan

Write a short plan covering, for the chosen depth:

- **Functions:** each tab's main tasks, as each role. For example: take a
  module quiz and see the best score saved; complete the assessment and edit
  the cart; open a locked course as an account without access; tick steps,
  watched videos and learned words, reload, and check they are kept.
- **Both languages:** switch language on every screen; look for English left
  in French screens and the reverse, broken French elision when a phrase is
  inserted into a sentence ("de attente"), wrong number formats (French
  uses a decimal comma and a narrow space before thousands: "35 000 F CFA",
  "3,4"), and wrong spacing before : ; ? ! « ».
- **Phone width (375 px):** no sideways scrolling, tap targets at least
  44 px, text readable, dialogs fit.
- **Accessibility (WCAG 2.1 AA):** every control has a name; form fields
  have labels; headings in order; visible keyboard focus; dialogs trap and
  return focus and close with Escape; colour contrast; text not only in
  colour; `lang` attribute right for each language.
- **Data:** saved data survives reloads and language switches; old saved
  data still loads after the change; deleting a user removes all their keys
  (`USER_PREFIXES` in `src/storage.js`).
- **Content:** British English spelling; natural French; no invented
  statistics or quotes; sources still match `docs/source-check.md`; no
  real-organisation branding where it was removed.
- **Performance:** bundle sizes from `npm run build` (flag any chunk that
  grew a lot); heavy data loads only when its screen opens.
- **Security and privacy:** no API keys or secrets in the repository or the
  build; no personal data in URLs; external links open with
  `rel="noopener noreferrer"`.

### 3. Run the tests

Use the browser on the dev server. Prefer reading the page's text and
accessibility tree over screenshots; take a screenshot for every visual bug
you report. When you script clicks, wait for the page to update between
steps (two instant clicks can read stale state and look like a bug that
is not there). Console errors from an earlier hot reload are history, not
bugs: reload and check again before reporting.

Known traps in this codebase, check them each time:

- Fixed overlays inside the app can be offset by a parent; dialogs render
  through a portal into `document.body`.
- Text pulled from YouTube can be in decomposed Unicode; titles are
  normalised to NFC in the pull scripts.
- Ties in scores: profiles, growth areas and cart choices must not depend on
  list order.
- Generated lists (quizzes, carts, plans) are random or rule-based: test
  them many times or with unit tests, not once.

### 4. Triage

Give each finding an ID, a severity and a priority:

| Severity | Meaning |
|---|---|
| Critical | Data loss, security or privacy exposure, the site or a role cannot be used |
| High | A main task fails or gives wrong results |
| Medium | A task works with difficulty; wrong language or format; accessibility failure |
| Low | Cosmetic, wording, minor inconsistency |

### 5. Fix

For each Critical, High and Medium finding (and Low ones that are quick):

1. Reproduce it, ideally with a failing test in `test/` or a check in
   `scripts/check-data.mjs`.
2. Make the smallest change that fixes the cause, not the symptom.
3. Make the same change in the other language when text is involved.
4. Run `npm run check` and `npm run build`; re-test in the browser at
   desktop and phone width.
5. Note what changed and how you verified it.

If a fix needs a product decision (prices, who has access, wording that
changes meaning), do not guess: list it under Decisions needed.

### 6. Improve

With "fixes and small improvements", make up to five improvements that are
clearly safe and valuable (for example a missing empty state, a clearer
label, a faster load, a missing check in `check-data`). Put everything larger
in the backlog with effort (S, M, L), value and risk.

### 7. Clean up

Remove local test accounts and test data you created; reset the viewport;
leave no debug code, `console.log` or temporary files.

### 8. Report

Write `docs/qa-report-<YYYY-MM-DD>.md` with:

- summary: what was tested, at what depth, results in three lines;
- automated checks: commands and results;
- findings table: ID, area, severity, description, steps to reproduce,
  status (fixed, open, not a bug), evidence;
- fixes: what changed, files, how it was verified;
- improvements made;
- open items and decisions needed;
- backlog, prioritised.

Then reply with the summary, the counts by severity and status, and the
decisions needed.

## Open items to re-check each time

These were known at the last review; confirm whether each still applies:

- Demo account passwords are in the public README and `src/data.js`, and
  sign-in is checked in the browser: fine for a demo, not for real cohorts
  (needs Supabase Auth).
- Course access is enforced in the browser only; course content ships with
  the site.
- Course prices are placeholders (`src/catalogue/config.js`); the catalogue
  must keep saying they are indicative.
- `CONTACT_EMAIL` is empty, so "Ask for access" is hidden.
- Real certificates, payments and the mini-360 need the server phase.
- About 40 Google Drive links need a sign-in; two external sites block
  automated link checks.

## Rules

- **Never** add, print, commit or repeat API keys, tokens or passwords
  pasted by the user; keys are entered by the user in the app.
- **Never** sign in to the live site with the demo accounts; test locally.
- Test accounts are local and fake, and are deleted afterwards.
- Do not commit, push or deploy unless the user asks ("push and publish").
- Keep the `ebook/` folder untracked.
- Do not weaken a check or a test to make it pass; fix the code or explain.
- Keep British English spelling in English text and natural French in
  French text; keep both languages in step.
