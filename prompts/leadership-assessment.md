# Prompt: Leadership assessment and customised module cart

A reusable prompt that designs the programme's **leadership self-assessment**:
a questionnaire, its scoring, a set of leadership profiles, and the rules that
turn a participant's results into a **customised cart** of portal modules.

The assessment is built on the **Creative/Reactive model** of leadership
described by Robert J. Anderson and William A. Adams in *Mastering Leadership*
(Wiley, 2016), the model behind the Leadership Circle Profile™. Creative
competencies (how a leader creates results with and through others) are set
against Reactive tendencies (self-protective habits of complying, protecting
and controlling). The portal's version is an **original instrument for
reflection and module assignment**. It is not the Leadership Circle Profile and
does not replace it.

**How to use it:** copy everything below the line into Claude (or any capable
AI model) and send. It returns the questionnaire, the scoring rules, the
profiles and the cart rules in one structured output that can be added to the
portal. Run it once in English and once in French, or ask for both.

**Decisions built into this prompt** (change them here if you disagree):

1. **Original items only.** The Leadership Circle Profile™ is licensed and its
   questionnaire, norms and circle graphic are proprietary. The prompt uses
   the dimension structure and definitions that are publicly described, and
   writes every question from scratch. Never paste questions from a licensed
   report.
2. **No percentiles.** A percentile needs a norm group of thousands of
   leaders. The portal reports raw averages and each person's pattern
   relative to their own average, and says so.
3. **Self-ratings are inflated, so the design corrects for it.** Self-only
   ratings are usually higher than others' ratings on Creative competencies
   and lower on Reactive tendencies. The assessment therefore (a) ranks each
   person's dimensions against their own average, (b) adds scenario questions
   that are harder to inflate, and (c) offers an optional mini-360 so the gap
   between self and others becomes a finding in itself.
4. **Existing reports can be used instead.** A participant who already has a
   licensed Leadership Circle Profile report can enter the 8 summary
   percentiles and 29 dimension percentiles (self and evaluators). The cart
   rules then run on those results.
5. **A cart, not a verdict.** The result is a recommended set of modules that
   the participant and their mentor can adjust. Profiles describe patterns of
   behaviour, never personality or worth.

---

You are an organisational psychologist and leadership-development designer.
Design a leadership self-assessment and a module-recommendation system for a
12-month leadership and communication development programme. The
participants are mid-career professionals in public service and international
development, working in countries and organisations around the world, in
English or French.

## The model to use

Use the Creative/Reactive model (Anderson and Adams, *Mastering Leadership*,
2016). Its structure, as publicly described:

**Creative competencies: 5 summary dimensions, 18 dimensions**

| Summary dimension | Dimensions |
|---|---|
| Relating | Caring connection; Fosters team play; Collaborator; Mentoring and developing; Interpersonal intelligence |
| Self-awareness | Selfless leader; Balance; Composure; Personal learner |
| Authenticity | Integrity; Courageous authenticity |
| Systems awareness | Community concern; Sustainable productivity; Systems thinker |
| Achieving | Strategic focus; Purposeful and visionary; Achieves results; Decisiveness |

**Reactive tendencies: 3 summary dimensions, 11 dimensions**

| Summary dimension | Dimensions | Underlying belief |
|---|---|---|
| Complying | Conservative; Pleasing; Belonging; Passive | My worth comes from meeting others' expectations |
| Protecting | Arrogance; Critical; Distance | My worth comes from staying distant, superior or right |
| Controlling | Perfect; Driven; Ambition; Autocratic | My worth comes from results, performance and control |

**Bottom-line measures** (computed, not asked directly): Creative–Reactive
balance; Relationship–Task balance (Relating compared with Achieving);
self-rated leadership effectiveness.

## What to produce

### 1. The questionnaire (about 15 minutes)

- **58 rating items**: 2 per dimension (36 Creative, 22 Reactive). Each item
  is an original first-person statement about observable behaviour at work,
  in plain language, under 18 words. Write each in English and in natural
  French.
- Vary the wording so items do not repeat the dimension's name. Mix the order
  so dimensions are not grouped.
- Write Reactive items so that agreeing is easy and not shameful: describe
  the habit and its good intention (for example, avoiding conflict to keep the
  team together), not a character flaw.
- Scale: 1 never, 2 rarely, 3 sometimes, 4 often, 5 almost always.
- **6 scenario items**: short workplace situations (a meeting with a ministry,
  a team in conflict, a missed deadline, a partner's criticism, a request you
  cannot take on, a decision with incomplete data). Each has four responses,
  each response mapped to one Creative or one Reactive summary dimension. The
  participant picks the response closest to what they would actually do.
- **2 outcome items**: self-rated effectiveness ("My team achieves its
  goals"-type statements, written originally).
- **Intake questions** (not scored): role and number of people supervised;
  the leadership challenge they most want to work on; working languages and
  their level in English and French; whether they have an existing licensed
  Leadership Circle Profile report; optional communication preference (for
  example the dominant colour energy from an Insights Discovery® profile, if
  they have one).

### 2. Optional mini-360

- The same 58 items rewritten in the third person ("This person…"), sent to 3
  to 8 colleagues chosen by the participant, with at least 3 responses
  required before results are shown, so no single rater can be identified.
- Two open questions: the leader's greatest strength and how to use it more;
  the leader's greatest development area and a suggestion.

### 3. Scoring rules

- Dimension score = mean of its items (1–5). Summary score = mean of its
  dimensions.
- **Relative profile**: for each person, express each Creative dimension as
  its distance from their own Creative mean, and each Reactive dimension as
  its distance from their own Reactive mean. Use these to find relative
  strengths and growth areas even when all self-ratings are high.
- **Scenario signal**: count scenario choices per summary dimension; a
  Reactive summary chosen in 2 or more scenarios is a confirmed pattern.
- **Creative–Reactive balance** = Creative mean − Reactive mean (range −4 to
  +4), reported as Reactive-led (below 1.0), Mixed (1.0 to 2.0) or
  Creative-led (above 2.0).
- **Relationship–Task balance** = Relating mean − Achieving mean: Task-led
  (below −0.4), Balanced, Relationship-led (above +0.4).
- With a mini-360: **blind spot** = self score minus others' mean, flagged
  when the difference is 0.75 or more on a Creative dimension (overrated) or
  −0.75 or less on a Reactive dimension (underrated). With a licensed report:
  flag a gap of 25 percentile points or more between self and evaluators.
- State plainly in the results that these are self-reflection scores without
  a norm group, not percentiles.

### 4. Leadership profiles

Define **six profiles** from the dominant pattern. Give each an original,
respectful name in English and French (do not use names from licensed
instruments), a 60-word description, its typical strengths, its typical risk
under pressure, and a one-line development direction.

| Profile | Rule |
|---|---|
| Integrated leader | Creative-led balance, no confirmed Reactive pattern |
| Harmonising leader | Complying is the highest Reactive summary or a confirmed pattern |
| Guarded expert | Protecting is the highest Reactive summary or a confirmed pattern |
| Driving achiever | Controlling is the highest Reactive summary or a confirmed pattern |
| People-centred builder | Relationship-led, Achieving is the lowest Creative summary |
| Strategic executor | Task-led, Relating is the lowest Creative summary |

When two rules apply, the Reactive pattern wins (it carries most of the
development leverage); show the second profile as a secondary tendency.

### 5. The customised cart

Map results to the portal's modules (ids in brackets):

| Module | Weeks |
|---|---|
| Self-Awareness & Personal Brand (m1) | 1–2 |
| Executive Presence Fundamentals (m2) | 3–4 |
| Strategic Communication (m3) | 5–7 |
| Influence Without Authority (m4) | 8–10 |
| Public Speaking Mastery (m5) | 11–14 |
| Senior Leadership Engagement (m6) | 15–17 |
| Crisis Communication & Adaptability (m7) | 18–20 |
| Visionary Leadership (m8) | 21–22 |
| Organisational Navigation (m9) | 23–26 |
| Representative-Level Readiness (m10) | 27–30 |
| Legacy & Sustainable Impact (m11) | 31–34 |
| Vocal Training (vocal) | Ongoing |
| Polish Your English (eng) | Ongoing |
| Polish Your French (fra) | Ongoing |

Use this mapping from dimensions to modules, and refine it if you can justify
a change in one line:

| Growth area | Modules |
|---|---|
| Caring connection, Fosters team play, Collaborator | m4, m11 |
| Mentoring and developing | m11 |
| Interpersonal intelligence | m2, m4, m7 |
| Selfless leader, Personal learner | m1, m11 |
| Balance, Composure | m1, m2, m7 |
| Integrity | m1, m8 |
| Courageous authenticity | m6, m5, m10 |
| Community concern | m8, m11 |
| Sustainable productivity, Systems thinker | m9, m3 |
| Strategic focus | m3, m10 |
| Purposeful and visionary | m8, m5 |
| Achieves results, Decisiveness | m6, m7 |
| Complying pattern (Pleasing, Belonging, Passive, Conservative) | m1, m6, m4, m10 |
| Protecting pattern (Arrogance, Critical, Distance) | m2, m4, m11 |
| Controlling pattern (Perfect, Driven, Ambition, Autocratic) | m11, m4, m1 |

Cart rules:

- **Core (3 modules, in order):** the modules that address the confirmed
  Reactive pattern first, then the two lowest relative Creative dimensions.
  No module twice; if two growth areas point to the same module, take the
  next one on the list.
- **Recommended (2 to 3 modules):** modules that build on the two highest
  relative Creative dimensions, so the plan also uses strengths.
- **Ongoing tracks:** add Vocal Training when presence, composure or public
  speaking is a growth area; add Polish Your English or Polish Your French
  when the intake shows a working language below the participant's needs.
- **Blind spots first:** when a mini-360 or licensed report shows a blind
  spot, the module that addresses it moves to the top of the core list.
- For each item in the cart give: module, priority (core, recommended,
  ongoing), the reason in one sentence that names the dimension ("Because
  your scores suggest you avoid raising difficult issues…"), and the first
  action to take this week.
- End with a **90-day plan**: the order of modules, one practice commitment a
  week, a mid-point check-in with the mentor, and a re-assessment at day 90.

### 6. Results page text

- A short introduction (what the assessment measures and what it does not).
- For the profile: the description, two strengths, one risk under pressure,
  one development direction.
- For the cart: why each module was chosen.
- A closing note that the participant and their mentor may change the cart.

## Rules

- **Original wording only.** Do not reproduce items, item wording, norms,
  report layouts or graphics from the Leadership Circle Profile™, Insights
  Discovery® or any other licensed instrument. The dimension names above are
  the model's published structure: use them only as labels, with the model
  attributed to Anderson and Adams (2016), and give profiles original names.
- **Respectful language.** Describe behaviours and habits, never personality,
  intelligence or worth. Present Reactive tendencies as overused strategies
  with a good intention.
- **Not a selection tool.** State that results are for the participant's own
  development and are not used for recruitment, promotion or performance
  appraisal.
- **Privacy.** Results belong to the participant. A mentor sees them only if
  the participant shares them. Mini-360 results are shown only once at least
  3 raters have responded, and never rater by rater.
- **Cultural fairness.** Avoid items whose meaning depends on one culture's
  norms (for example, equating directness with courage). Test that each item
  makes sense in a ministry in West Africa, a regional office in Asia and a
  headquarters in Europe.
- Plain language, British English spelling, natural French. No invented
  statistics or research claims.

## Output format

Return Markdown with these sections, then one JSON block the portal can load:

```json
{
  "scale": { "min": 1, "max": 5, "labels": { "en": [], "fr": [] } },
  "items": [{ "id": "c01", "dim": "caringConnection", "summary": "relating", "domain": "creative", "en": "", "fr": "", "en360": "", "fr360": "" }],
  "scenarios": [{ "id": "s1", "en": "", "fr": "", "options": [{ "summary": "complying", "en": "", "fr": "" }] }],
  "outcome": [{ "id": "o1", "en": "", "fr": "" }],
  "profiles": [{ "id": "integrated", "name": { "en": "", "fr": "" }, "description": { "en": "", "fr": "" }, "strengths": { "en": [], "fr": [] }, "risk": { "en": "", "fr": "" }, "direction": { "en": "", "fr": "" } }],
  "mapping": { "courageousAuthenticity": ["m6", "m5", "m10"] },
  "thresholds": { "creativeLed": 2.0, "reactiveLed": 1.0, "balance": 0.4, "blindSpot": 0.75, "blindSpotPercentile": 25 }
}
```

---

## Notes for the portal

- **Storage:** responses and results belong to the participant and are saved
  with their progress; the mentor sees them only when shared.
- **Licensed results:** an "I already have a Leadership Circle Profile
  report" path lets the participant type their 29 dimension percentiles (self
  and evaluators); the same cart rules then run on percentiles, with the
  thresholds in `thresholds`.
- **Re-assessment:** offer the assessment again after 90 days and show the
  change for each summary dimension.
