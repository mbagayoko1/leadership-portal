# Concept diagrams: report, 27 December 2026

Built from [`prompts/module-diagrams.md`](../prompts/module-diagrams.md).

## What was built

Every key concept in every module guide now has a diagram, drawn for the portal, in English and French: **72 diagrams** across 14 modules (5 per module, 6 in Polish Your English and Polish Your French). The prompt's first draft said 74; the guides have 72 concepts, so the prompt was corrected.

- **Placement:** each diagram sits in its concept, between the definition and "Why it matters". The caption says it was drawn for this portal, after the guide's source ("after Joseph Luft and Harrington Ingham (1955)"), or "from the guide" when there is no source.
- **Locked courses:** a paid course without access shows the first concept's diagram only, as a first look.
- **Catalogue:** each course lists its number of diagrams ("8 lessons, 5 diagrams").
- **Loading:** the diagrams load in their own chunk (`ConceptDiagram`, 20 KB gzipped) with the guide, so the main bundle is unchanged apart from the small catalogue count.

### By type

| Type | Count | Diagrams |
|---|---|---|
| flow (steps with arrows; loops) | 23 | SBI, personal brand, presence through listening, SCQA, data to "so what", reciprocity (loop), motivated sequence, stories with a point, decision-ready, follow-through, holding statement, after-action review (loop), vision, public narrative, Kotter's eight steps, planning cycle (loop), competency interviews, STAR, bridging, GROW, succession, breath support, professional correspondence |
| tiles (cards) | 15 | composure, audience first, sticky messages, currencies, rule of three, managing up, crisis principles, political awareness, principled negotiation, knowledge transfer, anchoring change, leadership philosophy, articulation, grammar, connectors |
| compare (two columns) | 6 | core values, reframing nerves, technical and adaptive, optimism and realism, formal and informal structure, subjunctive or indicative |
| layers | 6 | pyramid principle (pyramid), BLUF ×2 (stack), one message (funnel), resonance (stack), three levels of culture (iceberg) |
| grid (2×2) | 5 | Johari window, warmth and competence, stakeholder map, VUCA, intelligibility and accent |
| venn | 3 | internal and external self-awareness, their agenda first, coalitions (three circles) |
| pairs | 3 | minimal pairs, collocations, false friends |
| rings | 2 | start with why, mandate and governance |
| pillars | 2 | three pillars of presence, the representative's roles |
| linking | 2 | English linking, French liaison |
| equation, scale, syllables, wave, pitch | 1 each | trust equation, French registers, word stress, pace and pause, pitch variety |

## Plan rows changed to match the guide

- **m1 c2 Core values:** drawn as "Instead of ten values / Try three values", from the guide's example and "why it matters", rather than seven faded tiles.
- **m4 c1 Stakeholder mapping:** the guide's own words are "influence" and "interest" (and the template's "Influence (H/L) | Interest (H/L)"). The cells are labelled with their combination only (for example "High influence, high interest"), because the guide doesn't name an engagement strategy per cell.
- **m2 c1 Warmth and competence:** the guide gives the two questions; the short cell outcomes ("Respected but kept at a distance", "Liked but not relied on") summarise the model's well-known findings in plain words.
- **m8 c3 Leading change:** the guide names the first two and the last of Kotter's steps; the other five are named briefly from Kotter's model, as the prompt allowed.
- **vocal c4 Pitch variety:** uses "That's below target." from the guide's own example sentence.

## Checks

- `npm run check`: all pass, with a new `test:diagrams` (24 tests) and new `check:data` rules: every concept has a diagram, every spec is well formed with English and French, text lengths fit, the catalogue counts are in step, and the French labels pass the existing French rules (spacing, glossary).
- `npm run build`: passes.
- **In the browser (localhost):** all 14 modules, in English and French, at 320 px: 72 diagrams render with no overflow and no text under 12 px. Reviewed visually at 320 px (Start with why, the iceberg, the trust equation, coalitions) and at desktop width (Johari window, internal and external, Kotter, word stress, linking, pace, pitch). The locked preview shows one diagram (tested with a temporary local override, removed). No console errors.
- **Fixes made during review:**
  - the rings were enlarged so "Comment" fits its band in French
  - the 2-circle diagram now takes its height from the circles
  - an older bug, also fixed: run-together text in Vocal Training's "First attempt" example pushed the page sideways; long words now wrap

## Accessibility

- **Labels:** each diagram is a `<figure>` with a screen-reader title ("Diagram: The Johari window") and a one- or two-sentence description in the interface language.
- **Structure:** lists are real lists, and the Polish Your French false friends and collocations are a real table.
- **Decorative shapes:** arrows, rings, links and the waterline are hidden from screen readers.
- **Colour:** highlighted parts also carry a word ("Ask for feedback", "Aim here") or a border, not colour alone.
- **Language of example words:** English example words in French diagrams carry `lang="en"`, and French words in English diagrams carry `lang="fr"`. For word stress, screen readers hear "photograph, stress on pho".
- **Motion:** one short fade-in, turned off under reduced motion.

## Open

- **Screenshots:** none are saved in the repo, to keep it light. They were reviewed in the browser.
- **A designer's review:** worth a look at the warmth-and-competence cell wording and the pitch diagram, which are the most interpretive.
