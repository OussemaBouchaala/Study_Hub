/* Simulators for Planification et optimisation des réseaux (planif) */
(function () {
  var COL = { blue: "#0072B2", orange: "#E69F00", green: "#009E73", red: "#D55E00", sky: "#56B4E9", pink: "#CC79A7", yellow: "#F0E442", grey: "#999999" };
  var PAL = [COL.blue, COL.orange, COL.green, COL.red, COL.sky, COL.pink, COL.yellow, "#8E6C8A", "#6A994E", "#B5651D", "#2F6690", "#E07A5F", "#81B29A", "#F2CC8F", "#3D405B", "#A8DADC", "#457B9D", "#E63946", "#2A9D8F", "#F4A261", "#264653"];
  function L(en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; }
  function B(t) { return '<bdi dir="ltr">(' + t + ')</bdi>'; }
  function fg() { return getComputedStyle(document.documentElement).getPropertyValue("--fg") || "#222"; }
  function textColor(cv) { var c = getComputedStyle(cv).color; return c || "#222"; }

  /* generic frame: sliders + presets + reset + canvas + readout */
  function frame(host, ctx, spec) {
    var state = {}, defaults = {};
    spec.controls.forEach(function (c) { state[c.k] = c.v; defaults[c.k] = c.v; });
    var root = ctx.el("div", { "class": "sim-planif" });
    root.style.display = "grid"; root.style.gap = "10px";
    var ctrl = ctx.el("div"); ctrl.style.display = "grid"; ctrl.style.gridTemplateColumns = "repeat(auto-fit,minmax(210px,1fr))"; ctrl.style.gap = "8px";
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
      rb.innerHTML = ctx.tr(L("Reset", "Réinitialiser", "رجّع كيف ما كان (Reset)"));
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
  function axes(g, x0, y0, x1, y1) { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0, y1); g.lineTo(x1, y1); g.stroke(); }
  function f2(x, d) { return (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d); }

  /* ---------- Erlang ---------- */
  function erlB(N, A) { var b = 1; for (var n = 1; n <= N; n++) b = A * b / (n + A * b); return b; }
  function erlC(c, A) { if (A >= c) return 1; var b = erlB(c, A); return c * b / (c - A * (1 - b)); }
  function erlInvB(A, pb) { var N = 0; while (erlB(N, A) > pb && N < 2000) N++; return N; }

  SHSims.planif_erlang = function (host, ctx) {
    frame(host, ctx, {
      h: 320,
      controls: [
        { k: "A", v: 8.2, min: 0.5, max: 60, step: 0.1, label: L("Offered traffic A (Erlang)", "Trafic offert A (Erlang)", "الحركة المعروضة " + B("A")) },
        { k: "N", v: 14, min: 1, max: 80, step: 1, label: L("Channels N", "Canaux N", "عدد القنوات " + B("N")) },
        { k: "pb", v: 2, min: 0.5, max: 10, step: 0.5, label: L("Target blocking (%)", "Blocage visé (%)", "الحجب المطلوب " + B("%")) },
        { k: "tau", v: 90, min: 10, max: 300, step: 5, label: L("Mean duration τ (s)", "Durée moyenne τ (s)", "معدّل المدّة " + B("τ")) }
      ],
      presets: [
        { label: L("Normal: exam 2026 Ex1 (14 ch, 2 %)", "Normal : examen 2026 Ex1 (14 canaux, 2 %)", "عادي: امتحان 2026"), set: { A: 8.2, N: 14, pb: 2 } },
        { label: L("Edge: 45 TCH at 5 %", "Limite : 45 TCH à 5 %", "حالة حدّ: 45 قناة"), set: { A: 39.55, N: 45, pb: 5 } },
        { label: L("Failure: A greater than N", "Défaillance : A supérieur à N", "انهيار: " + B("A > N")), set: { A: 20, N: 14, pb: 2 } }
      ],
      draw: function (g, w, h, s, rtl) {
        var x0 = 46, y0 = 14, x1 = w - 14, y1 = h - 30, Nmax = Math.max(20, Math.ceil(s.A * 2 + 10));
        axes(g, x0, y0, x1, y1);
        var X = function (n) { return x0 + (x1 - x0) * n / Nmax; }, Y = function (p) { var lp = Math.max(-4, Math.log10(Math.max(p, 1e-4))); return y0 + (y1 - y0) * (-lp) / 4; };
        [1, 0.1, 0.01, 0.001].forEach(function (p) { g.globalAlpha = .3; g.beginPath(); g.moveTo(x0, Y(p)); g.lineTo(x1, Y(p)); g.stroke(); g.globalAlpha = 1; g.fillText((p * 100) + " %", 4, Y(p) + 4); });
        for (var n = 0; n <= Nmax; n += Math.ceil(Nmax / 10)) g.fillText(String(n), X(n) - 4, y1 + 14);
        g.fillText("N", x1 - 10, y1 + 26);
        function curve(fn, col) { g.strokeStyle = col; g.lineWidth = 2.5; g.beginPath(); for (var n = 1; n <= Nmax; n++) { var p = fn(n); if (n === 1) g.moveTo(X(n), Y(p)); else g.lineTo(X(n), Y(p)); } g.stroke(); g.lineWidth = 1; }
        curve(function (n) { return erlB(n, s.A); }, COL.blue);
        curve(function (n) { return erlC(n, s.A); }, COL.orange);
        g.strokeStyle = COL.red; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(x0, Y(s.pb / 100)); g.lineTo(x1, Y(s.pb / 100)); g.stroke(); g.setLineDash([]);
        var pB = erlB(s.N, s.A), pC = erlC(s.N, s.A);
        g.fillStyle = COL.blue; g.beginPath(); g.arc(X(s.N), Y(pB), 6, 0, 7); g.fill();
        g.fillStyle = COL.blue; g.fillText("Erlang B", x1 - 140, y0 + 14); g.fillStyle = COL.orange; g.fillText("Erlang C", x1 - 70, y0 + 14);
        var need = erlInvB(s.A, s.pb / 100), wait = s.A < s.N ? pC * s.tau / (s.N - s.A) : Infinity;
        var occ = s.A * (1 - pB) / s.N;
        var lines = [
          [L("Blocking E_N(A)", "Blocage E_N(A)", "الحجب (Blocage)"), f2(pB * 100, 3) + " %"],
          [L("Channels needed for target", "Canaux nécessaires pour la cible", "القنوات اللازمة للهدف"), String(need)],
          [L("Carried traffic A(1 − E)", "Trafic écoulé A(1 − E)", "الحركة المسرّبة (Trafic écoulé)"), f2(s.A * (1 - pB), 2) + " E"],
          [L("Occupancy per channel", "Taux d'occupation par canal", "نسبة انشغال القناة (Taux d'occupation par canal)"), f2(occ * 100, 1) + " %"],
          [L("Erlang C: probability to wait", "Erlang C : probabilité d'attendre", "احتمال الانتظار"), s.A < s.N ? f2(pC * 100, 2) + " %" : "100 %"],
          [L("Erlang C: mean wait", "Erlang C : attente moyenne", "معدّل الانتظار (Attente moyenne)"), isFinite(wait) ? f2(wait, 2) + " s" : ctxTr(L("unstable queue (A ≥ N)", "file instable (A ≥ N)", "طابور ما يوقفش (File instable)"))]
        ];
        function ctxTr(v) { return SHSimsTr(v); }
        return { html: lines.map(function (r) { return SHSimsTr(r[0]) + ": <b dir=\"ltr\">" + r[1] + "</b>"; }).join("<br>") };
      }
    });
  };
  var trRef = null;
  function SHSimsTr(v) { return trRef ? trRef(v) : v.en; }
  var wrap = function (name) { var f = SHSims[name]; SHSims[name] = function (host, ctx) { trRef = ctx.tr; return f(host, ctx); }; };

  /* ---------- Cluster builder ---------- */
  function hexCenter(q, r, s) { return { x: s * Math.sqrt(3) * (q + r / 2), y: s * 1.5 * r }; }
  function hexPath(g, cx, cy, s) { g.beginPath(); for (var k = 0; k < 6; k++) { var a = Math.PI / 180 * (60 * k - 30); var x = cx + s * Math.cos(a), y = cy + s * Math.sin(a); if (k) g.lineTo(x, y); else g.moveTo(x, y); } g.closePath(); }
  function clusterLabel(q, r, i, j) {
    var K = i * i + i * j + j * j; if (K === 0) return 0;
    /* lattice of co-channel centres generated by (i,j) and its 60 degree rotation (-j, i+j) in axial coords */
    var a1 = [i, j], a2 = [-j, i + j];
    var det = a1[0] * a2[1] - a1[1] * a2[0];
    var u = (q * a2[1] - r * a2[0]) / det, v = (a1[0] * r - a1[1] * q) / det;
    var fu = u - Math.floor(u), fv = v - Math.floor(v);
    var rq = Math.round(fu * a1[0] + fv * a2[0]), rr = Math.round(fu * a1[1] + fv * a2[1]);
    return ((rq * 31 + rr * 17) % 997 + 997) % 997;
  }
  SHSims.planif_cluster = function (host, ctx) {
    frame(host, ctx, {
      h: 380,
      controls: [
        { k: "i", v: 2, min: 0, max: 4, label: L("Shift i", "Décalage i", "الإزاحة " + B("i")) },
        { k: "j", v: 1, min: 0, max: 4, label: L("Shift j", "Décalage j", "الإزاحة " + B("j")) },
        { k: "R", v: 500, min: 100, max: 3000, step: 50, label: L("Cell radius R (m)", "Rayon R (m)", "الشعاع " + B("R")) },
        { k: "Nc", v: 63, min: 12, max: 124, label: L("Available carriers", "Porteuses disponibles", "الحوامل المتوفّرة (Porteuses disponibles)") }
      ],
      presets: [
        { label: L("Normal: K = 7", "Normal : K = 7", "عادي: " + B("K = 7")), set: { i: 2, j: 1 } },
        { label: L("Edge: K = 3", "Limite : K = 3", "حدّ: " + B("K = 3")), set: { i: 1, j: 1 } },
        { label: L("Failure: K = 1", "Défaillance : K = 1", "انهيار: " + B("K = 1")), set: { i: 1, j: 0 } }
      ],
      draw: function (g, w, h, s) {
        var i = s.i, j = s.j, K = i * i + i * j + j * j;
        if (K === 0) { g.fillText("i = j = 0 : K = 0", 20, 30); return { html: SHSimsTr(L("Choose i or j different from zero.", "Choisis i ou j non nul.", "اختار " + B("i") + " ولا " + B("j") + " موش صفر.")) }; }
        var size = Math.min(w, h) / 16, cx = w / 2, cy = h / 2, map = {}, idx = 0;
        for (var r = -8; r <= 8; r++) for (var q = -12; q <= 12; q++) {
          var c = hexCenter(q, r, size), X = cx + c.x, Y = cy + c.y;
          if (X < -size || X > w + size || Y < -size || Y > h + size) continue;
          var lab = clusterLabel(q, r, i, j); if (!(lab in map)) map[lab] = idx++;
          var n = map[lab];
          hexPath(g, X, Y, size - 1); g.fillStyle = PAL[n % PAL.length]; g.globalAlpha = (n === map[clusterLabel(0, 0, i, j)]) ? 0.95 : 0.35; g.fill(); g.globalAlpha = 1; g.strokeStyle = "rgba(128,128,128,.6)"; g.stroke();
          g.fillStyle = "#111"; if (size > 14) g.fillText(String(n + 1), X - 4, Y + 4);
        }
        var o = hexCenter(0, 0, size), p = hexCenter(i, j, size);
        g.strokeStyle = COL.red; g.lineWidth = 3; g.beginPath(); g.moveTo(cx + o.x, cy + o.y); g.lineTo(cx + p.x, cy + p.y); g.stroke(); g.lineWidth = 1;
        var D = Math.sqrt(3 * K) * s.R, per = Math.floor(s.Nc / K);
        var q6 = Math.sqrt(3 * K), ci4 = 1 / (6 * Math.pow(q6 - 1, -4));
        return { html: [
          SHSimsTr(L("Cluster size", "Taille du motif", "حجم الموتيف (Taille du motif)")) + ": <b dir=\"ltr\">K = " + i + "² + " + i + "·" + j + " + " + j + "² = " + K + "</b>",
          SHSimsTr(L("Reuse distance", "Distance de réutilisation", "مسافة الإعادة (Distance de réutilisation)")) + ": <b dir=\"ltr\">D = √(3K)·R = " + f2(D / 1000, 3) + " km (q = D/R = " + f2(q6, 2) + ")</b>",
          SHSimsTr(L("Carriers per cell", "Porteuses par cellule", "الحوامل في الخلية (Porteuses par cellule)")) + ": <b dir=\"ltr\">" + s.Nc + " / " + K + " = " + per + "</b>",
          SHSimsTr(L("C/I, first ring, α = 4", "C/I, première couronne, α = 4", "النسبة C/I مع الحلقة الأولى (Première couronne)")) + ": <b dir=\"ltr\">" + f2(10 * Math.log10(ci4), 1) + " dB</b>",
          SHSimsTr(L("Red segment: from a cell to its co-channel cell (i steps then j steps after a 60° turn).", "Segment rouge : d'une cellule à sa co-cellule (i pas puis j pas après un virage de 60°).", "الخطّ الأحمر من خلية للخلية اللي عندها نفس التردّد."))
        ].join("<br>") };
      }
    });
  };

  /* ---------- C/I versus K ---------- */
  SHSims.planif_ci = function (host, ctx) {
    var Ks = [1, 3, 4, 7, 9, 12, 13, 16, 19, 21, 27];
    frame(host, ctx, {
      h: 320,
      controls: [
        { k: "alpha", v: 4, min: 2, max: 5, step: 0.1, label: L("Path loss exponent α", "Indice du milieu α", "معامل الوسط " + B("α")) },
        { k: "th", v: 9, min: 3, max: 20, step: 0.5, label: L("Required C/I (dB)", "C/I requis (dB)", "النسبة المطلوبة " + B("C/I")) },
        { k: "rings", v: 1, min: 1, max: 2, step: 1, label: L("Interfering rings", "Couronnes de brouilleurs", "حلقات المشوّشين (Couronnes de brouilleurs)") }
      ],
      presets: [
        { label: L("Normal: GSM 9 dB", "Normal : GSM 9 dB", "عادي: " + B("GSM 9 dB")), set: { alpha: 4, th: 9, rings: 1 } },
        { label: L("Edge: FDMA 18 dB", "Limite : FDMA 18 dB", "حدّ: " + B("FDMA 18 dB")), set: { alpha: 4, th: 18, rings: 1 } },
        { label: L("Failure: free space α = 2", "Défaillance : espace libre α = 2", "انهيار: " + B("α = 2")), set: { alpha: 2, th: 9, rings: 2 } }
      ],
      draw: function (g, w, h, s) {
        function ci(K) { var q = Math.sqrt(3 * K), I = 6 * Math.pow(q - 1, -s.alpha); if (s.rings > 1) I += 12 * Math.pow(Math.sqrt(3) * q - 1, -s.alpha); return 10 * Math.log10(1 / I); }
        var x0 = 46, y0 = 14, x1 = w - 14, y1 = h - 30, ymin = -10, ymax = 40;
        axes(g, x0, y0, x1, y1);
        var Y = function (v) { return y1 - (y1 - y0) * (v - ymin) / (ymax - ymin); }, bw = (x1 - x0) / Ks.length;
        for (var v = -10; v <= 40; v += 10) { g.fillText(v + " dB", 2, Y(v) + 4); }
        var best = null;
        Ks.forEach(function (K, n) {
          var val = ci(K), ok = val >= s.th; if (ok && best === null) best = K;
          g.fillStyle = ok ? COL.green : COL.red; var top = Y(Math.max(ymin, Math.min(ymax, val)));
          g.fillRect(x0 + n * bw + 4, Math.min(top, Y(0)), bw - 8, Math.abs(Y(0) - top));
          g.fillStyle = textColor(g.canvas); g.fillText("K=" + K, x0 + n * bw + 4, y1 + 14);
        });
        g.strokeStyle = COL.orange; g.setLineDash([6, 4]); g.beginPath(); g.moveTo(x0, Y(s.th)); g.lineTo(x1, Y(s.th)); g.stroke(); g.setLineDash([]);
        return { html: [
          SHSimsTr(L("Smallest cluster meeting the threshold", "Plus petit motif respectant le seuil", "أصغر موتيف يحقّق العتبة (Seuil)")) + ": <b dir=\"ltr\">" + (best === null ? "none" : "K = " + best) + "</b>",
          SHSimsTr(L("C/I for K = 7", "C/I pour K = 7", "النسبة C/I لـ K = 7")) + ": <b dir=\"ltr\">" + f2(ci(7), 2) + " dB</b>",
          SHSimsTr(L("Formula: C/I = 1 / [6(q − 1)^−α (+ 12(√3 q − 1)^−α)], q = √(3K).", "Formule : C/I = 1 / [6(q − 1)^−α (+ 12(√3 q − 1)^−α)], q = √(3K).", "القانون: " + B("C/I = 1 / [6(q − 1)^−α + 12(√3q − 1)^−α]")))
        ].join("<br>") };
      }
    });
  };

  /* ---------- Link budget ---------- */
  SHSims.planif_linkbudget = function (host, ctx) {
    frame(host, ctx, {
      h: 300,
      controls: [
        { k: "PeB", v: 43, min: 30, max: 48, step: 0.5, label: L("BTS power PeBTS (dBm)", "Puissance BTS PeBTS (dBm)", "قوّة المحطّة " + B("PeBTS")) },
        { k: "PeM", v: 33, min: 20, max: 39, step: 0.5, label: L("MS power PeMS (dBm)", "Puissance MS PeMS (dBm)", "قوّة التليفون " + B("PeMS")) },
        { k: "Lc", v: 4, min: 0, max: 8, step: 0.5, label: L("BTS coupling loss Lc (dB)", "Perte de couplage Lc (dB)", "خسارة الربط " + B("Lc")) },
        { k: "Lf", v: 3, min: 0, max: 6, step: 0.5, label: L("BTS feeder loss Lf (dB)", "Perte câble Lf (dB)", "خسارة الكابل " + B("Lf")) },
        { k: "Ga", v: 14, min: 0, max: 21, step: 0.5, label: L("BTS antenna gain Ga (dBi)", "Gain antenne BTS Ga (dBi)", "ربح هوائي المحطّة " + B("Ga")) },
        { k: "Gd", v: 5, min: 0, max: 6, step: 0.5, label: L("BTS diversity gain Gd (dB)", "Gain de diversité Gd (dB)", "ربح التنوّع " + B("Gd")) },
        { k: "Gm", v: 0, min: -4, max: 3, step: 0.5, label: L("MS antenna gain (dBi)", "Gain antenne MS (dBi)", "ربح هوائي التليفون (Gain antenne MS)") },
        { k: "SB", v: -104, min: -112, max: -95, step: 0.5, label: L("BTS sensitivity (dBm)", "Sensibilité BTS (dBm)", "حساسية المحطّة (Sensibilité BTS)") },
        { k: "SM", v: -102, min: -110, max: -95, step: 0.5, label: L("MS sensitivity (dBm)", "Sensibilité MS (dBm)", "حساسية التليفون (Sensibilité MS)") },
        { k: "M", v: 0, min: 0, max: 10, step: 0.5, label: L("Common margin (fading/interference, dB)", "Marge commune (fading/interférences, dB)", "الهامش المشترك (Marge commune)") }
      ],
      presets: [
        { label: L("Normal: TD2 Ex2 case PIRE 33", "Normal : TD2 Ex2 cas PIRE 33", "عادي: " + B("TD2")), set: { PeB: 39, PeM: 33, Lc: 0, Lf: 3, Ga: 14, Gd: 5, Gm: 0, SB: -104, SM: -103, M: 0 } },
        { label: L("Edge: MS PIRE 30 (3 dB gap)", "Limite : PIRE MS 30 (écart 3 dB)", "حدّ: فرق 3 " + B("dB")), set: { PeB: 39, PeM: 30, Lc: 0, Lf: 3, Ga: 14, Gd: 5, Gm: 0, SB: -104, SM: -103, M: 0 } },
        { label: L("Failure: BTS far too strong", "Défaillance : BTS bien trop forte", "انهيار (Défaillance): المحطّة قويّة برشا"), set: { PeB: 47, PeM: 30, Lc: 0, Lf: 0, Ga: 18, Gd: 0, Gm: -4, SB: -104, SM: -102, M: 0 } }
      ],
      draw: function (g, w, h, s) {
        var pireD = s.PeB - s.Lc - s.Lf + s.Ga, eM = s.SM + s.M - s.Gm, lpD = pireD - eM;
        var pireU = s.PeM + s.Gm, eB = s.SB + s.M + s.Lf - s.Ga - s.Gd, lpU = pireU - eB;
        var d = lpD - lpU, lp = Math.min(lpD, lpU), R = Math.pow(10, (lp - 137) / 35.2);
        var x0 = 70, x1 = w - 20, sc = (x1 - x0) / 80;
        function bar(y, v, col, txt) { g.fillStyle = col; g.fillRect(x0, y, (v - 100) * sc, 26); g.fillStyle = textColor(g.canvas); g.fillText(txt + "  " + f2(v, 2) + " dB", x0 + 6, y + 17); }
        g.fillText("DL", 20, 70); g.fillText("UL", 20, 130);
        bar(52, lpD, COL.blue, "Lp DL"); bar(112, lpU, COL.orange, "Lp UL");
        var ok = Math.abs(d) <= 5 ? COL.green : (Math.abs(d) < 10 ? COL.yellow : COL.red);
        g.fillStyle = ok; g.fillRect(x0, 180, Math.min(x1 - x0, Math.abs(d) * sc * 4), 22); g.fillStyle = textColor(g.canvas); g.fillText("|ΔLp| = " + f2(Math.abs(d), 2) + " dB", x0 + 6, 196);
        for (var v = 100; v <= 180; v += 10) g.fillText(String(v), x0 + (v - 100) * sc - 8, 240);
        var verdict = Math.abs(d) <= 5 ? L("balanced (gap at most 5 dB)", "équilibrée (écart au plus 5 dB)", "متوازنة") : (Math.abs(d) < 10 ? L("acceptable but should be improved (5 to 10 dB)", "acceptable mais à améliorer (5 à 10 dB)", "مقبولة أمّا لازم تتحسّن") : L("unbalanced (10 dB or more)", "déséquilibrée (10 dB ou plus)", "موش متوازنة"));
        return { html: [
          "DL: <b dir=\"ltr\">PIRE = " + f2(pireD, 2) + " dBm, E = " + f2(eM, 2) + " dBm, Lp = " + f2(lpD, 2) + " dB</b>",
          "UL: <b dir=\"ltr\">PIRE = " + f2(pireU, 2) + " dBm, E = " + f2(eB, 2) + " dBm, Lp = " + f2(lpU, 2) + " dB</b>",
          SHSimsTr(L("Verdict", "Verdict", "النتيجة")) + ": <b>" + SHSimsTr(verdict) + "</b>; " + SHSimsTr(d > 0 ? L("the uplink limits the cell", "la liaison montante limite la cellule", "الاتجاه الطالع (Liaison montante) هو اللي يحدّد") : L("the downlink limits the cell", "la liaison descendante limite la cellule", "الاتجاه النازل (Liaison descendante) هو اللي يحدّد")),
          SHSimsTr(L("Radius with L = 137 + 35.2 log10(R)", "Rayon avec L = 137 + 35,2 log10(R)", "الشعاع بالقانون " + B("L = 137 + 35.2 log10 R"))) + ": <b dir=\"ltr\">R = " + f2(R, 2) + " km</b>"
        ].join("<br>") };
      }
    });
  };

  /* ---------- Frequency hopping ---------- */
  var SEQ = [2, 1, 3, 3, 5, 9, 4, 5, 10, 2, 5, 12, 13, 15];
  SHSims.planif_hopping = function (host, ctx) {
    frame(host, ctx, {
      h: 360,
      controls: [
        { k: "N", v: 32, min: 8, max: 32, step: 1, label: L("MALIST length N", "Longueur MALIST N", "طول القائمة " + B("N")) },
        { k: "mode", v: 1, min: 0, max: 1, step: 1, label: L("HSN: 0 cyclic, 1 = exam sequence", "HSN : 0 cyclique, 1 = séquence d'examen", "الرقم " + B("HSN") + ": 0 دوري و 1 تسلسل الامتحان"), fmt: function (v) { return v ? "15" : "0"; } },
        { k: "step", v: 6, min: 1, max: 8, step: 1, label: L("MAIO step between TRX", "Pas de MAIO entre TRX", "خطوة " + B("MAIO")) },
        { k: "off", v: 2, min: 0, max: 6, step: 1, label: L("MAIO offset between sectors", "Décalage MAIO entre secteurs", "إزاحة بين القطاعات") },
        { k: "trx", v: 3, min: 1, max: 5, step: 1, label: L("Hopping TRX per sector", "TRX sautants par secteur", "عدد " + B("TRX") + " اللي يقفزو") }
      ],
      presets: [
        { label: L("Normal: 1x1, N = 32, steps 6 and 2", "Normal : 1x1, N = 32, pas 6 et 2", "عادي: " + B("1x1, N = 32")), set: { N: 32, mode: 1, step: 6, off: 2, trx: 3 } },
        { label: L("Edge: N = 16 tight", "Limite : N = 16 serré", "حدّ: " + B("N = 16")), set: { N: 16, mode: 1, step: 3, off: 1, trx: 3 } },
        { label: L("Failure: same MAIO", "Défaillance : même MAIO", "انهيار: نفس " + B("MAIO")), set: { N: 16, mode: 1, step: 1, off: 0, trx: 3 } }
      ],
      draw: function (g, w, h, s) {
        var N = s.N, T = 14, rows = [], names = [];
        for (var sec = 0; sec < 3; sec++) for (var t = 0; t < s.trx; t++) { rows.push((t * s.step + sec * s.off) % N); names.push("S" + (sec + 1) + " TRX" + (t + 2)); }
        var x0 = 90, y0 = 20, cw = (w - x0 - 10) / T, rh = Math.min(28, (h - 60) / rows.length);
        var coll = 0, adj = 0, maxMaio = 0;
        rows.forEach(function (m) { if (m > maxMaio) maxMaio = m; });
        for (var f = 0; f < T; f++) {
          var sidx = s.mode ? SEQ[f % SEQ.length] - 1 : f;
          var used = rows.map(function (m) { return (sidx + m) % N; });
          used.forEach(function (u, k) {
            var y = y0 + k * rh, dup = used.filter(function (z) { return z === u; }).length > 1;
            var nb = used.some(function (z, kk) { return kk !== k && Math.abs(z - u) === 1; });
            if (dup) coll++; if (nb) adj++;
            g.fillStyle = dup ? COL.red : (nb ? COL.yellow : PAL[u % PAL.length]); g.globalAlpha = dup || nb ? 1 : 0.55;
            g.fillRect(x0 + f * cw + 1, y + 1, cw - 2, rh - 2); g.globalAlpha = 1; g.fillStyle = "#111"; if (cw > 22) g.fillText(String(u), x0 + f * cw + 4, y + rh / 2 + 4);
          });
        }
        g.fillStyle = textColor(g.canvas);
        names.forEach(function (n, k) { g.fillText(n + " M" + rows[k], 4, y0 + k * rh + rh / 2 + 4); });
        for (var f2_ = 0; f2_ < T; f2_++) g.fillText(String(f2_ + 1), x0 + f2_ * cw + 4, y0 + rows.length * rh + 14);
        return { html: [
          SHSimsTr(L("Cells show the MALIST index used at each frame: index = (s − 1 + MAIO) mod N.", "Chaque case montre l'index MALIST utilisé à chaque trame : index = (s − 1 + MAIO) mod N.", "كل خانة فيها الرقم في القائمة: " + B("(s − 1 + MAIO) mod N"))),
          SHSimsTr(L("Co-channel collisions (red)", "Collisions co-canal (rouge)", "تصادمات نفس القناة (Collisions co-canal)")) + ": <b dir=\"ltr\">" + coll + "</b>; " + SHSimsTr(L("adjacent-channel hits (yellow)", "voisinages en canal adjacent (jaune)", "قنوات مجاورة (Canal adjacent)")) + ": <b dir=\"ltr\">" + adj + "</b>",
          SHSimsTr(L("Largest MAIO", "Plus grand MAIO", "أكبر " + B("MAIO"))) + ": <b dir=\"ltr\">" + maxMaio + "</b> (" + SHSimsTr(L("must be at most N − 1; the sim wraps it modulo N", "doit être au plus N − 1 ; le simulateur le ramène modulo N", "لازم ما يفوتش " + B("N − 1"))) + ")"
        ].join("<br>") };
      }
    });
  };

  ["planif_erlang", "planif_cluster", "planif_ci", "planif_linkbudget", "planif_hopping"].forEach(wrap);
})();
