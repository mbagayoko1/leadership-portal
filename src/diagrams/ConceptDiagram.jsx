// Draws the diagram of one key concept (specs in ./specs.js, plan in
// prompts/module-diagrams.md). Built in HTML and CSS so the text stays real
// text: readable on a phone, translated with the interface, read by screen
// readers. SVG is used only for shapes (arrows, rings, links), hidden from
// screen readers. Loaded lazily with the module guides.
import { useId } from "react";
import { ArrowRight, Repeat } from "lucide-react";
import { DIAGRAMS } from "./specs.js";
import { pick } from "./lang.js";

const SM_COLS = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-4" };
const wrap = "[overflow-wrap:anywhere] hyphens-auto";

// lang attribute only when it differs from the page language.
const L = (want, lang) => (want && want !== lang ? { lang: want } : {});

function Arrow() {
  return (
    <span aria-hidden="true" className="flex items-center justify-center text-gray-400 shrink-0">
      <ArrowRight className="w-4 h-4 rotate-90 sm:rotate-0" />
    </span>
  );
}

function Tag({ children }) {
  return <span className="inline-block mt-1.5 text-xs font-semibold text-orange-700 bg-orange-50 border border-orange-200 rounded px-1.5 py-0.5">{children}</span>;
}

function Box({ hi, className = "", children }) {
  return (
    <div className={"rounded-lg border bg-white px-3 py-2.5 " + (hi ? "border-orange-600 ring-1 ring-orange-600 " : "border-gray-200 ") + className}>
      {children}
    </div>
  );
}

const Title = ({ children, hi, ...rest }) => <p {...rest} className={"text-sm font-semibold leading-snug " + wrap + " " + (hi ? "text-orange-700" : "text-purple-700")}>{children}</p>;
const Desc = ({ children, ...rest }) => <p {...rest} className={"text-[13px] leading-snug text-gray-600 mt-0.5 " + wrap}>{children}</p>;
const Axis = ({ children, className = "" }) => <p className={"text-xs font-semibold text-yellow-700 leading-tight " + wrap + " " + className}>{children}</p>;

function Grid({ s, l }) {
  const axes = s.cols && s.rows;
  const cell = (c, i) => (
    <Box key={i} hi={s.highlight === i} className={axes ? "" : "text-center"}>
      <Title hi={s.highlight === i}>{pick(c.t, l)}</Title>
      {c.d && <Desc>{pick(c.d, l)}</Desc>}
      {s.highlight === i && s.tag && <Tag>{pick(s.tag, l)}</Tag>}
    </Box>
  );
  if (!axes) return <div className="grid grid-cols-2 gap-1.5">{s.cells.map(cell)}</div>;
  return (
    <div className="grid grid-cols-2 sm:grid-cols-[minmax(5.5rem,9rem)_1fr_1fr] gap-1.5">
      <div className="hidden sm:block" />
      {s.cols.map((c, i) => <Axis key={i} className="text-center self-end pb-0.5">{pick(c, l)}</Axis>)}
      {s.rows.map((r, ri) => [
        <Axis key={"r" + ri} className="col-span-2 sm:col-span-1 sm:self-center sm:text-right sm:pr-1 pt-1 sm:pt-0">{pick(r, l)}</Axis>,
        cell(s.cells[ri * 2], ri * 2),
        cell(s.cells[ri * 2 + 1], ri * 2 + 1),
      ])}
    </div>
  );
}

function Flow({ s, l }) {
  const n = s.steps.length;
  const box = (st, i) => (
    <Box hi={s.highlight === i} className="h-full">
      <div className="flex gap-2.5 items-start">
        {st.k && <span aria-hidden="true" className={"shrink-0 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center text-white " + (s.highlight === i ? "bg-orange-600" : "bg-purple-700")}>{st.k}</span>}
        <div className="min-w-0">
          <Title hi={s.highlight === i}>{pick(st.t, l)}</Title>
          {st.d && <Desc>{pick(st.d, l)}</Desc>}
          {s.highlight === i && s.tag && <Tag>{pick(s.tag, l)}</Tag>}
        </div>
      </div>
    </Box>
  );
  // Eight steps (Kotter): a numbered grid; the numbers carry the order.
  const list = n > 5
    ? <ol className="grid gap-1.5 sm:grid-cols-2 md:grid-cols-4">{s.steps.map((st, i) => <li key={i}>{box(st, i)}</li>)}</ol>
    : (
      <ol className="flex flex-col sm:flex-row gap-1.5 sm:items-stretch">
        {s.steps.map((st, i) => (
          <li key={i} className="flex flex-col sm:flex-row gap-1.5 sm:flex-1 min-w-0">
            <div className="sm:flex-1 min-w-0">{box(st, i)}</div>
            {i < n - 1 && <Arrow />}
          </li>
        ))}
      </ol>
    );
  return (
    <>
      {list}
      {s.loop && <p className="mt-2 flex items-center justify-center gap-1.5 text-[13px] font-semibold text-gray-600"><Repeat className="w-4 h-4 text-yellow-600" aria-hidden="true" />{pick(s.loop, l)}</p>}
    </>
  );
}

function Layers({ s, l }) {
  const n = s.items.length;
  const width = i => s.shape === "pyramid" ? 40 + (60 * i) / Math.max(1, n - 1)
    : s.shape === "funnel" ? 100 - (50 * i) / Math.max(1, n - 1)
    : s.shape === "iceberg" ? (i === 0 ? 55 : 75 + (25 * (i - 1)) / Math.max(1, n - 2)) : 100;
  const band = (it, i) => {
    const hi = s.highlight === i, under = s.shape === "iceberg" && i > 0;
    return (
      <li key={i} style={{ width: width(i) + "%" }} className={"mx-auto min-w-[9rem] max-w-full rounded-md border px-3 py-2 text-center " + (hi ? "border-orange-600 ring-1 ring-orange-600 bg-white" : under ? "border-blue-200 bg-blue-50" : i === 0 && s.shape !== "stack" ? "border-purple-700 bg-purple-700" : "border-gray-200 bg-white")}>
        <p className={"text-sm font-semibold leading-snug " + wrap + " " + (hi ? "text-orange-700" : i === 0 && s.shape !== "stack" && !under ? "text-white" : "text-purple-700")}>{pick(it.t, l)}</p>
        {it.d && <p className={"text-[13px] leading-snug mt-0.5 " + wrap + " " + (i === 0 && s.shape !== "stack" && !hi ? "text-purple-100" : "text-gray-600")}>{pick(it.d, l)}</p>}
      </li>
    );
  };
  if (s.shape === "iceberg") return (
    <ol className="space-y-1.5">
      {band(s.items[0], 0)}
      <li aria-hidden="true" className="relative py-1">
        <svg viewBox="0 0 200 8" preserveAspectRatio="none" className="w-full h-2 text-blue-400"><path d="M0 4 Q 12.5 0 25 4 T 50 4 T 75 4 T 100 4 T 125 4 T 150 4 T 175 4 T 200 4" fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" /></svg>
      </li>
      {s.water && <li className="text-center text-xs font-semibold text-blue-700 -mt-1">{pick(s.water, l)}</li>}
      {s.items.slice(1).map((it, i) => band(it, i + 1))}
    </ol>
  );
  return <ol className="space-y-1.5">{s.items.map(band)}</ol>;
}

function Rings({ s, l }) {
  const n = s.items.length, R = [40, 68, 96].slice(0, n);
  const fits = s.items.every(it => pick(it.t, l).length <= 9);
  const fill = i => (s.highlight === i ? "#B4235A" : ["#1C2541", "#45558A", "#9AA6CB"][i]);
  return (
    <div className="flex flex-col sm:flex-row items-center gap-4">
      <svg aria-hidden="true" viewBox="0 0 200 200" className="w-48 h-48 shrink-0">
        {R.map((r, i) => n - 1 - i).map(i => <circle key={i} cx="100" cy="100" r={R[i]} fill={fill(i)} stroke="#fff" strokeWidth="2" />)}
        {R.map((r, i) => (
          <text key={i} x="100" y={i === 0 ? 105 : 100 - (R[i] + R[i - 1]) / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill={i === 2 ? "#1C2541" : "#fff"} fontFamily="Public Sans, sans-serif">
            {fits ? pick(s.items[i].t, l) : i + 1}
          </text>
        ))}
      </svg>
      <ol className="space-y-2 min-w-0 flex-1">
        {s.items.map((it, i) => (
          <li key={i} className="flex gap-2.5 items-start">
            <span aria-hidden="true" className="mt-0.5 w-5 h-5 rounded-full shrink-0 text-[11px] font-bold text-white flex items-center justify-center" style={{ background: fill(i), color: i === 2 && s.highlight !== 2 ? "#1C2541" : "#fff" }}>{i + 1}</span>
            <div className="min-w-0"><Title hi={s.highlight === i}>{pick(it.t, l)}</Title>{it.d && <Desc>{pick(it.d, l)}</Desc>}</div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Venn({ s, l }) {
  if (s.sets.length === 3) return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 240 200" className="w-full max-w-[15rem]" role="presentation" aria-hidden="true">
        {[[90, 78], [150, 78], [120, 128]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="56" fill={["#45558A", "#2F7A5C", "#BC8A26"][i]} fillOpacity="0.18" stroke={["#45558A", "#2F7A5C", "#BC8A26"][i]} strokeWidth="1.5" />)}
        {[[72, 62], [168, 62], [120, 170]].map(([x, y], i) => <text key={i} x={x} y={y} textAnchor="middle" fontSize="14" fontWeight="600" fill="#1C2541" fontFamily="Public Sans, sans-serif">{pick(s.sets[i].t, l)}</text>)}
        <text x="120" y="102" textAnchor="middle" fontSize="14" fontWeight="700" fill="#941C4A" fontFamily="Public Sans, sans-serif">{pick(s.overlap, l)}</text>
      </svg>
      <ul className="sr-only">{s.sets.map((x, i) => <li key={i}>{pick(x.t, l)}</li>)}<li>{pick(s.overlap, l)}</li></ul>
    </div>
  );
  return (
    <div className="relative mx-auto max-w-md">
      <div aria-hidden="true" className="absolute inset-0 flex items-center">
        <div className="w-[60%] aspect-square rounded-full bg-blue-500/10 border-2 border-blue-500/50" />
        <div className="w-[60%] aspect-square rounded-full bg-yellow-500/10 border-2 border-yellow-500/60 -ml-[20%]" />
      </div>
      <div className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-1 min-h-[11rem] sm:min-h-0 sm:aspect-[5/3]">
        {[0, 1].map(i => (
          <div key={i} className={"px-2 " + (i ? "order-3 text-right pr-3 sm:pr-6" : "pl-3 sm:pl-6")}>
            <Title>{pick(s.sets[i].t, l)}</Title>
            {s.sets[i].d && <Desc>{pick(s.sets[i].d, l)}</Desc>}
          </div>
        ))}
        <p className="order-2 max-w-[6.5rem] text-center text-[13px] font-bold leading-tight text-orange-700 bg-white/85 rounded px-1.5 py-1">{pick(s.overlap, l)}</p>
      </div>
    </div>
  );
}

function Equation({ s, l }) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
      <div className="text-center min-w-0">
        <p className="flex flex-wrap justify-center items-center gap-x-1.5 gap-y-1 pb-2 border-b-2 border-purple-700">
          {s.top.map((x, i) => <span key={i} className="flex items-center gap-1.5">{i > 0 && <span aria-hidden="true" className="text-gray-400 font-bold">+</span>}<span className="text-sm font-semibold text-purple-700 bg-white border border-gray-200 rounded px-2 py-1">{pick(x, l)}</span></span>)}
        </p>
        <p className="pt-2"><span className="text-sm font-semibold text-orange-700 bg-orange-50 border border-orange-200 rounded px-2 py-1">{pick(s.bottom, l)}</span></p>
      </div>
      <p className="flex items-center gap-2"><span aria-hidden="true" className="text-xl font-bold text-gray-400">=</span><span className="text-base font-bold text-white bg-purple-700 rounded-lg px-3 py-1.5">{pick(s.result, l)}</span></p>
    </div>
  );
}

function Tiles({ s, l }) {
  return (
    <ul className={"grid grid-cols-2 gap-1.5 " + (SM_COLS[s.cols] || "sm:grid-cols-3")}>
      {s.items.map((it, i) => (
        <li key={i} className="rounded-lg border border-gray-200 border-t-[3px] border-t-purple-300 bg-white px-3 py-2.5">
          <Title>{pick(it.t, l)}</Title>
          {it.d && <Desc {...L(s.lang || s.dLang, l)}>{pick(it.d, l)}</Desc>}
        </li>
      ))}
    </ul>
  );
}

const ShapeIcon = ({ shape }) => shape === "tree"
  ? <svg aria-hidden="true" viewBox="0 0 48 32" className="w-12 h-8 mb-1 text-purple-400"><g fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M24 8v6M10 14h28M10 14v6M24 14v6M38 14v6" /></g><g fill="currentColor"><rect x="19" y="2" width="10" height="6" rx="1" /><rect x="5" y="20" width="10" height="6" rx="1" /><rect x="19" y="20" width="10" height="6" rx="1" /><rect x="33" y="20" width="10" height="6" rx="1" /></g></svg>
  : shape === "web"
    ? <svg aria-hidden="true" viewBox="0 0 48 32" className="w-12 h-8 mb-1 text-orange-400"><g fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 8L24 16L40 6M8 8L14 26L24 16L36 26L40 6M14 26L36 26" /></g><g fill="currentColor">{[[8, 8], [24, 16], [40, 6], [14, 26], [36, 26]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" />)}</g></svg>
    : null;

function Compare({ s, l }) {
  const side = (x, key) => {
    const hi = s.highlight === key;
    const items = x.items.map(v => pick(v, l));
    return (
      <div className={"flex-1 min-w-0 rounded-lg border px-3 py-3 " + (hi ? "border-orange-600 ring-1 ring-orange-600 bg-white" : key === "left" && s.highlight ? "border-gray-200 bg-gray-100" : "border-gray-200 bg-white")}>
        <ShapeIcon shape={x.shape} />
        <p className={"text-xs font-semibold mb-1 " + (hi ? "text-orange-700" : "text-yellow-700")}>{pick(x.h, l)}</p>
        {x.lang
          ? <ul className="flex flex-wrap gap-1.5" lang={x.lang !== l ? x.lang : undefined}>{items.map((v, i) => <li key={i} className="text-sm font-semibold text-purple-700 bg-purple-50 rounded px-2 py-0.5">{v}</li>)}</ul>
          : items.map((v, i) => i === 0
            ? <p key={i} className={"text-[15px] font-semibold leading-snug " + wrap + " " + (hi ? "text-gray-900" : "text-purple-700")}>{v}</p>
            : <Desc key={i}>{v}</Desc>)}
      </div>
    );
  };
  return (
    <div className="flex flex-col sm:flex-row items-stretch gap-1.5">
      {side(s.left, "left")}
      {s.mid ? <span className="self-center shrink-0 text-xs font-bold text-gray-500 bg-white border border-gray-200 rounded-full px-2.5 py-1">{pick(s.mid, l)}</span> : <Arrow />}
      {side(s.right, "right")}
    </div>
  );
}

function Scale({ s, l }) {
  const n = s.points.length;
  return (
    <div>
      <div className="flex justify-between text-xs font-semibold text-yellow-700 mb-1" aria-hidden="true">
        <span>{pick(s.ends[0], l)}</span><span>{pick(s.ends[1], l)}</span>
      </div>
      <div aria-hidden="true" className="relative h-3 mx-2 mb-2">
        <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-gradient-to-r from-gray-300 to-purple-700" />
        {s.points.map((_, i) => <span key={i} style={{ left: (100 * i) / (n - 1) + "%" }} className={"absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white " + (s.highlight === i ? "w-4 h-4 bg-orange-600" : "w-3 h-3 bg-purple-700")} />)}
      </div>
      <ol className={"grid gap-1.5 " + (SM_COLS[n] || "") + " grid-cols-1"}>
        {s.points.map((p, i) => (
          <li key={i}><Box hi={s.highlight === i}><Title hi={s.highlight === i} lang={l !== "fr" ? "fr" : undefined}>{pick(p.t, l)}</Title>{p.d && <Desc>{pick(p.d, l)}</Desc>}</Box></li>
        ))}
      </ol>
    </div>
  );
}

function Pairs({ s, l }) {
  const b = r => (typeof r.b === "string" ? [r.b, s.langB] : [pick(r.b, l), l]);
  if (s.head) return (
    <table className="w-full text-sm border-separate border-spacing-y-1">
      <thead><tr>{s.head.map((h, i) => <th key={i} scope="col" className="text-left text-xs font-semibold text-yellow-700 px-3 pb-0.5">{pick(h, l)}</th>)}</tr></thead>
      <tbody>{s.rows.map((r, i) => { const [bv, bl] = b(r); return (
        <tr key={i} className="bg-white">
          <td {...L(s.langA, l)} className="px-3 py-2 font-semibold text-purple-700 rounded-l-lg border border-r-0 border-gray-200">{r.a}</td>
          <td {...L(bl, l)} className="px-3 py-2 text-gray-700 rounded-r-lg border border-l-0 border-gray-200">{bv}</td>
        </tr>); })}</tbody>
    </table>
  );
  return (
    <ul className="grid gap-1.5 sm:grid-cols-3">
      {s.rows.map((r, i) => { const [bv, bl] = b(r); return (
        <li key={i} className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2.5">
          <span {...L(s.langA, l)} className="text-[15px] font-semibold text-purple-700">{r.a}</span>
          <span className="text-gray-400 font-bold" aria-hidden="true">≠</span>
          <span {...L(bl, l)} className="text-[15px] font-semibold text-orange-700">{bv}</span>
        </li>); })}
    </ul>
  );
}

function Syllables({ s, l, t }) {
  return (
    <ul className="grid gap-1.5 sm:grid-cols-3">
      {s.words.map((w, i) => (
        <li key={i} className="rounded-lg border border-gray-200 bg-white px-3 py-3 text-center">
          <span aria-hidden="true" className="inline-flex items-baseline gap-0.5" {...L(s.lang, l)}>
            {w.s.map((x, j) => <span key={j} className="flex items-baseline">{j > 0 && <span className="text-gray-300 px-px">·</span>}<span className={j === w.k ? "text-lg font-bold text-orange-700 uppercase" : "text-[15px] text-gray-600"}>{x}</span></span>)}
          </span>
          <span className="sr-only"><span {...L(s.lang, l)}>{w.s.join("")}</span>{t.dg.stressOn}<span {...L(s.lang, l)}>{w.s[w.k]}</span></span>
        </li>
      ))}
    </ul>
  );
}

function Linking({ s, l }) {
  return (
    <ul className="flex flex-wrap justify-center gap-2">
      {s.items.map((it, i) => (
        <li key={i} className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-center">
          <span className="inline-flex items-end text-lg font-semibold text-purple-700" {...L(s.lang, l)}>
            {it.w.map((w, j) => <span key={j} className="flex items-end">{j > 0 && <svg aria-hidden="true" viewBox="0 0 18 10" className="w-4 h-2.5 mb-0.5 text-orange-600"><path d="M1 2 Q9 12 17 2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>}{w}</span>)}
          </span>
          {it.say && <p className="mt-1 text-sm text-gray-600"><span aria-hidden="true">→ </span><span {...L(s.lang, l)} className="font-semibold text-orange-700">/{it.say}/</span></p>}
        </li>
      ))}
    </ul>
  );
}

function Wave({ s, l }) {
  return (
    <p className="flex flex-wrap items-center gap-1.5 leading-snug">
      {s.parts.map((p, i) => p.pause
        ? <span key={i} className="inline-flex items-center gap-1 text-xs font-semibold text-orange-700"><span aria-hidden="true" className="text-lg leading-none">/</span>{pick(s.pauseLabel, l)}</span>
        : <span key={i} className={"text-sm text-purple-700 bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 " + wrap}>{pick(p.s, l)}</span>)}
    </p>
  );
}

function Pitch({ s, l }) {
  return (
    <div className="space-y-2">
      {s.rows.map((r, i) => (
        <div key={i} className="flex items-end gap-3 rounded-lg border border-gray-200 bg-white px-3 py-2">
          <span className="w-16 shrink-0 text-xs font-semibold text-yellow-700 self-center">{pick(r.label, l)}</span>
          <span className="flex items-end gap-2 flex-wrap border-b border-dashed border-gray-300 pb-1 min-w-0">
            {pick(r.words, l).map(([w, lv], j) => <span key={j} style={{ marginBottom: lv * 10 + "px" }} className={"text-[15px] font-semibold " + (lv === 2 ? "text-orange-700" : "text-purple-700")}>{w}</span>)}
          </span>
        </div>
      ))}
    </div>
  );
}

function Pillars({ s, l }) {
  return (
    <div>
      <p className="mx-auto text-center text-sm font-semibold text-white bg-purple-700 px-6 pt-3 pb-2" style={{ clipPath: "polygon(8% 0, 92% 0, 100% 100%, 0 100%)" }}>{pick(s.roof, l)}</p>
      <ul className={"grid grid-cols-1 gap-1.5 mx-2 my-1.5 " + (SM_COLS[s.items.length] || "")}>
        {s.items.map((it, i) => (
          <li key={i} className="rounded-sm border-x-4 border-purple-200 bg-white px-3 py-3 text-center sm:min-h-[6.5rem]">
            <Title>{pick(it.t, l)}</Title>{it.d && <Desc>{pick(it.d, l)}</Desc>}
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="h-2 bg-purple-700 rounded-sm" />
    </div>
  );
}

const DRAW = { grid: Grid, flow: Flow, layers: Layers, rings: Rings, venn: Venn, equation: Equation, tiles: Tiles, compare: Compare, scale: Scale, pairs: Pairs, syllables: Syllables, linking: Linking, wave: Wave, pitch: Pitch, pillars: Pillars };

export const diagramCount = ids => ids.reduce((n, id) => n + Object.keys(DIAGRAMS[id] || {}).length, 0);

export default function ConceptDiagram({ mod, index, lang, t, src }) {
  const s = (DIAGRAMS[mod] || {})["c" + index];
  const uid = useId();
  if (!s || !DRAW[s.type]) return null;
  const D = DRAW[s.type];
  return (
    <figure aria-labelledby={uid + "t"} aria-describedby={uid + "d"} className="ldp-diagram my-3 rounded-xl border border-gray-200 bg-gray-50 p-3 sm:p-4">
      <p id={uid + "t"} className="sr-only">{t.dg.label}{t.mg.c}{pick(s.title, lang)}</p>
      <p id={uid + "d"} className="sr-only">{pick(s.desc, lang)}</p>
      <D s={s} l={lang} t={t} />
      {s.notes && <ul className="mt-2.5 space-y-0.5">{s.notes.map((x, i) => <li key={i} className="text-[13px] text-gray-600 flex gap-1.5"><span aria-hidden="true" className="text-yellow-600">•</span>{pick(x, lang)}</li>)}</ul>}
      {s.foot && <p className="mt-2.5 text-[13px] text-gray-600 text-center">{pick(s.foot, lang)}</p>}
      <figcaption className="mt-2.5 pt-2 border-t border-gray-200 text-xs text-gray-500">{src ? t.dg.after(src) : t.dg.own}</figcaption>
    </figure>
  );
}
