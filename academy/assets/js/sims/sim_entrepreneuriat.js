/* Simulators for Creation d'entreprise : Design Thinking & Innovation (entrepreneuriat) */
(function () {
  var COL = { blue: "#0072B2", orange: "#E69F00", green: "#009E73", red: "#D55E00", sky: "#56B4E9", pink: "#CC79A7", grey: "#888888" };
  function L(en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; }
  function B(t) { return '<bdi dir="ltr">(' + t + ')</bdi>'; }
  function textColor(cv) { return getComputedStyle(cv).color || "#222"; }
  function f1(x) { return (Math.round(x * 10) / 10).toFixed(1); }
  function f0(x) { return String(Math.round(x)); }

  var trRef = null;
  function tr(v) { return trRef ? trRef(v) : v.en; }

  function frame(host, ctx, spec) {
    var state = {}, defaults = {};
    spec.controls.forEach(function (c) { state[c.k] = c.v; defaults[c.k] = c.v; });
    var root = ctx.el("div", { "class": "sim-entrepreneuriat" });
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
      trRef = ctx.tr;
      spec.controls.forEach(function (c) { labels[c.k].innerHTML = ctx.tr(c.label); vals[c.k].textContent = c.fmt ? c.fmt(state[c.k]) : String(state[c.k]); });
      btns.forEach(function (x) { x[0].innerHTML = ctx.tr(x[1]); });
      rb.innerHTML = ctx.tr(L("Reset", "Réinitialiser", "رجّع كيف ما كان"));
      var dpr = window.devicePixelRatio || 1, w = cv.clientWidth || 640, h = spec.h || 320;
      cv.width = w * dpr; cv.height = h * dpr;
      var g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
      g.font = "12px system-ui, sans-serif"; g.fillStyle = textColor(cv); g.strokeStyle = textColor(cv);
      var rtl = document.documentElement.dir === "rtl";
      var res = spec.draw(g, w, h, state, rtl) || {};
      out.innerHTML = res.html || "";
    }
    window.addEventListener("localechange", draw);
    window.addEventListener("resize", draw);
    setTimeout(draw, 0);
  }

  /* ---------- Simulator 1: Feasibility Wheel + ICE Prioritisation ---------- */
  window.SHSims = window.SHSims || {};
  SHSims.entrepreneuriat_feasibility = function (host, ctx) {
    frame(host, ctx, {
      h: 320,
      controls: [
        { k: "des", v: 9, min: 1, max: 10, step: 0.5, label: L("Desirability (People, 1-10)", "Désirabilité (Humain, 1-10)", "الرغبة عند الناس " + B("Desirability")) },
        { k: "fea", v: 8, min: 1, max: 10, step: 0.5, label: L("Feasibility (Technology, 1-10)", "Faisabilité (Technologie, 1-10)", "الإمكانية التقنية " + B("Feasibility")) },
        { k: "via", v: 7.5, min: 1, max: 10, step: 0.5, label: L("Viability (Business, 1-10)", "Viabilité (Business, 1-10)", "الجدوى الاقتصادية " + B("Viability")) },
        { k: "imp", v: 9, min: 1, max: 10, step: 0.5, label: L("ICE Impact (1-10)", "Impact ICE (1-10)", "الأثر " + B("Impact")) },
        { k: "con", v: 8, min: 1, max: 10, step: 0.5, label: L("ICE Confidence (1-10)", "Confiance ICE (1-10)", "الثقة " + B("Confidence")) },
        { k: "eas", v: 8.5, min: 1, max: 10, step: 0.5, label: L("ICE Ease (1-10)", "Facilité ICE (1-10)", "السهولة " + B("Ease")) }
      ],
      presets: [
        { label: L("Normal: Wasla solar LoRa relays", "Normal : Relais solaires LoRa Wasla", "عادي: مشروع وصلة"), set: { des: 9, fea: 8, via: 7.5, imp: 9, con: 8, eas: 8.5 } },
        { label: L("Edge: Brilliant tech, weak demand", "Limite : Techno brillante, faible besoin", "حدّ: تكنولوجيا قويّة وبلا طلب"), set: { des: 3, fea: 9.5, via: 6, imp: 5, con: 4, eas: 7 } },
        { label: L("Failure: High need, no payer", "Défaillance : Fort besoin, aucun payeur", "انهيار: حاجة كبيرة وبلا مموّل"), set: { des: 9.5, fea: 8, via: 2, imp: 8, con: 4, eas: 3 } }
      ],
      draw: function (g, w, h, s) {
        var cx = Math.min(w * 0.30, 195), cy = h * 0.54;
        var rD = 32 + s.des * 6.2, rF = 32 + s.fea * 6.2, rV = 32 + s.via * 6.2;
        var pts = [
          { x: cx, y: cy - 34, r: rD, col: COL.orange, lab: "Desirability", v: s.des },
          { x: cx - 34, y: cy + 24, r: rF, col: COL.blue, lab: "Feasibility", v: s.fea },
          { x: cx + 34, y: cy + 24, r: rV, col: COL.green, lab: "Viability", v: s.via }
        ];
        pts.forEach(function (c) {
          g.beginPath(); g.arc(c.x, c.y, c.r, 0, Math.PI * 2);
          g.fillStyle = c.col + "33"; g.fill();
          g.strokeStyle = c.col; g.lineWidth = 2; g.stroke();
        });
        var minPillar = Math.min(s.des, s.fea, s.via);
        g.beginPath(); g.arc(cx, cy + 4, 10 + minPillar * 1.4, 0, Math.PI * 2);
        g.fillStyle = minPillar >= 6 ? COL.green : (minPillar >= 4 ? COL.orange : COL.red);
        g.fill();
        g.fillStyle = textColor(g.canvas); g.font = "bold 12px system-ui, sans-serif";
        g.fillText("People " + f1(s.des), cx - 32, cy - 34 - rD + 16);
        g.fillText("Tech " + f1(s.fea), Math.max(8, cx - 34 - rF + 6), cy + 24 + rF - 6);
        g.fillText("Biz " + f1(s.via), cx + 34 + rV - 52, cy + 24 + rF - 6);

        var bx0 = Math.max(w * 0.55, cx + 115), bw = Math.max(120, w - bx0 - 24);
        var ice = (s.imp + s.con + s.eas) / 3;
        var bars = [
          { lab: "Desirability", v: s.des, col: COL.orange },
          { lab: "Feasibility", v: s.fea, col: COL.blue },
          { lab: "Viability", v: s.via, col: COL.green },
          { lab: "ICE Score", v: ice, col: COL.pink }
        ];
        g.font = "12px system-ui, sans-serif";
        bars.forEach(function (b, idx) {
          var y = 36 + idx * 62;
          g.fillStyle = textColor(g.canvas);
          g.fillText(b.lab + ": " + f1(b.v) + " / 10", bx0, y);
          g.fillStyle = "rgba(128,128,128,.2)";
          g.fillRect(bx0, y + 8, bw, 22);
          g.fillStyle = b.col;
          g.fillRect(bx0, y + 8, bw * (b.v / 10), 22);
        });
        g.strokeStyle = COL.red; g.setLineDash([4, 4]);
        var thrX = bx0 + bw * 0.6;
        g.beginPath(); g.moveTo(thrX, 24); g.lineTo(thrX, 272); g.stroke();
        g.setLineDash([]);
        g.fillStyle = COL.red; g.fillText("6.0", thrX - 8, 286);

        var verdict;
        if (minPillar >= 6 && ice >= 7) {
          verdict = L("Balanced Experience Innovation: strong candidate for MVP", "Innovation d'expérience équilibrée : bon candidat pour un MVP", "ابتكار متوازن: فكرة قويّة وجاهزة لـ " + B("MVP"));
        } else if (s.des < 6) {
          verdict = L("Desirability risk: technology looking for a problem (go back to Empathy)", "Risque de désirabilité : technologie sans vrai besoin (retour à l'Empathie)", "خطر غياب الرغبة (Risque de désirabilité): تكنولوجيا بلا حاجة حقيقية، ارجع لمرحلة التعاطف (Empathie)");
        } else if (s.via < 6) {
          verdict = L("Viability risk: users love it, but nobody pays (rework the BMC)", "Risque de viabilité : besoin réel mais aucun modèle de revenus (revoir le BMC)", "خطر الجدوى الاقتصادية: الناس يحبّوه أمّا حتّى حد ما يخلّص، عاود اخدم " + B("BMC"));
        } else {
          verdict = L("Feasibility bottleneck: simplify the v0 scope (MoSCoW) or build a PoC first", "Goulot technique : simplifier la v0 (MoSCoW) ou faire un PoC d'abord", "عائق تقني: بسّط النسخة الأولى بـ " + B("MoSCoW") + " ولا اعمل " + B("PoC") + " قبل");
        }
        return {
          html: [
            tr(L("Weakest pillar (bottleneck)", "Pilier le plus faible (goulot)", "أضعف ركن في العجلة")) + ": <b dir=\"ltr\">" + f1(minPillar) + " / 10</b>",
            tr(L("ICE Prioritisation Score (I + C + E) / 3", "Score ICE (I + C + E) / 3", "مقياس الأولوية " + B("ICE"))) + ": <b dir=\"ltr\">" + f1(ice) + " / 10</b>",
            tr(L("Diagnosis", "Diagnostic", "التشخيص")) + ": <b>" + tr(verdict) + "</b>"
          ].join("<br>")
        };
      }
    });
  };

  /* ---------- Simulator 2: Break-Even & 12-Month Cash-Flow ---------- */
  SHSims.entrepreneuriat_breakeven = function (host, ctx) {
    frame(host, ctx, {
      h: 320,
      controls: [
        { k: "F", v: 12000, min: 1000, max: 50000, step: 500, label: L("Fixed costs F (DT/year)", "Coûts fixes F (DT/an)", "التكاليف القارّة " + B("F (DT)")) },
        { k: "v", v: 300, min: 20, max: 1200, step: 10, label: L("Variable cost per unit v (DT)", "Coût variable unitaire v (DT)", "الكلفة المتغيّرة للوحدة " + B("v (DT)")) },
        { k: "P", v: 600, min: 50, max: 1500, step: 10, label: L("Selling price P (DT/unit)", "Prix de vente P (DT/unité)", "سوم البيع " + B("P (DT)")) },
        { k: "Q", v: 60, min: 5, max: 200, step: 5, label: L("Target annual units Q", "Volume annuel visé Q", "عدد الوحدات السنوي " + B("Q")) }
      ],
      presets: [
        { label: L("Normal: healthy 50 % margin", "Normal : marge saine de 50 %", "عادي: هامش ربح (marge) سليم"), set: { F: 12000, v: 300, P: 600, Q: 60 } },
        { label: L("Edge: thin margin (high Q*)", "Limite : marge faible (Q* élevé)", "حدّ: هامش صغير (marge faible) وعتبة عالية (Q* élevé)"), set: { F: 15000, v: 450, P: 520, Q: 120 } },
        { label: L("Failure: price below variable cost", "Défaillance : prix sous le coût variable", "انهيار: السوم أقل من الكلفة (coût variable)"), set: { F: 10000, v: 420, P: 350, Q: 80 } }
      ],
      draw: function (g, w, h, s) {
        var x0 = 58, y0 = 18, x1 = w - 20, y1 = h - 34;
        var cm = s.P - s.v;
        var qStar = cm > 0 ? s.F / cm : Infinity;
        var qMax = Math.max(s.Q * 1.4, isFinite(qStar) ? Math.min(qStar * 1.5, 400) : 150, 50);
        var yMax = Math.max(s.P * qMax, s.F + s.v * qMax, 1000);

        g.strokeStyle = textColor(g.canvas); g.lineWidth = 1;
        g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0, y1); g.lineTo(x1, y1); g.stroke();
        var X = function (q) { return x0 + (x1 - x0) * (q / qMax); };
        var Y = function (val) { return y1 - (y1 - y0) * (val / yMax); };

        for (var i = 0; i <= 4; i++) {
          var yv = (yMax * i) / 4;
          g.globalAlpha = 0.2; g.beginPath(); g.moveTo(x0, Y(yv)); g.lineTo(x1, Y(yv)); g.stroke(); g.globalAlpha = 1;
          g.fillStyle = textColor(g.canvas); g.fillText(f0(yv / 1000) + "k", 6, Y(yv) + 4);
        }
        for (var j = 0; j <= 5; j++) {
          var qv = (qMax * j) / 5;
          g.fillText(f0(qv), X(qv) - 8, y1 + 15);
        }
        g.fillText("Q", x1 - 8, y1 + 28);

        /* Total cost line: F + v*Q */
        g.strokeStyle = COL.red; g.lineWidth = 2.5;
        g.beginPath(); g.moveTo(X(0), Y(s.F)); g.lineTo(X(qMax), Y(s.F + s.v * qMax)); g.stroke();
        /* Revenue line: P*Q */
        g.strokeStyle = COL.blue; g.lineWidth = 2.5;
        g.beginPath(); g.moveTo(X(0), Y(0)); g.lineTo(X(qMax), Y(s.P * qMax)); g.stroke();
        g.lineWidth = 1;

        /* Target Q vertical marker */
        g.strokeStyle = COL.orange; g.setLineDash([5, 4]);
        g.beginPath(); g.moveTo(X(s.Q), y0); g.lineTo(X(s.Q), y1); g.stroke();
        g.setLineDash([]);

        if (isFinite(qStar) && qStar <= qMax) {
          var revStar = s.P * qStar;
          g.fillStyle = COL.green;
          g.beginPath(); g.arc(X(qStar), Y(revStar), 6, 0, Math.PI * 2); g.fill();
          g.fillText("Q* = " + f1(qStar), Math.min(X(qStar) + 8, x1 - 70), Math.max(Y(revStar) - 8, y0 + 14));
        }
        g.fillStyle = COL.blue; g.fillText("Revenue (P*Q)", x0 + 10, y0 + 14);
        g.fillStyle = COL.red; g.fillText("Total Cost (F + v*Q)", x0 + 115, y0 + 14);

        var rev = s.P * s.Q, cost = s.F + s.v * s.Q, prof = rev - cost;
        var verdict;
        if (cm <= 0) {
          verdict = L("Negative unit margin: every sale loses money! Raise price or cut variable cost.", "Marge unitaire négative : chaque vente fait perdre de l'argent !", "هامش سالب (Marge unitaire négative): كل بيعة تخسّرك فلوس، زيد في السوم ولا نقّص في الكلفة المتغيّرة (coût variable).");
        } else if (prof >= 0) {
          verdict = L("Profitable: target volume exceeds break-even.", "Rentable : le volume visé dépasse le seuil de rentabilité.", "مربح: حجم البيع يفوت عتبة المردودية (seuil de rentabilité).");
        } else {
          verdict = L("Below break-even: you need " + f0(Math.ceil(qStar - s.Q)) + " more units to break even.", "Sous le seuil : il manque " + f0(Math.ceil(qStar - s.Q)) + " unités pour atteindre l'équilibre.", "تحت عتبة المردودية: مازلت تستحق " + f0(Math.ceil(qStar - s.Q)) + " وحدة باش تغطّي المصاريف.");
        }
        return {
          html: [
            tr(L("Unit contribution margin (P - v)", "Marge sur coût variable (P - v)", "هامش المساهمة للوحدة " + B("P - v"))) + ": <b dir=\"ltr\">" + f0(cm) + " DT</b>",
            tr(L("Break-even volume Q* = F / (P - v)", "Seuil de rentabilité Q* = F / (P - v)", "عتبة المردودية " + B("Q*"))) + ": <b dir=\"ltr\">" + (isFinite(qStar) ? f1(qStar) + " units (" + f0(qStar * s.P) + " DT)" : "unreachable (P <= v)") + "</b>",
            tr(L("At target Q = " + s.Q, "Au volume visé Q = " + s.Q, "عند الكمّية المستهدفة " + B("Q = " + s.Q))) + ": <b dir=\"ltr\">Rev = " + f0(rev) + " DT, Cost = " + f0(cost) + " DT, Profit = " + (prof >= 0 ? "+" : "") + f0(prof) + " DT</b>",
            tr(L("Verdict", "Verdict", "النتيجة")) + ": <b>" + tr(verdict) + "</b>"
          ].join("<br>")
        };
      }
    });
  };
})();
