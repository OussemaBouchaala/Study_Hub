"""Author tool: copy the original course and exam files next to the site, for the "Open the original file" buttons of resources.html.

Usage: python -P collect_files.py <folder with courses/, exams/, drive3_archive/>
Writes assets/files/<subject>/... and assets/files/files.js. This folder is NOT in git (teachers' documents); the page works without it.
Never copies student reports, projects or the ISO standards.
"""
import json, os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.abspath(sys.argv[1]); OUT = os.path.join(ROOT, "assets", "files")
D2, SEC = "exams/drive2/", "exams/securite/"
COMMON = {"Examens RT5 2026 (toutes matières).pdf": D2 + "examens 2026.pdf", "Examens RT5 2025 (toutes matières).pdf": D2 + "exams-rt5-2025.pdf",
          "Examens RT5 2023-2024 (toutes matières).pdf": "drive3_archive/RT5 2023-2024/examen-RT5-2023-2024.pdf",
          "Examens RT5 2021-2022 (toutes matières).pdf": "exams/rt5_folder/examens-RT5-2021_2022-fusionné-2.pdf"}
MEGA, LILIA = "mega_archive/DSs-Exams/", D2 + "Examens Lilia/"
ARCHI = "drive3_archive/RT5 2023-2024/Architecture reactives et microservices/"
EXAMS = {
    "planif": ["drive3_archive/examenAfif/2017afif.pdf", "drive3_archive/examenAfif/Afif_exam2021.pdf", "drive3_archive/examenAfif/Afif_exam2022.pdf", "drive3_archive/examenAfif/Anciens-Exams-1.pdf", MEGA + "Planification-Exam.pdf", MEGA + "Planification-DS.pdf"],
    "conduite": [D2 + "examen conduite 2026.pdf", MEGA + "Conduite-du-changement-Exam.pdf", MEGA + "Conduite-du-changement-DS.pdf"], "iot": [D2 + "examen iot 2026.pdf"], "eco": [D2 + "eco - old exams.pdf", "exams/rt5_folder/corrigé _DS EEi 17-18.doc.pdf"],
    "entrepreneuriat": [D2 + "examen creation entreprise 2025.pdf", D2 + "examen creation entreprise 2026.pdf"],
    "mobiles": [D2 + "examen futur rx 2026.pdf", "drive3_archive/RT5 2024-2025 (Chaima Raach)/Random exams/Examen-2024-5G.pdf"],
    "arch": [ARCHI + "DS_Archi_2020.pdf", ARCHI + "DS_Archi_2021.pdf", ARCHI + "DS_Archi_2022.pdf", LILIA + "examen 2026.pdf", LILIA + "Exam_Archi_23_24_RT_A.pdf", LILIA + "Correction_Exam_Archi_23_24_RT_A.pdf"], "indexation": [], "apprentissage": [D2 + "examen dorsaf 2026 (option iva).pdf"],
    "devops": [D2 + "examen devops 2025.pdf"], "ethical": [], "normes": ["courses/Securite/Normes_cybersecurite/TD 27002_03122026.pdf", MEGA + "CyberSec-DS.pdf", MEGA + "CyberSec-Exam.pdf"],
    "cyberops": [D2 + "examen cybersec bassem 2026.pdf", SEC + "examen-bassem2022.pdf", SEC + "DS_CyberOps_2024.docx", SEC + "CyOps-QCM.pdf", SEC + "qcm-francais-tous-modules.pdf"],
}
data = json.loads(re.search(r"window\.SHResources = (.*);\s*$", open(os.path.join(ROOT, "assets/data/resources.js"), encoding="utf-8").read(), re.S).group(1))
byname = {}
for top in ("courses", "drive3_archive", "mega_archive"):
    for d, _, fs in os.walk(os.path.join(SRC, top)):
        for f in fs: byname.setdefault(f, os.path.join(d, f))
norm = lambda n: re.sub(r"\s*\((?:2023-24|cours, Dr\. Adlen Loukil|NIST CSF 2\.0, français)\)$", "", n)
files, orig, missing, size = {}, {}, [], 0


def put(src, sub, name):
    global size
    rel = f"{sub}/{re.sub(r'[^\w.() -]+', '_', name)}".replace("#", "_")
    dst = os.path.join(OUT, rel); os.makedirs(os.path.dirname(dst), exist_ok=True)
    if not os.path.exists(dst) or os.path.getsize(dst) != os.path.getsize(src): shutil.copyfile(src, dst)
    size += os.path.getsize(dst)
    from urllib.parse import quote
    return "assets/files/" + quote(rel)


for s, r in data.items():
    for f in r["files"]:
        if f["kind"] == "student" or f["code"] in ("mtp1", "mtp2"): continue
        p = byname.get(norm(f["name"]))
        if p: files[f"{s}/{f['code']}"] = put(p, s, os.path.basename(p))
        else: missing.append(f"{s}: {f['name']}")
for s, l in EXAMS.items():
    if s not in data: continue
    orig[s] = []
    for p in l:
        q = os.path.join(SRC, p)
        if os.path.exists(q): orig[s].append([os.path.basename(p), put(q, s + "/exams", os.path.basename(p))])
        else: missing.append(q)
common = [[n, put(os.path.join(SRC, p), "common", n)] for n, p in COMMON.items() if os.path.exists(os.path.join(SRC, p))]
os.makedirs(OUT, exist_ok=True)
open(os.path.join(OUT, "files.js"), "w", encoding="utf-8").write("window.SHFiles = " + json.dumps({**files, "_exams": orig, "_common": common}, ensure_ascii=False) + ";\n")
print(len(files), "course files,", sum(map(len, orig.values())), "exam files,", len(common), "common,", round(size / 1e6), "MB; not found:", missing)
