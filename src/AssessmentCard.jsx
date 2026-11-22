// Dashboard card for the leadership profile: the participant's profile and
// core modules once they have taken the assessment, otherwise an invitation.
// Loads the assessment code only when there are results to show.
import { useState, useEffect } from "react";
import { Compass } from "lucide-react";
import { loadJSON } from "./storage.js";

export default function AssessmentCard({ t, lang, username, modules, onOpen, onOpenModule }) {
  const k = t.assess, li = lang === "fr" ? 1 : 0;
  const [view, setView] = useState(undefined); // undefined: loading, null: not taken
  useEffect(() => {
    let live = true;
    loadJSON("assess_" + username, null).then(async st => {
      const latest = st && st.attempts && st.attempts[st.attempts.length - 1];
      if (!latest) { if (live) setView(null); return; }
      const [{ PROFILES }, S] = await Promise.all([import("./assessment/data.js"), import("./assessment/scoring.js")]);
      const r = S.scoreAttempt(latest);
      const cart = (st.carts && st.carts[latest.date]) || S.buildCart(r, latest.intake || {});
      if (live) setView({ name: PROFILES.find(p => p.id === r.primary).name, core: cart.filter(c => c.prio === "core").map(c => c.id) });
    }).catch(() => { if (live) setView(null); });
    return () => { live = false; };
  }, [username]);
  if (view === undefined) return null;
  const title = id => (modules.find(m => m.id === id) || {}).title || id;
  return (
    <section className="ldp-card p-5" aria-labelledby="dash-profile">
      <h3 id="dash-profile" className="font-semibold text-gray-900 flex items-center gap-2"><Compass className="w-4 h-4 text-orange-600" aria-hidden="true" />{k.title}</h3>
      {view ? (
        <>
          <p className="font-serif text-xl font-semibold text-gray-900 mt-2">{view.name[li]}</p>
          <p className="text-xs font-semibold text-orange-700 mt-3 mb-1">{k.prio.core}</p>
          <ul className="flex flex-wrap gap-2">{view.core.map(id => <li key={id}><button onClick={() => onOpenModule(id)} className="text-sm rounded-full border border-gray-200 px-3 py-1 hover:border-orange-300 hover:bg-orange-50">{title(id)}</button></li>)}</ul>
          <button onClick={onOpen} className="ldp-btn-outline mt-4">{k.cartTitle}</button>
        </>
      ) : (
        <>
          <p className="text-sm text-gray-600 mt-1">{k.sub}</p>
          <button onClick={onOpen} className="ldp-btn mt-3">{k.start}</button>
        </>
      )}
    </section>
  );
}
