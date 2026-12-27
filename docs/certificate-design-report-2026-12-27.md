# Certificate redesign: report, 27 December 2026

Built from [`prompts/certificate-design.md`](../prompts/certificate-design.md), phases 1 (course certificate) and 2 (programme certificate). The optional items in section 3 were not started.

## Before and after

| | Before | After |
|---|---|---|
| Hierarchy | "Certificate of Completion" was the largest text | The learner's name is the largest element, sized to fit any name (one line, or two below a minimum size) |
| Bilingual text | Both languages on one line with slashes, five times | The portal language first, the other as a quieter line under it; a toolbar switch prints English first or French first |
| Identity | Double rule and a generic "LCM 2026" seal | A guilloche rosette generated from the certificate ID, in the course's phase colour, with the module emblem at its centre; a phase-coloured spine; a faint field of crossing waves; microtext with the issuer and ID along the frame |
| What was achieved | Not stated | "8 lessons, the module quiz passed (80% or more), 6 hours of learning", from the guide, `QUIZ_PASS` and `WEEKS` |
| Issuer and date | Date in a grey facts column | "Issued by Leadership & Communication Mastery on 27 December 2026" in both languages; issuer from `CERT.issuer` |
| Signatures | Two empty lines | Name, role in both languages, optional scanned signature, from `CERT.signatories`; placeholders until names are supplied |
| QR code | An icon in a dashed box | A real QR code for the verification address, with the ID and the printed address beside it |
| Verification | None | A public page at `?verify=<ID>`: sample IDs say so and offer to show the sample, mistyped IDs are caught by the check character, well-formed IDs say verification opens with online enrolment. It never shows anyone's data |
| IDs | `LCM-2026-M3-SAMPLE` only | Real format `LCM-YYYY-MOD-NNNNN-C` with a Luhn mod 36 check character; samples keep `SAMPLE` |
| Sample marking | Pink watermark across the name, with a middle dot | "SAMPLE / SPÉCIMEN" in the phase colour across the course area, `SAMPLE` in the ID, and "Sample: not a valid certificate" in the small print; no way to type a name onto it |
| Programme certificate | None | Gold rosette with the four phase colours around an LCM monogram, a four-colour spine, "11 modules in 4 phases, 68 hours of learning", and the 11 module emblems with their titles. Opened from the programme pass in the catalogue, or with the toolbar switch |
| Phones | The page shrank to 320 px and couldn't be read | The certificate stays 640 px wide and scrolls sideways, with a hint; the PDF button is at the top |
| Printing | Printed a blank second page | Exactly one A4 landscape page; fonts load before printing; the PDF gets a useful file name |
| Keyboard | Focus on Close, Escape | Also keeps Tab inside the dialog |

## Choices made during the build

- **No italics.** The portal loads Newsreader without its italic, so the old certificate's italics were slanted by the browser. Second-language lines are roman at 70% opacity instead.
- **The certificate wording is in `src/certificate/text.js`,** not in `src/i18n.js`, so it loads with the certificate and not with every page. `check-data` checks it like the interface labels: same keys, same placeholders, French typography.
- **On the programme certificate, long names stay on one line** at a smaller size, because the row of modules leaves no room for a second line.
- **The programme rosette's centre shows the four phase colours and an LCM monogram,** not four module emblems, which were too small to read at that size.
- **The rosette's shape:** a first version with loops looked hand-drawn. It now uses several thin, shifted copies of a wave ring in each of three bands, which reads as engraving.

## Settings still to fill in (`src/catalogue/config.js`, `CERT`)

- Signatories: names, and scanned signatures if wanted (placeholders print until then).
- Issuer name, if it should be something other than "Leadership & Communication Mastery".
- A logo, only if supplied and allowed (none by default).

## Checks

- `npm run check` passes, including the new `test/certificate.test.mjs` (315 checks). It covers:
  - the check character catching every single wrong character (113,750 cases) and every swap of neighbouring characters
  - the same ID always drawing the same rosette, and 50 IDs drawing 50 different rosettes
  - name fitting for short, usual, long and 60-character names
  - every course having titles, a phase, a drawn emblem and hours
  - programme hours (68) computed from the data
- `npm run build` passes.
- **Bundle:** main 214.37 → 215.21 KB gzipped (+0.8 KB, within the 1 KB budget). The certificate, the QR encoder and the drawings load in their own 14.3 KB chunk only when a certificate is opened.
- `npm run check:links`: 240 links OK. The rest are older outside links that refuse automated checks (403 or 429) or timed out (UNESCO), and Drive links, which aren't opened. No link was added or changed.
- **Printing:** `npm run pdf:certificates` (new) printed 12 PDFs to `docs/certificate-samples/` (git-ignored): m1, m3, m6, m9, vocal and the programme, each English first and French first. Every PDF:
  - is exactly one page
  - has Newsreader and Public Sans embedded
  - has nothing cut off
- **Grayscale:** each page was also rendered in grayscale. All text is readable and the rosette, spine and QR code still show.
- **In the browser:**
  - the dialog at 375 and 1280 px and at the default pane width
  - English first and French first
  - a long name, using a temporary local override that was removed afterwards
  - the course and programme samples from the catalogue
  - Tab staying inside the dialog, and Escape closing it
  - the verification page for a sample ID, a mistyped ID and a well-formed ID
  - no console errors

## Left open

- **Issuing real certificates:** completion rules checked on the server, numbered IDs and a verification page that reads the record. This is the server phase from `prompts/online-courses.md`.
- **Optional items (section 3), not started:**
  - a second page listing the outcomes
  - a shareable image
  - an "Add to LinkedIn profile" link
  - a gold-foil print file
