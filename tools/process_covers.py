"""Turn cover pictures uploaded to <site>/upload/ into small WebP covers.

Usage: python3 process_covers.py <site folder>

- Accepts .png .jpg .jpeg .webp whose name contains a book id like L1-000
  (case does not matter, extra words are fine: "L1-000 Sam the Cat.png").
- Writes <site>/covers/<ID>.webp (480x720, cropped to 2:3) and rebuilds
  <site>/covers/index.json from every .webp in covers/.
- Removes each original it converted; files it cannot match are left in upload/
  and listed.
"""
import json
import re
import sys
from pathlib import Path

from PIL import Image, ImageOps

W, H = 480, 720
ID = re.compile(r"\b(L[1-9])[\s_-]?(\d{3})\b", re.I)


def main(site: Path) -> None:
    up, cov = site / "upload", site / "covers"
    cov.mkdir(exist_ok=True)
    done, skipped = [], []
    for f in sorted(up.glob("*")) if up.exists() else []:
        if f.suffix.lower() not in {".png", ".jpg", ".jpeg", ".webp"}:
            continue
        m = ID.search(f.stem)
        if not m:
            skipped.append(f.name)
            continue
        book = f"{m.group(1).upper()}-{m.group(2)}"
        with Image.open(f) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")
            im = ImageOps.fit(im, (W, H), Image.LANCZOS, centering=(0.5, 0.45))
            im.save(cov / f"{book}.webp", "WEBP", quality=78, method=6)
        f.unlink()
        done.append(book)
    ids = sorted(p.stem for p in cov.glob("*.webp"))
    (cov / "index.json").write_text(json.dumps(ids), encoding="utf-8")
    print(json.dumps({"converted": done, "not_matched": skipped, "total_covers": len(ids)}, ensure_ascii=False))


if __name__ == "__main__":
    main(Path(sys.argv[1]))
