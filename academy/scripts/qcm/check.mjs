// reads candidate questions (JSON array on stdin), prints [[index, reason]] for those that cannot be used
import { render } from "./figs.mjs"; import fs from "node:fs";
const A = JSON.parse(fs.readFileSync(0, "utf8")), bad = [], S = (v) => v == null ? "" : typeof v === "object" ? String(v.fr ?? "") + "|" + String(v.en ?? "") : String(v), mx = (v) => Math.max(...S(v).split("|").map((x) => x.length));
function fig(s) {
  const e = (c, m) => { if (c) throw new Error(m); }, seen = new Set();
  if (s.t === "table") { const n = Math.max(...s.rows.map((r) => r.length)); e(n > 6 || s.rows.length > 9 || s.rows.some((r) => r.length !== n) || (s.head && s.head.length !== n), "table size"); e(s.rows.concat([s.head || []]).some((r) => r.some((c) => mx(c) > (n > 4 ? 32 : n > 3 ? 48 : 90))), "long cell"); }
  else if (s.t === "flow") { e(s.nodes.length < 2 || s.nodes.some((n) => !Number.isInteger(n.c) || !Number.isInteger(n.r) || n.c + (n.w || 1) > 4 || n.r > 6 || n.c < 0 || n.r < 0), "flow size"); s.nodes.forEach((n) => { for (let i = 0; i < (n.w || 1); i++) { const k = n.c + i + "," + n.r; e(seen.has(k), "nodes overlap"); seen.add(k); } e(mx(n.text) > 60 || !S(n.text), "node text"); }); s.edges.forEach((x) => e(x.a === x.b || mx(x.text) > 24, "edge")); }
  else if (s.t === "seq") { e(s.actors.length < 2 || s.actors.length > 5 || !s.msgs.length || s.msgs.length > 13, "seq size"); s.msgs.forEach((m) => e(!(m.a >= 0 && m.a < s.actors.length && m.b >= 0 && m.b < s.actors.length) || mx(m.text) > 70, "msg")); }
  else if (s.t === "bars") { const v = s.series ? s.series.map((q) => q.v) : [s.v]; e(s.x.length < 2 || s.x.length > 9 || v.some((a) => a.length !== s.x.length || a.some((n) => typeof n !== "number" || n < 0)) || v.length > 3 || s.x.some((x) => mx(x) > 22), "bars"); }
  else if (s.t === "lines") { e(!s.series.length || s.series.length > 4 || s.series.some((q) => q.pts.length < 2 && !q.dots || q.pts.some((p) => p.length !== 2 || p.some((n) => typeof n !== "number"))), "lines"); }
  else if (s.t === "slots") { e(s.rows.length > 9 || s.rows.some((r) => r.cells.length > 12 || r.cells.some((c) => mx(c && c.x !== undefined ? c.x : c) > 16)), "slots"); }
  else if (s.t === "code") { const L = S(s.text).split("|")[0].split("\n"); e(L.length > 26 || L.some((x) => x.length > 84), "code size"); }
  else throw new Error("type " + s.t);
}
A.forEach((q, i) => { try {
  const n = q.fr.o.length; if (n < 3 || n > 5 || q.en.o.length !== n) throw new Error("options"); if (!Number.isInteger(q.m || 1) || (q.m || 1) >= n) throw new Error("m");
  for (const l of ["fr", "en"]) { const x = q[l]; if (!x.q || !x.e || x.q.length > 900 || x.e.length > 1200 || x.o.some((o) => !o || o.length > 220) || new Set(x.o.map((o) => String(o).trim().toLowerCase())).size !== n) throw new Error(l + " text"); if (/undefined|NaN|\\n|\*\*|```/.test(JSON.stringify([x.q, x.o, x.e]).replace(/\\\\n/g, "\\n") ) ) throw new Error("markup"); const f = (JSON.stringify(x).match(/\$/g) || []).length; if (f % 2) throw new Error("$"); }
  const M = q.m || 1, good = Math.max(...q.fr.o.slice(0, M).map((x) => x.length)), wrong = Math.max(...q.fr.o.slice(M).map((x) => x.length)); if (good > wrong * 1.5 && good - wrong > 45) throw new Error("right option too long");
  if (/<(?!\/?(b|sub|sup|br|i|code)\b)[a-z]/i.test(q.fr.q + q.fr.o.join() + q.fr.e + q.en.q)) throw new Error("tag");
  if (q.v) { const V = Array.isArray(q.v) ? q.v : [q.v]; if (V.length > 2) throw new Error("figures"); V.forEach(fig); for (const l of ["fr", "en"]) if (/NaN|undefined|Infinity|\[object/.test(render(q.v, l))) throw new Error("render"); }
  else if (/ci-dessous|ci-contre|ci-dessus|(le|ce|du) (schéma|graphique|tableau|diagramme|code) (suivant|donné|montre)|figure ci/i.test(q.fr.q)) throw new Error("figure missing");
} catch (e) { bad.push([i, e.message]); } });
console.log(JSON.stringify(bad));
