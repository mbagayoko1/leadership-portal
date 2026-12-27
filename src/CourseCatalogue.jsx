// Online course catalogue (prompts/online-courses.md, "catalogue only" phase):
// every course with its level, length, lessons, certificate rule and price in
// XOF, which courses are free, bundles, the programme pass, organisation
// licences and scholarships. Course content comes from the module guides.
// Payment is not open yet; learners ask the programme team for access.
import { useState, useEffect, useMemo, lazy, Suspense } from "react";
import { Search, Lock, Check, Award, PlayCircle } from "lucide-react";
import { loadGuides, loadTutorials } from "./guideKit.jsx";
import { lessonKeys, totalMinutes } from "./tutorialsLib.js";
import { DIAGRAM_COUNTS } from "./diagrams/counts.js";
import { EmblemTile } from "./modules/Emblem.jsx";
import { phaseOf } from "./modules/look.js";
import { COURSES, FREE, WEEKS, HOURS_PER_WEEK, LEVEL, BUNDLES, ORG_SEAT, SCHOLARSHIPS_PER_COHORT, CONTACT_EMAIL } from "./catalogue/config.js";
import { PRICES, BUNDLE_PRICES, PASS, formatXOF } from "./catalogue/pricing.js";
import { canOpen } from "./catalogue/access.js";
import { accessMailto } from "./CourseLock.jsx";
// Loaded only when a sample is opened (QR encoder and drawings stay out of the main bundle).
const CertificateSample = lazy(() => import("./CertificateSample.jsx"));

const fold = s => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const fill = (s, o) => Object.entries(o).reduce((x, [k, v]) => x.replace("{" + k + "}", v), s);
const firstSentence = s => (s.match(/^.*?[.!?](\s|$)/) || [s])[0].trim();

export default function CourseCatalogue({ t, lang, user, modules, onOpenModule, onAssessment }) {
  const k = t.cat, li = lang === "fr" ? 1 : 0;
  const [guides, setGuides] = useState(null);
  const [show, setShow] = useState("all");
  const [q, setQ] = useState("");
  const [sample, setSample] = useState(null); // course id of the sample certificate shown
  useEffect(() => { let live = true; loadGuides(lang).then(g => { if (live) setGuides(g); }).catch(() => {}); return () => { live = false; }; }, [lang]);
  const [tut, setTut] = useState({});
  useEffect(() => { let live = true; loadTutorials().then(x => { if (live) setTut(x); }).catch(() => {}); return () => { live = false; }; }, []);
  const title = id => (modules.find(m => m.id === id) || {}).title || id;
  const xof = n => formatXOF(n, lang);

  const courses = useMemo(() => COURSES.map(id => {
    const g = guides && guides[id];
    const lessons = g ? [k.lessonWhat, ...g.concepts.map(c => c.n), k.lessonExamples, k.lessonSteps] : [];
    const vids = tut[id] || [];
    const hasVid = g ? lessonKeys(g).map(key => vids.some(v => v.lesson === key)) : [];
    return { id, g, lessons, hasVid, vidMin: totalMinutes(vids, lang), free: FREE.includes(id), open: canOpen(id, user) };
  }), [guides, user, k, tut, lang]);
  const f = fold(q.trim());
  const shown = courses.filter(c => (show === "all" || (show === "free") === c.free) && (!f || fold(title(c.id) + " " + (c.g ? c.g.def : "")).includes(f)));

  return (
    <div className="space-y-5">
      <div className="ldp-card p-5 sm:p-6">
        <h2 className="font-serif text-2xl font-semibold text-gray-900">{k.title}</h2>
        <p className="text-sm text-gray-600 mt-1 max-w-3xl">{k.sub}</p>
        <p className="text-xs text-gray-500 mt-2 max-w-3xl">{k.indicative} {k.soon}</p>
        <button onClick={() => setSample("m3")} className="mt-3 py-1 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline"><Award className="w-4 h-4 text-orange-600" aria-hidden="true" />{k.sample}</button>
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg bg-gray-50 p-3 text-sm">
          <span className="text-gray-700">{k.assessFree}</span>
          <button onClick={onAssessment} className="ldp-btn-outline">{k.assessBtn}</button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <label className="relative flex-1">
          <span className="sr-only">{k.search}</span>
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={k.search} className="ldp-input pl-9 py-2 w-full" />
        </label>
        <div role="group" aria-label={k.filter} className="flex gap-1">
          {[["all", k.filterAll], ["free", k.filterFree], ["paid", k.filterPaid]].map(([v, l]) => (
            <button key={v} onClick={() => setShow(v)} aria-pressed={show === v} className={"px-3 py-2 rounded-lg text-sm font-semibold border " + (show === v ? "bg-gray-900 text-white border-gray-900" : "bg-white text-gray-700 border-gray-200 hover:border-gray-400")}>{l}</button>
          ))}
        </div>
      </div>

      <ul className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {shown.map(c => (
          <li key={c.id} className="ldp-card p-4 flex flex-col" style={{ borderTop: "3px solid " + phaseOf(c.id).ink }}>
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs font-semibold text-gray-500">{k.levels[LEVEL[c.id]]}</span>
              <span className={"text-sm font-semibold whitespace-nowrap " + (c.free ? "text-green-700" : "text-gray-900")}>{c.free ? k.free : xof(PRICES[c.id])}</span>
            </div>
            <h3 className="font-semibold text-gray-900 mt-1.5 flex items-start gap-2.5"><EmblemTile id={c.id} size={32} /><span className="pt-1">{title(c.id)}</span></h3>
            {c.g && <p className="text-sm text-gray-600 mt-1">{firstSentence(c.g.def)}</p>}
            <p className="text-xs text-gray-500 mt-2">{fill(k.hours, { n: WEEKS[c.id] * HOURS_PER_WEEK })}, {fill(k.lessons, { n: c.lessons.length || "…" }).toLowerCase()}{DIAGRAM_COUNTS[c.id] ? ", " + fill(t.dg.count, { n: DIAGRAM_COUNTS[c.id] }) : ""}</p>
            {c.vidMin > 0 && <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1"><PlayCircle className="w-3.5 h-3.5 text-orange-600" aria-hidden="true" />{fill(t.vt.total, { n: c.vidMin })}</p>}
            <p className={"text-xs font-semibold mt-1 flex items-center gap-1 " + (c.open ? "text-green-700" : "text-orange-700")}>
              {c.open ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <Lock className="w-3.5 h-3.5" aria-hidden="true" />}
              {c.free ? k.free : c.open ? k.included : k.preview}
            </p>
            {c.g && (
              <details className="mt-3 text-sm">
                <summary className="cursor-pointer font-semibold text-blue-700">{k.details}</summary>
                <p className="font-semibold text-gray-900 mt-2">{k.outcomes}</p>
                <ul className="list-disc pl-5 text-gray-700 space-y-0.5">{c.g.outcomes.map((o, i) => <li key={i}>{o}</li>)}</ul>
                <p className="font-semibold text-gray-900 mt-2">{k.lessonsTitle}</p>
                <ol className="list-decimal pl-5 text-gray-700 space-y-0.5">
                  {c.lessons.map((l, i) => <li key={i}>{l}{c.hasVid[i] && <PlayCircle className="inline w-3.5 h-3.5 ml-1 -mt-0.5 text-orange-600" role="img" aria-label={t.vt.icon} />}{i === 0 && !c.free && <span className="ml-1.5 text-xs font-semibold text-green-700">({k.previewTag})</span>}</li>)}
                  <li>{k.lessonQuiz}</li>
                </ol>
                <p className="mt-2 text-gray-700 flex gap-1.5"><Award className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" aria-hidden="true" /><span><span className="font-semibold">{k.certificate}{t.mg.c}</span>{k.certificateRule} <button onClick={() => setSample(c.id)} className="font-semibold text-blue-700 hover:underline">{k.sample}</button></span></p>
              </details>
            )}
            <div className="mt-auto pt-3 flex flex-wrap gap-2">
              <button onClick={() => onOpenModule(c.id)} className={c.open ? "ldp-btn" : "ldp-btn-outline"}>{c.open ? k.open : k.openPreview}</button>
              {!c.open && CONTACT_EMAIL && <a href={accessMailto(t, lang, user, [c.id], title)} className="ldp-btn">{k.access}</a>}
            </div>
          </li>
        ))}
      </ul>

      <section className="ldp-card p-5" aria-labelledby="cat-bundles">
        <h3 id="cat-bundles" className="font-semibold text-gray-900 text-lg">{k.bundles}</h3>
        <ul className="grid md:grid-cols-2 gap-3 mt-3">
          {BUNDLES.map(b => (
            <li key={b.id} className="rounded-lg border border-gray-200 p-3">
              <p className="font-semibold text-gray-900">{b.t[li]}</p>
              <p className="text-sm text-gray-600">{b.courses.map(title).join(", ")}</p>
              <p className="text-sm mt-1"><span className="font-semibold text-gray-900">{xof(BUNDLE_PRICES[b.id].price)}</span> <span className="text-gray-500 line-through ml-1">{fill(k.separately, { x: xof(BUNDLE_PRICES[b.id].full) })}</span></p>
              <p className="text-xs font-semibold text-green-700">{fill(k.save, { x: xof(BUNDLE_PRICES[b.id].saving) })}</p>
            </li>
          ))}
        </ul>
        <div className="mt-3 rounded-lg bg-gray-50 p-3">
          <p className="font-semibold text-gray-900">{k.pass}</p>
          <p className="text-sm text-gray-700">{fill(k.passSub, { x: xof(PASS.price), y: xof(PASS.full) })}</p>
          <button onClick={() => setSample("programme")} className="mt-1 py-1 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline"><Award className="w-4 h-4 text-orange-600" aria-hidden="true" />{k.sampleProgramme}</button>
        </div>
        <dl className="grid md:grid-cols-3 gap-3 mt-4 text-sm">
          <div><dt className="font-semibold text-gray-900">{k.org}</dt><dd className="text-gray-700">{fill(k.orgText, { n: ORG_SEAT.minSeats, p: Math.round((1 - ORG_SEAT.discount) * 100) + (lang === "fr" ? " %" : "%") })}</dd></div>
          <div><dt className="font-semibold text-gray-900">{k.schol}</dt><dd className="text-gray-700">{fill(k.scholText, { n: SCHOLARSHIPS_PER_COHORT })}</dd></div>
          <div><dt className="font-semibold text-gray-900">{k.payMethods}</dt><dd className="text-gray-700">{lang === "fr" ? "Wave, Orange Money, carte Visa" : "Wave, Orange Money, Visa card"}</dd></div>
        </dl>
        {CONTACT_EMAIL ? <a href={accessMailto(t, lang, user, [], title)} className="ldp-btn mt-4 inline-flex">{k.access}</a> : <p className="text-sm font-semibold text-gray-800 mt-4">{k.accessNoEmail}</p>}
      </section>
      {sample && <Suspense fallback={null}><CertificateSample t={t} lang={lang} id={sample} onClose={() => setSample(null)} /></Suspense>}
    </div>
  );
}
