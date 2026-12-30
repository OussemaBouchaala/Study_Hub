"""Advanced questions for the exam race, written from the lesson texts and checked by two other models.
  python -P gen.py <subject> <lesson dump> [--want 150] [--workers 10]      then: node scripts/qcm/build.mjs
A question is kept only when check.mjs accepts it AND two independent solvers (which do not see the answer) find exactly the expected answer without remark."""
import concurrent.futures as cf, hashlib, html, json, os, random, re, subprocess, sys, threading, time, urllib.request, urllib.error
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE)); import gemini_workers as g
sys.stdout.reconfigure(encoding="utf-8"); arg = lambda n, d: sys.argv[sys.argv.index(n) + 1] if n in sys.argv else d
S, SRC = sys.argv[1], sys.argv[2]; WANT = int(arg("--want", 150)); OUT = os.path.join(os.path.dirname(HERE), "_logs", "qcm"); os.makedirs(OUT, exist_ok=True); os.makedirs(HERE + "/data", exist_ok=True)
GEN = os.environ.get("QCM_GEN", "gemini-3.6-flash,gemini-3.5-flash").split(","); V1 = os.environ.get("QCM_V1", "gemini-4-helium,gemini-4-hydrogen").split(","); V2 = os.environ.get("QCM_V2", "gemini-helium,gemini-3-flash-preview,gemini-3.5-flash").split(",")
lock = threading.Lock(); C = {(m, k): [0, 0, 0] for m in GEN + V1 + V2 for k in g.KEYS}   # busy until, running, done
def ask(models, text, temp):
    body = json.dumps({"contents": [{"parts": [{"text": text}]}], "generationConfig": {"responseMimeType": "application/json", "temperature": temp, "maxOutputTokens": 60000}}).encode(); err = ""; t0 = time.time()
    while time.time() - t0 < 1500:
        with lock:
            free = [(m, k) for m in models for k in g.KEYS if C[(m, k)][0] <= time.time()]; c = min(free, key=lambda x: (C[x][1], C[x][2])) if free else None
            if c: C[c][1] += 1
        if not c:
            if all(C[(m, k)][0] > time.time() + 10 ** 5 for m in models for k in g.KEYS): raise RuntimeError("daily quota used: " + ",".join(models))
            time.sleep(4); continue
        try:
            r = json.loads(urllib.request.urlopen(urllib.request.Request(f"{g.API}/models/{c[0]}:generateContent", data=body, headers={"Content-Type": "application/json", "x-goog-api-key": c[1]}), timeout=280).read())
            t = "".join(p.get("text", "") for p in r["candidates"][0]["content"]["parts"] if not p.get("thought")); j = json.loads(t); C[c][2] += 1; return j, c[0]
        except urllib.error.HTTPError as e: t = e.read().decode("utf-8", "replace"); err = f"{c[0]} HTTP {e.code}"; C[c][0] = time.time() + (10 ** 6 if e.code == 404 or "PerDay" in t else 35)
        except Exception as e: err = f"{c[0]} {type(e).__name__} {str(e)[:80]}"; C[c][0] = time.time() + 5
        finally:
            with lock: C[c][1] -= 1
    raise RuntimeError(err)
FIG = r'''Figure formats ("v", JSON; every label is a string, or {"fr":"..","en":".."} when it contains words that differ):
- table: {"t":"table","side":1,"head":["", "A", "B"],"rows":[["row name","1","2"]],"hl":[[0,2]]}  max 6 columns, 8 rows, short cells; "side":1 = the first column is a header; hl = highlighted cells [row,column]; use "?" for a hidden cell
- vertical bars: {"t":"bars","x":["a","b"],"v":[3,5],"yl":"unit","xl":"axis name"} or several series "series":[{"name":"S1","v":[..]}]  max 8 groups
- curves: {"t":"lines","x0":0,"x1":10,"y0":0,"y1":50,"series":[{"name":"A","pts":[[0,1],[2,5]]}],"xl":"..","yl":"..","hl":[{"v":30,"name":"limit"}],"marks":[{"x":2,"y":5,"name":"P"}]}  add "dots":1 in a series for separate points
- boxes and arrows: {"t":"flow","nodes":[{"id":"a","c":0,"r":0,"text":"UE"},{"id":"b","c":1,"r":0,"text":"?","hl":1}],"edges":[{"a":"a","b":"b","text":"N2","dash":1,"both":1}]}  c = column 0..3, r = row 0..5, one box per position, "w":2 = box over 2 columns; short texts; draw arrows between neighbouring boxes so that they cross no box
- messages between actors: {"t":"seq","actors":["UE","AMF"],"msgs":[{"a":0,"b":1,"text":"1. Registration Request"}]}  max 5 actors, 10 messages, one can be "?"
- grid of cells (frames, slots, blocks, matrices, bits): {"t":"slots","head":["0","1"],"rows":[{"name":"TRX1","cells":["x",{"x":"y","c":2}]}],"xl":".."}  c = colour 1..5, max 12 cells, cell text max 8 characters
- code or configuration: {"t":"code","text":"line 1\nline 2"}  max 20 lines of 70 characters'''
RULES = '''You are an experienced engineering professor. You write ADVANCED multiple choice questions for 5th year network and telecom engineering students who revise the course "%s" for a written exam. Use ONLY facts, formulas, conventions and vocabulary of the course text below (figures you invent for an exercise are data, not facts).
Write %d questions on this text. Requirements:
- Difficult and developed: they need 1 to 5 minutes. Calculations with several steps, reading a curve or table and concluding, completing a diagram or message sequence, finding the error in a diagram, code or configuration, ordering steps, comparing two solutions on a described case, diagnosing a situation. NO simple definition question, no "which slide", no trivia.
- Variety: at least 60%% have a figure "v" that is NECESSARY to answer (use several different figure types); about 15%% have several right answers ("m": 2 or 3); different lengths, 3 to 5 options (mostly 4).
- The right answer(s) come FIRST in the options (the site shuffles them): "m" = number of right options, 1 by default. Exactly these options are right, all the others are clearly wrong for a precise reason. Wrong options come from typical mistakes, and have the same style and similar length as the right one (the right one must not be recognisable by its length or precision). Never "all of the above", never refer to options by letter.
- Never write "above", "below", "ci-dessus", "ci-contre": say "the diagram", "the table". Figure labels are plain text without tags; words of a figure that differ between French and English use {"fr":..,"en":..}. The figure must bring data or a structure to analyse, without containing the conclusion itself (typical refusal: "answer given away by the figure").
- Each question stands alone: all data are in the question or its figure. Do not mention "the course text", "the lesson", or another question. Do not reveal the answer in the figure or its labels.
- Check every calculation step by step before writing. Numbers must be exact and consistent between question, figure, options and explanation. State the convention or formula when several exist.
- "e" = the justification: the steps of the solution, and why the tempting wrong option is wrong. 2 to 5 short sentences.
- French AND English versions, same meaning, same numbers, same option order. Correct simple language. Decimal comma in French, point in English. In diagrams keep standard technical names.
- Plain text; allowed tags: <b>, <sub>, <sup>, <br>, <code>. No Markdown, no LaTeX, no dollar sign, no HTML entity except &lt; and &gt;.
- "k" = the page id (the ### titles) that teaches the point. "t" = time to solve in seconds, one of 60, 75, 90, 120, 150, 180, 210, 240, 300.
%s
Answer with a JSON array only: [{"k":"...","t":150,"m":1,"v":{...} or null,"fr":{"q":"..","o":["right","wrong","wrong","wrong"],"e":".."},"en":{"q":"..","o":[..],"e":".."}}]
COURSE TEXT:
%s'''
VER = '''You check multiple choice questions before an exam. Course text first, then questions (French and English version, figure as JSON data drawn for the student: tables, flow = boxes at column c / row r with arrows, seq = messages between actors, slots = grid, bars, lines).
Solve each question yourself, step by step, from the data and the course. If "count" is more than 1, exactly that number of options is right. Then report:
- "ans": the letters of the right option(s), for example "B" or "AC"; "" if no option or another number of options is right.
- "bad": "" if the question is sound, otherwise one short reason: ambiguous (two options defensible), missing data, wrong or contradicting data, figure needed but absent or useless or wrong, answer given away by the figure or the question, contradicts the course, French and English versions differ, trivial.
Be strict on correctness, ignore style. JSON array only: [{"id":3,"ans":"B","bad":""}]
COURSE TEXT:
%s
QUESTIONS:
%s'''
NAMES = dict(mobiles="Futurs réseaux mobiles (4G, 5G and beyond)", iot="Technologies et protocoles pour l'IoT", entrepreneuriat="Création d'entreprise : Design Thinking et innovation", eco="Environnement économique international", indexation="Compression, indexation et tatouage des images", arch="Architectures réactives et microservices", normes="Normes et standards de cybersécurité", apprentissage="Techniques d'apprentissage avancées", ethical="Hacking éthique (concepts and defence, exam oriented)", devops="DevOps", cyberops="CyberSecurity Operations", conduite="Conduite du changement et innovation", planif="Planification")
txt = open(SRC, encoding="utf-8").read(); pages = [("### " + p).strip() for p in txt.split("\n\n### ") if p.strip()]; total = sum(map(len, pages)); cut = max(12000, total // 16); chunks, cur = [], []
for p in pages:   # a chunk never mixes two chapters
    mod = p.split(".")[1]
    if cur and (cur[0].split(".")[1] != mod or sum(map(len, cur)) + len(p) > cut * 1.25): chunks.append(cur); cur = []
    cur.append(p)
if cur: chunks.append(cur)
def merge(cs):   # very small ends join their neighbour of the same chapter
    o = []
    for c in cs:
        if o and o[-1][0].split(".")[1] == c[0].split(".")[1] and sum(map(len, c)) < 5000: o[-1] += c
        else: o.append(c)
    return o
chunks = merge(chunks); size = [min(cut, sum(map(len, c))) ** .7 for c in chunks]; ns = [max(3, round(WANT * z / sum(size))) for z in size]
raw_f = f"{OUT}/{S}.jsonl"; raw = {}; ver_f = f"{OUT}/{S}_ver.jsonl"; ver = {}; hid = lambda q: hashlib.md5(json.dumps([q["fr"], q["en"], q.get("v")], ensure_ascii=False, sort_keys=True).encode()).hexdigest()[:12]
if os.path.exists(ver_f):
    for l in open(ver_f, encoding="utf-8"): d = json.loads(l); ver[d[0]] = d[1]
if os.path.exists(raw_f):
    for l in open(raw_f, encoding="utf-8"): d = json.loads(l); raw[d["id"]] = d
print(S, len(pages), "pages", len(chunks), "parts", sum(ns), "questions asked,", len(raw), "already there", flush=True)
def js(qs): return dict(json.loads(subprocess.run(["node", HERE + "/check.mjs"], input=json.dumps(qs), capture_output=True, text=True, encoding="utf-8", check=True).stdout))
def part(i):
    c, n = chunks[i], ns[i]; body = "\n\n".join(c); ids = {re.match(r"### (\S+)", p).group(1) for p in c}; t0 = time.time(); made = []
    for b in range(0, n, 10):
        key = f"{i}.{b}"; w = min(10, n - b)
        if w < 3 and b: continue
        if key not in raw:
            try: q, m = ask(GEN, RULES % (NAMES[S], w, FIG, body) + (("\nAlready asked, choose other points:\n" + "\n".join("- " + x["fr"]["q"][:150] for x in made)) if made else ""), .7)
            except RuntimeError as e: print("ERR part", key, e, flush=True); continue
            d = dict(id=key, by=m, q=[x for x in q if isinstance(x, dict) and isinstance(x.get("fr"), dict) and isinstance(x.get("en"), dict)])
            with lock: raw[key] = d; open(raw_f, "a", encoding="utf-8").write(json.dumps(d, ensure_ascii=False) + "\n")
        made += raw[key]["q"]
    if not made: return [], {}
    why = {}; bad = js(made); ok = []
    for j, q in enumerate(made):
        if q.get("k") not in ids: q["k"] = min(ids, key=lambda x: (x.split(".")[-1] != str(q.get("k")).split(".")[-1], x))
        if j in bad: why[bad[j]] = why.get(bad[j], 0) + 1
        else: ok.append(q)
    for V, tag in ((V1, "v1"), (V2, "v2")):
        if not ok: break
        rnd = random.Random(i); pay, exp = [], {}
        for j, q in enumerate(ok):
            if hid(q) + tag in ver: continue
            o = list(range(len(q["fr"]["o"]))); rnd.shuffle(o); pay.append(dict(id=j, count=q.get("m") or 1, figure=q.get("v"), fr=dict(q=q["fr"]["q"], o={"ABCDE"[a]: q["fr"]["o"][b] for a, b in enumerate(o)}), en=dict(q=q["en"]["q"], o={"ABCDE"[a]: q["en"]["o"][b] for a, b in enumerate(o)}))); exp[j] = "".join(sorted("ABCDE"[a] for a, b in enumerate(o) if b < (q.get("m") or 1)))
        try: r, m = ask(V, VER % (body, json.dumps(pay, ensure_ascii=False)), .1) if pay else ([], "")
        except RuntimeError as e: print("ERR check", i, e, flush=True); return [], {"not checked": len(ok)}
        r = {x.get("id"): x for x in r if isinstance(x, dict)}; keep = []
        for j in exp:
            x = r.get(j)
            if x: a = "".join(sorted(re.findall("[A-E]", str(x.get("ans", ""))))); v = "ok" if a == exp[j] and not x.get("bad") else "answer" if a != exp[j] else "remark: " + str(x["bad"])[:200]; ver[hid(ok[j]) + tag] = v; open(ver_f, "a", encoding="utf-8").write(json.dumps([hid(ok[j]) + tag, v, m, ok[j]["fr"]["q"][:160]], ensure_ascii=False) + "\n")
        for q in ok:
            v = ver.get(hid(q) + tag, "no reply").split(":")[0]
            if v == "ok": keep.append(q)
            else: why[f"{tag} {v}"] = why.get(f"{tag} {v}", 0) + 1
        ok = keep
    print(f"part {i} {c[0].split()[1]}: {len(ok)}/{len(made)} kept {why} {time.time() - t0:.0f} s", flush=True); return ok, why
t0 = time.time()
goal, prev = int(arg("--goal", 108)), -1
for rd in range(int(arg("--rounds", 5))):   # ask for more until the goal is reached
    with cf.ThreadPoolExecutor(int(arg("--workers", 10))) as ex: res = list(ex.map(part, range(len(chunks))))
    have = sum(len(ok) for ok, _ in res); print(f"== {S} round {rd + 1}: {have} kept, {time.time() - t0:.0f} s", flush=True)
    if have >= goal: break
    more = (goal - have) / max(.35, have / sum(ns)); w = sorted(range(len(ns)), key=lambda i: len(res[i][0]) / size[i])
    for i in w:
        if more <= 0: break
        ns[i] = -(-ns[i] // 10) * 10 + 10; more -= 10
def clean(v, fig=False):   # entities, "ci-dessus" (the figure is under the question), code marks, tags inside figures
    if isinstance(v, dict): return {k: clean(x, fig) if k not in ("id", "a", "b", "t") else x for k, x in v.items()}
    if isinstance(v, list): return [clean(x, fig) for x in v]
    if not isinstance(v, str): return v
    v = html.unescape(v.replace("&lt;", "\1").replace("&gt;", "\2").replace("&amp;", "&")); v = v.replace("\1", "<" if fig else "&lt;").replace("\2", ">" if fig else "&gt;")
    v = re.sub(r"\s*\((?:[^()]{0,40}\b)?p\d\d\b[^()]*\)|\s*/\s*p\d\d\b|^(Synthèse|Summary) p\d\d ?: ?|\bdans (la )?p\d\d\b", "", v)
    if fig: return re.sub(r"</?(sub|sup|b|i|code|br)\s*/?>", "", v)
    return re.sub(r"`([^`]+)`", r"<code>\1</code>", re.sub(r",? \(?(ci-dessus|ci-dessous|ci-contre|shown above|shown below|above|below)\b\)?(?=[ ,.:;?]*(\w|$|<))", lambda m: m.group(0) if m.group(1) in ("above", "below") else "", v))
keep, seen = [], set()
for ok, _ in res:
    for q in ok:
        z = re.sub(r"\W+", " ", q["fr"]["q"].lower())[:90]
        if z in seen: continue
        seen.add(z); q["k"] = q["k"].split(".", 1)[1]; q["t"] = q["t"] if q.get("t") in (60, 75, 90, 120, 150, 180, 210, 240, 300) else 120; keep.append({x: q[x] for x in ("k", "t", "m", "v", "fr", "en") if q.get(x)})
for q in keep:
    q["fr"], q["en"] = clean(q["fr"]), clean(q["en"])
    if q.get("v"): q["v"] = clean(q["v"], True)
bad = js(keep); keep = [q for i, q in enumerate(keep) if i not in bad]
json.dump(keep, open(f"{HERE}/data/{S}.json", "w", encoding="utf-8", newline="\n"), ensure_ascii=False, indent=0)
print(S, len(keep), "kept,", sum(1 for q in keep if q.get("v")), "with figure,", f"{time.time() - t0:.0f} s", {f"{m}": sum(C[(m, k)][2] for k in g.KEYS) for m in dict.fromkeys(GEN + V1 + V2)})
