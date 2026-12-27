# Prompt: diagrams and models for every module

A reusable prompt for Claude Code in this repository. It adds a diagram to each key concept of each module, for example the Johari window in Module 1, so the module guides teach visually as well as in text. It covers what to draw for each of the 72 concepts, the visual style, accessibility, and how to build, check and test it.

**How to use it:** give everything below the line to Claude Code in this repository. To add or change one diagram later, change its row in the plan and its entry in `src/diagrams/specs.js`, then run `npm run check`.

**Decisions built into this prompt** (change them here if you disagree):

1. **Our own drawings, never copied images.** Models such as the Johari window are ideas anyone may explain. The images on websites and in books (for example psychsafety.com's Johari window) are their publishers' copyright. Every diagram is redrawn in the portal's style from the guide's own definition, and the source is named underneath, as the guide already does in text.
2. **One diagram per concept, drawn from the guide.** Labels use the guide's words in each language. Nothing is added that the guide doesn't say: no extra steps, statistics or claims. If a concept has no model, the diagram shows its definition's parts (for example "Core values" as a few principles kept under pressure).
3. **Built in HTML and CSS, not as pictures.** Text stays real text:
   - it keeps a readable size on a phone, without shrinking like a picture would
   - it switches language with the interface
   - screen readers can read it, and it can be selected and searched

   SVG is used only for shapes that need it: arrows, curves, rings. There are no image files, so nothing extra to download.
4. **A small set of reusable diagram types,** about 15 (grid, flow, pyramid, rings, equation…), each filled with data. All 72 diagrams look like one family, and a new one is a few lines of data.
5. **Quiet design.** The portal's palette, one accent per diagram for the part that matters, no decoration. Colour never carries meaning alone: every part also has a label.

---

You are a front-end developer and information designer working on this repository (Vite, React 18, Tailwind). Read `src/ModuleGuide.jsx`, `src/guides/en.js`, `src/guides/fr.js`, `src/i18n.js`, `tailwind.config.js`, `scripts/check-data.mjs` and `docs/translation-glossary.md` first, and follow their patterns.

## 1. Diagram types

Build these as React components in `src/diagrams/`. Each takes a spec and the language, and renders a `<figure>`.

| Type | Shows | Layout on a phone | Layout on a wider screen |
|---|---|---|---|
| `grid` | 2×2 matrix with axis labels and four cells (title, short text); one cell can be highlighted | 2×2, axis labels outside | same, larger |
| `flow` | ordered steps (letter or number, title, short text); option `loop` adds a return arrow | vertical list with down arrows | horizontal row with right arrows (wraps at 5 or more) |
| `layers` | stacked layers, top to bottom; shapes `pyramid` (narrow top), `iceberg` (a waterline after the visible layers), `stack` | full-width bands | centred bands of decreasing or increasing width |
| `rings` | concentric circles, inside to outside, labelled | rings with labels beside them | same |
| `venn` | two or three overlapping sets with a label for the overlap | stacked overlap | side-by-side overlap |
| `equation` | terms over a divisor, equals a result | stacked | inline fraction |
| `tiles` | a set of cards (optional big letter or symbol, title, text) | one or two columns | three columns |
| `compare` | two columns side by side with headings ("Technical / Adaptive", "Position / Interest") | stacked | two columns |
| `scale` | a spectrum with labelled points (for example registers of French) | vertical | horizontal |
| `pairs` | rows of two items that differ (minimal pairs, false friends), with a note | one row per pair | table |
| `syllables` | words split into syllables, the stressed one larger and bold | same | same |
| `linking` | words joined by curved links, with how it sounds | same | same |
| `wave` | speech as bars with pause gaps, labelled | same | same |
| `pitch` | words on a line that rises and falls | same | same |
| `pillars` | columns under a roof (three pillars, roles) | stacked | columns |

Shared rules for all types:

- **Palette:**
  - ink `purple-700` (#1C2541) for structure and titles
  - hibiscus `orange-600` (#B4235A) for the one highlighted part
  - millet gold `yellow-500` (#BC8A26) for labels
  - baobab green `green-600` and indigo blue `blue-600` as a second and third colour when a diagram has distinct groups
  - haze greys for backgrounds
- **Text sizes:** titles at least 14 px and body at least 13 px at 320 px wide. Public Sans for text, Newsreader for the diagram's title if it has one.
- **No overflow** at 320 px. Long words wrap. A diagram is never wider than the guide column.
- **Labelled, never colour-only.** Highlighted parts also carry a word or a marker.
- **Motion:** none, except a short fade when the diagram first appears, turned off under `prefers-reduced-motion`.

## 2. Accessibility

- **Figure:** `<figure>` with `aria-labelledby` pointing to a visible or screen-reader title. Below it, a `<figcaption>` with the source as in the guide ("Joseph Luft and Harrington Ingham (1955)"), or nothing when the guide has no source.
- **Description:** each spec has a one or two sentence `desc` in both languages, rendered as screen-reader text, saying what the diagram shows. The real text inside the diagram stays readable too.
- **Purely decorative shapes** (arrows, rings) get `aria-hidden="true"`. Lists of steps are real `<ol>` elements and cells are real headings and paragraphs.
- **Contrast:** at least 4.5:1 for text.
- **Original language:** English example words inside French diagrams (ship/sheep) carry `lang="en"`, and French words inside English diagrams carry `lang="fr"`.

## 3. Data

`src/diagrams/specs.js` exports `DIAGRAMS`, keyed by module id, then by concept index (`c0`, `c1`…):

```js
import { L } from "./lang.js"; // L(en, fr) -> { en, fr }
export const DIAGRAMS = {
  m1: {
    c1: { type: "grid",
      title: L("The Johari window", "La fenêtre de Johari"),
      desc: L("A 2×2 grid…", "Une grille 2×2…"),
      cols: [L("Known to you", "Connu de vous"), L("Not known to you", "Inconnu de vous")],
      rows: [L("Known to others", "Connu des autres"), L("Not known to others", "Inconnu des autres")],
      cells: [{ t: L("Open area", "Zone ouverte"), d: L("…", "…") }, …],
      highlight: 1 },
  },
};
```

Rules:

- **Wording:** use the guide's wording, shortened for the diagram. The French follows the glossary: "vous", and real non-breaking spaces before `: ; ! ?` and inside « ».
- **Sources:** the source isn't repeated in the spec. The caption reads it from the concept's `src` in the guide, so it stays in one place.
- **Keys:** every module and concept key must exist in the guide.

## 4. Placement

- **Concepts:** in `ModuleGuide.jsx`, each concept shows its diagram between the definition and "Why it matters". If the concept has a lesson video, the video comes first, then the diagram.
- **Loading:** load the diagrams with the guide (`React.lazy` plus `Suspense`, one chunk for all types and specs), so the main bundle doesn't grow. While loading, show nothing (no layout jump: the diagram appears below the text).
- **Locked preview** (paid course without access): show the diagram of the first concept only, as a taste. The others stay locked like their text.
- **Catalogue:** in the course details, show "{n} diagrams" next to the lesson count.

## 5. The diagram plan

One row per concept. "Shows" uses the guide's content only.

### m1 Self-Awareness & Personal Brand

| Concept | Type | Shows |
|---|---|---|
| c0 Internal and external self-awareness | `venn` | Internal (your values, feelings, patterns) and External (how others see you); the overlap reads "You need both" |
| c1 The Johari window | `grid` | Columns known / not known to you; rows known / not known to others; cells Open area, Blind spot (highlighted), Hidden area, Unknown; small notes "Feedback shrinks the blind spot", "Sharing shrinks the hidden area" |
| c2 Core values | `tiles` | Three value cards with the label "Kept under pressure", and a faded row of seven more: "If everything is a value, nothing guides a decision" |
| c3 Situation, behaviour, impact | `flow` | S Situation: when and where → B Behaviour: what anyone could observe → I Impact: what it caused |
| c4 Personal brand | `flow` | Repeated behaviour → Consistent impression → What you are trusted with; note "Built first, then stated" |

### m2 Executive Presence Fundamentals

| Concept | Type | Shows |
|---|---|---|
| c0 Gravitas, communication, appearance | `pillars` | Roof "Executive presence"; pillars Gravitas (how you act under pressure), Communication (how you speak), Appearance (how you present yourself) |
| c1 Warmth and competence | `grid` | Axes warmth (does this person mean well?) and competence (can they deliver?); the high-high cell highlighted |
| c2 Bottom line up front | `layers` (`stack`) | Conclusion or request first (highlighted), then supporting detail |
| c3 Composure | `tiles` | Steady voice, steady body, steady words, "when challenged or surprised" |
| c4 Presence through listening | `flow` | Give full attention → Ask good questions → Build on what others say |

### m3 Strategic Communication

| Concept | Type | Shows |
|---|---|---|
| c0 The pyramid principle | `layers` (`pyramid`) | Answer at the top, three grouped arguments beneath, evidence under each |
| c1 Situation, complication, question, answer | `flow` | S → C → Q → A, each with the guide's short meaning |
| c2 Audience first | `tiles` | Four questions: Who is it for? What do they already know? What do they care about? What do I want them to do? |
| c3 From data to "so what" | `flow` | Number or chart → Conclusion it supports → What to do about it |
| c4 Sticky messages | `tiles` | Six cards: simple, unexpected, concrete, credible, emotional, stories |

### m4 Influence Without Authority

| Concept | Type | Shows |
|---|---|---|
| c0 Currencies of exchange | `tiles` | Five currencies: information, recognition, support, resources, contributing to the mission |
| c1 Stakeholder mapping | `grid` | Axes power over your goal and interest in it; the cells named only as the guide's examples and steps describe them (for example, engage closely where both are high) |
| c2 Reciprocity | `flow` (`loop`) | Help given → Felt pull to return it → Help returned |
| c3 The trust equation | `equation` | (Credibility + Reliability + Closeness) ÷ Self-orientation = Trust |
| c4 Coalitions | `venn` (3 sets) | A few allies around one idea, "before it is proposed widely" |

### m5 Public Speaking Mastery

| Concept | Type | Shows |
|---|---|---|
| c0 One message | `layers` (`stack`) | Many points narrowing to one idea the audience can repeat |
| c1 The motivated sequence | `flow` | Attention → Need → Solution → Visualise → Action |
| c2 The rule of three | `tiles` | Three cards: ideas, examples, phrases grouped in threes |
| c3 Stories with a point | `flow` | Person → Challenge → Change → Link to your message (highlighted) |
| c4 Reframing nerves as excitement | `compare` | "I am calm" (instead of) and "I am excited" (try) |

### m6 Senior Leadership Engagement

| Concept | Type | Shows |
|---|---|---|
| c0 Decision-ready | `flow` | Question → Options → Recommendation (highlighted) → Risks |
| c1 Their agenda first | `venn` | Your issue and what the leader is accountable for; the overlap is where to start |
| c2 Bottom line up front | `layers` (`stack`) | The decision you need, first sentence (highlighted), then the reasoning |
| c3 Managing up | `tiles` | Understand their style; keep them informed; avoid surprises |
| c4 Follow-through | `flow` | Agree → Confirm in writing → Deliver on time |

### m7 Crisis Communication & Adaptability

| Concept | Type | Shows |
|---|---|---|
| c0 Crisis communication principles | `tiles` | Six: be first, be right, be credible, express empathy, promote action, show respect |
| c1 Holding statement | `flow` | Acknowledge the situation → Show concern → Say what you are doing → Say when you will update |
| c2 Technical and adaptive challenges | `compare` | Technical: known solutions; Adaptive: people change values, habits or beliefs |
| c3 VUCA | `grid` | Four cells: volatility, uncertainty, complexity, ambiguity (no axes), with "fast and unpredictable change" |
| c4 After-action review | `flow` (`loop`) | What was supposed to happen? → What happened? → Why? → What will we do differently? |

### m8 Visionary Leadership

| Concept | Type | Shows |
|---|---|---|
| c0 Start with why | `rings` | Why (inside, highlighted), How, What |
| c1 Vision | `flow` | Today → A vivid, specific picture of the future, 5 to 10 years away |
| c2 Public narrative | `flow` | Story of self (why you care) → Story of us (what we share) → Story of now (why act today) |
| c3 Leading change | `flow` | Kotter's eight steps, numbered; only the first two and the last are named in the guide, so name all eight from Kotter's model briefly, with the guide's wording for those three |
| c4 Optimism with realism | `compare` | Belief that the future can be better, and the obstacles named honestly, joined by "and" |

### m9 Organisational Navigation

| Concept | Type | Shows |
|---|---|---|
| c0 Three levels of culture | `layers` (`iceberg`) | Above the waterline: artefacts (what you see); below: espoused values (what people say), basic assumptions (what people take for granted) |
| c1 Formal and informal structure | `compare` | Organisation chart (who reports to whom) and informal network (who people consult and trust), drawn as a small tree and a small web |
| c2 Planning and budget cycles | `flow` (`loop`) | Set priorities → Decide budgets → Approve plans, around the year |
| c3 Mandate and governance | `rings` | Mandate (what you may do), oversight (who oversees), relations with governments and partners |
| c4 Political awareness | `tiles` | Interests, relationships, power, "without becoming cynical" |

### m10 Representative-Level Readiness

| Concept | Type | Shows |
|---|---|---|
| c0 The representative's roles | `pillars` | Roof "Accountable for results"; pillars lead the team, represent, advocate with government, manage partners and resources |
| c1 Competency-based interviews | `flow` | Real example of past behaviour → Predicts future performance |
| c2 Situation, task, action, result | `flow` | S → T → A (highlighted: what you did) → R |
| c3 Key messages and bridging | `flow` | Difficult question → Bridging phrase → One of your three key messages |
| c4 Principled negotiation | `tiles` | Four: people separate from the problem; interests, not positions; options for mutual gain; objective criteria |

### m11 Legacy & Sustainable Impact

| Concept | Type | Shows |
|---|---|---|
| c0 GROW | `flow` | Goal → Reality → Options → Way forward |
| c1 Succession | `flow` | You → Prepare others → They take over your responsibilities |
| c2 Knowledge transfer | `tiles` | Contacts, processes, lessons, context: "record and share" |
| c3 Anchoring change in culture | `tiles` | Norms, routines, recognition |
| c4 Leadership philosophy | `tiles` | My beliefs about leading; what you can expect from me; what I expect from you |

### vocal Vocal Training

| Concept | Type | Shows |
|---|---|---|
| c0 Breath support | `flow` | Breathe low into the abdomen → Control the out-breath → Steady voice |
| c1 Resonance | `layers` (`stack`) | Nose, mouth, throat: where the voice is amplified |
| c2 Articulation | `tiles` | Lips, tongue, jaw shaping consonants and vowels |
| c3 Pace and pause | `wave` | Speech bars with pauses between ideas, labelled "pause" |
| c4 Pitch variety | `pitch` | A sentence whose line rises and falls, compared with a flat line |

### eng Polish Your English

| Concept | Type | Shows |
|---|---|---|
| c0 Intelligibility before accent | `grid` | Axes "easy to understand" and "noticeable accent"; the cell "noticeable accent, easy to understand" highlighted |
| c1 Sounds that change meaning | `pairs` | ship / sheep, think / sink, light / right |
| c2 Word stress and sentence rhythm | `syllables` | PHO·to·graph, pho·TO·gra·phy, de·VEL·op·ment |
| c3 Linking | `linking` | pick it up → "pi-ki-tup"; turn off → "tur-noff" |
| c4 Accuracy in grammar | `tiles` | Articles, verb tenses, prepositions, uncountable nouns (information, advice, equipment) |
| c5 Natural, professional expression | `pairs` | Collocations: meet a deadline, raise a concern; a note on idioms that are too informal or local |

### fra Polish Your French (Perfectionnez votre français)

| Concept | Type | Shows |
|---|---|---|
| c0 Register | `scale` | Familier → Courant → Soutenu, with soutenu highlighted for notes, emails to authorities and official meetings |
| c1 False friends | `pairs` | actuellement (currently), éventuellement (possibly), assister à (to attend), une formation (a training course) |
| c2 Logical connectors | `tiles` | Cause (car, en effet), contrast (en revanche, toutefois), consequence (par conséquent, donc), addition (en outre, de plus) |
| c3 The subjunctive and tense agreement | `compare` | Subjunctive after il faut que, souhaiter que, bien que, pour que, avant que; indicative after après que |
| c4 Liaisons and rhythm | `linking` | les‿enfants, and rhythm groups stressed on the last syllable |
| c5 Professional correspondence | `flow` | Opening (Madame, Monsieur) → Set phrases (je me permets de…, je vous remercie de…) → Closing suited to the relationship |

Before building, check each row against the guide text in both languages. If a row says something the guide doesn't, change the row, not the guide. List the changes in the report.

## 6. Checks and tests

- **`scripts/check-data.mjs`:**
  - every `DIAGRAMS` module and concept key exists in the guide
  - every spec has a known type and the fields that type needs
  - every text is an `{ en, fr }` pair with both filled
  - the French texts pass the existing French rules (typography, glossary terms, no middle dot)
- **`test/diagrams.test.mjs`** (in `npm run check`):
  - pure helpers (required fields per type, picking the language)
  - all 72 concepts have a diagram
  - no spec text is longer than its type allows (for example 60 characters for a grid cell title)

## 7. Verify

1. `npm run check`, `npm run build` (main bundle size unchanged within 2 KB; diagrams in their own chunk) and `npm run check:links`.
2. **In the browser on localhost,** in English and French, at 320 px, 375 px and desktop, open every module's guide and check each diagram:
   - **Fit:** no overflow, text at least 13 px.
   - **Text:** labels match the guide, English words in French diagrams carry `lang="en"`.
   - **Accessibility:** the caption shows the source, and keyboard and screen-reader order make sense.
   - **Highlight:** the highlighted part is also labelled.
3. **Locked preview:** a paid course shows only the first concept's diagram. Test it without creating accounts, for example with a temporary local override that you remove afterwards.
4. **Report:** write `docs/diagrams-report-<YYYY-MM-DD>.md` with:
   - the diagrams built, grouped by type
   - screenshots of three diagrams at 375 px
   - plan rows changed to match the guide
   - anything left open

Don't commit or deploy until asked.
