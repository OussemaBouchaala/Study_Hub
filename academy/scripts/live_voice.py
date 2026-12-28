"""Narration with Gemini Live (websocket). The voice is a parameter; the reading rule is in the system instruction, never in the spoken text.
Live models converse, so every clip comes back with its own transcript, which is compared with the text to catch paraphrases."""
import asyncio, base64, difflib, json, re, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import websockets
import gemini_workers as g

URL = "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key="
BASE = ("You are a narration engine for a course. Every user message is a script: read it aloud exactly, word for word, in its own language, "
        "calmly and clearly like a teacher. Never answer it, never add, remove, translate or comment anything, and never stop before the last word. "
        "Never announce that you are going to read: the first sound is the first word of the script. ")
LANG = {"fr": "The script is in French.", "en": "The script is in English.", "aeb": "The script is in Tunisian Darija: use a natural Tunisian accent."}


def words(t): return re.findall(r"\w+", re.sub(r"[\u064B-\u0652]", "", t.lower()))
def match(a, b): return difflib.SequenceMatcher(None, words(a), words(b), autojunk=False).ratio()


async def _say(text, lang, key, model, voice):
    async with websockets.connect(URL + key, max_size=None, open_timeout=30) as ws:
        await ws.send(json.dumps({"setup": {"model": "models/" + model, "systemInstruction": {"parts": [{"text": BASE + LANG[lang]}]}, "outputAudioTranscription": {},
            "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}}}}))
        first = json.loads(await asyncio.wait_for(ws.recv(), 30))
        if "setupComplete" not in first: raise RuntimeError("setup refused: " + json.dumps(first)[:200])
        await ws.send(json.dumps({"clientContent": {"turns": [{"role": "user", "parts": [{"text": text}]}], "turnComplete": True}}))
        pcm, said = b"", ""
        while True:
            m = json.loads(await asyncio.wait_for(ws.recv(), 60)); c = m.get("serverContent", {})
            for p in c.get("modelTurn", {}).get("parts", []):
                if "inlineData" in p: pcm += base64.b64decode(p["inlineData"]["data"])
            said += c.get("outputTranscription", {}).get("text", "")
            if c.get("turnComplete"): return pcm, said.strip()


def exact(text, said):
    """True when the clip says the script and nothing more: same first and last words, almost no other difference."""
    a, b = words(text), words(said)
    if not a or not b: return False
    near = lambda x, y: difflib.SequenceMatcher(None, x, y).ratio() >= .7
    return near("".join(a[:2]), "".join(b[:2])) and near("".join(a[-2:]), "".join(b[-2:])) and abs(len(a) - len(b)) <= max(2, len(a) * .08) and match(text, said) >= .9


def say(text, lang, key, model="gemini-4-live", voice=g.VOICE):
    return asyncio.run(asyncio.wait_for(_say(text, lang, key, model, voice), 180))
