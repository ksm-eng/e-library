"""Generate a book's cover and page pictures with the Gemini API into <site>/upload/.

Usage: python3 gen_book.py <site folder> L1-001 [L1-002 ...] [--pages 1,5] [--no-cover] [--model NAME]

- The cover is made first (2:3). Each page (16:9) is made with the cover attached as a
  reference picture, so the main character keeps the same look.
- Existing finished files (covers/<id>.webp, pages/<id>-pNN.webp) are skipped unless
  --pages / --redo is given.
- The API key is added by the session's network proxy; the header value here is a placeholder.
"""
import base64
import csv
import json
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

KIT = Path(__file__).resolve().parent
API = "https://generativelanguage.googleapis.com/v1beta/models/{}:generateContent"


def rows(name):
    return list(csv.reader(open(KIT / name, encoding="utf-8-sig")))


def call(model, parts, ratio, tries=5):
    body = {"contents": [{"parts": parts}],
            "generationConfig": {"responseModalities": ["IMAGE"], "imageConfig": {"aspectRatio": ratio}}}
    for k in range(tries):
        req = urllib.request.Request(API.format(model), data=json.dumps(body).encode(),
                                     headers={"Content-Type": "application/json", "x-goog-api-key": "placeholder"})
        try:
            d = json.load(urllib.request.urlopen(req, timeout=240))
            for p in d.get("candidates", [{}])[0].get("content", {}).get("parts", []):
                if "inlineData" in p:
                    return base64.b64decode(p["inlineData"]["data"])
            raise RuntimeError("no image in answer: " + json.dumps(d)[:300])
        except urllib.error.HTTPError as e:
            msg = e.read()[:400].decode("utf-8", "replace")
            if e.code in (429, 500, 502, 503, 504) and k < tries - 1 and "limit: 0" not in msg:
                time.sleep(20 * (k + 1))
                continue
            raise RuntimeError(f"HTTP {e.code}: {msg}")
        except (urllib.error.URLError, TimeoutError, RuntimeError):
            if k < tries - 1:
                time.sleep(10 * (k + 1))
                continue
            raise


def main():
    args = sys.argv[1:]
    model, only, cover, redo = "gemini-3.1-flash-image", None, True, False
    if "--model" in args:
        i = args.index("--model"); model = args[i + 1]; del args[i:i + 2]
    if "--pages" in args:
        i = args.index("--pages"); only = {int(x) for x in args[i + 1].split(",")}; del args[i:i + 2]
    if "--no-cover" in args:
        args.remove("--no-cover"); cover = False
    if "--redo" in args:
        args.remove("--redo"); redo = True
    site, books = Path(args[0]), args[1:]
    up = site / "upload"
    up.mkdir(exist_ok=True)
    cov = {r[0][:-4]: r[7] for r in rows("cover-prompts.csv")[1:]}
    for bid in books:
        level = bid[1]
        pages = [r for r in rows(f"page-prompts-L{level}.csv")[1:] if r[0].startswith(bid + "-p")]
        ref = up / f"{bid}.png"
        done_cover = site / "covers" / f"{bid}.webp"
        if cover and (redo or only is None) and (redo or not done_cover.exists()) and not ref.exists():
            ref.write_bytes(call(model, [{"text": cov[bid]}], "2:3"))
            print(bid, "cover", flush=True)
        ref_bytes = ref.read_bytes() if ref.exists() else (done_cover.read_bytes() if done_cover.exists() else None)
        ref_mime = "image/png" if ref.exists() else "image/webp"
        for r in pages:
            n = int(r[4])
            name = r[0][:-4]
            if only is not None and n not in only:
                continue
            if not redo and only is None and (site / "pages" / f"{name}.webp").exists():
                continue
            parts = [{"text": r[8]}]
            if ref_bytes:
                parts = [{"inlineData": {"mimeType": ref_mime, "data": base64.b64encode(ref_bytes).decode()}},
                         {"text": "Use the attached book cover only as the reference for the characters' look, "
                                  "colors and drawing style. Do not copy its layout. " + r[8]}]
            (up / f"{name}.png").write_bytes(call(model, parts, "16:9"))
            print(bid, "page", n, flush=True)


if __name__ == "__main__":
    main()
