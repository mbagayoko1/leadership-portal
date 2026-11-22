// Leadership profile: the self-assessment (prompts/leadership-assessment.md),
// the entry form for an existing Leadership Circle Profile™ report, and the
// results with the participant's profile, customised module cart and 90-day
// plan. Saved per user under "assess_<username>"; results are recomputed from
// the saved answers by src/assessment/scoring.js.
import { useState, useEffect, useMemo } from "react";
import { ArrowLeft, ArrowRight, Plus, RotateCcw, Flag, CalendarCheck, X } from "lucide-react";
import { loadJSON, saveJSON } from "./storage.js";
import { SCALE, SUMMARIES, DIMS, ITEMS, SCENARIOS, OUTCOME, PROFILES, FIRST_ACTION } from "./assessment/data.js";
import { scoreAttempt, buildCart, buildPlan, isCreative } from "./assessment/scoring.js";

const fill = (s, o) => Object.entries(o).reduce((x, [k, v]) => x.replace("{" + k + "}", v), s);
const DIM = Object.fromEntries(DIMS.map(d => [d.k, d]));
const SUMM = Object.fromEntries(SUMMARIES.map(s => [s.k, s]));
const PROF = Object.fromEntries(PROFILES.map(p => [p.id, p]));
const CART_MODULES = Object.keys(FIRST_ACTION);

// Item order: dimensions interleaved (two Creative, one Reactive) so that no
// dimension's items sit together; second items in reverse order. Pages of 10.
const ORDER = (() => {
  const C = DIMS.filter(d => isCreative(d.k)).map(d => d.k), R = DIMS.filter(d => !isCreative(d.k)).map(d => d.k);
  const seq = []; let ci = 0, ri = 0;
  while (ci < C.length || ri < R.length) { if (ci < C.length) seq.push(C[ci++]); if (ci < C.length) seq.push(C[ci++]); if (ri < R.length) seq.push(R[ri++]); }
  const byDim = k => ITEMS.filter(i => i.dim === k);
  return [...seq.map(k => byDim(k)[0]), ...[...seq].reverse().map(k => byDim(k)[1])];
})();
const PAGES = Array.from({ length: Math.ceil(ORDER.length / 10) }, (_, i) => ORDER.slice(i * 10, i * 10 + 10));
const STEPS = PAGES.length + 2; // intake, item pages, scenarios + outcome

function Scale({ name, value, onChange, labels, legend, lang }) {
  return (
    <fieldset className="py-3 border-b border-gray-100 last:border-0">
      <legend className="text-sm font-medium text-gray-900 mb-2" lang={lang}>{legend}</legend>
      <div className="grid grid-cols-5 gap-1.5">
        {labels.map((l, i) => (
          <label key={i} className="cursor-pointer">
            <input type="radio" name={name} value={i + 1} checked={value === i + 1} onChange={() => onChange(i + 1)} className="peer sr-only" />
            <span className="block text-center text-xs rounded-md border-2 px-1 py-2 border-gray-200 peer-checked:border-orange-600 peer-checked:bg-orange-50 peer-checked:text-orange-900 peer-checked:font-semibold peer-focus-visible:ring-2 peer-focus-visible:ring-orange-400 hover:border-orange-300">
              <span className="block font-semibold">{i + 1}</span><span className="sr-only sm:not-sr-only sm:block">{l}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Take({ k, lang, li, draft, onChange, onFinish, onCancel }) {
  const [err, setErr] = useState(false);
  const { step, intake, answers, scen, outcome } = draft;
  const set = patch => { setErr(false); onChange({ ...draft, ...patch }); };
  const go = n => { window.scrollTo({ top: 0, behavior: "smooth" }); set({ step: n }); };
  const pageDone = step === 0 ? !!intake.role
    : step <= PAGES.length ? PAGES[step - 1].every(i => answers[i.id])
    : SCENARIOS.every(s => scen[s.id] != null) && OUTCOME.every(o => outcome[o.id]);
  const next = () => { if (!pageDone) { setErr(true); return; } if (step === STEPS - 1) onFinish(); else go(step + 1); };
  const answered = Object.keys(answers).length + Object.keys(scen).length + Object.keys(outcome).length;
  const total = ITEMS.length + SCENARIOS.length + OUTCOME.length;
  return (
    <div className="space-y-4 max-w-3xl">
      <div className="flex items-center justify-between text-sm">
        <button onClick={onCancel} className="inline-flex items-center gap-1 text-blue-700 font-semibold hover:underline"><X className="w-4 h-4" aria-hidden="true" />{k.cancel}</button>
        <span className="text-gray-600">{fill(k.partOf, { n: step + 1, m: STEPS })}<span className="text-gray-300 mx-2" aria-hidden="true">|</span>{fill(k.answered, { n: answered, m: total })}</span>
      </div>
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden" aria-hidden="true"><div className="h-full bg-orange-600 transition-all" style={{ width: (answered / total * 100) + "%" }} /></div>

      {step === 0 && (
        <section className="space-y-4">
          <h3 className="font-semibold text-gray-900 text-lg">{k.intakeTitle}</h3>
          <fieldset>
            <legend className="text-sm font-semibold text-gray-700 mb-2">{k.role}</legend>
            <div className="grid sm:grid-cols-2 gap-2">
              {k.roleOpts.map((o, i) => (
                <label key={i} className="flex items-center gap-2 rounded-lg border-2 border-gray-200 px-3 py-2 text-sm cursor-pointer has-[:checked]:border-orange-600 has-[:checked]:bg-orange-50">
                  <input type="radio" name="role" checked={intake.role === i + 1} onChange={() => set({ intake: { ...intake, role: i + 1 } })} />{o}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="block">
            <span className="text-sm font-semibold text-gray-700">{k.challenge}</span>
            <textarea value={intake.challenge || ""} onChange={e => set({ intake: { ...intake, challenge: e.target.value } })} rows={2} className="ldp-input w-full mt-1" />
          </label>
          <fieldset>
            <legend className="text-sm font-semibold text-gray-700 mb-2">{k.langs}</legend>
            <div className="flex gap-4">
              {[["en", k.langEn], ["fr", k.langFr]].map(([v, l]) => (
                <label key={v} className="inline-flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={(intake.langs || []).includes(v)} onChange={e => set({ intake: { ...intake, langs: e.target.checked ? [...(intake.langs || []), v] : (intake.langs || []).filter(x => x !== v) } })} />{l}
                </label>
              ))}
            </div>
          </fieldset>
        </section>
      )}

      {step >= 1 && step <= PAGES.length && (
        <section>
          <p className="text-sm text-gray-600 mb-2">{k.qHelp}</p>
          <p className="sm:hidden text-xs text-gray-500 mb-1" aria-hidden="true">1 = {SCALE.labels[li][0]}, 5 = {SCALE.labels[li][4]}</p>
          {PAGES[step - 1].map(i => <Scale key={i.id} name={i.id} legend={i[lang]} lang={lang} value={answers[i.id]} labels={SCALE.labels[li]} onChange={v => set({ answers: { ...answers, [i.id]: v } })} />)}
        </section>
      )}

      {step === STEPS - 1 && (
        <section className="space-y-5">
          <div>
            <h3 className="font-semibold text-gray-900 text-lg">{k.scenTitle}</h3>
            <p className="text-sm text-gray-600 mt-1">{k.scenHelp}</p>
          </div>
          {SCENARIOS.map((s, n) => (
            <fieldset key={s.id}>
              <legend className="text-sm font-semibold text-gray-900 mb-2">{n + 1}. {s.t[li]}</legend>
              <div className="space-y-1.5">
                {s.o.map((o, j) => (
                  <label key={j} className="flex items-start gap-2 rounded-lg border-2 border-gray-200 px-3 py-2 text-sm cursor-pointer has-[:checked]:border-orange-600 has-[:checked]:bg-orange-50">
                    <input type="radio" name={s.id} className="mt-0.5" checked={scen[s.id] === j} onChange={() => set({ scen: { ...scen, [s.id]: j } })} />{o.t[li]}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <div>
            <h3 className="font-semibold text-gray-900">{k.outTitle}</h3>
            {OUTCOME.map(o => <Scale key={o.id} name={o.id} legend={o[lang]} lang={lang} value={outcome[o.id]} labels={SCALE.labels[li]} onChange={v => set({ outcome: { ...outcome, [o.id]: v } })} />)}
          </div>
        </section>
      )}

      {err && <p className="text-sm text-red-700" role="alert">{k.required}</p>}
      <div className="flex justify-between gap-2 pt-2">
        {step > 0 ? <button onClick={() => go(step - 1)} className="ldp-btn-outline"><ArrowLeft className="w-4 h-4" aria-hidden="true" />{k.back}</button> : <span />}
        <button onClick={next} className="ldp-btn">{step === STEPS - 1 ? k.finish : k.next}{step < STEPS - 1 && <ArrowRight className="w-4 h-4" aria-hidden="true" />}</button>
      </div>
    </div>
  );
}

function Licensed({ k, li, onSave, onCancel }) {
  const [v, setV] = useState(() => Object.fromEntries(DIMS.map(d => [d.k, { self: "", eval: "" }])));
  const [err, setErr] = useState(false);
  const num = x => x !== "" && !isNaN(x) && Number(x) >= 0 && Number(x) <= 100;
  const save = () => {
    const evals = DIMS.filter(d => v[d.k].eval !== "").length;
    if (!DIMS.every(d => num(v[d.k].self)) || (evals && evals !== DIMS.length) || (evals && !DIMS.every(d => num(v[d.k].eval)))) { setErr(true); return; }
    onSave(Object.fromEntries(DIMS.map(d => [d.k, { self: Number(v[d.k].self), ...(evals ? { eval: Number(v[d.k].eval) } : {}) }])));
  };
  const input = (d, f) => <input type="number" min="0" max="100" inputMode="numeric" aria-label={d.n[li] + " – " + (f === "self" ? k.self : k.evaluators)} value={v[d.k][f]} onChange={e => { setErr(false); setV({ ...v, [d.k]: { ...v[d.k], [f]: e.target.value } }); }} className="ldp-input w-20 py-1 text-right" />;
  return (
    <div className="space-y-4 max-w-3xl">
      <button onClick={onCancel} className="inline-flex items-center gap-1 text-sm text-blue-700 font-semibold hover:underline"><X className="w-4 h-4" aria-hidden="true" />{k.cancel}</button>
      <div>
        <h3 className="font-semibold text-gray-900 text-lg">{k.licTitle}</h3>
        <p className="text-sm text-gray-600 mt-1">{k.licSub}</p>
      </div>
      {SUMMARIES.map(s => (
        <table key={s.k} className="w-full text-sm">
          <caption className="text-left font-semibold text-gray-900 py-2">{s.n[li]}</caption>
          <thead><tr className="text-xs text-gray-500"><th className="text-left font-normal" scope="col"><span className="sr-only">{s.n[li]}</span></th><th className="font-normal w-24" scope="col">{k.self}</th><th className="font-normal w-24" scope="col">{k.evaluators}</th></tr></thead>
          <tbody>{DIMS.filter(d => d.sum === s.k).map(d => <tr key={d.k} className="border-t border-gray-100"><th scope="row" className="text-left font-normal py-1.5 text-gray-800">{d.n[li]}</th><td className="text-center">{input(d, "self")}</td><td className="text-center">{input(d, "eval")}</td></tr>)}</tbody>
        </table>
      ))}
      {err && <p className="text-sm text-red-700" role="alert">{k.licInvalid}</p>}
      <button onClick={save} className="ldp-btn">{k.licSave}</button>
    </div>
  );
}

function Bar({ label, value, tone, num }) {
  return (
    <div className="grid grid-cols-[minmax(0,10rem)_1fr_2.5rem] items-center gap-2 text-sm">
      <span className="text-gray-700 truncate">{label}</span>
      <span className="h-2.5 bg-gray-100 rounded-full overflow-hidden"><span className={"block h-full rounded-full " + tone} style={{ width: Math.max(0, (value - 1) / 4 * 100) + "%" }} /></span>
      <span className="text-right font-semibold text-gray-800 tabular-nums">{num(value)}</span>
    </div>
  );
}

export default function Assessment({ t, lang, username, modules, onOpenModule }) {
  const k = t.assess, li = lang === "fr" ? 1 : 0;
  const key = "assess_" + username;
  const [st, setSt] = useState(null);
  const [mode, setMode] = useState("home");
  const [adding, setAdding] = useState("");
  useEffect(() => {
    let live = true;
    loadJSON(key, null).then(v => { if (!live) return; const s = v || { draft: null, attempts: [], carts: {} }; setSt(s); setMode(s.attempts.length ? "results" : "home"); });
    return () => { live = false; };
  }, [key]);
  const save = next => { setSt(next); saveJSON(key, next); };

  const latest = st && st.attempts[st.attempts.length - 1];
  const result = useMemo(() => latest ? scoreAttempt(latest) : null, [latest]);
  const title = id => (modules.find(m => m.id === id) || {}).title || id;
  const num = (n, sign) => (sign && n >= 0 ? "+" : "") + n.toLocaleString(lang === "fr" ? "fr-FR" : "en-GB", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const date = iso => new Date(iso).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric" });

  if (!st) return <div className="ldp-card p-6 text-sm text-gray-500" role="status">{t.mg.loading}</div>;

  const startDraft = () => {
    const intake = latest ? latest.intake || {} : {};
    save({ ...st, draft: st.draft || { step: 0, intake, answers: {}, scen: {}, outcome: {} } }); setMode("take");
  };
  const finish = () => {
    const d = st.draft;
    save({ ...st, draft: null, attempts: [...st.attempts, { date: new Date().toISOString(), source: "self", intake: d.intake, answers: d.answers, scen: d.scen, outcome: d.outcome }] });
    setMode("results"); window.scrollTo({ top: 0 });
  };
  const saveLicensed = pcts => {
    save({ ...st, attempts: [...st.attempts, { date: new Date().toISOString(), source: "licensed", pcts, intake: latest ? latest.intake || {} : {} }] });
    setMode("results"); window.scrollTo({ top: 0 });
  };

  const header = (
    <div className="mb-5">
      <h2 className="font-serif text-2xl font-semibold text-gray-900">{k.title}</h2>
      <p className="text-sm text-gray-600 mt-1 max-w-3xl">{k.sub}</p>
    </div>
  );

  if (mode === "take" && st.draft) return <div className="ldp-card p-5 sm:p-6">{header}<Take k={k} lang={lang} li={li} draft={st.draft} onChange={d => save({ ...st, draft: d })} onFinish={finish} onCancel={() => setMode(st.attempts.length ? "results" : "home")} /></div>;
  if (mode === "licensed") return <div className="ldp-card p-5 sm:p-6">{header}<Licensed k={k} li={li} onSave={saveLicensed} onCancel={() => setMode(st.attempts.length ? "results" : "home")} /></div>;

  const actions = (
    <div className="flex flex-wrap gap-2">
      <button onClick={startDraft} className="ldp-btn">{st.draft ? k.resume : latest ? k.retake : k.start}</button>
      <button onClick={() => setMode("licensed")} className="ldp-btn-outline">{k.licensed}</button>
    </div>
  );
  const notes = (
    <ul className="text-xs text-gray-500 space-y-1 list-disc pl-4 max-w-3xl">
      <li>{k.model}</li>{k.notes.map((n, i) => <li key={i}>{n}</li>)}
    </ul>
  );

  if (!result) return <div className="ldp-card p-5 sm:p-6 space-y-5">{header}{notes}{actions}</div>;

  // ---------- Results
  const prof = PROF[result.primary], sec = result.secondary && PROF[result.secondary];
  const auto = buildCart(result, latest.intake || {});
  const edited = !!st.carts[latest.date];
  const cart = st.carts[latest.date] || auto;
  const setCart = items => save({ ...st, carts: { ...st.carts, [latest.date]: items } });
  const plan = buildPlan(cart, result, latest.date);
  const reason = w => {
    const d = DIM[w.key];
    if (w.type === "blind") return d.g ? fill(k.why.blind, { g: d.g[li] }) : fill(k.why.blindUnder, { r: d.r[li] });
    if (w.type === "pattern") return fill(k.why.pattern, { h: SUMM[w.key].habit[li] });
    if (w.type === "growth") return fill(k.why.growth, { g: d.g[li] });
    if (w.type === "strength") return fill(k.why.strength, { g: d.g[li] });
    if (w.type === "language") return fill(k.why.language, { l: w.key === "en" ? k.langEn : k.langFr });
    return k.why.added;
  };
  const prev = st.attempts.length > 1 ? scoreAttempt(st.attempts[st.attempts.length - 2]) : null;
  const dimList = (keys, phrase) => (
    <ul className="space-y-1.5">{keys.map(x => <li key={x} className="text-sm"><span className="font-semibold text-gray-900">{DIM[x].n[li]}</span><span className="text-gray-600"> – {phrase(DIM[x])}</span></li>)}</ul>
  );

  return (
    <div className="space-y-5">
      <div className="ldp-card p-5 sm:p-6">
        {header}
        <p className="text-xs text-gray-500">{fill(k.takenOn, { source: latest.source === "licensed" ? k.sourceLic : k.sourceSelf, date: date(latest.date) })}</p>
        <div className="mt-3 rounded-lg border border-orange-200 bg-orange-50/40 p-4">
          <p className="text-xs font-semibold text-orange-700">{k.resultsTitle}</p>
          <h3 className="font-serif text-2xl font-semibold text-gray-900 mt-1">{prof.name[li]}</h3>
          {sec && <p className="text-sm text-gray-600 mt-0.5">{k.secondary}{t.mg.c}{sec.name[li]}</p>}
          <p className="text-sm text-gray-800 mt-3 leading-relaxed max-w-3xl">{prof.d[li]}</p>
          <dl className="grid sm:grid-cols-3 gap-3 mt-4 text-sm">
            <div><dt className="font-semibold text-gray-900">{k.strengths}</dt><dd className="text-gray-700">{prof.s[li].join(", ")}</dd></div>
            <div><dt className="font-semibold text-gray-900">{k.risk}</dt><dd className="text-gray-700">{prof.risk[li]}</dd></div>
            <div><dt className="font-semibold text-gray-900">{k.direction}</dt><dd className="text-gray-700">{prof.dir[li]}</dd></div>
          </dl>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <section className="ldp-card p-5" aria-labelledby="as-scores">
          <h3 id="as-scores" className="font-semibold text-gray-900">{k.summaries}</h3>
          <p className="text-xs text-gray-500 mb-3">{result.source === "licensed" ? k.scaleNoteLic : k.scaleNote}</p>
          <p className="text-xs font-semibold text-green-700 mb-1.5">{k.creative}</p>
          <div className="space-y-1.5 mb-3">{SUMMARIES.filter(s => s.domain === "creative").map(s => <Bar key={s.k} label={s.n[li]} value={result.sums[s.k]} tone="bg-green-600" num={num} />)}</div>
          <p className="text-xs font-semibold text-orange-700 mb-1.5">{k.reactive}</p>
          <div className="space-y-1.5">{SUMMARIES.filter(s => s.domain === "reactive").map(s => <Bar key={s.k} label={s.n[li]} value={result.sums[s.k]} tone="bg-orange-600" num={num} />)}</div>
          <dl className="grid grid-cols-3 gap-2 mt-4 text-center">
            <div className="rounded-lg bg-gray-50 p-2"><dt className="text-[11px] text-gray-500">{k.balance}</dt><dd className="font-semibold text-gray-900 text-sm">{k.bands[result.band]}</dd><dd className="text-xs text-gray-500 tabular-nums">{num(result.balance, true)}</dd></div>
            <div className="rounded-lg bg-gray-50 p-2"><dt className="text-[11px] text-gray-500">{k.rtBalance}</dt><dd className="font-semibold text-gray-900 text-sm">{k.rtBands[result.rtBand]}</dd></div>
            <div className="rounded-lg bg-gray-50 p-2"><dt className="text-[11px] text-gray-500">{k.effectiveness}</dt><dd className="font-semibold text-gray-900 text-sm tabular-nums">{result.effectiveness != null ? num(result.effectiveness) + " / 5" : "–"}</dd></div>
          </dl>
        </section>
        <section className="ldp-card p-5 space-y-4" aria-labelledby="as-pattern">
          <h3 id="as-pattern" className="sr-only">{k.yourStrengths}</h3>
          <div><h4 className="font-semibold text-gray-900 mb-1.5">{k.yourStrengths}</h4>{dimList(result.strengths, d => d.g[li])}</div>
          <div><h4 className="font-semibold text-gray-900 mb-1.5">{k.yourGrowth}</h4>{dimList(result.growth, d => d.g[li])}</div>
          <div><h4 className="font-semibold text-gray-900 mb-1.5">{k.yourHabits}</h4>{dimList(result.habits, d => d.r[li])}</div>
          <p className="text-xs text-gray-500">{k.relNote}</p>
          {result.blindSpots.length > 0 && (
            <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-3">
              <h4 className="font-semibold text-gray-900 mb-1.5">{k.blindSpots}</h4>
              <ul className="space-y-1 text-sm">{result.blindSpots.map(b => <li key={b.dim}><span className="font-semibold">{DIM[b.dim].n[li]}</span> – {fill(b.kind === "over" ? k.blindOver : k.blindUnder, { gap: b.gap })}</li>)}</ul>
            </div>
          )}
        </section>
      </div>

      <section className="ldp-card p-5" aria-labelledby="as-cart">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 id="as-cart" className="font-semibold text-gray-900 text-lg">{k.cartTitle}</h3>
            <p className="text-sm text-gray-600">{k.cartSub}</p>
          </div>
          {edited && <button onClick={() => { const c = { ...st.carts }; delete c[latest.date]; save({ ...st, carts: c }); }} className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:underline"><RotateCcw className="w-4 h-4" aria-hidden="true" />{k.reset}</button>}
        </div>
        {["core", "recommended", "ongoing"].map(p => {
          const list = cart.filter(c => c.prio === p);
          if (!list.length) return null;
          return (
            <div key={p} className="mt-4">
              <h4 className={"text-xs font-semibold mb-2 " + (p === "core" ? "text-orange-700" : p === "recommended" ? "text-green-700" : "text-gray-600")}>{k.prio[p]}</h4>
              <ol className="grid md:grid-cols-2 xl:grid-cols-3 gap-3">
                {list.map(c => (
                  <li key={c.id} className="rounded-lg border border-gray-200 p-3 flex flex-col">
                    <p className="font-semibold text-gray-900">{title(c.id)}</p>
                    <p className="text-sm text-gray-700 mt-1">{reason(c.why)}</p>
                    <p className="text-xs text-gray-600 mt-2"><span className="font-semibold">{k.firstAction}{t.mg.c}</span>{FIRST_ACTION[c.id][li]}</p>
                    <div className="flex gap-3 mt-auto pt-3">
                      <button onClick={() => onOpenModule(c.id)} className="text-sm font-semibold text-blue-700 hover:underline">{k.open}</button>
                      <button onClick={() => setCart(cart.filter(x => x.id !== c.id))} className="text-sm text-gray-500 hover:text-red-700" aria-label={k.remove + ": " + title(c.id)}>{k.remove}</button>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          );
        })}
        <div className="flex flex-col sm:flex-row gap-2 mt-4 max-w-xl">
          <label className="flex-1"><span className="sr-only">{k.add}</span>
            <select value={adding} onChange={e => setAdding(e.target.value)} className="ldp-input py-2 w-full bg-white">
              <option value="">{k.addPh}</option>
              {CART_MODULES.filter(id => !cart.some(c => c.id === id)).map(id => <option key={id} value={id}>{title(id)}</option>)}
            </select>
          </label>
          <button disabled={!adding} onClick={() => { setCart([...cart, { id: adding, prio: ["vocal", "eng", "fra"].includes(adding) ? "ongoing" : "recommended", why: { type: "added", key: adding } }]); setAdding(""); }} className="ldp-btn-outline"><Plus className="w-4 h-4" aria-hidden="true" />{k.add}</button>
        </div>
      </section>

      <section className="ldp-card p-5" aria-labelledby="as-plan">
        <h3 id="as-plan" className="font-semibold text-gray-900 text-lg mb-3">{k.planTitle}</h3>
        <ol className="grid md:grid-cols-3 gap-3">
          {plan.months.map((m, i) => (
            <li key={i} className="rounded-lg bg-gray-50 p-3">
              <p className="text-xs font-semibold text-orange-700">{fill(k.month, { n: i + 1 })}</p>
              <p className="font-semibold text-gray-900 mt-0.5">{m.module ? title(m.module) : "–"}</p>
            </li>
          ))}
        </ol>
        {(() => { const along = cart.filter(c => !plan.months.some(m => m.module === c.id)); return along.length > 0 && <p className="text-sm text-gray-700 mt-3"><span className="font-semibold">{k.alongside}{t.mg.c}</span>{along.map(c => title(c.id)).join(", ")}</p>; })()}
        <h4 className="font-semibold text-gray-900 mt-4 mb-2">{k.practiceTitle}</h4>
        <ul className="space-y-2">
          {plan.practices.map(p => <li key={p.dim} className="text-sm flex gap-3"><span className="text-xs font-semibold text-gray-500 w-24 flex-shrink-0 pt-0.5">{fill(k.practice, { a: p.weeks[0], b: p.weeks[1] })}</span><span><span className="font-semibold text-gray-900">{DIM[p.dim].n[li]}</span><span className="text-gray-700"> – {DIM[p.dim].p[li]}</span></span></li>)}
        </ul>
        <ul className="mt-4 space-y-1.5 text-sm">
          <li className="flex items-center gap-2"><Flag className="w-4 h-4 text-orange-600" aria-hidden="true" />{k.checkIn} {fill(k.dueOn, { d: date(plan.checkIn) })}</li>
          <li className="flex items-center gap-2"><CalendarCheck className="w-4 h-4 text-green-700" aria-hidden="true" />{k.reassess} {fill(k.dueOn, { d: date(plan.reassess) })}</li>
        </ul>
      </section>

      {prev && (
        <section className="ldp-card p-5" aria-labelledby="as-history">
          <h3 id="as-history" className="font-semibold text-gray-900 text-lg">{k.history}</h3>
          <ul className="text-sm text-gray-700 mt-2 space-y-0.5">
            {st.attempts.slice(0, -1).reverse().map(a => <li key={a.date}>{date(a.date)} – {PROF[scoreAttempt(a).primary].name[li]} ({a.source === "licensed" ? k.sourceLic : k.sourceSelf})</li>)}
          </ul>
          <h4 className="font-semibold text-gray-900 mt-3 mb-1.5">{k.change}</h4>
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">
            {SUMMARIES.map(s => { const dlt = result.sums[s.k] - prev.sums[s.k]; const good = s.domain === "creative" ? dlt > 0 : dlt < 0; return <li key={s.k} className="flex justify-between"><span>{s.n[li]}</span><span className={"tabular-nums font-semibold " + (Math.abs(dlt) < 0.05 ? "text-gray-500" : good ? "text-green-700" : "text-orange-700")}>{num(dlt, true)}</span></li>; })}
          </ul>
        </section>
      )}

      <div className="ldp-card p-5 space-y-4">{actions}{notes}</div>
    </div>
  );
}
