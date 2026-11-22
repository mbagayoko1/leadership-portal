# Prompt: Online leadership courses, certificates, cart and payments in XOF

A reusable prompt that designs the programme's **online course catalogue**:
courses built from the portal's modules, certificates of completion, a
**cart-based** purchase flow, **prices in West African CFA francs (XOF)**, and
payment by **Wave, Orange Money and Visa card**. Some courses are free; the
rest are paid.

**How to use it:** fill in the `Inputs` block (your costs, audience and the
payment provider you have or plan to use), copy everything below the line
into Claude (or any capable AI model), and send. It returns the catalogue,
the costing, the cart and payment design, the certificate design and the page
text in English and French, plus one JSON block the portal can load.

**Decisions built into this prompt** (change them here if you disagree):

1. **Payments are confirmed on a server, never in the browser.** The portal is
   a static website. A course is unlocked only after the payment provider
   confirms the payment to a small server function (a webhook), which then
   records the learner's access. Without that step, anyone could unlock a
   course by editing their browser. The portal already supports Supabase, so
   the design uses Supabase (database and Edge Functions) for this.
2. **Card numbers never touch the portal.** Wave, Orange Money and Visa are
   paid through the provider's own hosted checkout page or app. The portal
   stores only the payment reference and status.
3. **One aggregator if possible.** A payment aggregator that covers Wave,
   Orange Money and cards in XOF (for example CinetPay, PayDunya or FedaPay)
   means one integration, one dashboard and one settlement account. Direct
   Wave and Orange Money merchant integrations are the alternative. Coverage,
   fees and countries change: confirm them with the provider before building.
4. **Prices come from costs, then pass an affordability check.** Each price
   is computed from development, delivery and payment costs, spread over the
   expected number of paying learners, then compared with what a mid-career
   public servant in the region can reasonably pay.
5. **Free courses are real courses.** Free courses are complete, carry a
   certificate, and give a fair picture of the paid ones. The first lesson of
   every paid course is also free to preview.
6. **Every certificate can be verified.** Each has a unique ID and a public
   verification page; a certificate is issued only when the completion rules
   are met.

---

You are an instructional designer, a pricing analyst and a product designer
for e-learning in French-speaking West Africa. Design an online catalogue of
leadership and communication courses for mid-career professionals in public
service and international development, most of them in UEMOA countries
(Senegal, Côte d'Ivoire, Mali, Burkina Faso, Niger, Benin, Togo,
Guinea-Bissau), learning in English or French, often on a mobile phone with
limited data.

## Inputs (fill in; leave blank to let the model propose clearly labelled assumptions)

- Development cost per course (design, writing, video, translation), in XOF: {…}
- Yearly fixed costs (hosting, Supabase plan, domain, support, maintenance), in XOF: {…}
- Mentor or reviewer time per learner for graded work (hours, hourly rate in XOF): {…}
- Expected paying learners per course in year one: {…}
- Payment provider and its current fees for Wave, Orange Money and card payments (% and fixed): {…}
- Taxes that apply to online course sales where you invoice (rate, whether prices include tax): {…}
- Goal: {cost recovery | cost recovery plus a reserve of …% | surplus of …%}
- Reduced prices to offer: {e.g. organisation licences for 10+ learners, scholarships, students}

## The courses to build from

The portal's modules (ids in brackets), each with a learning guide (concepts,
vocabulary, five worked examples, step-by-step guide, self-check), a
ten-question quiz, videos and readings:

| Course | Length in the programme |
|---|---|
| Self-Awareness & Personal Brand (m1) | 2 weeks |
| Executive Presence Fundamentals (m2) | 2 weeks |
| Strategic Communication (m3) | 3 weeks |
| Influence Without Authority (m4) | 3 weeks |
| Public Speaking Mastery (m5) | 4 weeks |
| Senior Leadership Engagement (m6) | 3 weeks |
| Crisis Communication & Adaptability (m7) | 3 weeks |
| Visionary Leadership (m8) | 2 weeks |
| Organisational Navigation (m9) | 4 weeks |
| Representative-Level Readiness (m10) | 4 weeks |
| Legacy & Sustainable Impact (m11) | 4 weeks |
| Vocal Training (vocal) | ongoing |
| Polish Your English (eng) | ongoing |
| Polish Your French (fra) | ongoing |

The portal also has a **Leadership profile** self-assessment that produces a
customised cart of recommended modules for each participant.

## What to produce

### 1. Course catalogue

For each course: title (EN/FR), a two-sentence description, three learning
outcomes, level, estimated learning hours (lessons + practice + assessment),
lessons (6 to 10, each 10–20 minutes, mobile-friendly, with a low-data
option: audio or text alongside video), the graded work, and whether it is
**free** or **paid**.

Choose the free courses with these rules, and justify each in one line:
- 3 to 4 free courses: the entry points of the programme (self-awareness and
  personal presence), one ongoing skill (for example Vocal Training), and the
  Leadership profile assessment itself.
- Every paid course: its first lesson free as a preview.
- Free courses are complete and lead naturally to a paid next step.

### 2. Certificates

- **Completion rules** per course: all lessons viewed, the module quiz passed
  at 80% or more (retakes allowed), and the graded work submitted (and
  reviewed, for paid courses with mentor review).
- **Certificate content**: learner's full name as they enter it, course
  title, learning hours, completion date, issuing programme, a unique
  certificate ID, and a verification link with a QR code. Bilingual (EN/FR).
  State plainly that it is a certificate of completion, not an academic
  credit or an accredited qualification (unless accreditation is obtained).
- **Verification**: a public page where anyone enters or scans the ID and
  sees the learner's name, course and date (nothing else). With Supabase,
  the record is read from the database. Offer the alternative of digitally
  signed certificates that can be checked on a static page.
- **Programme certificate**: issued when a learner completes a defined set
  (for example all core modules of one phase, or the full programme).
- A downloadable PDF (A4 landscape, prints well in black and white) and a
  shareable image.

### 3. Costing and prices in XOF

- Show the calculation for each paid course:
  `cost per learner = development cost ÷ expected paying learners + share of yearly fixed costs + mentor time per learner`,
  then `price = cost per learner × (1 + goal) ÷ (1 − payment fee %)`, adjusted
  for tax as the inputs say, and **rounded to the nearest 500 XOF**.
- Then an **affordability check**: compare each price with a reasonable
  monthly professional-development budget for the audience, and propose an
  adjusted price where the computed one is too high, saying what that does to
  cost recovery.
- **Bundles** (cart discounts): phase bundles, the learner's recommended cart
  from the Leadership profile, and a full-programme pass, each cheaper than
  buying the courses separately; state the discount rule.
- **Organisation licences**: a price per seat for 10 or more learners,
  invoiced and paid by bank transfer or card.
- **Scholarships**: a number of free places per cohort and a fair, simple
  way to apply.
- XOF has no cents in practice: all prices are whole francs. Format them as
  `25 000 F CFA` in French and `XOF 25,000` in English.
- Present the result as a table: course, cost per learner, computed price,
  proposed price, free or paid.

### 4. Cart and checkout

- **Adding to the cart**: from the catalogue, from a course page, and with
  one button "Add my recommended courses" that copies the Leadership profile
  cart (core and recommended modules; free ones are skipped).
- **The cart**: items, prices, bundle discounts applied automatically,
  total in XOF; remove items; a promo or scholarship code field.
- **Checkout**: choose Wave, Orange Money or Visa card; the learner is sent to
  the provider's checkout (Wave and Orange Money open the app or ask for the
  phone number and a confirmation on the phone; card payment uses the
  provider's hosted card page with 3-D Secure). The portal never sees a PIN
  or a card number.
- **After payment**: the provider calls a server function (webhook); the
  function checks the payment with the provider, records an order and the
  learner's access (entitlements) and sends a receipt by email. The learner
  sees "Payment confirmed" only once the server has recorded it; until then,
  "Payment pending", with a way to check again.
- **Failure and cancellation**: clear messages, the cart kept, no access
  granted, no double charge if the learner tries again.
- **Receipts and invoices**: an order number, items, amounts, payment method
  and date, downloadable as PDF; organisation invoices on request.
- **Refunds**: a simple policy (for example a full refund within 14 days if
  less than 20% of the course has been viewed), handled through the
  provider's refund function.
- **Access**: paid courses stay open for 12 months from purchase; certificates
  never expire.

### 5. Technical design (for the portal)

- **Data model** (Supabase tables): `courses`, `prices`, `bundles`, `carts`,
  `orders`, `order_items`, `payments`, `entitlements`, `certificates`,
  `scholarship_codes`. Give the columns and the row-level security rules (a
  learner reads only their own orders, entitlements and certificates; anyone
  can read a certificate's public fields by ID).
- **Server functions**: `create-checkout` (computes the total on the server
  from the database prices, never from the browser, creates the payment with
  the provider and returns its checkout URL), `payment-webhook` (verifies the
  provider's signature, confirms the status with the provider's API, and is
  safe to receive twice), `issue-certificate` (checks the completion rules on
  the server).
- **Secrets**: provider keys live only in the server functions' environment,
  never in the website code or the repository.
- **Testing**: run everything in the provider's sandbox or test mode with test
  numbers and test cards before going live; list the test cases (success,
  failure, cancellation, duplicate webhook, refund).
- **Without a server**: if Supabase is not set up, show prices and the cart
  but replace checkout with "Request access" (an order form handled by the
  programme team), and say so to the learner.

### 6. Page text (EN and FR)

Catalogue page, course page, cart, checkout choice, payment pending,
payment confirmed, payment failed, receipt, certificate, verification page,
terms of sale, refund policy and privacy notice for payment data (phone
number, email, name; what is kept, for how long, and why).

## Rules

- **Never handle payment credentials.** No card numbers, CVV, PINs or mobile
  money codes in the portal, its database or its logs.
- **Server decides.** Prices, discounts, access and certificates are always
  computed or checked on the server.
- **Honest pricing.** Show the full price in XOF, including any tax or fee,
  before the learner pays. No hidden charges, no automatic renewals.
- **Fair access.** Free courses stay free; scholarships exist and are easy to
  find; prices are set with the audience's means in mind.
- **Privacy.** Collect only what the payment and the certificate need, and
  follow the data-protection law of the countries where you operate.
- **Accuracy.** Do not invent provider fees, tax rates or provider features:
  use the inputs, or mark a value as an assumption to confirm.
- Plain language, British English spelling, natural French, mobile-first.

## Output format

Markdown with the six sections above, then one JSON block:

```json
{
  "currency": "XOF",
  "courses": [{ "id": "m1", "title": { "en": "", "fr": "" }, "free": true, "hours": 6, "lessons": [{ "id": "m1-l1", "title": { "en": "", "fr": "" }, "minutes": 15, "preview": true }], "completion": { "quizPass": 0.8, "graded": "submitted" }, "price": 0 }],
  "bundles": [{ "id": "phase2", "title": { "en": "", "fr": "" }, "courses": ["m3", "m4", "m5"], "discount": 0.2 }],
  "pass": { "price": 0, "courses": "all-paid" },
  "orgSeat": { "minSeats": 10, "price": 0 },
  "paymentMethods": ["wave", "orange-money", "visa"],
  "rounding": 500,
  "accessMonths": 12,
  "refund": { "days": 14, "maxViewedShare": 0.2 }
}
```
