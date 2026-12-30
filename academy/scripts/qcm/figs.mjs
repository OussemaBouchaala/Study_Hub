// Author tool: draws the figures of the advanced questions. A figure is plain data ({t:"table"|"bars"|"lines"|"flow"|"seq"|"code"|"slots"|"hex"...});
// every label is a string or {fr,en}. render(spec, lang) returns an HTML string that follows the theme (classes in academy.css, .g-fig).
export const esc = (s) => String(s).replace(/&(?!#?\w+;)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const W = 460, r1 = (x) => Math.round(x * 10) / 10;
const tr = (v, l) => v == null ? "" : typeof v === "object" ? (v[l] ?? v.fr ?? v.en ?? "") : String(v);
const num = (x, l) => { let s = Math.abs(x) >= 1e5 ? String(x) : String(+(+x).toPrecision(6)); s = s.replace("-", "−"); return l === "fr" ? s.replace(".", ",") : s; };
const cw = (s, f = 13) => [...s].reduce((n, c) => n + (/[ilj.,:;'|!()\[\] ]/.test(c) ? .33 : /[MWmw@%]/.test(c) ? .88 : /[A-Z0-9ΔΣΩ]/.test(c) ? .64 : .54), 0) * f;
export function wrap(s, w, f = 13) { const out = []; for (const part of String(s).split("\n")) { let cur = ""; for (const x of part.split(" ")) { const t = cur ? cur + " " + x : x; if (cur && cw(t, f) > w) { out.push(cur); cur = x; } else cur = t; } out.push(cur); } return out; }
const text = (x, y, s, o = {}) => `<text x="${r1(x)}" y="${r1(y)}"${o.a ? ` text-anchor="${o.a}"` : ""}${o.f ? ` font-size="${o.f}"` : ""}${o.b ? ' font-weight="700"' : ""}${o.c ? ` class="${o.c}"` : ""}${o.r ? ` transform="rotate(${o.r} ${r1(x)} ${r1(y)})"` : ""}>${esc(s)}</text>`;
const lines = (x, y, ls, o = {}) => ls.map((s, i) => text(x, y + i * (o.lh || 16), s, o)).join("");
const svg = (w, h, body, label) => `<svg viewBox="0 0 ${r1(w)} ${r1(h)}" role="img" aria-label="${esc(label || "figure").replace(/"/g, "&quot;")}">${body}</svg>`;
const mark = `<defs><marker id="gfa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="ar"/></marker></defs>`;

function ticks(lo, hi, n = 5) { const raw = (hi - lo) / n, p = 10 ** Math.floor(Math.log10(raw)), s = (p < 10 && p >= 1 ? [1, 2, 5, 10] : [1, 2, 2.5, 5, 10]).map((k) => k * p).find((k) => k >= raw - 1e-12), out = []; for (let v = Math.ceil(lo / s - 1e-9) * s; v <= hi + s * 1e-6; v += s) out.push(+v.toPrecision(10)); return out; }

const T = {
  table(s, l) {
    const cell = (c, tag, on) => `<${tag}${on ? ' class="hl"' : ""}>${esc(tr(c, l))}</${tag}>`, hl = new Set((s.hl || []).map((x) => x.join()));
    return `<div class="g-tab"><table>${s.head ? `<thead><tr>${s.head.map((c) => cell(c, "th")).join("")}</tr></thead>` : ""}<tbody>${s.rows.map((r, i) => `<tr>${r.map((c, j) => cell(c, s.side && !j ? "th" : "td", hl.has(i + "," + j))).join("")}</tr>`).join("")}</tbody></table></div>`;
  },
  code(s, l) { return `<pre class="g-code-b" dir="ltr"><code>${esc(tr(s.text, l))}</code></pre>`; },
  // vertical bars: x labels, one or several series
  bars(s, l) {
    const S = s.series || [{ v: s.v }], n = s.x.length, max = s.max ?? Math.max(...S.flatMap((q) => q.v)) * 1.12, tk = ticks(0, max, 4), L0 = Math.max(50, 26 + Math.max(...tk.map((v) => cw(num(v, l), 12)))), lw = S.length > 1 ? S.map((q) => 34 + cw(tr(q.name, l), 12)) : [], two = lw.reduce((a, c) => a + c, 0) > W - L0 - 6 ? 18 * (S.length - 1) : 0, top = S.length > 1 ? 34 + two : 16, B = 205 + two, gw = (W - L0 - 8) / n, bw = Math.min(46, gw * .78 / S.length); let b = "";
    const Y = (v) => B - (v / max) * (B - top);
    tk.forEach((v) => { b += `<path class="gr" d="M${L0} ${r1(Y(v))}H${W - 6}"/>` + text(L0 - 6, Y(v) + 4, num(v, l), { a: "end", f: 12 }); });
    S.forEach((q, k) => q.v.forEach((v, i) => { const x = L0 + gw * (i + .5) - bw * S.length / 2 + k * bw; b += `<rect class="c${k + 1}" x="${r1(x + 1)}" y="${r1(Y(v))}" width="${r1(bw - 2)}" height="${r1(B - Y(v))}" rx="2"/>`; if (s.values !== false && bw > 15) b += text(x + bw / 2, Y(v) - 4, num(v, l), { a: "middle", f: 11, c: "la" }); }));
    const xs = s.x.map((x) => wrap(tr(x, l), gw - 3, 12)), hx = Math.max(...xs.map((x) => x.length)); xs.forEach((x, i) => { b += lines(L0 + gw * (i + .5), B + 16, x, { a: "middle", f: 12, lh: 14 }); });
    if (S.length > 1) { let x = L0; S.forEach((q, k) => { const t = tr(q.name, l), y = two ? 18 * k : 0; b += `<rect class="c${k + 1}" x="${r1(x)}" y="${4 + y}" width="12" height="12" rx="2"/>` + text(x + 17, 15 + y, t, { f: 12 }); if (!two) x += lw[k]; }); }
    if (s.line != null) b += `<path class="lim" d="M${L0} ${r1(Y(s.line))}H${W - 6}"/>` + (s.lineLabel ? text(W - 8, Y(s.line) - 5, tr(s.lineLabel, l), { a: "end", f: 12, b: 1, c: "la" }) : "");
    let h = B + 14 + hx * 14; if (s.xl) { b += text((L0 + W) / 2, h + 10, tr(s.xl, l), { a: "middle", f: 12.5, b: 1 }); h += 16; } if (s.yl) b += text(12, (B + top) / 2, tr(s.yl, l), { a: "middle", f: 12.5, b: 1, r: -90 });
    return svg(W, h, b, tr(s.alt || s.yl, l));
  },
  // curves: series [{name, pts:[[x,y]], dots}], marks [{x,y,name}], v/h limits
  lines(s, l) {
    const all = s.series.flatMap((q) => q.pts).concat((s.marks || []).map((m) => [m.x, m.y])), x0 = s.x0 ?? Math.min(...all.map((p) => p[0])), x1 = s.x1 ?? Math.max(...all.map((p) => p[0])), y0 = s.y0 ?? Math.min(0, ...all.map((p) => p[1])), y1 = s.y1 ?? Math.max(...all.map((p) => p[1])) * 1.06;
    const L0 = Math.max(54, 26 + Math.max(...ticks(y0, y1, 5).map((v) => cw(num(v, l), 12)))), R0 = W - 14, B = 222, top = 14, X = (v) => L0 + (v - x0) / (x1 - x0) * (R0 - L0), Y = (v) => B - (v - y0) / (y1 - y0) * (B - top); let b = "";
    ticks(y0, y1, 5).forEach((v) => { b += `<path class="gr" d="M${L0} ${r1(Y(v))}H${R0}"/>` + text(L0 - 6, Y(v) + 4, num(v, l), { a: "end", f: 12 }); });
    ticks(x0, x1, 6).forEach((v) => { b += `<path class="gr" d="M${r1(X(v))} ${top}V${B}"/>` + text(X(v), B + 16, num(v, l), { a: "middle", f: 12 }); });
    b += `<path class="ax" d="M${L0} ${top}V${B}H${R0}"/>`;
    (s.hl || []).forEach((h) => { b += `<path class="lim" d="M${L0} ${r1(Y(h.v))}H${R0}"/>` + (h.name ? text(R0 - 2, Y(h.v) + (h.below ? 14 : -5), tr(h.name, l), { a: "end", f: 12, b: 1 }) : ""); });
    (s.vl || []).forEach((h) => { b += `<path class="lim" d="M${r1(X(h.v))} ${top}V${B}"/>` + (h.name ? text(X(h.v) + 5, top + 12, tr(h.name, l), { f: 12, b: 1 }) : ""); });
    const dash = ["", "7 4", "2 4", "10 3 2 3", "4 2"];
    s.series.forEach((q, k) => { const c = k % 5 + 1; if (!q.dots) b += `<path class="ln s${c}"${dash[k % 5] ? ` stroke-dasharray="${dash[k % 5]}"` : ""} d="${q.pts.map((p, i) => (i ? "L" : "M") + r1(X(p[0])) + " " + r1(Y(Math.max(y0, Math.min(y1, p[1]))))).join("")}"/>`; else q.pts.forEach((p) => { b += c === 2 ? `<rect class="c2" x="${r1(X(p[0]) - 4)}" y="${r1(Y(p[1]) - 4)}" width="8" height="8"/>` : `<circle class="c${c}" cx="${r1(X(p[0]))}" cy="${r1(Y(p[1]))}" r="4.5"/>`; }); });
    (s.marks || []).forEach((m) => { b += `<circle class="mk" cx="${r1(X(m.x))}" cy="${r1(Y(m.y))}" r="5"/>`; const t = tr(m.name, l), e = X(m.x) + 10 + cw(t, 13) > R0; b += text(X(m.x) + (e ? -9 : 9), Y(m.y) - 7, t, { f: 13, b: 1, a: e ? "end" : "start" }); });
    let h = B + 22; if (s.xl) { b += text((L0 + R0) / 2, h + 11, tr(s.xl, l), { a: "middle", f: 12.5, b: 1 }); h += 18; } if (s.yl) b += text(12, (B + top) / 2, tr(s.yl, l), { a: "middle", f: 12.5, b: 1, r: -90 });
    const named = s.series.map((q, k) => [q, k]).filter(([q]) => q.name); if (named.length) { let x = L0, y = h + 12; named.forEach(([q, k]) => { const t = tr(q.name, l), w = 38 + cw(t, 12.5); if (x > L0 && x + w > W) { x = L0; y += 18; } const c = k % 5 + 1; b += q.dots ? (c === 2 ? `<rect class="c2" x="${x + 8}" y="${y - 8}" width="8" height="8"/>` : `<circle class="c${c}" cx="${x + 12}" cy="${y - 4}" r="4.5"/>`) : `<path class="ln s${c}"${dash[k % 5] ? ` stroke-dasharray="${dash[k % 5]}"` : ""} d="M${x} ${y - 4}h24"/>`; b += text(x + 29, y, t, { f: 12.5 }); x += w + 8; }); h = y + 6; }
    return svg(W, h, b, tr(s.alt || s.yl, l));
  },
  // boxes on a grid (c = column, r = row, from 0; w = columns covered) and arrows
  flow(s, l) {
    const cols = Math.max(...s.nodes.map((n) => n.c + (n.w || 1))), rows = Math.max(...s.nodes.map((n) => n.r)) + 1, at = (id) => s.nodes.find((n) => n.id === id), G = Math.max(cols > 3 ? 26 : cols > 2 ? 34 : 50, ...s.edges.map((e) => { const a = at(e.a), z = at(e.b); return e.text && a && z && a.r === z.r && Math.abs(a.c - z.c) === 1 ? Math.min(140, cw(tr(e.text, l), 13.2) + 16) : 0; })), CW = Math.max((Math.max(W, cols > 3 ? 132 * cols : 0) - 8 - G * (cols - 1)) / cols, 84, ...s.nodes.filter((n) => !n.w || n.w < 2).map((n) => Math.max(...tr(n.text, l).split(/\s/).map((x) => cw(x, 13))) + 14)), WW = CW * cols + G * (cols - 1) + 8, N = {}; let b = mark, y = 6;
    const H = Array(rows).fill(38); s.nodes.forEach((n) => { n._w = CW * (n.w || 1) + G * ((n.w || 1) - 1); n._l = wrap(tr(n.text, l), n._w - 16, 13); H[n.r] = Math.max(H[n.r], n._l.length * 16 + 16); }); const Yr = [], gap = Array(rows).fill(28);
    s.edges.forEach((e) => { const a = s.nodes.find((n) => n.id === e.a), z = s.nodes.find((n) => n.id === e.b); if (!a || !z) throw new Error("flow: unknown node " + e.a + "-" + e.b); if (e.text && a.r !== z.r) gap[Math.min(a.r, z.r)] = 40; });
    H.forEach((h, i) => { Yr[i] = y; y += h + gap[i]; }); const HH = y - gap[rows - 1] + 6;
    s.nodes.forEach((n) => { n._x = 4 + n.c * (CW + G); n._y = Yr[n.r]; n._h = H[n.r]; N[n.id] = n; });
    let lab = ""; s.edges.forEach((e, ei) => { const pair = s.edges.findIndex((o) => (o.a === e.a && o.b === e.b) || (o.a === e.b && o.b === e.a)), dup = s.edges.filter((o) => (o.a === e.a && o.b === e.b) || (o.a === e.b && o.b === e.a)).length > 1 ? (pair === ei ? -8 : 8) : 0;
      const a = N[e.a], z = N[e.b], ax = a._x + a._w / 2, ay = a._y + a._h / 2, zx = z._x + z._w / 2, zy = z._y + z._h / 2; let p, m;
      if (a.r === z.r) { const d = zx > ax ? 1 : -1, x = d > 0 ? a._x + a._w : a._x, X = d > 0 ? z._x : z._x + z._w; if (Math.abs(a.c - z.c) > 1 && s.nodes.some((n) => n.r === a.r && n.c > Math.min(a.c, z.c) && n.c < Math.max(a.c, z.c))) { const yy = a._y + a._h + 14; p = `M${r1(ax)} ${a._y + a._h}V${yy}H${r1(zx)}V${z._y + z._h}`; m = [(ax + zx) / 2, yy - 3]; } else { p = `M${r1(x)} ${r1(ay + dup)}H${r1(X)}`; m = [(x + X) / 2, ay + (dup > 0 ? 21 : dup - 6)]; } }
      else { const d = z.r > a.r ? 1 : -1, y1 = d > 0 ? a._y + a._h : a._y, y2 = d > 0 ? z._y : z._y + z._h; const wide = (n, o) => { const lo = n._x + 10, hi = n._x + n._w - 10; return Math.max(lo, Math.min(hi, o)); }; let sx = ax, ex = zx; if (a._w > z._w) sx = wide(a, zx); else if (z._w > a._w) ex = wide(z, ax);
        const skip = Math.abs(a.r - z.r) > 1 && s.nodes.some((n) => n.r > Math.min(a.r, z.r) && n.r < Math.max(a.r, z.r) && n._x < Math.max(sx, ex) + 4 && n._x + n._w > Math.min(sx, ex) - 4);
        if (skip) { const right = ax >= WW / 2, bx = right ? WW - 2 : 2; const s1 = right ? a._x + a._w : a._x, s2 = right ? z._x + z._w : z._x; p = `M${r1(s1)} ${r1(ay)}H${bx}V${r1(zy)}H${r1(s2)}`; m = [bx + (right ? -4 : 4), (ay + zy) / 2, right ? "end" : "start"]; }
        else { p = Math.abs(sx - ex) < 1 ? `M${r1(sx)} ${r1(y1)}V${r1(y2)}` : `M${r1(sx)} ${r1(y1)}L${r1(ex)} ${r1(y2)}`; m = [(sx + ex) / 2 + 6, (y1 + y2) / 2 + 4, "start"]; } }
      b += `<path class="ed${e.dash ? " da" : ""}" d="${p}"${e.none ? "" : ' marker-end="url(#gfa)"'}${e.both ? ' marker-start="url(#gfa)"' : ""}/>`; if (e.text) lab += text(m[0], m[1], tr(e.text, l), { f: 12, a: m[2] || "middle", b: 1, c: "la" });
    });
    s.nodes.forEach((n) => { const k = n.hl ? "bx hl" : "bx", h = n._h, cx = n._x + n._w / 2, cy = n._y + h / 2; b += n.q || n.shape === "round" ? `<rect class="${k}" x="${r1(n._x)}" y="${r1(n._y)}" width="${r1(n._w)}" height="${r1(h)}" rx="${r1(h / 2)}"/>` : `<rect class="${k}" x="${r1(n._x)}" y="${r1(n._y)}" width="${r1(n._w)}" height="${r1(h)}" rx="7"/>`; b += lines(cx, cy + 4.5 - (n._l.length - 1) * 8, n._l, { a: "middle", f: 13, b: n.hl ? 1 : 0, c: n.hl ? "on" : "" }); });
    return svg(WW, HH, b + lab, tr(s.alt, l) || (l === "fr" ? "schéma" : "diagram"));
  },
  // messages between actors, top to bottom
  seq(s, l) {
    const n = s.actors.length, gw = W / n, X = (i) => gw * (i + .5), hd = s.actors.map((a) => wrap(tr(a, l), gw - 14, 13)), hh = Math.max(...hd.map((x) => x.length)) * 16 + 12; let b = mark, y = hh + 26, c = "";
    s.msgs.forEach((m) => { const t = (m.n === false ? "" : "") + tr(m.text, l); if (m.a === m.b) { const x = X(m.a), end = m.a === n - 1, ls = wrap(t, gw * .9, 12.5); c += lines(end ? x - 8 : x + 8, y, ls, { f: 12.5, a: end ? "end" : "start" }) + `<circle class="mk" cx="${r1(x)}" cy="${r1(y - 4)}" r="4"/>`; y += ls.length * 15 + 14; return; } const x1 = X(m.a), x2 = X(m.b), ls = wrap(t, Math.max(Math.abs(x2 - x1) - 12, gw - 10), 12.5); c += lines((x1 + x2) / 2, y, ls, { a: "middle", f: 12.5, lh: 15, c: "la" }); y += (ls.length - 1) * 15 + 7; c += `<path class="ed${m.dash ? " da" : ""}" d="M${r1(x1)} ${y}H${r1(x2)}" marker-end="url(#gfa)"/>`; y += 25; });
    hd.forEach((ls, i) => { b += `<path class="gr" d="M${r1(X(i))} ${hh}V${y - 8}"/><rect class="bx" x="${r1(X(i) - gw / 2 + 5)}" y="2" width="${r1(gw - 10)}" height="${hh - 2}" rx="7"/>` + lines(X(i), hh / 2 + 5 - (ls.length - 1) * 8, ls, { a: "middle", f: 13, b: 1 }); });
    return svg(W, y, b + c, l === "fr" ? "échange de messages" : "message exchange");
  },
  // grid of coloured cells: rows [{name, cells:[text|{x,c}]}]
  slots(s, l) {
    const n = Math.max(...s.rows.map((r) => r.cells.length)), L0 = Math.max(30, ...s.rows.map((r) => cw(tr(r.name, l), 12.5) + 10)), gw = (W - L0 - 2) / n; let b = "", y = 4;
    if (s.head) { s.head.forEach((h, i) => { b += text(L0 + gw * (i + .5), y + 11, tr(h, l), { a: "middle", f: 11.5, b: 1 }); }); y += 18; }
    s.rows.forEach((r) => { b += text(L0 - 7, y + 20, tr(r.name, l), { a: "end", f: 12.5, b: 1 }); r.cells.forEach((c, i) => { const o = typeof c === "object" && c && "x" in c ? c : { x: c }, t = tr(o.x, l); b += `<rect class="bx${o.c ? " k" + o.c : ""}" x="${r1(L0 + gw * i + 1)}" y="${y}" width="${r1(gw - 2)}" height="30" rx="3"/>` + text(L0 + gw * (i + .5), y + 20, t, { a: "middle", f: Math.min(13, Math.max(8, 13 * (gw - 5) / Math.max(1, cw(t, 13)))) }); }); y += 34; });
    if (s.xl) { b += text((L0 + W) / 2, y + 12, tr(s.xl, l), { a: "middle", f: 12.5, b: 1 }); y += 18; } return svg(W, y + 2, b, tr(s.alt, l));
  },
  // hexagonal cells. cells: [{q,r,x,c}] axial coordinates; or {i,j} draws the co-cells of the centre
  hex(s, l) {
    const n = s.n || 4, R = s.size || 26, cells = s.cells || [], P = (q, r) => [R * Math.sqrt(3) * (q + r / 2), -R * 1.5 * r]; let list = cells, b = "", ex = "";
    if (s.i != null) { const { i, j } = s; let v = [i, j]; const co = [[0, 0]]; for (let k = 0; k < 6; k++) { co.push(v); v = [-v[1], v[0] + v[1]]; } list = []; for (let q = -n; q <= n; q++) for (let r = -n; r <= n; r++) if (Math.abs(q + r) <= n) { const h = co.findIndex((x) => x[0] === q && x[1] === r); list.push({ q, r, x: h === 0 ? "S" : h > 0 ? "A" : "", c: h === 0 ? 1 : h > 0 ? 2 : 0 }); }
      if (s.path !== false) { const a = P(0, 0), m = P(i, 0), z = P(i, j); ex += `<path class="lim" d="M${a.map(r1).join(" ")}L${m.map(r1).join(" ")}L${z.map(r1).join(" ")}"/>`; } }
    const xy = list.map((c) => P(c.q, c.r)), x0 = Math.min(...xy.map((p) => p[0])) - R, x1 = Math.max(...xy.map((p) => p[0])) + R, y0 = Math.min(...xy.map((p) => p[1])) - R - 1, y1 = Math.max(...xy.map((p) => p[1])) + R + 1;
    list.forEach((c, k) => { const [x, y] = xy[k], d = [30, 90, 150, 210, 270, 330].map((a) => r1(x + R * Math.cos(a * Math.PI / 180)) + " " + r1(y + R * Math.sin(a * Math.PI / 180))).join("L"); b += `<path class="bx${c.c ? " k" + c.c : ""}" d="M${d}Z"/>`; if (c.x !== "") b += text(x, y + 5, tr(c.x, l), { a: "middle", f: s.f || 13, b: 1 }); });
    return `<svg viewBox="${r1(x0)} ${r1(y0)} ${r1(x1 - x0)} ${r1(y1 - y0)}" role="img" aria-label="${l === "fr" ? "cellules hexagonales" : "hexagonal cells"}" style="max-inline-size:${s.mw || 420}px">${b}${ex}</svg>`;
  },
  svg(s, l) { return tr(s.svg, l); },
};
export function render(spec, l) { const a = Array.isArray(spec) ? spec : [spec]; return a.map((s) => { if (!T[s.t]) throw new Error("unknown figure " + s.t); const c = tr(s.cap, l); return `<figure class="g-fig">${T[s.t](s, l)}${c ? `<figcaption>${esc(c)}</figcaption>` : ""}</figure>`; }).join(""); }
