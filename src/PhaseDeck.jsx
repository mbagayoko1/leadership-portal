import { useState } from "react";
import { Presentation, Download, ExternalLink, ChevronDown } from "lucide-react";
import { DECKS, deckLinks } from "./decks.js";

// The phase's slide deck, in the portal language: view it in place, open it
// in Google Slides, or download it as PowerPoint or PDF.
export default function PhaseDeck({ t, lang, pk, label, ink }) {
  const [open, setOpen] = useState(false);
  const deck = DECKS[pk]?.[lang] || DECKS[pk]?.en;
  if (!deck) return null;
  const L = deckLinks(deck.id);
  const panel = "deck-" + pk;
  return (
    <div className="ldp-card mb-3 overflow-hidden">
      <div className="flex flex-wrap items-center gap-2 px-3 sm:px-4 py-2.5">
        <span aria-hidden="true" className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: ink }}>
          <Presentation className="w-5 h-5 text-white" />
        </span>
        <span className="flex-1 min-w-[10rem]">
          <span className="block font-semibold text-gray-900 leading-snug">{t.deck.label}</span>
          <span className="block text-xs text-gray-500">{deck.n} {t.deck.slides}, {t.deck.formats}</span>
        </span>
        <button onClick={() => setOpen(o => !o)} aria-expanded={open} aria-controls={panel} className="ldp-btn-outline">
          {open ? t.deck.hide : t.deck.view}
          <ChevronDown className={"w-4 h-4 transition-transform " + (open ? "rotate-180" : "")} aria-hidden="true" />
        </button>
        <a href={L.open} target="_blank" rel="noopener noreferrer" className="ldp-btn-outline">
          <ExternalLink className="w-4 h-4" aria-hidden="true" />{t.deck.open}
        </a>
        <a href={L.pptx} target="_blank" rel="noopener noreferrer" className="ldp-btn-outline" aria-label={t.deck.download + " PowerPoint, " + label}>
          <Download className="w-4 h-4" aria-hidden="true" />PowerPoint
        </a>
        <a href={L.pdf} target="_blank" rel="noopener noreferrer" className="ldp-btn-outline" aria-label={t.deck.download + " PDF, " + label}>
          <Download className="w-4 h-4" aria-hidden="true" />PDF
        </a>
      </div>
      {open && (
        <div id={panel} className="border-t border-gray-100 bg-gray-50 p-2 sm:p-3">
          <div className="relative w-full rounded-lg overflow-hidden bg-white" style={{ aspectRatio: "16 / 9" }}>
            <iframe
              src={L.embed}
              title={t.deck.label + ", " + label}
              loading="lazy"
              allowFullScreen
              className="absolute inset-0 w-full h-full border-0"
            />
          </div>
        </div>
      )}
    </div>
  );
}
