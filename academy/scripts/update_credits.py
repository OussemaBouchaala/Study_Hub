"""Rebuild assets/data/credits.js from every generated image on disk.
Usage (from academy/): python -P scripts/update_credits.py"""
import os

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
out = ("/* Image credits: every photo or generated image used in the academy. { file, author, url, license }\n"
       "   Rebuilt by scripts/update_credits.py */\n"
       "window.SHCredits = window.SHCredits || [];\n"
       "window.SHCredits.push(\n" + ",\n".join(lines) + "\n);\n")
with open(os.path.join(ROOT, "assets/data/credits.js"), "w", encoding="utf-8", newline="\n") as fh:
    fh.write(out)
print(len(files), "credits")
