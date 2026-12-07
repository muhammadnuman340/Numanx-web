"""Make a small Urdu-only copy of Noto Nastaliq Urdu (400) for this site.

The full @fontsource Arabic-script file is ~156KB because it covers Arabic, Persian,
Sindhi and more. We only need the Urdu alphabet, Urdu punctuation and digits.
All OpenType layout features are kept, so Nastaliq joining and ligatures still work.

Run after changing Urdu copy only if you add rare characters (the full Urdu alphabet
is always included, so normal copy edits never need a re-run):

    python -m pip install fonttools brotli
    python scripts/subset-urdu.py

Outputs:
  public/demos/fonts/noto-nastaliq-urdu-urdu-400.woff2  the same Urdu alphabet plus every
      Arabic-script character in the live demos (public/demos/*.html), self-hosted for the
      Zarghoon Estates and Sukoon Clinic samples
  src/assets/fonts/noto-nastaliq-urdu-urdu-400.woff2   the Urdu alphabet (~99KB), loaded
      only when the visitor turns Urdu on
  src/assets/fonts/noto-nastaliq-urdu-label.woff2      just the four letters of "اردو" for
      the language toggle, which is the only Urdu shown in English mode, so first visits
      no longer download the full font
"""

from pathlib import Path
from fontTools import subset

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "node_modules/@fontsource/noto-nastaliq-urdu/files/noto-nastaliq-urdu-arabic-400-normal.woff2"
OUT = ROOT / "src/assets/fonts/noto-nastaliq-urdu-urdu-400.woff2"
LABEL_OUT = ROOT / "src/assets/fonts/noto-nastaliq-urdu-label.woff2"
DEMO_OUT = ROOT / "public/demos/fonts/noto-nastaliq-urdu-urdu-400.woff2"
LABEL = "اردو" + "\u200c\u200d"  # the toggle label, plus joiners

# Urdu alphabet (incl. letters Urdu borrows from Arabic/Persian), diacritics,
# Urdu and Arabic punctuation, Urdu/Arabic-Indic digits, joiners.
URDU = (
    "ءآأؤإئابتثجحخدذرزسشصضطظعغفقكلمنهوىيٹپچڈڑژکگںھہۂۃیےۓ"
    "ًٌٍَُِّْٰٕٖٓٔٗ٘"
    "،؛؟۔٪٫٬۔ـ"
    "۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩"
    "‌‍‎‏  "
)

def arabic_chars(files):
    """Every Arabic-script character used in the given files."""
    found = set()
    for f in files:
        for ch in f.read_text(encoding="utf-8"):
            if "؀" <= ch <= "ۿ" or "ﭐ" <= ch <= "﷿" or "ﹰ" <= ch <= "﻿":
                found.add(ch)
    return found


# Also include every Arabic-script character actually used in the built pages.
dist = ROOT / "dist"
used = arabic_chars(dist.glob("*.html")) if dist.exists() else set()
demo_used = arabic_chars((ROOT / "public/demos").glob("*.html"))

chars = set(URDU) | used
unicodes = sorted(ord(c) for c in chars)

options = subset.Options()
options.layout_features = ["*"]
options.flavor = "woff2"
options.name_IDs = ["*"]
options.notdef_outline = True
options.hinting = False
options.desubroutinize = True


def make(codepoints, out):
    font = subset.load_font(str(SRC), options)
    sub = subset.Subsetter(options)
    sub.populate(unicodes=codepoints)
    sub.subset(font)
    out.parent.mkdir(parents=True, exist_ok=True)
    subset.save_font(font, str(out), options)
    print(f"{out.name}: {len(codepoints)} code points, {SRC.stat().st_size:,} bytes -> {out.stat().st_size:,} bytes")


print(f"{len(used)} Arabic-script characters found in dist/")
make(unicodes, OUT)
make(sorted(ord(c) for c in LABEL), LABEL_OUT)
print(f"{len(demo_used)} Arabic-script characters found in public/demos/")
make(sorted(ord(c) for c in set(URDU) | demo_used), DEMO_OUT)
