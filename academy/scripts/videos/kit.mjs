/* Drawing kit for the explanation videos. Canvas 800 x 450. Every helper returns an SVG string; a frame is a join of strings.
   Header zone y 0-60 (head), drawing zone y 70-395 (default of the layouts), note zone y 400-445 (note). */
export const C = { ink: "#1B2430", blue: "#0072B2", green: "#00805F", orange: "#D55E00", amber: "#E69F00", pink: "#A3487C", sky: "#56B4E9", grey: "#8A94A3", line: "#C9D1DB", bg: "#F7F9FC", white: "#FFFFFF" };
const TINT = { blue: "#D6E9F5", green: "#CDE9E0", orange: "#F9DDCB", amber: "#FBEBC8", pink: "#F0DAE6", sky: "#DDF0FB", grey: "#E9EDF2", ink: "#DDE1E7", white: "#FFFFFF" };
const col = (c) => C[c] || c || C.blue, tint = (c) => TINT[c] || "#FFFFFF";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const W = (t, z) => { let w = 0; for (const ch of String(t)) w += /[iljt.,:;'|!() ]/.test(ch) ? .34 : /[mwMW@%]/.test(ch) ? .9 : /[A-Z0-9=+]/.test(ch) ? .65 : .56; return w * z; };
function wrap(t, w, z) { const out = []; for (const para of String(t).split("\n")) { let l = ""; for (const x of para.split(" ")) { const n = l ? l + " " + x : x; if (l && W(n, z) > w) { out.push(l); l = x; } else l = n; } out.push(l); } return out; }
const T = (x, y, s, z, c, a, b) => `<text x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" font-family="Segoe UI, Arial, sans-serif" font-size="${z}" font-weight="${b === false ? 400 : 600}" fill="${c}" text-anchor="${a || "middle"}">${esc(s)}</text>`;
/** Text centred on (x,y), wrapped at w. o: {c,size,a:"start|middle|end",bold} */
export function text(x, y, s, o = {}) { const z = o.size || 20, l = wrap(s, o.w || 760, z); return l.map((t, i) => T(x, y + z * .35 + (i - (l.length - 1) / 2) * z * 1.22, t, z, col(o.c || "ink"), o.a, o.bold)).join(""); }
/** Rounded box with a text that shrinks to fit. o: {c, on (strong colour), dim, dash, size, round, pop (appears softly)} */
export function box(x, y, w, h, s = "", o = {}) {
  let z = o.size || 24, l; for (; z > 13; z--) { l = wrap(s, w - 14, z); if (l.length * z * 1.22 <= h - 8 && l.every((t) => W(t, z) <= w - 12)) break; } l = wrap(s, w - 14, z);
  if (l.length * z * 1.22 > h || l.some((t) => W(t, z) > w - 4)) console.warn(`  text too long for its box (${w}x${h}): "${s}"`);
  const c = o.c || "blue", f = o.on ? col(c) : tint(c);
  return `<g${o.dim ? ' opacity=".35"' : ""}${o.pop ? ' class="vk-pop"' : ""}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.round ?? 12}" fill="${f}" stroke="${col(c)}" stroke-width="${o.on ? 4 : 2.5}"${o.dash ? ' stroke-dasharray="7 6"' : ""}/>${s === "" ? "" : l.map((t, i) => T(x + w / 2, y + h / 2 + z * .35 + (i - (l.length - 1) / 2) * z * 1.22, t, z, o.on && !["amber", "sky"].includes(c) ? "#FFFFFF" : C.ink)).join("")}</g>`;
}
export const circle = (x, y, r, s = "", o = {}) => `<g${o.dim ? ' opacity=".35"' : ""}${o.pop ? ' class="vk-pop"' : ""}><circle cx="${x}" cy="${y}" r="${r}" fill="${o.on ? col(o.c) : tint(o.c || "blue")}" stroke="${col(o.c)}" stroke-width="${o.on ? 4 : 2.5}"/>${s === "" ? "" : text(x, y, s, { size: o.size || Math.max(13, Math.min(20, r * .55)), w: r * 1.8, c: o.on && !["amber", "sky"].includes(o.c) ? "white" : "ink" })}</g>`;
/** Arrow; o: {c, dash, flow (moving dashes), t (label), dx, dy (label shift), both, w, dim, plain (no head)} */
export function arrow(x1, y1, x2, y2, o = {}) {
  const c = col(o.c || "ink"), a = Math.atan2(y2 - y1, x2 - x1), tip = (x, y, a) => `<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${(x - 14 * Math.cos(a - .42)).toFixed(1)} ${(y - 14 * Math.sin(a - .42)).toFixed(1)}L${(x - 14 * Math.cos(a + .42)).toFixed(1)} ${(y - 14 * Math.sin(a + .42)).toFixed(1)}Z" fill="${c}"/>`;
  const e = o.plain ? 0 : 9, s = o.both ? 9 : 0, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, flat = Math.abs(Math.sin(a)) < .5;
  return `<g${o.dim ? ' opacity=".35"' : ""}><path d="M${(x1 + s * Math.cos(a)).toFixed(1)} ${(y1 + s * Math.sin(a)).toFixed(1)}L${(x2 - e * Math.cos(a)).toFixed(1)} ${(y2 - e * Math.sin(a)).toFixed(1)}" stroke="${c}" stroke-width="${o.w || 3}" fill="none"${o.dash || o.flow ? ' stroke-dasharray="9 7"' : ""}${o.flow ? ' class="vk-flow"' : ""}/>${o.plain ? "" : tip(x2, y2, a)}${o.both ? tip(x1, y1, a + Math.PI) : ""}${o.t ? text(mx + (o.dx ?? (flat ? 0 : 10)), my + (o.dy ?? (flat ? -15 : 0)), o.t, { size: o.size || 16, c: o.c || "ink", a: flat ? "middle" : "start", w: o.tw || 300 }) : ""}</g>`;
}
export const line = (x1, y1, x2, y2, o = {}) => arrow(x1, y1, x2, y2, { ...o, plain: true });
export const head = (s, c) => text(400, 36, s, { size: 28, c: c || "blue", w: 770 });
export const note = (s, c) => text(400, 420, s, { size: 21, c: c || "ink", w: 770 });
const st = (o, i, n) => { const on = [].concat(o.on ?? -1), show = o.show ?? n; return i >= show ? null : { on: on.includes(i), dim: o.focus && !on.includes(i), pop: i === show - 1 && show < n }; };
const colr = (o, i) => (o.colors ? o.colors[i % o.colors.length] : o.c || "blue");
/** Boxes in a row joined by arrows. o: {on, show, focus, y, h, colors, c, labels:[text above arrow i], x0, x1, noArrow, flow} */
export function flow(items, o = {}) {
  const n = items.length, x0 = o.x0 ?? 30, x1 = o.x1 ?? 770, gap = o.gap ?? (o.labels ? 70 : 36), w = (x1 - x0 - gap * (n - 1)) / n, h = o.h || 120, y = o.y ?? 165; let r = "";
  items.forEach((s, i) => { const q = st(o, i, n); if (!q) return; const x = x0 + i * (w + gap); if (i && !o.noArrow) r += arrow(x - gap + 2, y + h / 2, x - 2, y + h / 2, { t: o.labels && o.labels[i - 1], tw: gap + 20, size: 14, flow: o.flow, c: q.on ? colr(o, i) : "ink" }); r += box(x, y, w, h, s, { c: colr(o, i), ...q, size: o.size }); }); return r;
}
/** Vertical numbered list. o: {on, show, focus, x, w, y, h, colors, num:false} */
export function steps(items, o = {}) {
  const n = items.length, y = o.y ?? 72, H = o.h ?? 320, g = 9, h = Math.min(62, (H - g * (n - 1)) / n), x = o.x ?? 90, w = o.w ?? 620; let r = "";
  items.forEach((s, i) => { const q = st(o, i, n); if (!q) return; const yy = y + i * (h + g); if (o.num !== false) { r += circle(x + 22, yy + h / 2, Math.min(20, h / 2), String(i + 1), { c: colr(o, i), on: true, dim: q.dim, size: 18 }); r += box(x + 54, yy, w - 54, h, s, { c: colr(o, i), ...q, size: o.size || 23 }); } else r += box(x, yy, w, h, s, { c: colr(o, i), ...q, size: o.size || 23 }); }); return r;
}
/** Two columns: a = {t, items, c}, b = same. o: {show:[na,nb], on:"a"|"b"} */
export function compare(a, b, o = {}) {
  return [a, b].map((s, k) => { const x = k ? 415 : 25, c = s.c || (k ? "orange" : "blue"), dim = o.on && o.on !== "ab"[k], n = o.show ? o.show[k] : s.items.length, h = Math.min(62, (265 - 8 * (s.items.length - 1)) / s.items.length);
    return `<g${dim ? ' opacity=".35"' : ""}>` + box(x, 70, 360, 46, s.t, { c, on: true, size: 21 }) + s.items.slice(0, n).map((t, i) => box(x, 126 + i * (h + 8), 360, h, t, { c, size: 21 })).join("") + "</g>"; }).join("");
}
/** Horizontal bars. rows: [{l, v, t (text shown), c}]. o: {max, show, on, x (label width)} */
export function bars(rows, o = {}) {
  const max = o.max || Math.max(...rows.map((r) => r.v)), n = rows.length, x = o.x || 210, h = Math.min(52, 300 / n - 14), y0 = o.y ?? 80, W0 = 790 - x - 120;
  return rows.map((r, i) => { const q = st(o, i, n); if (!q) return ""; const y = y0 + i * (h + 14), w = Math.max(3, W0 * r.v / max); return `<g${q.dim ? ' opacity=".35"' : ""}>` + text(x - 12, y + h / 2, r.l, { a: "end", size: 17, w: x - 24 }) + `<rect x="${x}" y="${y}" width="${w.toFixed(1)}" height="${h}" rx="6" fill="${col(r.c || colr(o, i))}"${q.pop ? ' class="vk-pop"' : ""}/>` + text(x + w + 10, y + h / 2, r.t ?? r.v, { a: "start", size: 18, w: 125 }) + "</g>"; }).join("");
}
/** Sequence diagram. actors: names; msgs: [from, to, text, {c, dash, self note}] ; o: {n: how many messages are visible (last one is animated)} */
export function seq(actors, msgs, o = {}) {
  const k = actors.length, xs = actors.map((_, i) => 100 + i * (600 / (k - 1))), n = o.n ?? msgs.length, dy = Math.min(48, 270 / msgs.length), bw = Math.min(180, 600 / (k - 1) - 16);
  let r = xs.map((x) => line(x, 116, x, 392, { c: "line", w: 3 })).join("") + actors.map((a, i) => box(xs[i] - bw / 2, 70, bw, 46, a, { c: colr(o, i), size: 18 })).join("");
  msgs.slice(0, n).forEach((m, i) => { const y = 146 + i * dy, p = m[3] || {}, last = i === n - 1; if (m[0] === m[1]) { r += box(xs[m[0]] - 85, y - 16, 170, Math.min(32, dy - 4), m[2], { c: p.c || "amber", size: 15, on: last }); return; } r += arrow(xs[m[0]], y, xs[m[1]], y, { t: m[2], c: p.c || (last ? "orange" : "blue"), dash: p.dash, flow: last && !p.dash, dy: -11, size: 15, tw: 590 }); }); return r;
}
/** Table. head: [..], rows: [[..]]. o: {show: rows visible, hot: [[r,c],...] cells strong, row: strong row index, y, h, x, w} */
export function table(hd, rows, o = {}) {
  const x = o.x ?? 40, w = (o.w ?? 720) / hd.length, y = o.y ?? 74, h = Math.min(50, (o.h ?? 316) / (rows.length + 1)), hot = (o.hot || []).map(String);
  return hd.map((t, j) => box(x + j * w, y, w, h, t, { c: "blue", on: true, round: 0, size: 20 })).join("") + rows.slice(0, o.show ?? rows.length).map((r, i) => r.map((t, j) => box(x + j * w, y + (i + 1) * h, w, h, String(t), { c: o.row === i || hot.includes([i, j].join()) ? "orange" : "grey", on: hot.includes([i, j].join()), round: 0, size: 20 })).join("")).join("");
}
/** Ring of steps. o: {on, show, focus, colors, mid: centre text} */
export function cycle(items, o = {}) {
  const n = items.length, cx = 400, cy = 232, rx = 265, ry = 118, bw = 184, bh = 64, p = items.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; }); let r = "";
  const edge = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.min((bw / 2 + 6) / Math.abs(dx || 1e-6), (bh / 2 + 6) / Math.abs(dy || 1e-6), .45); return [a[0] + dx * t, a[1] + dy * t]; };
  items.forEach((_, i) => { if (!st(o, i, n)) return; const j = (i + 1) % n; if (!st(o, j, n)) return; const s = edge(p[i], p[j]), e = edge(p[j], p[i]); r += arrow(s[0], s[1], e[0], e[1], { c: "grey", flow: [].concat(o.on ?? -1).includes(j) }); });
  items.forEach((s, i) => { const q = st(o, i, n); if (q) r += box(p[i][0] - bw / 2, p[i][1] - bh / 2, bw, bh, s, { c: colr(o, i), ...q, size: 20 }); }); return r + (o.mid ? text(cx, cy, o.mid, { size: 20, w: 230 }) : "");
}
/** Layers, first = top. o: {on, show, focus, colors, x, w, side: [text on the right of each layer]} */
export function layers(items, o = {}) {
  const n = items.length, h = Math.min(58, 316 / n), x = o.x ?? (o.side ? 40 : 170), w = o.w ?? (o.side ? 330 : 460);
  return items.map((s, i) => { const q = st(o, i, n); if (!q) return ""; const y = 76 + i * h; return box(x, y, w, h - 5, s, { c: colr(o, i), ...q, round: 6, size: 21 }) + (o.side && o.side[i] ? text(x + w + 18, y + h / 2 - 2, o.side[i], { a: "start", size: 16, w: 770 - x - w - 18, c: q.on ? "orange" : "ink" }) : ""); }).join("");
}
/** Tree. node = {t, c, on, dim, k:[children], e: text on the edge to its parent}. */
export function tree(root, o = {}) {
  const leaves = (n) => n.k && n.k.length ? n.k.reduce((s, k) => s + leaves(k), 0) : 1, depth = (n) => 1 + Math.max(0, ...(n.k || []).map(depth)), D = depth(root), L = leaves(root), uw = 760 / L, bh = o.bh || 50, vg = D > 1 ? (318 - bh) / (D - 1) : 0; let e = "", b = "";
  (function go(n, x, d, w) { const cx = x + w / 2, y = 74 + d * vg, bw = Math.min(o.bw || 170, w - 10); b += box(cx - bw / 2, y, bw, bh, n.t, { c: n.c || "blue", on: n.on, dim: n.dim, size: 17 }); let xx = x; for (const k of n.k || []) { const kw = leaves(k) * uw, kx = xx + kw / 2; e += arrow(cx, y + bh, kx, y + vg, { c: k.on ? k.c || "blue" : "grey", t: k.e, size: 15, dim: k.dim }); go(k, xx, d + 1, kw); xx += kw; } })(root, 20, 0, 760); return e + b;
}
/** Curves. o: {x:[min,max], y:[min,max], xl, yl, curves:[{f, c, t}], marks:[{x,y,t,c,drop}], xt:[ticks], yt:[ticks]}. Plot area x 90-740, y 80-360. */
export function plot(o) {
  const X = (v) => 90 + 650 * (v - o.x[0]) / (o.x[1] - o.x[0]), Y = (v) => 360 - 280 * (v - o.y[0]) / (o.y[1] - o.y[0]);
  let r = arrow(90, 360, 755, 360, { w: 2.5 }) + arrow(90, 360, 90, 68, { w: 2.5 }) + text(755, 388, o.xl || "", { a: "end", size: 16 }) + text(100, 72, o.yl || "", { a: "start", size: 16 });
  for (const v of o.xt || []) r += line(X(v), 360, X(v), 366, { w: 2 }) + text(X(v), 376, v, { size: 14, bold: false }); for (const v of o.yt || []) r += line(84, Y(v), 90, Y(v), { w: 2 }) + text(80, Y(v), v, { a: "end", size: 14, bold: false });
  for (const c of o.curves || []) { let d = "", pen = "M"; for (let i = 0; i <= 120; i++) { const x = o.x[0] + (o.x[1] - o.x[0]) * i / 120, y = c.f(x); if (!isFinite(y) || y > o.y[1] || y < o.y[0]) { pen = "M"; continue; } d += pen + X(x).toFixed(1) + " " + Y(y).toFixed(1); pen = "L"; } r += `<path d="${d}" fill="none" stroke="${col(c.c)}" stroke-width="4"${c.dash ? ' stroke-dasharray="9 7"' : ""}/>`; if (c.t) r += text(X(c.at ?? o.x[1] * .8), Y(c.f(c.at ?? o.x[1] * .8)) - 18, c.t, { c: c.c, size: 17 }); }
  for (const m of o.marks || []) { if (m.drop) r += line(X(m.x), 360, X(m.x), Y(m.y), { dash: true, c: m.c || "orange", w: 2 }) + line(90, Y(m.y), X(m.x), Y(m.y), { dash: true, c: m.c || "orange", w: 2 }); r += `<circle cx="${X(m.x).toFixed(1)}" cy="${Y(m.y).toFixed(1)}" r="8" fill="${col(m.c || "orange")}"/>`; if (m.t) r += text(X(m.x) + (m.dx ?? 14), Y(m.y) + (m.dy ?? -16), m.t, { a: "start", size: 17, c: m.c || "orange" }); } return r;
}
/** Formula lines, one under the other. o: {on, show} */
export const formula = (lines, o = {}) => steps(lines, { num: false, x: 130, w: 540, size: 24, c: "blue", ...o, on: o.on ?? (o.show ?? lines.length) - 1 });
export const svg = (s) => `<svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="450" rx="14" fill="${C.bg}"/>${[].concat(s).join("")}</svg>`;
