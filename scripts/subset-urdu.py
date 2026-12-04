"""Make a small Urdu-only copy of Noto Nastaliq Urdu (400) for this site.

The full @fontsource Arabic-script file is ~156KB because it covers Arabic, Persian,
Sindhi and more. We only need the Urdu alphabet, Urdu punctuation and digits.
All OpenType layout features are kept, so Nastaliq joining and ligatures still work.

Run after changing Urdu copy only if you add rare characters (the full Urdu alphabet
is always included, so normal copy edits never need a re-run):

    python -m pip install fonttools brotli
    python scripts/subset-urdu.py

Output: src/assets/fonts/noto-nastaliq-urdu-urdu-400.woff2
"""

from pathlib import Path
from fontTools import subset

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "node_modules/@fontsource/noto-nastaliq-urdu/files/noto-nastaliq-urdu-arabic-400-normal.woff2"
OUT = ROOT / "src/assets/fonts/noto-nastaliq-urdu-urdu-400.woff2"

# Urdu alphabet (incl. letters Urdu borrows from Arabic/Persian), diacritics,
# Urdu and Arabic punctuation, Urdu/Arabic-Indic digits, joiners.
URDU = (
    "ءآأؤإئابتثجحخدذرزسشصضطظعغفقكلمنهوىيٹپچڈڑژکگںھہۂۃیےۓ"
    "ًٌٍَُِّْٰٕٖٓٔٗ٘"
    "،؛؟۔٪٫٬۔ـ"
    "۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩"
    "‌‍‎‏  "
)

# Also include every Arabic-script character actually used in the built pages.
used = set()
dist = ROOT / "dist"
if dist.exists():
    for f in dist.glob("*.html"):
        for ch in f.read_text(encoding="utf-8"):
            if "؀" <= ch <= "ۿ" or "ﭐ" <= ch <= "﷿" or "ﹰ" <= ch <= "﻿":
                used.add(ch)

chars = set(URDU) | used
unicodes = sorted(ord(c) for c in chars)

options = subset.Options()
options.layout_features = ["*"]
options.flavor = "woff2"
options.name_IDs = ["*"]
options.notdef_outline = True
options.hinting = False
options.desubroutinize = True

font = subset.load_font(str(SRC), options)
sub = subset.Subsetter(options)
sub.populate(unicodes=unicodes)
sub.subset(font)
OUT.parent.mkdir(parents=True, exist_ok=True)
subset.save_font(font, str(OUT), options)

print(f"{len(unicodes)} code points ({len(used)} found in dist/)")
print(f"{SRC.stat().st_size:,} bytes -> {OUT.stat().st_size:,} bytes")
