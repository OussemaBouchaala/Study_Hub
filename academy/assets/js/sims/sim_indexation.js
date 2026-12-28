/* Simulators for Compression, indexation et tatouage des images (indexation) */
(function () {
  var COL = { plum: "#8E6C8A", blue: "#0072B2", orange: "#E69F00", green: "#009E73", red: "#D55E00", sky: "#56B4E9", pink: "#CC79A7", grey: "#888888" };
  function L(en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; }
  function B(t) { return '<bdi dir="ltr">(' + t + ')</bdi>'; }
  function textColor(cv) { return getComputedStyle(cv).color || "#222"; }
  function f2(x, d) { return isFinite(x) ? (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d) : "inf"; }

  function frame(host, ctx, spec) {
    var state = {}, defaults = {};
    spec.controls.forEach(function (c) { state[c.k] = c.v; defaults[c.k] = c.v; });
    var root = ctx.el("div", { "class": "sim-indexation" });
    root.style.display = "grid"; root.style.gap = "10px";
    var ctrl = ctx.el("div"); ctrl.style.display = "grid"; ctrl.style.gridTemplateColumns = "repeat(auto-fit,minmax(200px,1fr))"; ctrl.style.gap = "8px";
    var inputs = {}, labels = {}, vals = {};
    spec.controls.forEach(function (c) {
      var box = ctx.el("label"); box.style.display = "grid"; box.style.gap = "2px";
      var lab = ctx.el("span"); var val = ctx.el("b"); val.setAttribute("dir", "ltr");
      var head = ctx.el("span"); head.style.display = "flex"; head.style.justifyContent = "space-between"; head.appendChild(lab); head.appendChild(val);
      var inp = ctx.el("input", { type: "range", min: c.min, max: c.max, step: c.step || 1, value: c.v });
      inp.addEventListener("input", function () { state[c.k] = parseFloat(inp.value); draw(); });
      box.appendChild(head); box.appendChild(inp); ctrl.appendChild(box);
      inputs[c.k] = inp; labels[c.k] = lab; vals[c.k] = val;
    });
    var bar = ctx.el("div"); bar.style.display = "flex"; bar.style.flexWrap = "wrap"; bar.style.gap = "6px";
    var btns = [];
    (spec.presets || []).forEach(function (p) {
      var b = ctx.el("button", { type: "button", "class": "btn" });
      b.addEventListener("click", function () { Object.keys(p.set).forEach(function (k) { state[k] = p.set[k]; inputs[k].value = p.set[k]; }); draw(); });
      bar.appendChild(b); btns.push([b, p.label]);
    });
    var rb = ctx.el("button", { type: "button", "class": "btn" });
    rb.addEventListener("click", function () { Object.keys(defaults).forEach(function (k) { state[k] = defaults[k]; inputs[k].value = defaults[k]; }); draw(); });
    bar.appendChild(rb);
    var cv = ctx.el("canvas"); cv.style.width = "100%"; cv.style.height = (spec.h || 320) + "px"; cv.style.border = "1px solid rgba(128,128,128,.35)"; cv.style.borderRadius = "8px";
    var out = ctx.el("div"); out.style.fontVariantNumeric = "tabular-nums"; out.style.lineHeight = "1.6";
    root.appendChild(ctrl); root.appendChild(bar); root.appendChild(cv); root.appendChild(out);
    host.appendChild(root);
    function draw() {
      spec.controls.forEach(function (c) { labels[c.k].innerHTML = ctx.tr(c.label); vals[c.k].textContent = (c.fmt ? c.fmt(state[c.k]) : state[c.k]); });
      btns.forEach(function (x) { x[0].innerHTML = ctx.tr(x[1]); });
      rb.innerHTML = ctx.tr(L("Reset", "Réinitialiser", "رجّع كيف ما كان"));
      var dpr = window.devicePixelRatio || 1, w = cv.clientWidth || 640, h = spec.h || 320;
      cv.width = w * dpr; cv.height = h * dpr;
      var g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
      g.font = "12px system-ui, sans-serif"; g.fillStyle = textColor(cv); g.strokeStyle = textColor(cv);
      var rtl = document.documentElement.dir === "rtl";
      var res = spec.draw(g, w, h, state, rtl, ctx) || {};
      out.innerHTML = res.html || "";
    }
    window.addEventListener("localechange", draw);
    window.addEventListener("resize", draw);
    setTimeout(draw, 0);
    return { state: state, draw: draw };
  }

  /* ---------- 1. Entropy & Huffman Simulator ---------- */
  function buildHuffman(probs) {
    var nodes = probs.filter(function (x) { return x.p > 0; }).map(function (x) { return { sym: x.sym, p: x.p, left: null, right: null }; });
    if (nodes.length === 0) return { tree: null, codes: {} };
    if (nodes.length === 1) { var c1 = {}; c1[nodes[0].sym] = "0"; return { tree: nodes[0], codes: c1 }; }
    while (nodes.length > 1) {
      nodes.sort(function (a, b) { return a.p - b.p; });
      var a = nodes.shift(), b = nodes.shift();
      nodes.push({ sym: null, p: a.p + b.p, left: a, right: b });
    }
    var codes = {};
    (function walk(n, pref) {
      if (!n) return;
      if (n.sym !== null) { codes[n.sym] = pref || "0"; return; }
      walk(n.left, pref + "0");
      walk(n.right, pref + "1");
    })(nodes[0], "");
    return { tree: nodes[0], codes: codes };
  }

  SHSims.indexation_huffman = function (host, ctx) {
    frame(host, ctx, {
      h: 320,
      controls: [
        { k: "wa", v: 43, min: 1, max: 90, step: 1, label: L("Weight of 'a'", "Poids de 'a'", "وزن الحرف " + B("a")) },
        { k: "wb", v: 20, min: 0, max: 60, step: 1, label: L("Weight of 'b'", "Poids de 'b'", "وزن الحرف " + B("b")) },
        { k: "wr", v: 18, min: 0, max: 60, step: 1, label: L("Weight of 'r'", "Poids de 'r'", "وزن الحرف " + B("r")) },
        { k: "wc", v: 10, min: 0, max: 60, step: 1, label: L("Weight of 'c'", "Poids de 'c'", "وزن الحرف " + B("c")) },
        { k: "wd", v: 9, min: 0, max: 60, step: 1, label: L("Weight of 'd'", "Poids de 'd'", "وزن الحرف " + B("d")) }
      ],
      presets: [
        { label: L("Normal: Exam Feb 2017 (a,b,r,c,d)", "Normal : Examen fév 2017", "عادي: امتحان فيفري 2017"), set: { wa: 43, wb: 20, wr: 18, wc: 10, wd: 9 } },
        { label: L("Edge: Uniform distribution", "Limite : Distribution uniforme", "حدّ: توزيع متساوي (Distribution uniforme)"), set: { wa: 20, wb: 20, wr: 20, wc: 20, wd: 20 } },
        { label: L("Skewed: One dominant symbol", "Asymétrique : Un symbole dominant", "منحاز (Asymétrique): رمز واحد غالب (symbole dominant)"), set: { wa: 88, wb: 3, wr: 3, wc: 3, wd: 3 } }
      ],
      draw: function (g, w, h, s, rtl, c) {
        var raw = [{ sym: "a", w: s.wa }, { sym: "b", w: s.wb }, { sym: "r", w: s.wr }, { sym: "c", w: s.wc }, { sym: "d", w: s.wd }];
        var sum = raw.reduce(function (acc, x) { return acc + x.w; }, 0) || 1;
        var probs = raw.map(function (x) { return { sym: x.sym, p: x.w / sum }; }).filter(function (x) { return x.p > 0; });
        var H = probs.reduce(function (acc, x) { return acc - x.p * (Math.log(x.p) / Math.LN2); }, 0);
        var res = buildHuffman(probs);
        var Lavg = probs.reduce(function (acc, x) { return acc + x.p * (res.codes[x.sym] || "").length; }, 0);
        var fixedBits = Math.max(1, Math.ceil(Math.log(probs.length) / Math.LN2));
        var gain = (1 - Lavg / fixedBits) * 100;

        /* Draw tree on left 60%, bar chart on right 38% */
        var tw = w * 0.60;
        function drawNode(n, x, y, dx, depth) {
          if (!n) return;
          var dy = Math.min(62, (h - 60) / 4);
          if (n.left) {
            var lx = x - dx, ly = y + dy;
            g.strokeStyle = COL.blue; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y + 14); g.lineTo(lx, ly - 14); g.stroke();
            g.fillStyle = COL.blue; g.fillText("0", (x + lx) / 2 - 10, (y + ly) / 2);
            drawNode(n.left, lx, ly, dx * 0.54, depth + 1);
          }
          if (n.right) {
            var rx = x + dx, ry = y + dy;
            g.strokeStyle = COL.orange; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y + 14); g.lineTo(rx, ry - 14); g.stroke();
            g.fillStyle = COL.orange; g.fillText("1", (x + rx) / 2 + 4, (y + ry) / 2);
            drawNode(n.right, rx, ry, dx * 0.54, depth + 1);
          }
          g.beginPath(); g.arc(x, y, 16, 0, Math.PI * 2);
          g.fillStyle = n.sym ? COL.plum : "#56B4E933"; g.fill();
          g.strokeStyle = COL.plum; g.lineWidth = 1.5; g.stroke();
          g.fillStyle = n.sym ? "#fff" : textColor(g.canvas);
          var lbl = n.sym ? n.sym : f2(n.p, 2);
          g.fillText(lbl, x - lbl.length * 3.5, y + 4);
          if (n.sym) {
            g.fillStyle = textColor(g.canvas);
            g.fillText(res.codes[n.sym], x - res.codes[n.sym].length * 3.5, y + 29);
          }
        }
        drawNode(res.tree, tw * 0.5, 32, tw * 0.23, 0);

        /* Right side: probability & code length bars */
        var bx0 = tw + 18, bw = w - bx0 - 16;
        g.fillStyle = textColor(g.canvas);
        g.fillText("p(i) & Code", bx0, 22);
        probs.forEach(function (x, i) {
          var yy = 42 + i * 48;
          var barW = Math.max(4, x.p * (bw - 60));
          g.fillStyle = COL.plum; g.fillRect(bx0 + 24, yy, barW, 18);
          g.fillStyle = textColor(g.canvas);
          g.fillText(x.sym, bx0, yy + 13);
          g.fillText(f2(x.p * 100, 1) + "%  [" + res.codes[x.sym] + "]", bx0 + 28 + barW, yy + 13);
        });

        var lines = [
          [L("Shannon entropy H", "Entropie de Shannon H", "إنتروبيا شانون " + B("H")), f2(H, 3) + " bits/sym"],
          [L("Huffman average length L", "Longueur moyenne Huffman L", "متوسّط طول " + B("Huffman")), f2(Lavg, 3) + " bits/sym"],
          [L("Minimal fixed-length code", "Code fixe minimal", "كود ثابت أدنى (Code fixe minimal)"), fixedBits + " bits/sym"],
          [L("Compression gain vs fixed", "Gain par rapport au code fixe", "ربح الضغط (Gain) مقارنة بالثابت (code fixe)"), f2(gain, 1) + " %"]
        ];
        return { html: lines.map(function (r) { return c.tr(r[0]) + ': <b dir="ltr">' + r[1] + "</b>"; }).join("<br>") };
      }
    });
  };

  /* ---------- 2. JPEG 8x8 DCT, Quantization & PSNR ---------- */
  var Q50 = [
    [16, 11, 10, 16, 24, 40, 51, 61],
    [12, 12, 14, 19, 26, 58, 60, 55],
    [14, 13, 16, 24, 40, 57, 69, 56],
    [14, 17, 22, 29, 51, 87, 80, 62],
    [18, 22, 37, 56, 68, 109, 103, 77],
    [24, 35, 55, 64, 81, 104, 113, 92],
    [49, 64, 78, 87, 103, 121, 120, 101],
    [72, 92, 95, 98, 112, 100, 103, 99]
  ];
  function makeBlock(kind) {
    var b = [];
    for (var y = 0; y < 8; y++) {
      b[y] = [];
      for (var x = 0; x < 8; x++) {
        if (kind === 0) b[y][x] = Math.round(40 + x * 20 + y * 10);
        else if (kind === 1) b[y][x] = (x + y < 7) ? 220 : 40;
        else b[y][x] = ((x + y) % 2 === 0) ? 210 : 50;
      }
    }
    return b;
  }
  function dct2d(b) {
    var F = [], c = function (k) { return k === 0 ? 1 / Math.SQRT2 : 1; };
    for (var u = 0; u < 8; u++) {
      F[u] = [];
      for (var v = 0; v < 8; v++) {
        var sum = 0;
        for (var x = 0; x < 8; x++) for (var y = 0; y < 8; y++) {
          sum += (b[y][x] - 128) * Math.cos((2 * x + 1) * u * Math.PI / 16) * Math.cos((2 * y + 1) * v * Math.PI / 16);
        }
        F[u][v] = 0.25 * c(u) * c(v) * sum;
      }
    }
    return F;
  }
  function idct2d(F) {
    var b = [], c = function (k) { return k === 0 ? 1 / Math.SQRT2 : 1; };
    for (var y = 0; y < 8; y++) {
      b[y] = [];
      for (var x = 0; x < 8; x++) {
        var sum = 0;
        for (var u = 0; u < 8; u++) for (var v = 0; v < 8; v++) {
          sum += c(u) * c(v) * F[u][v] * Math.cos((2 * x + 1) * u * Math.PI / 16) * Math.cos((2 * y + 1) * v * Math.PI / 16);
        }
        b[y][x] = Math.max(0, Math.min(255, Math.round(0.25 * sum + 128)));
      }
    }
    return b;
  }

  SHSims.indexation_jpeg = function (host, ctx) {
    frame(host, ctx, {
      h: 270,
      controls: [
        { k: "q", v: 50, min: 5, max: 95, step: 5, label: L("JPEG Quality Q", "Qualité JPEG Q", "جودة " + B("JPEG")), fmt: function (v) { return v + "%"; } },
        { k: "pat", v: 1, min: 0, max: 2, step: 1, label: L("Block pattern (0 smooth, 1 edge, 2 checker)", "Motif du bloc (0 lisse, 1 bord, 2 damier)", "نمط البلوك (0 ناعم (lisse)، 1 حافّة (bord)، 2 شطرنج (damier))"), fmt: function (v) { return ["Smooth", "Edge", "Checker"][v]; } }
      ],
      presets: [
        { label: L("Normal: Edge at Q = 50%", "Normal : Bord à Q = 50%", "عادي: حافّة (Bord) بجودة 50%"), set: { q: 50, pat: 1 } },
        { label: L("High quality: Q = 90%", "Haute qualité : Q = 90%", "جودة عالية: 90%"), set: { q: 90, pat: 1 } },
        { label: L("Severe loss: Q = 5%", "Forte perte : Q = 5%", "خسارة كبيرة: 5%"), set: { q: 5, pat: 1 } }
      ],
      draw: function (g, w, h, s, rtl, c) {
        var scale = s.q < 50 ? 5000 / s.q : 200 - 2 * s.q;
        var orig = makeBlock(s.pat), F = dct2d(orig), Fq = [], Fdq = [], nz = 0;
        for (var u = 0; u < 8; u++) {
          Fq[u] = []; Fdq[u] = [];
          for (var v = 0; v < 8; v++) {
            var qv = Math.max(1, Math.floor((Q50[u][v] * scale + 50) / 100));
            var val = Math.round(F[u][v] / qv);
            Fq[u][v] = val; Fdq[u][v] = val * qv;
            if (val !== 0) nz++;
          }
        }
        var rec = idct2d(Fdq);
        var mse = 0;
        for (var y = 0; y < 8; y++) for (var x = 0; x < 8; x++) { var d = orig[y][x] - rec[y][x]; mse += d * d; }
        mse /= 64;
        var psnr = mse > 0 ? 10 * Math.log(255 * 255 / mse) / Math.LN10 : Infinity;

        var cell = Math.min(22, Math.floor((w - 60) / 34)), gap = Math.max(14, (w - 4 * 8 * cell) / 5);
        var titles = ["Original 8x8", "Quantized DCT", "Reconstructed", "|Error| x4"];
        for (var p = 0; p < 4; p++) {
          var ox = gap + p * (8 * cell + gap), oy = 38;
          g.fillStyle = textColor(g.canvas); g.fillText(titles[p], ox, 24);
          for (var r = 0; r < 8; r++) for (var k = 0; k < 8; k++) {
            var shade = 0;
            if (p === 0) { shade = orig[r][k]; g.fillStyle = "rgb(" + shade + "," + shade + "," + shade + ")"; }
            else if (p === 1) {
              var qx = Fq[r][k];
              g.fillStyle = qx === 0 ? "rgba(128,128,128,0.18)" : (r === 0 && k === 0 ? COL.red : COL.plum);
            } else if (p === 2) { shade = rec[r][k]; g.fillStyle = "rgb(" + shade + "," + shade + "," + shade + ")"; }
            else { var err = Math.min(255, Math.abs(orig[r][k] - rec[r][k]) * 4); g.fillStyle = "rgb(" + err + "," + Math.round(err * 0.35) + ",0)"; }
            g.fillRect(ox + k * cell, oy + r * cell, cell - 1, cell - 1);
          }
        }
        var lines = [
          [L("Non-zero DCT coefficients", "Coefficients DCT non nuls", "معاملات " + B("DCT") + " غير الصفرية"), nz + " / 64 (" + f2((64 - nz) / 64 * 100, 1) + "% zeros)"],
          [L("MSE", "EQM (MSE)", "متوسّط مربّع الخطأ " + B("MSE")), f2(mse, 2)],
          [L("PSNR", "PSNR", "نسبة الإشارة للضوضاء " + B("PSNR")), isFinite(psnr) ? f2(psnr, 2) + " dB" : "inf dB (lossless)"]
        ];
        return { html: lines.map(function (r) { return c.tr(r[0]) + ': <b dir="ltr">' + r[1] + "</b>"; }).join("<br>") };
      }
    });
  };

  /* ---------- 3. CBIR Histogram Distance & Precision-Recall ---------- */
  var DB = [
    { name: "Apple 1", h: [0.75, 0.15, 0.10], rel: true },
    { name: "Apple 2", h: [0.68, 0.22, 0.10], rel: true },
    { name: "Ferrari", h: [0.78, 0.12, 0.10], rel: false },
    { name: "Apple 3", h: [0.60, 0.30, 0.10], rel: true },
    { name: "Tomato", h: [0.72, 0.20, 0.08], rel: false },
    { name: "Orchard", h: [0.45, 0.45, 0.10], rel: true },
    { name: "Forest", h: [0.15, 0.70, 0.15], rel: false },
    { name: "Sea", h: [0.10, 0.25, 0.65], rel: false },
    { name: "Sky", h: [0.12, 0.20, 0.68], rel: false },
    { name: "Sunset", h: [0.55, 0.25, 0.20], rel: false }
  ];
  SHSims.indexation_cbir = function (host, ctx) {
    frame(host, ctx, {
      h: 300,
      controls: [
        { k: "qr", v: 70, min: 10, max: 90, step: 5, label: L("Query Red bin (%)", "Requête : Rouge (%)", "نسبة الأحمر في الاستعلام (Requête)") },
        { k: "qg", v: 20, min: 5, max: 80, step: 5, label: L("Query Green bin (%)", "Requête : Vert (%)", "نسبة الأخضر في الاستعلام (Requête)") },
        { k: "k", v: 5, min: 1, max: 10, step: 1, label: L("Scope k (top retrieved)", "Portée k (images retournées)", "عدد النتائج " + B("k")) },
        { k: "met", v: 0, min: 0, max: 2, step: 1, label: L("Metric (0:L1, 1:L2, 2:Inter)", "Métrique (0:L1, 1:L2, 2:Inter)", "المقياس (0:L1، 1:L2، 2:تقاطع (Inter))"), fmt: function (v) { return ["L1", "L2", "Intersection"][v]; } }
      ],
      presets: [
        { label: L("Normal: Red apple query, k = 5", "Normal : Requête pomme rouge, k = 5", "عادي: تفّاحة حمراء، " + B("k = 5")), set: { qr: 70, qg: 20, k: 5, met: 0 } },
        { label: L("Edge: High recall scope k = 10", "Limite : Grande portée k = 10", "حدّ: نطاق واسع " + B("k = 10")), set: { qr: 70, qg: 20, k: 10, met: 1 } },
        { label: L("Semantic gap: Pure red query", "Fossé sémantique : Rouge pur", "فجوة دلالية (Fossé sémantique): أحمر صافي"), set: { qr: 85, qg: 10, k: 3, met: 0 } }
      ],
      draw: function (g, w, h, s, rtl, c) {
        var qb = Math.max(5, 100 - s.qr - s.qg);
        var qsum = s.qr + s.qg + qb;
        var q = [s.qr / qsum, s.qg / qsum, qb / qsum];
        var ranked = DB.map(function (it) {
          var d = 0;
          if (s.met === 0) d = Math.abs(q[0] - it.h[0]) + Math.abs(q[1] - it.h[1]) + Math.abs(q[2] - it.h[2]);
          else if (s.met === 1) d = Math.sqrt(Math.pow(q[0] - it.h[0], 2) + Math.pow(q[1] - it.h[1], 2) + Math.pow(q[2] - it.h[2], 2));
          else d = 1 - (Math.min(q[0], it.h[0]) + Math.min(q[1], it.h[1]) + Math.min(q[2], it.h[2]));
          return { name: it.name, rel: it.rel, d: d };
        }).sort(function (a, b) { return a.d - b.d; });

        var totalRel = DB.filter(function (x) { return x.rel; }).length;
        /* Left: Ranked list up to k */
        var lw = w * 0.48;
        g.fillStyle = textColor(g.canvas); g.fillText("Top-" + s.k + " Retrieved", 12, 22);
        var tp = 0;
        for (var i = 0; i < s.k; i++) {
          var it = ranked[i]; if (it.rel) tp++;
          var yy = 34 + i * 24;
          g.fillStyle = it.rel ? "#009E7333" : "#D55E0028";
          g.fillRect(12, yy, lw - 24, 20);
          g.fillStyle = it.rel ? COL.green : COL.red;
          g.fillText((i + 1) + ". " + it.name + (it.rel ? " [OK]" : " [FP]") + "  d=" + f2(it.d, 2), 18, yy + 14);
        }

        /* Right: Precision-Recall curve */
        var px0 = lw + 40, py0 = 30, px1 = w - 20, py1 = h - 34;
        g.strokeStyle = textColor(g.canvas); g.beginPath(); g.moveTo(px0, py0); g.lineTo(px0, py1); g.lineTo(px1, py1); g.stroke();
        g.fillStyle = textColor(g.canvas);
        g.fillText("Precision-Recall Curve", px0, 18);
        g.fillText("Recall", (px0 + px1) / 2 - 16, h - 8);
        g.fillText("1.0", px0 - 26, py0 + 6); g.fillText("0.0", px0 - 26, py1);
        var pts = [], rtp = 0;
        for (var j = 0; j < ranked.length; j++) {
          if (ranked[j].rel) rtp++;
          pts.push({ r: rtp / totalRel, p: rtp / (j + 1), k: j + 1 });
        }
        g.strokeStyle = COL.plum; g.lineWidth = 2.5; g.beginPath();
        pts.forEach(function (pt, idx) {
          var X = px0 + pt.r * (px1 - px0), Y = py1 - pt.p * (py1 - py0);
          if (idx === 0) g.moveTo(X, Y); else g.lineTo(X, Y);
        });
        g.stroke(); g.lineWidth = 1;
        var cur = pts[s.k - 1];
        var cx = px0 + cur.r * (px1 - px0), cy = py1 - cur.p * (py1 - py0);
        g.fillStyle = COL.orange; g.beginPath(); g.arc(cx, cy, 6, 0, Math.PI * 2); g.fill();

        var prec = tp / s.k, rec = tp / totalRel;
        var f1 = (prec + rec) > 0 ? 2 * prec * rec / (prec + rec) : 0;
        var lines = [
          [L("Precision@k", "Précision@k", "الدقّة عند " + B("k")), tp + " / " + s.k + " = " + f2(prec * 100, 1) + " %"],
          [L("Recall@k", "Rappel@k", "الاستدعاء عند " + B("k")), tp + " / " + totalRel + " = " + f2(rec * 100, 1) + " %"],
          [L("F1-score", "Score F1", "مقياس " + B("F1")), f2(f1 * 100, 1) + " %"]
        ];
        return { html: lines.map(function (r) { return c.tr(r[0]) + ': <b dir="ltr">' + r[1] + "</b>"; }).join("<br>") };
      }
    });
  };

  /* ---------- 4. Watermarking (LSB vs Patchwork) under Attacks ---------- */
  SHSims.indexation_watermark = function (host, ctx) {
    frame(host, ctx, {
      h: 270,
      controls: [
        { k: "method", v: 0, min: 0, max: 1, step: 1, label: L("Method (0:LSB, 1:Patchwork)", "Méthode (0:LSB, 1:Patchwork)", "الطريقة (0:LSB، 1:Patchwork)"), fmt: function (v) { return v === 0 ? "LSB" : "Patchwork"; } },
        { k: "bright", v: 0, min: -20, max: 20, step: 1, label: L("Brightness attack", "Attaque luminosité", "هجوم الإضاءة (Attaque luminosité)"), fmt: function (v) { return (v >= 0 ? "+" : "") + v; } },
        { k: "quant", v: 1, min: 1, max: 8, step: 1, label: L("Quantization step (compression)", "Pas de quantification (compression)", "خطوة التكميم (ضغط (compression))") }
      ],
      presets: [
        { label: L("Normal: LSB, no attack", "Normal : LSB, sans attaque", "عادي: " + B("LSB") + " بلا هجوم"), set: { method: 0, bright: 0, quant: 1 } },
        { label: L("Failure: LSB + brightness +1", "Échec : LSB + luminosité +1", "فشل: " + B("LSB") + " مع إضاءة +1"), set: { method: 0, bright: 1, quant: 1 } },
        { label: L("Robust: Patchwork + brightness +15", "Robuste : Patchwork + luminosité +15", "صامد: " + B("Patchwork") + " مع إضاءة +15"), set: { method: 1, bright: 15, quant: 1 } }
      ],
      draw: function (g, w, h, s, rtl, c) {
        var N = 32, bits = [], orig = [], wm = [], att = [];
        for (var i = 0; i < N; i++) {
          bits.push((i * 7 + 3) % 2);
          orig.push(100 + ((i * 19) % 100));
        }
        var mse = 0;
        if (s.method === 0) {
          for (var i = 0; i < N; i++) {
            var p = (orig[i] & 254) | bits[i];
            wm.push(p);
            mse += Math.pow(orig[i] - p, 2);
            var a = Math.max(0, Math.min(255, p + s.bright));
            a = Math.round(a / s.quant) * s.quant;
            att.push(a);
          }
          mse /= N;
          var psnr = mse > 0 ? 10 * Math.log(255 * 255 / mse) / Math.LN10 : Infinity;
          var errs = 0;
          for (var i = 0; i < N; i++) if ((att[i] & 1) !== bits[i]) errs++;
          var ber = errs / N, bcr = 1 - ber;

          /* Draw 32 bit cells */
          var cw = Math.floor((w - 30) / N), oy = 50;
          g.fillStyle = textColor(g.canvas); g.fillText("Inserted vs Extracted LSB bits (32 pixels)", 14, 30);
          for (var i = 0; i < N; i++) {
            var ok = (att[i] & 1) === bits[i];
            g.fillStyle = ok ? COL.green : COL.red;
            g.fillRect(14 + i * cw, oy, cw - 2, 42);
            g.fillStyle = "#fff";
            if (cw >= 14) g.fillText(String(att[i] & 1), 14 + i * cw + 3, oy + 25);
          }
          g.fillStyle = textColor(g.canvas);
          g.fillText("Green = bit preserved, Red = bit flipped by attack", 14, oy + 66);
          /* BCR gauge */
          g.fillStyle = "rgba(128,128,128,0.2)"; g.fillRect(14, oy + 90, w - 28, 22);
          g.fillStyle = bcr > 0.85 ? COL.green : COL.red; g.fillRect(14, oy + 90, (w - 28) * bcr, 22);
          g.fillStyle = textColor(g.canvas); g.fillText("BCR = " + f2(bcr * 100, 1) + "%", 14, oy + 130);

          var lines = [
            [L("MSE / PSNR (imperceptibility)", "MSE / PSNR (imperceptibilité)", "مقياس " + B("MSE / PSNR")), f2(mse, 2) + " / " + (isFinite(psnr) ? f2(psnr, 2) + " dB" : "inf dB")],
            [L("Hamming distance", "Distance de Hamming", "مسافة هامينغ (Distance de Hamming)"), errs + " / " + N + " bits"],
            [L("BER / BCR", "BER / BCR", "نسبة الخطأ " + B("BER / BCR")), f2(ber * 100, 1) + "% / " + f2(bcr * 100, 1) + "%"]
          ];
          return { html: lines.map(function (r) { return c.tr(r[0]) + ': <b dir="ltr">' + r[1] + "</b>"; }).join("<br>") };
        } else {
          /* Patchwork: 16 pairs (A, B) with A+1, B-1 */
          var pairs = 16, sumOrig = 0, sumAtt = 0;
          for (var i = 0; i < pairs; i++) {
            var a0 = 120 + ((i * 13) % 40) - 20, b0 = 120 + ((i * 13) % 40) - 20;
            sumOrig += (a0 - b0);
            var a1 = Math.max(0, Math.min(255, Math.round((a0 + 1 + s.bright) / s.quant) * s.quant));
            var b1 = Math.max(0, Math.min(255, Math.round((b0 - 1 + s.bright) / s.quant) * s.quant));
            sumAtt += (a1 - b1);
            mse += 2;
          }
          mse /= (2 * pairs);
          var psnrP = 10 * Math.log(255 * 255 / mse) / Math.LN10;
          var target = 2 * pairs;
          var detected = sumAtt >= target * 0.5;
          g.fillStyle = textColor(g.canvas);
          g.fillText("Patchwork Detector: Sum(a_i - b_i) vs Expected 2n = " + target, 14, 34);
          var maxBar = Math.max(target * 1.3, Math.abs(sumAtt) + 4);
          var bw = (w - 80) * Math.max(0, sumAtt) / maxBar;
          var tx = 14 + (w - 80) * (target * 0.5) / maxBar;
          g.fillStyle = "rgba(128,128,128,0.2)"; g.fillRect(14, 64, w - 80, 34);
          g.fillStyle = detected ? COL.green : COL.red; g.fillRect(14, 64, bw, 34);
          g.strokeStyle = COL.orange; g.lineWidth = 2; g.beginPath(); g.moveTo(tx, 54); g.lineTo(tx, 108); g.stroke();
          g.fillStyle = textColor(g.canvas);
          g.fillText("Threshold n = " + pairs, tx - 30, 126);
          g.fillText("Measured Sum(a_i - b_i) = " + sumAtt + " -> " + (detected ? "WATERMARK DETECTED" : "LOST"), 14, 165);
          var linesP = [
            [L("Pairs n (capacity: 1 bit)", "Paires n (capacité : 1 bit)", "عدد الأزواج " + B("n")), String(pairs)],
            [L("MSE / PSNR (imperceptibility)", "MSE / PSNR (imperceptibilité)", "مقياس " + B("MSE / PSNR")), f2(mse, 2) + " / " + f2(psnrP, 2) + " dB"],
            [L("Detector statistic Sum(a_i - b_i)", "Statistique Somme(a_i - b_i)", "مجموع الفرق (Statistique Somme(a_i - b_i)"), sumAtt + " (expected 2n = " + target + ")"]
          ];
          return { html: linesP.map(function (r) { return c.tr(r[0]) + ': <b dir="ltr">' + r[1] + "</b>"; }).join("<br>") };
        }
      }
    });
  };
})();
