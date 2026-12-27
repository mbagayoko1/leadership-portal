// The Kuma Institute mark, "the speaker": a standing figure (the stem of the K)
// whose voice travels out in two arcs (the arms of the K). Original drawing;
// the same paths as brand/kuma-mark.svg. tone="dark" is for dark backgrounds.
const TONES = {
  light: { stem: "#1C2541", inner: "#B4235A", outer: "#BC8A26" },
  dark: { stem: "#FFFFFF", inner: "#E58AA8", outer: "#E3BF63" }
};

export default function KumaMark({ size = 28, tone = "light", className = "", title }) {
  const c = TONES[tone] || TONES.light;
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : "true"} aria-label={title}>
      <line x1="14" y1="10" x2="14" y2="54" stroke={c.stem} strokeWidth="7" strokeLinecap="round" />
      <g fill="none" strokeWidth="6" strokeLinecap="round">
        <path d="M26.34 18.41A15 15 0 0 1 33.59 25.66M33.59 38.34A15 15 0 0 1 26.34 45.59" stroke={c.inner} />
        <path d="M30.99 8.44A26 26 0 0 1 43.56 21.01M43.56 42.99A26 26 0 0 1 30.99 55.56" stroke={c.outer} />
      </g>
    </svg>
  );
}
