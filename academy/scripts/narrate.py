"""Record the narration of scenes (animated explanations) and comics (module introductions) with a female Gemini voice.
Only the narration text is sent: the voice is a parameter, never an instruction in the text.
  python -P scripts/narrate.py list            how many clips exist / are missing
  python -P scripts/narrate.py run [--workers 3] [--max N]
Clips: assets/audio/<s>/<page>.<part>_<lang>.mp3 ; index: assets/data/audio.js. A rerun only makes the missing clips."""
import base64, concurrent.futures as cf, json, os, re, subprocess, sys, threading
import lameenc
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))  # python -P leaves the script folder out
import gemini_workers as g

ROOT = g.ROOT
ORDER = ["planif", "conduite", "iot", "entrepreneuriat", "mobiles", "eco", "arch", "indexation", "apprentissage", "devops"]
JS = r"""
const fs=require('fs'),vm=require('vm'),out=[];
for(const s of JSON.parse(process.argv[1])){const g={SHContent:{page:(k,o)=>{if(k.startsWith(s+'.'))(o.blocks||[]).forEach((b,i)=>{
 if(b.t==='scene')b.frames.forEach((f,j)=>out.push({s,key:`${k}.s${i}f${j}`,kind:'scene',parts:[f.say]}));
 if(b.t==='comic')out.push({s,key:`${k}.c${i}`,kind:'comic',parts:b.panels.map(p=>p.say),who:b.panels.map(p=>p.who)});});}},SHGlossary:{},SHCheat:{}};g.window=g;vm.createContext(g);
 for(const f of fs.readdirSync(`assets/content/${s}`).filter(f=>/^m\d+.*\.js$/.test(f)))vm.runInContext(fs.readFileSync(`assets/content/${s}/${f}`,'utf8'),g);}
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
        for kind in ("scene", "comic"):
            for it in (x for x in items if x["s"] == s and x["kind"] == kind):
                for l in ("fr", "aeb", "en"):
                    txt = [clean(p if isinstance(p, str) else p.get(l) or "") for p in it["parts"]]
                    if kind == "comic":
                        txt = [NAMES.get(w, {}).get(l, w) + ". " + x for w, x in zip(it["who"], txt)]
                    out.append({"key": it["key"], "lang": l, "text": "\n".join(txt), "out": f"assets/audio/{s}/{it['key']}_{l}.mp3"})
    return out


def make(c):
    res = g.call(f"models/{g.TTS_MODEL}:generateContent", {"contents": [{"parts": [{"text": c["text"]}]}], "generationConfig": {
        "responseModalities": ["AUDIO"], "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": g.VOICE}}}}})
    pcm = base64.b64decode(res["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
    sec = len(pcm) / 48000
    if sec < len(c["text"]) / 40:
        raise RuntimeError(f"clip too short ({sec:.0f}s for {len(c['text'])} characters)")
    e = lameenc.Encoder(); e.set_bit_rate(32); e.set_in_sample_rate(24000); e.set_channels(1); e.set_quality(2); e.silence()
    data = bytes(e.encode(pcm) + e.flush()); p = os.path.join(ROOT, c["out"]); os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p + ".part", "wb").write(data); os.replace(p + ".part", p)
    return sec


def index(cs):
    m = {}
    for c in cs:
        if os.path.exists(os.path.join(ROOT, c["out"])): m.setdefault(c["key"], []).append(c["lang"])
    with open(os.path.join(ROOT, "assets/data/audio.js"), "w", encoding="utf-8", newline="\n") as f:
        f.write("/* Recorded narration, rebuilt by scripts/narrate.py: page.part -> languages available */\nwindow.SHAudio = {\n" + ",\n".join(f'  "{k}": "{" ".join(v)}"' for k, v in m.items()) + "\n};\n")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    arg = lambda n, d: int(sys.argv[sys.argv.index(n) + 1]) if n in sys.argv else d
    cs = clips(); todo = [c for c in cs if not os.path.exists(os.path.join(ROOT, c["out"]))]
    print(f"{len(cs)} clips, {len(cs) - len(todo)} made, {len(todo)} missing, {sum(len(c['text']) for c in todo)} characters to read", flush=True)
    if sys.argv[1:2] == ["run"]:
        stop = threading.Event()

        def job(c):
            if stop.is_set(): return
            try: print(f"ok {c['out']} {make(c):.0f}s", flush=True)
            except Exception as e:
                print(f"ERR {c['out']} {str(e)[:220]}", flush=True)
                if len(g._dead) >= len(g.KEYS): stop.set()
        with cf.ThreadPoolExecutor(arg("--workers", 3)) as ex: list(ex.map(job, todo[:arg("--max", 10 ** 6)]))
        if stop.is_set(): print("STOPPED: daily quota used on every key")
    index(cs)
