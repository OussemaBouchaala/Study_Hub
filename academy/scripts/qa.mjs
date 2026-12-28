// Offline QA suite. Usage: node scripts/qa.mjs [subject]
// Checks: 1 syntax, 2 coverage (en/fr/aeb), 3 offline purity, 4 asset integrity, 5 Darija style,
//         6 RTL/CSS logical properties, 7 zero emoji/icon, 8 structure (quiz answers valid, exam sources, cast).
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const only = process.argv[2] || null;
const P0 = [], P1 = [], P2 = [];
const rel = (p) => path.relative(ROOT, p).replace(/\\/g, "/");
function walk(d, out = []) { if (!fs.existsSync(d)) return out; for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (!/_exam_pages|node_modules|vendor/.test(f)) walk(p, out); } else out.push(p); } return out; }

const jsFiles = walk(path.join(ROOT, "assets")).filter((f) => f.endsWith(".js") && !f.includes(path.join("assets", "vendor")));
// 1. syntax
for (const f of jsFiles) { try { execFileSync(process.execPath, ["--check", f], { stdio: "pipe" }); } catch (e) { P0.push(`syntax: ${rel(f)}: ${String(e.stderr).split("\n").slice(0, 4).join(" ")}`); } }

// load data
const sb = { console }; sb.window = sb; sb.document = { documentElement: { dir: "ltr" } }; vm.createContext(sb);
const load = (f) => { try { vm.runInContext(fs.readFileSync(f, "utf8"), sb, { filename: f }); } catch (e) { P0.push(`load: ${rel(f)}: ${e.message}`); } };
load(path.join(ROOT, "assets/js/curriculum.js"));
for (const f of walk(path.join(ROOT, "assets/curriculum"))) if (f.endsWith(".js")) load(f);
// a module file that no curriculum lists is never shown to learners: skip it
const inSite = (f) => { const m = f.replace(/\\/g, "/").match(/content\/([^/]+)\/(m\d+)\.js$/); if (!m) return true; const s = sb.SHCurriculum.get(m[1]); return !s || s.modules.some((x) => x.id === m[2]); };
for (const f of walk(path.join(ROOT, "assets/content"))) if (f.endsWith(".js") && inSite(f)) load(f);
load(path.join(ROOT, "assets/data/cast.js"));
const C = sb.SHCurriculum, pages = sb.SHContent.pages, gloss = sb.SHGlossary || {};
const subjects = C.subjects.filter((s) => !only || s.id === only);

const tri = (v, where, required = true) => {
  if (v == null) { if (required) P1.push(`missing text: ${where}`); return; }
  if (typeof v === "string") return;
  const exam = /\((quiz|exercise|flash)\)/.test(where); // these blocks are in English and French only
  for (const l of exam ? ["en", "fr"] : ["en", "fr", "aeb"]) if (!v[l]) P1.push(`missing ${l}: ${where}`);
};
const texts = []; // [where, lang, string]
function collect(v, where) {
  if (v == null) return;
  if (typeof v === "string") { texts.push([where, "*", v]); return; }
  if (Array.isArray(v)) { v.forEach((x, i) => collect(x, where + "[" + i + "]")); return; }
  if (typeof v === "object") {
    if ("en" in v || "fr" in v || "aeb" in v) { for (const l of /\((quiz|exercise|flash)\)/.test(where) ? ["en", "fr"] : ["en", "fr", "aeb"]) if (typeof v[l] === "string") texts.push([where, l, v[l]]); return; }
    for (const k of Object.keys(v)) collect(v[k], where + "." + k);
  }
}

const TEXT_KEYS = ["text", "title", "subtitle", "caption", "say", "q", "a", "explain", "statement", "hint", "solution", "label", "items", "options", "why", "head", "rows", "credit", "ref", "source"];
const srcRefs = [];
function checkBlocks(blocks, where, s) {
  (blocks || []).forEach((b, i) => {
    const w = `${where}#${i}(${b.t})`;
    for (const k of ["src", "scan", "poster", "img"]) if (typeof b[k] === "string") srcRefs.push([w, b[k], s]);
    if (b.t === "quiz") (b.items || []).forEach((it, j) => {
      tri(it.q, `${w}.q${j}`); tri(it.explain, `${w}.q${j}.explain`);
      if (it.type !== "tf") {
        if (!Array.isArray(it.options) || it.options.length < 2) P0.push(`quiz options: ${w}.q${j}`);
        else if (!(it.answer >= 0 && it.answer < it.options.length)) P0.push(`quiz answer index: ${w}.q${j}`);
        else if (!it.why) P2.push(`quiz without per-option why: ${w}.q${j}`);
      }
    });
    if (b.t === "flash") { const ids = new Set(); (b.cards || []).forEach((c, j) => { tri(c.q, `${w}.c${j}.q`); tri(c.a, `${w}.c${j}.a`); if (c.id && ids.has(c.id)) P1.push(`duplicate flashcard id '${c.id}': ${w}`); ids.add(c.id); }); }
    if (b.t === "exercise") { if (!b.source) P1.push(`exercise without source: ${w}`); tri(b.statement, `${w}.statement`); if (b.solution && b.official == null) P1.push(`exercise official flag missing: ${w}`); }
    if (b.t === "comic") (b.panels || []).forEach((p, j) => { if (!sb.SHCast[p.who]) P0.push(`unknown cast member '${p.who}': ${w}.${j}`); tri(p.say, `${w}.panel${j}`); if (p.img) srcRefs.push([w, p.img, s]); });
    if (b.t === "slide") { if (!b.ref) P1.push(`slide without ref: ${w}`); }
    if (b.t === "sim" && !fs.existsSync(path.join(ROOT, `assets/js/sims/sim_${s.id}.js`))) P0.push(`sim file missing for ${w}`);
    if (b.t === "scene") (b.frames || []).forEach((f, j) => tri(f.say, `${w}.frame${j}`));
    for (const k of ["text", "title", "caption", "statement", "label"]) if (b[k] != null && typeof b[k] !== "string") tri(b[k], `${w}.${k}`, false);
    if (b.blocks) checkBlocks(b.blocks, w, s);
    if (b.a && b.a.src) srcRefs.push([w, b.a.src, s]); if (b.b && b.b.src) srcRefs.push([w, b.b.src, s]);
    if (b.solution && b.solution.blocks) checkBlocks(b.solution.blocks, w + ".sol", s);
    if (b.hint && b.hint.blocks) checkBlocks(b.hint.blocks, w + ".hint", s);
    collect(b, w);
  });
}

// 2. coverage + 8 structure
for (const s of subjects) {
  tri(s.title, `${s.id}.title`); tri(s.summary, `${s.id}.summary`);
  if (s.photo) srcRefs.push([s.id + ".photo", s.photo, s]);
  for (const m of s.modules) {
    tri(m.title, `${s.id}.${m.id}.title`); collect(m.title, `${s.id}.${m.id}.title`);
    for (const p of m.pages) {
      tri(p.title, `${p.key}.title`); collect(p.title, `${p.key}.title`);
      const d = pages[p.key];
      if (!d) { P0.push(`no content for page ${p.key}`); continue; }
      if (!d.blocks || !d.blocks.length) P0.push(`empty page ${p.key}`);
      if (d.subtitle) tri(d.subtitle, `${p.key}.subtitle`);
      collect(d.subtitle, `${p.key}.subtitle`);
      checkBlocks(d.blocks, p.key, s);
      if (d.video) { tri(d.video.title, `${p.key}.video.title`); checkBlocks([{ t: "scene", title: d.video.title, frames: d.video.frames }], `${p.key}.video`, s); if (!(d.video.frames || []).every((f) => f.svg)) P1.push(`video frame without drawing: ${p.key}`); }
      if (!fs.existsSync(path.join(ROOT, p.file))) P1.push(`html shell missing (run gen_pages): ${p.file}`);
      if (p.type === "lesson" && !(d.blocks || []).some((b) => b.t === "slide" || (b.blocks || []).some((x) => x.t === "slide"))) P2.push(`lesson without course slide: ${p.key}`);
    }
  }
  for (const [k, e] of Object.entries(gloss[s.id] || {})) { tri(e.term, `glossary.${s.id}.${k}`); tri(e.def, `glossary.${s.id}.${k}.def`); collect(e, `glossary.${s.id}.${k}`); }
}
// glossary keys used
for (const [w, l, t] of texts) { for (const m of t.matchAll(/data-g="([^"]+)"/g)) { const s = w.split(".")[0]; if (!(gloss[s] && gloss[s][m[1]])) P1.push(`glossary key '${m[1]}' not defined (${w})`); } }

// 4. assets
const tasks = new Set();
for (const s of subjects) { const tf = path.join(ROOT, `assets/content/${s.id}/image_tasks.json`); if (fs.existsSync(tf)) { try { for (const t of JSON.parse(fs.readFileSync(tf, "utf8"))) tasks.add(t.out); } catch (e) { P0.push(`bad JSON ${rel(tf)}`); } } }
let pending = 0;
for (const [w, src] of srcRefs) {
  if (/^https?:/.test(src)) { P0.push(`external URL: ${w}: ${src}`); continue; }
  if (!fs.existsSync(path.join(ROOT, src))) { if (tasks.has(src)) pending++; else P1.push(`missing asset: ${w}: ${src}`); }
}

// 3. offline purity
for (const f of walk(ROOT).filter((f) => /\.(js|html|css)$/.test(f) && !f.includes("vendor") && !f.includes(path.sep + "scripts" + path.sep))) {
  const t = fs.readFileSync(f, "utf8");
  /* online files: game.js (live messages between players) and stats.js (anonymous visit counter) */
  if (!/(game|stats)\.js$/.test(f) && /\bfetch\s*\(|XMLHttpRequest|type\s*=\s*["']module["']/.test(t)) P0.push(`network/module code: ${rel(f)}`);
  if (/(src|href)\s*=\s*["']https?:\/\//i.test(t) || /url\(\s*["']?https?:/i.test(t) || /@import\s+url\(["']?https?:/i.test(t)) P0.push(`external URL: ${rel(f)}`);
}
// 6. CSS logical properties
for (const f of walk(path.join(ROOT, "assets/css"))) {
  const t = fs.readFileSync(f, "utf8");
  for (const m of t.matchAll(/(?:^|[;{\s])((?:margin|padding|border)-(?:left|right)|text-align:\s*(?:left|right)|(?<![-\w])(?:left|right)\s*:)/gm)) P1.push(`physical property '${m[1].trim()}' in ${rel(f)}`);
}
// 7. emoji / icons + 5. Darija style
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{2190}-\u{21FF}\u{2700}-\u{27BF}\u{2713}\u{2714}\u{2716}\u{2705}\u{274C}]/u;
for (const [w, l, t] of texts) {
  if (EMOJI.test(t)) P1.push(`emoji/icon character in ${w} [${l}]: ${t.match(EMOJI)[0]}`);
  if (l === "aeb") {
    const plain = t.replace(/<[^>]+>/g, " ").replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, " ");
    if (/[\u0660-\u0669\u06F0-\u06F9]/.test(plain)) P1.push(`Eastern Arabic digits in ${w}`);
    if (/[a-zA-Z]{3,}/.test(plain) && !/<bdi dir="ltr">|<code>|\$/.test(t) && plain.replace(/[^a-zA-Z]/g, "").length > 2) P2.push(`Latin word without <bdi dir="ltr"> in ${w}: ${plain.slice(0, 60)}`);
    const first = plain.trim().replace(/^[\s\-\d.()،:]+/, "");
    if (first && /^[A-Za-z]/.test(first) && !/^(QCM|TD|TP)\b/.test(first)) P2.push(`Darija text starts with a Latin word in ${w}: ${first.slice(0, 40)}`);
    if (/[\u0600-\u06FF]/.test(plain) === false && plain.trim().length > 12) P2.push(`aeb text has no Arabic in ${w}`);
    for (const msa of ["سوف ", "لذلك ", "هكذا ", "إنّه يجب", "ليس "]) if (plain.includes(msa)) P2.push(`possible MSA '${msa.trim()}' in ${w}`);
  }
}

const out = [`QA ${only || "all"}: subjects ${subjects.length}, pages ${subjects.reduce((n, s) => n + s.sequence.length, 0)}, texts ${texts.length}, images pending generation ${pending}`];
out.push(`P0 (blocking): ${P0.length}`, ...P0.slice(0, 60).map((x) => "  " + x));
out.push(`P1 (must fix): ${P1.length}`, ...P1.slice(0, 80).map((x) => "  " + x));
out.push(`P2 (review): ${P2.length}`, ...P2.slice(0, 40).map((x) => "  " + x));
console.log(out.join("\n"));
process.exit(P0.length || P1.length ? 1 : 0);
