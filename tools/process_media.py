"""Turn pictures and short videos uploaded to <site>/upload/ into web-ready files.

Usage: python3 process_media.py <site folder>

Names (case does not matter, extra words are fine):
  L1-000.png                -> cover   covers/L1-000.webp      (480x720, 2:3)
  L1-000-p01.png / .jpg     -> page 1  pages/L1-000-p01.webp   (960x540, 16:9)
  L1-000-p01.mp4 / .mov     -> page 1  pages/L1-000-p01.mp4    (960x540, silent, max 8 s)
                                       + pages/L1-000-p01.webp poster if none exists
Also accepted for pages: "L1-000 p1", "L1-000_page01", "L1-000-1".
Rebuilds covers/index.json and pages/index.json. Converted originals are removed;
files it cannot match or convert stay in upload/ and are listed.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageOps

BOOK = r"(L[1-9])[\s_-]?(\d{3})"
PAGE = re.compile(BOOK + r"[\s_-]*(?:p|page)?[\s_-]?(\d{1,2})(?!\d)", re.I)
COVER = re.compile(r"(?<![A-Za-z0-9])" + BOOK + r"(?![\s_-]*(?:p|page)?[\s_-]?\d)", re.I)
IMG = {".png", ".jpg", ".jpeg", ".webp"}
VID = {".mp4", ".mov", ".webm", ".m4v"}


def save_img(src: Path, dst: Path, size) -> None:
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        im = ImageOps.fit(im, size, Image.LANCZOS, centering=(0.5, 0.45 if size[1] > size[0] else 0.5))
        im.save(dst, "WEBP", quality=78, method=6)


def save_vid(src: Path, dst: Path, poster: Path) -> None:
    vf = "scale=960:540:force_original_aspect_ratio=increase,crop=960:540,fps=24"
    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-i", str(src), "-t", "8", "-an", "-vf", vf,
         "-c:v", "libx264", "-preset", "slow", "-crf", "30", "-pix_fmt", "yuv420p",
         "-movflags", "+faststart", str(dst)],
        check=True,
    )
    if not poster.exists():
        subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", "-i", str(dst), "-frames:v", "1", "-c:v", "libwebp",
             "-quality", "78", str(poster)],
            check=True,
        )


def main(site: Path) -> None:
    up, cov, pg = site / "upload", site / "covers", site / "pages"
    cov.mkdir(exist_ok=True)
    pg.mkdir(exist_ok=True)
    done, skipped = [], []
    for f in sorted(up.glob("*")) if up.exists() else []:
        ext = f.suffix.lower()
        if ext not in IMG | VID:
            continue
        stem = f.stem
        try:
            m = PAGE.search(stem)
            if m and int(m.group(3)) >= 1:
                name = f"{m.group(1).upper()}-{m.group(2)}-p{int(m.group(3)):02d}"
                if ext in IMG:
                    save_img(f, pg / f"{name}.webp", (960, 540))
                else:
                    save_vid(f, pg / f"{name}.mp4", pg / f"{name}.webp")
            else:
                m = COVER.search(stem)
                if not m or ext not in IMG:
                    skipped.append(f.name)
                    continue
                name = f"{m.group(1).upper()}-{m.group(2)}"
                save_img(f, cov / f"{name}.webp", (480, 720))
        except Exception as x:  # noqa: BLE001 - report and keep the original
            skipped.append(f"{f.name} ({type(x).__name__})")
            continue
        f.unlink()
        done.append(f"{name}{'.mp4' if ext in VID else ''}")
    covers = sorted(p.stem for p in cov.glob("*.webp"))
    pages = sorted(p.name for p in pg.iterdir() if p.suffix in {".webp", ".mp4"})
    (cov / "index.json").write_text(json.dumps(covers), encoding="utf-8")
    (pg / "index.json").write_text(json.dumps(pages), encoding="utf-8")
    print(json.dumps({"converted": done, "not_matched": skipped, "covers": len(covers),
                      "page_files": len(pages)}, ensure_ascii=False))


if __name__ == "__main__":
    main(Path(sys.argv[1]))
