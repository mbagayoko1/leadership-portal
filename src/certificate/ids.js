// Certificate IDs (prompts/certificate-design.md, section 1.4).
// Format: KUMA-YYYY-MOD-NNNNN-C, where C is a Luhn mod 36 check character over
// the characters before it (hyphens ignored), so most typing mistakes are caught.
// Samples keep the word SAMPLE in place of the number and check character.
const ALPHA = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const N = ALPHA.length;

// Luhn mod N check character for a string of ALPHA characters.
export function checkChar(body) {
  const s = body.replace(/-/g, "").toUpperCase();
  let factor = 2, sum = 0;
  for (let i = s.length - 1; i >= 0; i--) {
    const cp = ALPHA.indexOf(s[i]);
    if (cp < 0) return null;
    let add = factor * cp;
    factor = factor === 2 ? 1 : 2;
    add = Math.floor(add / N) + (add % N);
    sum += add;
  }
  return ALPHA[(N - (sum % N)) % N];
}

const code = mod => String(mod).toUpperCase();

// A real certificate ID: makeId(2026, "m3", 17) -> "KUMA-2026-M3-00017-C".
export function makeId(year, mod, n) {
  const body = "KUMA-" + year + "-" + code(mod) + "-" + String(n).padStart(5, "0");
  return body + "-" + checkChar(body);
}
// The sample ID shown in the catalogue: "KUMA-2026-M3-SAMPLE".
export const sampleId = (year, mod) => "KUMA-" + year + "-" + code(mod) + "-SAMPLE";

// Cleans what a person typed or scanned: upper case, no spaces.
export const normaliseId = id => String(id || "").trim().toUpperCase().replace(/\s+/g, "");

// "sample" | "valid" (well formed, check character right) | "invalid".
export function checkId(raw) {
  const id = normaliseId(raw);
  if (/^KUMA-\d{4}-[A-Z0-9]{1,5}-SAMPLE$/.test(id)) return "sample";
  const m = id.match(/^(KUMA-\d{4}-[A-Z0-9]{1,5}-\d{5})-([0-9A-Z])$/);
  return m && checkChar(m[1]) === m[2] ? "valid" : "invalid";
}
