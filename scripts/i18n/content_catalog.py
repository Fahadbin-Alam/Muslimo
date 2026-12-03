"""Reads and writes a language's lesson text, which is kept in a few files split by the English line's first letter.

The same rules as src/translations/contentCatalog.js (see the note at its top):

  src/translations/content/<lang>/A.json, B-H.json, I-P.json, Q-S.json, T-V.json, W-Z.json, other.json
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DIR = ROOT / "src/translations/content"
GROUPS = [("A", "A"), ("B-H", "BCDEFGH"), ("I-P", "IJKLMNOP"), ("Q-S", "QRS"), ("T-V", "TUV"), ("W-Z", "WXYZ")]
OTHER = "other"
FILES = [name for name, _ in GROUPS] + [OTHER]


def group_of(english):
    first = english[:1].upper()
    for name, letters in GROUPS:
        if first and first in letters:
            return name
    return OTHER


def read_catalog(lang):
    catalog = {}
    for group in FILES:
        path = DIR / lang / f"{group}.json"
        if path.exists():
            with open(path, encoding="utf-8") as f:
                catalog.update(json.load(f))
    return catalog


def write_catalog(lang, catalog):
    parts = {group: {} for group in FILES}
    for english, text in catalog.items():
        parts[group_of(english)][english] = text
    (DIR / lang).mkdir(parents=True, exist_ok=True)
    for group in FILES:
        with open(DIR / lang / f"{group}.json", "w", encoding="utf-8") as f:
            f.write(json.dumps(parts[group], ensure_ascii=False, indent=2) + "\n")
