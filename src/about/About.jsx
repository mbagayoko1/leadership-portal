// "About Kuma Institute": vision, mission and values (src/about/text.js).
// Loaded on demand from the menu, so none of this weighs on the main bundle.
import KumaMark from "../KumaMark.jsx";
import { BRAND } from "../brand.js";
import { ABOUT_TEXT } from "./text.js";

// The two voice arcs of the mark, used alone as a motif (brand guide, section 5).
function VoiceArcs({ className }) {
  return (
    <svg viewBox="0 0 120 160" className={className} aria-hidden="true" fill="none" strokeLinecap="round">
      <path d="M20 30A62 62 0 0 1 20 130" stroke="#E58AA8" strokeWidth="9" />
      <path d="M52 6A92 92 0 0 1 52 154" stroke="#E3BF63" strokeWidth="9" />
    </svg>
  );
}

function Statement({ title, text, lang }) {
  return (
    <section className="ldp-card p-6 md:p-7 border-l-4 border-l-yellow-500 rounded-l-none">
      <h3 className="text-sm font-semibold text-yellow-700">{title}</h3>
      <p lang={lang} className="font-serif text-xl md:text-2xl leading-snug text-gray-900 mt-2">{text}</p>
    </section>
  );
}

export default function About({ lang, onCourses, onAssessment }) {
  const a = ABOUT_TEXT[lang] || ABOUT_TEXT.en;
  return (
    <div className="space-y-6 max-w-5xl">
      {/* Opening: the mark, the name and the motto (English, as in the logo) */}
      <header className="relative overflow-hidden rounded-2xl bg-purple-700 text-white p-6 md:p-10">
        <VoiceArcs className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 h-[120%] opacity-40" />
        <div className="relative flex items-center gap-4">
          <KumaMark size={56} tone="dark" />
          <div>
            <p className="font-serif text-2xl font-semibold leading-tight">{BRAND.name}</p>
            <p lang="en" className="font-serif text-yellow-300">{BRAND.motto}</p>
          </div>
        </div>
        <h2 className="relative font-serif text-3xl md:text-4xl font-semibold mt-8">{a.title}</h2>
        <p className="relative text-blue-100 text-base md:text-lg leading-relaxed mt-3 max-w-2xl">{a.lede}</p>
      </header>

      <div className="grid md:grid-cols-2 gap-6">
        <Statement title={a.visionTitle} text={a.vision} lang={lang} />
        <Statement title={a.missionTitle} text={a.mission} lang={lang} />
      </div>

      {/* The name */}
      <section className="ldp-card p-6 md:p-7 grid md:grid-cols-[auto_1fr] gap-6 items-center">
        <div className="text-center md:px-6">
          <p lang="bm" className="font-serif text-6xl font-semibold text-purple-700 leading-none">kuma</p>
          <p className="text-xs text-gray-500 mt-2">{a.say}</p>
        </div>
        <div>
          <h3 className="font-serif text-xl font-semibold text-gray-900">{a.nameTitle}</h3>
          <p className="text-gray-700 leading-relaxed mt-2">{a.name}</p>
        </div>
      </section>

      <section className="ldp-card p-6 md:p-7">
        <h3 className="font-serif text-xl font-semibold text-gray-900">{a.practiceTitle}</h3>
        <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-5 mt-4">
          {a.practice.map(([term, text]) => (
            <div key={term}>
              <dt className="font-semibold text-gray-900">{term}</dt>
              <dd className="text-sm text-gray-700 leading-relaxed mt-1">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="ldp-card p-6 md:p-7">
        <h3 className="font-serif text-xl font-semibold text-gray-900">{a.valuesTitle}</h3>
        <ul className="mt-2 divide-y divide-gray-100">
          {a.values.map(([v, text]) => (
            <li key={v} className="py-3 sm:grid sm:grid-cols-[16rem_1fr] sm:gap-6">
              <p className="font-serif text-lg font-semibold text-orange-600">{v}</p>
              <p className="text-sm text-gray-700 leading-relaxed sm:pt-1">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl bg-gray-50 border border-gray-200 p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-5">
        <p className="font-serif text-xl md:text-2xl text-gray-900 leading-snug flex-1">{a.promise}</p>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={onCourses} className="ldp-btn-accent">{a.cta}</button>
          <button type="button" onClick={onAssessment} className="ldp-btn-outline">{a.cta2}</button>
        </div>
      </section>

      <section className="ldp-card p-6 md:p-7" aria-labelledby="about-contact">
        <h3 id="about-contact" className="font-serif text-xl font-semibold text-gray-900">{a.contactTitle}</h3>
        <dl className="flex flex-wrap gap-x-12 gap-y-4 mt-4">
          <div>
            <dt className="text-sm text-gray-500">{a.contactWeb}</dt>
            <dd className="mt-1"><a href={BRAND.web} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 hover:underline">{BRAND.domain}</a></dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">{a.contactEmail}</dt>
            <dd className="mt-1"><a href={"mailto:" + BRAND.email} className="font-semibold text-blue-700 hover:underline">{BRAND.email}</a></dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">{a.contactSocial}</dt>
            <dd className="mt-1 font-semibold text-gray-900">{BRAND.handle}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
