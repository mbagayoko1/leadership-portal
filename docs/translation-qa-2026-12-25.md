# Translation QA: English to French, 25 December 2026

Run of [prompts/translation-qa.md](../prompts/translation-qa.md) at full depth.

## Summary

- **Scope:** every English–French pair in the portal: 7,288 pairs from 26 source files, 6,645 of them with a distinct French version. This covers the interface (817 keys per language), the AI Coach (its tables, scenarios and coaching modes), the curriculum, the module guides, worked examples, vocabulary, word banks, quizzes, speeches, quotes, the leadership profile, the course catalogue, and the French money toolkit PDF.
- **Result:** the translation was already good. The leadership profile, the interface and most content read as natural French. The problems were consistency (one term or quote translated several ways), English calques (présence exécutive, opportunité, une alternative, feedback, briefing), a few "tu" forms and middle-dot inclusive forms, and French typography (ordinary spaces where French needs non-breaking ones).
- **Outcome:**
  - 37 findings fixed (over 90 individual edits) and 6 noted as not a problem; nothing open that blocks release
  - French typography corrected in 1,555 strings
  - 6 new automatic rules in `npm run check:data` so these problems cannot come back

## What was checked, and how

| Pass | Method |
|---|---|
| Inventory | A script extracted every pair: `{ en, fr }` objects, `[en, fr]` tuples, `STR.en`/`STR.fr`, the guide files matched key by key, the curriculum through `localizeCurriculum("fr")`, and the AI Coach data objects. |
| Automated checks | Missing or identical French, English words left in French, "tu", elision, numbers and placeholders, length, typography, a list of anglicisms, and the same English translated differently. Word boundaries are Unicode-aware, so "êtes" doesn't match "tes". |
| Translator review | Read in full: all 838 interface labels, the 176 AI Coach labels, the 211 leadership-profile items and the inline French in the components. Also read: every automated hit, and a sample of about 140 content pairs across modules, speeches and guides. |
| Browser check | French mode on localhost: dashboard, programme, study guide, online courses, personal development (eight sub-views), leadership profile, AI Coach and resources. Checked for leftover English, clipped text, ordinary spaces before punctuation and `lang` attributes. The page is `lang="fr"`, quotes in the original keep `lang="en"`, and nothing is clipped (the two "clipped" elements are screen-reader-only labels). |
| PDF | `npm run pdf:money` rebuilt both toolkits (6 pages each, same fonts as before). |
| Regression | `npm run check` (data checks plus 188 tests) and `npm run build` pass. |

## Findings

Severity: **high** (wrong meaning or register shown to every user), **medium** (inconsistent or calqued, noticeable to a careful reader), **low** (style or typography).

| ID | Area | File | Severity | English | French before | French after | Status |
|---|---|---|---|---|---|---|---|
| T1 | Register | development.js | high | "do you see me, do you hear me, does what I say matter to you?" | me vois-tu, m'entends-tu, ce que je dis compte-t-il pour toi ? | me voyez-vous, m'entendez-vous, ce que je dis compte-t-il pour vous ? | fixed |
| T2 | Register | guides/fr.js, examples-fr.js | medium | Dialogue in worked examples (5 lines) | Peux-tu…, Que retiendras-tu…, Que veux-tu obtenir…, Tu coupes…, sois plus sûr de toi | Pouvez-vous…, Que retiendrez-vous…, Que voulez-vous obtenir…, Vous coupez…, soyez plus sûr de vous | fixed |
| T3 | Register | AICoachModule.jsx | high | Instruction to the AI for French scenes | "Speak French." | "Speak French, using the formal vous." | fixed |
| T4 | Inclusive forms | guides/fr.js, vocab-fr.js, examples-fr.js | medium | 26 sentences | un·e collègue, chef·fe, prêt·e, dirigeant·e… | neutral wording: une personne de confiance, le chef de bureau, vous pouvez assumer… | fixed |
| T5 | Terminology | i18n.js, curriculumFr.js, AICoachModule.jsx | medium | executive presence | présence exécutive (6) | présence de dirigeant | fixed |
| T6 | Terminology | i18n.js | medium | Executive and leadership coaching | Coaching exécutif et de leadership | Coaching de dirigeants et de leadership | fixed |
| T7 | Terminology | i18n.js | low | Email (3 labels) | E-mail, E-mail*, l'e-mail | Courriel, Courriel*, le courriel | fixed |
| T8 | Terminology | development.js, speeches.js | low | emails (3 sentences) | e-mails | courriels | fixed |
| T9 | Terminology | i18n.js | medium | 1:1 (session type, counter) | 1:1 | Individuelle, Individuelles | fixed |
| T10 | Terminology | i18n.js | low | Feedback Review | Revue de feedback | Revue des retours | fixed |
| T11 | Terminology | development.js, voicesExtra.js | medium | feedback (4 sentences) | échange de feedback, Un feedback bienveillant, Un bon feedback, feedback | faites un retour, Un retour bienveillant, Un bon retour, retours | fixed |
| T12 | Terminology | AICoachModule.jsx | medium | Constructive feedback | Feedback constructif | Retour constructif | fixed |
| T13 | Terminology | development.js, speeches.js, skills.js | medium | briefing (4) | briefing à un bailleur, briefing d'entraînement, Préparation et briefing, chaque briefing | réunion d'information, point de situation, Préparation et consignes, chaque note d'information | fixed |
| T14 | Terminology | AICoachModule.jsx | medium | Briefing the Representative / Concise upward briefing | Briefer le Représentant / Briefing concis à la hiérarchie | Informer le Représentant / Point concis à la hiérarchie | fixed |
| T15 | Terminology | AICoachModule.jsx | medium | Pitching and storytelling | Pitch et storytelling | Argumentaire et art du récit | fixed |
| T16 | Calque | development.js, guides/fr.js, money.js | medium | opportunities (4) | opportunités ; pas une opportunité | perspectives, occasions de progresser ; pas une bonne affaire ("coût d'opportunité" kept) | fixed |
| T17 | Calque | assessment/data.js | medium | an alternative (2) | une alternative | une autre option | fixed |
| T18 | Calque | library.js | low | teams and managers | les équipes et les managers | les équipes et leur encadrement | fixed |
| T19 | Calque | i18n.js | low | Manager (6 to 20 people) | Manager | Responsable | fixed |
| T20 | Calque | guides/vocab-fr.js | medium | read the room | sentir la salle | prendre la température de la salle | fixed |
| T21 | Meaning | i18n.js | medium | costs less (debt tool) | coûte moins | le moins coûteux | fixed |
| T22 | Meaning | i18n.js | low | Debt-free in: | Sans dette dans : | Dettes soldées dans : | fixed |
| T23 | Grammar | i18n.js | low | {n} of {m} answered | {n} sur {m} répondues | Réponses : {n} sur {m} | fixed |
| T24 | Style | i18n.js | low | All study guides (Modules 1–11) | (Modules 1–11) | (modules 1 à 11) | fixed |
| T25 | Meaning | speeches.js | medium | When they go low, we go high. | Quand ils tombent bas, nous visons haut. | Quand ils s'abaissent, nous nous élevons. | fixed |
| T26 | Style | speeches.js | low | Keep the last four sentences short and decided. | Rendez … courtes et décidées. | Gardez … courtes et affirmées. | fixed |
| T27 | Grammar | speeches.js | low | built from ordinary daily habits | construit d'habitudes quotidiennes | construit à partir d'habitudes quotidiennes | fixed |
| T28 | Grammar | guides/fr.js | low | three priorities your work serves | trois priorités que votre travail sert | trois priorités auxquelles votre travail contribue | fixed |
| T29 | Meaning | guides/fr.js | low | Where do I fall short? | Où suis-je en deçà ? | Où ne suis-je pas à la hauteur ? | fixed |
| T30 | Completeness | guides/vocab-fr.js | low | memorandum of understanding | (no mention of MoU) | adds "On parle aussi de MoU" | fixed |
| T31 | Elision | development.js | low | author of Lean In | autrice de En avant toutes | autrice d'En avant toutes | fixed |
| T32 | Elision | voicesExtra.js | low | author of Act Like a Leader | auteure de Act Like a Leader | auteure d'Act Like a Leader | fixed |
| T33 | Grammar | development.js | low | break them into steps | découpez-le en étapes | découpez-les en étapes | fixed |
| T34 | Consistency | speeches.js, voicesExtra.js | medium | 8 quotes translated two ways (Rohn, Robbins, Covey, Maxwell, Goldsmith, Sharma, Brené Brown, the proverb) | two wordings each | one wording each; see the glossary | fixed |
| T35 | Typography | AICoachModule.jsx | low | "..." in 9 loading labels | ... | … | fixed |
| T36 | Typography | 24 files | low | Ordinary spaces before : ; ! ?, inside « », in 35 000 and before % | 1,555 strings | non-breaking (U+00A0 before ":") and narrow non-breaking (U+202F) spaces | fixed |
| T37 | Terminology | voice/drills.js | low | Pitch variety | Variété de l'intonation | Variété mélodique (matches the study guide) | fixed |
| N1 | Titles | many | — | Book, video and article titles in English | — | kept as published, by design | not a problem |
| N2 | Templates | skills.js, money.js | — | Double spaces in fill-in templates | — | column alignment, by design | not a problem |
| N3 | Words | several | — | agenda, contrôler, mettre en balance, débriefing | — | correct French | not a problem |
| N4 | Vocabulary notes | vocab-fr.js | — | « pitch », « briefing note », « deadline » | — | English named on purpose, inside « » | not a problem |
| N5 | Proverb | speeches.js, wordbank-fr.js | — | "Si tu veux aller vite, marche seul…" | — | "tu" is part of the proverb's fixed form | not a problem |
| N6 | Mixed labels | i18n.js | — | "Recommencer" / "Réessayer", "Connexion" / "Se connecter" | — | different contexts (start again vs retry; heading vs button) | not a problem |

T1 to T37 group over 90 individual edits, plus the 1,555 strings changed by the typography pass.

## Terminology decisions

These are recorded in [translation-glossary.md](translation-glossary.md), with the machine list in [translation-glossary.json](translation-glossary.json):

- présence de dirigeant
- retour (keeping "feedback à 360°")
- courriel
- point de situation, réunion d'information or note d'information for "briefing"
- séance individuelle
- occasion or perspective for "opportunity"
- une autre option
- argumentaire, art du récit
- prendre la température de la salle
- one fixed French wording per quote

Audience: French as used by professionals in West and Central Africa, addressing the user as "vous", with no middle-dot forms.

## Checks added (`scripts/check-data.mjs`)

These run in `npm run check`. Each was tested by putting a fault back and seeing it caught.

1. **Typography:** no ordinary space before `: ; ! ?` and none inside « ». This covers interface labels, content pairs, guides and vocabulary; URLs and published video titles are exempt.
2. **Middle dot:** no middle-dot inclusive forms.
3. **Glossary:** no "Avoid" term from the glossary list outside « ». The term may still be named in quotation marks, to discuss it.
4. **Placeholders:** the same `{placeholders}` in English and French.
5. **Register:** no "tu", "toi" or "-tu" in interface labels.
6. **Quotes:** a quote has a single French version wherever it appears.

## Open items and decisions needed

1. **Book titles with a published French edition.** They are shown in English by design. For example:
   - *Thinking, Fast and Slow*: *Système 1 / Système 2*
   - *Good to Great*: *De la performance à l'excellence*
   - *The 48 Laws of Power*: *Power : les 48 lois du pouvoir*

   Should the French view show the French title next to the English one? Recommended: yes, in brackets, for books only.
2. **"Coacher".** It is kept in two places (the coaching competency and "Phase 4 : Coacher et faire grandir les autres"). It is accepted in HR French. Replacing it with "accompagner" is possible if you prefer stricter French.

## Backlog, prioritised

1. Add the French titles of books (decision 1).
2. Extend the "tu" rule to content prose outside dialogue. For now it covers interface labels only, because dialogue and proverbs may use "tu".
3. A browser test that switches to French and fails on any visible English outside `lang="en"`. Today this is a manual step.
4. Rebuild the PDF automatically when `money.js` changes (pre-build hook), so the download can't drift from the page.
