/* Personal notes: pen, highlighter, typed remarks and eraser over the text, the slides and the pictures.
   Saved in this browser only (SHStore.notes), one list per page; nothing is ever sent.
   A mark on text is tied to the word under it (offset in its block + the words around), so it follows the text when lines wrap
   differently; a mark on a picture is tied to the picture and also shows in the enlarged view. */
(function () {
  "use strict";
  var S = window.SHStore, I = window.SHI18n, body = document.body, HUB = body.getAttribute("data-hub"), ROOT = body.getAttribute("data-root") || "";
  var ID = body.getAttribute("data-page") || (HUB === "cheat" || HUB === "glossary" ? HUB + ":" + (new URLSearchParams(location.search).get("s") || "") : null);
  if (!ID) return;
  var W = {
    fr: { open: "Mes notes", bar: "Outils pour annoter la page", p: "Stylo", h: "Surligneur", n: "Écrire une remarque", e: "Gomme", undo: "Annuler", clear: "Tout effacer", hide: "Masquer mes notes", show: "Afficher mes notes", close: "Fermer les outils", size: "Épaisseur", s1: "Fin", s2: "Moyen", s3: "Épais", ask: "Effacer toutes vos notes de cette page ?", ph: "Votre remarque", full: "La mémoire du navigateur est pleine : cette note n'est pas enregistrée. Exportez vos données, puis effacez d'anciennes notes.", none: "Ce navigateur refuse l'enregistrement : vos notes disparaîtront à la fermeture de la page.", other: "D'autres notes de cette page ont été faites dans une autre langue : {l}.", red: "Rouge", blue: "Bleu", green: "Vert", orange: "Orange", purple: "Violet", ink: "Noir" },
    en: { open: "My notes", bar: "Tools to annotate the page", p: "Pen", h: "Highlighter", n: "Type a remark", e: "Eraser", undo: "Undo", clear: "Erase all", hide: "Hide my notes", show: "Show my notes", close: "Close the tools", size: "Thickness", s1: "Thin", s2: "Medium", s3: "Thick", ask: "Erase all your notes on this page?", ph: "Your remark", full: "The browser storage is full: this note is not saved. Export your data, then erase old notes.", none: "This browser refuses to save: your notes will disappear when the page closes.", other: "Other notes on this page were made in another language: {l}.", red: "Red", blue: "Blue", green: "Green", orange: "Orange", purple: "Purple", ink: "Black" },
    aeb: { open: "ملاحظاتي", bar: "أدوات الكتابة على الصفحة", p: "ستيلو", h: "سورلينيور (Surligneur)", n: "اكتب ملاحظة", e: "ممحاة", undo: "رجّع", clear: "امسح الكل", hide: "خبّي ملاحظاتي", show: "ورّي ملاحظاتي", close: "سكّر الأدوات", size: "الغلظ", s1: "رقيق", s2: "متوسّط", s3: "غليظ", ask: "تحبّ تمسح ملاحظاتك الكل في الصفحة هاذي؟", ph: "ملاحظتك", full: "ذاكرة المتصفّح تعبّات: الملاحظة هاذي ما تسجّلتش. اعمل Export ومن بعد امسح ملاحظات قديمة.", none: "المتصفّح ما يحبّش يسجّل: ملاحظاتك تتفسخ كي تسكّر الصفحة.", other: "فمّا ملاحظات أخرى في الصفحة هاذي تكتبت بلغة أخرى: {l}.", red: "أحمر", blue: "أزرق", green: "أخضر", orange: "برتقالي", purple: "بنفسجي", ink: "أسود" }
  };
  function T(k) { return (W[I.lang] || W.en)[k]; }
  var COL = { red: "#d62839", blue: "#1769e0", green: "#16873a", orange: "#e07800", purple: "#8b3fd1", ink: "#16181d" };
  var SIZE = { p: [2, 3.5, 6], h: [12, 18, 28] };
  var ICON = {
    p: '<path d="M4 20l1.2-4.6L16.6 4a1.9 1.9 0 0 1 2.7 0l.7.7a1.9 1.9 0 0 1 0 2.7L8.6 18.8z"/><path d="M14.5 6.1l3.4 3.4"/>',
    h: '<path d="M8 13l7.5-9 4.5 4-8 8.500-3.200.200z"/><path d="M8 13l-2.500 4.500h4l1.300-1.200"/><path d="M3 21h18" stroke-width="3"/>',
    n: '<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
    e: '<path d="M9 20l-5.200-5.200a1.700 1.700 0 0 1 0-2.400L12.200 4a1.700 1.700 0 0 1 2.400 0l5.400 5.400a1.700 1.700 0 0 1 0 2.400L11.800 20z"/><path d="M8 8.200l7.800 7.800M9 20h12"/>',
    undo: '<path d="M8 5L4 9l4 4"/><path d="M4 9h10a5.500 5.500 0 0 1 0 11h-4"/>',
    clear: '<path d="M4 7h16M10 7V4h4v3M6.500 7l1 13h9l1-13M10.500 11v5M13.500 11v5"/>',
    eye: '<path d="M2 12s3.600-6.500 10-6.500S22 12 22 12s-3.600 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="2.800"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>'
  };
  function icon(k) { return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[k] + "</svg>"; }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function svgEl(t) { return document.createElementNS("http://www.w3.org/2000/svg", t); }

  var items = S.notes.get(ID), undo = [], pref = S.get("pen", null) || { t: "p", c: "red", w: 1 }, on = false, hidden = false, warned = false;
  var main, content, page, view = null, bar, opener, msg;
  function save() {
    if (S.notes.set(ID, items)) { say(S.persistent ? "" : T("none")); return; }
    if (!warned) { warned = true; alert(T("full")); } say(T("full"));
  }
  function say(t) { if (!msg) return; if (!t) t = others(); msg.textContent = t; msg.hidden = !t; }
  function others() {
    var l = {}; items.forEach(function (i) { if (i.a.l && i.a.l !== I.lang) l[i.a.l] = 1; });
    var n = Object.keys(l).map(function (k) { return { fr: "français", en: "English", aeb: "تونسي" }[k] || k; }); return n.length ? T("other").replace("{l}", n.join(", ")) : "";
  }
  function find(id) { for (var i = 0; i < items.length; i++) if (items[i].id === id) return items[i]; return null; }
  function change(before) { undo.push(before); if (undo.length > 60) undo.shift(); save(); draw(); tell(); }
  function add(it) { var b = items.slice(); items.push(it); change(b); }
  function remove(id) { var b = items.slice(); items = items.filter(function (i) { return i.id !== id; }); change(b); }

  /* ---------- where a mark lives ---------- */
  function blocks() { /* key -> element */
    if (HUB) return { r: content };
    var o = {}, n = 0; [].forEach.call(content.children, function (c) { if (c.tagName === "H1") o.h = c; else if (c.classList.contains("page-sub")) o.s = c; else if (c.classList.contains("blk")) o["b" + n++] = c; }); return o;
  }
  function texts(b) { var w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT), n, l = [], p = 0, s = ""; while ((n = w.nextNode())) { l.push([n, p]); p += n.data.length; s += n.data; } return { l: l, s: s }; }
  function charBox(tx, off) { /* screen box of the first visible letter from this offset */
    for (var i = 0; i < tx.l.length; i++) {
      var n = tx.l[i][0], p = tx.l[i][1]; if (off >= p + n.data.length) continue;
      for (var k = Math.max(0, off - p); k < n.data.length; k++) if (/\S/.test(n.data[k])) {
        var r = document.createRange(); r.setStart(n, k); r.setEnd(n, k + 1); var q = r.getClientRects()[0]; return q && q.height ? { x: q.left, y: q.top + q.height / 2, off: p + k } : null;
      }
    }
    return null;
  }
  function lines(tx, s, e) { /* the lines of text covered by these letters: [left, right, middle] */
    var out = []; tx.l.forEach(function (x) {
      var n = x[0], a = Math.max(0, s - x[1]), b = Math.min(n.data.length, e - x[1]); if (a >= b || !n.data.slice(a, b).trim()) return;
      var g = document.createRange(); g.setStart(n, a); g.setEnd(n, b); [].forEach.call(g.getClientRects(), function (q) {
        if (q.width < 1) return; var y = q.top + q.height / 2, l = out[out.length - 1]; if (l && Math.abs(l[2] - y) < q.height * .5) { l[0] = Math.min(l[0], q.left); l[1] = Math.max(l[1], q.right); } else out.push([q.left, q.right, y]);
      });
    }); return out;
  }
  function covered(a, xs, y) { /* a flat line over text remembers which letters it covers, to wrap with them */
    var b = blocks()[a.b], l = anchorAt(xs[0] + 3, y), r = anchorAt(xs[1] - 3, y); if (!b || !l || !r || l.b !== a.b || r.b !== a.b) return;
    var s = Math.min(l.o, r.o), e = Math.max(l.o, r.o) + 1, q = lines(texts(b), s, e); if (q.length === 1 && Math.abs(q[0][0] - xs[0]) < 30 && Math.abs(q[0][1] - xs[1]) < 30) a.r = [s - a.o, e - a.o];
  }
  function pics(b, sel) { return [].filter.call(b.querySelectorAll(sel), function (e) { return !e.closest(".katex, button, .btn") && !(e.parentNode.closest && e.parentNode.closest("svg")) && (sel === "img" || e.getBoundingClientRect().width > 160); }); }
  function hash(s) { var h = 5; for (var i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) | 0; return h; }
  function srcOf(i) { var s = i.getAttribute("src") || ""; return s.indexOf(ROOT) === 0 ? s.slice(ROOT.length) : s; }
  function box(e) { var r = e.getBoundingClientRect(); return r.width > 20 && r.height > 10 ? { x: r.left, y: r.top, u: r.width / 1000 } : null; }
  function em() { return parseFloat(getComputedStyle(document.documentElement).fontSize) / 50; }
  function picAnchor(p, B) {
    if (p.tagName === "IMG") { var s = srcOf(p); return { i: s, n: pics(content, "img").filter(function (x) { return srcOf(x) === s; }).indexOf(p) }; }
    for (var k in B) if (B[k].contains(p)) { var g = p.tagName.toLowerCase(), a = { g: g, b: k, n: pics(B[k], g).indexOf(p) }; if (g === "svg") { a.l = I.lang; a.x = hash(p.textContent); } return a; }
    return null;
  }
  function anchorAt(x, y) { /* the layers let the pointer through while this looks under them */
    if (view) return { i: srcOf(view.img), n: 0 };
    page.box.style.pointerEvents = "none";
    var B = blocks(), a = null, k, under = document.elementsFromPoint(x, y), c = null;
    for (var i = 0; i < under.length && !a; i++) {
      var e = under[i]; if (!content.contains(e)) continue;
      var p = e.tagName === "IMG" || e.tagName === "CANVAS" ? e : e.closest("svg"); while (p && p.tagName === "svg" && p.parentNode.closest && p.parentNode.closest("svg")) p = p.parentNode.closest("svg");
      if (p && !p.closest(".katex, button, .btn") && p.getBoundingClientRect().width > (p.tagName === "svg" ? 160 : 40)) a = picAnchor(p, B);
    }
    if (!a) { if (document.caretPositionFromPoint) { var q = document.caretPositionFromPoint(x, y); if (q) c = [q.offsetNode, q.offset]; } else if (document.caretRangeFromPoint) { var r = document.caretRangeFromPoint(x, y); if (r) c = [r.startContainer, r.startOffset]; } }
    page.box.style.pointerEvents = "";
    if (a) return a;
    if (c && c[0].nodeType === 3) for (k in B) if (B[k].contains(c[0])) { a = textAnchor(k, B[k], c); if (a) return a; }
    /* margin or empty zone: the nearest block */
    var near = Object.keys(B).map(function (n) { var r = B[n].getBoundingClientRect(); return [Math.max(r.top - y, y - r.bottom, 0), n]; }).sort(function (m, n) { return m[0] - n[0]; });
    for (i = 0; i < near.length; i++) { var bl = B[near[i][1]], pic = pics(bl, "img")[0] || pics(bl, "svg")[0] || pics(bl, "canvas")[0]; a = pic ? picAnchor(pic, B) : textAnchor(near[i][1], bl, null); if (a) return a; }
    return null;
  }
  function textAnchor(k, b, c) {
    var tx = texts(b), off = 0; if (c) tx.l.forEach(function (n) { if (n[0] === c[0]) off = n[1] + Math.min(c[1], Math.max(0, n[0].data.length - 1)); });
    var q = charBox(tx, off) || charBox(tx, 0); if (!q) return null;
    return { b: k, l: I.lang, o: q.off, q: tx.s.slice(Math.max(0, q.off - 16), q.off), w: tx.s.slice(q.off, q.off + 24) };
  }
  function place(a, B, cache) { /* -> screen origin and unit, or null when what it is written on is not shown */
    if (view) return a.i === srcOf(view.img) ? box(view.img) : null;
    if (a.i != null) { var l = pics(content, "img").filter(function (x) { return srcOf(x) === a.i; }), m = l[a.n] || l[0]; return m ? box(m) : null; }
    if (a.l && a.l !== I.lang) return null;
    if (a.g) { var g = B[a.b] && pics(B[a.b], a.g)[a.n]; return g && (a.x == null || hash(g.textContent) === a.x) ? box(g) : null; }
    var key = a.b, tx = B[key] && (cache[key] = cache[key] || texts(B[key])), o = a.o;
    if (!tx || tx.s.substr(o, a.w.length) !== a.w) { /* the page has changed: look for the same words, here first, then elsewhere */
      var best = null; [key].concat(Object.keys(B)).some(function (n) {
        if (!B[n]) return false; var t = cache[n] = cache[n] || texts(B[n]);
        [a.q + a.w, a.w].some(function (s, z) { if (!s.trim()) return false; for (var p = t.s.indexOf(s); p >= 0; p = t.s.indexOf(s, p + 1)) { var at = p + (z ? 0 : a.q.length); if (!best || Math.abs(at - a.o) < Math.abs(best[1] - a.o)) best = [n, at]; } return !!best; });
        return !!best;
      });
      if (best) { key = best[0]; o = best[1]; tx = cache[key]; }
      else if (!tx || HUB || B[key].querySelector(".quiz, .sim, .scene, .fcard, .flash")) return null; /* changing content: another card or step is shown */
      else o = Math.min(o, Math.max(0, tx.s.trimEnd().length - 1));
    }
    var c = charBox(tx, o); return c ? { x: c.x, y: c.y, u: em(), tx: tx, o: o } : null;
  }

  /* ---------- drawing ---------- */
  function layer(host, img) {
    var b = el("div", "ink"), s = svgEl("svg"); s.setAttribute("aria-hidden", "true"); b.appendChild(s); host.appendChild(b); b.dir = "ltr";
    var L = { box: b, svg: s, img: img, seen: [] }; listen(L); return L;
  }
  function path(p) { /* smooth line through the points */
    if (p.length < 3) return "M" + p[0] + "L" + (p[1] || [p[0][0] + .1, p[0][1]]);
    var d = "M" + p[0]; for (var i = 1; i < p.length - 1; i++) d += "Q" + p[i] + " " + (p[i][0] + p[i + 1][0]) / 2 + " " + (p[i][1] + p[i + 1][1]) / 2; return d + "L" + p[p.length - 1];
  }
  function stroke(t, c, w, onText) { var e = svgEl("path"); e.setAttribute("class", "ink-" + t); e.style.stroke = c === "ink" && onText ? "var(--ink)" : COL[c] || COL.red; e.style.strokeWidth = w; return e; }
  function draw() {
    if (!page) return; var L = view || page, R = L.box.getBoundingClientRect(), B = view ? {} : blocks(), cache = {}, f = document.createDocumentFragment(), old = L.box.querySelectorAll(".ink-note:not(.editing)");
    L.seen = []; [].forEach.call(old, function (n) { n.remove(); });
    if (!hidden && R.width) items.forEach(function (it) {
      if (editing && editing.id === it.id) return;
      var o = place(it.a, B, cache); if (!o) return; var x = o.x - R.left, y = o.y - R.top, pic = it.a.i != null || it.a.g;
      if (it.t === "n") { L.box.appendChild(note(it, x + it.d[0] * o.u, y + it.d[1] * o.u, pic ? o.u * 1000 / it.d[2] : 1, R.width)); return; }
      var q2 = it.a.r && o.tx && lines(o.tx, o.o + it.a.r[0], o.o + it.a.r[1]);
      if (q2 && q2.length > 1) { /* these words are now on several lines */
        var my = 0; for (var j = 1; j < it.d.length; j += 2) my += it.d[j] * 2 / it.d.length;
        q2.forEach(function (g) { var yy = g[2] - R.top + my * o.u, l = [[g[0] - R.left, yy], [g[1] - R.left, yy]], e = stroke(it.t, it.c, it.w * o.u, true); e.setAttribute("d", path(l)); f.appendChild(e); L.seen.push([it.id, l, it.w * o.u / 2]); }); return;
      }
      var p = [], mn = 1e9, mx = -1e9; for (var i = 0; i < it.d.length; i += 2) { var q = [x + it.d[i] * o.u, y + it.d[i + 1] * o.u]; p.push(q); mn = Math.min(mn, q[0]); mx = Math.max(mx, q[0]); }
      if (!pic) { var sh = mx > R.width - 4 ? Math.max(4 - mn, R.width - 4 - mx) : mn < 4 ? 4 - mn : 0; if (sh) p.forEach(function (q) { q[0] += sh; }); } /* narrow screen: keep it inside */
      p = p.map(function (q) { return [Math.round(q[0] * 10) / 10, Math.round(q[1] * 10) / 10]; });
      var e = stroke(it.t, it.c, it.w * o.u, !pic); e.setAttribute("d", path(p)); f.appendChild(e); L.seen.push([it.id, p, it.w * o.u / 2]);
    });
    L.svg.textContent = ""; L.svg.appendChild(f);
  }
  var timer = null; function later() { if (!timer) timer = setTimeout(function () { timer = null; if (!live) draw(); else later(); }, 120); }

  /* ---------- typed remarks ---------- */
  var editing = null;
  function note(it, x, y, k, width) {
    var n = el("div", "ink-note", it.x); n.dir = "auto"; n.setAttribute("data-id", it.id); n.style.setProperty("--c", COL[it.c]); n.style.fontSize = Math.max(11, Math.min(22, 15 * k)) + "px";
    n.style.maxWidth = Math.min(260, width - 16) + "px"; n.style.top = Math.max(0, y) + "px"; n.style.left = Math.max(4, x) + "px";
    requestAnimationFrame(function () { var over = x + n.offsetWidth - width + 6; if (over > 0) n.style.left = Math.max(4, x - over) + "px"; }); return n;
  }
  function edit(L, it, cx, cy) { /* it = existing remark, or a new one at this point of the screen */
    var R = L.box.getBoundingClientRect(), a = it ? null : anchorAt(cx, cy); if (!it && !a) return;
    var w = el("textarea", "ink-note editing"); w.dir = "auto"; w.placeholder = T("ph"); w.setAttribute("aria-label", T("n")); w.value = it ? it.x : ""; w.rows = 2; w.style.setProperty("--c", COL[it ? it.c : pref.c]);
    w.style.left = Math.max(4, Math.min(cx - R.left, R.width - Math.min(260, R.width - 16) - 6)) + "px"; w.style.top = cy - R.top + "px"; w.style.width = Math.min(260, R.width - 16) + "px";
    editing = it || { id: 0 }; if (it) draw(); L.box.appendChild(w); function fit() { w.style.height = "auto"; w.style.height = w.scrollHeight + 4 + "px"; } w.oninput = fit; fit(); w.focus({ preventScroll: true });
    var ended = false; function end() {
      if (ended) return; ended = true; editing = null; var t = w.value.trim(); w.remove();
      if (it) { if (!t) remove(it.id); else if (t !== it.x) { var b = items.slice(); items = items.map(function (i) { return i.id === it.id ? Object.assign({}, i, { x: t }) : i; }); change(b); } else draw(); return; }
      if (t) put(L, a, cx, cy, function (o) { return { t: "n", c: pref.c, x: t, d: [Math.round((cx - o.x) / o.u), Math.round((cy - o.y) / o.u), Math.round(o.u * 1000)] }; });
    }
    w.addEventListener("blur", end); w.addEventListener("keydown", function (e) { e.stopPropagation(); if (e.key === "Escape") { e.preventDefault(); w.blur(); } });
  }
  function put(L, a, x, y, make) { var o = place(a, view ? {} : blocks(), {}); if (!o) return; var it = make(o); it.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); it.a = a; add(it); }

  /* ---------- pointer ---------- */
  var live = null, touches = {}, stylus = false;
  function near(L, x, y) { /* nearest mark under the eraser */
    var hit = null; L.seen.forEach(function (s) { for (var i = 0; i < s[1].length; i++) { var a = s[1][i], b = s[1][i + 1] || a, dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); if (Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy) < s[2] + 7) { hit = s[0]; break; } } }); return hit;
  }
  function noteAt(L, x, y) { var h = null; [].forEach.call(L.box.querySelectorAll(".ink-note:not(.editing)"), function (n) { var r = n.getBoundingClientRect(); if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) h = n; }); return h; }
  function rub(L, e) { var R = L.box.getBoundingClientRect(), n = noteAt(L, e.clientX, e.clientY), id = n ? n.getAttribute("data-id") : near(L, e.clientX - R.left, e.clientY - R.top); if (id) remove(id); }
  function listen(L) {
    var b = L.box; function drop() { if (live && live.e) live.e.remove(); live = null; }
    b.addEventListener("pointerdown", function (e) {
      if (!on || e.target.classList.contains("editing")) return; if (e.pointerType === "pen") stylus = true;
      if (e.pointerType === "touch") { touches[e.pointerId] = [e.clientX, e.clientY]; if (stylus || Object.keys(touches).length > 1) { drop(); live = { pan: 1 }; return; } }
      else if (e.button !== 0) return;
      if (editing) { document.activeElement.blur(); return; } /* first click outside a remark only validates it */
      e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (x) { /* pointer already gone */ }
      var n = pref.t === "n" && noteAt(L, e.clientX, e.clientY), R = b.getBoundingClientRect(); live = { id: e.pointerId, t: pref.t, p: [[e.clientX - R.left, e.clientY - R.top]], n: n }; /* points are relative to the layer: the page may scroll during a line */
      if (pref.t === "e") rub(L, e); else if (pref.t !== "n") { live.w = SIZE[pref.t][pref.w]; live.e = stroke(pref.t, pref.c, live.w, !view); L.svg.appendChild(live.e); ink(live); }
    });
    function ink(v) { v.e.setAttribute("d", path(v.p)); }
    b.addEventListener("pointermove", function (e) {
      if (!live) return;
      if (live.pan) { var o = touches[e.pointerId]; if (!o) return; if (!view) scrollBy(0, (o[1] - e.clientY) / Object.keys(touches).length); touches[e.pointerId] = [e.clientX, e.clientY]; return; }
      if (e.pointerId !== live.id) return; if (live.t === "e") { rub(L, e); return; }
      var l = live.p, R = b.getBoundingClientRect(), ev = e.getCoalescedEvents ? e.getCoalescedEvents() : []; (ev.length ? ev : [e]).forEach(function (c) { var z = l[l.length - 1], x = c.clientX - R.left, y = c.clientY - R.top; if (Math.hypot(x - z[0], y - z[1]) >= 1.8) l.push([x, y]); });
      if (live.n && l.length > 2) { var q = l[l.length - 1]; live.n.style.transform = "translate(" + (q[0] - l[0][0]) + "px," + (q[1] - l[0][1]) + "px)"; } else if (live.e) ink(live);
    });
    function up(e) {
      delete touches[e.pointerId]; if (!live) return; if (live.pan) { if (!Object.keys(touches).length) live = null; return; } if (e.pointerId !== live.id) return;
      var v = live, l = v.p; live = null; if (v.e) v.e.remove(); if (e.type === "pointercancel") { draw(); return; }
      if (v.t === "e") return;
      if (v.t === "n") {
        if (!v.n) { edit(L, null, e.clientX, e.clientY); return; } var it = find(v.n.getAttribute("data-id")), r = v.n.getBoundingClientRect(); if (!it) return; if (l.length < 4) { edit(L, it, r.left, r.top); return; }
        var a = anchorAt(r.left, r.top), o = a && place(a, view ? {} : blocks(), {}); if (!o) { draw(); return; } var bf = items.slice(); items = items.map(function (i) { return i.id === it.id ? Object.assign({}, i, { a: a, d: [Math.round((r.left - o.x) / o.u), Math.round((r.top - o.y) / o.u), Math.round(o.u * 1000)] }) : i; }); change(bf); return;
      }
      var R = L.box.getBoundingClientRect(), xs = l.map(function (q) { return q[0] + R.left; }), ys = l.map(function (q) { return q[1] + R.top; });
      var cx = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2, cy = (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2, H = Math.max.apply(null, ys) - Math.min.apply(null, ys), M = em() * 50;
      var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), flat = H < M * .6 && x1 - x0 > M, ty = flat && v.t === "p" ? cy - M * .55 : cy; /* an underline belongs to the words above it */
      var at = anchorAt(cx, ty); if (at && at.w && flat) covered(at, [x0, x1], ty);
      if (!at) { draw(); return; }
      put(L, at, cx, cy, function (o) { var d = []; xs.forEach(function (x, i) { d.push(Math.round((x - o.x) / o.u), Math.round((ys[i] - o.y) / o.u)); }); return { t: v.t, c: pref.c, w: Math.round(v.w / o.u * 10) / 10, d: d }; });
    }
    b.addEventListener("pointerup", up); b.addEventListener("pointercancel", up); b.addEventListener("click", function (e) { if (on) e.stopPropagation(); });
  }

  /* ---------- toolbar ---------- */
  function button(k, label, ic, fn) { var b = el("button", "pen-b"); b.type = "button"; b.setAttribute("data-k", k); b.setAttribute("aria-label", label); b.title = label; b.innerHTML = ic; b.onclick = fn; return b; }
  function choose(k, v) { pref[k] = v; S.set("pen", pref); if (hidden) { hidden = false; draw(); } tell(); }
  function group(l) { var g = el("div", "pen-g"); g.setAttribute("role", "group"); if (l) g.setAttribute("aria-label", l); return g; }
  function build() {
    if (bar) bar.remove(); if (opener) opener.remove();
    opener = el("button", "pen-open"); opener.type = "button"; opener.innerHTML = icon("p"); opener.appendChild(el("span", null, T("open"))); opener.onclick = function () { toggle(true); };
    bar = el("div", "pen-bar"); bar.setAttribute("role", "toolbar"); bar.setAttribute("aria-label", T("bar"));
    msg = el("p", "pen-msg"); msg.setAttribute("role", "status"); bar.appendChild(msg);
    var a = group(T("bar")), c = group(), z = group(T("size")), d = group();
    ["p", "h", "n", "e"].forEach(function (k) { a.appendChild(button("t" + k, T(k), icon(k), function () { choose("t", k); })); });
    Object.keys(COL).forEach(function (k) { var b = button("c" + k, T(k), "<i></i>", function () { choose("c", k); if (pref.t === "e") choose("t", "p"); }); b.classList.add("pen-c"); b.style.setProperty("--c", COL[k]); c.appendChild(b); });
    [0, 1, 2].forEach(function (k) { z.appendChild(button("w" + k, T("s" + (k + 1)), '<i class="pen-dot" style="--d:' + [4, 8, 13][k] + 'px"></i>', function () { choose("w", k); })); });
    d.appendChild(button("undo", T("undo"), icon("undo"), function () { if (undo.length) { items = undo.pop(); save(); draw(); tell(); } }));
    d.appendChild(button("eye", "", icon("eye"), function () { hidden = !hidden; draw(); tell(); }));
    d.appendChild(button("clear", T("clear"), icon("clear"), function () { if (items.length && confirm(T("ask"))) { var b = items; items = []; change(b); } }));
    d.appendChild(button("close", T("close"), icon("close"), function () { toggle(false); }));
    [a, c, z, d].forEach(function (g) { bar.appendChild(g); }); body.appendChild(opener); body.appendChild(bar); tell(); say("");
  }
  function tell() {
    if (!bar) return; bar.hidden = !on; opener.hidden = on; opener.classList.toggle("up", !!view); [page, view].forEach(function (L) { if (L) { L.box.classList.toggle("on", on && !hidden); L.box.setAttribute("data-t", pref.t); } });
    [].forEach.call(bar.querySelectorAll("[data-k]"), function (b) { var k = b.getAttribute("data-k"); if (/^[tcw]/.test(k) && k !== "clear" && k !== "close") b.setAttribute("aria-pressed", String(pref[k[0]]) === k.slice(1) ? "true" : "false"); });
    var y = bar.querySelector('[data-k="eye"]'), l = T(hidden ? "show" : "hide"); y.setAttribute("aria-label", l); y.title = l; y.setAttribute("aria-pressed", hidden ? "true" : "false");
    bar.querySelector('[data-k="undo"]').disabled = !undo.length; bar.querySelector('[data-k="clear"]').disabled = !items.length;
  }
  function toggle(v) { if (editing) document.activeElement.blur(); on = v; if (v) hidden = false; tell(); say(""); draw(); (v ? bar.querySelector('[data-k="t' + pref.t + '"]') : opener).focus({ preventScroll: true }); }

  function start() {
    main = document.getElementById("main"); content = HUB ? document.getElementById("hub") : main.querySelector(".content"); page = layer(main); build(); draw();
    if (window.ResizeObserver) new ResizeObserver(later).observe(content); addEventListener("resize", later);
    new MutationObserver(function () { if (items.length) later(); }).observe(content, { childList: true, characterData: true, subtree: true });
    ["load", "transitionend", "toggle", "scroll"].forEach(function (n) { content.addEventListener(n, function () { if (items.length) later(); }, true); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
    window.addEventListener("localechange", function () { build(); later(); });
    window.addEventListener("storage", function (e) { if (e.key === S.notes.key(ID) && !live && !editing) { items = S.notes.get(ID); undo = []; draw(); tell(); } }); /* same page in another tab */
    document.addEventListener("keydown", function (e) {
      if (!on || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === "z") { e.preventDefault(); bar.querySelector('[data-k="undo"]').click(); } else if (e.key === "Escape" && !view) toggle(false);
    });
    /* enlarged picture */
    window.addEventListener("lightbox", function (e) {
      if (view) { view.box.remove(); view = null; } if (!e.detail) { tell(); later(); return; }
      view = layer(e.detail, e.detail.querySelector("img")); view.img.onload = function () { if (view) fitView(); }; fitView(); tell();
    });
    addEventListener("resize", function () { if (view) fitView(); });
  }
  function fitView() { var r = view.img.getBoundingClientRect(), b = view.box.style; b.left = r.left + "px"; b.top = r.top + "px"; b.width = r.width + "px"; b.height = r.height + "px"; b.right = b.bottom = "auto"; draw(); }
  if (document.getElementById("main")) start(); else window.addEventListener("academyready", start);
})();
