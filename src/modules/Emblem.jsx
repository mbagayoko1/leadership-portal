// One original line drawing per module, from its signature model
// (prompts/module-visual-design.md, section 3). 48×48 grid, 2 px strokes,
// one soft fill. Hidden from screen readers: the module title is always next
// to it. With draw, the strokes draw in once (off under reduced motion).
import { lookOf, phaseOf } from "./look.js";

const F = { fill: "currentColor", fillOpacity: 0.16, stroke: "none" };

const DRAWINGS = {
  // m1 Johari window: four panes, the blind spot filled
  window: <><rect x="8" y="8" width="32" height="32" rx="2" /><path d="M24 8v32M8 24h32" /><rect x="25" y="9" width="14" height="14" {...F} /></>,
  // m2 three pillars under a roof
  pillars: <><path d="M6 16L24 7l18 9z" /><path d="M12 19v17M24 19v17M36 19v17M7 40h34" /><path d="M8 16h32" /><rect x="9" y="38" width="30" height="3" {...F} /></>,
  // m3 pyramid of three tiers, the answer on top
  pyramid: <><path d="M24 7L42 39H6z" /><path d="M15.3 23h17.4M10.6 31h26.8" /><path d="M24 8.5L31.8 22H16.2z" {...F} /></>,
  // m4 influence: three allies linked around an idea
  network: <><circle cx="24" cy="24" r="5" /><circle cx="10" cy="12" r="4" /><circle cx="38" cy="12" r="4" /><circle cx="24" cy="40" r="4" /><path d="M13.2 14.6l6.8 6M34.8 14.6l-6.8 6M24 29v7" /><circle cx="24" cy="24" r="4" {...F} /></>,
  // m5 rule of three: three rising bars
  three: <><path d="M9 40V30M24 40V20M39 40V9" strokeWidth="5" strokeLinecap="round" /><path d="M6 43h36" /></>,
  // m6 decision-ready: a memo with a tick, sent up
  memo: <><path d="M12 10h17l7 7v23H12z" /><path d="M29 10v7h7" /><path d="M17 28l4 4 8-9" /><rect x="13" y="11" width="15" height="6" {...F} /><path d="M40 20V6M36 10l4-4 4 4" /></>,
  // m7 after-action review: a loop with four stops
  loop: <><path d="M38.5 17A16 16 0 1 0 40 24" /><path d="M40 10v8h-8" /><circle cx="24" cy="8" r="2" {...F} /><circle cx="8" cy="24" r="2" {...F} /><circle cx="24" cy="40" r="2" {...F} /><circle cx="40" cy="24" r="2" {...F} /></>,
  // m8 start with why: three rings, the centre filled
  rings: <><circle cx="24" cy="24" r="17" /><circle cx="24" cy="24" r="11" /><circle cx="24" cy="24" r="5" /><circle cx="24" cy="24" r="4" {...F} fillOpacity="0.4" /></>,
  // m9 culture: an iceberg and its waterline
  iceberg: <><path d="M17 20l7-12 7 12" /><path d="M4 20h40" strokeDasharray="3 3" /><path d="M14 20l-5 10 8 10h14l8-10-5-10" /><path d="M15 21l-4.5 9 7 9h13l7-9-4.5-9z" {...F} /></>,
  // m10 bridging: an arch between two posts
  bridge: <><path d="M6 32c6-14 30-14 36 0" /><path d="M10 26v14M38 26v14M4 32h40" /><path d="M17 23v9M24 21v11M31 23v9" /><rect x="5" y="33" width="38" height="3" {...F} /></>,
  // m11 GROW and legacy: a seedling rising from a curve
  seedling: <><path d="M6 40c10-6 26-6 36 0" /><path d="M24 37V18" /><path d="M24 24c-8 0-12-5-12-12 8 0 12 5 12 12z" /><path d="M24 20c0-6 4-10 11-10 0 7-4 10-11 10z" {...F} /><path d="M24 20c0-6 4-10 11-10 0 7-4 10-11 10z" /></>,
  // vocal: a sound wave with a pause
  wave: <><path d="M5 24h3M12 16v16M16 12v24M20 18v12M28 24h0M32 14v20M36 19v10M40 22v4" /><rect x="22" y="20" width="6" height="8" rx="1" {...F} /></>,
  // eng: a speech bubble with a stress mark
  bubble: <><path d="M8 10h32v22H22l-9 8v-8H8z" /><path d="M16 22h4M24 22h8" /><path d="M27 14l2-3" strokeWidth="2.5" strokeLinecap="round" /><path d="M9 11h30v20H9z" {...F} /></>,
  // fra: guillemets
  quotes: <><path d="M15 16l-6 8 6 8M22 16l-6 8 6 8M26 16l6 8-6 8M33 16l6 8-6 8" /><rect x="5" y="12" width="38" height="24" rx="12" {...F} /></>,
  // reading: an open book
  book: <><path d="M24 14c-5-4-12-4-17-2v24c5-2 12-2 17 2 5-4 12-4 17-2V12c-5-2-12-2-17 2z" /><path d="M24 14v24" /><path d="M8 13c5-1.5 11-1.5 15 2v21c-4-3-10-3-15-2z" {...F} /></>,
};

export const EMBLEMS = Object.keys(DRAWINGS);

export default function Emblem({ id, size = 24, draw = false, className = "" }) {
  const d = DRAWINGS[lookOf(id).emblem] || DRAWINGS.book;
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" focusable="false"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className={(draw ? "ldp-emblem-draw " : "") + className}>
      {d}
    </svg>
  );
}

// The emblem in a phase-coloured tile.
export function EmblemTile({ id, size = 40, draw, className = "" }) {
  const ph = phaseOf(id);
  return (
    <span className={"inline-flex items-center justify-center rounded-lg shrink-0 border " + className}
      style={{ width: size, height: size, color: ph.ink, background: ph.soft, borderColor: ph.line }}>
      <Emblem id={id} size={Math.round(size * 0.66)} draw={draw} />
    </span>
  );
}
