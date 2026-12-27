// The "Learn" view of a module in the Study Guide: definition and outcomes,
// key concepts, vocabulary, five worked examples, a step-by-step guide with a
// copyable template, and a self-check. Content lives in src/guides/{en,fr}.js and is
// loaded on first use, so it stays out of the main bundle. Steps ticked off
// are saved with the participant's progress (category "mg", key "m3:2");
// self-check notes are private to this browser (App.jsx, key "scnotes_<user>", note key "m3:0").
// Lesson videos (src/tutorials.js, TutorialVideo.jsx) sit in the section they
// teach; opened videos are saved in category "vt" (key "m3:c0").
// Each key concept has a diagram (src/diagrams/, prompts/module-diagrams.md),
// loaded lazily in its own chunk. Layout: prompts/module-visual-design.md —
// a learning path (understand, see it done, practise, check) in the module's
// phase colour (src/modules/look.js).
import { useState, useEffect, useRef, useMemo, lazy, Suspense } from "react";
import { CheckCircle2, Circle, Check, Flag, Lock, Search, User, MapPin } from "lucide-react";
import CopyBlock from "./CopyBlock.jsx";
import TutorialVideo from "./TutorialVideo.jsx";
import { lookOf, phaseOf, stepMinutes, fmtMinutes, sceneMeta, markChanges } from "./modules/look.js";
import { QUIZ_PASS } from "./catalogue/config.js";
const ConceptDiagram = lazy(() => import("./diagrams/ConceptDiagram.jsx"));

import { loadGuides, cachedGuides, loadTutorials, cachedTutorials, Bolded } from "./guideKit.jsx";

const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => (k in o ? o[k] : "{" + k + "}"));
const fold = s => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const STAGES = ["mg-s1", "mg-s2", "mg-s3", "mg-s4"];

function Section({ title, id, stage, ph, t, children }) {
  return (
    <section id={id} tabIndex={id ? -1 : undefined} aria-labelledby={id ? id + "-h" : undefined} className="ldp-card p-5 sm:p-6 scroll-mt-32 lg:scroll-mt-20 focus:outline-none">
      {stage && <p className="text-xs font-semibold mb-0.5" style={{ color: ph.ink }}><span className="font-mono mr-1">{stage}</span>{t.ml.stages[stage - 1]}</p>}
      <h4 id={id ? id + "-h" : undefined} className="font-serif text-lg font-semibold text-gray-900 mb-3">{title}</h4>
      {children}
    </section>
  );
}

// The four stages of the guide; follows the page as it scrolls.
function PathStrip({ t, ph, current, ticks = [], open = [true, true, true, true] }) {
  const go = i => { const el = document.getElementById(STAGES[i]); if (el) { el.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); el.focus({ preventScroll: true }); } };
  return (
    <nav aria-label={t.ml.path} className="sticky top-[46px] lg:top-2 z-10 -mx-1 px-1 py-1.5 bg-gray-50/95 backdrop-blur-sm">
      <ol className="flex gap-1 rounded-xl border border-gray-200 bg-white p-1">
        {t.ml.stages.map((name, i) => {
          const on = current === i;
          return (
            <li key={i} className={"min-w-0 sm:flex-[2_1_0%] " + (on ? "flex-[4_1_0%]" : "flex-1")}>
              <button onClick={() => open[i] && go(i)} disabled={!open[i]} aria-current={on ? "location" : undefined}
                className={"w-full flex items-center justify-center sm:justify-start gap-1.5 rounded-lg px-2 py-1.5 text-sm transition-colors disabled:cursor-not-allowed disabled:text-gray-400 " + (on ? "font-semibold text-gray-900" : "text-gray-600 hover:bg-gray-50")}
                style={on ? { background: ph.soft, boxShadow: "inset 0 -2px 0 " + ph.ink } : undefined}>
                <span aria-hidden="true" className="w-5 h-5 shrink-0 rounded-full text-[11px] font-bold flex items-center justify-center border"
                  style={ticks[i] ? { background: "#2F7A5C", borderColor: "#2F7A5C", color: "#fff" } : { borderColor: on ? ph.ink : "#C3C8D6", color: on ? ph.ink : "#646A80" }}>
                  {ticks[i] ? <Check className="w-3 h-3" /> : !open[i] ? <Lock className="w-3 h-3" /> : i + 1}
                </span>
                <span className={(on ? "" : "sr-only sm:not-sr-only ") + "truncate"}>{name}</span>
                {ticks[i] && <span className="sr-only">({t.ml.stageDone})</span>}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function Skeleton({ t }) {
  return (
    <div className="space-y-4 max-w-3xl" aria-busy="true">
      <p className="sr-only" role="status">{t.mg.loading}</p>
      <div className="h-11 rounded-xl bg-white border border-gray-200" />
      {[0, 1].map(i => (
        <div key={i} className="ldp-card p-5 sm:p-6 space-y-3 animate-pulse motion-reduce:animate-none">
          <div className="h-5 w-48 rounded bg-gray-100" />
          <div className="h-3.5 rounded bg-gray-100" /><div className="h-3.5 rounded bg-gray-100 w-11/12" /><div className="h-3.5 rounded bg-gray-100 w-4/5" />
          <div className="h-40 rounded-lg bg-gray-50 border border-gray-100" />
        </div>
      ))}
    </div>
  );
}

// A self-check note: kept locally while typing, saved after a pause or on leaving the field.
function Note({ label, placeholder, value, onSave }) {
  const [v, setV] = useState(value || "");
  const tm = useRef(null);
  useEffect(() => { setV(value || ""); }, [value]);
  useEffect(() => () => clearTimeout(tm.current), []);
  const change = x => { setV(x); clearTimeout(tm.current); tm.current = setTimeout(() => onSave(x), 800); };
  return (
    <textarea aria-label={label} value={v} rows={2} placeholder={placeholder} onChange={e => change(e.target.value)} onBlur={() => { clearTimeout(tm.current); if (v !== (value || "")) onSave(v); }}
      className="ldp-input mt-1.5 text-sm bg-white resize-y min-h-[2.75rem]" />
  );
}

export default function ModuleGuide({ id, t, lang, done = {}, onToggle, onQuiz, preview, watched = {}, onWatch, moduleTitle, notes = {}, onNote, quizBest }) {
  const k = t.mg, ph = phaseOf(id);
  const [tut, setTut] = useState(cachedTutorials());
  useEffect(() => { if (tut) return; let live = true; loadTutorials().then(x => { if (live) setTut(x); }).catch(() => {}); return () => { live = false; }; }, [tut]);
  const [data, setData] = useState(cachedGuides(lang));
  const [failed, setFailed] = useState(false);
  const [exIdx, setExIdx] = useState(0);
  const [q, setQ] = useState("");
  const [stage, setStage] = useState(0);
  useEffect(() => { setExIdx(0); setQ(""); setStage(0); }, [id]);
  useEffect(() => {
    if (cachedGuides(lang)) { setData(cachedGuides(lang)); return; }
    let live = true;
    setData(null); setFailed(false);
    loadGuides(lang).then(g => { if (live) setData(g); }).catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [lang]);
  // Current stage: the last stage whose section has reached the upper third of
  // the screen. Read from the sections' positions (one read per frame while
  // scrolling), so it stays right after any re-render.
  useEffect(() => {
    if (!data || !data[id]) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const line = window.innerHeight / 3;
      let cur = 0;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      STAGES.forEach((s, i) => { const el = document.getElementById(s); if (el && el.getBoundingClientRect().top <= (atEnd ? window.innerHeight * 0.8 : line)) cur = i; });
      setStage(cur);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, [data, id, preview, lang]);

  const g = data && data[id];
  const look = lookOf(id);
  const modelIdx = look.model ? Number(look.model.slice(1)) : -1;
  const vocabShown = useMemo(() => (g && g.vocab ? g.vocab.filter(v => !q.trim() || fold(v.w + " " + v.d).includes(fold(q.trim()))) : []), [g, q]);

  if (failed) return <p className="text-sm text-gray-600">{k.failed}</p>;
  if (!data) return <Skeleton t={t} />;
  if (!g) return null;
  const doneCount = g.steps.filter((_, i) => done[id + ":" + i]).length;
  const exI = exIdx < g.examples.length ? exIdx : 0;
  const ex = g.examples[exI];
  const lessonVids = (tut && tut[id]) || [];
  const vid = (lesson, title) => {
    const e = lessonVids.find(x => x.lesson === lesson);
    return e ? <TutorialVideo entry={e} lang={lang} t={t} title={title} watched={!!watched[id + ":" + lesson]} onWatch={onWatch ? () => onWatch(id + ":" + lesson) : null} /> : null;
  };
  const lockedVids = lessonVids.filter(x => x.lesson !== "what").length;
  const diagram = i => <Suspense fallback={null}><ConceptDiagram mod={id} index={i} lang={lang} t={t} src={g.concepts[i].src} /></Suspense>;
  const model = modelIdx >= 0 && g.concepts[modelIdx] && (
    <div className="mt-5">
      <p className="text-sm font-semibold text-gray-900">{t.ml.model}<span className="font-normal text-gray-600">{k.c}{g.concepts[modelIdx].n}</span></p>
      {diagram(modelIdx)}
    </div>
  );
  const about = (
    <Section title={k.what} id="mg-s1" stage={1} ph={ph} t={t}>
      {vid("what", moduleTitle || k.what)}
      <p className="text-[15px] leading-relaxed text-gray-800">{g.def}</p>
      {model}
      <p className="text-sm font-semibold text-gray-900 mt-4 mb-2">{k.outcomes}</p>
      <ul className="space-y-1.5">{g.outcomes.map((o, i) => <li key={i} className="flex gap-2 text-sm text-gray-700"><Check className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: ph.ink }} aria-hidden="true" />{o}</li>)}</ul>
    </Section>
  );

  // Paid course without access: the first lesson in full (with the module's
  // model), the key concepts as locked titles only (src/catalogue/access.js, CourseLock.jsx).
  if (preview) return (
    <div className="space-y-4 max-w-3xl">
      <PathStrip t={t} ph={ph} current={0} open={[true, false, false, false]} />
      {about}
      <Section title={k.concepts} ph={ph} t={t}>
        <ul className="space-y-1.5">{g.concepts.map((c, i) => <li key={i} className="flex gap-2 text-sm text-gray-500"><Lock className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />{c.n}</li>)}</ul>
        {lockedVids > 0 && <p className="text-xs text-gray-500 mt-3">{t.vt.locked(lockedVids)}</p>}
      </Section>
    </div>
  );

  const vidsIn = keys => { const l = lessonVids.filter(x => keys.includes(x.lesson)); return l.length > 0 && l.every(x => watched[id + ":" + x.lesson]); };
  const quizPassed = !!(quizBest && quizBest.n && quizBest.s / quizBest.n >= QUIZ_PASS);
  const ticks = [vidsIn(["what", ...g.concepts.map((_, i) => "c" + i)]), vidsIn(["examples"]), doneCount === g.steps.length, quizPassed];
  const time = stepMinutes(g.steps);
  const meta = sceneMeta(ex.scene);
  const marked = markChanges(ex.better, ex.changes);
  const letters = g.vocab && g.vocab.length > 12 ? [...new Set(g.vocab.map(v => fold(v.w)[0].toUpperCase()))].sort() : [];

  return (
    <div className="space-y-4 max-w-3xl">
      <PathStrip t={t} ph={ph} current={stage} ticks={ticks} />
      {about}

      <Section title={k.concepts} ph={ph} t={t}>
        <nav aria-label={t.ml.jump} className="-mx-1 mb-4 overflow-x-auto [scrollbar-width:none]">
          <ul className="flex sm:flex-wrap gap-1.5 px-1 pb-0.5">
            {g.concepts.map((c, i) => (
              <li key={i} className="shrink-0"><a href={"#mg-c" + i} className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-2.5 py-1 text-xs font-semibold text-gray-700 hover:border-gray-400 whitespace-nowrap">
                <span className="font-mono" style={{ color: ph.ink }}>{i + 1}</span>{c.n}
              </a></li>
            ))}
          </ul>
        </nav>
        <ol className="space-y-3">
          {g.concepts.map((c, i) => (
            <li key={i} id={"mg-c" + i} className="rounded-xl border border-gray-200 p-4 scroll-mt-32 lg:scroll-mt-20">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                <h5 className="flex items-baseline gap-2 font-semibold text-gray-900 flex-1 min-w-[12rem]">
                  <span aria-hidden="true" className="font-mono text-sm" style={{ color: ph.ink }}>{i + 1}</span>{c.n}
                </h5>
                {c.src && <p className="text-xs text-gray-500">{k.origin}{k.c}{c.src}</p>}
              </div>
              <div className="mt-1.5 space-y-2 text-sm leading-relaxed">
                {vid("c" + i, c.n)}
                <p className="text-gray-800">{c.d}</p>
                {i === modelIdx
                  ? <p><a href="#mg-s1" className="text-sm font-semibold text-blue-700 hover:underline">{t.ml.seeModel}</a></p>
                  : diagram(i)}
                <div className="grid sm:grid-cols-2 gap-2">
                  <div className="rounded-lg bg-gray-50 px-3 py-2.5"><p className="text-xs font-semibold text-gray-700 mb-0.5">{k.why}</p><p className="text-gray-700">{c.why}</p></div>
                  <div className="rounded-lg bg-orange-50 px-3 py-2.5"><p className="text-xs font-semibold text-orange-700 mb-0.5">{k.miss}</p><p className="text-gray-700">{c.miss}</p></div>
                </div>
                {c.pw && <p className="text-xs text-gray-600"><span className="font-semibold text-gray-700">{k.practise}{k.c}</span>{c.pw.map((x, j) => <span key={x.u}>{j ? ", " : ""}<a href={x.u} target="_blank" rel="noopener noreferrer" className="font-medium text-blue-700 hover:underline">{x.t}</a></span>)}</p>}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {g.vocab && (
        <Section title={k.vocab} id="mg-vocab" ph={ph} t={t}>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-3">
            <label className="relative flex-1">
              <span className="sr-only">{t.ml.search}</span>
              <Search className="w-4 h-4 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={t.ml.search} className="ldp-input py-1.5 pl-8 bg-white text-sm" />
            </label>
            {letters.length > 0 && !q && (
              <nav aria-label={t.ml.letters}><ul className="flex flex-wrap gap-0.5">{letters.map(L => (
                <li key={L}><button onClick={() => { const el = document.querySelector("[data-letter='" + L + "']"); if (el) el.scrollIntoView({ block: "center" }); }} className="w-7 h-7 rounded text-xs font-semibold text-gray-600 hover:bg-gray-100">{L}</button></li>
              ))}</ul></nav>
            )}
          </div>
          {vocabShown.length === 0 && <p className="text-sm text-gray-600" role="status">{t.ml.noMatch}</p>}
          <dl className="divide-y divide-gray-100">
            {vocabShown.map((v, i) => {
              const L = fold(v.w)[0].toUpperCase(), first = !vocabShown.slice(0, i).some(x => fold(x.w)[0].toUpperCase() === L);
              return (
                <div key={v.w} data-letter={first ? L : undefined} className="py-2.5 first:pt-0 grid sm:grid-cols-[minmax(8rem,13rem)_1fr] gap-x-4 gap-y-0.5">
                  <dt className="font-semibold text-gray-900 text-sm">{v.w}</dt>
                  <dd className="text-sm leading-relaxed space-y-1">
                    <p className="text-gray-800">{v.d}</p>
                    <details>
                      <summary className="cursor-pointer text-xs font-semibold text-blue-700 w-fit py-0.5">{t.ml.example}</summary>
                      <p className="text-gray-600 border-l-2 border-orange-200 pl-2.5 mt-1"><span className="sr-only">{k.vocabEx}{k.c}</span><Bolded text={v.ex} /></p>
                    </details>
                    {v.warn && <p className="text-xs text-gray-500"><span className="font-semibold">{k.warn}{k.c}</span>{v.warn}</p>}
                  </dd>
                </div>
              );
            })}
          </dl>
        </Section>
      )}

      <Section title={k.examples.replace("{n}", g.examples.length)} id="mg-s2" stage={2} ph={ph} t={t}>
        {vid("examples", t.cat.lessonExamples)}
        <div className="md:grid md:grid-cols-[13rem_minmax(0,1fr)] md:gap-5">
          <div className="md:hidden mb-3">
            <label htmlFor={"mg-ex-" + id} className="ldp-label">{t.ml.pick}</label>
            <select id={"mg-ex-" + id} value={exI} onChange={e => setExIdx(Number(e.target.value))} className="ldp-input py-2 bg-white text-sm">
              {g.examples.map((x, i) => <option key={i} value={i}>{i + 1}. {x.t}</option>)}
            </select>
          </div>
          <div role="group" aria-label={t.ml.pick} className="hidden md:flex flex-col gap-1 border-r border-gray-100 pr-3">
            {g.examples.map((x, i) => (
              <button key={i} onClick={() => setExIdx(i)} aria-pressed={i === exI}
                className={"text-left text-sm leading-snug px-2.5 py-2 rounded-lg transition-colors " + (i === exI ? "font-semibold text-gray-900" : "text-gray-600 hover:bg-gray-50")}
                style={i === exI ? { background: ph.soft, boxShadow: "inset 3px 0 0 " + ph.ink } : undefined}>
                {x.t}
              </button>
            ))}
          </div>
          <div className="min-w-0" aria-live="polite">
            <h5 className="font-semibold text-gray-900 mb-1 hidden md:block">{ex.t}</h5>
            {meta && (
              <p className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-600 mb-2">
                <span className="inline-flex items-center gap-1"><User className="w-3.5 h-3.5 text-gray-400" aria-hidden="true" /><span className="sr-only">{t.ml.who}{k.c}</span>{meta.who}</span>
                <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-gray-400" aria-hidden="true" /><span className="sr-only">{t.ml.where}{k.c}</span>{meta.where}</span>
              </p>
            )}
            <p className="text-sm leading-relaxed text-gray-800">{ex.scene}</p>
            <div className="grid gap-3 mt-4 [&>*]:min-w-0">
              <div className="rounded-lg bg-gray-50 border border-gray-200 p-4">
                <p className="text-xs font-semibold text-gray-500 mb-1.5">{k.first}</p>
                <p className="text-sm leading-relaxed text-gray-700 [overflow-wrap:anywhere]">{ex.first}</p>
              </div>
              <div className="rounded-lg bg-white border border-gray-200 border-l-4 border-l-orange-500 p-4">
                <p className="text-xs font-semibold text-orange-700 mb-1.5">{k.better}</p>
                <p className="text-sm leading-relaxed text-gray-800 [overflow-wrap:anywhere]">
                  {marked.parts.map((p, i) => typeof p === "string" ? p : (
                    <mark key={i} className="bg-yellow-100 text-gray-900 rounded px-0.5"><sup className="font-mono font-bold text-yellow-800 mr-0.5" aria-hidden="true">{p.n}</sup><span className="sr-only">({fill(t.ml.change, { n: p.n })}) </span>{p.text}</mark>
                  ))}
                </p>
              </div>
            </div>
            <p className="text-sm font-semibold text-gray-900 mt-4 mb-2">{k.changed}</p>
            <ol className="space-y-1.5 text-sm text-gray-700">
              {ex.changes.map((c, i) => (
                <li key={i} className="flex gap-2">
                  <span aria-hidden="true" className={"shrink-0 mt-0.5 w-5 h-5 rounded-full text-[11px] font-bold font-mono flex items-center justify-center " + (marked.marked.has(i) ? "bg-yellow-100 text-yellow-800" : "bg-gray-100 text-gray-500")}>{i + 1}</span>
                  <span>{c}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section title={k.steps} id="mg-s3" stage={3} ph={ph} t={t}>
        <div className="-mt-1 mb-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-xs text-gray-600 mb-1">
            <span aria-live="polite">{k.progress.replace("{n}", doneCount).replace("{total}", g.steps.length)}</span>
            {time.min > 0 && <span>{fill(t.ml.total, { time: fmtMinutes(time.min) })}{time.ongoing ? ", " + t.ml.ongoing(time.ongoing) : ""}</span>}
          </div>
          <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden" aria-hidden="true">
            <div className="h-full rounded-full bg-green-600 transition-[width] duration-500" style={{ width: (100 * doneCount) / g.steps.length + "%" }} />
          </div>
        </div>
        {vid("steps", t.cat.lessonSteps)}
        <ol>
          {g.steps.map((s, i) => {
            const key = id + ":" + i, on = !!done[key], last = i === g.steps.length - 1;
            return (
              <li key={i} className="relative flex gap-3 pb-4 last:pb-0">
                {!last && <span aria-hidden="true" className={"absolute left-[0.9rem] top-8 bottom-0 w-0.5 " + (on ? "bg-green-500" : "bg-gray-200")} />}
                <button onClick={() => onToggle(key)} aria-pressed={on} aria-label={(on ? k.undo : k.mark) + ": " + s.do} className="relative self-start p-0.5 flex-shrink-0 rounded-full bg-white">
                  {on ? <CheckCircle2 className="w-6 h-6 text-white fill-green-600" /> : <Circle className="w-6 h-6 text-gray-300 hover:text-gray-500" />}
                </button>
                <div className="min-w-0 pt-0.5">
                  <p className={"font-semibold " + (on ? "text-gray-500 line-through decoration-gray-300" : "text-gray-900")}><span className="font-mono text-gray-400 mr-1.5">{i + 1}.</span>{s.do}</p>
                  <p className="text-sm leading-relaxed text-gray-700 mt-0.5">{s.how}</p>
                  <p className="text-xs text-gray-500 mt-1"><span className="font-semibold">{k.time}{k.c}</span>{s.time}<span className="mx-2 text-gray-300" aria-hidden="true">|</span><span className="font-semibold">{k.done}{k.c}</span>{s.done}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="mt-5">
          <CopyBlock title={k.template} text={g.template} k={k} open />
        </div>
      </Section>

      <Section title={k.self} id="mg-s4" stage={4} ph={ph} t={t}>
        <ol className="space-y-4">
          {g.reflect.map((r, i) => (
            <li key={i} className="flex gap-3">
              <span aria-hidden="true" className="shrink-0 font-mono text-sm font-semibold mt-0.5" style={{ color: ph.ink }}>{i + 1}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-800">{r}</p>
                {onNote && <Note label={fill(t.ml.note, { n: i + 1 })} placeholder={t.ml.notePh} value={notes[id + ":" + i]} onSave={v => onNote(id + ":" + i, v)} />}
              </div>
            </li>
          ))}
        </ol>
        {(g.checkpoint || onQuiz) && (
          <div className="mt-5 rounded-xl border p-4" style={{ background: ph.soft, borderColor: ph.line }}>
            {g.checkpoint && <p className="flex gap-2 text-sm text-gray-800"><Flag className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: ph.ink }} aria-hidden="true" />{g.checkpoint}</p>}
            {onQuiz && (
              <div className="flex flex-wrap items-center gap-3 mt-3">
                <button onClick={onQuiz} className="ldp-btn">{t.quiz.takeQuiz}</button>
                {quizBest && quizBest.n > 0 && <p className="text-sm text-gray-700">{fill(t.ml.best, { s: quizBest.s, n: quizBest.n })}{quizPassed && <span className="ml-1.5 inline-flex items-center gap-1 font-semibold text-green-700"><CheckCircle2 className="w-4 h-4" aria-hidden="true" />{t.ml.passed}</span>}</p>}
              </div>
            )}
          </div>
        )}
      </Section>
    </div>
  );
}
