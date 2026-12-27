// The certificate page itself (prompts/certificate-design.md): A4 landscape,
// drawn in millimetres and sized with container units (1 cqw = 2.97 mm when
// printed), so the screen and the PDF are the same layout.
// The learner's name is the hero; the one bold element is the rosette, drawn
// from the certificate ID in the course's phase colour.
import { useEffect, useMemo, useState } from "react";
import qrcode from "qrcode-generator";
import { CERT_TEXT } from "./text.js";
import { SM, CI } from "../data.js";
import { FR_TITLES } from "../curriculumFr.js";
import { WEEKS, HOURS_PER_WEEK, QUIZ_PASS, CERT, PROGRAMME } from "../catalogue/config.js";
import Emblem from "../modules/Emblem.jsx";
import KumaMark from "../KumaMark.jsx";
import { BRAND } from "../brand.js";
import { PHASES, phaseOf } from "../modules/look.js";
import { loadGuides, cachedGuides } from "../guideKit.jsx";
import { rosette, field } from "./guilloche.js";
import { fitName, canvasMeasure } from "./layout.js";

const INK = "#1C2541", GOLD = "#BC8A26", GOLD_DARK = "#9E721E", GOLD_TEXT = "#8A6418";
const SERIF = "Newsreader, Georgia, serif", SANS = "'Public Sans', system-ui, sans-serif";
const mm = n => (n / 2.97).toFixed(3) + "cqw";
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (v[k] ?? ""));
const PHASE_ORDER = ["foundation", "skills", "advanced", "mastery"];

export const courseTitle = (id, lang) => {
  const en = ([...SM, ...CI].find(m => m.id === id) || {}).title || id;
  return lang === "fr" ? FR_TITLES[id] || en : en;
};
export const programmeHours = () => PROGRAMME.reduce((n, id) => n + WEEKS[id] * HOURS_PER_WEEK, 0);

// A primary line and the same line in the other language, quieter.
function Pair({ p, s, first, size, sSize, className = "", style }) {
  const other = first === "en" ? "fr" : "en";
  return (
    <div className={className} style={style}>
      <div lang={first} style={{ fontSize: mm(size) }}>{p}</div>
      <div lang={other} style={{ fontSize: mm(sSize || size * 0.82), opacity: 0.7, marginTop: mm(0.4) }}>{s}</div>
    </div>
  );
}

function Qr({ text }) {
  const { path, n } = useMemo(() => {
    const q = qrcode(0, "M");
    q.addData(text);
    q.make();
    const n = q.getModuleCount();
    let path = "";
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) path += `M${c + 4} ${r + 4}h1v1h-1z`;
    return { path, n };
  }, [text]);
  return (
    <svg viewBox={`0 0 ${n + 8} ${n + 8}`} className="block w-full h-full" shapeRendering="crispEdges" role="img" aria-label={text}>
      <rect width={n + 8} height={n + 8} fill="#fff" />
      <path d={path} fill={INK} />
    </svg>
  );
}

function Rosette({ seed, colour, children }) {
  const paths = useMemo(() => rosette(seed, 56), [seed]);
  return (
    <div className="absolute" style={{ left: mm(214), top: mm(20), width: mm(58), height: mm(58) }} aria-hidden="true">
      <svg viewBox="-1 -1 58 58" className="absolute inset-0 w-full h-full">
        {paths.map((p, i) => <path key={i} d={p.d} fill="none" stroke={colour} strokeWidth={p.w} strokeOpacity={p.o} />)}
        <circle cx="28" cy="28" r="10.5" fill="#fff" />
        <circle cx="28" cy="28" r="10.5" fill="none" stroke={colour} strokeWidth="0.35" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

// The four phase colours around the Kuma Institute mark.
function ProgrammeCentre() {
  const arc = i => { const a0 = (i * 90 - 90 + 6) * Math.PI / 180, a1 = (i * 90 + 6 - 12) * Math.PI / 180, r = 8; return `M${28 + r * Math.cos(a0)} ${28 + r * Math.sin(a0)}A${r} ${r} 0 0 1 ${28 + r * Math.cos(a1)} ${28 + r * Math.sin(a1)}`; };
  return (
    <svg viewBox="-1 -1 58 58" className="absolute inset-0 w-full h-full">
      {PHASE_ORDER.map((ph, i) => <path key={ph} d={arc(i)} fill="none" stroke={PHASES[ph].ink} strokeWidth="1.3" strokeLinecap="round" />)}
      <g transform="translate(22.2 22.2) scale(0.18)">
        <line x1="14" y1="10" x2="14" y2="54" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <g fill="none" strokeWidth="6" strokeLinecap="round">
          <path d="M26.34 18.41A15 15 0 0 1 33.59 25.66M33.59 38.34A15 15 0 0 1 26.34 45.59" stroke="#B4235A" />
          <path d="M30.99 8.44A26 26 0 0 1 43.56 21.01M43.56 42.99A26 26 0 0 1 30.99 55.56" stroke={GOLD} />
        </g>
      </g>
    </svg>
  );
}

function Signatory({ s, i, first, P, S }) {
  const other = first === "en" ? "fr" : "en";
  return (
    <div style={{ width: mm(58) }}>
      <div className="flex items-end" style={{ height: mm(12) }}>
        {s.signature ? <img src={s.signature} alt="" className="max-h-full" style={{ maxWidth: "80%" }} /> : null}
      </div>
      <div style={{ borderTop: `${mm(0.3)} solid ${INK}`, paddingTop: mm(1.6) }}>
        <div className="font-semibold" style={{ fontSize: mm(3.3), opacity: s.name ? 1 : 0.5 }}>{s.name || P.sigPh[i]}</div>
        <div lang={first} style={{ fontSize: mm(2.9), marginTop: mm(0.6) }}>{s.role[first]}</div>
        {s.role[other] !== s.role[first] && <div lang={other} style={{ fontSize: mm(2.5), opacity: 0.7 }}>{s.role[other]}</div>}
      </div>
    </div>
  );
}

// id: a course id ("m3") or "programme". first: "en" or "fr".
export default function Certificate({ id, first, certId, date, name, sample }) {
  const P = CERT_TEXT[first], S = CERT_TEXT[first === "en" ? "fr" : "en"], other = first === "en" ? "fr" : "en";
  const programme = id === "programme";
  const ph = programme ? null : phaseOf(id);
  const colour = programme ? GOLD_DARK : ph.ink;

  const [guides, setGuides] = useState(() => cachedGuides("en"));
  useEffect(() => { if (!guides) loadGuides("en").then(setGuides).catch(() => {}); }, [guides]);
  const g = guides && !programme ? guides[id] : null;
  const lessons = g ? g.concepts.length + 3 : "";

  // Name fitting, measured with Newsreader once it has loaded.
  const [fontOk, setFontOk] = useState(false);
  useEffect(() => { let live = true; (document.fonts ? document.fonts.load(`500 100px Newsreader`) : Promise.resolve()).then(() => live && setFontOk(true)).catch(() => live && setFontOk(true)); return () => { live = false; }; }, []);
  const shown = name || P.name;
  const fit = useMemo(() => {
    if (typeof document === "undefined") return { size: 5, lines: [shown] };
    // The programme page has a row of modules, so its name stays on one line.
    return fitName(shown, canvasMeasure("500 {px} Newsreader, Georgia, serif"), programme ? { maxWidth: 80, max: 4.8, min: 2.2 } : { maxWidth: 64, max: 5.4, min: 3.2 });
  }, [shown, fontOk, programme]);

  const dateIn = l => date.toLocaleDateString(l === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
  const pass = l => Math.round(QUIZ_PASS * 100) + (l === "fr" ? "\u00A0%" : "%");
  const hours = programme ? programmeHours() : WEEKS[id] * HOURS_PER_WEEK;
  const took = (T, l) => programme ? fill(T.tookProgramme, { modules: PROGRAMME.length, phases: 4, hours }) : fill(T.took, { lessons, pass: pass(l), hours });
  const issued = (T, l) => fill(T.issued, { issuer: CERT.issuer[l], date: dateIn(l) });
  const verifyUrl = CERT.verifyBase + certId;
  const fieldPaths = useMemo(() => field(certId), [certId]);
  const micro = (CERT.issuer.en + "   " + certId + "   ").repeat(14);

  return (
    <div className="cert-page relative w-full bg-white overflow-hidden" style={{ aspectRatio: "297 / 210", color: INK, containerType: "inline-size", fontFamily: SANS }}>
      {/* Faint guilloche field and the frame */}
      <svg viewBox="0 0 297 210" className="absolute inset-0 w-full h-full" preserveAspectRatio="none" aria-hidden="true">
        <g fill="none" stroke={colour} strokeWidth="0.14" strokeOpacity="0.075">{fieldPaths.map((d, i) => <path key={i} d={d} />)}</g>
        <rect x="13" y="7" width="277" height="196" fill="none" stroke={INK} strokeWidth="0.3" />
        <rect x="14.4" y="8.4" width="274.2" height="193.2" fill="none" stroke={colour} strokeWidth="0.15" strokeOpacity="0.8" />
      </svg>
      {/* Spine: the phase colour (four phases for the programme) */}
      <div className="absolute left-0 top-0 bottom-0 flex flex-col" style={{ width: mm(6) }} aria-hidden="true">
        {(programme ? PHASE_ORDER.map(p => PHASES[p].ink) : [colour]).map((c, i) => <div key={i} className="flex-1" style={{ background: c }} />)}
      </div>
      {/* Microtext along the inner edge of the frame */}
      {[9.3, 199.4].map(y => (
        <div key={y} className="absolute overflow-hidden whitespace-nowrap" aria-hidden="true" style={{ left: mm(16), width: mm(271), top: mm(y), fontSize: mm(0.9), lineHeight: 1, letterSpacing: "0.02em", opacity: 0.55 }}>{micro}</div>
      ))}

      {sample && (
        <div className="absolute pointer-events-none select-none text-center font-semibold" aria-hidden="true" style={{ left: mm(70), top: mm(96), width: mm(160), fontFamily: SERIF, fontSize: mm(24), lineHeight: 0.95, color: colour, opacity: 0.09, transform: "rotate(-20deg)" }}>
          <div>SAMPLE</div><div>SPÉCIMEN</div>
        </div>
      )}

      <Rosette seed={certId} colour={colour}>
        {programme ? <ProgrammeCentre /> : <span style={{ color: colour, lineHeight: 0 }}><Emblem id={id} size={mm(11)} /></span>}
      </Rosette>

      {/* Main text */}
      <div className="absolute flex flex-col" style={{ left: mm(27), top: mm(20), width: mm(200) }}>
        {/* Issuer: the Kuma Institute logo (mark, "Kuma", "Institute", motto), as in brand/kuma-logo.svg */}
        <div className="flex items-center" style={{ gap: mm(2.6), height: mm(15) }}>
          {CERT.logo ? <img src={CERT.logo} alt="" style={{ height: mm(12) }} /> : <KumaMark size={mm(12)} />}
          {CERT.issuer.en === BRAND.name ? (
            <div style={{ lineHeight: 1 }}>
              <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: mm(6.8), letterSpacing: "-0.01em" }}>{BRAND.short}</div>
              <div style={{ fontWeight: 500, fontSize: mm(2.5), letterSpacing: "0.02em", marginTop: mm(0.7) }}>{BRAND.name.replace(BRAND.short, "").trim()}</div>
              <div aria-hidden="true" style={{ width: mm(6), height: mm(0.25), background: GOLD, marginTop: mm(1.8) }} />
              <div lang="en" style={{ fontFamily: SERIF, fontWeight: 500, fontSize: mm(2.6), color: GOLD_TEXT, marginTop: mm(1.1) }}>{BRAND.motto}</div>
            </div>
          ) : <div className="font-semibold" lang={first} style={{ fontSize: mm(3.3), letterSpacing: "0.01em" }}>{CERT.issuer[first]}</div>}
        </div>
        <div style={{ marginTop: mm(6), fontFamily: SERIF }}>
          <h3 lang={first} className="font-semibold" style={{ fontSize: mm(8.6), lineHeight: 1.05, margin: 0 }}>{programme ? P.headingProgramme : P.heading}</h3>
          <div lang={other} style={{ fontSize: mm(5.2), opacity: 0.7, marginTop: mm(1) }}>{programme ? S.headingProgramme : S.heading}</div>
        </div>

        <div style={{ marginTop: mm(programme ? 9 : 12), fontFamily: SERIF, fontWeight: 500, fontSize: fit.size + "cqw", lineHeight: 1.08, letterSpacing: "-0.01em", opacity: name ? 1 : 0.55 }} lang={name ? undefined : first}>
          {fit.lines.map((l, i) => <div key={i} className="whitespace-nowrap">{l}</div>)}
        </div>
        <div style={{ width: mm(196), height: mm(0.35), background: GOLD, marginTop: mm(2.5) }} aria-hidden="true" />

        <Pair first={first} p={programme ? P.completedProgramme : P.completed} s={programme ? S.completedProgramme : S.completed} size={3.9} sSize={3.2} style={{ marginTop: mm(5) }} />
        <div style={{ marginTop: mm(3), fontFamily: SERIF }}>
          <div lang={first} className="font-semibold" style={{ fontSize: mm(7.2), lineHeight: 1.1 }}>{programme ? P.programmeTitle : courseTitle(id, first)}</div>
          {!programme && courseTitle(id, other) !== courseTitle(id, first) && <div lang={other} style={{ fontSize: mm(4.8), opacity: 0.72, marginTop: mm(0.6) }}>{courseTitle(id, other)}</div>}
        </div>
        <Pair first={first} p={took(P, first)} s={took(S, other)} size={3.3} sSize={2.9} style={{ marginTop: mm(3.5) }} />
        <Pair first={first} p={issued(P, first)} s={issued(S, other)} size={3.1} sSize={2.7} style={{ marginTop: mm(2.5), opacity: 0.9 }} />

        {programme && (
          <ol className="flex" style={{ marginTop: mm(4.5), gap: mm(1.4), width: mm(250) }} aria-label={P.programmeTitle}>
            {PROGRAMME.map(m => (
              <li key={m} className="flex flex-col items-center text-center" style={{ width: mm(21.5) }}>
                <span style={{ color: phaseOf(m).ink, lineHeight: 0 }}><Emblem id={m} size={mm(6)} /></span>
                <span lang={first} style={{ fontSize: mm(1.9), lineHeight: 1.2, marginTop: mm(0.8) }}>{courseTitle(m, first)}</span>
              </li>
            ))}
          </ol>
        )}
      </div>

      {/* Signatures and verification */}
      <div className="absolute flex items-end justify-between" style={{ left: mm(27), right: mm(12), top: mm(150), height: mm(32) }}>
        <div className="flex" style={{ gap: mm(10) }}>
          {CERT.signatories.map((s, i) => <Signatory key={i} s={s} i={i} first={first} P={P} S={S} />)}
        </div>
        <div className="flex items-end" style={{ gap: mm(3.5) }}>
          <div className="text-right" style={{ width: mm(58) }}>
            <div lang={first} style={{ fontSize: mm(2.4), opacity: 0.7 }}>{P.id}</div>
            <div className="font-semibold tabular-nums" style={{ fontSize: mm(3.4), letterSpacing: "0.02em" }}>{certId}</div>
            <div style={{ fontSize: mm(2.2), marginTop: mm(1), overflowWrap: "anywhere", opacity: 0.85 }}>{verifyUrl.replace(/^https:\/\//, "")}</div>
            <div lang={first} className="font-semibold" style={{ fontSize: mm(2.5), marginTop: mm(1) }}>{P.verify}</div>
            <div lang={other} style={{ fontSize: mm(2.2), opacity: 0.7 }}>{S.verify}</div>
          </div>
          <div style={{ width: mm(25), height: mm(25) }}><Qr text={verifyUrl} /></div>
        </div>
      </div>

      {/* Small print */}
      <div className="absolute" style={{ left: mm(27), right: mm(12), top: mm(186.5), fontSize: mm(2.25), lineHeight: 1.3 }}>
        <div lang={first}>{P.footer}{sample ? " " + P.sampleFooter : ""}</div>
        <div lang={other} style={{ opacity: 0.7 }}>{S.footer}{sample ? " " + S.sampleFooter : ""}</div>
      </div>
    </div>
  );
}
