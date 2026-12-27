# Phase presentations: QA and design upgrade, 27 December 2026

This report records one run of [`prompts/presentation-qa.md`](../prompts/presentation-qa.md) on the 8 Kuma Institute phase presentations (4 phases, English and French). The generator was improved, not the slides one by one, so every fix carries into future rebuilds.

## How it was checked

| Step | Tool | What it covers |
|---|---|---|
| Content | `scripts/decks/expect.mjs` | Lists every item of portal content (2,943 items) that must appear in the decks |
| Measurement | `scripts/decks/qa-decks.py <label>` | 23 automatic checks on every slide (see the table below) |
| File | pptx skill `validate.py` | Schema, relationships, content types |
| Look | Google Slides PDF export, 3 × 3 contact sheets | How Google actually renders each slide: fonts, alignment, wrapping |
| Portal | Browser, Curriculum tab, English and French | Embed, links, slide counts, headings |

Run it again after any change to the generator or the portal content:

```bash
npm run decks
```

```bash
npm run decks:qa -- after
```

## Results

Totals across all 8 decks. "Before" is the deck set first published; "after" is the set now in the portal.

| Check | Before | After |
|---|---:|---:|
| Slides | 452 | 458 |
| Missing portal content | 0 | 0 |
| Text overflowing its box | 0 | 0 |
| Text running into the footer | not checked | 0 |
| Text off the slide | 0 | 0 |
| Text under 10 pt | 0 | 0 |
| Text under 14 pt (captions excepted) | 1,056 | 0 |
| Word split across lines | 0 | 0 |
| Content closer than 0.5 in to the edge | 0 | 0 |
| Overlapping shapes | 0 | 0 |
| Slides more than 30% empty | 212 | 10 |
| Diagram text under 12 pt | not checked | 0 |
| Slides without a real title placeholder | 452 | 0 |
| Pictures without alt text | 0 | 0 |
| Low-contrast text | 0 | 0 |
| Title position drift between slides of a type | 0 | 0 |
| Corner radius drift | 0 | 0 |
| Straight quotes (English) | 169 | 0 |
| Missing French spacing (« », : ; ? !) | 0 | 0 |
| Double spaces | 0 | 0 |
| Titles ending in a full stop | 0 | 0 |
| English in French decks, French in English decks | 0 | 0 |

Average empty space per slide:

| Deck | Before | After |
|---|---:|---:|
| Phase I, EN / FR | 25% / 24% | 15% / 15% |
| Phase II, EN / FR | 27% / 27% | 17% / 16% |
| Phase III, EN / FR | 27% / 27% | 18% / 16% |
| Phase IV, EN / FR | 27% / 25% | 17% / 16% |

`validate.py`: all 8 decks pass.

## What changed, by slide type

| Slide type | Finding | Change |
|---|---|---|
| All | Labels at 13 pt, below the 14 pt floor | Labels now 14 pt; body 15–20 pt |
| All | Titles were plain text boxes, so the outline, accessibility tools and Google's slide list saw no titles | Titles use the layout's title placeholder; four layouts (light, cover, closing, module divider) |
| All | Google centres placeholder titles by default | Titles set left-aligned, the same on every content slide |
| All | Blocks sat at the top, leaving the lower third empty | Blocks placed at the optical centre (40% of the spare room above, 60% below) |
| All | Straight quotes in English | Curly quotes everywhere, slides and speaker notes |
| All | Theme colours were Office defaults | Kuma palette written into the theme, so slides edited later stay on brand |
| Cover, closing | The closing title took the cover's 54 pt and ran into the motto | Its own layout at 40 pt |
| Module divider | Only a title and a description | Emblem in a tile, plus a map of the module by slide number (concepts, examples, steps, vocabulary, practice, self-check) |
| Phase overview | Short card text left the cards half-empty | The fullest card text that fits is chosen |
| Outcomes | Small text in large cards | 20 pt text, larger number circles |
| Concepts | Diagrams were small pictures beside text | Each diagram is rendered in two shapes; the one that gives the larger text is used (at least 12.6 pt). Credit lines are editable text, not part of the picture |
| Steps | Number above the name wasted a line | Number beside the name; 3 steps per slide, or 2 when 3 do not fit |
| Vocabulary | Uneven pages (for example 4 terms then 1) | Terms divided evenly across pages |
| Practice, self-check | Card heights did not match their content | Cards sized to the content; checkpoint band matches the questions |
| Template | Blank lines took a full line height and could overflow | Blank lines kept small; monospace fit checked with slack |
| Phase III warnings | Warning colour too close to the phase colour | Darker ink on a lighter fill |
| Speaker notes | Some slides had none | Notes on every slide, taken from the portal; the closing slide lists the fonts and where to get them |

Before (Phase I, English, slides 10–18):

![Before](presentation-qa/before-p1-en-2.jpg)

After (Phase I, English, slides 1–9 and 10–18):

![After, slides 1–9](presentation-qa/after-p1-en-1.jpg)

![After, slides 10–18](presentation-qa/after-p1-en-2.jpg)

After (Phase II, French, slides 10–18):

![After, French](presentation-qa/after-p2-fr-2.jpg)

## Portal

| Item | Change |
|---|---|
| `src/decks.js` | New deck ids and slide counts |
| `src/App.jsx` | French headings use a non-breaking space before the colon: "Phase I : Fondations", "Module 1 : Connaissance de soi…" |
| `package.json` | `npm run decks` also writes the content list; `npm run decks:qa` runs the checks |

Checked in the browser, in both languages: the 4 embeds load the new decks, the slide counts match, and the PowerPoint and PDF links download without signing in.

## Exceptions

These remain on purpose.

- **10 slides are 30–34% empty.** They are short vocabulary pages, outcomes with three short items, one self-check and one template. Filling them would mean larger text than the rest of the deck or padding the content.
- **Phase I (EN) uses 2 steps per slide** in one module, because 3 do not fit at the minimum text size.
- **Captions and credits are 10 pt.** They are the only text under 14 pt, and are marked as captions.
- **One French line breaks after an apostrophe** ("l’ / échéance", Phase II, slide 12). The source text is correct; Google's line wrapping put the break there. A word joiner after French apostrophes would prevent it in the next rebuild.

## Links

The new decks, shared "anyone with the link: viewer":

| Phase | English | French |
|---|---|---|
| I | [Foundation](https://docs.google.com/presentation/d/1lR1YmsHeFSw0lKjKa0Mbm6BZmjiTbMW90XPqkLaTN-c/edit?usp=sharing) | [Fondations](https://docs.google.com/presentation/d/1Lelcn5k7UoTEyiu6c_p0AcXp3ufGHSmcMOQMy8WOvzQ/edit?usp=sharing) |
| II | [Skill Building](https://docs.google.com/presentation/d/10B9aeE1VV3RGoj7M1B9iak6wOSVRP0tsezV4JPlC89U/edit?usp=sharing) | [Développement des compétences](https://docs.google.com/presentation/d/1c94TJMhY76YaKvvCH2203nNw55aakluO6tHci13cUks/edit?usp=sharing) |
| III | [Advanced Application](https://docs.google.com/presentation/d/1MZ37uTOgzCzJ78940_A_ni7j06Y8575iOSO63Mv1L4A/edit?usp=sharing) | [Application avancée](https://docs.google.com/presentation/d/1UnASDtyzQUKVOUNpWDqdcPQvQl01XtKN6a9tDu08JMI/edit?usp=sharing) |
| IV | [Mastery & Integration](https://docs.google.com/presentation/d/1nOM8EeCi6uuuORy-Gq_ebz29ZgHV9zf7-V27WQpe1hY/edit?usp=sharing) | [Maîtrise et intégration](https://docs.google.com/presentation/d/1XA2_HSP09PAhmbtjJBjCkkdgD-Gm_2ch-aCaE9or8ro/edit?usp=sharing) |

The two test uploads made during this run were moved to the Drive trash. The 8 decks they replace, and 3 older drafts, are still in the Drive folder, waiting for the owner's decision.

Replaced decks (first published set): Phase I `1SInAy-pqOeolCRR74yye7OKlhew7-lLfRa4X-lPZpYA` (EN), `1krS4Nm905hgREaWTuWDIVTyVu3bZ-eK6Z471gFmq1Qc` (FR); Phase II `1YapqWPmovUmAhDR0IOeYJ9QBVTdvJ1urTowsC1FfieM`, `1ftcPpenWe1BZTFT4hiOLG1opn5ksHQCo-MnRQRf4sM4`; Phase III `1zcllDDlYdGZgDbxNy7rUNYMFeDWJfbXb1CobQxnSoJc`, `1uiQDwcSpZGEB6hGqdw8b1SCdZR7Egul4SIpkeBgAyk0`; Phase IV `1KJYVw-FOY4t3xbkcDUNolkWCrJJkA1TAMFaFl7yaTiU`, `1EowDofCZzwbGURq8cjejj2kJXNOwKaAtwbjXodID-8g`. Older drafts: `1MTKk49Y5K6CkS0NouLpTdt1V-REMRSYjnGvW8jEDuG0`, `1o4XvFnCJPEmDBKS99WgEPrZrNCfx8-04XJpsct3fow4`, `1hzBpza5CR-XJlVBYj6hvkLP-B6BQBsL1sXHK8BxFi8k`.
