"""Author tool: render course PDFs as WebP slide screenshots and write a text index for authors.

Usage: python render_slides.py <subject_id> <code> <pdf> [<code> <pdf> ...]

Handout pages (2 or more slides per page) are split into one image per slide.
Writes  assets/img/cours/<subject>/<code>/pNNN_k.webp   (page NNN, slide k on that page; max width 1100 px)
and     scripts/slide_index/<subject>_<code>.txt        (one line per image: file | text inside that slide)
Duplicates (same pixels) are skipped. Unreferenced images are removed later by scripts/prune_slides.py.
"""
import os, sys, hashlib
import fitz
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def segments(gray, axis_len, other_len, line_fn, thresh=0.02, gap=8, min_len=0.12):
    """Find runs of 'busy' lines (rows or columns) separated by white space."""
    runs, start, last = [], None, None
    for i in range(axis_len):
        busy = line_fn(i) > thresh * other_len
        if busy:
            if start is None:
                start = i
            last = i
        elif start is not None and i - last > gap:
            runs.append((start, last)); start = None
    if start is not None:
        runs.append((start, last))
    return [r for r in runs if (r[1] - r[0]) > min_len * axis_len]


def split_slides(img):
    g = img.convert("L").point(lambda v: 255 if v < 235 else 0)
    w, h = g.size
    rows = g.resize((1, h), Image.BOX).load()      # mean of each row (0..255) ~ share of dark pixels
    row_frac = lambda y: rows[0, y] / 255 * w
    rs = segments(g, h, w, row_frac)
    boxes = []
    for (y0, y1) in rs:
        band = g.crop((0, y0, w, y1 + 1))
        cols = band.resize((w, 1), Image.BOX).load()
        col_frac = lambda x: cols[x, 0] / 255 * (y1 - y0 + 1)
        cs = segments(band, w, y1 - y0 + 1, col_frac, thresh=0.02, gap=12, min_len=0.12)
        for (x0, x1) in cs:
            boxes.append((max(0, x0 - 6), max(0, y0 - 6), min(w, x1 + 7), min(h, y1 + 7)))
    if not boxes:
        return [(0, 0, w, h)]
    return boxes


def render(subject, code, pdf):
    out = os.path.join(ROOT, "assets", "img", "cours", subject, code)
    os.makedirs(out, exist_ok=True)
    for f in os.listdir(out):
        if f.endswith(".webp"):
            os.remove(os.path.join(out, f))
    idx_dir = os.path.join(ROOT, "scripts", "slide_index")
    os.makedirs(idx_dir, exist_ok=True)
    doc = fitz.open(pdf)
    seen = set()
    lines = [f"# {os.path.basename(pdf)}  ({doc.page_count} pages)  -> assets/img/cours/{subject}/{code}/pNNN_k.webp"]
    for i, p in enumerate(doc):
        zoom = 2000 / max(p.rect.width, 1)
        pix = p.get_pixmap(matrix=fitz.Matrix(zoom, zoom), alpha=False)
        img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        boxes = split_slides(img)
        for k, (x0, y0, x1, y1) in enumerate(boxes, 1):
            crop = img.crop((x0, y0, x1, y1))
            if crop.width > 1100:
                crop = crop.resize((1100, round(crop.height * 1100 / crop.width)), Image.LANCZOS)
            hsh = hashlib.sha1(crop.tobytes()).hexdigest()
            name = f"p{i + 1:03d}_{k}.webp"
            clip = fitz.Rect(x0 / zoom, y0 / zoom, x1 / zoom, y1 / zoom)
            text = " ".join(p.get_text(clip=clip).split())[:300]
            if hsh in seen:
                lines.append(f"{name} (duplicate, skipped) | {text}"); continue
            seen.add(hsh)
            crop.save(os.path.join(out, name), "WEBP", quality=84, method=6)
            lines.append(f"{name} | {text}")
    open(os.path.join(idx_dir, f"{subject}_{code}.txt"), "w", encoding="utf-8").write("\n".join(lines) + "\n")
    print(subject, code, doc.page_count, "pages,", len(lines) - 1, "slides")


if __name__ == "__main__":
    a = sys.argv[1:]
    subject = a[0]
    for k in range(1, len(a), 2):
        render(subject, a[k], a[k + 1])
