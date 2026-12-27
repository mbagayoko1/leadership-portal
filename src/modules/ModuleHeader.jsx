// The Study Guide header of a module (prompts/module-visual-design.md, 2.1):
// emblem in its phase colour, phase and weeks, title, one-line summary, the
// module at a glance and one progress bar built from the existing progress.
import { useState, useEffect } from "react";
import { BookOpen, Shapes, ListChecks, HelpCircle, PlayCircle, Clock, FileText, FolderOpen } from "lucide-react";
import { EmblemTile } from "./Emblem.jsx";
import { phaseOf, firstSentence } from "./look.js";
import { loadGuides, loadTutorials } from "../guideKit.jsx";
import { DIAGRAM_COUNTS } from "../diagrams/counts.js";
import { WEEKS, HOURS_PER_WEEK, QUIZ_PASS } from "../catalogue/config.js";
import { totalMinutes } from "../tutorialsLib.js";

const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => (k in o ? o[k] : "{" + k + "}"));

// Parts of a module that count towards its progress: steps, available videos, the quiz.
export function moduleProgress(id, g, vids, prog) {
  if (!g) return null;
  const steps = g.steps.length, stepsDone = g.steps.filter((_, i) => (prog.mg || {})[id + ":" + i]).length;
  const v = vids.length, vDone = vids.filter(x => (prog.vt || {})[id + ":" + x.lesson]).length;
  const best = (prog.mq || {})[id], quizDone = best && best.n && best.s / best.n >= QUIZ_PASS ? 1 : 0;
  return { done: stepsDone + vDone + quizDone, total: steps + v + 1 };
}

export default function ModuleHeader({ cur, t, lang, prog, locked, phaseLabel }) {
  const [guides, setGuides] = useState(null);
  const [tut, setTut] = useState({});
  useEffect(() => { let live = true; loadGuides(lang).then(g => live && setGuides(g)).catch(() => {}); return () => { live = false; }; }, [lang]);
  useEffect(() => { let live = true; loadTutorials().then(x => live && setTut(x)).catch(() => {}); return () => { live = false; }; }, []);
  const ph = phaseOf(cur.id);
  const g = guides && guides[cur.id];
  const vids = tut[cur.id] || [];
  const p = moduleProgress(cur.id, g, vids, prog);
  const vMin = totalMinutes(vids, lang);
  const facts = g ? [
    [BookOpen, fill(t.cat.lessons, { n: g.concepts.length + 3 })],
    DIAGRAM_COUNTS[cur.id] ? [Shapes, fill(t.dg.count, { n: DIAGRAM_COUNTS[cur.id] })] : null,
    [ListChecks, fill(t.ml.steps, { n: g.steps.length })],
    [HelpCircle, t.ml.quiz],
    vMin ? [PlayCircle, fill(t.vt.total, { n: vMin })] : null,
    WEEKS[cur.id] ? [Clock, fill(t.cat.hours, { n: WEEKS[cur.id] * HOURS_PER_WEEK })] : null,
  ].filter(Boolean) : [];
  const links = !locked && (cur.doc || cur.fld) && (
    <div className="flex flex-wrap gap-x-4 gap-y-1">
      {cur.doc && <a href={cur.doc} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline py-1"><FileText className="w-4 h-4" aria-hidden="true" />{t.openInDrive}</a>}
      {cur.fld && <a href={cur.fld} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline py-1"><FolderOpen className="w-4 h-4" aria-hidden="true" />{t.folderBtn}</a>}
    </div>
  );
  return (
    <header className="ldp-card overflow-hidden">
      <div className="h-1" style={{ background: ph.ink }} />
      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-3 sm:gap-4">
          <EmblemTile id={cur.id} size={52} draw />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold" style={{ color: ph.ink }}>{[phaseLabel, cur.wk].filter(Boolean).join(", ")}</p>
            <h3 className="text-2xl font-semibold font-serif text-gray-900 leading-snug">{cur.title}</h3>
            {g && <p className="text-sm text-gray-600 mt-1 line-clamp-2 sm:line-clamp-none">{firstSentence(g.def)}</p>}
          </div>
          <div className="hidden md:block shrink-0">{links}</div>
        </div>
        {facts.length > 0 && (
          <ul className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3 text-xs text-gray-600">
            {facts.map(([I, l]) => <li key={l} className="flex items-center gap-1.5"><I className="w-3.5 h-3.5 text-gray-400" aria-hidden="true" />{l}</li>)}
          </ul>
        )}
        {p && !locked && (
          <div className="mt-3">
            <div className="flex items-baseline justify-between gap-3 text-xs mb-1">
              <span className="font-semibold text-gray-700">{t.ml.progressLabel}</span>
              <span className="font-mono text-gray-600">{fill(t.ml.progress, { n: p.done, total: p.total })}</span>
            </div>
            <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden" role="progressbar" aria-label={t.ml.progressLabel} aria-valuemin={0} aria-valuemax={p.total} aria-valuenow={p.done} aria-valuetext={fill(t.ml.progress, { n: p.done, total: p.total })}>
              <div className="h-full rounded-full transition-[width] duration-500" style={{ width: (100 * p.done) / p.total + "%", background: ph.ink }} />
            </div>
          </div>
        )}
        {links && <div className="md:hidden mt-3">{links}</div>}
      </div>
    </header>
  );
}
