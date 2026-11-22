// Shown in the Study Guide when an account without full access opens a paid
// course: the price, the bundle that includes it, and how to get access.
import { Lock } from "lucide-react";
import { BUNDLES, CONTACT_EMAIL } from "./catalogue/config.js";
import { PRICES, BUNDLE_PRICES, formatXOF } from "./catalogue/pricing.js";

export function accessMailto(t, lang, user, courses, titles) {
  const k = t.cat;
  const body = [k.accessSubject, "", (user.name || "") + " (" + user.username + ")", user.email || "", "", ...courses.map(id => "- " + titles(id) + ": " + formatXOF(PRICES[id], lang))].join("\n");
  return "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(k.accessSubject) + "&body=" + encodeURIComponent(body);
}

export default function CourseLock({ t, lang, id, user, title, onCatalogue }) {
  const k = t.cat, li = lang === "fr" ? 1 : 0;
  const b = BUNDLES.find(x => x.courses.includes(id));
  return (
    <section className="max-w-3xl rounded-lg border-2 border-orange-200 bg-orange-50/50 p-5 mt-4" aria-labelledby="lock-title">
      <h3 id="lock-title" className="font-semibold text-gray-900 flex items-center gap-2"><Lock className="w-4 h-4 text-orange-700" aria-hidden="true" />{k.lockedTitle}</h3>
      <p className="text-sm text-gray-800 mt-2">{k.lockedText.replace("{price}", formatXOF(PRICES[id], lang))}</p>
      {b && <p className="text-sm text-gray-700 mt-1">{k.lockedBundle.replace("{b}", b.t[li]).replace("{price}", formatXOF(BUNDLE_PRICES[b.id].price, lang)).replace("{n}", b.courses.length)}</p>}
      <p className="text-xs text-gray-600 mt-2">{k.indicative} {k.soon}</p>
      <div className="flex flex-wrap gap-2 mt-3">
        {CONTACT_EMAIL ? <a href={accessMailto(t, lang, user, [id], () => title)} className="ldp-btn">{k.access}</a> : <p className="text-sm font-semibold text-gray-800">{k.accessNoEmail}</p>}
        <button onClick={onCatalogue} className="ldp-btn-outline">{k.seeCatalogue}</button>
      </div>
    </section>
  );
}
