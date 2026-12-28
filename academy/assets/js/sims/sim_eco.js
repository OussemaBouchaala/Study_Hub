/* Simulators for Environnement economique international (eco) */
(function () {
  var COL = { orange: "#D55E00", blue: "#0072B2", green: "#009E73", amber: "#E69F00", sky: "#56B4E9", pink: "#CC79A7", grey: "#888888" };
  function L(en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; }
  function B(t) { return '<bdi dir="ltr">(' + t + ')</bdi>'; }
  function textColor(cv) { return getComputedStyle(cv).color || "#222"; }
  function f2(x, d) { return (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d); }
  var trRef = null;
  function tr(v) { return trRef ? trRef(v) : v.en; }

  function frame(host, ctx, spec) {
    var state = {}, defaults = {};
    spec.controls.forEach(function (c) { state[c.k] = c.v; defaults[c.k] = c.v; });
    var root = ctx.el("div", { "class": "sim-eco" });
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
    var cv = ctx.el("canvas"); cv.style.width = "100%"; cv.style.height = (spec.h || 300) + "px"; cv.style.border = "1px solid rgba(128,128,128,.35)"; cv.style.borderRadius = "8px";
    var out = ctx.el("div"); out.style.fontVariantNumeric = "tabular-nums"; out.style.lineHeight = "1.65";
    root.appendChild(ctrl); root.appendChild(bar); root.appendChild(cv); root.appendChild(out);
    host.appendChild(root);
    function draw() {
      trRef = ctx.tr;
      spec.controls.forEach(function (c) { labels[c.k].innerHTML = ctx.tr(c.label); vals[c.k].textContent = (c.fmt ? c.fmt(state[c.k]) : state[c.k]); });
      btns.forEach(function (x) { x[0].innerHTML = ctx.tr(x[1]); });
      rb.innerHTML = ctx.tr(L("Reset", "Réinitialiser", "رجّع كيف ما كان (Réinitialiser)"));
      var dpr = window.devicePixelRatio || 1, w = cv.clientWidth || 640, h = spec.h || 300;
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

  /* ---------- 1. Ricardo Comparative Advantage Simulator ---------- */
  SHSims.eco_ricardo = function (host, ctx) {
    frame(host, ctx, {
      h: 310,
      controls: [
        { k: "a1", v: 100, min: 20, max: 200, step: 5, label: L("Country A hours per unit of Cloth", "Pays A : heures par unité de Drap", "البلاد أ: سوايع لوحدة قماش (Drap)") },
        { k: "a2", v: 120, min: 20, max: 200, step: 5, label: L("Country A hours per unit of Wine", "Pays A : heures par unité de Vin", "البلاد أ: سوايع لوحدة نبيذ (Vin)") },
        { k: "b1", v: 90, min: 20, max: 200, step: 5, label: L("Country B hours per unit of Cloth", "Pays B : heures par unité de Drap", "البلاد ب: سوايع لوحدة قماش (Drap)") },
        { k: "b2", v: 80, min: 20, max: 200, step: 5, label: L("Country B hours per unit of Wine", "Pays B : heures par unité de Vin", "البلاد ب: سوايع لوحدة نبيذ (Vin)") }
      ],
      presets: [
        { label: L("Classic Ricardo (England vs Portugal)", "Ricardo classique (Angleterre vs Portugal)", "مثال ريكاردو الكلاسيكي (Ricardo classique)"), set: { a1: 100, a2: 120, b1: 90, b2: 80 } },
        { label: L("Absolute advantage each (Smith)", "Avantage absolu chacun (Smith)", "ميزة مطلقة لكل واحد " + B("Smith")), set: { a1: 50, a2: 120, b1: 110, b2: 60 } },
        { label: L("Edge: identical ratios (no gain)", "Limite : ratios identiques (aucun gain)", "حالة حدّ (Limite): نفس النسبة (ratios) بلا ربح (gain)"), set: { a1: 100, a2: 100, b1: 50, b2: 50 } }
      ],
      draw: function (g, w, h, s) {
        var ocA_c = s.a1 / s.a2, ocB_c = s.b1 / s.b2;
        var ocA_w = s.a2 / s.a1, ocB_w = s.b2 / s.b1;
        var autTotal = s.a1 + s.a2 + s.b1 + s.b2;
        var specText, specTotal, saved;
        if (Math.abs(ocA_c - ocB_c) < 1e-6) {
          specTotal = autTotal; saved = 0;
          specText = L("Identical opportunity costs: no comparative advantage, no Ricardo gain from trade.", "Coûts d'opportunité identiques : pas d'avantage comparatif, aucun gain ricardien.", "نفس الكلفة البديلة (Coûts d'opportunité): ما فمّاش ميزة نسبية (avantage comparatif) وما فمّاش ربح (gain) من التخصّص (spécialisation).");
        } else if (ocA_c < ocB_c) {
          specTotal = 2 * s.a1 + 2 * s.b2; saved = autTotal - specTotal;
          specText = L("Country A specializes in Cloth (lower opportunity cost), Country B in Wine.", "Le Pays A se spécialise dans le Drap (coût d'opportunité plus faible), le Pays B dans le Vin.", "البلاد أ تتخصّص (se spécialise) في القماش (Drap) والبلاد ب في النبيذ (Vin).");
        } else {
          specTotal = 2 * s.a2 + 2 * s.b1; saved = autTotal - specTotal;
          specText = L("Country A specializes in Wine, Country B in Cloth.", "Le Pays A se spécialise dans le Vin, le Pays B dans le Drap.", "البلاد أ تتخصّص (se spécialise) في النبيذ (Vin) والبلاد ب في القماش (Drap).");
        }
        var maxH = Math.max(autTotal, specTotal, 450);
        var x0 = 55, y0 = 26, x1 = w - 24, y1 = h - 42, bw = Math.min(90, (x1 - x0) / 5);
        g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0, y1); g.lineTo(x1, y1); g.stroke();
        function Y(v) { return y1 - (y1 - y0) * v / maxH; }
        [0, 100, 200, 300, 400, 500].forEach(function (v) { if (v <= maxH) { g.globalAlpha = 0.25; g.beginPath(); g.moveTo(x0, Y(v)); g.lineTo(x1, Y(v)); g.stroke(); g.globalAlpha = 1; g.fillText(v + "h", 8, Y(v) + 4); } });
        var bars = [
          { x: x0 + 30, v: s.a1 + s.a2, col: COL.sky, lab: "A autarky" },
          { x: x0 + 30 + bw + 18, v: s.b1 + s.b2, col: COL.amber, lab: "B autarky" },
          { x: x0 + 30 + 2 * (bw + 18) + 20, v: autTotal, col: COL.orange, lab: "World autarky" },
          { x: x0 + 30 + 3 * (bw + 18) + 20, v: specTotal, col: COL.green, lab: "World specialized" }
        ];
        bars.forEach(function (b) {
          var top = Y(b.v);
          g.fillStyle = b.col; g.fillRect(b.x, top, bw, y1 - top);
          g.fillStyle = textColor(g.canvas);
          g.fillText(Math.round(b.v) + " h", b.x + 8, top - 6);
          g.fillText(b.lab, b.x, y1 + 16);
        });
        var absA = (s.a1 < s.b1 ? 1 : 0) + (s.a2 < s.b2 ? 1 : 0);
        var absNote = absA === 0 ? L("Country B has absolute advantage in BOTH goods, yet both still gain!", "Le Pays B a un avantage absolu dans les DEUX biens, pourtant les deux gagnent !", "البلاد ب عندها ميزة مطلقة (avantage absolu) في المنتوجين الزوز، ومع هذا الزوز يربحو بالتخصّص (spécialisation)!") : (absA === 2 ? L("Country A has absolute advantage in BOTH goods, yet both still gain!", "Le Pays A a un avantage absolu dans les DEUX biens, pourtant les deux gagnent !", "البلاد أ عندها ميزة مطلقة (avantage absolu) في المنتوجين الزوز، ومع هذا الزوز يربحو!") : L("Each country has one absolute advantage (Adam Smith case).", "Chaque pays a un avantage absolu (cas d'Adam Smith).", "كل بلاد عندها ميزة مطلقة (avantage absolu) في منتوج (حالة آدم سميث)."));
        return { html: [
          tr(L("Opportunity cost of 1 Cloth (in Wine)", "Coût d'opportunité de 1 Drap (en Vin)", "الكلفة البديلة (Coût d'opportunité) للقماش (Drap)")) + ": <b dir=\"ltr\">A = " + f2(ocA_c, 2) + " | B = " + f2(ocB_c, 2) + "</b>",
          tr(L("Opportunity cost of 1 Wine (in Cloth)", "Coût d'opportunité de 1 Vin (en Drap)", "الكلفة البديلة (Coût d'opportunité) للنبيذ (Vin)")) + ": <b dir=\"ltr\">A = " + f2(ocA_w, 2) + " | B = " + f2(ocB_w, 2) + "</b>",
          tr(L("Specialization", "Spécialisation", "التخصّص (Spécialisation)")) + ": <b>" + tr(specText) + "</b>",
          tr(L("World hours for 2 Cloth + 2 Wine", "Heures mondiales pour 2 Drap + 2 Vin", "السوايع العالمية لـ 2 قماش (Drap) و 2 نبيذ (Vin)")) + ": <b dir=\"ltr\">" + autTotal + " h -> " + specTotal + " h (" + (saved > 0 ? "-" + saved + " h saved" : "0 h saved") + ")</b>",
          tr(absNote)
        ].join("<br>") };
      }
    });
  };

  /* ---------- 2. Foreign Trade Indicators & Dinar Depreciation Simulator ---------- */
  SHSims.eco_trade = function (host, ctx) {
    frame(host, ctx, {
      h: 300,
      controls: [
        { k: "X", v: 63.7, min: 5, max: 4000, step: 0.5, label: L("Exports X (billion)", "Exportations X (milliards)", "الصادرات " + B("X")) },
        { k: "M", v: 85.5, min: 5, max: 4000, step: 0.5, label: L("Imports M (billion)", "Importations M (milliards)", "الواردات " + B("M")) },
        { k: "PIB", v: 180, min: 20, max: 26000, step: 5, label: L("GDP (PIB, billion)", "PIB (milliards)", "الناتج الداخلي " + B("PIB")) },
        { k: "dep", v: 0, min: -20, max: 30, step: 1, label: L("Currency depreciation (%)", "Dépréciation monétaire (%)", "تراجع قيمة العملة " + B("%")) },
        { k: "impShare", v: 55, min: 0, max: 90, step: 5, label: L("Imported input content in exports (%)", "Part d'intrants importés dans X (%)", "نسبة المدخلات المورّدة في الصادرات " + B("%")) }
      ],
      presets: [
        { label: L("Tunisia 2025 (INS, Md TND)", "Tunisie 2025 (INS, Md TND)", "تونس 2025 (مليار دينار)"), set: { X: 63.7, M: 85.5, PIB: 180, dep: 0, impShare: 55 } },
        { label: L("Exam 2026 (62 / 85 / 180)", "Examen 2026 (62 / 85 / 180)", "امتحان 2026 (62 / 85 / 180)"), set: { X: 62, M: 85, PIB: 180, dep: 0, impShare: 55 } },
        { label: L("Dinar -15 % shock (high import content)", "Choc dinar -15 % (fort contenu importé)", "صدمة (Choc) تراجع (dépréciation) الدينار 15 %"), set: { X: 62, M: 85, PIB: 180, dep: 15, impShare: 65 } },
        { label: L("China 2022 (Md USD)", "Chine 2022 (Md USD)", "الصين 2022 (مليار دولار)"), set: { X: 3714, M: 3138, PIB: 17963, dep: 0, impShare: 20 } }
      ],
      draw: function (g, w, h, s) {
        var netPriceDrop = s.dep * (1 - s.impShare / 100);
        var Xeff = s.X * (1 + 0.008 * netPriceDrop);
        var Meff = s.M * (1 + 0.003 * s.dep);
        var SC = Xeff - Meff;
        var TC = (Xeff / Meff) * 100;
        var TO = ((Xeff + Meff) / s.PIB) * 100;
        var TOhalf = (((Xeff + Meff) / 2) / s.PIB) * 100;
        var TD = (Meff / s.PIB) * 100;
        var TE = (Xeff / s.PIB) * 100;
        var MI = s.PIB + Meff - Xeff;
        var TP = MI > 0 ? (Meff / MI) * 100 : 0;
        var x0 = 130, x1 = w - 30, scMax = 150;
        function bar(y, val, col, lab) {
          var len = Math.max(2, Math.min(x1 - x0, (val / scMax) * (x1 - x0)));
          g.fillStyle = col; g.fillRect(x0, y, len, 24);
          g.fillStyle = textColor(g.canvas);
          g.fillText(lab, 10, y + 16);
          g.fillText(f2(val, 1) + " %", x0 + len + 6, y + 16);
        }
        bar(24, TC, TC >= 100 ? COL.green : COL.orange, "TC (X/M)");
        bar(66, TO, COL.blue, "TO (X+M)/PIB");
        bar(108, TD, COL.pink, "TD (M/PIB)");
        bar(150, TE, COL.sky, "TE (X/PIB)");
        bar(192, TP, COL.amber, "TP (M/MI)");
        g.strokeStyle = COL.grey; g.setLineDash([5, 4]);
        var x100 = x0 + (100 / scMax) * (x1 - x0);
        g.beginPath(); g.moveTo(x100, 16); g.lineTo(x100, 232); g.stroke(); g.setLineDash([]);
        g.fillStyle = textColor(g.canvas); g.fillText("100 %", x100 - 14, 248);
        return { html: [
          tr(L("Trade balance SC = X - M", "Solde commercial SC = X - M", "الميزان التجاري (Solde commercial)")) + ": <b dir=\"ltr\">" + (SC >= 0 ? "+" : "") + f2(SC, 2) + "</b> (" + tr(SC >= 0 ? L("surplus", "excédent", "فائض (excédent)") : L("deficit", "déficit", "عجز (déficit)")) + ")",
          tr(L("Coverage rate TC = X/M x 100", "Taux de couverture TC = X/M x 100", "نسبة التغطية (Taux de couverture)")) + ": <b dir=\"ltr\">" + f2(TC, 2) + " %</b>",
          tr(L("Openness rate TO", "Taux d'ouverture TO", "نسبة الانفتاح (Taux d'ouverture)")) + ": <b dir=\"ltr\">(X+M)/PIB = " + f2(TO, 2) + " % | ((X+M)/2)/PIB = " + f2(TOhalf, 2) + " %</b>",
          tr(L("Dependence TD / Export effort TE / Penetration TP", "Dépendance TD / Effort TE / Pénétration TP", "التبعية (Dépendance) والجهد (Effort) والاختراق (Pénétration)")) + ": <b dir=\"ltr\">TD = " + f2(TD, 2) + " % | TE = " + f2(TE, 2) + " % | TP = " + f2(TP, 2) + " %</b>",
          tr(L("Net export price advantage after depreciation", "Gain net de prix export après dépréciation", "الربح الصافي (Gain net) في سوم الصادرات (prix export) بعد التراجع (dépréciation)")) + ": <b dir=\"ltr\">" + f2(netPriceDrop, 1) + " %</b> (" + tr(L("imported inputs erode competitiveness!", "les intrants importés érodent le gain de change !", "المدخلات المورّدة (intrants importés) تاكل جزء كبير من ميزة (gain) تراجع (dépréciation) الدينار!")) + ")"
        ].join("<br>") };
      }
    });
  };

  /* ---------- 3. TNI Index & Dunning OLI Mode-of-Entry Explorer ---------- */
  SHSims.eco_tni_oli = function (host, ctx) {
    frame(host, ctx, {
      h: 290,
      controls: [
        { k: "fa", v: 75, min: 0, max: 100, step: 1, label: L("Foreign assets / Total assets (%)", "Actifs étrangers / Actifs totaux (%)", "الأصول الأجنبية / الكلّية " + B("%")) },
        { k: "fs", v: 85, min: 0, max: 100, step: 1, label: L("Foreign sales / Total sales (%)", "Ventes étrangères / Ventes totales (%)", "المبيعات الأجنبية / الكلّية " + B("%")) },
        { k: "fe", v: 80, min: 0, max: 100, step: 1, label: L("Foreign jobs / Total jobs (%)", "Emploi étranger / Emploi total (%)", "الشغل بالخارج / الكلّي " + B("%")) },
        { k: "O", v: 1, min: 0, max: 1, step: 1, label: L("O: Ownership advantage (0=No, 1=Yes)", "O : Avantage de propriété (0=Non, 1=Oui)", "ميزة الملكية " + B("O")), fmt: function (v) { return v ? "YES" : "NO"; } },
        { k: "L", v: 1, min: 0, max: 1, step: 1, label: L("L: Location advantage (0=No, 1=Yes)", "L : Avantage de localisation (0=Non, 1=Oui)", "ميزة الموقع " + B("L")), fmt: function (v) { return v ? "YES" : "NO"; } },
        { k: "I", v: 1, min: 0, max: 1, step: 1, label: L("I: Internalization advantage (0=No, 1=Yes)", "I : Avantage d'internalisation (0=Non, 1=Oui)", "ميزة الاستيعاب " + B("I")), fmt: function (v) { return v ? "YES" : "NO"; } }
      ],
      presets: [
        { label: L("LEONI in Tunisia (FDI: O+L+I)", "LEONI en Tunisie (IDE : O+L+I)", "شركة LEONI في تونس (IDE)"), set: { fa: 75, fs: 85, fe: 80, O: 1, L: 1, I: 1 } },
        { label: L("Apple / Foxconn (Outsourcing: O+L)", "Apple / Foxconn (Sous-traitance : O+L)", "شركة Apple (مناولة (Sous-traitance): O+L)"), set: { fa: 22, fs: 60, fe: 15, O: 1, L: 1, I: 0 } },
        { label: L("Ferrari (Export: O+I)", "Ferrari (Exportation : O+I)", "شركة Ferrari (تصدير (Exportation): O+I)"), set: { fa: 15, fs: 85, fe: 10, O: 1, L: 0, I: 1 } },
        { label: L("McDonald's / ARM (Franchise/Licence: O)", "McDonald's / ARM (Franchise/Licence : O)", "امتياز تجاري (O فقط)"), set: { fa: 50, fs: 62, fe: 40, O: 1, L: 0, I: 0 } }
      ],
      draw: function (g, w, h, s) {
        var tni = (s.fa + s.fs + s.fe) / 3;
        var mode, colMode;
        if (!s.O) {
          mode = L("Stay domestic (no firm-specific Ownership advantage)", "Rester domestique (aucun avantage de propriété O)", "تبقى محلّية خاطر ما فمّاش ميزة ملكية " + B("O"));
          colMode = COL.grey;
        } else if (s.L && s.I) {
          mode = L("FDI (Foreign subsidiary: O + L + I)", "IDE (Filiale à l'étranger : O + L + I)", "استثمار أجنبي مباشر " + B("IDE") + " (فرع بالخارج)");
          colMode = COL.green;
        } else if (s.L && !s.I) {
          mode = L("International Outsourcing (O + L, no I)", "Sous-traitance internationale (O + L, sans I)", "مناولة دولية " + B("Sous-traitance"));
          colMode = COL.blue;
        } else if (!s.L && s.I) {
          mode = L("Direct Export (O + I, produce at home)", "Exportation directe (O + I, produire au pays)", "تصدير مباشر (Exportation directe) من البلاد الأم");
          colMode = COL.amber;
        } else {
          mode = L("Licensing or Franchising (O only)", "Licence ou Franchise (O uniquement)", "ترخيص ولا امتياز تجاري " + B("Licence / Franchise"));
          colMode = COL.pink;
        }
        var x0 = 115, x1 = w - 45;
        function bar(y, val, col, lab) {
          var len = (val / 100) * (x1 - x0);
          g.fillStyle = col; g.fillRect(x0, y, len, 22);
          g.fillStyle = textColor(g.canvas);
          g.fillText(lab, 10, y + 15);
          g.fillText(f2(val, 1) + " %", x0 + len + 6, y + 15);
        }
        bar(20, s.fa, COL.sky, "Assets %");
        bar(54, s.fs, COL.amber, "Sales %");
        bar(88, s.fe, COL.pink, "Jobs %");
        bar(128, tni, COL.orange, "TNI Avg");
        g.fillStyle = colMode; g.globalAlpha = 0.2; g.fillRect(10, 175, w - 20, 72); g.globalAlpha = 1;
        g.strokeStyle = colMode; g.lineWidth = 2; g.strokeRect(10, 175, w - 20, 72); g.lineWidth = 1;
        g.fillStyle = textColor(g.canvas);
        g.font = "bold 13px system-ui, sans-serif";
        g.fillText("OLI = (" + (s.O ? "O" : "-") + ", " + (s.L ? "L" : "-") + ", " + (s.I ? "I" : "-") + ")", 24, 202);
        g.font = "12px system-ui, sans-serif";
        g.fillText((document.documentElement.dir === "rtl" ? "\u202B" : "") + tr(mode).replace(/<[^>]+>/g, ""), 24, 228);
        var unGlobal = (s.fa > 50 ? 1 : 0) + (s.fs > 50 ? 1 : 0) + (s.fe > 50 ? 1 : 0) >= 2;
        return { html: [
          tr(L("Transnationality Index TNI", "Indice de transnationalité TNI", "مؤشّر التدويل " + B("TNI"))) + ": <b dir=\"ltr\">(" + s.fa + " + " + s.fs + " + " + s.fe + ") / 3 = " + f2(tni, 1) + " %</b>",
          tr(L("UN global firm criterion (>= 2 ratios > 50 %)", "Critère ONU de firme globale (>= 2 ratios > 50 %)", "معيار (Critère) الأمم المتحدة للشركة العالمية (firme globale)")) + ": <b>" + tr(unGlobal ? L("Yes (Global MNE)", "Oui (Firme globale)", "نعم (شركة عالمية (Firme globale))") : L("No (Regional or asset-light bias)", "Non (Régionale ou biais numérique)", "لا (إقليمية (Régionale) ولا رقمية (biais numérique))")) + "</b>",
          tr(L("Dunning OLI predicted entry mode", "Mode d'entrée prédit par Dunning OLI", "طريقة الدخول حسب نموذج " + B("OLI"))) + ": <b>" + tr(mode) + "</b>"
        ].join("<br>") };
      }
    });
  };
})();
