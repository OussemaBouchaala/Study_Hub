"""Gemini workers: generate images and narration audio for the academy, several jobs in parallel.

API keys are read from C:/Users/LeMonde/Desktop/Study_Hub_secrets/ (gemini.key and gemini_keys.txt, one per line),
outside the repo. They are never printed. Jobs rotate over the keys; a key that hits its quota (429) is skipped.

Usage
  python gemini_workers.py models                       list the models this key can use (pick image + TTS models)
  python gemini_workers.py run tasks.json [--workers 6] run a task list; results are written into academy/assets

Task list (JSON array). Two kinds:
  {"kind": "image", "out": "assets/img/gen/planif/erlang_callcenter.webp", "prompt": "...", "aspect": "16:9"}
  {"kind": "tts",   "out": "assets/audio/planif/m1_p02_f1_fr.wav", "text": "narration only, nothing else"}

Narration rule: the voice is chosen with the speechConfig voice parameter (VOICE below, a female prebuilt voice).
The text sent for TTS is the narration only, so the audio never contains instructions about the voice.
Each finished task is logged in scripts/gemini_done.json so a rerun skips it.
"""
import base64, concurrent.futures as cf, io, json, os, struct, sys, threading, time, urllib.request, urllib.error

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SECRETS = "C:/Users/LeMonde/Desktop/Study_Hub_secrets"
API = "https://generativelanguage.googleapis.com/v1beta"
IMAGE_MODEL = os.environ.get("SH_IMAGE_MODEL", "gemini-3.1-flash-image")
TTS_MODEL = os.environ.get("SH_TTS_MODEL", "gemini-3.8-flash-tts")
VOICE = os.environ.get("SH_VOICE", "Kore")          # female prebuilt voice; set by parameter, never in the text
DONE = os.path.join(ROOT, "scripts", "gemini_done.json")
lock = threading.Lock()


def load_keys():
    ks = []
    for name in ("gemini.key", "gemini_keys.txt"):
        fp = os.path.join(SECRETS, name)
        if os.path.exists(fp):
            ks += [l.strip() for l in open(fp, encoding="utf-8") if l.strip() and l.strip() not in ks]
    return ks


KEYS = load_keys()
_next = [0]
_dead = set()


def pick_key():
    with lock:
        live = [k for k in KEYS if k not in _dead] or KEYS
        k = live[_next[0] % len(live)]
        _next[0] += 1
        return k


def call(path, payload=None):
    url = f"{API}/{path}"
    data = json.dumps(payload).encode() if payload is not None else None
    for attempt in range(6):
        k = pick_key()
        req = urllib.request.Request(url, data=data, headers={"Content-Type": "application/json", "x-goog-api-key": k})
        try:
            with urllib.request.urlopen(req, timeout=180) as r:
                return json.loads(r.read())
        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", "replace")[:3000]
            if e.code == 429 and "PerDay" in body:
                with lock:
                    _dead.add(k)          # daily quota used up on this key: stop using it
            if e.code in (429, 500, 503) and attempt < 5:
                time.sleep(4 * (attempt + 1)); continue
            raise RuntimeError(f"HTTP {e.code}: {body[:300]}")


def models():
    res = call("models?pageSize=200")
    for m in res.get("models", []):
        print(m["name"].replace("models/", ""), "|", ",".join(m.get("supportedGenerationMethods", [])))


def save_webp(png_bytes, out):
    from PIL import Image
    img = Image.open(io.BytesIO(png_bytes)).convert("RGB")
    if img.width > 1600:
        img = img.resize((1600, round(img.height * 1600 / img.width)))
    img.save(out, "WEBP", quality=84, method=6)


def wav(pcm, rate=24000):
    hdr = b"RIFF" + struct.pack("<I", 36 + len(pcm)) + b"WAVEfmt " + struct.pack("<IHHIIHH", 16, 1, 1, rate, rate * 2, 2, 16) + b"data" + struct.pack("<I", len(pcm))
    return hdr + pcm


def do_task(t):
    out = os.path.join(ROOT, t["out"])
    os.makedirs(os.path.dirname(out), exist_ok=True)
    if t["kind"] == "image":
        payload = {"contents": [{"parts": [{"text": t["prompt"]}]}],
                   "generationConfig": {"responseModalities": ["IMAGE"], "imageConfig": {"aspectRatio": t.get("aspect", "16:9")}}}
        res = call(f"models/{t.get('model', IMAGE_MODEL)}:generateContent", payload)
        for part in res["candidates"][0]["content"]["parts"]:
            if "inlineData" in part:
                save_webp(base64.b64decode(part["inlineData"]["data"]), out)
                return "ok"
        raise RuntimeError("no image returned")
    if t["kind"] == "tts":
        payload = {"contents": [{"parts": [{"text": t["text"]}]}],
                   "generationConfig": {"responseModalities": ["AUDIO"],
                                        "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": t.get("voice", VOICE)}}}}}
        res = call(f"models/{t.get('model', TTS_MODEL)}:generateContent", payload)
        part = res["candidates"][0]["content"]["parts"][0]["inlineData"]
        open(out, "wb").write(wav(base64.b64decode(part["data"])))
        return "ok"
    raise RuntimeError("unknown kind " + t["kind"])


def run(tasks_file, workers):
    tasks = json.load(open(tasks_file, encoding="utf-8"))
    done = json.load(open(DONE, encoding="utf-8")) if os.path.exists(DONE) else {}
    todo = [t for t in tasks if t["out"] not in done]
    print(f"{len(todo)} tasks to run with {workers} Gemini workers ({len(tasks) - len(todo)} already done)")

    def job(t):
        try:
            do_task(t); r = "ok"
        except Exception as e:
            r = "ERR " + str(e)[:200]
        with lock:
            if r == "ok":
                done[t["out"]] = time.time()
                json.dump(done, open(DONE, "w", encoding="utf-8"), indent=1)
            print(f"[{threading.current_thread().name}] {r} {t['out']}", flush=True)
        return r

    with cf.ThreadPoolExecutor(workers, thread_name_prefix="gemini") as ex:
        results = list(ex.map(job, todo))
    print("finished:", sum(r == "ok" for r in results), "ok,", sum(r != "ok" for r in results), "failed")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    if len(sys.argv) < 2 or sys.argv[1] not in ("models", "run"):
        print(__doc__); sys.exit(1)
    if sys.argv[1] == "models":
        models()
    else:
        w = 6
        if "--workers" in sys.argv:
            w = int(sys.argv[sys.argv.index("--workers") + 1])
        run(sys.argv[2], w)
