# Prompt: a professional certificate of completion

A reusable prompt for Claude Code in this repository. It redesigns the certificate of completion so it looks like something a leader would frame, print or add to their profile. It also makes the certificate easier to trust and keeps it honest about what it is. It covers the course certificate, a new programme certificate, printing and the PDF, and the sample shown in the catalogue.

**Status:** phases 1 and 2 built on 27 December 2026; see `docs/certificate-design-report-2026-12-27.md`.

**How to use it:** give everything below the line to Claude Code in this repository. The phases can be run on their own ("apply phase 1 only"). Fill in the open questions at the end first, or keep the defaults: the certificate works with placeholders until the real names arrive.

## The certificate today (27 December 2026)

`src/CertificateSample.jsx`, opened from **Online courses → Lessons and certificate → See a sample certificate**. It is A4 landscape, bilingual, scales to the screen, prints on one page and is marked as a sample.

What works and should stay:
- A4 landscape, one page, printed from the browser
- English and French on the same certificate
- the plain statement that it is a certificate of completion, not an academic credit
- a unique ID and a verification QR code
- the palette (indigo ink #1C2541, millet gold, hibiscus) and the fonts (Newsreader, Public Sans)
- a sample that cannot be passed off as a real certificate

What makes it look unfinished:

1. **The heading is louder than the person.** "Certificate of Completion" is the largest text. The learner's name, the reason the certificate exists, comes second.
2. **The bilingual text is crowded.** Lines like "This certifies that / Nous certifions que" put both languages on one line with slashes, five times. The page reads like a form.
3. **The frame and seal are generic.** A double rule and a ring marked "LCM 2026" could belong to any certificate. Nothing says which course it is or makes this certificate harder to copy.
4. **The QR code is a placeholder icon** in a dashed box, which looks unfinished.
5. **The signature lines are empty and unnamed.** The signatories haven't been chosen yet, and the design has no place for a name or role.
6. **The facts row looks like a form.** "Learning hours / Durée", "Completed on / Date" and "Certificate ID / Identifiant" sit in three equal grey columns.
7. **It doesn't say what was achieved.** Nothing says the learner finished the lessons and passed the quiz, which is what gives the certificate its value.
8. **The course emblem is tiny,** the size of a letter.
9. **The watermark crosses the name** in pink, and "SAMPLE · SPÉCIMEN" uses a middle dot, which the portal's style avoids.
10. **On a phone it is unreadable:** the whole page shrinks to 320 px wide.
11. **Only one kind of certificate exists.** The online-courses design (`prompts/online-courses.md`, section 2) also plans a programme certificate for completing all the modules.

**Decisions built into this prompt** (change them here if you disagree):

1. **The learner's name is the hero.** It is the largest element on the page, set in Newsreader and sized to fit any name.
2. **One bold element: a rosette drawn from the certificate itself.** A guilloche rosette (the fine interlaced curves used on banknotes) is generated in SVG from the certificate ID, in the course's phase colour, with the module emblem at its centre. Every certificate's rosette is different, so it acts as a visual fingerprint. Everything else stays quiet: a thin frame, plenty of white space, no other ornament.
3. **The primary language follows the learner.** The certificate is printed in the portal language, with the other language as a quieter second line under each line that matters. No slashes.
4. **Left-aligned, editorial layout** rather than the centred template (see the wireframe in section 1.2). If it doesn't work at A4 and on screen, fall back to a centred layout that keeps the same hierarchy.
5. **No logos without permission.** No UNFPA logo or any other organisation's logo, emblem or name as issuer unless the user supplies the file and confirms it may be used. The issuer name comes from one setting.
6. **No invented signatures.** Signature lines show a name and a role from settings. A signature image is used only if the user supplies it. The sample shows placeholders.
7. **Nothing on the paper claims more than the portal does.** No "accredited", "diploma" or "degree". Visual security features look trustworthy, but the real proof is the verification page, and the certificate says so.
8. **White paper, not cream.** The paper is white with a faint guilloche field in the phase colour. No textured backgrounds, no stock images, no clip-art ribbons or laurels.
9. **Original drawings only.** Don't copy the look of other institutions' or platforms' certificates. Don't use traditional symbols with specific meanings (for example Adinkra symbols or kente patterns).

---

You are a front-end developer and graphic designer working on this repository (Vite, React 18, Tailwind 3, lucide-react). Read these first and follow their patterns:
- `src/CertificateSample.jsx` and the certificate print rules in `src/index.css`
- `src/CourseCatalogue.jsx` (where the sample opens)
- `src/catalogue/config.js` (`WEEKS`, `HOURS_PER_WEEK`, `QUIZ_PASS`, `CONTACT_EMAIL`)
- `src/modules/look.js` and `src/modules/Emblem.jsx` (phase colours and module emblems)
- `src/curriculumFr.js` (`FR_TITLES`), `src/data.js` (`SM`, `CI`)
- `src/i18n.js` (`t.cat`) and the French typography rules enforced by `scripts/check-data.mjs`
- `prompts/online-courses.md`, section 2 (completion rules, certificate content, verification)
- `scripts/build-money-pdf.mjs` (how this repository drives Chrome with `puppeteer-core`)

Keep every rule of the portal: no new fonts, colours from `tailwind.config.js` and `PHASES`, French with U+00A0 before ":" and U+202F before ; ! ? and inside « », the same {placeholders} in both languages, and no middle-dot forms.

## 1. Course certificate (phase 1)

### 1.1 Content, in order of importance

1. **Learner's name.** Placeholder in the sample: `t.cat.sampleName`.
2. **What they did:** "has completed the online course" and the course title in both languages, with the module emblem.
3. **What it took:** a short line built from data, for example "8 lessons, the module quiz passed (80% or more), 6 hours of learning". Use the real lesson count (the guide's concept count), `QUIZ_PASS` and `WEEKS × HOURS_PER_WEEK`. Don't print a quiz score.
4. **Issued by:** the issuer name (setting `CERT.issuer`, default "Leadership & Communication Mastery") and the completion date in the primary language's format.
5. **Signatures:** two blocks from `CERT.signatories` (name, role EN and FR, optional signature image). Placeholders: "Name of the programme coordinator" and "Name of the mentor".
6. **Verification:** the QR code, the ID and the short verification address printed in full, with "Scan or visit to verify".
7. **Footer:** the statement that this is a certificate of completion, not an academic credit or accredited qualification, in both languages.

Move the settings into a `CERT` object in `src/catalogue/config.js`:
```js
export const CERT = {
  issuer: { en: "Leadership & Communication Mastery", fr: "Leadership & Communication Mastery" },
  signatories: [
    { name: "", role: { en: "Programme coordinator", fr: "Coordination du programme" }, signature: "" },
    { name: "", role: { en: "Mentor", fr: "Mentor" }, signature: "" }
  ],
  verifyBase: "https://mbagayoko1.github.io/leadership-portal/?verify=",
  logo: ""   // only a file the user supplies and may use
};
```
An empty `name` shows the placeholder. An empty `signature` shows a plain line.

### 1.2 Layout (A4 landscape, 297 × 210 mm)

```
┌─────────────────────────────────────────────────────────────────────┐
│▌ Leadership & Communication Mastery                                  │
│▌                                                        ╭────────╮   │
│▌ Certificate of completion                              │rosette │   │
│▌ Certificat de réussite                                 │+emblem │   │
│▌                                                        ╰────────╯   │
│▌ Aminata Diallo-Traoré                                               │
│▌ ─────────────────────────                                           │
│▌ has completed the online course                                     │
│▌ a suivi avec succès le cours en ligne                               │
│▌ Strategic Communication                                             │
│▌ Communication stratégique                                           │
│▌ 8 lessons, module quiz passed (80% or more), 6 hours of learning    │
│▌                                                                     │
│▌ ____________      ____________                         ▓▓ QR        │
│▌ Name              Name                       ID, short address      │
│▌ Role              Role                       Scan or visit to verify│
│▌ Issued 27 December 2026                                             │
│▌ Certificate of completion, not an academic credit…                 │
└─────────────────────────────────────────────────────────────────────┘
```
- **Spine:** a thin band on the left edge (about 6 mm) in the phase colour. It is structural: it says which phase the course belongs to.
- **Text block:** left-aligned on a 12-column grid, with a margin of at least 15 mm on all sides so it also fits US Letter.
- **Rosette:** about 55 mm, top right, its outer curves running off into the faint guilloche field.
- **Scale, by ratio to the body size:**
  - name: 3.2 to 3.8
  - heading: 2.0
  - course title: 1.6
  - body: 1
  - small print: 0.7
- **Type treatment:**
  - the second-language lines are italic, one step smaller, in ink at 70% opacity (not gold, which is too light in grayscale)
  - sentence case everywhere: no all-caps labels, no letter-spaced eyebrows
  - the only labels are the ones a reader needs ("Issued", "Scan or visit to verify")
- **Name fitting:** write `fitName(name)` in a new `src/certificate/layout.js`. It returns a font size that keeps the name on one line inside the text block, measured with canvas `measureText` using the loaded Newsreader font. Allow a second line only below the minimum size. Test it with:
  - "Ana"
  - "Aminata Diallo-Traoré"
  - "Marie-Christine Ouédraogo-Kaboré"
  - "Oluwaseun Adebayo-Okonkwo Nnamdi"
  - a 60-character name

### 1.3 The rosette and the security details

- **Rosette:** write `rosette(seed, colour)` in `src/certificate/guilloche.js`. It returns SVG paths for 2 or 3 layered hypotrochoid curves. The number of lobes, the radii ratios and the rotation come from a hash of the certificate ID (a small integer hash, no crypto needed). Use stroke widths of 0.25 to 0.5 mm, the phase ink colour at 55 to 80% opacity, and no fills. Put the module emblem in the centre on a white disc, in the phase ink.
- **Same ID, same rosette:** the same ID always draws the same rosette, on screen and in print. Test that.
- **Background field:** one more guilloche curve, very faint (6 to 8% opacity), crossing the paper behind the text. It must never lower text contrast below 7:1.
- **Microtext:** the inner edge of the frame carries a line of microtext (about 1.2 pt) repeating the issuer and the ID. It is real text, so it prints sharp.
- **Honesty:** the footer says these features help spot copies and that the verification page is the proof.

### 1.4 QR code and verification

- **The QR code:** generate a real QR code for `CERT.verifyBase + ID` in the browser. Use the MIT-licensed `qrcode-generator` package (or write a small encoder), loaded only with the certificate. Draw it as SVG in ink on white, with a quiet zone of 4 modules and a minimum size of 22 mm printed.
- **ID format:** `LCM-YYYY-MOD-NNNNN-C`, where C is a check character (Luhn mod 36), so a mistyped ID can be caught. The sample keeps the word `SAMPLE` in place of the number: `LCM-2026-M3-SAMPLE`.
- **Verification view:** add a small view at `?verify=<ID>` that loads without signing in. It shows:
  - for the sample ID: "This is a sample certificate. It was not issued to anyone."
  - for an ID that fails the check character: "This ID is not valid. Check the characters and try again."
  - for any other ID, until the server phase exists: "Certificates will be verified here when online enrolment opens."

  Never list or reveal anyone's data on this page. Add its labels to `t.cat` in both languages.

### 1.5 The sample must stay a sample

- **Watermark:** "SAMPLE" and "SPÉCIMEN" on two lines, without a middle dot, rotated about −20°. Use the phase colour at 8 to 10% opacity, placed so it crosses the course title area and not the name.
- **No typing a name:** don't add a field where a visitor can type their own name onto the sample.
- **Other marks:** the ID ends in `SAMPLE`, and the footer of the sample adds "Sample: not a valid certificate".

### 1.6 On screen

- **Dialog:** keep the dialog, the Escape key and focus on Close. Add a focus trap so Tab stays inside the dialog.
- **Toolbar:**
  - a language switch (English first / French first), which defaults to the portal language
  - **Print or save as PDF**
  - **Close**
- **Phones (below 640 px):** show the certificate at 640 px wide in a frame that scrolls sideways, with a short hint. It should not shrink to an unreadable size. The PDF button stays at the top.
- **Paper look:** one soft shadow under the paper on the dark backdrop. No animation, except an optional 200 ms fade when the dialog opens, which is off under reduced motion.
- **Loading:** make `CertificateSample` load lazily from `CourseCatalogue.jsx` so the QR encoder and guilloche code don't grow the main bundle. The main bundle may grow by 1 KB gzipped at most.

### 1.7 Printing and the PDF

- **Page:** keep `@page { size: A4 landscape; margin: 0 }` and print colours exactly.
- **Fonts first:** before calling `window.print()`, wait for `document.fonts.ready` so the name never prints in a fallback font.
- **File name:** while printing, set `document.title` to "Certificate – <name> – <course>" so the saved PDF gets a useful name. Restore the title afterwards.
- **Black and white:** the certificate must read well printed in grayscale. Every text colour, including the second-language lines, at least 4.5:1 in grayscale. The rosette and spine still visible.
- **Chrome:** no dark backdrop, toolbar or shadow in print.

## 2. Programme certificate (phase 2)

Issued when a learner completes all 11 core modules (the online-courses design, section 2). It uses the same system, one step grander:

- **Heading:** "Certificate of completion: Leadership & Communication Mastery programme" in both languages.
- **Rosette:** larger, in millet gold, with four small phase emblems around the centre instead of one module emblem.
- **What it took:** "11 modules in 4 phases, 68 hours of learning", computed from `WEEKS` and `HOURS_PER_WEEK` (show what the data gives).
- **Modules:** a quiet row of the 11 module emblems with their short titles, grouped by phase colour.
- **Spine:** made of the four phase colours, in order.
- **Sample:** the catalogue's programme pass card gets "See a sample programme certificate". The dialog toolbar can switch between the course and programme samples.

## 3. Optional, only if asked

- **Second page:** what was learned, with the module's outcomes (from the guide) and the lessons completed, for printing on the back.
- **Shareable image:** a 1200 × 627 PNG for social posts, made from the same SVG.
- **LinkedIn:** an "Add to LinkedIn profile" link. This needs real issued certificates, so it belongs to the server phase.
- **Gold-foil print file:** a version with only the rosette and spine on a separate layer, for print shops that offer foil.

## 4. Checks

- **New test** `test/certificate.test.mjs`, run by `npm run check`. It covers:
  - ID format, and the check character catching any single wrong character and two swapped characters
  - the same ID giving the same rosette, and different IDs giving different rosettes
  - `fitName` for the test names in 1.2 (one line down to the minimum size, then two)
  - every course in `COURSES` having an English title, a French title, a phase, an emblem and hours
  - the programme totals matching the data
  - the verification view's messages for the sample ID, an invalid ID and a valid-looking ID
- **`check-data`:**
  - `CERT` exists with both languages for the issuer and roles
  - `verifyBase` starts with `https://`
  - the French certificate strings follow the typography rules
- **Commands:** `npm run check`, `npm run build` and `npm run check:links` pass.

## 5. Verify, then report

1. **PDFs:** add `scripts/build-certificate-samples.mjs`, using `puppeteer-core` and local Chrome like `scripts/build-money-pdf.mjs`. It prints the sample to PDF for one course per phase (m1, m3, m6, m9, vocal) and the programme certificate, in English first and French first, into `docs/certificate-samples/` (git-ignored). Open the PDFs:
   - one page each
   - nothing cut off
   - fonts embedded
   - the name in Newsreader
2. **Grayscale:** render each PDF page to PNG in grayscale and look at it. Check every line is readable and the rosette and spine show.
3. **In the browser:**
   - the dialog at 320, 768 and 1280 px, in both languages
   - the long test names
   - the QR code scanned from the screen opens the verification view with the sample message
   - keyboard only (Tab stays inside, Escape closes)
   - no console errors
4. **Bundle:** compare the main bundle before and after (gzipped).
5. **Report:** write `docs/certificate-design-report-<date>.md` with:
   - before and after, with what changed and why
   - the settings still to fill in
   - anything not done
   - screenshots in the report's folder, if useful

   Don't commit or deploy unless asked.

## Open questions (defaults in brackets)

1. Issuer name on the certificate, and whether any logo may be used. [Leadership & Communication Mastery, no logo]
2. Names and roles of the two signatories, and whether to use scanned signatures. [placeholders, no signature images]
3. Which completion set earns the programme certificate. [all 11 core modules]
4. Whether the language and voice courses also get course certificates. [yes, same design, language-module ink]
