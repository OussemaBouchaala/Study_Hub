// Author tool (not needed by learners): writes one thin HTML shell per curriculum step plus the hub pages.
// Usage: node academy/scripts/gen_pages.mjs
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const rel = (...p) => path.join(ROOT, ...p);
const exists = (p) => fs.existsSync(rel(p));

// Load curriculum in a sandbox
const sandbox = { console };
sandbox.window = sandbox;

vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(rel("assets/js/curriculum.js"), "utf8"), sandbox);
const curDir = rel("assets/curriculum");
const curFiles = fs.existsSync(curDir) ? fs.readdirSync(curDir).filter((f) => f.endsWith(".js")).sort() : [];
for (const f of curFiles) vm.runInContext(fs.readFileSync(path.join(curDir, f), "utf8"), sandbox, { filename: f });
const C = sandbox.window.SHCurriculum;

const CORE_HEAD = (r, title) => `<!DOCTYPE html>
<html lang="en" dir="ltr" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<link rel="icon" type="image/svg+xml" href="${r}assets/img/logo.svg">
<link rel="stylesheet" href="${r}assets/vendor/katex/katex.min.css">
<link rel="stylesheet" href="${r}assets/css/academy.css">
<script>try{var s=JSON.parse(localStorage.getItem("studyhub_academy_v1")||"{}");document.documentElement.setAttribute("data-theme",s.theme||"light");}catch(e){}</script>
</head>`;
const CORE_SCRIPTS = (r) => [
  "assets/vendor/katex/katex.min.js", "assets/vendor/katex/contrib/auto-render.min.js",
  "assets/js/storage_adapter.js", "assets/i18n/i18n_en.js", "assets/i18n/i18n_fr.js", "assets/i18n/i18n_aeb.js",
  "assets/js/i18n_engine.js", "assets/js/fsrs_srs.js", "assets/js/curriculum.js", "assets/data/cast.js", "assets/data/credits.js", "assets/data/audio.js", "assets/js/game_config.js",
].filter(exists).map((s) => `<script src="${r}${s}"></script>`);

function subjectAssets(s, r, withModule) {
  const out = [`assets/curriculum/${curFiles.find((f) => f.replace(/^\d+_/, "") === s.id + ".js") || s.id + ".js"}`,
    `assets/content/${s.id}/glossary.js`, `assets/content/${s.id}/cheatsheet.js`, `assets/js/sims/sim_${s.id}.js`];
  if (withModule) out.push(`assets/content/${s.id}/${withModule}.js`, `assets/content/${s.id}/videos.js`);
  return out.filter(exists).map((p) => `<script src="${r}${p}"></script>`);
}

let n = 0;
for (const s of C.subjects) {
  for (const m of s.modules) {
    for (const p of m.pages) {
      const r = "../../../";
      const html = `${CORE_HEAD(r, `${p.title.en} | ${s.title.en}`)}
<body data-root="${r}" data-page="${p.key}">
<noscript>This academy needs JavaScript enabled.</noscript>
${CORE_SCRIPTS(r).join("\n")}
${subjectAssets(s, r, m.id).join("\n")}
<script src="${r}assets/js/academy.js"></script>
<script src="${r}assets/js/notes.js"></script>
<script src="${r}assets/js/stats.js"></script>
</body>
</html>
`;
      const out = rel("pages", s.id, m.id, p.id + ".html");
      fs.mkdirSync(path.dirname(out), { recursive: true });
      fs.writeFileSync(out, html);
      n++;
    }
  }
}

const HUBS = [["index.html", "index", "Study Hub Academy"], ["curriculum.html", "map", "Curriculum map"], ["glossary.html", "glossary", "Glossary"],
  ["cheatsheet.html", "cheat", "Cheat sheet"], ["credits.html", "credits", "Credits"], ["resources.html", "resources", "Sources"], ["videos.html", "videos", "Videos"], ["game.html", "game", "Exam race"]];
for (const [file, kind, title] of HUBS) {
  const all = C.subjects.flatMap((s) => subjectAssets(s, "", null));
  const html = `${CORE_HEAD("", title + " | Study Hub Academy")}
<body data-root="" data-hub="${kind}">
<noscript>This academy needs JavaScript enabled.</noscript>
<div id="hub"></div>
${CORE_SCRIPTS("").join("\n")}
${all.join("\n")}${kind === "resources" ? '\n<script src="assets/data/resources.js"></script>\n<script src="assets/files/files.js"></script>' : ""}${kind === "videos" ? '\n<script src="assets/data/videos.js"></script>' : ""}${kind === "game" ? '\n<script src="assets/data/game/index.js"></script>\n<script src="assets/vendor/qrcode/qrcode.js"></script>\n<script src="assets/js/game.js"></script>' : ""}
<script src="assets/js/academy.js"></script>
<script src="assets/js/hub.js"></script>
<script src="assets/js/notes.js"></script>
<script src="assets/js/stats.js"></script>
</body>
</html>
`;
  fs.writeFileSync(rel(file), html);
}
// Explanation videos of all lessons in one file, for videos.html
const videos = [];
const vbox = { window: {}, console }; vbox.window.SHContent = vbox.SHContent = { page: (k, p) => { if (p && p.video) videos.push({ key: k, title: p.video.title, frames: p.video.frames }); } };
vm.createContext(vbox);
for (const s of C.subjects) for (const m of s.modules) { const f = rel("assets/content", s.id, m.id + ".js"); if (fs.existsSync(f)) vm.runInContext(fs.readFileSync(f, "utf8"), vbox, { filename: f }); }
for (const s of C.subjects) { const f = rel("assets/content", s.id, "videos.js"); if (fs.existsSync(f)) vm.runInContext(fs.readFileSync(f, "utf8"), vbox, { filename: f }); }
for (const [key, v] of Object.entries(vbox.window.SHVideoAdd || {})) if (!videos.some((x) => x.key === key)) videos.push({ key, title: v.title, frames: v.frames });
const order = C.subjects.flatMap((s) => s.modules.flatMap((m) => m.pages.map((p) => p.key))); videos.sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));
fs.writeFileSync(rel("assets/data/videos.js"), "/* Generated by scripts/gen_pages.mjs */\nwindow.SHVideos = " + JSON.stringify(videos) + ";\n");
console.log(`videos: ${videos.length}, subjects: ${C.subjects.length}, step pages: ${n}, hub pages: ${HUBS.length}`);
