// Draws every concept diagram and module emblem for the phase decks, with the
// portal's own components, so the slides show exactly what the Study Guide
// shows. Each image is a [data-shot] element that puppeteer captures.
import { createRoot } from "react-dom/client";
import "../../src/index.css";
import ConceptDiagram from "../../src/diagrams/ConceptDiagram.jsx";
import Emblem from "../../src/modules/Emblem.jsx";
import { DIAGRAMS } from "../../src/diagrams/specs.js";
import { phaseOf } from "../../src/modules/look.js";
import { STR } from "../../src/i18n.js";
import GUIDES_EN from "../../src/guides/en.js";
import GUIDES_FR from "../../src/guides/fr.js";

const lang = new URLSearchParams(location.search).get("lang") === "fr" ? "fr" : "en";
const G = lang === "fr" ? GUIDES_FR : GUIDES_EN;
const IDS = ["m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8", "m9", "m10", "m11"];
document.documentElement.lang = lang;

function Shots() {
  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 32 }}>
      {/* Each diagram at two widths: "side" for the two-column concept slide,
          "wide" for the full-width one. The generator keeps whichever gives
          the larger text once placed. */}
      {IDS.flatMap(id => Object.keys(DIAGRAMS[id] || {}).flatMap(k => {
        const i = +k.slice(1);
        return [["side", 700], ["wide", 1000]].map(([v, w]) => (
          <div key={id + k + v} data-shot={`${id}-${k}-${v}`} style={{ width: w }}>
            <ConceptDiagram mod={id} index={i} lang={lang} t={STR[lang]} src={G[id].concepts[i].src} />
          </div>
        ));
      }))}
      <div data-shot="arcs" style={{ width: 360, height: 480 }}>
        <svg viewBox="0 0 120 160" width="360" height="480" fill="none" strokeLinecap="round">
          <path d="M20 30A62 62 0 0 1 20 130" stroke="#E58AA8" strokeWidth="6" />
          <path d="M52 6A92 92 0 0 1 52 154" stroke="#E3BF63" strokeWidth="6" />
        </svg>
      </div>
      {IDS.map(id => (
        <div key={id} style={{ display: "flex", gap: 16 }}>
          <div data-shot={`${id}-emblem-light`} style={{ width: 240, height: 240, color: "#FFFFFF", background: "transparent" }}><Emblem id={id} size={240} /></div>
          <div data-shot={`${id}-emblem-ink`} style={{ width: 240, height: 240, color: phaseOf(id).ink, background: "transparent" }}><Emblem id={id} size={240} /></div>
        </div>
      ))}
    </div>
  );
}
createRoot(document.getElementById("root")).render(<Shots />);
