// Fits the learner's name on the certificate (prompts/certificate-design.md, 1.2).
// Sizes are in the certificate's own unit (cqw: 1% of the page width), and
// `measure(text)` returns the width of `text` at size 1 in the same unit, so
// the function stays testable without a browser.

// Returns { size, lines }: one line at the largest size up to `max` that fits
// `maxWidth`; below `min`, two lines split at the space nearest the middle.
export function fitName(name, measure, { maxWidth = 70, max = 5.4, min = 3.2 } = {}) {
  const text = String(name || "").trim().replace(/\s+/g, " ");
  const one = Math.min(max, maxWidth / Math.max(measure(text), 0.001));
  // Fits on one line, or one long word that can't be split: keep one line.
  if (one >= min || !text.includes(" ")) return { size: one, lines: [text] };
  const spaces = [...text.matchAll(/ /g)].map(m => m.index);
  const mid = text.length / 2;
  const at = spaces.reduce((a, b) => (Math.abs(b - mid) < Math.abs(a - mid) ? b : a));
  const lines = [text.slice(0, at), text.slice(at + 1)];
  const two = Math.min(max, maxWidth / Math.max(...lines.map(measure)));
  return { size: Math.max(two, min), lines };
}

// Browser measure for a CSS font at a page width of `pageWidthPx` pixels.
export function canvasMeasure(font, pageWidthPx = 1000) {
  const ctx = document.createElement("canvas").getContext("2d");
  return text => {
    const px = pageWidthPx / 100;              // 1 cqw in pixels
    ctx.font = font.replace("{px}", px * 100 + "px");
    return (ctx.measureText(text).width / 100 / px) * 1.03;
  };
}
