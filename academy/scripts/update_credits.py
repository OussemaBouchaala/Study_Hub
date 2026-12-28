"""Rebuild assets/data/credits.js: generated images, schematics drawn for the site, and Wikimedia photos (assets/img/photo/<s>/credits.json).
Usage (from academy/): python -P scripts/update_credits.py"""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUTHOR = "Generated with Google Gemini (Antigravity) for Study Hub Academy"
files = []
for base in ("assets/img/cast", "assets/img/gen"):
    for d, _, names in os.walk(os.path.join(ROOT, base)):
        rel = os.path.relpath(d, ROOT).replace("\\", "/")
        if "/_test" in rel:
            continue
        files += [rel + "/" + n for n in sorted(names) if n.endswith(".webp")]
lines = ['  { file: "%s", author: "%s", url: "", license: "Generated image" }' % (f, AUTHOR) for f in sorted(files)]
schem = os.path.join(ROOT, "assets/img/schem")
for s in sorted(os.listdir(schem)):
    if any(n.endswith(".svg") for n in os.listdir(os.path.join(schem, s))):
        lines.append('  { file: "assets/img/schem/%s/*.svg", author: "Drawn for Study Hub Academy", url: "", license: "Original schematic" }' % s)
photo = os.path.join(ROOT, "assets/img/photo"); missing = []
for s in sorted(os.listdir(photo)):
    cj = os.path.join(photo, s, "credits.json"); known = {}
    if os.path.exists(cj): known = {os.path.basename(c["file"]): c for c in json.load(open(cj, encoding="utf-8"))}
    for n in sorted(x for x in os.listdir(os.path.join(photo, s)) if x.endswith(".webp")):
        c = known.get(n)
        if not c: missing.append(s + "/" + n); continue
        lines.append("  " + json.dumps({"file": f"assets/img/photo/{s}/{n}", "author": c["author"], "url": c["url"], "license": c["license"] + ", resized or cropped"}, ensure_ascii=False))
if missing: print("NO CREDIT for", missing)
out = ("/* Image credits: every photo or generated image used in the academy. { file, author, url, license }\n"
       "   Rebuilt by scripts/update_credits.py */\n"
       "window.SHCredits = window.SHCredits || [];\n"
       "window.SHCredits.push(\n" + ",\n".join(lines) + "\n);\n")
with open(os.path.join(ROOT, "assets/data/credits.js"), "w", encoding="utf-8", newline="\n") as fh:
    fh.write(out)
print(len(lines), "credits")
