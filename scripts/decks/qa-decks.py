#!/usr/bin/env python3
"""Quality checks for the phase decks in .decks-build/out (prompts/presentation-qa.md).

Run after `npm run decks` and `node scripts/decks/expect.mjs`:
    python3 scripts/decks/qa-decks.py [label]
Needs python-pptx. Prints a summary table per deck and writes the details to
.decks-build/qa-<label>.json. Text heights use the generator's own metrics,
so "overflow" means a box the generator sized too small for its text.
"""
import json, re, sys
from collections import Counter, defaultdict
from pathlib import Path
from pptx import Presentation
from pptx.enum.shapes import MSO_SHAPE_TYPE, PP_PLACEHOLDER

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / ".decks-build" / "out"
EMU = 914400
W, H, BOTTOM = 13.333, 7.5, 6.72
EM = {"Public Sans": 0.46, "Newsreader": 0.47, "Courier New": 0.61}
A = "{http://schemas.openxmlformats.org/drawingml/2006/main}"
LIGHT = {"overview", "outcomes", "concept", "example", "steps", "vocab", "practice", "template", "self"}

EN_WORDS = re.compile(r"\b(the|and|with|your|what|when|which|step|steps|watch out|first attempt|stronger version)\b", re.I)
FR_WORDS = re.compile(r"\b(le|la|les|des|vous|votre|avec|étape|étapes|qui|pour)\b", re.I)


def inch(v):
    return (v or 0) / EMU


def luminance(hex6):
    def ch(c):
        c = int(c, 16) / 255
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = hex6[0:2], hex6[2:4], hex6[4:6]
    return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b)


def contrast(a, b):
    la, lb = sorted([luminance(a), luminance(b)], reverse=True)
    return (la + 0.05) / (lb + 0.05)


def norm(s):
    s = s.replace("\u00a0", " ").replace("\u202f", " ").replace("\u2019", "'").replace("\u2018", "'").replace("\u201c", '"').replace("\u201d", '"')
    return re.sub(r"\s+", " ", s).strip()


def solid(el):
    """The srgb colour of the first solidFill under el, if any."""
    if el is None:
        return None
    c = el.find(f".//{A}solidFill/{A}srgbClr")
    return c.get("val").upper() if c is not None else None


def para_info(shape):
    """[(text, size, font, bold, colour, space_after_in)] per paragraph."""
    out = []
    for p in shape.text_frame.paragraphs:
        runs = p.runs
        txt = "".join(r.text for r in runs)
        size, font, bold, col = 18.0, "Public Sans", False, None
        for r in runs:
            if r.font.size:
                size = r.font.size.pt
            if r.font.name:
                font = r.font.name
            bold = bold or bool(r.font.bold)
            col = col or solid(r._r.find(f"{A}rPr"))
            break
        spc = p._p.find(f"{A}pPr/{A}spcAft/{A}spcPts")
        after = int(spc.get("val")) / 100 / 72 if spc is not None else 0
        out.append((txt, size, font, bold, col, after, [(r.text, r.font.size.pt if r.font.size else size) for r in runs]))
    return out


def lines(text, size, width, font):
    per = max(1, int(width / (size * EM.get(font, 0.5) / 72)))
    n = 0
    for part in text.split("\n"):
        line, count = 0, 1
        for w in part.split():
            ln = len(w) + (1 if line else 0)
            if line + ln > per and line:
                count += 1
                line = len(w)
            else:
                line += ln
        n += count
    return n


def text_height(info, width):
    # Space after a paragraph only counts between paragraphs.
    return sum(lines(t, s, width, f) * s * 1.22 / 72 + (a if k < len(info) - 1 else 0) for k, (t, s, f, _b, _c, a, _r) in enumerate(info))


def bg_of(slide):
    try:
        if not slide.follow_master_background and slide.background.fill.type == 1:
            return str(slide.background.fill.fore_color.rgb)
    except Exception:
        pass
    c = solid(slide.slide_layout.background._cSld.bg) if slide.slide_layout.background is not None else None
    return c or "FFFFFF"


def check(deck, expect, readings):
    prs = Presentation(OUT / f"kuma-phase-{deck}.pptx")
    meta = json.loads((OUT / f"kuma-phase-{deck}.json").read_text())
    kinds = meta["kinds"]
    lang = deck.split("-")[1]
    F = defaultdict(list)  # check -> [(slide, detail)]
    titles = defaultdict(Counter)
    radii = Counter()
    big = []

    for i, slide in enumerate(prs.slides, 1):
        kind = kinds[i - 1] if i - 1 < len(kinds) else "?"
        bg = bg_of(slide)
        shapes = list(slide.shapes)
        has_title = any(s.is_placeholder and s.placeholder_format.type in (PP_PLACEHOLDER.TITLE, PP_PLACEHOLDER.CENTER_TITLE) for s in shapes)
        if not has_title:
            F["untitled"].append((i, kind))
        boxes, title_bottom, content_bottom = [], None, 0
        fills = []  # (x, y, w, h, colour) of filled shapes without text, in z-order
        for s in shapes:
            x, y, w, h = inch(s.left), inch(s.top), inch(s.width), inch(s.height)
            name = s.name or ""
            if x < -0.01 or y < -0.01 or x + w > W + 0.01 or y + h > H + 0.01:
                F["off-slide"].append((i, name))
            caption = y >= 6.85 or name.startswith("Caption")
            if s.shape_type == MSO_SHAPE_TYPE.PICTURE:
                d = s._element.find(".//{http://schemas.openxmlformats.org/presentationml/2006/main}cNvPr").get("descr") or ""
                if not d.strip() or d.endswith(".png") or "/" in d:
                    F["alt text"].append((i, d or "(none)"))
                boxes.append(("pic", x, y, w, h))
                content_bottom = max(content_bottom, y + h) if not caption else content_bottom
                continue
            if s.shape_type == MSO_SHAPE_TYPE.AUTO_SHAPE and not (s.has_text_frame and s.text_frame.text.strip()):
                prst = s._element.find(f".//{A}prstGeom")
                if prst is not None and prst.get("prst") == "roundRect":
                    gd = s._element.find(f".//{A}prstGeom/{A}avLst/{A}gd")
                    adj = int(gd.get("fmla").split()[1]) if gd is not None else 16667
                    radii[f"{adj / 100000 * min(w, h):.2f}in"] += 1
                col = solid(s._element.find(".//{http://schemas.openxmlformats.org/presentationml/2006/main}spPr"))
                if col:
                    fills.append((x, y, w, h, col))
                if not caption and h > 0.05:
                    content_bottom = max(content_bottom, y + h)
                    if y + h > BOTTOM + 0.02 and kind in LIGHT:
                        F["into footer"].append((i, f"shape ends at {y + h:.2f}in"))
                continue
            if not s.has_text_frame or not s.text_frame.text.strip():
                continue
            info = para_info(s)
            bp = s.text_frame._txBody.find(f"{A}bodyPr")
            li = int(bp.get("lIns", 91440)) / EMU if bp is not None else 0.1
            ri = int(bp.get("rIns", 91440)) / EMU if bp is not None else 0.1
            iw = w - li - ri
            est = text_height(info, iw)
            is_title = s.is_placeholder and s.placeholder_format.type in (PP_PLACEHOLDER.TITLE, PP_PLACEHOLDER.CENTER_TITLE)
            if not is_title and not has_title and kind in LIGHT and abs(y - 0.45) < 0.05 and title_bottom is None:
                is_title = True
            if is_title:
                title_bottom = y + est
                titles[kind][(round(x, 2), round(y, 2), info[0][1])] += 1
                if info[0][0].rstrip().endswith("."):
                    F["title full stop"].append((i, info[0][0][:60]))
            elif not caption:
                content_bottom = max(content_bottom, y + min(est, h) if h else y + est)
                if y + min(est, h) > BOTTOM + 0.02 and kind in LIGHT:
                    F["into footer"].append((i, f"{info[0][0][:40]!r} ends at {y + min(est, h):.2f}in"))
            if est > h + 0.03 and h > 0:
                F["overflow"].append((i, f"{info[0][0][:50]!r} needs {est:.2f}in, box {h:.2f}in"))
            for t, size, font, bold, col, _a, rs in info:
                for rt, rsz in rs:
                    if rt.strip() and rsz < 10:
                        F["text < 10pt"].append((i, f"{rsz}pt {rt[:40]!r}"))
                    elif rt.strip() and rsz < 14 and not caption:
                        F["text < 14pt"].append((i, f"{rsz}pt {rt[:40]!r}"))
                for word in t.split():
                    if len(word) * size * EM.get(font, 0.5) / 72 > iw + 0.01:
                        F["word split"].append((i, word))
                if "  " in t:
                    F["double space"].append((i, t[:50]))
                plain = norm(t)
                if lang == "en" and re.search(r"[\"']", t) and font != "Courier New":
                    F["straight quotes"].append((i, t[:50]))
                if name.startswith("Caption"):
                    pass  # credits name their sources, often English book titles
                elif lang == "fr":
                    if re.search(r" [:;?!»]", t) or re.search(r"[A-Za-zÀ-ÿ0-9)][;?!»]", t) or re.search(r"« ", t) or re.search(r"«[A-Za-zÀ-ÿ]", t):
                        F["french spacing"].append((i, t[:60]))
                    if EN_WORDS.search(plain) and not any(r and r in plain for r in readings):
                        F["english in fr"].append((i, EN_WORDS.search(plain).group(0) + ": " + plain[:50]))
                elif FR_WORDS.search(plain) and not any(r and r in plain for r in readings):
                    F["french in en"].append((i, FR_WORDS.search(plain).group(0) + ": " + plain[:50]))
                # Contrast against the filled shape under the text, or the slide background.
                under = bg
                cx, cy = x + w / 2, y + min(0.1, h / 2)
                for fx, fy, fw, fh, fc in fills:
                    if fx <= cx <= fx + fw and fy <= cy <= fy + fh:
                        under = fc
                if col:
                    need = 3.0 if size >= 18 and bold or size >= 24 else 4.5
                    r = contrast(col, under)
                    if r < need:
                        F["contrast"].append((i, f"{col} on {under} = {r:.2f} ({t[:30]!r})"))
            boxes.append(("text", x, y, w, min(h, est) if h else est))
            if x < 0.5 - 0.01 or x + w > W - 0.5 + 0.01 or (y < 0.4 and not caption):
                if kind not in ("cover", "closing", "divider"):
                    F["edge < 0.5in"].append((i, info[0][0][:40]))
        # Overlaps between text boxes, and between text and pictures.
        for a in range(len(boxes)):
            for b in range(a + 1, len(boxes)):
                ka, xa, ya, wa, ha = boxes[a]
                kb, xb, yb, wb, hb = boxes[b]
                ox = min(xa + wa, xb + wb) - max(xa, xb)
                oy = min(ya + ha, yb + hb) - max(ya, yb)
                if ox > 0.05 and oy > 0.05 and not (ka == kb == "pic"):
                    small = min(wa * ha, wb * hb)
                    if ox * oy > 0.5 * small and small < 0.5:  # a number inside its circle etc.
                        continue
                    F["overlap"].append((i, f"{ka}@{xa:.1f},{ya:.1f} / {kb}@{xb:.1f},{yb:.1f}"))
        if kind in LIGHT and title_bottom:
            area = BOTTOM - title_bottom
            empty = max(0.0, BOTTOM - content_bottom) / area if area > 0 else 0
            if empty > 0.30:
                F["empty > 30%"].append((i, f"{kind} {empty:.0%}"))
            big.append(empty)

    for d in meta.get("diagrams", []):
        if d["pt"] < 12:
            F["diagram text < 12pt"].append((d["slide"], f'{d["id"]} {d["pt"]:.1f}pt'))

    # Consistency: each slide type should use one title position and size.
    for kind, c in titles.items():
        if len(c) > 1:
            F["title drift"].append((0, f"{kind}: {dict(c)}"))
    if len(radii) > 1:
        F["radius drift"].append((0, dict(radii)))

    # Content: every expected string present.
    allt = norm(" \n ".join(sh.text_frame.text for sl in prs.slides for sh in sl.shapes if sh.has_text_frame))
    for k, v in expect:
        if norm(v) not in allt:
            F["missing content"].append((0, k))
    return len(prs.slides), F, (sum(big) / len(big) if big else 0)


def main():
    label = sys.argv[1] if len(sys.argv) > 1 else "latest"
    expect = json.loads((ROOT / ".decks-build" / "expect.json").read_text())
    checks = ["missing content", "overflow", "into footer", "off-slide", "text < 10pt", "text < 14pt", "word split", "edge < 0.5in", "overlap",
              "empty > 30%", "diagram text < 12pt", "untitled", "alt text", "contrast", "title drift", "radius drift",
              "straight quotes", "french spacing", "double space", "title full stop", "english in fr", "french in en"]
    report, rows = {}, []
    for deck in ["1-en", "1-fr", "2-en", "2-fr", "3-en", "3-fr", "4-en", "4-fr"]:
        readings = [norm(v) for k, v in expect[deck] if ":rd" in k]
        n, F, avg = check(deck, expect[deck], readings)
        report[deck] = {"slides": n, "avg_empty": avg, **{k: F.get(k, []) for k in checks}}
        rows.append((deck, n, avg, [len(F.get(k, [])) for k in checks]))
    short = ["miss", "ovfl", "foot", "off", "<10", "<14", "split", "edge", "olap", "empty", "dgm", "untit", "alt", "contr", "tdrift", "rdrift", "quot", "frsp", "dbl", "stop", "en/fr", "fr/en"]
    print(f"{'deck':6} {'sl':>3} {'avgE':>5} " + " ".join(f"{s:>6}" for s in short))
    tot = [0] * len(checks)
    for deck, n, avg, cnt in rows:
        tot = [a + b for a, b in zip(tot, cnt)]
        print(f"{deck:6} {n:>3} {avg:>5.0%} " + " ".join(f"{c:>6}" for c in cnt))
    print(f"{'total':6} {sum(r[1] for r in rows):>3} {'':>5} " + " ".join(f"{c:>6}" for c in tot))
    (ROOT / ".decks-build" / f"qa-{label}.json").write_text(json.dumps(report, ensure_ascii=False, indent=1))
    print(f"details: .decks-build/qa-{label}.json")


if __name__ == "__main__":
    main()
