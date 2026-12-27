// Public verification view, opened by a certificate's QR code: ?verify=<ID>
// (prompts/certificate-design.md, 1.4). Needs no sign-in and never shows
// anyone's data. Until the server phase it can tell a sample, a mistyped ID
// and a well-formed ID apart; issued certificates are checked on the server later.
import { useState, lazy, Suspense } from "react";
import { ShieldCheck, AlertTriangle, Info } from "lucide-react";
import { checkId, normaliseId } from "./ids.js";
import { COURSES } from "../catalogue/config.js";
import { BRAND } from "../brand.js";
import KumaMark from "../KumaMark.jsx";

const CertificateSample = lazy(() => import("../CertificateSample.jsx"));

export default function VerifyCertificate({ t, lang, initial, langSwitch }) {
  const k = t.cat;
  const [value, setValue] = useState(initial || "");
  const [checked, setChecked] = useState(initial ? normaliseId(initial) : "");
  const [open, setOpen] = useState(false);
  const status = checked ? checkId(checked) : null;
  // Which sample to show: KUMA-2026-M3-SAMPLE -> m3, KUMA-2026-PRG-SAMPLE -> programme.
  const code = (checked.split("-")[2] || "").toLowerCase();
  const sampleOf = code === "prg" ? "programme" : COURSES.includes(code) ? code : "m3";
  const msg = { sample: [Info, k.verifySample, "bg-blue-50 border-blue-200 text-blue-900"], invalid: [AlertTriangle, k.verifyInvalid, "bg-orange-50 border-orange-200 text-orange-900"], valid: [ShieldCheck, k.verifyPending, "bg-gray-50 border-gray-200 text-gray-800"] }[status];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-purple-700 text-white px-5 py-4 flex items-center justify-between gap-3">
        <a href={location.pathname} className="inline-flex items-center gap-2.5 font-serif text-lg font-semibold"><KumaMark size={28} tone="dark" />{BRAND.name}</a>
        {langSwitch}
      </header>
      <main className="flex-1 flex items-start justify-center px-5 py-10">
        <div className="w-full max-w-lg ldp-card p-6">
          <h1 className="font-serif text-2xl font-semibold text-gray-900">{k.verifyTitle}</h1>
          <p className="text-sm text-gray-600 mt-1">{k.verifyIntro}</p>
          <form className="mt-4 flex flex-wrap gap-2 items-end" onSubmit={e => { e.preventDefault(); setChecked(normaliseId(value)); }}>
            <div className="flex-1 min-w-[12rem]">
              <label htmlFor="verify-id" className="ldp-label">{k.verifyLabel}</label>
              <input id="verify-id" value={value} onChange={e => setValue(e.target.value)} className="ldp-input bg-white font-mono" autoComplete="off" spellCheck="false" placeholder="KUMA-2026-M3-00001-X" />
            </div>
            <button type="submit" className="ldp-btn-primary w-auto px-4">{k.verifyBtn}</button>
          </form>
          <div role="status" aria-live="polite">
            {msg && (() => { const [I, text, cls] = msg; return (
              <div className={"mt-4 rounded-lg border p-3 text-sm flex gap-2 " + cls}>
                <I className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold break-all">{checked}</p>
                  <p className="mt-0.5">{text}</p>
                  {status === "sample" && <button type="button" onClick={() => setOpen(true)} className="mt-2 font-semibold underline">{k.verifySee}</button>}
                </div>
              </div>
            ); })()}
          </div>
          <a href={location.pathname} className="inline-block mt-5 text-sm font-semibold text-blue-700 hover:underline">{k.verifyBack}</a>
        </div>
      </main>
      {open && <Suspense fallback={null}><CertificateSample t={t} lang={lang} id={sampleOf} onClose={() => setOpen(false)} /></Suspense>}
    </div>
  );
}
