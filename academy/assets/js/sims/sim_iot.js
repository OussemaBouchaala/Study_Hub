/* Simulators for the subject "Technologies et protocoles pour l'IoT" (iot).
   Classic script. Each simulator: SHSims["iot_name"] = function (host, ctx) { ... }.
   ctx = { params, t, tr, el, lang }. State lives in the closure, so it survives a language change. */
(function () {
  var W = window;
  W.SHSims = W.SHSims || {};
  var COL = { orange: "#E69F00", sky: "#56B4E9", green: "#009E73", yellow: "#F0E442", blue: "#0072B2", verm: "#D55E00", purple: "#CC79A7", black: "#000000" };
  function L(en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; }
  function B(x) { return '<bdi dir="ltr">(' + x + ')</bdi>'; }
  function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function rng(seed) {
    var s = seed >>> 0;
    return function () { s += 0x6D2B79F5; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function gauss(r) { var u = 0, v = 0; while (u === 0) u = r(); v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function fmt(x, d) { if (!isFinite(x)) return "inf"; return Number(x).toFixed(d == null ? 1 : d); }
  function strip(s) { return String(s).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(); }

  /* ---------- shared toolkit ---------- */
  function kit(host, ctx) {
    var K = {}, labs = [], plain = [], onLoc = [], alive = true;
    function setHTML(node, txt) { var tmp = ctx.el("span", null, ctx.tr(txt)); node.innerHTML = tmp.innerHTML; }
    K.tr = function (o) { return strip(ctx.tr(o)); };
    K.lab = function (node, txt) { labs.push([node, txt]); setHTML(node, txt); return node; };
    K.plain = function (node, txt) { plain.push([node, txt]); node.textContent = K.tr(txt); return node; };
    var wrap = ctx.el("div", { "class": "sim-iot" }); host.appendChild(wrap);
    K.wrap = wrap;
    K.presets = ctx.el("div", { "class": "presets" }); wrap.appendChild(K.presets);
    K.ctrls = ctx.el("div", { "class": "ctrls" }); wrap.appendChild(K.ctrls);
    K.button = function (txt, fn, primary, parent) {
      var b = ctx.el("button", { "class": "btn" + (primary ? " primary" : ""), type: "button" });
      K.lab(b, txt); b.addEventListener("click", fn); (parent || K.presets).appendChild(b); return b;
    };
    K.slider = function (txt, min, max, step, val, fn, show) {
      var l = ctx.el("label"); var top = ctx.el("span"); var name = ctx.el("span"); var v = ctx.el("b");
      top.appendChild(name); top.appendChild(document.createTextNode(" ")); top.appendChild(v);
      var inp = ctx.el("input", { type: "range", min: min, max: max, step: step });
      inp.value = val; l.appendChild(top); l.appendChild(inp); K.ctrls.appendChild(l); K.lab(name, txt);
      function upd() { v.textContent = show ? show(+inp.value) : inp.value; }
      inp.addEventListener("input", function () { upd(); if (fn) fn(+inp.value); });
      upd();
      return { get: function () { return +inp.value; }, set: function (x) { inp.value = x; upd(); }, node: l };
    };
    K.select = function (txt, opts, val, fn) {
      var l = ctx.el("label"); var name = ctx.el("span"); var s = ctx.el("select", { "class": "btn" });
      opts.forEach(function (o) { var op = ctx.el("option", { value: o.v }); K.plain(op, o.t); s.appendChild(op); });
      s.value = val; l.appendChild(name); l.appendChild(s); K.ctrls.appendChild(l); K.lab(name, txt);
      s.addEventListener("change", function () { if (fn) fn(s.value); });
      return { get: function () { return s.value; }, set: function (x) { s.value = x; }, node: l };
    };
    K.check = function (txt, val, fn) {
      var l = ctx.el("label", { style: "display:flex;gap:.5rem;align-items:center" });
      var c = ctx.el("input", { type: "checkbox" }); c.checked = !!val; var name = ctx.el("span");
      l.appendChild(c); l.appendChild(name); K.ctrls.appendChild(l); K.lab(name, txt);
      c.addEventListener("change", function () { if (fn) fn(c.checked); });
      return { get: function () { return c.checked; }, set: function (x) { c.checked = !!x; } };
    };
    K.input = function (txt, val, fn) {
      var l = ctx.el("label"); var name = ctx.el("span"); var i = ctx.el("input", { type: "text", "class": "btn", dir: "ltr", spellcheck: "false" });
      i.value = val; l.appendChild(name); l.appendChild(i); K.ctrls.appendChild(l); K.lab(name, txt);
      i.addEventListener("input", function () { if (fn) fn(i.value); });
      return { get: function () { return i.value; }, set: function (x) { i.value = x; } };
    };
    K.canvas = function (w, h) {
      var cv = ctx.el("canvas"); var dpr = Math.min(2, W.devicePixelRatio || 1);
      cv.width = w * dpr; cv.height = h * dpr; wrap.appendChild(cv);
      var g = cv.getContext("2d"); g.scale(dpr, dpr);
      return { cv: cv, g: g, w: w, h: h,
        pos: function (e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * w, y: (e.clientY - r.top) / r.height * h }; } };
    };
    K.readoutBox = ctx.el("div", { "class": "readout" });
    K.out = function (txt) {
      var sp = ctx.el("span"); var name = ctx.el("span"); var v = ctx.el("b");
      sp.appendChild(name); sp.appendChild(document.createTextNode(": ")); sp.appendChild(v);
      K.readoutBox.appendChild(sp); K.lab(name, txt);
      return function (val, color) { v.textContent = val; v.style.color = color || ""; };
    };
    K.mountReadout = function () { wrap.appendChild(K.readoutBox); };
    K.note = function (txt) { var p = ctx.el("p", { "class": "page-sub", style: "font-size:.86rem;margin-block:.4rem 0" }); K.lab(p, txt); wrap.appendChild(p); return p; };
    K.rtl = function () { return document.documentElement.dir === "rtl"; };
    K.colors = function () {
      var cs = W.getComputedStyle ? W.getComputedStyle(host) : null;
      function v(n, d) { var x = cs ? cs.getPropertyValue(n).trim() : ""; return x || d; }
      return { ink: v("--ink", "#0a0a0a"), ink2: v("--ink-2", "#3b4250"), line: v("--line", "#d5dbe5"), surf: v("--surface", "#ffffff"), surf2: v("--surface-2", "#eef2f7") };
    };
    K.onLocale = function (fn) { onLoc.push(fn); };
    function loc() {
      labs.forEach(function (p) { setHTML(p[0], p[1]); });
      plain.forEach(function (p) { p[0].textContent = K.tr(p[1]); });
      onLoc.forEach(function (f) { f(); });
    }
    W.addEventListener("localechange", loc);
    K.loop = function (fn) {
      var det = 0, last = 0;
      function f(ts) {
        if (!alive) return;
        if (!host.isConnected) { det++; if (det > 240) { alive = false; W.removeEventListener("localechange", loc); return; } last = 0; }
        else { det = 0; var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts; fn(dt); }
        W.requestAnimationFrame(f);
      }
      W.requestAnimationFrame(f);
    };
    /* canvas helpers */
    K.text = function (g, s, x, y, align, color, font) {
      g.save(); g.direction = K.rtl() ? "rtl" : "ltr"; g.textAlign = align || "center"; g.textBaseline = "middle";
      g.fillStyle = color || K.colors().ink; g.font = font || "12px system-ui, sans-serif"; g.fillText(s, x, y); g.restore();
    };
    K.arrow = function (g, x1, y1, x2, y2, color, wdt, dash) {
      g.save(); g.strokeStyle = color; g.fillStyle = color; g.lineWidth = wdt || 2; if (dash) g.setLineDash(dash);
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.setLineDash([]);
      var a = Math.atan2(y2 - y1, x2 - x1), s = 8;
      g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - s * Math.cos(a - 0.4), y2 - s * Math.sin(a - 0.4)); g.lineTo(x2 - s * Math.cos(a + 0.4), y2 - s * Math.sin(a + 0.4)); g.closePath(); g.fill(); g.restore();
    };
    K.cross = function (g, x, y, r, color) {
      g.save(); g.strokeStyle = color; g.lineWidth = 3; g.beginPath(); g.moveTo(x - r, y - r); g.lineTo(x + r, y + r); g.moveTo(x + r, y - r); g.lineTo(x - r, y + r); g.stroke(); g.restore();
    };
    K.box = function (g, x, y, w, h, fill, stroke) {
      g.save(); g.beginPath(); var r = 8;
      g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath();
      if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = 1.5; g.stroke(); } g.restore();
    };
    K.clear = function (c) { c.g.clearRect(0, 0, c.w, c.h); };
    return K;
  }

  var TXT = {
    normal: L("Preset: normal", "Préréglage : normal", "مثال: عادي"),
    edge: L("Preset: edge case", "Préréglage : cas limite", "مثال: حالة حدّية"),
    fail: L("Preset: failure mode", "Préréglage : panne", "مثال: حالة عطب"),
    reset: L("Reset", "Réinitialiser", "نرجّعو من الأوّل"),
    run: L("Run / pause", "Lancer / pause", "نطلقو ولا نوقفو"),
    step: L("One step", "Un pas", "خطوة وحدة")
  };

  /* =====================================================================
     1. iot_pubsub : MQTT broker, topics, wildcards and QoS 0/1/2 with loss
     ===================================================================== */
  W.SHSims.iot_pubsub = function (host, ctx) {
    var K = kit(host, ctx), P = ctx.params || {};
    var TOPICS = ["farm/zone1/temp", "farm/zone2/temp", "farm/zone1/hum", "farm/zone2/hum/raw", "city/pole7/temp"];
    var S = { qos: 1, loss: 0, topic: TOPICS[0], filters: ["farm/+/temp", "farm/#", "farm/zone2/hum"], auto: false, t: 0, nextAuto: 0,
      pkts: [], events: [], seen: {}, seed: 7, published: 0, wire: 0, deliv: [0, 0, 0], dups: 0, lost: 0, brokerGot: 0 };
    var r = rng(S.seed);

    function valid(f) {
      if (!f) return false; var p = f.split("/");
      for (var i = 0; i < p.length; i++) {
        if (p[i].indexOf("#") >= 0 && (p[i] !== "#" || i !== p.length - 1)) return false;
        if (p[i].indexOf("+") >= 0 && p[i] !== "+") return false;
      }
      return true;
    }
    function match(f, t) {
      var fp = f.split("/"), tp = t.split("/");
      for (var i = 0; i < fp.length; i++) {
        if (fp[i] === "#") return true;
        if (i >= tp.length) return false;
        if (fp[i] !== "+" && fp[i] !== tp[i]) return false;
      }
      return fp.length === tp.length;
    }
    /* builds the packet exchange of one hop; dir 1 = from sender to receiver, -1 = back */
    function hop(qos) {
      var pk = [], del = 0, n, lost, i;
      if (qos === 0) { lost = r() < S.loss; pk.push({ n: "PUBLISH", d: 1, lost: lost, del: !lost }); return { pk: pk, del: lost ? 0 : 1, gaveUp: lost }; }
      if (qos === 1) {
        for (i = 0; i < 8; i++) {
          lost = r() < S.loss; pk.push({ n: i ? "PUBLISH dup" : "PUBLISH", d: 1, lost: lost, del: !lost });
          if (!lost) { del++; var al = r() < S.loss; pk.push({ n: "PUBACK", d: -1, lost: al }); if (!al) return { pk: pk, del: del, gaveUp: false }; }
        }
        return { pk: pk, del: del, gaveUp: del === 0 };
      }
      var got = false, done = false;
      for (i = 0; i < 8 && !done; i++) {
        lost = r() < S.loss; pk.push({ n: i ? "PUBLISH dup" : "PUBLISH", d: 1, lost: lost, del: !lost && !got });
        if (!lost) { if (!got) { got = true; del = 1; } var rl = r() < S.loss; pk.push({ n: "PUBREC", d: -1, lost: rl }); if (!rl) done = true; }
      }
      if (!done) return { pk: pk, del: del, gaveUp: !got };
      for (i = 0; i < 8; i++) {
        n = r() < S.loss; pk.push({ n: "PUBREL", d: 1, lost: n });
        if (!n) { var cl = r() < S.loss; pk.push({ n: "PUBCOMP", d: -1, lost: cl }); if (!cl) break; }
      }
      return { pk: pk, del: del, gaveUp: false };
    }
    var D = 0.7, GAP = 0.5;
    /* schedule the packets of a hop from node a to node b starting at t0; onDeliver(time) at each delivery */
    function schedule(a, b, h, t0, onDeliver, onLost) {
      var t = t0;
      h.pk.forEach(function (p) {
        var from = p.d === 1 ? a : b, to = p.d === 1 ? b : a;
        S.pkts.push({ from: from, to: to, n: p.n, lost: p.lost, t0: t, t1: t + D });
        S.events.push({ t: t + D * (p.lost ? 0.5 : 1), f: function () { S.wire++; } });
        if (p.del) { (function (tt) { S.events.push({ t: tt, f: function () { onDeliver(tt); } }); })(t + D); }
        t += D + (p.lost ? GAP : 0.05);
      });
      if (h.gaveUp && onLost) S.events.push({ t: t, f: onLost });
    }
    function publish() {
      S.published++; var mid = S.published;
      var h = hop(S.qos);
      schedule("pub", "broker", h, S.t, function (tt) {
        S.brokerGot++;
        for (var k = 0; k < 3; k++) {
          var f = S.filters[k];
          if (!valid(f) || !match(f, S.topic)) continue;
          (function (k) {
            var hs = hop(S.qos);
            schedule("broker", "s" + k, hs, tt + 0.1, function () { S.deliv[k]++; var key = mid + "_" + k; if (S.seen[key]) S.dups++; S.seen[key] = true; }, function () { if (!S.seen[mid + "_" + k]) S.lost++; });
          })(k);
        }
      }, function () { S.lost++; });
    }

    var cv = K.canvas(760, 330);
    var selT = K.select(L("Topic of the next PUBLISH", "Topic du prochain PUBLISH", "الـ " + B("Topic") + " متاع الـ " + B("PUBLISH") + " الجاي"),
      TOPICS.map(function (x) { return { v: x, t: L(x, x, x) }; }), S.topic, function (v) { S.topic = v; });
    var selQ = K.select(L("QoS level", "Niveau de QoS", "مستوى الـ " + B("QoS")),
      [{ v: "0", t: L("QoS 0: at most once", "QoS 0 : au plus une fois", "QoS 0: مرّة على الأكثر (au plus une fois)") },
       { v: "1", t: L("QoS 1: at least once", "QoS 1 : au moins une fois", "QoS 1: مرّة على الأقل (au moins une fois)") },
       { v: "2", t: L("QoS 2: exactly once", "QoS 2 : exactement une fois", "QoS 2: مرّة وحدة بالضبط (exactement une fois)") }], "1", function (v) { S.qos = +v; });
    var slL = K.slider(L("Packet loss probability", "Probabilité de perte", "احتمال ضياع الباكية (Probabilité de perte)"), 0, 0.6, 0.05, 0, function (v) { S.loss = v; }, function (v) { return Math.round(v * 100) + " %"; });
    var inF = [0, 1, 2].map(function (k) {
      return K.input(L("Subscriber " + (k + 1) + " filter", "Filtre de l'abonné " + (k + 1), "فيلتر المشترك " + (k + 1)), S.filters[k], function (v) { S.filters[k] = v.trim(); });
    });
    var chA = K.check(L("Publish automatically every 3 s", "Publier automatiquement toutes les 3 s", "ننشرو وحدنا (Publier automatiquement) كل 3 ثواني"), false, function (v) { S.auto = v; S.nextAuto = S.t; });

    function setAll(q, loss, topic, f) {
      S.qos = q; selQ.set(String(q)); S.loss = loss; slL.set(loss); S.topic = topic; selT.set(topic);
      for (var k = 0; k < 3; k++) { S.filters[k] = f[k]; inF[k].set(f[k]); }
    }
    function reset() { S.pkts = []; S.events = []; S.t = 0; S.nextAuto = 0; S.published = 0; S.wire = 0; S.deliv = [0, 0, 0]; S.dups = 0; S.lost = 0; S.brokerGot = 0; S.seen = {}; r = rng(S.seed); }
    var PRE = {
      normal: function () { setAll(1, 0, "farm/zone1/temp", ["farm/+/temp", "farm/#", "farm/zone2/hum"]); },
      edge: function () { setAll(1, 0.3, "farm/zone2/temp", ["farm/+/temp", "farm/#", "+/+/temp"]); },
      fail: function () { setAll(0, 0.4, "farm/zone2/hum/raw", ["farm/#/raw", "farm/zone2/+", "farm/+/hum/#"]); }
    };
    K.button(TXT.normal, function () { reset(); PRE.normal(); });
    K.button(TXT.edge, function () { reset(); PRE.edge(); });
    K.button(TXT.fail, function () { reset(); PRE.fail(); });
    K.button(L("Publish one message", "Publier un message", "ننشرو (Publier) ميساج"), publish, true);
    K.button(TXT.reset, function () { reset(); });
    var oPub = K.out(L("Published", "Publiés", "تنشرو (Publiés)"));
    var oWire = K.out(L("Packets on the wire", "Paquets sur le lien", "باكيات عدّات (Paquets sur le lien)"));
    var oDel = K.out(L("Delivered S1 / S2 / S3", "Livrés S1 / S2 / S3", "وصلو (Livrés) S1 / S2 / S3"));
    var oDup = K.out(L("Duplicates", "Doublons", "نسخ معاودة (Doublons)"));
    var oLost = K.out(L("Lost messages", "Messages perdus", "ميساجات ضاعت (Messages perdus)"));
    K.mountReadout();
    K.note(L("Each hop (publisher to broker, broker to subscriber) has its own QoS handshake. Retries are drawn after a timeout. A filter can use + for one level and # for all remaining levels (last position only).",
      "Chaque saut (publisher vers broker, broker vers abonné) a sa propre poignée de main QoS. Les retransmissions sont dessinées après un timeout. Un filtre peut utiliser + pour un niveau et # pour tous les niveaux restants (en dernière position seulement).",
      "كل قفزة عندها الـ " + B("QoS") + " متاعها. الإعادة تصير بعد " + B("Timeout") + ". الفيلتر ينجّم يستعمل " + B("+") + " لمستوى واحد و " + B("#") + " للمستويات الكل في الآخر برك."));
    if (PRE[P.preset]) PRE[P.preset]();
    if (P.qos != null) { S.qos = +P.qos; selQ.set(String(P.qos)); }

    function nodePos(id) {
      var x, y;
      if (id === "pub") { x = 90; y = 165; } else if (id === "broker") { x = 370; y = 165; }
      else { var k = +id.slice(1); x = 650; y = 60 + k * 105; }
      if (K.rtl()) x = cv.w - x;
      return { x: x, y: y };
    }
    function draw() {
      var g = cv.g, c = K.colors(); K.clear(cv);
      var pb = nodePos("pub"), bk = nodePos("broker");
      for (var k = 0; k < 3; k++) {
        var sp = nodePos("s" + k), f = S.filters[k], ok = valid(f), m = ok && match(f, S.topic);
        g.save(); g.strokeStyle = m ? COL.green : c.line; g.lineWidth = m ? 2 : 1; g.setLineDash(m ? [] : [4, 4]);
        g.beginPath(); g.moveTo(bk.x, bk.y); g.lineTo(sp.x, sp.y); g.stroke(); g.restore();
        K.box(g, sp.x - 85, sp.y - 30, 170, 60, c.surf2, ok ? (m ? COL.green : c.line) : COL.verm);
        K.text(g, K.tr(L("Subscriber S", "Abonné S", "مشترك (Abonné) S")) + (k + 1), sp.x, sp.y - 14, "center", c.ink, "bold 12px system-ui");
        K.text(g, f || "-", sp.x, sp.y + 3, "center", ok ? COL.blue : COL.verm, "12px monospace");
        K.text(g, ok ? (m ? K.tr(L("matches", "correspond", "يتطابق")) : K.tr(L("no match", "ne correspond pas", "ما يتطابقش"))) : K.tr(L("invalid filter", "filtre invalide", "فيلتر غالط")), sp.x, sp.y + 19, "center", ok ? c.ink2 : COL.verm, "11px system-ui");
      }
      g.save(); g.strokeStyle = COL.blue; g.lineWidth = 2; g.beginPath(); g.moveTo(pb.x, pb.y); g.lineTo(bk.x, bk.y); g.stroke(); g.restore();
      K.box(g, pb.x - 75, pb.y - 32, 150, 64, c.surf2, COL.blue);
      K.text(g, K.tr(L("Publisher", "Publisher", "الناشر (Publisher)")), pb.x, pb.y - 14, "center", c.ink, "bold 12px system-ui");
      K.text(g, S.topic, pb.x, pb.y + 4, "center", COL.blue, "11px monospace");
      K.text(g, "QoS " + S.qos, pb.x, pb.y + 20, "center", c.ink2, "11px system-ui");
      K.box(g, bk.x - 60, bk.y - 34, 120, 68, COL.orange, null);
      K.text(g, "Broker", bk.x, bk.y - 8, "center", "#000", "bold 14px system-ui");
      K.text(g, "Mosquitto :1883", bk.x, bk.y + 12, "center", "#000", "11px system-ui");
      S.pkts.forEach(function (p) {
        if (S.t < p.t0 || S.t > p.t1 + 0.6) return;
        var a = nodePos(p.from), b = nodePos(p.to), u = clamp((S.t - p.t0) / (p.t1 - p.t0), 0, 1);
        if (p.lost) u = Math.min(u, 0.5);
        var x = a.x + (b.x - a.x) * u, y = a.y + (b.y - a.y) * u;
        var col = /ACK|REC|COMP/.test(p.n) ? COL.purple : (/REL/.test(p.n) ? COL.sky : COL.blue);
        g.save(); g.globalAlpha = S.t > p.t1 ? clamp(1 - (S.t - p.t1) / 0.6, 0, 1) : 1;
        g.fillStyle = col; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill();
        K.text(g, p.n, x, y - 15, "center", col, "bold 11px system-ui");
        if (p.lost && u >= 0.5) K.cross(g, x, y, 9, COL.verm);
        g.restore();
      });
    }
    K.loop(function (dt) {
      S.t += dt;
      if (S.auto && S.t >= S.nextAuto) { publish(); S.nextAuto = S.t + 3; }
      S.events.sort(function (a, b) { return a.t - b.t; });
      while (S.events.length && S.events[0].t <= S.t) S.events.shift().f();
      S.pkts = S.pkts.filter(function (p) { return S.t < p.t1 + 0.7; });
      draw();
      oPub(S.published); oWire(S.wire); oDel(S.deliv.join(" / ")); oDup(S.dups, S.dups ? COL.verm : ""); oLost(S.lost, S.lost ? COL.verm : "");
    });
  };

  /* =====================================================================
     2. iot_coap : CON / NON, retransmission with exponential back-off, observe
     ===================================================================== */
  W.SHSims.iot_coap = function (host, ctx) {
    var K = kit(host, ctx), P = ctx.params || {};
    var ACK_TIMEOUT = 2, ACK_RANDOM_FACTOR = 1.5, MAX_RETRANSMIT = 4, OW = 0.25;
    var S = { type: "CON", loss: 0, mode: "piggy", observe: false, seed: 3, ev: [], tmax: 10, t: 0, info: null, mid: 0x7d34 };
    var r = rng(S.seed);
    var cv = K.canvas(760, 380);
    var selType = K.select(L("Message type", "Type de message", "نوع الميساج"),
      [{ v: "CON", t: L("CON (confirmable, needs an ACK)", "CON (confirmable, attend un ACK)", "CON (لازم يجيه ACK (confirmable))") }, { v: "NON", t: L("NON (non-confirmable)", "NON (non confirmable)", "NON (بلاش ACK (non confirmable))") }], "CON", function (v) { S.type = v; });
    var slLoss = K.slider(L("Loss probability per message", "Probabilité de perte par message", "احتمال ضياع (Probabilité de perte) كل ميساج"), 0, 0.9, 0.05, 0, function (v) { S.loss = v; }, function (v) { return Math.round(v * 100) + " %"; });
    var selMode = K.select(L("Server answer", "Réponse du serveur", "ردّ السرفور"),
      [{ v: "piggy", t: L("Piggybacked in the ACK", "Piggybacked dans l'ACK", "داخل الـ ACK (Piggybacked)") }, { v: "sep", t: L("Separate (server is slow)", "Séparée (serveur lent)", "وحدها (Separate) كي السرفور بطيء") }], "piggy", function (v) { S.mode = v; });
    var chObs = K.check(L("Observe the resource (3 notifications)", "Observer la ressource (3 notifications)", "نعملو Observe على المورد (3 إشعارات (notifications))"), false, function (v) { S.observe = v; });

    function lost() { return r() < S.loss; }
    function build() {
      S.ev = []; S.t = 0; r = rng(S.seed); S.seed++;
      var mid = S.mid, info = { tx: 0, timeouts: [], t0: 0, ok: false, total: 0 };
      var t, k, delivered = false, serverAt = 0;
      if (S.type === "NON") {
        var l = lost(); info.tx = 1;
        S.ev.push({ t: 0, d: 1, n: "NON GET /temp MID " + hex(mid), lost: l });
        if (!l) {
          serverAt = OW; var l2 = lost();
          S.ev.push({ t: serverAt + 0.2, d: -1, n: "NON 2.05 Content 22.5", lost: l2 });
          info.ok = !l2; info.total = serverAt + 0.2 + OW; delivered = !l2;
        } else info.total = OW;
      } else {
        var T0 = ACK_TIMEOUT * (1 + r() * (ACK_RANDOM_FACTOR - 1)); info.t0 = T0;
        var gotAck = false, serverGot = false, sepSent = false;
        for (k = 0; k <= MAX_RETRANSMIT && !gotAck; k++) {
          t = T0 * (Math.pow(2, k) - 1); info.tx++;
          if (k) info.timeouts.push(T0 * Math.pow(2, k - 1));
          var lq = lost();
          S.ev.push({ t: t, d: 1, n: "CON GET /temp MID " + hex(mid) + (k ? " (" + K.tr(L("retry", "retransmission", "إعادة (retransmission)")) + " " + k + ")" : ""), lost: lq });
          if (lq) continue;
          if (!serverGot) { serverGot = true; serverAt = t + OW; }
          if (S.mode === "piggy") {
            var la = lost();
            S.ev.push({ t: t + OW + 0.05, d: -1, n: "ACK 2.05 Content 22.5 MID " + hex(mid), lost: la });
            if (!la) { gotAck = true; info.ok = true; info.total = t + 2 * OW + 0.05; delivered = true; }
          } else {
            var le = lost();
            S.ev.push({ t: t + OW + 0.05, d: -1, n: "ACK (empty) MID " + hex(mid), lost: le });
            if (!le) gotAck = true;
            if (!sepSent) {
              sepSent = true; var ts = t + OW + 1.5, lr = lost();
              S.ev.push({ t: ts, d: -1, n: "CON 2.05 Content 22.5 MID " + hex(mid + 1), lost: lr });
              if (lr) { ts += T0; S.ev.push({ t: ts, d: -1, n: "CON 2.05 (" + K.tr(L("retry", "retransmission", "إعادة (retransmission)")) + ") MID " + hex(mid + 1), lost: false }); }
              S.ev.push({ t: ts + OW + 0.05, d: 1, n: "ACK MID " + hex(mid + 1), lost: false });
              info.ok = true; delivered = true; info.total = Math.max(info.total, ts + 2 * OW + 0.05);
            }
          }
        }
        if (!gotAck && !delivered) { info.total = T0 * (Math.pow(2, MAX_RETRANSMIT + 1) - 1); info.ok = false; }
        if (!gotAck && delivered) info.total = Math.max(info.total, T0 * (Math.pow(2, MAX_RETRANSMIT + 1) - 1));
      }
      if (S.observe && delivered) {
        var base = info.total;
        for (k = 1; k <= 3; k++) {
          var tn = base + 4 * k, ln = lost(), nm = (S.type === "CON" ? "CON" : "NON") + " 2.05 Observe:" + (k + 1) + " " + (22.5 + k * 0.5);
          S.ev.push({ t: tn, d: -1, n: nm, lost: ln });
          if (S.type === "CON") {
            if (ln) { tn += 2.5; S.ev.push({ t: tn, d: -1, n: nm + " (" + K.tr(L("retry", "retransmission", "إعادة (retransmission)")) + ")", lost: false }); }
            S.ev.push({ t: tn + OW + 0.05, d: 1, n: "ACK", lost: false });
          }
          info.total = tn + 2 * OW;
        }
      }
      S.info = info; S.tmax = Math.max(6, info.total + 1, T0safe(info));
      S.mid += 2;
    }
    function T0safe(info) { return S.ev.length ? S.ev[S.ev.length - 1].t + 1 : 6; }
    function hex(m) { return "0x" + (m & 0xffff).toString(16); }

    function setAll(type, loss, mode, obs) { S.type = type; selType.set(type); S.loss = loss; slLoss.set(loss); S.mode = mode; selMode.set(mode); S.observe = obs; chObs.set(obs); }
    var PRE = {
      normal: function () { setAll("CON", 0, "piggy", false); S.seed = 3; },
      edge: function () { setAll("CON", 0.45, "piggy", false); S.seed = 3; },
      fail: function () { setAll("CON", 0.9, "piggy", false); S.seed = 5; }
    };
    K.button(TXT.normal, function () { PRE.normal(); build(); });
    K.button(TXT.edge, function () { PRE.edge(); build(); });
    K.button(TXT.fail, function () { PRE.fail(); build(); });
    K.button(L("Send the request", "Envoyer la requête", "نبعثو الطلب (requête)"), build, true);
    K.button(TXT.reset, function () { S.ev = []; S.info = null; S.t = 0; S.seed = 3; S.mid = 0x7d34; });
    var oTx = K.out(L("Transmissions of the request", "Transmissions de la requête", "قدّاش مرّة تبعث الطلب (Transmissions de la requête)"));
    var oT0 = K.out(L("Initial timeout", "Timeout initial", "الـ Timeout الأوّل"));
    var oTo = K.out(L("Timeouts", "Timeouts", "الـ Timeouts"));
    var oTot = K.out(L("Total time", "Temps total", "الوقت الكل"));
    var oRes = K.out(L("Result", "Résultat", "النتيجة"));
    K.mountReadout();
    K.note(L("CoAP over UDP: ACK_TIMEOUT = 2 s, ACK_RANDOM_FACTOR = 1.5, so the first timeout is drawn in [2 s, 3 s] and doubles at each retry; after MAX_RETRANSMIT = 4 retries the client gives up. NON messages are never retransmitted.",
      "CoAP sur UDP : ACK_TIMEOUT = 2 s, ACK_RANDOM_FACTOR = 1,5, donc le premier timeout est tiré dans [2 s, 3 s] et double à chaque retransmission ; après MAX_RETRANSMIT = 4 retransmissions, le client abandonne. Les messages NON ne sont jamais retransmis.",
      "الـ " + B("CoAP") + " فوق " + B("UDP") + ": أوّل " + B("Timeout") + " بين 2 و 3 ثواني ويتضاعف في كل إعادة، وبعد 4 إعادات الكليان يفشل. ميساجات " + B("NON") + " ما تتعاودش."));
    if (PRE[P.preset]) PRE[P.preset]();
    build();

    function draw() {
      var g = cv.g, c = K.colors(); K.clear(cv);
      var rtl = K.rtl(), xc = rtl ? cv.w - 170 : 170, xs = rtl ? 170 : cv.w - 170, y0 = 50, y1 = cv.h - 20;
      var sc = (y1 - y0) / S.tmax;
      function Y(t) { return y0 + t * sc; }
      K.text(g, K.tr(L("Client", "Client", "الكليان")), xc, 18, "center", c.ink, "bold 13px system-ui");
      K.text(g, K.tr(L("Server coap://node/temp", "Serveur coap://node/temp", "السرفور coap://node/temp")), xs, 18, "center", c.ink, "bold 13px system-ui");
      g.save(); g.strokeStyle = c.ink2; g.lineWidth = 2;
      g.beginPath(); g.moveTo(xc, y0 - 12); g.lineTo(xc, y1); g.moveTo(xs, y0 - 12); g.lineTo(xs, y1); g.stroke(); g.restore();
      var step = S.tmax > 60 ? 10 : (S.tmax > 20 ? 5 : 1);
      for (var tt = 0; tt <= S.tmax; tt += step) {
        var ax = rtl ? cv.w - 40 : 40;
        K.text(g, tt + " s", ax, Y(tt), "center", c.ink2, "10px system-ui");
        g.save(); g.strokeStyle = c.line; g.setLineDash([2, 4]); g.beginPath(); g.moveTo(xc, Y(tt)); g.lineTo(xs, Y(tt)); g.stroke(); g.restore();
      }
      S.ev.forEach(function (e) {
        if (S.t < e.t) return;
        var a = e.d === 1 ? xc : xs, b = e.d === 1 ? xs : xc;
        var dur = Math.max(OW, 14 / sc), u = clamp((S.t - e.t) / dur, 0, 1);
        if (e.lost) u = Math.min(u, 0.55);
        var col = /^ACK/.test(e.n) ? COL.purple : (e.d === 1 ? COL.blue : COL.green);
        var xb = a + (b - a) * u, yb = Y(e.t) + (Y(e.t + dur) - Y(e.t)) * u;
        K.arrow(g, a, Y(e.t), xb, yb, col, 2, /NON/.test(e.n) ? [6, 4] : null);
        if (e.lost && u >= 0.55) K.cross(g, xb, yb, 7, COL.verm);
        K.text(g, e.n, (xc + xs) / 2, Y(e.t) + (yb - Y(e.t)) / 2 - 9, "center", col, "11px system-ui");
      });
      if (S.info && S.info.timeouts.length) {
        var tAcc = 0;
        for (var k = 0; k < S.info.tx - 1; k++) {
          var t0 = S.info.t0 * (Math.pow(2, k) - 1), t1 = S.info.t0 * (Math.pow(2, k + 1) - 1);
          if (S.t < t1) break;
          var bx = rtl ? xc + 14 : xc - 14;
          g.save(); g.strokeStyle = COL.orange; g.lineWidth = 2; g.beginPath(); g.moveTo(bx, Y(t0)); g.lineTo(bx, Y(t1)); g.stroke(); g.restore();
          K.text(g, fmt(t1 - t0, 2) + " s", rtl ? bx + 30 : bx - 30, (Y(t0) + Y(t1)) / 2, "center", COL.orange, "bold 11px system-ui");
          tAcc = t1;
        }
      }
      var yh = Y(Math.min(S.t, S.tmax));
      g.save(); g.strokeStyle = COL.yellow; g.lineWidth = 1; g.beginPath(); g.moveTo(xc - 30, yh); g.lineTo(xs + 30, yh); g.stroke(); g.restore();
    }
    K.loop(function (dt) {
      S.t = Math.min(S.tmax, S.t + dt * Math.max(1.5, S.tmax / 6));
      draw();
      var i = S.info;
      if (i) {
        oTx(i.tx); oT0(S.type === "CON" ? fmt(i.t0, 2) + " s" : "-");
        oTo(i.timeouts.length ? i.timeouts.map(function (x) { return fmt(x, 1); }).join(", ") + " s" : "-");
        oTot(fmt(i.total, 2) + " s");
        oRes(i.ok ? K.tr(L("response received", "réponse reçue", "الردّ وصل")) : (S.type === "NON" ? K.tr(L("lost, no retransmission", "perdu, pas de retransmission", "ضاع، ما فماش إعادة (retransmission)")) : K.tr(L("gave up after 4 retries", "abandon après 4 retransmissions", "فشل بعد 4 إعادات (retransmissions)"))), i.ok ? COL.green : COL.verm);
      }
    });
  };

  /* =====================================================================
     3. iot_latency : edge versus cloud delay budget
     ===================================================================== */
  W.SHSims.iot_latency = function (host, ctx) {
    var K = kit(host, ctx), P = ctx.params || {};
    var S = { dE: 1, dC: 1500, kb: 2, bw: 20, rate: 10, pE: 10, pC: 3, hops: 12, t: 0 };
    var cv = K.canvas(760, 320);
    var sl = {};
    function S_(k, txt, mn, mx, st, show) { sl[k] = K.slider(txt, mn, mx, st, S[k], function (v) { S[k] = v; }, show); }
    S_("dE", L("Distance device to edge (km)", "Distance objet vers edge (km)", "المسافة للـ Edge (كم)"), 0.1, 50, 0.1, function (v) { return v + " km"; });
    S_("dC", L("Distance device to cloud data centre (km)", "Distance vers le data centre cloud (km)", "المسافة للداتا سنتر (كم)"), 100, 5000, 50, function (v) { return v + " km"; });
    S_("kb", L("Message size (kB)", "Taille du message (ko)", "حجم الميساج (kB)"), 0.1, 500, 0.1, function (v) { return v + " kB"; });
    S_("bw", L("Uplink bandwidth (Mbit/s)", "Bande passante montante (Mbit/s)", "عرض النطاق الطالع (Mbit/s)"), 1, 100, 1, function (v) { return v + " Mbit/s"; });
    S_("rate", L("Messages per second", "Messages par seconde", "قدّاش ميساج في الثانية"), 1, 200, 1, function (v) { return v + " /s"; });
    S_("pE", L("Processing time at the edge (ms)", "Temps de traitement à l'edge (ms)", "وقت المعالجة (Temps de traitement) في الـ Edge (ms)"), 1, 50, 1, function (v) { return v + " ms"; });
    S_("pC", L("Processing time in the cloud (ms)", "Temps de traitement dans le cloud (ms)", "وقت المعالجة (Temps de traitement) في الكلاود (ms)"), 1, 50, 1, function (v) { return v + " ms"; });
    S_("hops", L("Internet routers to the cloud", "Routeurs Internet jusqu'au cloud", "قدّاش راوتور للكلاود"), 2, 30, 1);
    function setAll(o) { for (var k in o) { S[k] = o[k]; sl[k].set(o[k]); } }
    var PRE = {
      normal: function () { setAll({ dE: 1, dC: 1500, kb: 2, bw: 20, rate: 10, pE: 10, pC: 3, hops: 12 }); },
      edge: function () { setAll({ dE: 1, dC: 1500, kb: 400, bw: 20, rate: 4, pE: 25, pC: 5, hops: 12 }); },
      fail: function () { setAll({ dE: 1, dC: 1500, kb: 400, bw: 20, rate: 7, pE: 25, pC: 5, hops: 12 }); }
    };
    K.button(TXT.normal, PRE.normal); K.button(TXT.edge, PRE.edge); K.button(TXT.fail, PRE.fail); K.button(TXT.reset, PRE.normal);
    var oE = K.out(L("Edge RTT", "RTT edge", "الـ RTT للـ Edge"));
    var oC = K.out(L("Cloud RTT", "RTT cloud", "الـ RTT للكلاود"));
    var oRho = K.out(L("Uplink load", "Charge du lien montant", "ضغط الرابط (Charge du lien montant)"));
    var oMax = K.out(L("Max messages/s on the uplink", "Messages/s max sur le lien", "أقصى ميساجات في الثانية"));
    K.mountReadout();
    K.note(L("Model: propagation = distance / (2 x 10^8 m/s), transmission = size / bandwidth, queueing on the uplink as an M/M/1 queue (Wq = rho Ts / (1 - rho)), 1 ms per router and direction, backhaul to the cloud 1 Gbit/s, 1 kB answer.",
      "Modèle : propagation = distance / (2 x 10^8 m/s), transmission = taille / bande passante, attente sur le lien montant en file M/M/1 (Wq = rho Ts / (1 - rho)), 1 ms par routeur et par sens, backhaul vers le cloud 1 Gbit/s, réponse de 1 ko.",
      "النموذج: الانتشار = المسافة / " + B("2 x 10^8 m/s") + "، الإرسال = الحجم / عرض النطاق، الطابور " + B("M/M/1") + "، و 1 " + B("ms") + " لكل راوتور في كل اتجاه."));
    if (PRE[P.preset]) PRE[P.preset]();

    function calc() {
      var bits = S.kb * 8000, ts = bits / (S.bw * 1e6), resp = 8000 / (S.bw * 1e6);
      var rho = S.rate * ts, wq = rho < 1 ? rho * ts / (1 - rho) : Infinity;
      var e = { prop: 2 * S.dE * 1000 / 2e8, tx: ts + resp, q: wq, proc: S.pE / 1000 };
      var c = { prop: 2 * S.dC * 1000 / 2e8 + S.hops * 2 * 0.001, tx: ts + resp + bits / 1e9 + 8000 / 1e9, q: wq, proc: S.pC / 1000 };
      e.tot = e.prop + e.tx + e.q + e.proc; c.tot = c.prop + c.tx + c.q + c.proc;
      return { e: e, c: c, rho: rho, max: 1 / ts };
    }
    var dots = [];
    K.loop(function (dt) {
      S.t += dt; var R = calc(), g = cv.g, col = K.colors(), rtl = K.rtl(); K.clear(cv);
      function X(x) { return rtl ? cv.w - x : x; }
      var dev = { x: X(70), y: 70 }, ed = { x: X(250), y: 70 }, cl = { x: X(680), y: 70 };
      g.save(); g.lineWidth = 3; g.strokeStyle = COL.green; g.beginPath(); g.moveTo(dev.x, dev.y); g.lineTo(ed.x, ed.y); g.stroke();
      g.strokeStyle = COL.blue; g.setLineDash([8, 6]); g.lineDashOffset = -S.t * 30; g.beginPath(); g.moveTo(dev.x, dev.y + 4); g.quadraticCurveTo((dev.x + cl.x) / 2, 150, cl.x, cl.y + 4); g.stroke(); g.restore();
      K.box(g, dev.x - 50, dev.y - 22, 100, 44, col.surf2, COL.orange); K.text(g, K.tr(L("Sensor", "Capteur", "كابتور")), dev.x, dev.y, "center", col.ink, "bold 12px system-ui");
      K.box(g, ed.x - 50, ed.y - 22, 100, 44, col.surf2, COL.green); K.text(g, K.tr(L("Edge node", "Nœud edge", "عقدة Edge")), ed.x, ed.y, "center", col.ink, "bold 12px system-ui");
      K.box(g, cl.x - 60, cl.y - 22, 120, 44, col.surf2, COL.blue); K.text(g, K.tr(L("Cloud", "Cloud", "الكلاود")), cl.x, cl.y, "center", col.ink, "bold 12px system-ui");
      K.text(g, S.dE + " km", (dev.x + ed.x) / 2, 52, "center", COL.green, "11px system-ui");
      K.text(g, S.dC + " km, " + S.hops + " " + K.tr(L("routers", "routeurs", "راوتور")), (dev.x + cl.x) / 2, 135, "center", COL.blue, "11px system-ui");
      /* moving request dots, speed in proportion to the real RTT */
      [["e", R.e.tot, ed, COL.green], ["c", R.c.tot, cl, COL.blue]].forEach(function (p) {
        if (!isFinite(p[1])) return;
        var period = clamp(p[1] * 25, 0.3, 8), u = (S.t % period) / period, a = u < 0.5 ? u * 2 : 2 - u * 2;
        var x, y;
        if (p[0] === "e") { x = dev.x + (ed.x - dev.x) * a; y = dev.y; }
        else { var mx = (dev.x + cl.x) / 2; x = (1 - a) * (1 - a) * dev.x + 2 * (1 - a) * a * mx + a * a * cl.x; y = (1 - a) * (1 - a) * (dev.y + 4) + 2 * (1 - a) * a * 150 + a * a * (cl.y + 4); }
        g.fillStyle = p[3]; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill();
      });
      /* stacked bars */
      var parts = [["prop", COL.sky, L("propagation", "propagation", "انتشار (propagation)")], ["tx", COL.orange, L("transmission", "transmission", "إرسال (transmission)")], ["q", COL.verm, L("queueing", "attente", "طابور (attente)")], ["proc", COL.purple, L("processing", "traitement", "معالجة (traitement)")]];
      var maxT = Math.max(isFinite(R.c.tot) ? R.c.tot : 0, isFinite(R.e.tot) ? R.e.tot : 0, 0.02);
      var x0 = 150, wbar = cv.w - 230;
      [["e", 200, L("Edge", "Edge", "Edge")], ["c", 250, L("Cloud", "Cloud", "الكلاود")]].forEach(function (row) {
        var d = R[row[0]], x = x0;
        K.text(g, K.tr(row[2]), rtl ? cv.w - 75 : 75, row[1] + 12, "center", col.ink, "bold 12px system-ui");
        parts.forEach(function (p) {
          var v = d[p[0]], wv = isFinite(v) ? v / maxT * wbar : wbar - (x - x0);
          var xa = rtl ? cv.w - x - wv : x;
          g.fillStyle = p[1]; g.fillRect(xa, row[1], Math.max(0, wv), 24); x += wv;
        });
        K.text(g, isFinite(d.tot) ? fmt(d.tot * 1000, 1) + " ms" : K.tr(L("saturated", "saturé", "مختنق")), rtl ? cv.w - x - 40 : x + 40, row[1] + 12, "center", isFinite(d.tot) ? col.ink : COL.verm, "bold 12px system-ui");
      });
      parts.forEach(function (p, i) {
        var lx = x0 + i * 140; lx = rtl ? cv.w - lx : lx;
        g.fillStyle = p[1]; g.fillRect(rtl ? lx - 12 : lx, 290, 12, 12);
        K.text(g, K.tr(p[2]), rtl ? lx - 18 : lx + 18, 296, rtl ? "right" : "left", col.ink2, "11px system-ui");
      });
      oE(isFinite(R.e.tot) ? fmt(R.e.tot * 1000, 1) + " ms" : K.tr(L("saturated", "saturé", "مختنق (saturé)")), R.e.tot < 0.02 ? COL.green : COL.verm);
      oC(isFinite(R.c.tot) ? fmt(R.c.tot * 1000, 1) + " ms" : K.tr(L("saturated", "saturé", "مختنق (saturé)")));
      oRho(Math.round(R.rho * 100) + " %", R.rho >= 1 ? COL.verm : (R.rho > 0.7 ? COL.orange : ""));
      oMax(fmt(R.max, 1));
    });
  };

  /* =====================================================================
     4. iot_filter : data reduction at the edge
     ===================================================================== */
  W.SHSims.iot_filter = function (host, ctx) {
    var K = kit(host, ctx), P = ctx.params || {};
    var S = { mean: 25, sigma: 0.5, lam: 1, amp: 6, N: 5, k: 1, db: 0.8, speed: 25, run: true };
    var st;
    function init() { st = { r: rng(42), i: 0, raw: [], tru: [], rec: [], sent: [], win: [], last: null, nSent: 0, se: 0, events: 0, detected: 0, evLeft: 0, evOpen: null, acc: 0 }; }
    init();
    var cv = K.canvas(760, 300);
    var sl = {};
    function S_(k, txt, mn, mx, stp, show) { sl[k] = K.slider(txt, mn, mx, stp, S[k], function (v) { S[k] = v; }, show); }
    S_("sigma", L("Noise sigma", "Écart-type du bruit sigma", "الضجيج (bruit) sigma"), 0, 5, 0.1);
    S_("lam", L("Events per 100 samples (Poisson)", "Événements par 100 échantillons (Poisson)", "أحداث في كل 100 قيمة (Poisson)"), 0, 5, 0.1);
    S_("amp", L("Event amplitude", "Amplitude d'un événement", "قوّة الحدث (Amplitude d'un événement)"), 0, 15, 0.5);
    S_("N", L("Sliding window N (mean)", "Fenêtre glissante N (moyenne)", "النافذة المنزلقة (Fenêtre glissante) N (متوسّط (moyenne))"), 1, 20, 1);
    S_("k", L("Down-sampling: keep 1 of k", "Sous-échantillonnage : garder 1 sur k", "ناخذو قيمة وحدة من k (Sous-échantillonnage)"), 1, 10, 1);
    S_("db", L("Deadband threshold", "Seuil de bande morte", "عتبة (Seuil) الـ Deadband"), 0, 8, 0.1);
    S_("speed", L("Samples per second", "Échantillons par seconde", "قيم (Échantillons) في الثانية"), 5, 100, 5);
    function setAll(o) { for (var k in o) { S[k] = o[k]; sl[k].set(o[k]); } init(); }
    var PRE = {
      normal: function () { setAll({ sigma: 0.5, lam: 1, amp: 6, N: 5, k: 1, db: 0.8 }); },
      edge: function () { setAll({ sigma: 3, lam: 1, amp: 6, N: 1, k: 1, db: 0.5 }); },
      fail: function () { setAll({ sigma: 0.5, lam: 1, amp: 6, N: 20, k: 10, db: 7 }); }
    };
    K.button(TXT.normal, PRE.normal); K.button(TXT.edge, PRE.edge); K.button(TXT.fail, PRE.fail);
    K.button(TXT.run, function () { S.run = !S.run; }, true);
    K.button(TXT.reset, init);
    var oN = K.out(L("Samples", "Échantillons", "القيم (Échantillons)"));
    var oS = K.out(L("Messages sent", "Messages envoyés", "ميساجات تبعثت"));
    var oSv = K.out(L("Saved", "Économisés", "وفّرنا"));
    var oE = K.out(L("RMS error vs true signal", "Erreur RMS vs signal vrai", "الغلطة RMS مقارنة بالإشارة الحقيقية (signal vrai)"));
    var oEv = K.out(L("Events detected", "Événements détectés", "أحداث تشافت (Événements détectés)"));
    K.mountReadout();
    K.note(L("Pipeline on the edge node: sliding-window mean over N samples, then keep 1 sample of k, then send only if the value moved more than the deadband since the last message. The cloud holds the last received value.",
      "Chaîne sur le nœud edge : moyenne glissante sur N échantillons, puis garder 1 échantillon sur k, puis envoyer seulement si la valeur a bougé de plus que la bande morte depuis le dernier message. Le cloud garde la dernière valeur reçue.",
      "في الـ " + B("Edge") + ": متوسّط على آخر N قيم، من بعد ناخذو وحدة من k، ومن بعد نبعثو كان القيمة تبدّلت أكثر من الـ " + B("Deadband") + ". الكلاود يخلّي آخر قيمة وصلتو."));
    if (PRE[P.preset]) PRE[P.preset]();

    function sample() {
      var r = st.r;
      if (st.evLeft <= 0 && r() < S.lam / 100) { st.evLeft = 8; st.events++; st.evOpen = { end: st.i + 8 + S.N + S.k, hit: false }; }
      var ev = st.evLeft > 0 ? S.amp : 0; if (st.evLeft > 0) st.evLeft--;
      var tru = S.mean + ev, x = tru + S.sigma * gauss(r);
      st.win.push(x); while (st.win.length > S.N) st.win.shift();
      var y = st.win.reduce(function (a, b) { return a + b; }, 0) / st.win.length, sent = null;
      if (st.i % S.k === 0 && (st.last === null || Math.abs(y - st.last) >= S.db)) { st.last = y; st.nSent++; sent = y; if (st.evOpen && y > S.mean + S.amp / 2) st.evOpen.hit = true; }
      if (st.evOpen && st.i >= st.evOpen.end) { if (st.evOpen.hit) st.detected++; st.evOpen = null; }
      st.se += (st.last - tru) * (st.last - tru);
      st.raw.push(x); st.tru.push(tru); st.rec.push(st.last); st.sent.push(sent);
      if (st.raw.length > 240) { st.raw.shift(); st.tru.shift(); st.rec.shift(); st.sent.shift(); }
      st.i++;
    }
    K.loop(function (dt) {
      if (S.run) { st.acc += dt * S.speed; while (st.acc >= 1) { sample(); st.acc -= 1; } }
      var g = cv.g, c = K.colors(); K.clear(cv);
      var x0 = 40, x1 = cv.w - 10, y0 = 15, y1 = cv.h - 25, lo = S.mean - 8, hi = S.mean + 16;
      function X(i) { return x0 + (x1 - x0) * i / 239; }
      function Y(v) { return y1 - (y1 - y0) * (clamp(v, lo, hi) - lo) / (hi - lo); }
      g.strokeStyle = c.line; g.lineWidth = 1; g.strokeRect(x0, y0, x1 - x0, y1 - y0);
      for (var v = lo; v <= hi; v += 4) K.text(g, String(v), 20, Y(v), "center", c.ink2, "10px system-ui");
      function line(arr, color, w, dash, stepped) {
        g.save(); g.strokeStyle = color; g.lineWidth = w; if (dash) g.setLineDash(dash); g.beginPath();
        for (var i = 0; i < arr.length; i++) { var xx = X(i), yy = Y(arr[i]); if (i === 0) g.moveTo(xx, yy); else { if (stepped) g.lineTo(xx, Y(arr[i - 1])); g.lineTo(xx, yy); } }
        g.stroke(); g.restore();
      }
      if (st.raw.length) {
        if (st.last !== null && S.db > 0) { g.fillStyle = "rgba(240,228,66,0.25)"; g.fillRect(x0, Y(st.last + S.db), x1 - x0, Y(st.last - S.db) - Y(st.last + S.db)); }
        line(st.raw, c.ink2, 1);
        line(st.tru, COL.green, 2, [5, 4]);
        line(st.rec, COL.orange, 2.5, null, true);
        g.fillStyle = COL.blue; st.sent.forEach(function (s, i) { if (s !== null) { g.beginPath(); g.arc(X(i), Y(s), 3.5, 0, 7); g.fill(); } });
      }
      var lg = [[c.ink2, L("raw samples", "échantillons bruts", "القيم الخام (échantillons bruts)")], [COL.green, L("true signal", "signal vrai", "الإشارة الحقيقية (signal vrai)")], [COL.orange, L("value known by the cloud", "valeur connue du cloud", "القيمة عند الكلاود")], [COL.blue, L("message sent", "message envoyé", "ميساج تبعث")]];
      lg.forEach(function (p, i) { var lx = 60 + i * 175; g.fillStyle = p[0]; g.fillRect(lx, cv.h - 14, 12, 8); K.text(g, K.tr(p[1]), lx + 18, cv.h - 10, "left", c.ink2, "11px system-ui"); });
      var n = st.i, saved = n ? 1 - st.nSent / n : 0;
      oN(n); oS(st.nSent); oSv(Math.round(saved * 100) + " %", saved > 0.8 ? COL.green : ""); oE(n ? fmt(Math.sqrt(st.se / n), 2) : "-");
      oEv(st.detected + " / " + (st.events - (st.evOpen ? 1 : 0)), st.detected < st.events - (st.evOpen ? 1 : 0) ? COL.verm : COL.green);
    });
  };

  /* =====================================================================
     5. iot_k3s : pods scheduled on three Raspberry Pi nodes
     ===================================================================== */
  W.SHSims.iot_k3s = function (host, ctx) {
    var K = kit(host, ctx), P = ctx.params || {};
    var CAP = { cpu: 4000, mem: 3800 }, GRACE = 40, SPEED = 10;
    var S = { replicas: 4, cpu: 500, mem: 256, timeout: 60, run: true };
    var st;
    function mkNodes() {
      return [{ name: "rpi1", role: "server", ovCpu: 300, ovMem: 600, up: true, downAt: 0, ready: true, nrAt: 0 },
              { name: "rpi2", role: "agent", ovCpu: 100, ovMem: 150, up: true, downAt: 0, ready: true, nrAt: 0 },
              { name: "rpi3", role: "agent", ovCpu: 100, ovMem: 150, up: true, downAt: 0, ready: true, nrAt: 0 }];
    }
    function init() { st = { t: 0, nodes: mkNodes(), pods: [], seq: 0, gen: 1, evicted: 0, schedAt: 0, script: [] }; }
    init();
    var cv = K.canvas(760, 330);
    var sR = K.slider(L("Deployment replicas", "Répliques du Deployment", "عدد النسخ (Répliques) في الـ Deployment"), 0, 12, 1, S.replicas, function (v) { S.replicas = v; });
    var sC = K.slider(L("CPU request per pod (millicores)", "Requête CPU par pod (millicores)", "طلب الـ CPU (Requête CPU) لكل Pod (m)"), 100, 2000, 100, S.cpu, function (v) { S.cpu = v; rollout(); }, function (v) { return v + "m"; });
    var sM = K.slider(L("Memory request per pod (Mi)", "Requête mémoire par pod (Mi)", "طلب الذاكرة (Requête mémoire) لكل Pod (Mi)"), 64, 2048, 64, S.mem, function (v) { S.mem = v; rollout(); }, function (v) { return v + " Mi"; });
    var sT = K.slider(L("Eviction timeout after NotReady (s)", "Délai d'éviction après NotReady (s)", "وقت الإخلاء (Délai d'éviction) بعد NotReady (s)"), 10, 300, 10, S.timeout, function (v) { S.timeout = v; }, function (v) { return v + " s"; });
    function rollout() { if (!st) return; st.gen++; st.pods.forEach(function (p) { p.gone = true; }); }
    function setAll(o) { S.replicas = o.r; sR.set(o.r); S.cpu = o.c; sC.set(o.c); S.mem = o.m; sM.set(o.m); S.timeout = o.t; sT.set(o.t); init(); }
    var PRE = {
      normal: function () { setAll({ r: 4, c: 500, m: 256, t: 60 }); },
      edge: function () { setAll({ r: 10, c: 1000, m: 256, t: 60 }); },
      fail: function () { setAll({ r: 6, c: 500, m: 256, t: 60 }); st.script.push({ t: 20, f: function () { toggle(1); } }); }
    };
    K.button(TXT.normal, PRE.normal); K.button(TXT.edge, PRE.edge); K.button(TXT.fail, PRE.fail);
    function toggle(i) { var n = st.nodes[i]; n.up = !n.up; if (!n.up) n.downAt = st.t; else { n.ready = true; } }
    [0, 1, 2].forEach(function (i) { K.button(L("Stop / start rpi" + (i + 1), "Arrêter / démarrer rpi" + (i + 1), "نطفيو ولا نشعلو rpi" + (i + 1)), function () { toggle(i); }); });
    K.button(TXT.run, function () { S.run = !S.run; }, true);
    K.button(TXT.reset, function () { init(); });
    var oT = K.out(L("Cluster time", "Temps du cluster", "وقت الكلاستر"));
    var oRun = K.out(L("Running", "Running", "خدّامين Running"));
    var oPen = K.out(L("Pending", "Pending", "يستنّاو Pending"));
    var oUnk = K.out(L("Unknown (node lost)", "Unknown (nœud perdu)", "Unknown (الـ Node طاح)"));
    var oCp = K.out(L("Control plane", "Control plane", "الـ Control Plane"));
    K.mountReadout();
    K.note(L("Single-server K3s: rpi1 runs the k3s server (API server, scheduler, controllers, SQLite) plus workloads, rpi2 and rpi3 run k3s agents. A stopped node becomes NotReady after 40 s; its pods are evicted and recreated elsewhere after the eviction timeout (300 s by default in Kubernetes). If the server node stops, nothing is rescheduled.",
      "K3s mono-serveur : rpi1 exécute le serveur k3s (API server, scheduler, contrôleurs, SQLite) et des charges, rpi2 et rpi3 exécutent des agents k3s. Un nœud arrêté devient NotReady après 40 s ; ses pods sont évincés et recréés ailleurs après le délai d'éviction (300 s par défaut dans Kubernetes). Si le nœud serveur s'arrête, plus rien n'est replanifié.",
      "في " + B("K3s") + " بسرفور واحد: " + B("rpi1") + " فيه الـ " + B("k3s server") + " و " + B("rpi2, rpi3") + " فيهم " + B("agents") + ". الـ " + B("Node") + " اللي يطفى يولّي " + B("NotReady") + " بعد 40 ثانية، والـ " + B("Pods") + " متاعو يتعاودو في بلاصة أخرى بعد وقت الإخلاء. كان السرفور طاح، حتّى شي ما يتعاود."));
    if (PRE[P.preset]) PRE[P.preset]();

    function used(n) {
      var c = n.ovCpu, m = n.ovMem;
      st.pods.forEach(function (p) { if (p.node === n.name && !p.gone) { c += p.cpu; m += p.mem; } });
      return { cpu: c, mem: m };
    }
    function tick(dt) {
      st.t += dt;
      while (st.script.length && st.script[0].t <= st.t) st.script.shift().f();
      var cp = st.nodes[0].up;
      st.nodes.forEach(function (n) {
        if (!n.up && n.ready && st.t - n.downAt >= GRACE && cp) { n.ready = false; n.nrAt = st.t; }
        if (n.up && !n.ready) n.ready = true;
      });
      st.pods.forEach(function (p) {
        var n = p.node && st.nodes.filter(function (x) { return x.name === p.node; })[0];
        if (n && !n.up && !p.gone) p.state = "Unknown";
        if (n && n.up && p.state === "Unknown") p.state = "Running";
        if (cp && n && !n.ready && p.state === "Unknown" && st.t - n.nrAt >= S.timeout) { p.gone = true; st.evicted++; }
      });
      if (!cp) { st.pods = st.pods.filter(function (p) { return !(p.gone && p.state === "Pending"); }); return; }
      st.pods = st.pods.filter(function (p) { return !p.gone; });
      var live = st.pods.length;
      while (live < S.replicas) { st.seq++; st.pods.push({ id: st.seq, node: null, state: "Pending", cpu: S.cpu, mem: S.mem, gen: st.gen }); live++; }
      if (live > S.replicas) {
        var order = st.pods.slice().sort(function (a, b) { return (a.state === "Pending" ? 0 : 1) - (b.state === "Pending" ? 0 : 1) || b.id - a.id; });
        for (var i = 0; i < live - S.replicas; i++) order[i].gone = true;
        st.pods = st.pods.filter(function (p) { return !p.gone; });
      }
      if (st.t - st.schedAt >= 1) {
        st.schedAt = st.t;
        st.pods.forEach(function (p) {
          if (p.state !== "Pending") return;
          var best = null, bs = -1;
          st.nodes.forEach(function (n) {
            if (!n.ready || !n.up) return;
            var u = used(n), fc = CAP.cpu - u.cpu, fm = CAP.mem - u.mem;
            if (fc < p.cpu || fm < p.mem) return;
            var sc = ((fc - p.cpu) / CAP.cpu + (fm - p.mem) / CAP.mem) / 2;
            if (sc > bs) { bs = sc; best = n; }
          });
          if (best) { p.node = best.name; p.state = "Running"; }
        });
      }
    }
    K.loop(function (dt) {
      if (S.run) tick(dt * SPEED);
      var g = cv.g, c = K.colors(), rtl = K.rtl(); K.clear(cv);
      var wN = 230, gap = 20, x0 = 15;
      st.nodes.forEach(function (n, i) {
        var x = rtl ? cv.w - x0 - (i + 1) * wN - i * gap : x0 + i * (wN + gap), y = 10, h = 210;
        var stc = !n.up ? (n.ready ? COL.orange : COL.verm) : COL.green;
        K.box(g, x, y, wN, h, c.surf2, stc);
        K.text(g, n.name + " (" + n.role + ")", x + wN / 2, y + 16, "center", c.ink, "bold 13px system-ui");
        K.text(g, !n.up ? (n.ready ? K.tr(L("stopped, still Ready", "arrêté, encore Ready", "طافي، مازال Ready")) : "NotReady") : "Ready", x + wN / 2, y + 34, "center", stc, "bold 12px system-ui");
        var u = used(n);
        [["CPU", u.cpu / CAP.cpu, 50], ["RAM", u.mem / CAP.mem, 70]].forEach(function (b) {
          g.fillStyle = c.line; g.fillRect(x + 50, y + b[2], wN - 65, 10);
          g.fillStyle = b[1] > 0.9 ? COL.verm : COL.blue; g.fillRect(rtl ? x + wN - 15 - (wN - 65) * clamp(b[1], 0, 1) : x + 50, y + b[2], (wN - 65) * clamp(b[1], 0, 1), 10);
          K.text(g, b[0], x + 28, y + b[2] + 5, "center", c.ink2, "10px system-ui");
        });
        var k = 0;
        st.pods.forEach(function (p) {
          if (p.node !== n.name) return;
          var px = x + 12 + (k % 4) * 54, py = y + 95 + Math.floor(k / 4) * 36; k++;
          if (rtl) px = x + wN - 12 - 46 - (k - 1) % 4 * 54;
          g.fillStyle = p.state === "Unknown" ? c.line : COL.green; g.fillRect(px, py, 46, 28);
          K.text(g, "pod-" + p.id, px + 23, py + 14, "center", p.state === "Unknown" ? c.ink2 : "#fff", "bold 10px system-ui");
        });
      });
      K.text(g, K.tr(L("Pending pods (no node fits the requests)", "Pods Pending (aucun nœud ne satisfait les requêtes)", "Pods Pending (حتّى Node ما يساعهم)")), cv.w / 2, 240, "center", c.ink, "bold 12px system-ui");
      var pend = st.pods.filter(function (p) { return p.state === "Pending"; });
      pend.forEach(function (p, i) {
        var px = cv.w / 2 - pend.length * 27 + i * 54; g.fillStyle = COL.orange; g.fillRect(px, 258, 46, 28);
        K.text(g, "pod-" + p.id, px + 23, 272, "center", "#000", "bold 10px system-ui");
      });
      if (!st.nodes[0].up) K.text(g, K.tr(L("Control plane down: no scheduling, no eviction", "Control plane arrêté : ni planification ni éviction", "الـ Control Plane طاح: لا Scheduling لا إخلاء (éviction)")), cv.w / 2, 310, "center", COL.verm, "bold 13px system-ui");
      oT(Math.floor(st.t) + " s");
      oRun(st.pods.filter(function (p) { return p.state === "Running"; }).length);
      oPen(pend.length, pend.length ? COL.orange : "");
      oUnk(st.pods.filter(function (p) { return p.state === "Unknown"; }).length);
      oCp(st.nodes[0].up ? K.tr(L("up", "actif", "خدّام")) : K.tr(L("down", "arrêté", "طاح")), st.nodes[0].up ? COL.green : COL.verm);
    });
  };

  /* =====================================================================
     6. iot_lora : spreading factor, airtime, range and battery
     ===================================================================== */
  W.SHSims.iot_lora = function (host, ctx) {
    var K = kit(host, ctx), P = ctx.params || {};
    var SENS = { 7: -123, 8: -126, 9: -129, 10: -132, 11: -134.5, 12: -137 };
    var MAXPL = { 7: 222, 8: 222, 9: 115, 10: 51, 11: 51, 12: 51 };
    var S = { sf: 7, bw: 125, cr: 1, pl: 20, pt: 14, n: 2.7, margin: 10, V: 3.7, mAh: 1000, mA: 20, sleep: 0, every: 10, exam1s: false, t: 0 };
    var cv = K.canvas(760, 300);
    var sl = {};
    sl.sf = K.slider(L("Spreading factor SF", "Spreading factor SF", "الـ Spreading Factor SF"), 7, 12, 1, S.sf, function (v) { S.sf = v; }, function (v) { return "SF" + v; });
    var sBW = K.select(L("Bandwidth", "Bande passante", "عرض النطاق (Bande passante)"), [{ v: "125", t: L("125 kHz", "125 kHz", "125 kHz") }, { v: "250", t: L("250 kHz", "250 kHz", "250 kHz") }, { v: "500", t: L("500 kHz", "500 kHz", "500 kHz") }], "125", function (v) { S.bw = +v; });
    sl.cr = K.slider(L("Coding rate 4/(4+CR)", "Taux de codage 4/(4+CR)", "الـ Coding Rate 4/(4+CR)"), 1, 4, 1, S.cr, function (v) { S.cr = v; }, function (v) { return "4/" + (4 + v); });
    sl.pl = K.slider(L("Payload (bytes)", "Charge utile (octets)", "الـ Payload (بايت)"), 1, 222, 1, S.pl, function (v) { S.pl = v; }, function (v) { return v + " B"; });
    sl.pt = K.slider(L("Transmit power (dBm)", "Puissance d'émission (dBm)", "قوّة الإرسال (dBm)"), 2, 14, 1, S.pt, function (v) { S.pt = v; }, function (v) { return v + " dBm"; });
    sl.n = K.slider(L("Path loss exponent n (2 = free space)", "Exposant de perte n (2 = espace libre)", "أُسّ الخسارة (Exposant de perte) n (2 = فضاء حرّ (espace libre))"), 2, 4, 0.1, S.n, function (v) { S.n = v; }, function (v) { return v.toFixed(1) + " (" + Math.round(v * 10) + " dB/dec)"; });
    sl.margin = K.slider(L("Fade margin (dB)", "Marge (dB)", "الهامش (dB)"), 0, 20, 1, S.margin, function (v) { S.margin = v; }, function (v) { return v + " dB"; });
    sl.mA = K.slider(L("Current while transmitting (mA)", "Courant en émission (mA)", "التيار وقت الإرسال (mA)"), 10, 120, 1, S.mA, function (v) { S.mA = v; }, function (v) { return v + " mA"; });
    sl.sleep = K.slider(L("Sleep current (microampere)", "Courant de veille (microampère)", "التيار وقت النوم (µA)"), 0, 50, 1, S.sleep, function (v) { S.sleep = v; }, function (v) { return v + " µA"; });
    sl.every = K.slider(L("One message every (minutes)", "Un message toutes les (minutes)", "ميساج كل (دقايق)"), 0.5, 60, 0.5, S.every, function (v) { S.every = v; }, function (v) { return v + " min"; });
    var cE = K.check(L("Exam hypothesis: transmission lasts 1 s", "Hypothèse de l'examen : émission de 1 s", "فرضية الامتحان: الإرسال يدوم 1 ثانية"), false, function (v) { S.exam1s = v; });
    function setAll(o) { for (var k in o) { S[k] = o[k]; if (sl[k]) sl[k].set(o[k]); } sBW.set(String(S.bw)); cE.set(S.exam1s); }
    var PRE = {
      normal: function () { setAll({ sf: 7, bw: 125, cr: 1, pl: 20, pt: 14, n: 2.7, margin: 10, mA: 20, sleep: 0, every: 10, exam1s: false }); },
      edge: function () { setAll({ sf: 12, bw: 125, cr: 1, pl: 51, pt: 14, n: 2.7, margin: 10, mA: 20, sleep: 0, every: 10, exam1s: false }); },
      fail: function () { setAll({ sf: 12, bw: 125, cr: 1, pl: 120, pt: 14, n: 2.7, margin: 10, mA: 40, sleep: 5, every: 1, exam1s: false }); },
      exam: function () { setAll({ sf: 12, bw: 125, cr: 1, pl: 20, pt: 14, n: 2, margin: 0, mA: 20, sleep: 0, every: 10, exam1s: true }); }
    };
    K.button(TXT.normal, PRE.normal); K.button(TXT.edge, PRE.edge); K.button(TXT.fail, PRE.fail);
    K.button(L("Exam 2025 values", "Valeurs de l'examen 2025", "أرقام امتحان 2025"), PRE.exam, true);
    K.button(TXT.reset, PRE.normal);
    var oR = K.out(L("Bit rate", "Débit", "الديبي"));
    var oToa = K.out(L("Time on air", "Temps d'émission", "وقت الإرسال (ToA)"));
    var oS = K.out(L("Sensitivity", "Sensibilité", "الحساسية (Sensibilité)"));
    var oD = K.out(L("Estimated range", "Portée estimée", "المدى التقريبي (Portée estimée)"));
    var oDc = K.out(L("Duty cycle", "Duty cycle", "الـ Duty Cycle"));
    var oEn = K.out(L("Energy per message", "Énergie par message", "الطاقة (Énergie) لكل ميساج"));
    var oDay = K.out(L("Per day", "Par jour", "في النهار"));
    var oAut = K.out(L("Battery life", "Autonomie", "مدّة البطارية (Autonomie)"));
    K.mountReadout();
    K.note(L("R = SF x BW / 2^SF x 4/(4+CR). Time on air from the Semtech formula (preamble 8 symbols, explicit header, CRC on, low data rate optimisation for SF11-12 at 125 kHz). Range from Pt - S - margin = L(1 km) + 10 n log10(d), with L(1 km) = 32.44 + 20 log10(868). Battery: E = V x I x t, capacity energy = V x mAh. The 3.7 V and 1000 mAh battery of the exam is used.",
      "R = SF x BW / 2^SF x 4/(4+CR). Temps d'émission par la formule Semtech (préambule 8 symboles, en-tête explicite, CRC, optimisation bas débit pour SF11-12 à 125 kHz). Portée à partir de Pt - S - marge = L(1 km) + 10 n log10(d), avec L(1 km) = 32,44 + 20 log10(868). Batterie : E = V x I x t, énergie stockée = V x mAh. La batterie 3,7 V et 1000 mAh de l'examen est utilisée.",
      "الديبي " + B("R = SF x BW / 2^SF x 4/(4+CR)") + "، والـ " + B("ToA") + " بمعادلة " + B("Semtech") + "، والمدى من " + B("Pt - S - margin = L(1 km) + 10 n log10(d)") + "، والطاقة " + B("E = V x I x t") + " ببطارية 3.7 " + B("V") + " و 1000 " + B("mAh") + " كيما في الامتحان."));
    if (PRE[P.preset]) PRE[P.preset]();

    function calc(sf) {
      sf = sf || S.sf;
      var bw = S.bw * 1000, ts = Math.pow(2, sf) / bw, de = (sf >= 11 && S.bw === 125) ? 1 : 0;
      var tpre = (8 + 4.25) * ts;
      var nPay = 8 + Math.max(Math.ceil((8 * S.pl - 4 * sf + 28 + 16 - 0) / (4 * (sf - 2 * de))) * (S.cr + 4), 0);
      var toa = tpre + nPay * ts;
      var rb = sf * bw / Math.pow(2, sf) * 4 / (4 + S.cr), rRaw = sf * bw / Math.pow(2, sf);
      var sens = SENS[sf] + 10 * Math.log10(S.bw / 125);
      var l1 = 32.44 + 20 * Math.log10(868), d = Math.pow(10, (S.pt - sens - S.margin - l1) / (10 * S.n));
      return { ts: ts, toa: toa, rb: rb, rRaw: rRaw, sens: sens, d: d };
    }
    K.loop(function (dt) {
      S.t += dt;
      var R = calc(), g = cv.g, c = K.colors(), rtl = K.rtl(); K.clear(cv);
      /* chirps: frequency versus time, one symbol = 2^SF / BW */
      var cx0 = 20, cw = 360, cy0 = 30, ch = 150, symW = 12 * Math.pow(2, S.sf - 7), nSym = Math.max(1, Math.floor(cw / symW));
      g.strokeStyle = c.line; g.strokeRect(cx0, cy0, cw, ch);
      K.text(g, K.tr(L("Up-chirps at SF", "Up-chirps à SF", "Up-chirps في SF")) + S.sf + ", Tsym = " + fmt(R.ts * 1000, 2) + " ms", cx0 + cw / 2, 15, "center", c.ink, "bold 12px system-ui");
      g.save(); g.strokeStyle = COL.green; g.lineWidth = 2; g.beginPath();
      for (var s = 0; s < nSym; s++) {
        var xa = cx0 + s * symW, off = ((s * 37) % 100) / 100;
        var steps = 40;
        for (var j = 0; j <= steps; j++) {
          var u = j / steps, f = (off + u) % 1, x = xa + u * symW, y = cy0 + ch - 8 - f * (ch - 16);
          if (j === 0) g.moveTo(x, y); else { var fp = (off + (j - 1) / steps) % 1; if (f < fp) g.moveTo(x, y); else g.lineTo(x, y); }
        }
      }
      g.stroke(); g.restore();
      K.text(g, K.tr(L("time", "temps", "الوقت")), cx0 + cw - 20, cy0 + ch + 10, "center", c.ink2, "10px system-ui");
      K.text(g, "f", cx0 - 10, cy0 + 10, "center", c.ink2, "10px system-ui");
      /* bars per SF: range and bit rate */
      var bx0 = 420, bw = 320, by = 30;
      K.text(g, K.tr(L("Range (km) and bit rate per SF", "Portée (km) et débit par SF", "المدى (Portée) والديبي (débit) حسب SF")), bx0 + bw / 2, 15, "center", c.ink, "bold 12px system-ui");
      var all = [7, 8, 9, 10, 11, 12].map(function (sf) { return calc(sf); }), dMax = Math.max.apply(null, all.map(function (x) { return x.d; }));
      all.forEach(function (x, i) {
        var sf = 7 + i, y = by + i * 25, wv = x.d / dMax * (bw - 120);
        g.fillStyle = sf === S.sf ? COL.orange : COL.sky; g.fillRect(bx0 + 40, y, wv, 16);
        K.text(g, "SF" + sf, bx0 + 18, y + 8, "center", c.ink, "bold 11px system-ui");
        K.text(g, fmt(x.d, 1) + " km, " + fmt(x.rRaw, 0) + " b/s", bx0 + 46 + wv, y + 8, "left", c.ink2, "10px system-ui");
      });
      /* duty cycle bar */
      var toa = S.exam1s ? 1 : R.toa, dc = toa / (S.every * 60);
      K.text(g, K.tr(L("Duty cycle used (limit 1 % in the 868 MHz band)", "Duty cycle utilisé (limite 1 % en bande 868 MHz)", "الـ Duty Cycle المستعمل (الحدّ 1 %)")), 380, 215, "center", c.ink, "bold 12px system-ui");
      g.fillStyle = c.line; g.fillRect(40, 230, 680, 18);
      g.fillStyle = dc > 0.01 ? COL.verm : COL.green; g.fillRect(rtl ? 720 - 680 * clamp(dc / 0.02, 0, 1) : 40, 230, 680 * clamp(dc / 0.02, 0, 1), 18);
      g.strokeStyle = c.ink; g.beginPath(); g.moveTo(380, 226); g.lineTo(380, 252); g.stroke();
      K.text(g, "1 %", 380, 262, "center", c.ink, "11px system-ui");
      /* battery */
      var eMsg = S.V * S.mA * toa / 3600, perDay = 86400 / (S.every * 60), day = eMsg * perDay + S.V * S.sleep / 1000 * 24, bat = S.V * S.mAh, days = bat / day;
      var plOk = S.pl <= MAXPL[S.sf];
      if (!plOk) K.text(g, K.tr(L("Payload too large for this SF in EU868 (max ", "Charge utile trop grande pour ce SF en EU868 (max ", "الـ Payload كبير على هالـ SF في EU868 (الأقصى ")) + MAXPL[S.sf] + " B)", 380, 285, "center", COL.verm, "bold 12px system-ui");
      oR(fmt(R.rRaw, 0) + " b/s (" + fmt(R.rb, 0) + " b/s CR)");
      oToa(fmt(R.toa * 1000, 1) + " ms" + (S.exam1s ? " (1 s)" : ""));
      oS(fmt(R.sens, 1) + " dBm"); oD(fmt(R.d, 2) + " km");
      oDc(fmt(dc * 100, 3) + " %", dc > 0.01 ? COL.verm : COL.green);
      oEn(fmt(eMsg * 1000, 2) + " µWh"); oDay(fmt(perDay, 0) + " msg, " + fmt(day, 3) + " mWh");
      oAut(fmt(days, 0) + " " + K.tr(L("days", "jours", "نهار")) + " (" + fmt(days / 365, 1) + " " + K.tr(L("years", "ans", "سنة")) + ")");
    });
  };

  /* =====================================================================
     7. iot_dodag : RPL DODAG construction with DIO messages
     ===================================================================== */
  W.SHSims.iot_dodag = function (host, ctx) {
    var K = kit(host, ctx), P = ctx.params || {};
    var NODES = { LBR: [380, 40], "11": [180, 115], "12": [380, 115], "13": [580, 115],
      "21": [110, 195], "22": [290, 195], "23": [470, 195], "24": [650, 195],
      "31": [110, 280], "32": [250, 280], "33": [380, 280], "34": [510, 280], "35": [650, 280] };
    var EDGES = [["LBR", "11", 1], ["LBR", "12", 1], ["LBR", "13", 3], ["11", "12", 1], ["12", "13", 1], ["11", "21", 1], ["11", "22", 2], ["12", "22", 1], ["12", "23", 1],
      ["13", "23", 1], ["13", "24", 1], ["21", "22", 1], ["23", "24", 1], ["21", "31", 1], ["22", "31", 1], ["22", "32", 1], ["22", "33", 2], ["23", "33", 1],
      ["23", "34", 1], ["24", "34", 2], ["24", "35", 1], ["32", "33", 1], ["34", "35", 1]];
    var S = { mode: "hop", run: false, dead: {}, version: 1 };
    var st;
    function init() {
      st = { rank: {}, parent: {}, senders: ["LBR"], step: 0, dio: 0, anim: 0, flying: [], acc: 0, done: false };
      for (var n in NODES) { st.rank[n] = Infinity; st.parent[n] = null; }
      st.rank.LBR = 1;
    }
    init();
    var cv = K.canvas(760, 320);
    var sM = K.select(L("Objective function", "Fonction objectif", "دالّة الهدف (Fonction objectif)"), [{ v: "hop", t: L("Hop count (rank = parent rank + 1)", "Nombre de sauts (rang = rang du parent + 1)", "عدد القفزات (الرتبة (rang) = رتبة الأب (parent) + 1)") }, { v: "etx", t: L("ETX (rank = parent rank + link ETX)", "ETX (rang = rang du parent + ETX du lien)", "ETX (الرتبة (rang) = رتبة الأب (parent) + ETX)") }], "hop", function (v) { S.mode = v; S.version++; init(); });
    function setAll(mode, dead) { S.mode = mode; sM.set(mode); S.dead = {}; dead.forEach(function (d) { S.dead[d] = true; }); S.version++; init(); }
    var PRE = { normal: function () { setAll("hop", []); }, edge: function () { setAll("etx", []); }, fail: function () { setAll("hop", ["13", "23"]); } };
    K.button(TXT.normal, PRE.normal); K.button(TXT.edge, PRE.edge); K.button(TXT.fail, PRE.fail);
    K.button(L("Next DIO round", "Tour DIO suivant", "دورة DIO الجاية"), function () { launch(); }, true);
    K.button(TXT.run, function () { S.run = !S.run; });
    K.button(TXT.reset, function () { S.version++; init(); });
    var oStep = K.out(L("DIO round", "Tour DIO", "دورة DIO"));
    var oDio = K.out(L("DIO messages sent", "Messages DIO envoyés", "ميساجات DIO تبعثت"));
    var oJ = K.out(L("Nodes in the DODAG", "Nœuds dans le DODAG", "عقد (Nœuds) في الـ DODAG"));
    var oMax = K.out(L("Max rank", "Rang max", "أكبر رتبة (Rang)"));
    var oV = K.out(L("DODAG version", "Version du DODAG", "نسخة (Version) الـ DODAG"));
    K.mountReadout();
    K.note(L("Click a node to switch it off or on: the root then starts a new DODAG version (global repair). Each round, nodes whose rank changed broadcast a DIO; a neighbour adopts the sender as preferred parent if it gives a strictly lower rank. Graph inspired by the 2024 exam figure (simplified rank, real RPL uses MinHopRankIncrease = 256).",
      "Cliquez sur un nœud pour l'éteindre ou le rallumer : la racine lance alors une nouvelle version du DODAG (réparation globale). À chaque tour, les nœuds dont le rang a changé diffusent un DIO ; un voisin adopte l'émetteur comme parent préféré s'il obtient un rang strictement plus petit. Graphe inspiré de la figure de l'examen 2024 (rang simplifié, le vrai RPL utilise MinHopRankIncrease = 256).",
      "انقر على عقدة باش تطفيها ولا تشعلها: الجذر يبدا نسخة جديدة. في كل دورة، العقد اللي تبدّلت رتبتها تبعث " + B("DIO") + "، والجار ياخذ المرسل كأب مفضّل كان يعطيه رتبة أصغر. الغراف مستوحى من امتحان 2024."));
    if (PRE[P.preset]) PRE[P.preset]();

    function nb(n) {
      var out = [];
      EDGES.forEach(function (e) { if (e[0] === n) out.push([e[1], e[2]]); else if (e[1] === n) out.push([e[0], e[2]]); });
      return out.filter(function (x) { return !S.dead[x[0]]; });
    }
    function launch() {
      if (st.flying.length || !st.senders.length) return;
      st.flying = [];
      st.senders.forEach(function (s) { if (S.dead[s]) return; nb(s).forEach(function (x) { st.flying.push({ a: s, b: x[0], c: x[1] }); st.dio++; }); });
      st.anim = 0; st.step++;
    }
    function apply() {
      var changed = {};
      st.flying.forEach(function (f) {
        if (f.b === "LBR" || S.dead[f.b]) return;
        var cand = st.rank[f.a] + (S.mode === "hop" ? 1 : f.c);
        if (cand < st.rank[f.b]) { st.rank[f.b] = cand; st.parent[f.b] = f.a; changed[f.b] = true; }
      });
      st.flying = []; st.senders = Object.keys(changed);
      if (!st.senders.length) st.done = true;
    }
    cv.cv.addEventListener("click", function (e) {
      var p = cv.pos(e), rtl = K.rtl();
      for (var n in NODES) {
        var x = rtl ? cv.w - NODES[n][0] : NODES[n][0], y = NODES[n][1];
        if ((p.x - x) * (p.x - x) + (p.y - y) * (p.y - y) < 400 && n !== "LBR") { S.dead[n] = !S.dead[n]; S.version++; init(); return; }
      }
    });
    K.loop(function (dt) {
      if (st.flying.length) { st.anim += dt / 0.8; if (st.anim >= 1) apply(); }
      else if (S.run && !st.done) { st.acc += dt; if (st.acc > 0.4) { st.acc = 0; launch(); } }
      var g = cv.g, c = K.colors(), rtl = K.rtl(); K.clear(cv);
      function XY(n) { return { x: rtl ? cv.w - NODES[n][0] : NODES[n][0], y: NODES[n][1] }; }
      EDGES.forEach(function (e) {
        var a = XY(e[0]), b = XY(e[1]), dd = S.dead[e[0]] || S.dead[e[1]];
        g.save(); g.strokeStyle = c.line; g.lineWidth = 1.5; if (dd) g.setLineDash([3, 5]);
        g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); g.restore();
        if (S.mode === "etx") K.text(g, "ETX " + e[2], (a.x + b.x) / 2, (a.y + b.y) / 2 - 7, "center", e[2] > 1 ? COL.verm : c.ink2, "10px system-ui");
      });
      for (var n in NODES) {
        var p = st.parent[n]; if (!p) continue;
        var a = XY(n), b = XY(p), ang = Math.atan2(b.y - a.y, b.x - a.x);
        K.arrow(g, a.x + 17 * Math.cos(ang), a.y + 17 * Math.sin(ang), b.x - 19 * Math.cos(ang), b.y - 19 * Math.sin(ang), COL.green, 3);
      }
      st.flying.forEach(function (f) {
        var a = XY(f.a), b = XY(f.b), u = clamp(st.anim, 0, 1);
        g.fillStyle = COL.blue; g.beginPath(); g.arc(a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u, 5, 0, 7); g.fill();
      });
      var joined = 0, alive = 0, mx = 1;
      for (n in NODES) {
        var q = XY(n), dead = S.dead[n], r = st.rank[n], isJ = isFinite(r);
        if (!dead) alive++; if (isJ && !dead) { joined++; mx = Math.max(mx, r); }
        g.fillStyle = dead ? COL.verm : (n === "LBR" ? COL.orange : (isJ ? COL.green : c.surf2));
        g.strokeStyle = c.ink2; g.lineWidth = 1.5; g.beginPath(); g.arc(q.x, q.y, 16, 0, 7); g.fill(); g.stroke();
        K.text(g, n, q.x, q.y, "center", dead || isJ || n === "LBR" ? "#fff" : c.ink, "bold 11px system-ui");
        if (dead) K.cross(g, q.x, q.y, 10, "#fff");
        else K.text(g, isJ ? "R=" + r : (st.step ? K.tr(L("no rank", "sans rang", "بلا رتبة (rang)")) : ""), q.x + (rtl ? -30 : 30), q.y - 14, "center", isJ ? COL.blue : COL.verm, "bold 10px system-ui");
      }
      if (st.done) K.text(g, K.tr(L("DODAG stable: no rank changed in the last round", "DODAG stable : aucun rang n'a changé au dernier tour", "الـ DODAG استقرّ: حتّى رتبة (rang) ما تبدّلت")), cv.w / 2, cv.h - 10, "center", COL.green, "bold 12px system-ui");
      oStep(st.step); oDio(st.dio); oJ(joined + " / " + alive, joined < alive && st.done ? COL.verm : ""); oMax(mx); oV(S.version);
    });
  };

  /* =====================================================================
     8. iot_qlearn : Q-learning for task offloading (local / edge / cloud)
     ===================================================================== */
  W.SHSims.iot_qlearn = function (host, ctx) {
    var K = kit(host, ctx), P = ctx.params || {};
    var ACT = ["local", "edge", "cloud"], EP_LEN = 50;
    var STATES = [[0, 0], [0, 1], [1, 0], [1, 1]];
    var S = { eps: 0.1, alpha: 0.1, gamma: 0.9, w: 0.5, noise: 5, speed: 10, run: true, seed: 1 };
    var st;
    function sid(q, ch) { return q * 2 + ch; }
    function meanCost(s, a) {
      var q = STATES[s][0], ch = STATES[s][1], tx = ch ? 40 : 10, lat, en;
      if (a === 0) { lat = 90; en = 0.9; }
      else if (a === 1) { lat = tx + 15 + (q ? 80 : 5); en = ch ? 0.7 : 0.2; }
      else { lat = tx + 75; en = ch ? 0.7 : 0.2; }
      return { lat: lat, en: en };
    }
    function meanReward(s, a) { var c = meanCost(s, a); return -(S.w * c.lat / 100 + (1 - S.w) * c.en); }
    function pNext(s, a) {
      var q = STATES[s][0], ch = STATES[s][1];
      var pq = clamp((q ? 0.6 : 0.2) + (a === 1 ? 0.25 : 0), 0, 0.95), pc = ch ? 0.7 : 0.2;
      return [(1 - pq) * (1 - pc), (1 - pq) * pc, pq * (1 - pc), pq * pc];
    }
    function optimal() {
      var V = [0, 0, 0, 0], pol = [0, 0, 0, 0];
      for (var it = 0; it < 300; it++) {
        var NV = [0, 0, 0, 0];
        for (var s = 0; s < 4; s++) {
          var best = -1e9;
          for (var a = 0; a < 3; a++) { var p = pNext(s, a), q = meanReward(s, a) + S.gamma * (p[0] * V[0] + p[1] * V[1] + p[2] * V[2] + p[3] * V[3]); if (q > best) { best = q; pol[s] = a; } }
          NV[s] = best;
        }
        V = NV;
      }
      var d = [0.25, 0.25, 0.25, 0.25];
      for (it = 0; it < 300; it++) { var nd = [0, 0, 0, 0]; for (s = 0; s < 4; s++) { var pp = pNext(s, pol[s]); for (var k = 0; k < 4; k++) nd[k] += d[s] * pp[k]; } d = nd; }
      var avg = 0; for (s = 0; s < 4; s++) avg += d[s] * meanReward(s, pol[s]);
      return { pol: pol, avg: avg };
    }
    function init() { st = { r: rng(S.seed), Q: [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]], s: 0, step: 0, ep: 0, epSum: 0, curve: [], acc: 0 }; }
    init();
    var cv = K.canvas(760, 300);
    var sl = {};
    function S_(k, txt, mn, mx, stp, reinit) { sl[k] = K.slider(txt, mn, mx, stp, S[k], function (v) { S[k] = v; if (reinit) init(); }); }
    S_("eps", L("Exploration epsilon", "Exploration epsilon", "الاستكشاف (Exploration) epsilon"), 0, 1, 0.05);
    S_("alpha", L("Learning rate alpha", "Taux d'apprentissage alpha", "سرعة التعلّم (Taux d'apprentissage) alpha"), 0.01, 1, 0.01);
    S_("gamma", L("Discount factor gamma", "Facteur d'actualisation gamma", "معامل التخفيض (Facteur d'actualisation) gamma"), 0, 0.99, 0.01);
    S_("w", L("Weight of latency w (1 - w for energy)", "Poids de la latence w (1 - w pour l'énergie)", "وزن (Poids) التأخير (latence) w (و 1 - w للطاقة (énergie))"), 0, 1, 0.05);
    S_("noise", L("Latency noise sigma (ms)", "Bruit sur la latence sigma (ms)", "ضجيج (Bruit) التأخير (latence) sigma (ms)"), 0, 60, 1);
    S_("speed", L("Steps per frame", "Pas par image", "خطوات في كل تصويرة"), 1, 100, 1);
    function setAll(o) { for (var k in o) { S[k] = o[k]; sl[k].set(o[k]); } init(); }
    var PRE = {
      normal: function () { setAll({ eps: 0.1, alpha: 0.1, gamma: 0.9, w: 0.5, noise: 5 }); },
      edge: function () { setAll({ eps: 1, alpha: 0.1, gamma: 0.9, w: 0.5, noise: 5 }); },
      fail: function () { setAll({ eps: 0.1, alpha: 0.95, gamma: 0.9, w: 0.5, noise: 60 }); }
    };
    K.button(TXT.normal, PRE.normal); K.button(TXT.edge, PRE.edge); K.button(TXT.fail, PRE.fail);
    K.button(TXT.run, function () { S.run = !S.run; }, true);
    K.button(L("One episode", "Un épisode", "حلقة (épisode) وحدة"), function () { for (var i = 0; i < EP_LEN; i++) learn(); });
    K.button(TXT.reset, init);
    var oEp = K.out(L("Episodes", "Épisodes", "الحلقات (Épisodes)"));
    var oAvg = K.out(L("Mean reward, last episode", "Récompense moyenne, dernier épisode", "متوسّط المكافأة (Récompense moyenne) في آخر حلقة (épisode)"));
    var oOpt = K.out(L("Mean reward of the optimal policy", "Récompense moyenne de la politique optimale", "متوسّط المكافأة (Récompense moyenne) للسياسة المثلى (politique optimale)"));
    var oM = K.out(L("States where the policy is optimal", "États où la politique est optimale", "الحالات (États) اللي السياسة (politique) فيها مثلى (optimale)"));
    K.mountReadout();
    K.note(L("State = (edge queue low or high, channel good or bad). Reward r = -(w x latency/100 + (1 - w) x energy). Offloading to the edge makes a long edge queue more likely, so gamma matters. Update: Q(s,a) = Q(s,a) + alpha [r + gamma max Q(s',a') - Q(s,a)], action chosen epsilon-greedy.",
      "État = (file de l'edge courte ou longue, canal bon ou mauvais). Récompense r = -(w x latence/100 + (1 - w) x énergie). Délester vers l'edge rend une file edge longue plus probable, donc gamma compte. Mise à jour : Q(s,a) = Q(s,a) + alpha [r + gamma max Q(s',a') - Q(s,a)], action choisie en epsilon-greedy.",
      "الحالة = (طابور الـ " + B("Edge") + " قصير ولا طويل، القناة باهية ولا خايبة). المكافأة " + B("r = -(w x latency/100 + (1 - w) x energy)") + ". التحديث " + B("Q(s,a) = Q(s,a) + alpha [r + gamma max Q(s',a') - Q(s,a)]") + "."));
    if (PRE[P.preset]) PRE[P.preset]();

    function sampleNext(p) { var u = st.r(), acc = 0; for (var k = 0; k < 4; k++) { acc += p[k]; if (u < acc) return k; } return 3; }
    function learn() {
      var s = st.s, Q = st.Q, a;
      if (st.r() < S.eps) a = Math.floor(st.r() * 3);
      else { a = 0; for (var k = 1; k < 3; k++) if (Q[s][k] > Q[s][a]) a = k; }
      var c = meanCost(s, a), lat = Math.max(1, c.lat + S.noise * gauss(st.r));
      var rw = -(S.w * lat / 100 + (1 - S.w) * c.en);
      var s2 = sampleNext(pNext(s, a)), mx = Math.max(Q[s2][0], Q[s2][1], Q[s2][2]);
      Q[s][a] += S.alpha * (rw + S.gamma * mx - Q[s][a]);
      st.s = s2; st.step++; st.epSum += rw;
      if (st.step % EP_LEN === 0) { st.ep++; st.curve.push(st.epSum / EP_LEN); if (st.curve.length > 300) st.curve.shift(); st.epSum = 0; }
    }
    var NAMES = [L("queue low, channel good", "file courte, bon canal", "طابور (file) قصير، قناة (canal) باهية"), L("queue low, channel bad", "file courte, mauvais canal", "طابور (file) قصير، قناة (canal) خايبة"),
      L("queue high, channel good", "file longue, bon canal", "طابور (file) طويل، قناة (canal) باهية"), L("queue high, channel bad", "file longue, mauvais canal", "طابور (file) طويل، قناة (canal) خايبة")];
    K.loop(function () {
      if (S.run) for (var i = 0; i < S.speed; i++) learn();
      var O = optimal(), g = cv.g, c = K.colors(), rtl = K.rtl(); K.clear(cv);
      var tx = rtl ? cv.w - 380 : 10, cw = 70, x0 = tx + 160, match = 0;
      K.text(g, K.tr(L("Q-table", "Table Q", "جدول Q (Q-table)")), tx + 185, 14, "center", c.ink, "bold 12px system-ui");
      ACT.forEach(function (a, j) { K.text(g, a, x0 + j * cw + cw / 2, 34, "center", c.ink2, "bold 11px system-ui"); });
      K.text(g, K.tr(L("optimal", "optimal", "الأمثل")), x0 + 3 * cw + 20, 34, "center", c.ink2, "bold 11px system-ui");
      for (var s = 0; s < 4; s++) {
        var y = 48 + s * 50, Q = st.Q[s], best = 0;
        for (var k = 1; k < 3; k++) if (Q[k] > Q[best]) best = k;
        if (best === O.pol[s] && st.step > 0) match++;
        K.text(g, K.tr(NAMES[s]), tx + 78, y + 18, "center", c.ink, "10px system-ui");
        for (var j = 0; j < 3; j++) {
          K.box(g, x0 + j * cw + 3, y, cw - 6, 36, j === best && st.step ? (best === O.pol[s] ? COL.green : COL.orange) : c.surf2, c.line);
          K.text(g, fmt(Q[j], 2), x0 + j * cw + cw / 2, y + 18, "center", j === best && st.step ? "#fff" : c.ink, "bold 11px system-ui");
        }
        K.text(g, ACT[O.pol[s]], x0 + 3 * cw + 20, y + 18, "center", COL.blue, "bold 11px system-ui");
      }
      /* learning curve */
      var gx = rtl ? 20 : 420, gw = 330, gy = 30, gh = 220, lo = -1.2, hi = 0;
      g.strokeStyle = c.line; g.strokeRect(gx, gy, gw, gh);
      K.text(g, K.tr(L("Mean reward per episode", "Récompense moyenne par épisode", "متوسّط المكافأة (Récompense moyenne) في كل حلقة (épisode)")), gx + gw / 2, 14, "center", c.ink, "bold 12px system-ui");
      function Y(v) { return gy + gh - (clamp(v, lo, hi) - lo) / (hi - lo) * gh; }
      [-1, -0.5, 0].forEach(function (v) { K.text(g, String(v), gx - 14 + (rtl ? gw + 28 : 0), Y(v), "center", c.ink2, "10px system-ui"); });
      g.save(); g.strokeStyle = COL.blue; g.setLineDash([6, 4]); g.beginPath(); g.moveTo(gx, Y(O.avg)); g.lineTo(gx + gw, Y(O.avg)); g.stroke(); g.restore();
      g.save(); g.strokeStyle = COL.orange; g.lineWidth = 2; g.beginPath();
      st.curve.forEach(function (v, i) { var x = gx + gw * i / 299; if (i === 0) g.moveTo(x, Y(v)); else g.lineTo(x, Y(v)); });
      g.stroke(); g.restore();
      K.text(g, K.tr(L("dashed: optimal policy", "pointillé : politique optimale", "المتقطّع: السياسة المثلى (politique optimale)")), gx + gw / 2, gy + gh + 16, "center", COL.blue, "11px system-ui");
      oEp(st.ep); oAvg(st.curve.length ? fmt(st.curve[st.curve.length - 1], 3) : "-"); oOpt(fmt(O.avg, 3));
      oM(match + " / 4", match === 4 ? COL.green : COL.orange);
    });
  };
})();
