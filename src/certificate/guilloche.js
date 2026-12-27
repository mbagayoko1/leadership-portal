// Guilloche drawings for the certificate (prompts/certificate-design.md, 1.3):
// a rosette whose shape comes from the certificate ID, and a faint field of
// crossing waves behind the text. Pure functions returning SVG path data, in
// millimetres, so the same ID always draws the same rosette on screen and in print.

// FNV-1a: a small, stable 32-bit hash of a string.
export function hash(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return h >>> 0;
}
// Mulberry32: a seeded pseudo-random generator (0 <= x < 1).
function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const f = n => Math.round(n * 100) / 100;

// One closed wave ring: radius mid + amp × sin(k·t + phase), gently swelled
// by a slower wave (m lobes), centred on (cx, cy).
function waveRing(mid, amp, k, m, swell, phase, cx, cy) {
  const steps = Math.max(360, k * 24);
  let p = "";
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const r = mid + amp * Math.sin(k * t + phase) * (1 - swell + swell * Math.cos(m * t));
    p += (i ? "L" : "M") + f(cx + r * Math.cos(t)) + " " + f(cy + r * Math.sin(t));
  }
  return p + "Z";
}

// The rosette: three bands of interlaced curves, from the outside in. Returns
// [{ d, w, o }] (path data, stroke width in mm, opacity), centred in a
// size × size box.
export function rosette(seed, size = 56) {
  const rand = rng(hash(String(seed)));
  const c = size / 2, out = [];
  // Many thin copies of one wave ring, each shifted a little, cross each other
  // and make the fine net seen on banknotes. Each band's waves come from the ID.
  const bands = [
    { mid: c * 0.83, amp: c * 0.14, w: 0.12, o: 0.85 },
    { mid: c * 0.6, amp: c * 0.1, w: 0.12, o: 0.75 },
    { mid: c * 0.44, amp: c * 0.05, w: 0.14, o: 0.6 }
  ];
  bands.forEach(b => {
    const k = 10 + Math.floor(rand() * 15);         // 10 to 24 waves
    const m = 3 + Math.floor(rand() * 5);           // 3 to 7 swells
    const swell = 0.15 + rand() * 0.3;
    const copies = 7 + Math.floor(rand() * 5);      // 7 to 11 shifted copies
    const ph0 = rand() * Math.PI * 2;
    for (let j = 0; j < copies; j++) out.push({ d: waveRing(b.mid, b.amp, k, m, swell, ph0 + (j * Math.PI * 2) / copies, c, c), w: b.w, o: b.o });
  });
  return out;
}

// A field of crossing waves across a w × h page, for the faint background.
export function field(seed, w = 297, h = 210) {
  const rand = rng(hash("field:" + seed));
  const lines = [], amp = 3 + rand() * 2, len = 38 + rand() * 20, ph = rand() * Math.PI * 2;
  for (let y = -6; y <= h + 6; y += 4.2) {
    for (const dir of [1, -1]) {
      let p = "";
      for (let x = 0; x <= w; x += 3) p += (x ? "L" : "M") + f(x) + " " + f(y + dir * amp * Math.sin((x / len) * Math.PI * 2 + ph + y / 11));
      lines.push(p);
    }
  }
  return lines;
}
