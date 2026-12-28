"""Generate academy images with Antigravity agents (agy CLI, project MyStudides), several agents in parallel.

  python agy_images.py <tasks.json> [--workers 6]

Each image task {"kind": "image", "out": "assets/img/...webp", "prompt": "...", "aspect": "16:9"} is sent to its own
Antigravity conversation. The agent only generates the image (no shell commands, no file edits) and replies with the
path of the image it produced; this script converts it to WebP at "out". Finished outputs are skipped on rerun.
"""
import concurrent.futures as cf, json, os, re, subprocess, sys, threading, time
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AGY = os.path.expanduser("~/.gemini/bin/agy.exe")
lock = threading.Lock()


def agy(args, timeout=900):
    r = subprocess.run([AGY] + args + ["--project", "MyStudides", "--mode", "accept-edits", "--output-format", "json",
                       "--print-timeout", f"{timeout - 60}s"], capture_output=True, text=True, encoding="utf-8",
                       errors="replace", timeout=timeout, cwd=os.path.join(ROOT, ".."))
    raw = (r.stdout or "").strip()
    try:
        j = json.loads(raw[raw.index("{"):])
        return j.get("conversation_id"), j.get("response", "")
    except Exception:
        return None, raw + (r.stderr or "")


def find_path(text):
    for m in re.findall(r"([A-Za-z]:[\\/][^\s\"'<>|]+?\.(?:png|jpg|jpeg|webp))", text or ""):
        p = m.replace("\\", "/")
        if os.path.exists(p):
            return p
    return None


def one(t):
    out = os.path.join(ROOT, t["out"])
    if os.path.exists(out):
        return "skip"
    aspect = t.get("aspect", "16:9")
    prompt = ("Use the image-generator subagent to generate exactly one image, aspect ratio " + aspect + ". Description: " + t["prompt"] +
              " Any person shown must be an adult man. No women or girls anywhere in the image, including in the background. Strictly no text, letters, captions, logos or watermark inside the image. Do not run shell commands and do not edit "
              "any file. When the image exists on disk, reply with only its absolute file path.")
    cid, resp = agy(["-p", prompt])
    p = find_path(resp)
    polls = 0
    while not p and cid and polls < 10:
        time.sleep(45); polls += 1
        _, resp = agy(["-r", cid, "-p", "If the image-generator has produced the image, reply ONLY with its absolute file path. "
                       "If it is not finished yet reply WAIT. Do not run commands, do not start a new image."])
        p = find_path(resp)
    if not p:
        return "ERR no image path: " + (resp or "").strip()[-160:]
    os.makedirs(os.path.dirname(out), exist_ok=True)
    im = Image.open(p).convert("RGB")
    if im.width > 1600:
        im = im.resize((1600, round(im.height * 1600 / im.width)), Image.LANCZOS)
    im.save(out, "WEBP", quality=84, method=6)
    return "ok"


def main():
    tasks = [t for t in json.load(open(sys.argv[1], encoding="utf-8")) if t.get("kind") == "image"]
    w = int(sys.argv[sys.argv.index("--workers") + 1]) if "--workers" in sys.argv else 6
    print(f"{len(tasks)} image tasks, {w} Antigravity agents in parallel", flush=True)

    def job(t):
        try:
            r = one(t)
        except Exception as e:
            r = "ERR " + str(e)[:200]
        with lock:
            print(f"{r} {t['out']}", flush=True)
        return r

    with cf.ThreadPoolExecutor(w) as ex:
        res = list(ex.map(job, tasks))
    print("finished:", sum(r in ("ok", "skip") for r in res), "ok/skip,", sum(r.startswith("ERR") for r in res), "failed")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
