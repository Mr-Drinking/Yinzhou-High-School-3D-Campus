#!/usr/bin/env python3
"""Subset local system Sarasa UI SC fonts into compact WOFF2 bundles under vendor/.

Scans src/index.template.html, src/07_app.js (all UI / POI strings) and src/04_campus.js
(all 3D canvas lettering) so every visible glyph is present with zero missing characters.
"""
import glob
import os
import re
import sys
from fontTools.subset import Options, Subsetter, save_font
from fontTools.ttLib import TTFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONT_DIRS = [
    r"C:\Windows\Fonts",
    os.path.expandvars(r"%LOCALAPPDATA%\Microsoft\Windows\Fonts"),
]


def find_font(pattern):
    for d in FONT_DIRS:
        if not os.path.isdir(d):
            continue
        hits = sorted(glob.glob(os.path.join(d, pattern)))
        if hits:
            return hits[-1]
    raise FileNotFoundError(f"Could not find system font matching {pattern} in {FONT_DIRS}")


JS_TOKENS = re.compile(r"('(?:\\.|[^'\\\n])*'|\"(?:\\.|[^\"\\\n])*\"|`(?:\\.|[^`\\])*`)|//[^\n]*|/\*.*?\*/", re.S)
CJK = re.compile(r"[　-〿㐀-䶿一-鿿＀-￯]")


def strip_comments(text):
    # an apostrophe in a comment ("station's") would pair up with the next real quote and hide every string after it
    return JS_TOKENS.sub(lambda m: m.group(1) or " ", text)


def extract_strings(text):
    text = strip_comments(text)
    out = set(CJK.findall(text))                    # every CJK character outside comments, even where quotes pair up wrongly
    for m in re.findall(r"'([^'\\]*(?:\\.[^'\\]*)*)'|\"([^\"\\]*(?:\\.[^\"\\]*)*)\"|`([^`\\]*(?:\\.[^`\\]*)*)`", text):
        for ch in (m[0] or m[1] or m[2]):
            if ord(ch) >= 0x20:
                out.add(ch)
    return out


def collect_chars():
    base = {chr(cp) for cp in range(0x20, 0x7F)}
    base.update("·—–…‘’“”《》「」『』【】（）()、，。：；！？°×♥©±•・")

    vis = set(base)
    html = open(os.path.join(ROOT, "src", "index.template.html"), encoding="utf-8").read()
    body = html.split("<body>", 1)[1].split("<!--__THREE__-->")[0]
    for ch in re.sub(r"<[^>]+>", " ", body):
        if ord(ch) >= 0x20:
            vis.add(ch)
    for m in re.findall(r'(?:title|aria-label)="([^"]+)"|<title>([^<]+)</title>', html):
        for ch in (m[0] or m[1]):
            if ord(ch) >= 0x20:
                vis.add(ch)

    app_js = open(os.path.join(ROOT, "src", "07_app.js"), encoding="utf-8").read()
    vis.update(extract_strings(app_js))

    camp_js = open(os.path.join(ROOT, "src", "04_campus.js"), encoding="utf-8").read()
    let_sec = camp_js[camp_js.find("function buildLettering"):]
    let_chars = extract_strings(let_sec)
    vis.update(let_chars)

    bold = set(base) | let_chars
    return "".join(sorted(vis)), "".join(sorted(bold))


def subset_woff2(src_path, dst_path, text):
    opts = Options()
    opts.flavor = "woff2"
    opts.layout_features = ["kern", "liga", "calt", "case", "tnum", "pnum", "chws", "halt", "palt", "vchw", "vhal"]
    opts.hinting = False
    font = TTFont(src_path)
    cmap = font.getBestCmap()
    missing = [ch for ch in text if ord(ch) not in cmap]
    if missing:
        raise RuntimeError(f"Missing glyphs in {src_path}: {missing}")
    sub = Subsetter(options=opts)
    sub.populate(text=text)
    sub.subset(font)
    # Strip reserved bit 6 (OVERLAP_SIMPLE) from non-initial glyf point flags so Chrome/Safari OTS accepts all glyphs cleanly
    glyf = font["glyf"]
    for gname in font.getGlyphOrder():
        g = glyf[gname]
        if g.numberOfContours > 0:
            g.expand(glyf)
            if hasattr(g, "flags") and len(g.flags) > 1:
                for i in range(1, len(g.flags)):
                    g.flags[i] &= ~0x40
    os.makedirs(os.path.dirname(dst_path), exist_ok=True)
    save_font(font, dst_path, opts)
    font.close()
    hdr = open(dst_path, "rb").read(4)
    assert hdr == b"wOF2", f"Expected WOFF2 header, got {hdr!r}"
    print(f"{os.path.relpath(dst_path, ROOT)}: {len(text)} chars -> {os.path.getsize(dst_path) / 1024:.1f} KB WOFF2 (from {os.path.basename(src_path)})")


def main():
    reg_src = find_font("SarasaUi*SC-Regular*.ttf")
    bold_src = find_font("SarasaUi*SC-Bold_*.ttf")
    text_reg, text_bold = collect_chars()
    subset_woff2(reg_src, os.path.join(ROOT, "vendor", "sarasa-ui-sc-regular.woff2"), text_reg)
    subset_woff2(bold_src, os.path.join(ROOT, "vendor", "sarasa-ui-sc-bold.woff2"), text_bold)


if __name__ == "__main__":
    main()
