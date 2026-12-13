"""Convert the brand TTFs to WOFF2. Needs fonttools and brotli."""

from pathlib import Path
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
PAIRS = {
    "InstrumentSerif-Regular.ttf": "InstrumentSerif-Regular.woff2",
    "InstrumentSerif-Italic.ttf": "InstrumentSerif-Italic.woff2",
    "Geist-VariableFont_wght.ttf": "Geist-VariableFont_wght.woff2",
}

def main() -> None:
    total_ttf = 0
    total_woff = 0
    out_dir = ROOT / "apps/storefront/public/fonts"
    out_dir.mkdir(parents=True, exist_ok=True)
    for src_name, dest_name in PAIRS.items():
        src = ROOT / "brand/fonts" / src_name
        dest = out_dir / dest_name
        total_ttf += src.stat().st_size
        font = TTFont(src)
        font.flavor = "woff2"
        font.save(dest)
        total_woff += dest.stat().st_size
        print(dest_name, dest.stat().st_size)
    print("ttf", total_ttf, "woff2", total_woff)
    if total_woff >= total_ttf:
        raise SystemExit("woff2 was not smaller than the ttf total")

if __name__ == "__main__":
    main()
