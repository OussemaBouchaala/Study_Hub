// Author tool: Darija texts must keep the original technical word in parentheses next to the Tunisian explanation.
//   node scripts/darija_terms.mjs extract   -> scripts/_logs/dj_items.json (texts shown in Darija, with their fr / en versions)
//   node scripts/darija_terms.mjs apply     -> inserts scripts/_logs/dj_add.json (made by darija_terms.py) in the source files; nothing else can change
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), L = path.join(ROOT, "scripts/_logs/");
const files = []; for (const d of fs.readdirSync(path.join(ROOT, "assets/content"))) for (const f of fs.readdirSync(path.join(ROOT, "assets/content", d))) if (/^(m\d+|glossary|cheatsheet)\.js$/.test(f)) files.push(["assets/content/" + d + "/" + f, d]);
for (const f of fs.readdirSync(path.join(ROOT, "assets/curriculum"))) files.push(["assets/curriculum/" + f, f.replace(".js", "")]);
function load(src) {
  const out = {}, g = { console }; g.window = g; g.SHContent = { pages: {}, page: (k, d) => { out[k] = d; } }; g.SHGlossary = {}; g.SHCheat = {}; let n = 0;
  g.SHCurriculum = { subjects: [], add: (x) => { out["cur" + n++] = x; }, register: (x) => { out["cur" + n++] = x; }, subject: (x) => { out["cur" + n++] = x; } };
  vm.runInNewContext(src, g); out.G = g.SHGlossary; out.C = g.SHCheat; out.S = g.SHCurriculum.subjects; return out;
}
/* visit every trilingual text; exam = quiz, exercise and flash blocks (shown in French), title = the site adds the English title itself */
function walk(o, f, p = "", exam = false, title = false, seen = new Set()) {
  if (!o || typeof o !== "object" || seen.has(o)) return; seen.add(o);
  if (typeof o.aeb === "string") { f(o, p, exam, title); return; }
  const ex = exam || ["quiz", "exercise", "flash"].includes(o.t), hd = o.t === "h2" || o.t === "h3";
  for (const k in o) walk(o[k], f, p + "." + k, ex, ["title", "label", "term"].includes(k) || (hd && k === "text"), seen);
}
const MATH = /\$\$[\s\S]*?\$\$|\$[^$\n]+?\$/g;
const unmath = (t) => t.replace(MATH, (m) => m.includes("<bdi") ? m.replace(/<bdi[^>]*>\(([^<]*)\)<\/bdi>/g, "$1").replace(/<\/?bdi[^>]*>/g, "") : m);
/* replace string literals by value */
function patch(src, map) {
  let out = "", i = 0, n = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === "/" && src[i + 1] === "/") { let j = src.indexOf("\n", i); if (j < 0) j = src.length; out += src.slice(i, j); i = j; continue; }
    if (c === "/" && src[i + 1] === "*") { const j = src.indexOf("*/", i) + 2; out += src.slice(i, j); i = j; continue; }
    if (c === '"' || c === "'" || c === "`") {
      let j = i + 1; while (src[j] !== c) j += src[j] === "\\" ? 2 : 1;
      const lit = src.slice(i, j + 1); let v = null; if (!(c === "`" && lit.includes("${"))) try { v = vm.runInNewContext("(" + (c === "`" ? "String.raw``+" : "") + lit + ")"); } catch (e) { /* kept */ }
      if (v !== null && map.has(v)) { out += JSON.stringify(map.get(v)); n++; } else out += lit; i = j + 1; continue;
    }
    out += c; i++;
  }
  return [out, n];
}
const mode = process.argv[2];
if (mode === "extract") {
  const seen = new Map(); let mathBad = 0, id = 0;
  for (const [f, s] of files) walk(load(fs.readFileSync(path.join(ROOT, f), "utf8")), (o, p, exam, title) => {
    if (exam || o.aeb === o.fr || o.aeb === o.en || /<svg/.test(o.aeb)) return;
    if (unmath(o.aeb) !== o.aeb) mathBad++;
    if (title || !/[\u0600-\u06ff]{3}/.test(o.aeb)) return;
    const k = s + "|" + o.aeb; if (!seen.has(k)) seen.set(k, { id: id++, s, p, aeb: unmath(o.aeb), raw: o.aeb, fr: o.fr || "", en: o.en || "" });
  });
  /* simulator labels: L("en", "fr", "aeb"), plain text (some are drawn on a canvas) */
  for (const f of fs.readdirSync(path.join(ROOT, "assets/js/sims"))) { const src = fs.readFileSync(path.join(ROOT, "assets/js/sims", f), "utf8"), sb = "sim_" + f.replace(/^sim_|\.js$/g, "");
    for (const m of src.matchAll(/\bL\(\s*("(?:[^"\\]|\\.)*")\s*,\s*("(?:[^"\\]|\\.)*")\s*,\s*("(?:[^"\\]|\\.)*")\s*\)/g)) { const [en, fr, aeb] = [1, 2, 3].map((i) => JSON.parse(m[i])), k = sb + "|" + aeb; if (aeb !== fr && /[\u0600-\u06ff]{3}/.test(aeb) && !seen.has(k)) seen.set(k, { id: id++, s: sb, p: f, aeb, raw: aeb, fr, en }); } }
  const a = [...seen.values()]; fs.writeFileSync(L + "dj_items.json", JSON.stringify(a));
  const c = {}; a.forEach((x) => { c[x.s] = (c[x.s] || 0) + 1; }); console.log(a.length, "texts,", a.reduce((n, x) => n + x.aeb.length, 0), "characters,", mathBad, "texts with damaged formulas", c);
}
if (mode === "apply") {
  const items = JSON.parse(fs.readFileSync(L + "dj_items.json", "utf8")), add = JSON.parse(fs.readFileSync(L + "dj_add.json", "utf8")), by = {};
  for (const x of items) { const v = add[x.id] || x.aeb; if (v !== x.raw) (by[x.s] = by[x.s] || new Map()).set(x.raw, v); }
  let total = 0, rest = 0;
  for (const [f, s] of files) {
    const fp = path.join(ROOT, f), src = fs.readFileSync(fp, "utf8"), before = load(src), map = new Map(by[s] || []);
    walk(before, (o) => { if (!map.has(o.aeb) && unmath(o.aeb) !== o.aeb) map.set(o.aeb, unmath(o.aeb)); });
    /* words drawn inside a picture are left alone */
    const svgs = []; walk(before, (o) => { for (const l of ["aeb", "fr", "en"]) if (/<svg/.test(o[l] || "")) svgs.push(o[l]); }); const sv = svgs.join("\n"); for (const k of [...map.keys()]) if (sv && sv.includes(k.replace(/<[^>]*>/g, ""))) map.delete(k);
    if (!map.size) continue;
    /* some files write "(Term)" and a helper adds the bdi tags: look for that form too */
    const bare = (t) => t.replace(/<bdi dir="ltr">(\([^<]*\))<\/bdi>/g, "$1"), lits = new Map(map); for (const [k, v] of map) if (bare(k) !== k || bare(v) !== v) if (!lits.has(bare(k))) lits.set(bare(k), bare(v));
    const [out, n] = patch(src, lits); if (!n) continue;
    /* proof: after the change every text is the same, except the planned ones */
    const A = [], B = []; const flat = (o, a, sn = new Set()) => { if (typeof o === "string") a.push(o); else if (o && typeof o === "object" && !sn.has(o)) { sn.add(o); for (const k in o) { a.push(k); flat(o[k], a, sn); } } };
    flat(before, A); flat(load(out), B); if (A.length !== B.length) throw new Error("structure changed " + f);
    let left = 0; A.forEach((x, i) => { const w = map.has(x) ? map.get(x) : x; if (B[i] !== w) { if (B[i] === x) left++; else throw new Error("unplanned change " + f + ": " + x.slice(0, 80)); } });
    fs.writeFileSync(fp, out); total += n; if (left) { rest += left; if (process.argv[3]) A.forEach((x, i) => { if (map.has(x) && B[i] === x) console.log(f, x.slice(0, 140)); }); }
  }
  for (const f of fs.readdirSync(path.join(ROOT, "assets/js/sims"))) { const map = by["sim_" + f.replace(/^sim_|\.js$/g, "")]; if (!map) continue; const fp = path.join(ROOT, "assets/js/sims", f), [out, n] = patch(fs.readFileSync(fp, "utf8"), map); new vm.Script(out); fs.writeFileSync(fp, out); total += n; }
  console.log(total, "texts updated,", rest, "built by code and not changed");
}
