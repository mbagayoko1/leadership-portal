// Sample certificate of completion (prompts/online-courses.md, section 2),
// shown from the catalogue. Bilingual on the page itself, A4 landscape,
// prints well in black and white. Marked SAMPLE: real certificates, with the
// learner's name, a unique ID and a working verification link, need the
// server phase (issuing and verification are checked on the server).
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Printer, X, QrCode } from "lucide-react";
import { SM, CI } from "./data.js";
import { FR_TITLES } from "./curriculumFr.js";
import { WEEKS, HOURS_PER_WEEK } from "./catalogue/config.js";
import Emblem from "./modules/Emblem.jsx";
import { phaseOf } from "./modules/look.js";

const INK = "#1C2541", GOLD = "#BC8A26", ROSE = "#B4235A";

function Seal() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="none" stroke={GOLD} strokeWidth="2" />
      <circle cx="60" cy="60" r="49" fill="none" stroke={GOLD} strokeWidth="0.8" strokeDasharray="2 3" />
      <circle cx="60" cy="60" r="40" fill="none" stroke={GOLD} strokeWidth="1.2" />
      <text x="60" y="66" textAnchor="middle" fontFamily="Newsreader, Georgia, serif" fontSize="22" fontWeight="600" fill={INK}>LCM</text>
      <text x="60" y="82" textAnchor="middle" fontFamily="Public Sans, sans-serif" fontSize="6.5" letterSpacing="1" fill={GOLD}>2026</text>
    </svg>
  );
}

export default function CertificateSample({ t, lang, id, onClose }) {
  const k = t.cat;
  const closeRef = useRef(null);
  useEffect(() => {
    closeRef.current && closeRef.current.focus();
    const onKey = e => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("cert-open");
    return () => { document.removeEventListener("keydown", onKey); document.body.classList.remove("cert-open"); };
  }, [onClose]);
  const en = ([...SM, ...CI].find(m => m.id === id) || {}).title || id;
  const fr = FR_TITLES[id] || en;
  const hours = WEEKS[id] * HOURS_PER_WEEK;
  const today = new Date();
  const dEn = today.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const dFr = today.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  const certId = "LCM-" + today.getFullYear() + "-" + id.toUpperCase() + "-SAMPLE";

  // Rendered into <body> so no container in the app's layout can clip or
  // offset the overlay, and so printing can isolate it.
  return createPortal(
    <div className="cert-overlay fixed inset-0 z-50 overflow-y-auto" style={{ background: "rgba(28, 37, 65, 0.95)" }} role="dialog" aria-modal="true" aria-labelledby="cert-dialog-title" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="min-h-full flex flex-col items-center justify-center p-3 sm:p-6">
        <div className="cert-toolbar w-full max-w-5xl flex flex-wrap items-center justify-between gap-2 mb-3 text-white">
          <h2 id="cert-dialog-title" className="font-semibold">{k.sampleTitle}</h2>
          <div className="flex gap-2">
            <button onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-lg bg-white text-gray-900 px-3 py-2 text-sm font-semibold"><Printer className="w-4 h-4" aria-hidden="true" />{k.print}</button>
            <button ref={closeRef} onClick={onClose} className="inline-flex items-center gap-1.5 rounded-lg border border-white/60 px-3 py-2 text-sm font-semibold"><X className="w-4 h-4" aria-hidden="true" />{k.close}</button>
          </div>
        </div>

        {/* The certificate: A4 landscape (297 × 210). */}
        <div className="cert-page relative w-full max-w-5xl bg-white shadow-2xl overflow-hidden" style={{ aspectRatio: "297 / 210", color: INK, containerType: "inline-size" }} lang="en">
          <div className="absolute inset-[2.2%] border-2" style={{ borderColor: INK }} />
          <div className="absolute inset-[3.4%] border" style={{ borderColor: GOLD }} />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none" aria-hidden="true">
            <span className="font-serif font-semibold whitespace-nowrap" style={{ fontSize: "8.5cqw", color: ROSE, opacity: 0.09, transform: "rotate(-18deg)" }}>SAMPLE · SPÉCIMEN</span>
          </div>

          <div className="absolute inset-[6%] flex flex-col items-center text-center" style={{ fontSize: "1.45cqw" }}>
            <p className="tracking-wide" style={{ fontSize: "0.95em" }}>Leadership &amp; Communication Mastery</p>
            <p className="font-serif font-semibold leading-none mt-[2.5%]" style={{ fontSize: "3.1em" }}>Certificate of Completion</p>
            <p className="font-serif italic mt-[0.6%]" lang="fr" style={{ fontSize: "1.55em", color: GOLD }}>Certificat de réussite</p>

            <p className="mt-[3%]" style={{ fontSize: "0.95em" }}>This certifies that <span className="italic" lang="fr">/ Nous certifions que</span></p>
            <p className="font-serif italic mt-[1%] px-[6%] pb-[0.6%] border-b" style={{ fontSize: "2.5em", borderColor: GOLD }}>{k.sampleName}</p>
            <p className="mt-[2.2%]" style={{ fontSize: "0.95em" }}>has completed the online course <span className="italic" lang="fr">/ a suivi avec succès le cours en ligne</span></p>
            <p className="font-serif font-semibold mt-[1%] inline-flex items-center gap-[0.4em]" style={{ fontSize: "1.75em" }}><span style={{ color: phaseOf(id).ink }}><Emblem id={id} size="1.1em" /></span>{en}</p>
            <p className="font-serif italic" lang="fr" style={{ fontSize: "1.2em" }}>{fr}</p>

            <dl className="grid grid-cols-3 gap-[4%] mt-[3%] w-[78%]" style={{ fontSize: "0.85em" }}>
              <div><dt className="opacity-70">Learning hours <span lang="fr">/ Durée</span></dt><dd className="font-semibold mt-[2%]">{hours} h</dd></div>
              <div><dt className="opacity-70">Completed on <span lang="fr">/ Date</span></dt><dd className="font-semibold mt-[2%]">{dEn}<br /><span className="font-normal" lang="fr">{dFr}</span></dd></div>
              <div><dt className="opacity-70">Certificate ID <span lang="fr">/ Identifiant</span></dt><dd className="font-semibold mt-[2%] tabular-nums">{certId}</dd></div>
            </dl>

            <div className="mt-auto w-full grid grid-cols-[1fr_auto_1fr] items-end gap-[4%]" style={{ fontSize: "0.8em" }}>
              <div className="text-left">
                <div className="border-t pt-[3%]" style={{ borderColor: INK }}>Programme coordinator <span className="italic" lang="fr">/ Coordination du programme</span></div>
              </div>
              <div className="aspect-square" style={{ width: "8.5cqw" }}><Seal /></div>
              <div className="flex items-end gap-[6%] justify-end text-left">
                <div className="flex-1 border-t pt-[3%]" style={{ borderColor: INK }}>Mentor</div>
                <div className="flex-shrink-0 text-center" style={{ width: "6.5em" }}>
                  <div className="aspect-square border-2 border-dashed flex items-center justify-center p-[10%]" style={{ borderColor: GOLD }}><QrCode className="w-full h-full" style={{ color: INK, opacity: 0.55 }} aria-hidden="true" /></div>
                  <div className="mt-[6%] leading-tight" style={{ fontSize: "0.85em" }}>Verify <span lang="fr">/ Vérifier</span></div>
                </div>
              </div>
            </div>
            <p className="mt-[1.6%] opacity-70" style={{ fontSize: "0.68em" }}>
              Certificate of completion, not an academic credit or accredited qualification. Verify with the ID and QR code. <span className="italic" lang="fr">Certificat de réussite : ni crédit universitaire, ni qualification accréditée. Vérification par l'identifiant et le code QR.</span>
            </p>
          </div>
        </div>
        <p className="cert-toolbar text-sm text-white/90 mt-3 max-w-5xl text-center">{k.sampleNote}</p>
      </div>
    </div>,
    document.body
  );
}
