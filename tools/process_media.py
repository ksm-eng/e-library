"""Turn pictures and short videos uploaded to <site>/upload/ into web-ready files.

Usage: python3 process_media.py <site folder>

Names (case does not matter, extra words are fine):
  L1-000.png                -> cover   covers/L1-000.webp      (480x720, 2:3)
  L1-000-p01.png / .jpg     -> page 1  pages/L1-000-p01.webp   (960x540, 16:9)
  L1-000-p01.mp4 / .mov     -> page 1  pages/L1-000-p01.mp4    (960x540, silent, max 8 s)
                                       + pages/L1-000-p01.webp poster if none exists
Also accepted for pages: "L1-000 p1", "L1-000_page01", "L1-000-1".

For each page picture it also tries to cut out the main character (rembg) so the app
can sway it gently: pages/<name>.fg.webp (character on a transparent canvas),
pages/<name>.bg.webp (picture with the character painted out) and its pivot point
in pages/motion.json. Pictures where no clear character is found get no motion.
Use --no-motion <name> (e.g. L1-000-p03) to remove the motion layers of a page.
A roughly square cover (title drawn in the picture) is kept whole on a blurred 2:3 backdrop
and listed in covers/titled.json, so the app does not put the title over it again.
Files may also sit in subfolders of upload/ (e.g. upload/covers/).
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


def save_cover(src: Path, dst: Path) -> bool:
    """Cover 480x720. A roughly square picture (one with its own title drawn in) is kept whole:
    it sits in the middle, and a blurred copy of it fills the space above and below.
    Returns True for such a titled square cover, so the app does not draw the title again."""
    from PIL import ImageFilter
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
    if im.width < im.height * 0.85:
        save_img(src, dst, (480, 720))
        return False
    bg = ImageOps.fit(im, (480, 720), Image.LANCZOS).filter(ImageFilter.GaussianBlur(18))
    bg = Image.blend(bg, Image.new("RGB", bg.size, "white"), 0.25)
    fg = ImageOps.fit(im, (480, round(480 * im.height / im.width)) if im.width >= im.height else (480, 480), Image.LANCZOS)
    bg.paste(fg, (0, (720 - fg.height) // 2))
    bg.save(dst, "WEBP", quality=80, method=6)
    return True


_SESSION = None


def motion_layers(src: Path, pg: Path, name: str, motion: dict) -> bool:
    """Cut out the main character. Returns False when rembg is missing or no clear subject."""
    global _SESSION
    try:
        import cv2
        import numpy as np
        from rembg import new_session, remove
    except ImportError:
        return False
    if _SESSION is None:
        _SESSION = new_session("isnet-general-use")
    with Image.open(src) as im:
        im = ImageOps.fit(ImageOps.exif_transpose(im).convert("RGB"), (960, 540), Image.LANCZOS)
    a = np.array(remove(im, session=_SESSION, only_mask=True).convert("L"))
    m = (a > 128).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(m)
    if n <= 1:
        return False
    big = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))
    keep = (lab == big).astype(np.uint8)
    x, y, w, h = (int(v) for v in st[big, :4])
    frac = keep.sum() / keep.size
    edges = (x <= 2) + (y <= 2) + (x + w >= 958) + (y + h >= 538)
    if frac < 0.01 or frac > 0.5 or edges >= 3 or w > 900:
        return False
    rgb = np.array(im)
    alpha = solid_alpha(a, keep)
    Image.fromarray(np.dstack([rgb, alpha]), "RGBA").save(pg / f"{name}.fg.webp", "WEBP", quality=80, method=6)
    make_bg(rgb, keep, alpha).save(pg / f"{name}.bg.webp", "WEBP", quality=78, method=6)
    motion[name] = [round((x + w / 2) / 9.6, 1), round(min(y + h, 540) / 5.4, 1), "b" if y + h >= 497 else motion_kind(keep[y:y + h, x:x + w])]
    return True


def make_bg(rgb, keep, alpha):
    """Background without the character: fill where it stood, keep the original picture around it."""
    import cv2
    import numpy as np
    hole = cv2.dilate(keep * 255, np.ones((27, 27), np.uint8))
    bg = cv2.cvtColor(cv2.inpaint(cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR), hole, 9, cv2.INPAINT_TELEA), cv2.COLOR_BGR2RGB)
    body = cv2.dilate((alpha > 160).astype(np.uint8), np.ones((5, 5), np.uint8)) > 0
    bg[~body] = rgb[~body]
    return Image.fromarray(bg)


def solid_alpha(a, keep):
    """Alpha of the cutout, opaque inside the character so pale patches (faces, white fur) don't show the background."""
    import cv2
    import numpy as np
    near = cv2.dilate(keep, np.ones((15, 15), np.uint8))
    m = ((a > 30) & (near > 0)).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7)))
    n, lab, st, _ = cv2.connectedComponentsWithStats((1 - m).astype(np.uint8), connectivity=4)
    for i in range(1, n):
        x, y, w, h, area = st[i]
        if area < 2500 and x > 0 and y > 0 and x + w < m.shape[1] and y + h < m.shape[0]:
            m[lab == i] = 1
    solid = cv2.erode(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)))
    return np.where(solid > 0, 255, np.minimum(a, 255) * (near > 0)).astype(np.uint8)


def motion_kind(mask) -> str:
    """'s' (sway) for a standalone character, 'b' (breathe) when it stands on a wide base such as a mat."""
    rows = mask.sum(axis=1)
    h = len(rows)
    if h < 10:
        return "b"
    upper = rows[: int(h * 0.6)].max()
    base = rows[int(h * 0.85):].max()
    return "b" if base > upper * 1.25 or mask.shape[1] > mask.shape[0] * 1.8 else "s"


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
    done, skipped, moving = [], [], []
    mfile = pg / "motion.json"
    motion = json.loads(mfile.read_text()) if mfile.exists() else {}
    for off in OFF:
        motion.pop(off, None)
        for suf in (".fg.webp", ".bg.webp"):
            (pg / f"{off}{suf}").unlink(missing_ok=True)
    tfile = cov / "titled.json"
    titled = set(json.loads(tfile.read_text())) if tfile.exists() else set()
    for f in sorted(p for p in up.rglob("*") if p.is_file()) if up.exists() else []:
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
                    if name not in OFF and motion_layers(f, pg, name, motion):
                        moving.append(name)
                else:
                    save_vid(f, pg / f"{name}.mp4", pg / f"{name}.webp")
            else:
                m = COVER.search(stem)
                if not m or ext not in IMG:
                    skipped.append(f.name)
                    continue
                name = f"{m.group(1).upper()}-{m.group(2)}"
                if save_cover(f, cov / f"{name}.webp"):
                    titled.add(name)
                else:
                    titled.discard(name)
        except Exception as x:  # noqa: BLE001 - report and keep the original
            skipped.append(f"{f.name} ({type(x).__name__})")
            continue
        f.unlink()
        done.append(f"{name}{'.mp4' if ext in VID else ''}")
    covers = sorted(p.stem for p in cov.glob("*.webp"))
    pages = sorted(p.name for p in pg.iterdir() if p.suffix in {".webp", ".mp4"})
    (cov / "index.json").write_text(json.dumps(covers), encoding="utf-8")
    tfile.write_text(json.dumps(sorted(t for t in titled if t in covers)), encoding="utf-8")
    (pg / "index.json").write_text(json.dumps(pages), encoding="utf-8")
    motion = {k: v for k, v in motion.items() if (pg / f"{k}.fg.webp").exists()}
    mfile.write_text(json.dumps(motion, sort_keys=True), encoding="utf-8")
    print(json.dumps({"converted": done, "with_motion": moving, "not_matched": skipped, "covers": len(covers),
                      "page_files": len(pages), "moving_pages": len(motion)}, ensure_ascii=False))


OFF = set()

if __name__ == "__main__":
    args = sys.argv[1:]
    while "--no-motion" in args:
        i = args.index("--no-motion")
        OFF.add(args[i + 1].upper().replace("-P", "-p"))
        del args[i:i + 2]
    main(Path(args[0]))
