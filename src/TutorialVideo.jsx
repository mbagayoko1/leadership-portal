// A lesson's teaching video (prompts/module-video-tutorials.md, Part B).
// Click to load: until the learner presses play, the poster is drawn here in
// the portal's own style and nothing is requested from YouTube (no player
// script, no thumbnail, no cookies). Then the privacy-enhanced embed loads
// and plays, with captions in the interface language. Chapters restart the
// player at their time; the transcript is in the page for reading or
// searching. Opening a video marks it watched (progress category "vt").
import { useState } from "react";
import { Play, CheckCircle2, ChevronDown } from "lucide-react";
import { videoFor, transcriptFor, embedUrl, sizeMB, fmtDur } from "./tutorialsLib.js";

const fill = (s, o) => Object.entries(o).reduce((x, [k, v]) => x.replace("{" + k + "}", v), s);

export default function TutorialVideo({ entry, lang, t, title, watched, onWatch }) {
  const k = t.vt;
  const v = videoFor(entry, lang);
  const [start, setStart] = useState(null); // null = poster; a number = playing from that second
  const [showTr, setShowTr] = useState(false);
  if (!v) return null;
  const tr = transcriptFor(entry, lang);
  const play = s => { setStart(s); if (onWatch) onWatch(); };

  return (
    <div className="mb-4">
      <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-purple-700">
        {start === null ? (
          <button onClick={() => play(0)} aria-label={fill(k.play, { title })}
            className="group absolute inset-0 w-full h-full text-left p-4 sm:p-5 flex flex-col justify-between focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-yellow-300">
            <span className="flex items-start justify-between gap-3">
              <span className="text-xs font-semibold text-yellow-300">{k.label}</span>
              {watched && <span className="inline-flex items-center gap-1 text-xs font-semibold text-white bg-white/15 rounded-full px-2 py-0.5"><CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />{k.watched}</span>}
            </span>
            <span className="font-serif text-white text-lg sm:text-2xl leading-snug max-w-[34ch]">{title}</span>
            <span className="flex items-center gap-3">
              <span className="w-12 h-12 rounded-full bg-orange-600 group-hover:bg-orange-700 transition-colors flex items-center justify-center flex-shrink-0">
                <Play className="w-5 h-5 text-white ml-0.5" fill="currentColor" aria-hidden="true" />
              </span>
              {v.dur > 0 && <span className="text-sm font-semibold text-white/90 tabular-nums">{fmtDur(v.dur)}</span>}
            </span>
          </button>
        ) : (
          <iframe key={start} src={embedUrl(v.id, lang, start)} title={fill(k.frame, { title })}
            className="absolute inset-0 w-full h-full border-0" loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        )}
      </div>

      {v.other && <p className="text-xs text-gray-600 mt-2">{k.otherLang}</p>}
      {start === null && v.dur > 0 && <p className="text-xs text-gray-500 mt-1.5">{fill(k.data, { mb: sizeMB(v.dur) })}</p>}

      {v.chapters.length > 1 && (
        <div className="mt-2">
          <p className="sr-only">{k.chapters}</p>
          <ul aria-label={k.chapters} className="flex flex-wrap gap-1.5">
            {v.chapters.map(([s, name]) => (
              <li key={s}>
                <button onClick={() => play(s)} lang={v.lang}
                  className={"text-xs px-2.5 py-1 rounded-full border transition-colors " + (start === s ? "bg-purple-700 border-purple-700 text-white" : "bg-white border-gray-200 text-gray-700 hover:border-gray-400")}>
                  <span className={"tabular-nums mr-1 " + (start === s ? "text-white/70" : "text-gray-400")}>{fmtDur(s)}</span>{name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {tr && (
        <div className="mt-2">
          <button onClick={() => setShowTr(x => !x)} aria-expanded={showTr} className="py-1 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline">
            <ChevronDown className={"w-3.5 h-3.5 transition-transform " + (showTr ? "rotate-180" : "")} aria-hidden="true" />
            {showTr ? k.hideTr : k.showTr}
          </button>
          {showTr && <div lang={tr.lang} className="mt-1 max-h-72 overflow-y-auto rounded-lg bg-gray-50 border border-gray-200 p-3 text-sm leading-relaxed text-gray-700 whitespace-pre-line">{tr.text}</div>}
        </div>
      )}
    </div>
  );
}
