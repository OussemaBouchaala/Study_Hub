/* Simulators for Futurs Réseaux Mobiles (mobiles) */
(function () {
  var COL = { blue: "#0072B2", orange: "#E69F00", green: "#009E73", red: "#D55E00", sky: "#56B4E9", pink: "#CC79A7", yellow: "#F0E442", grey: "#999999" };
  function L(en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; }
  function B(t) { return '<bdi dir="ltr">(' + t + ')</bdi>'; }
  function textColor(cv) { return getComputedStyle(cv).color || "#222"; }
  function f2(x, d) { return (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d); }
  var trRef = null;
  function tr(v) { return trRef ? trRef(v) : v.en; }

  function frame(host, ctx, spec) {
    var state = {}, defaults = {};
    spec.controls.forEach(function (c) { state[c.k] = c.v; defaults[c.k] = c.v; });
    var root = ctx.el("div", { "class": "sim-mobiles" });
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

  /* ---------- Simulator 1: 5G NR Numerology & Throughput ---------- */
  var MODS = [
    { name: "QPSK (2 bits)", qm: 2 },
    { name: "16-QAM (4 bits)", qm: 4 },
    { name: "64-QAM (6 bits)", qm: 6 },
    { name: "256-QAM (8 bits)", qm: 8 }
  ];
  SHSims.mobiles_numerology = function (host, ctx) {
    trRef = ctx.tr;
    frame(host, ctx, {
      h: 320,
      controls: [
        { k: "mu", v: 1, min: 0, max: 4, step: 1, label: L("Numerology mu", "Numérologie mu", "الترقيم الطيفي " + B("mu")), fmt: function (v) { return "mu=" + v + " (" + (15 * Math.pow(2, v)) + " kHz)"; } },
        { k: "bw", v: 100, min: 10, max: 400, step: 10, label: L("Channel bandwidth (MHz)", "Bande passante (MHz)", "عرض الحزمة " + B("MHz")) },
        { k: "mimo", v: 4, min: 1, max: 8, step: 1, label: L("MIMO layers", "Couches MIMO", "طبقات " + B("MIMO")) },
        { k: "mod", v: 3, min: 0, max: 3, step: 1, label: L("Modulation", "Modulation", "التعديل (Modulation)"), fmt: function (v) { return MODS[v].name; } },
        { k: "tdd", v: 75, min: 20, max: 90, step: 5, label: L("TDD downlink share (%)", "Part descendante TDD (%)", "نسبة النازل " + B("TDD %")) }
      ],
      presets: [
        { label: L("Normal: C-band eMBB (mu=1, 100 MHz)", "Normal : eMBB bande C (mu=1, 100 MHz)", "عادي: حزمة " + B("C 100 MHz")), set: { mu: 1, bw: 100, mimo: 4, mod: 3, tdd: 75 } },
        { label: L("Edge: URLLC low latency (mu=3, 100 MHz)", "Limite : URLLC faible latence (mu=3)", "حدّ: " + B("URLLC mu=3")), set: { mu: 3, bw: 100, mimo: 2, mod: 1, tdd: 50 } },
        { label: L("Peak: FR2 mmWave (mu=3, 400 MHz, 8x8)", "Crête : FR2 mmWave (mu=3, 400 MHz)", "ذروة: " + B("mmWave 400 MHz")), set: { mu: 3, bw: 400, mimo: 8, mod: 3, tdd: 80 } },
        { label: L("Failure: mu=0 on 400 MHz (invalid PRB > 275)", "Défaillance : mu=0 sur 400 MHz", "خطأ: " + B("mu=0") + " على 400 " + B("MHz")), set: { mu: 0, bw: 400, mimo: 4, mod: 3, tdd: 75 } }
      ],
      draw: function (g, w, h, s) {
        var scs = 15 * Math.pow(2, s.mu); // kHz
        var slotsPerMs = Math.pow(2, s.mu);
        var slotMs = 1 / slotsPerMs;
        var prbBwKhz = 12 * scs;
        var rawPrb = Math.floor((s.bw * 1000 * 0.94) / prbBwKhz);
        var overLimit = rawPrb > 275;
        var nPrb = Math.min(275, Math.max(1, rawPrb));
        var qm = MODS[s.mod].qm;
        var rMax = 0.925;
        var oh = s.mu >= 3 ? 0.18 : 0.14;
        var symDur = 1e-3 / (14 * slotsPerMs);
        // 3GPP TS 38.306 approximate peak DL data rate (Mbps)
        var rateMbps = 1e-6 * s.mimo * qm * rMax * (nPrb * 12 / symDur) * (1 - oh) * (s.tdd / 100);
        var band = s.mu <= 2 ? "FR1 (Sub-6 GHz)" : "FR2 (mmWave > 24 GHz)";

        // Draw 1 ms subframe showing slots (2^mu)
        var x0 = 24, y0 = 36, gw = w - 48, gh = 110;
        g.fillStyle = textColor(g.canvas);
        g.fillText("1 ms subframe = " + slotsPerMs + " slot(s) of " + f2(slotMs, 4) + " ms each (14 OFDM symbols/slot)", x0, 22);
        var sw = gw / slotsPerMs;
        for (var i = 0; i < slotsPerMs; i++) {
          var sx = x0 + i * sw;
          g.fillStyle = (i % 2 === 0) ? COL.sky : COL.blue;
          g.globalAlpha = 0.25;
          g.fillRect(sx + 1, y0, Math.max(2, sw - 2), gh);
          g.globalAlpha = 1;
          g.strokeStyle = COL.blue;
          g.strokeRect(sx + 1, y0, Math.max(2, sw - 2), gh);
          // self-contained mini-segments: PDCCH (green) + PDSCH (sky) + ACK (orange)
          var cW = Math.max(2, (sw - 4) * 0.14), aW = Math.max(2, (sw - 4) * 0.14);
          g.fillStyle = COL.green; g.fillRect(sx + 2, y0 + 2, cW, gh - 4);
          g.fillStyle = COL.orange; g.fillRect(sx + sw - aW - 2, y0 + 2, aW, gh - 4);
          if (sw > 46) {
            g.fillStyle = textColor(g.canvas);
            g.fillText("Slot " + i, sx + cW + 6, y0 + 20);
            g.fillText(f2(slotMs, 3) + " ms", sx + cW + 6, y0 + 40);
          }
        }
        // Legend + PRB bar
        var ly = y0 + gh + 26;
        g.fillStyle = COL.green; g.fillRect(x0, ly - 10, 12, 12); g.fillStyle = textColor(g.canvas); g.fillText("DL Control (Polar)", x0 + 16, ly);
        g.fillStyle = COL.sky; g.fillRect(x0 + 145, ly - 10, 12, 12); g.fillStyle = textColor(g.canvas); g.fillText("Data (LDPC)", x0 + 161, ly);
        g.fillStyle = COL.orange; g.fillRect(x0 + 255, ly - 10, 12, 12); g.fillStyle = textColor(g.canvas); g.fillText("UL ACK (Self-contained)", x0 + 271, ly);

        // PRB bar
        var by = ly + 26;
        var frac = Math.min(1, rawPrb / 275);
        g.fillStyle = "rgba(128,128,128,0.2)"; g.fillRect(x0, by, gw, 24);
        g.fillStyle = overLimit ? COL.red : COL.green; g.fillRect(x0, by, gw * frac, 24);
        g.fillStyle = textColor(g.canvas);
        g.fillText("PRBs: " + nPrb + " / 275 max" + (overLimit ? " (EXCEEDS 3GPP 275 PRB LIMIT -> increase mu!)" : ""), x0 + 8, by + 16);

        // Throughput bar (0..10 Gbps scale)
        var ty = by + 40;
        var rFrac = Math.min(1, rateMbps / 10000);
        g.fillStyle = "rgba(128,128,128,0.2)"; g.fillRect(x0, ty, gw, 24);
        g.fillStyle = COL.blue; g.fillRect(x0, ty, gw * rFrac, 24);
        g.fillStyle = textColor(g.canvas);
        g.fillText("Estimated peak DL throughput: " + (rateMbps >= 1000 ? f2(rateMbps / 1000, 2) + " Gbit/s" : f2(rateMbps, 0) + " Mbit/s"), x0 + 8, ty + 16);

        var useCase = s.mu >= 3 ? L("URLLC / mmWave hotspot (very short slot, low latency)", "URLLC / hotspot mmWave (slot très court, faible latence)", "حالة " + B("URLLC / mmWave") + ": زمن استجابة قصير برشا")
          : (s.mu === 0 ? L("Wide coverage / mMTC / LTE coexistence (15 kHz)", "Large couverture / mMTC / coexistence LTE (15 kHz)", "تغطية واسعة و " + B("mMTC") + " وتعايش مع " + B("LTE"))
          : L("Balanced C-band eMBB (30-60 kHz)", "eMBB équilibré en bande C (30-60 kHz)", "توازن " + B("eMBB") + " في حزمة " + B("C")));

        return { html: [
          tr(L("Subcarrier spacing & slot", "Espacement sous-porteuses et slot", "التباعد (Espacement sous-porteuses) ومدّة الخانة (slot)")) + ": <b dir=\"ltr\">Delta f = " + scs + " kHz, T_slot = " + f2(slotMs, 4) + " ms (" + slotsPerMs + " slots/ms)</b>",
          tr(L("Typical frequency range", "Bande de fréquences typique", "نطاق التردّد (Bande de fréquences) المعتاد")) + ": <b dir=\"ltr\">" + band + "</b>",
          tr(L("Active PRBs (12 subcarriers each)", "PRB actifs (12 sous-porteuses chacun)", "عدد " + B("PRB") + " المستعملة")) + ": <b dir=\"ltr\">" + nPrb + (overLimit ? " (capped from " + rawPrb + ")" : "") + "</b>",
          tr(L("Approximate peak DL throughput", "Débit crête DL estimé", "الصبّ الأقصى (Débit crête DL) التقديري")) + ": <b dir=\"ltr\">" + (rateMbps >= 1000 ? f2(rateMbps / 1000, 2) + " Gbit/s" : f2(rateMbps, 1) + " Mbit/s") + "</b>",
          tr(L("Best fit", "Cas d'usage adapté", "الاستعمال (Cas d'usage) الأنسب")) + ": <b>" + tr(useCase) + "</b>"
        ].join("<br>") };
      }
    });
  };

  /* ---------- Simulator 2: 5G Network Slicing, CUPS & Edge UPF ---------- */
  SHSims.mobiles_slicing = function (host, ctx) {
    trRef = ctx.tr;
    frame(host, ctx, {
      h: 320,
      controls: [
        { k: "embbLoad", v: 60, min: 10, max: 140, step: 5, label: L("eMBB video demand (%)", "Demande vidéo eMBB (%)", "طلب فيديو " + B("eMBB %")) },
        { k: "urllcRes", v: 25, min: 5, max: 50, step: 5, label: L("URLLC reserved slice (%)", "Tranche URLLC réservée (%)", "حصة شريحة " + B("URLLC %")) },
        { k: "mmtcRes", v: 15, min: 5, max: 30, step: 5, label: L("mMTC IoT reserved slice (%)", "Tranche mMTC réservée (%)", "حصة شريحة " + B("mMTC %")) },
        { k: "isolated", v: 1, min: 0, max: 1, step: 1, label: L("Slice isolation (0=Off, 1=On)", "Isolation des tranches (0=Non, 1=Oui)", "عزل الشرائح (0=لا، 1=نعم)"), fmt: function (v) { return v ? "ON" : "OFF"; } },
        { k: "edgeUpf", v: 1, min: 0, max: 1, step: 1, label: L("UPF placement (0=Central, 1=MEC Edge)", "Placement UPF (0=Central, 1=Edge MEC)", "موقع " + B("UPF") + " (0=مركزي، 1=طرفي)"), fmt: function (v) { return v ? "MEC Edge" : "Central Core"; } }
      ],
      presets: [
        { label: L("Normal: Isolated + MEC Edge", "Normal : isolé + Edge MEC", "عادي: معزول + " + B("Edge")), set: { embbLoad: 60, urllcRes: 25, mmtcRes: 15, isolated: 1, edgeUpf: 1 } },
        { label: L("Stress: eMBB surge with isolation", "Pic eMBB avec isolation", "ضغط " + B("eMBB") + " مع عزل"), set: { embbLoad: 130, urllcRes: 25, mmtcRes: 15, isolated: 1, edgeUpf: 1 } },
        { label: L("Failure: eMBB surge WITHOUT slicing", "Défaillance : pic eMBB SANS slicing", "انهيار (Défaillance): ضغط (pic eMBB) بلا تقطيع (slicing)"), set: { embbLoad: 130, urllcRes: 25, mmtcRes: 15, isolated: 0, edgeUpf: 0 } }
      ],
      draw: function (g, w, h, s) {
        var embbCap = Math.max(10, 100 - s.urllcRes - s.mmtcRes);
        var backhaulMs = s.edgeUpf ? 0.4 : 18.0;
        var radioMs = 0.4;
        var congestionMs = 0;
        var urllcOk = true, embbDelivered = 0;

        if (s.isolated) {
          embbDelivered = Math.min(s.embbLoad, embbCap);
          congestionMs = 0.1; // URLLC is strictly protected
        } else {
          // Shared best-effort pool: eMBB surge starves URLLC!
          var totalDemand = s.embbLoad + 20 + 10;
          var overload = Math.max(0, totalDemand - 100);
          embbDelivered = Math.min(s.embbLoad, (s.embbLoad / totalDemand) * 100);
          congestionMs = overload * 0.6;
        }
        var urllcLat = radioMs + backhaulMs + congestionMs;
        urllcOk = urllcLat <= 2.0;

        var x0 = 24, gw = w - 48;
        // Top bar: physical infrastructure allocation (100%)
        g.fillStyle = textColor(g.canvas);
        g.fillText("Physical 5G Infrastructure (100% Radio + Compute Pool)", x0, 22);
        var y1 = 34, bh = 42;
        if (s.isolated) {
          var wU = gw * (s.urllcRes / 100), wM = gw * (s.mmtcRes / 100), wE = gw - wU - wM;
          g.fillStyle = COL.red; g.fillRect(x0, y1, wU, bh);
          g.fillStyle = COL.green; g.fillRect(x0 + wU, y1, wM, bh);
          g.fillStyle = COL.sky; g.fillRect(x0 + wU + wM, y1, wE, bh);
          g.fillStyle = "#fff";
          g.fillText("URLLC " + s.urllcRes + "%", x0 + 6, y1 + 25);
          if (wM > 55) g.fillText("mMTC " + s.mmtcRes + "%", x0 + wU + 6, y1 + 25);
          g.fillText("eMBB " + embbCap + "%", x0 + wU + wM + 6, y1 + 25);
        } else {
          g.fillStyle = COL.orange; g.fillRect(x0, y1, gw, bh);
          g.fillStyle = "#111";
          g.fillText("SHARED BEST-EFFORT POOL (No slice isolation - eMBB competes with Hospital/Car URLLC!)", x0 + 10, y1 + 25);
        }

        // Latency breakdown for URLLC
        var y2 = 112;
        g.fillStyle = textColor(g.canvas);
        g.fillText("URLLC End-to-End Latency: " + f2(urllcLat, 2) + " ms (Target <= 2 ms for critical control)", x0, y2);
        var maxLat = 40;
        g.fillStyle = "rgba(128,128,128,0.2)"; g.fillRect(x0, y2 + 12, gw, 26);
        var lR = gw * Math.min(1, radioMs / maxLat);
        var lB = gw * Math.min(1, backhaulMs / maxLat);
        var lC = gw * Math.min(1, congestionMs / maxLat);
        g.fillStyle = COL.blue; g.fillRect(x0, y2 + 12, lR, 26);
        g.fillStyle = COL.pink; g.fillRect(x0 + lR, y2 + 12, Math.min(gw - lR, lB), 26);
        g.fillStyle = COL.red; g.fillRect(x0 + lR + lB, y2 + 12, Math.min(Math.max(0, gw - lR - lB), lC), 26);
        // 2 ms SLA line
        var slaX = x0 + gw * (2 / maxLat);
        g.strokeStyle = COL.green; g.lineWidth = 2; g.beginPath(); g.moveTo(slaX, y2 + 6); g.lineTo(slaX, y2 + 44); g.stroke(); g.lineWidth = 1;
        g.fillStyle = textColor(g.canvas);
        g.fillText("Radio (" + f2(radioMs, 1) + " ms) + Transport/UPF (" + f2(backhaulMs, 1) + " ms) + Queue (" + f2(congestionMs, 1) + " ms)", x0, y2 + 58);

        // SLA status cards
        var y3 = 200, cw = (gw - 16) / 3;
        function card(idx, title, val, ok) {
          var cx = x0 + idx * (cw + 8);
          g.fillStyle = ok ? "rgba(0,158,115,0.18)" : "rgba(213,94,0,0.22)";
          g.fillRect(cx, y3, cw, 82);
          g.strokeStyle = ok ? COL.green : COL.red;
          g.strokeRect(cx, y3, cw, 82);
          g.fillStyle = textColor(g.canvas);
          g.fillText(title, cx + 10, y3 + 22);
          g.font = "bold 14px system-ui, sans-serif";
          g.fillText(val, cx + 10, y3 + 48);
          g.font = "12px system-ui, sans-serif";
          g.fillText(ok ? "SLA OK" : "SLA VIOLATED", cx + 10, y3 + 70);
        }
        card(0, "URLLC (Hospital / Car)", f2(urllcLat, 1) + " ms", urllcOk);
        card(1, "eMBB (4K Streaming)", f2(embbDelivered, 0) + "% served", embbDelivered >= s.embbLoad * 0.7);
        card(2, "mMTC (Smart Sensors)", s.isolated ? "Protected" : (congestionMs > 5 ? "Delayed" : "OK"), s.isolated || congestionMs <= 5);

        return { html: [
          tr(L("UPF location (CUPS)", "Emplacement UPF (CUPS)", "موقع " + B("UPF"))) + ": <b dir=\"ltr\">" + (s.edgeUpf ? "MEC Edge (0.4 ms transport)" : "Central Core (18 ms transport)") + "</b>",
          tr(L("URLLC end-to-end latency", "Latence URLLC de bout en bout", "زمن استجابة " + B("URLLC"))) + ": <b dir=\"ltr\">" + f2(urllcLat, 2) + " ms</b> (" + tr(urllcOk ? L("SLA met", "SLA respecté", "العقد (SLA) محترم") : L("SLA violated!", "SLA violé !", "العقد (SLA) مكسور!")) + ")",
          tr(L("Lesson", "Leçon", "الخلاصة")) + ": " + tr(urllcOk
            ? L("Both CUPS/MEC edge placement AND slice isolation are needed to protect critical URLLC traffic during an eMBB surge.", "Il faut à la fois un UPF en périphérie (CUPS/MEC) ET l'isolation des tranches pour protéger l'URLLC lors d'un pic eMBB.", "لازم الزوز مع بعضهم: " + B("UPF") + " في الطرف " + B("MEC") + " وعزل الشرائح باش نحميو " + B("URLLC") + " وقت ضغط " + B("eMBB") + ".")
            : L("Without both slice isolation and an Edge UPF, either transport distance or eMBB congestion breaks the URLLC latency SLA.", "Sans isolation des tranches et sans UPF en périphérie, la distance ou la congestion eMBB détruit la latence URLLC.", "بلا عزل وبلا " + B("UPF") + " في الطرف، البعد ولا ضغط الفيديو يفسدو زمن الاستجابة متاع " + B("URLLC") + "."))
        ].join("<br>") };
      }
    });
  };
})();
