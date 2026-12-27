// Online course catalogue settings, from prompts/online-courses.md.
//
// EVERY NUMBER IN `ASSUMPTIONS` IS A PLACEHOLDER TO CONFIRM. The programme's
// real costs, provider fees and taxes were not available when the catalogue
// was built; replace them here and run `npm run price:courses` to recompute
// the prices and rewrite docs/course-pricing.md. Prices are indicative until
// then, and the catalogue says so.

import { BRAND } from "../brand.js";

export const ASSUMPTIONS = {
  devCostPerWeek: 500000,       // XOF to turn one week of module content into an online course (video, voice-over, review)
  yearlyFixedCosts: 2400000,    // XOF a year: hosting, database plan, domain, learner support, maintenance
  mentorHoursPerLearner: 1,     // hours of mentor review of graded work per paying learner
  mentorHourlyRate: 10000,      // XOF per hour of mentor review
  payingLearnersPerCourse: 60,  // expected paying learners per course in year one
  paymentFeeShare: 0.035,       // provider fee as a share of the price (to confirm with the provider)
  taxShare: 0.18,               // value added tax included in prices (to confirm where you invoice)
  reserveShare: 0.10,           // goal: cost recovery plus a 10% reserve
  affordabilityCap: 35000,      // XOF: highest price per course judged affordable out of pocket (to validate with participants)
  rounding: 500                 // prices rounded to the nearest 500 XOF
};

// Course length in weeks, used for development cost and learning hours.
// Ongoing tracks are costed as their equivalent volume of content.
export const WEEKS = { m1: 2, m2: 2, m3: 3, m4: 3, m5: 4, m6: 3, m7: 3, m8: 2, m9: 4, m10: 4, m11: 4, vocal: 4, eng: 6, fra: 6 };
export const HOURS_PER_WEEK = 2;

export const LEVEL = {
  m1: "foundation", m2: "foundation", m3: "intermediate", m4: "intermediate", m5: "intermediate",
  m6: "advanced", m7: "advanced", m8: "advanced", m9: "mastery", m10: "mastery", m11: "mastery",
  vocal: "all", eng: "all", fra: "all"
};

// Free courses: the entry points of the programme and one ongoing skill. The
// Leadership profile assessment is free too. Every paid course has a free
// first lesson.
export const FREE = ["m1", "m2", "vocal"];
export const COURSES = ["m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8", "m9", "m10", "m11", "vocal", "eng", "fra"];

// Bundles: cheaper than buying the courses one by one.
export const BUNDLES = [
  { id: "phase2", courses: ["m3", "m4", "m5"], discount: 0.2, t: ["Phase 2 – Skill building", "Phase 2 – Développement des compétences"] },
  { id: "phase3", courses: ["m6", "m7", "m8"], discount: 0.2, t: ["Phase 3 – Advanced application", "Phase 3 – Application avancée"] },
  { id: "phase4", courses: ["m9", "m10", "m11"], discount: 0.2, t: ["Phase 4 – Mastery", "Phase 4 – Maîtrise"] },
  { id: "languages", courses: ["eng", "fra"], discount: 0.15, t: ["Languages – English and French", "Langues – anglais et français"] }
];
export const PASS_DISCOUNT = 0.35;   // full programme pass: every paid course
export const ORG_SEAT = { minSeats: 10, discount: 0.25 };
export const SCHOLARSHIPS_PER_COHORT = 5;
export const ACCESS_MONTHS = 12;
export const QUIZ_PASS = 0.8;

// Where "Ask for access" sends learners: the general address in src/brand.js.
// Set it to "" to hide the button (the page then tells learners to contact
// their programme coordinator). The address is shown publicly on the site,
// so its mailbox must exist and be read.
export const CONTACT_EMAIL = BRAND.email;

// Certificate settings (prompts/certificate-design.md). An empty signatory
// name prints a placeholder; an empty signature prints a plain line. Use a
// logo or a scanned signature only if it is supplied and may be used.
export const CERT = {
  issuer: { en: "Kuma Institute", fr: "Kuma Institute" },
  signatories: [
    { name: "", role: { en: "Programme coordinator", fr: "Coordination du programme" }, signature: "" },
    { name: "", role: { en: "Mentor", fr: "Mentor" }, signature: "" }
  ],
  verifyBase: "https://mbagayoko1.github.io/leadership-portal/?verify=",
  logo: ""
};
// The programme certificate: issued when every one of these is complete.
export const PROGRAMME = ["m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8", "m9", "m10", "m11"];
