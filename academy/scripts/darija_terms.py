"""Find, in each Darija text, the translated technical words whose original word is missing.
Gemini only proposes (phrase in the text, original word); every proposal is checked here before it is accepted:
the phrase must be in the text, the word must exist in the French or English version, and only a parenthesis is added.
  python -P darija_terms.py [--only subj,..] [--max BATCHES] [--workers 8]     then: node scripts/darija_terms.mjs apply
"""
import concurrent.futures as cf, json, os, re, sys, threading, time, urllib.request, urllib.error
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gemini_workers as g
L = os.path.join(g.ROOT, "scripts", "_logs"); MODEL = os.environ.get("SH_TEXT_MODEL", "gemini-3.8-flash,gemini-3.7-flash,gemini-3.6-flash,gemini-3.5-flash"); lock = threading.Lock()
COMBOS = [[m, k, 0, 0, 0] for m in MODEL.split(",") for k in g.KEYS]   # model, key, busy until, calls now, calls done
ORDER = "planif conduite iot entrepreneuriat mobiles eco indexation arch normes apprentissage ethical devops cyberops".split()   # exam dates
RULE = """You edit a revision website for Tunisian engineering students. Each item has a Tunisian Darija text ("aeb") and its French ("fr") and English ("en") versions.
Problem: some technical words were translated into Arabic and the student no longer recognises them. The student must see the ORIGINAL technical word in parentheses right after its Arabic translation, because the exam uses the original word.

For each item list the technical words of the course that are translated or paraphrased in Arabic in "aeb" and whose original word is NOT already written there in Latin letters.
- "after": the Arabic words copied EXACTLY from "aeb" (the shortest phrase that translates the term, normally 1 to 4 words, the whole noun phrase, so that a parenthesis placed right after it reads well). Never cut a noun from its adjective.
- "term": the original word, copied from "fr" (the course is in French). If French students normally use the English word (Handover, Load Balancer, Deep Learning, Threat Intelligence) and it is in "en" or "fr", use the English word. Singular or plural as in the text. 1 to 4 words, no article, no explanation.
Only real technical or course vocabulary: concepts, methods, protocols, components, metrics, models, attack names, standards vocabulary, economics or management concepts asked in the exam. NOT everyday words (problem, example, day, student, phone, money, team, question, exam, exercise, page, slide, course, answer, price, company, people, step, table, figure).
Each term once per item, at its first occurrence. Be complete: in an enumeration of steps, principles, criteria or components, treat every member the same way. At most 8 terms per item. If nothing is missing, leave the item out.
Answer JSON only: [{"id": 12, "add": [{"after": "...", "term": "..."}]}]
ITEMS:
"""
VOCAB = {}  # all French and English text of a subject
norm = lambda t: re.sub(r"[\s\-‑'’]+", " ", re.sub(r"<[^>]*>", "", t)).lower().strip()
AR = "\u0621-\u065f\u0670-\u06d3"


def put(it, adds):
    t, bad, n = it["aeb"], [], 0
    for a in adds[:8]:
        ph, term = str(a.get("after", "")).strip(), str(a.get("term", "")).strip(" ()")
        why = None; hit = None
        if not ph or not term or not re.search(r"[A-Za-z]", term) or re.search(r"[<>$" + AR + "]", term) or len(term.split()) > 5: why = "bad term"
        elif norm(term) not in norm(it["fr"]) and norm(term) not in norm(it["en"]) and norm(term) not in VOCAB.get(it["s"], ""): why = "term not in fr/en"
        elif norm(term) in norm(t): why = "already there"
        else:
            masked = re.sub(r"\$\$.*?\$\$|\$[^$\n]+?\$|<bdi.*?</bdi>|<code.*?</code>|`[^`]*`|<[^>]*>", lambda m: "\0" * len(m.group(0)), t, flags=re.S)
            for m in re.finditer(re.escape(ph), masked):
                e = m.end()
                if (e < len(t) and re.match(f"[{AR}0-9A-Za-z]", t[e])) or not re.fullmatch("[وف]?[بلك]?(ال|ل)?", re.search(f"[{AR}]*$", t[:m.start()]).group(0)): continue
                hit = e; break
            if hit is None: why = "phrase not found"
            else:
                k = hit; m = re.match(r"(</(?:b|strong|i|em|dfn|u|mark|span)>|\*\*)+", t[k:]); k += m.end() if m else 0
                if re.match(r"\s*(<bdi[^>]*>)?\(", t[k:]): why = "parenthesis already there"
                else: t = t[:k] + (f' ({term})' if it["s"].startswith("sim_") else f' <bdi dir="ltr">({term})</bdi>') + t[k:]; n += 1
        if why: bad.append((why, ph, term))
    return t, n, bad


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    arg = lambda n, d: sys.argv[sys.argv.index(n) + 1] if n in sys.argv else d
    items = json.load(open(f"{L}/dj_items.json", encoding="utf-8")); only = arg("--only", ""); byid = {i["id"]: i for i in items}
    for i in items: VOCAB[i['s']] = VOCAB.get(i['s'], '') + ' | ' + norm(i['fr']) + ' | ' + norm(i['en'])
    raw_f = f"{L}/dj_raw.jsonl"; raw = {}
    if os.path.exists(raw_f):
        for l in open(raw_f, encoding="utf-8"): d = json.loads(l); raw.update({int(k): v for k, v in d.items()})
    todo = [i for i in items if i["id"] not in raw and (not only or i["s"] in only.split(","))]; todo.sort(key=lambda i: (ORDER.index(i['s'].replace('sim_', '')), i['id'])); batches, cur, size = [], [], 0
    for i in todo:
        if cur and (len(cur) >= 110 or size > 24000 or cur[0]["s"] != i["s"]): batches.append(cur); cur, size = [], 0
        cur.append(i); size += len(i["aeb"]) * 2 + len(i["fr"])
    if cur: batches.append(cur)
    batches = batches[:int(arg("--max", 10 ** 6))]; print(len(todo), "texts,", len(batches), "batches", flush=True)

    def job(b):
        pay = [{"id": i["id"], "aeb": i["aeb"], "fr": i["fr"], "en": i["en"][:600]} for i in b]
        body = json.dumps({"contents": [{"parts": [{"text": RULE + json.dumps(pay, ensure_ascii=False)}]}], "generationConfig": {"responseMimeType": "application/json", "temperature": 0.1}}).encode()
        for n in range(24):
            with lock: free = [c for c in COMBOS if c[2] <= time.time()]; c = min(free, key=lambda c: c[3]) if free else None; c and c.__setitem__(3, c[3] + 1)
            if not c: time.sleep(5); err = "every model busy"; continue
            try:
                q = urllib.request.Request(f"{g.API}/models/{c[0]}:generateContent", data=body, headers={"Content-Type": "application/json", "x-goog-api-key": c[1]})
                r = json.loads(urllib.request.urlopen(q, timeout=280).read())
                out = json.loads("".join(p.get("text", "") for p in r["candidates"][0]["content"]["parts"] if not p.get("thought"))); c[4] += 1; break
            except urllib.error.HTTPError as e:
                t = e.read().decode("utf-8", "replace"); err = f"HTTP {e.code}"; c[2] = time.time() + (10 ** 6 if e.code == 404 or "PerDay" in t else 30)
            except Exception as e: err = f"{type(e).__name__} {str(e)[:100]}"
            finally:
                with lock: c[3] -= 1
        else: print("ERR", b[0]["id"], err, flush=True); return
        ids = {i["id"] for i in b}; d = {i: [] for i in ids}
        for x in out:
            if x.get("id") in ids: d[x["id"]] = x.get("add") or []
        with lock: open(raw_f, "a", encoding="utf-8").write(json.dumps(d, ensure_ascii=False) + "\n"); raw.update(d)
    t0 = time.time()
    with cf.ThreadPoolExecutor(int(arg("--workers", 8))) as ex: list(ex.map(job, batches))
    print({f"{c[0]}/{i % len(g.KEYS)}": c[4] for i, c in enumerate(COMBOS)})
    done, n, bads = {}, 0, {}
    for i, a in raw.items():
        t, k, bad = put(byid[i], a)
        if k: done[i] = t; n += k
        for w, *_ in bad: bads[w] = bads.get(w, 0) + 1
    json.dump(done, open(f"{L}/dj_add.json", "w", encoding="utf-8"), ensure_ascii=False)
    print(f"{len(raw)} texts read, {len(done)} changed, {n} words added, refused {bads}, {time.time() - t0:.0f} s")
