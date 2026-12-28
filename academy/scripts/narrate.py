"""Record the narration of scenes (animated explanations) and comics (module introductions) with a female Gemini voice.
Only the narration text is sent: the voice is a parameter, never an instruction in the text.
  python -P scripts/narrate.py list            how many clips exist / are missing
  python -P scripts/narrate.py run [--workers 3] [--max N]
Clips: assets/audio/<s>/<page>.<part>_<lang>.mp3 ; index: assets/data/audio.js. A rerun only makes the missing clips."""
import base64, concurrent.futures as cf, itertools, json, os, re, subprocess, sys, threading, time, urllib.error, urllib.request
import lameenc
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))  # python -P leaves the script folder out
import gemini_workers as g
import live_voice

ROOT = g.ROOT
# The free tier allows 10 clips a day per model and key; every model has the same female voice.
MODELS = ["gemini-3.8-flash-tts", "gemini-3.1-flash-tts-preview", "gemini-3.8-flash-lite-tts", "gemini-2.5-flash-preview-tts"]
slots = [(m, k) for m in MODELS for k in g.KEYS]
turn, lock = itertools.count(), threading.Lock()


class NoQuota(Exception): pass


def speak(text):
    body = json.dumps({"contents": [{"parts": [{"text": text}]}], "generationConfig": {"responseModalities": ["AUDIO"],
        "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": g.VOICE}}}}}).encode()
    err = ""
    for _ in range(40):
        with lock:
            if not slots: raise NoQuota("daily quota used on every model and key")
            slot = slots[next(turn) % len(slots)]
        try:
            r = urllib.request.Request(f"{g.API}/models/{slot[0]}:generateContent", data=body, headers={"Content-Type": "application/json", "x-goog-api-key": slot[1]})
            with urllib.request.urlopen(r, timeout=240) as f: res = json.loads(f.read())
            return base64.b64decode(res["candidates"][0]["content"]["parts"][0]["inlineData"]["data"]), slot[0]
        except urllib.error.HTTPError as e:
            b = e.read().decode("utf-8", "replace"); err = f"{slot[0]} HTTP {e.code} {b[:150]}"
            if e.code == 429 and "PerDay" in b:
                with lock:
                    if slot in slots: slots.remove(slot)
            elif e.code in (429, 500, 503): time.sleep(8)
            else: raise RuntimeError(err)
        except (KeyError, IndexError): err = slot[0] + " returned no audio"
    raise RuntimeError(err)
ORDER = ["planif", "conduite", "iot", "entrepreneuriat", "mobiles", "eco", "arch", "indexation", "apprentissage", "devops"]
JS = r"""
const fs=require('fs'),vm=require('vm'),out=[];
for(const s of JSON.parse(process.argv[1])){const g={SHContent:{page:(k,o)=>{if(k.startsWith(s+'.')&&o.video)o.video.frames.forEach((f,j)=>out.push({s,key:`${k}.svf${j}`,kind:'video',parts:[f.say]}));if(k.startsWith(s+'.'))(o.blocks||[]).forEach((b,i)=>{
 if(b.t==='scene')b.frames.forEach((f,j)=>out.push({s,key:`${k}.s${i}f${j}`,kind:'scene',parts:[f.say]}));
 if(b.t==='comic')out.push({s,key:`${k}.c${i}`,kind:'comic',parts:b.panels.map(p=>p.say),who:b.panels.map(p=>p.who)});});}},SHGlossary:{},SHCheat:{}};g.window=g;vm.createContext(g);
 for(const f of fs.readdirSync(`assets/content/${s}`).filter(f=>/^m\d+.*\.js$/.test(f)))vm.runInContext(fs.readFileSync(`assets/content/${s}/${f}`,'utf8'),g);
 const vf=`assets/content/${s}/videos.js`;if(fs.existsSync(vf)){vm.runInContext(fs.readFileSync(vf,'utf8'),g);for(const [k,o] of Object.entries(g.SHVideoAdd||{}))if(k.startsWith(s+'.'))o.frames.forEach((f,j)=>out.push({s,key:`${k}.svf${j}`,kind:'video',extra:1,parts:[f.say]}));}}
console.log(JSON.stringify(out));"""
NAMES = {"karim": {"en": "Dr. Karim", "fr": "Dr. Karim", "aeb": "الدكتور كريم"}, "youssef": {"en": "Youssef", "fr": "Youssef", "aeb": "يوسف"}}


def clean(t):
    t = re.sub(r"<br\s*/?>", ". ", t); t = re.sub(r"<[^>]+>", "", t)
    t = re.sub(r"\$+([^$]*)\$+", lambda m: re.sub(r"[{}_^]", " ", re.sub(r"\\(?:text|mathrm)\b", "", m[1])).replace("\\", " "), t)
    return re.sub(r"\s+", " ", t.replace("**", "").replace("`", "").replace("&lt;", "<").replace("&gt;", ">").replace("&amp;", "&")).strip()


def clips():
    r = subprocess.run(["node", "-e", JS, json.dumps(ORDER)], cwd=ROOT, capture_output=True, encoding="utf-8", check=True)
    items = json.loads(r.stdout); out = []
    for s in ORDER:
        for kind in ("video", "scene", "comic"):
            for it in (x for x in items if x["s"] == s and x["kind"] == kind):
                for l in ("fr", "aeb", "en"):
                    txt = [clean(p if isinstance(p, str) else p.get(l) or "") for p in it["parts"]]
                    if kind == "comic":
                        txt = [NAMES.get(w, {}).get(l, w) + ". " + x for w, x in zip(it["who"], txt)]
                    out.append({"extra": it.get("extra", 0), "s": s, "key": it["key"], "lang": l, "text": "\n".join(txt), "parts": txt, "out": f"assets/audio/{s}/{it['key']}_{l}.mp3"})
    # Videos first, French then English. Darija clips already on disk stay listed, no new ones are made (user, 2026-12-28)
    return sorted(out, key=lambda c: (".svf" not in c["key"], c["extra"], ("fr", "en", "aeb").index(c["lang"])))


def live(c):
    """Gemini 4 Live, one short paragraph at a time; a clip that adds or drops words is recorded again (up to 5 times)."""
    out = []
    for part in c["parts"]:
        why = ""
        for n in range(5):
            try:
                pcm, said = live_voice.say(part, c["lang"], g.KEYS[next(turn) % len(g.KEYS)])
                if live_voice.exact(part, said) and len(pcm) / 48000 > len(part) / 40: break
                why = "not word for word: " + said[:120]
            except Exception as e:
                why = f"{type(e).__name__} {str(e)[:120]}"; time.sleep(3 * (n + 1))
        else: raise RuntimeError(why)
        out.append(pcm)
    return (b"\0" * 16800).join(out), "live"      # 0.35 s of silence between the speakers of a dialogue


def make(c):
    pcm, model = live(c)
    sec = len(pcm) / 48000
    if sec < len(c["text"]) / 40:
        raise RuntimeError(f"clip too short ({sec:.0f}s for {len(c['text'])} characters)")
    e = lameenc.Encoder(); e.set_bit_rate(32); e.set_in_sample_rate(24000); e.set_channels(1); e.set_quality(2); e.silence()
    data = bytes(e.encode(pcm) + e.flush()); p = os.path.join(ROOT, c["out"]); os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p + ".part", "wb").write(data); os.replace(p + ".part", p)
    return f"{sec:.0f}s {model}"


def index(cs):
    m = {}
    for c in cs:
        if os.path.exists(os.path.join(ROOT, c["out"])): m.setdefault(c["key"], []).append(c["lang"])
    with open(os.path.join(ROOT, "assets/data/audio.js"), "w", encoding="utf-8", newline="\n") as f:
        f.write("/* Recorded narration, rebuilt by scripts/narrate.py: page.part -> languages available */\nwindow.SHAudio = {\n" + ",\n".join(f'  "{k}": "{" ".join(v)}"' for k, v in m.items()) + "\n};\n")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    arg = lambda n, d: int(sys.argv[sys.argv.index(n) + 1]) if n in sys.argv else d
    new = sys.argv[sys.argv.index("--new") + 1].split(",") if "--new" in sys.argv else ORDER  # subjects whose new videos are final
    cs = clips(); todo = [c for c in cs if c["lang"] != "aeb" and c["text"] and (not c["extra"] or c["s"] in new) and not os.path.exists(os.path.join(ROOT, c["out"]))]
    print(f"{len(cs)} clips, {len(cs) - len(todo)} made, {len(todo)} missing, {sum(len(c['text']) for c in todo)} characters to read", flush=True)
    if sys.argv[1:2] == ["run"]:
        stop, done = threading.Event(), itertools.count(1)

        def job(c):
            if stop.is_set(): return
            try:
                print(f"ok {c['out']} {make(c)}", flush=True)
                if next(done) % 40 == 0:
                    with lock: index(cs)      # the site can play the new clips during a long run
            except NoQuota: stop.set()
            except Exception as e: print(f"ERR {c['out']} {str(e)[:220]}", flush=True)
        with cf.ThreadPoolExecutor(arg("--workers", 3)) as ex: list(ex.map(job, todo[:arg("--max", 10 ** 6)]))
        if stop.is_set(): print("STOPPED: daily quota used on every model and key, run again tomorrow")
    index(cs)
