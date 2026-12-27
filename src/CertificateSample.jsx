// Sample certificates (prompts/certificate-design.md), shown from the catalogue
// and from the verification view. The page itself is src/certificate/Certificate.jsx.
// Marked SAMPLE in three places (watermark, ID, small print); a visitor can't
// type a name onto it. Real certificates need the server phase.
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Printer, X } from "lucide-react";
import Certificate, { courseTitle } from "./certificate/Certificate.jsx";
import { sampleId } from "./certificate/ids.js";

function Toggle({ label, value, options, onChange }) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-lg border border-white/40 p-0.5">
      {options.map(([v, l]) => (
        <button key={v} type="button" aria-pressed={value === v} onClick={() => onChange(v)} className={"rounded-md px-2.5 py-1.5 text-sm font-semibold " + (value === v ? "bg-white text-gray-900" : "text-white hover:bg-white/10")}>{l}</button>
      ))}
    </div>
  );
}

// id: a course id, or "programme".
export default function CertificateSample({ t, lang, id, onClose }) {
  const k = t.cat;
  const rootRef = useRef(null), closeRef = useRef(null);
  const course = id === "programme" ? "m3" : id;
  const [kind, setKind] = useState(id === "programme" ? "programme" : "course");
  const [first, setFirst] = useState(lang === "fr" ? "fr" : "en");
  const shown = kind === "programme" ? "programme" : course;
  const today = new Date();
  const certId = sampleId(today.getFullYear(), kind === "programme" ? "PRG" : course);

  useEffect(() => {
    closeRef.current && closeRef.current.focus();
    const onKey = e => {
      if (e.key === "Escape") { onClose(); return; }
      if (e.key !== "Tab" || !rootRef.current) return;
      // Keep Tab inside the dialog.
      const f = [...rootRef.current.querySelectorAll("button, a[href], input, [tabindex]:not([tabindex='-1'])")].filter(x => !x.disabled && x.offsetParent !== null);
      if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("cert-open");
    return () => { document.removeEventListener("keydown", onKey); document.body.classList.remove("cert-open"); };
  }, [onClose]);

  async function print() {
    try { await document.fonts.ready; } catch (e) {}
    const old = document.title;
    document.title = k.sampleTitle + " – " + (kind === "programme" ? k.kindProgramme : courseTitle(course, first));
    const restore = () => { document.title = old; window.removeEventListener("afterprint", restore); };
    window.addEventListener("afterprint", restore);
    window.print();
  }

  // Rendered into <body> so no container in the app's layout can clip or
  // offset the overlay, and so printing can isolate it.
  return createPortal(
    <div ref={rootRef} className="cert-overlay fixed inset-0 z-50 overflow-y-auto" style={{ background: "rgba(28, 37, 65, 0.95)" }} role="dialog" aria-modal="true" aria-labelledby="cert-dialog-title" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="min-h-full flex flex-col items-center justify-center p-3 sm:p-6">
        <div className="cert-toolbar w-full max-w-5xl flex flex-wrap items-center justify-between gap-2 mb-3 text-white">
          <h2 id="cert-dialog-title" className="font-semibold">{k.sampleTitle}</h2>
          <div className="flex flex-wrap gap-2">
            <Toggle label={k.kind} value={kind} onChange={setKind} options={[["course", k.kindCourse], ["programme", k.kindProgramme]]} />
            <Toggle label={k.firstLang} value={first} onChange={setFirst} options={[["en", k.enFirst], ["fr", k.frFirst]]} />
            <button onClick={print} className="inline-flex items-center gap-1.5 rounded-lg bg-white text-gray-900 px-3 py-2 text-sm font-semibold"><Printer className="w-4 h-4" aria-hidden="true" />{k.print}</button>
            <button ref={closeRef} onClick={onClose} className="inline-flex items-center gap-1.5 rounded-lg border border-white/60 px-3 py-2 text-sm font-semibold"><X className="w-4 h-4" aria-hidden="true" />{k.close}</button>
          </div>
        </div>

        {/* Below 640 px the certificate keeps a readable size and scrolls sideways. */}
        <p className="cert-toolbar sm:hidden w-full text-xs text-white/85 mb-2">{k.scrollHint}</p>
        <div className="cert-scroll w-full max-w-5xl overflow-x-auto">
          <div className="min-w-[640px] shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
            <Certificate id={shown} first={first} certId={certId} date={today} sample />
          </div>
        </div>
        <p className="cert-toolbar text-sm text-white/90 mt-3 max-w-5xl text-center">{k.sampleNote}</p>
      </div>
    </div>,
    document.body
  );
}
