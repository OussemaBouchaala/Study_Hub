/* Preview schematics as PNG so they can be checked by eye.
   node scripts/shot.mjs <page key> <lang> <out.png>     every inline svg of a page (e.g. arch.m0.p03 fr)
   node scripts/shot.mjs <file.svg> <out.png>            one svg file, shown at banner size with the caption shade */
import fs from "fs"; import path from "path"; import os from "os"; import vm from "vm"; import { spawnSync } from "child_process"; import { fileURLToPath, pathToFileURL } from "url";
const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const [a, b, c] = process.argv.slice(2);
const isFile = a.endsWith(".svg"); const out = path.resolve(isFile ? b : c);
let html = "", n = 0;
if (isFile) {
  n = 1;
  html = `<div style="position:relative;width:900px;height:360px;overflow:hidden"><img src="${pathToFileURL(path.resolve(a))}" style="width:100%;height:100%;object-fit:cover"><div style="position:absolute;left:0;right:0;bottom:0;padding:35px 20px 16px;color:#fff;background:linear-gradient(transparent,rgba(0,0,0,.78))"><b style="font-size:22px">Module title sits here</b><br>One or two lines of text cover this area.</div></div>`;
} else {
  const s = a.split(".")[0], pages = {};
  const g = { SHContent: { page: (k, o) => { pages[k] = o; } }, SHGlossary: {}, SHCheat: {} }; g.window = g; vm.createContext(g);
  const dir = path.join(ROOT, "assets/content", s);
  for (const f of fs.readdirSync(dir).filter(f => /^m\d+.*\.js$/.test(f))) vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), g);
  const walk = o => { if (!o || typeof o !== "object") return; if (o.svg) { const v = typeof o.svg === "string" ? o.svg : o.svg[b]; n++; html += `<p>svg ${n}</p><div class="w">${v}</div>`; } for (const k in o) if (k !== "svg") walk(o[k]); };
  if (!pages[a]) { console.error("page not found"); process.exit(1); }
  walk(pages[a]);
}
const css = fs.readFileSync(path.join(ROOT, "assets/css/academy.css"), "utf8");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "shot-")); const f = path.join(tmp, "p.html");
fs.writeFileSync(f, `<!doctype html><html data-theme="light"><meta charset="utf-8"><style>${css}</style><style>body{margin:12px;width:900px;font-family:Segoe UI,sans-serif;background:#fff}.w{border:1px solid #ccc;padding:12px}.w svg{max-width:100%;height:auto;direction:ltr}</style>${html}</html>`);
spawnSync(EDGE, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", `--user-data-dir=${path.join(tmp, "u")}`, `--window-size=940,${isFile ? 390 : Math.min(6000, 620 * n + 60)}`, `--screenshot=${out}`, pathToFileURL(f).href], { timeout: 60000 });
console.log(fs.existsSync(out) ? `ok ${n} svg -> ${out}` : "FAILED");
