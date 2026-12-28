"""Author tool: one WebP per PDF page (for decks with one slide per page, where render_slides.py would split a slide).

Usage: python -P render_pages.py <subject_id> <code> <pdf>
Rewrites assets/img/cours/<subject>/<code>/pNNN_1.webp and scripts/slide_index/<subject>_<code>.txt
"""
import os, sys, re, io
import fitz
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s, code, pdf = sys.argv[1:4]
out = os.path.join(ROOT, "assets/img/cours", s, code)
os.makedirs(out, exist_ok=True)
for f in os.listdir(out):
    if re.fullmatch(r"p\d{3}_\d+\.webp", f):
        os.remove(os.path.join(out, f))
doc = fitz.open(pdf)
lines = [f"# {os.path.basename(pdf)}  ({len(doc)} pages)  -> assets/img/cours/{s}/{code}/pNNN_1.webp"]
for i, p in enumerate(doc, 1):
    pix = p.get_pixmap(matrix=fitz.Matrix(1100 / p.rect.width, 1100 / p.rect.width))
    name = f"p{i:03d}_1.webp"
    Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGB").save(os.path.join(out, name), quality=80, method=4)
    lines.append(f"{name} | " + " ".join(p.get_text().split()))
open(os.path.join(ROOT, "scripts/slide_index", f"{s}_{code}.txt"), "w", encoding="utf-8").write("\n".join(lines) + "\n")
print(s, code, len(doc), "pages")
