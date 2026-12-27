"""Author tools for past exams (many are scans, so authors read them as images).

  python exam_tools.py pages <pdf> <slug>
      Render every page to scripts/_exam_pages/<slug>/pNN.png (1400 px wide, git-ignored) and print any embedded text.
  python exam_tools.py crop <png> <x0> <y0> <x1> <y1> <out.webp>
      Crop a region (fractions 0..1 of width/height) of a rendered page and save it under assets/ as WebP
      (for example assets/img/exams/planif/afif2022_ex1.webp), to show the original statement next to the typed text.
"""
import os, sys
import fitz
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def pages(pdf, slug):
    out = os.path.join(ROOT, "scripts", "_exam_pages", slug)
    os.makedirs(out, exist_ok=True)
    doc = fitz.open(pdf)
    for i, p in enumerate(doc):
        zoom = 1400 / max(p.rect.width, 1)
        pix = p.get_pixmap(matrix=fitz.Matrix(zoom, zoom), alpha=False)
        path = os.path.join(out, f"p{i + 1:02d}.png")
        pix.save(path)
        txt = " ".join(p.get_text().split())
        print(f"{path} | text: {txt[:400] if txt else '(scan, no text layer)'}")


def crop(png, x0, y0, x1, y1, out):
    img = Image.open(png).convert("RGB")
    w, h = img.size
    c = img.crop((int(float(x0) * w), int(float(y0) * h), int(float(x1) * w), int(float(y1) * h)))
    if c.width > 1100:
        c = c.resize((1100, round(c.height * 1100 / c.width)), Image.LANCZOS)
    dest = os.path.join(ROOT, out)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    c.save(dest, "WEBP", quality=84, method=6)
    print("saved", dest, c.size)


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    if sys.argv[1] == "pages":
        pages(sys.argv[2], sys.argv[3])
    elif sys.argv[1] == "crop":
        crop(*sys.argv[2:8])
    else:
        print(__doc__)
