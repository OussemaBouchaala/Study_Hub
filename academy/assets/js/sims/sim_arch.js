/* Simulators for Architectures reactives et microservices (arch) */
(function () {
  var COL = { blue: "#2F6690", orange: "#E69F00", green: "#009E73", red: "#D55E00", sky: "#56B4E9", pink: "#CC79A7", grey: "#888888" };
  function L(en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; }
  function B(t) { return '<bdi dir="ltr">(' + t + ')</bdi>'; }
  function textColor(cv) { return getComputedStyle(cv).color || "#222"; }
  function f2(x, d) { return (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d); }

  function frame(host, ctx, spec) {
    var state = {}, defaults = {};
    spec.controls.forEach(function (c) { state[c.k] = c.v; defaults[c.k] = c.v; });
    var root = ctx.el("div", { "class": "sim-arch" });
    root.style.display = "grid"; root.style.gap = "10px";
    var ctrl = ctx.el("div");
    ctrl.style.display = "grid"; ctrl.style.gridTemplateColumns = "repeat(auto-fit,minmax(200px,1fr))"; ctrl.style.gap = "8px";
    var inputs = {}, labels = {}, vals = {};
    spec.controls.forEach(function (c) {
      var box = ctx.el("label"); box.style.display = "grid"; box.style.gap = "2px";
      var lab = ctx.el("span"); var val = ctx.el("b"); val.setAttribute("dir", "ltr");
      var head = ctx.el("span"); head.style.display = "flex"; head.style.justifyContent = "space-between";
      head.appendChild(lab); head.appendChild(val);
      var inp = ctx.el("input", { type: "range", min: c.min, max: c.max, step: c.step || 1, value: c.v });
      inp.addEventListener("input", function () { state[c.k] = parseFloat(inp.value); draw(); });
      box.appendChild(head); box.appendChild(inp); ctrl.appendChild(box);
      inputs[c.k] = inp; labels[c.k] = lab; vals[c.k] = val;
    });
    var bar = ctx.el("div"); bar.style.display = "flex"; bar.style.flexWrap = "wrap"; bar.style.gap = "6px";
    var btns = [];
    (spec.presets || []).forEach(function (p) {
      var b = ctx.el("button", { type: "button", "class": "btn" });
      b.addEventListener("click", function () {
        Object.keys(p.set).forEach(function (k) { state[k] = p.set[k]; if (inputs[k]) inputs[k].value = p.set[k]; });
        if (spec.onPreset) spec.onPreset(state, p);
        draw();
      });
      bar.appendChild(b); btns.push([b, p.label]);
    });
    (spec.actions || []).forEach(function (a) {
      var b = ctx.el("button", { type: "button", "class": "btn" });
      b.addEventListener("click", function () { a.fn(state); draw(); });
      bar.appendChild(b); btns.push([b, a.label]);
    });
    var rb = ctx.el("button", { type: "button", "class": "btn" });
    rb.addEventListener("click", function () {
      Object.keys(defaults).forEach(function (k) { state[k] = defaults[k]; if (inputs[k]) inputs[k].value = defaults[k]; });
      if (spec.onReset) spec.onReset(state);
      draw();
    });
    bar.appendChild(rb);
    var cv = ctx.el("canvas");
    cv.style.width = "100%"; cv.style.height = (spec.h || 320) + "px";
    cv.style.border = "1px solid rgba(128,128,128,.35)"; cv.style.borderRadius = "8px";
    var out = ctx.el("div"); out.style.fontVariantNumeric = "tabular-nums"; out.style.lineHeight = "1.6";
    root.appendChild(ctrl); root.appendChild(bar); root.appendChild(cv); root.appendChild(out);
    host.appendChild(root);

    function draw() {
      spec.controls.forEach(function (c) {
        labels[c.k].innerHTML = ctx.tr(c.label);
        vals[c.k].textContent = c.fmt ? c.fmt(state[c.k]) : String(state[c.k]);
      });
      btns.forEach(function (x) { x[0].innerHTML = ctx.tr(x[1]); });
      rb.innerHTML = ctx.tr(L("Reset", "Réinitialiser", "رجّع كيف ما كان"));
      var dpr = window.devicePixelRatio || 1, w = cv.clientWidth || 640, h = spec.h || 320;
      cv.width = w * dpr; cv.height = h * dpr;
      var g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
      g.font = "12px system-ui, sans-serif"; g.fillStyle = textColor(cv); g.strokeStyle = textColor(cv);
      var res = spec.draw(g, w, h, state, document.documentElement.dir === "rtl", ctx) || {};
      out.innerHTML = res.html || "";
    }
    window.addEventListener("localechange", draw);
    window.addEventListener("resize", draw);
    setTimeout(draw, 0);
    return { state: state, draw: draw };
  }

  /* ---------- 1. Package Metrics & Main Sequence (Ca, Ce, I, A, D) ---------- */
  SHSims.arch_metrics = function (host, ctx) {
    frame(host, ctx, {
      h: 340,
      controls: [
        { k: "Ca", v: 3, min: 0, max: 15, step: 1, label: L("Afferent coupling Ca (incoming)", "Couplage afférent Ca (entrants)", "الترابط الداخل " + B("Ca")) },
        { k: "Ce", v: 2, min: 0, max: 15, step: 1, label: L("Efferent coupling Ce (outgoing)", "Couplage efférent Ce (sortants)", "الترابط الخارج " + B("Ce")) },
        { k: "Na", v: 2, min: 0, max: 20, step: 1, label: L("Abstract classes / interfaces Na", "Classes abstraites / interfaces Na", "الكلاسات المجرّدة " + B("Na")) },
        { k: "Nc", v: 10, min: 1, max: 20, step: 1, label: L("Total classes Nc", "Total classes Nc", "مجموع الكلاسات " + B("Nc")) }
      ],
      presets: [
        { label: L("Normal: ShopFlow orders (I=0.4, A=0.2)", "Normal : ShopFlow orders (I=0,4, A=0,2)", "عادي: حزمة " + B("orders")), set: { Ca: 3, Ce: 2, Na: 2, Nc: 10 } },
        { label: L("Edge: Ideal abstract core (I=0, A=1)", "Limite : Noyau abstrait idéal (I=0, A=1)", "مثالي: نواة مجرّدة (Noyau abstrait)"), set: { Ca: 6, Ce: 0, Na: 8, Nc: 8 } },
        { label: L("Failure: Zone of Pain (persistence)", "Défaillance : Zone de douleur (persistence)", "خطر: منطقة الألم " + B("persistence")), set: { Ca: 2, Ce: 0, Na: 0, Nc: 9 } },
        { label: L("Failure: Zone of Uselessness", "Défaillance : Zone d'inutilité", "خطر: منطقة عدم الفائدة (Zone d'inutilité)"), set: { Ca: 0, Ce: 4, Na: 6, Nc: 6 } }
      ],
      draw: function (g, w, h, s, rtl, ctx) {
        var Na = Math.min(s.Na, s.Nc);
        var I = (s.Ca + s.Ce) === 0 ? 0 : s.Ce / (s.Ca + s.Ce);
        var A = Na / s.Nc;
        var D = Math.abs(A + I - 1);
        var pad = 44, size = Math.min(w - 2 * pad, h - 2 * pad);
        var x0 = (w - size) / 2, y0 = pad / 2, x1 = x0 + size, y1 = y0 + size;
        var X = function (iVal) { return x0 + iVal * size; };
        var Y = function (aVal) { return y1 - aVal * size; };

        /* Zone of Pain (bottom-left) and Zone of Uselessness (top-right) */
        g.fillStyle = "rgba(213,94,0,0.16)";
        g.beginPath(); g.moveTo(x0, y1); g.arc(x0, y1, size * 0.42, -Math.PI / 2, 0); g.closePath(); g.fill();
        g.fillStyle = "rgba(204,121,167,0.18)";
        g.beginPath(); g.moveTo(x1, y0); g.arc(x1, y0, size * 0.42, Math.PI / 2, Math.PI); g.closePath(); g.fill();

        /* Main sequence line A + I = 1 */
        g.strokeStyle = COL.green; g.lineWidth = 2.5; g.setLineDash([6, 4]);
        g.beginPath(); g.moveTo(X(0), Y(1)); g.lineTo(X(1), Y(0)); g.stroke();
        g.setLineDash([]); g.lineWidth = 1;

        /* Axes */
        g.strokeStyle = textColor(g.canvas);
        g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0, y1); g.lineTo(x1, y1); g.stroke();
        g.fillStyle = textColor(g.canvas);
        g.fillText("A = 1", x0 - 38, y0 + 10);
        g.fillText("A = 0", x0 - 38, y1 + 4);
        g.fillText("I = 0", x0 - 10, y1 + 16);
        g.fillText("I = 1", x1 - 16, y1 + 16);
        g.fillText("Zone of Pain", x0 + 8, y1 - 14);
        g.fillText("Uselessness", x1 - 76, y0 + 18);
        g.fillStyle = COL.green;
        g.fillText("Main Sequence (A + I = 1)", x0 + size * 0.25, y0 + size * 0.44);

        /* Perpendicular distance drop to main sequence */
        var px = X(I), py = Y(A);
        var projI = (1 + I - A) / 2, projA = 1 - projI;
        g.strokeStyle = COL.orange; g.lineWidth = 2;
        g.beginPath(); g.moveTo(px, py); g.lineTo(X(projI), Y(projA)); g.stroke();

        /* Current package dot */
        var col = D <= 0.25 ? COL.green : (D <= 0.55 ? COL.orange : COL.red);
        g.fillStyle = col; g.beginPath(); g.arc(px, py, 8, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#fff"; g.lineWidth = 2; g.stroke();

        var diag = (I <= 0.3 && A <= 0.3)
          ? L("Zone of Pain: stable and concrete -- hard to change without breaking dependents!", "Zone de douleur : stable et concret -- très coûteux à modifier !", "منطقة الألم (Zone de douleur): ثابت (stable) وملموس (concret)، أي تغيير فيه يكسّر الحزم اللي تعتمد عليه.")
          : (I >= 0.7 && A >= 0.7)
          ? L("Zone of Uselessness: abstract but nobody depends on it (dead abstractions).", "Zone d'inutilité : abstrait mais personne n'en dépend.", "منطقة عدم الفائدة (Zone d'inutilité): واجهات مجرّدة ما يستعملها حدّ.")
          : (D <= 0.25)
          ? L("Healthy: close to the Main Sequence.", "Sain : proche de la séquence principale.", "ممتاز: قريب برشا من السلسلة الرئيسية (séquence principale).")
          : L("Moderate deviation: consider adjusting abstraction or inverting dependencies (DIP).", "Écart modéré : ajuster l'abstraction ou inverser les dépendances (DIP).", "انحراف متوسّط: ثبّت كان لازم نزيدو تجريد (abstraction) ولا نطبقو عكس التبعية (DIP).");

        return { html: [
          ctx.tr(L("Instability", "Instabilité", "عدم الاستقرار (Instabilité)")) + ': <b dir="ltr">I = ' + s.Ce + ' / (' + s.Ca + ' + ' + s.Ce + ') = ' + f2(I, 2) + '</b>',
          ctx.tr(L("Abstraction", "Abstraction", "التجريد (Abstraction)")) + ': <b dir="ltr">A = ' + Na + ' / ' + s.Nc + ' = ' + f2(A, 2) + '</b>',
          ctx.tr(L("Distance to Main Sequence", "Distance à la séquence principale", "المسافة (Distance) عن السلسلة (séquence principale)")) + ': <b dir="ltr">D = |' + f2(A, 2) + ' + ' + f2(I, 2) + ' - 1| = ' + f2(D, 2) + '</b>',
          ctx.tr(L("Diagnosis", "Diagnostic", "التشخيص")) + ': <b>' + ctx.tr(diag) + '</b>'
        ].join("<br>") };
      }
    });
  };

  /* ---------- 2. Circuit Breaker State Machine ---------- */
  SHSims.arch_circuit = function (host, ctx) {
    var cb = { mode: "CLOSED", fails: 0, succ: 0, total: 0, blocked: 0, passed: 0, failed: 0, timer: 0, log: [] };
    function resetCB() { cb.mode = "CLOSED"; cb.fails = 0; cb.succ = 0; cb.total = 0; cb.blocked = 0; cb.passed = 0; cb.failed = 0; cb.timer = 0; cb.log = []; }
    function stepReq(s, forceFail) {
      cb.total++;
      if (cb.mode === "OPEN") {
        cb.blocked++;
        cb.log.push({ ok: false, blocked: true });
        if (cb.log.length > 24) cb.log.shift();
        return;
      }
      var isFail = forceFail !== undefined ? forceFail : (Math.random() * 100 < s.failPct);
      if (cb.mode === "CLOSED") {
        if (isFail) {
          cb.fails++; cb.failed++; cb.log.push({ ok: false, blocked: false });
          if (cb.fails >= s.thresh) { cb.mode = "OPEN"; cb.timer = s.timeout; }
        } else {
          cb.fails = 0; cb.passed++; cb.log.push({ ok: true, blocked: false });
        }
      } else if (cb.mode === "HALF_OPEN") {
        if (isFail) {
          cb.failed++; cb.succ = 0; cb.mode = "OPEN"; cb.timer = s.timeout; cb.log.push({ ok: false, blocked: false });
        } else {
          cb.passed++; cb.succ++; cb.log.push({ ok: true, blocked: false });
          if (cb.succ >= s.halfReq) { cb.mode = "CLOSED"; cb.fails = 0; cb.succ = 0; }
        }
      }
      if (cb.log.length > 24) cb.log.shift();
    }
    frame(host, ctx, {
      h: 310,
      controls: [
        { k: "thresh", v: 3, min: 1, max: 8, step: 1, label: L("Failure threshold (Closed -> Open)", "Seuil d'échecs (Closed -> Open)", "عتبة الأعطال (Seuil d'échecs) للفتح (Open)") },
        { k: "timeout", v: 5, min: 2, max: 15, step: 1, label: L("Open timeout (s)", "Délai Open (s)", "مهلة الانتظار (Délai Open) بالثواني") },
        { k: "halfReq", v: 2, min: 1, max: 4, step: 1, label: L("Successes to close (Half-Open)", "Succès pour refermer (Half-Open)", "النجاحات للغلق من جديد") },
        { k: "failPct", v: 10, min: 0, max: 100, step: 10, label: L("Remote failure probability (%)", "Probabilité de panne distante (%)", "احتمال عطل الخدمة " + B("%")) }
      ],
      presets: [
        { label: L("Normal: healthy (10%)", "Normal : sain (10%)", "عادي: خدمة لاباس"), set: { thresh: 3, timeout: 5, halfReq: 2, failPct: 10 } },
        { label: L("Edge: degraded (50%)", "Limite : dégradé (50%)", "حدّ: خدمة متعبة (dégradé)"), set: { thresh: 3, timeout: 5, halfReq: 2, failPct: 50 } },
        { label: L("Failure: outage (100%)", "Défaillance : panne totale (100%)", "انهيار: عطل كامل (panne totale)"), set: { thresh: 3, timeout: 5, halfReq: 2, failPct: 100 } }
      ],
      actions: [
        { label: L("Send OK request", "Envoyer requête OK", "ابعث طلب ناجح"), fn: function (s) { stepReq(s, false); } },
        { label: L("Send FAIL request", "Envoyer requête ÉCHEC", "ابعث طلب فاشل"), fn: function (s) { stepReq(s, true); } },
        { label: L("Send 5 random", "Envoyer 5 aléatoires", "ابعث 5 عشوائيّين"), fn: function (s) { for (var i = 0; i < 5; i++) stepReq(s); } },
        { label: L("Advance timeout (-> Half-Open)", "Avancer délai (-> Half-Open)", "عدّي المهلة لنصف مفتوح (Half-Open)"), fn: function () { if (cb.mode === "OPEN") { cb.mode = "HALF_OPEN"; cb.timer = 0; cb.succ = 0; } } }
      ],
      onReset: resetCB,
      draw: function (g, w, h, s, rtl, ctx) {
        var states = [
          { id: "CLOSED", x: w * 0.2, y: 85, col: COL.green, name: "CLOSED" },
          { id: "OPEN", x: w * 0.5, y: 85, col: COL.red, name: "OPEN" },
          { id: "HALF_OPEN", x: w * 0.8, y: 85, col: COL.orange, name: "HALF-OPEN" }
        ];
        /* Arrows */
        g.strokeStyle = COL.grey; g.lineWidth = 2;
        g.beginPath(); g.moveTo(w * 0.2 + 52, 85); g.lineTo(w * 0.5 - 52, 85); g.stroke();
        g.beginPath(); g.moveTo(w * 0.5 + 52, 85); g.lineTo(w * 0.8 - 52, 85); g.stroke();
        g.beginPath(); g.moveTo(w * 0.8, 120); g.quadraticCurveTo(w * 0.5, 175, w * 0.2, 120); g.stroke();
        g.fillStyle = textColor(g.canvas);
        g.fillText("fails >= " + s.thresh, w * 0.31, 75);
        g.fillText("timeout " + s.timeout + "s", w * 0.61, 75);
        g.fillText("probe OK (" + s.halfReq + ")", w * 0.44, 165);

        states.forEach(function (st) {
          var active = cb.mode === st.id;
          g.fillStyle = active ? st.col : "rgba(128,128,128,0.15)";
          g.strokeStyle = st.col; g.lineWidth = active ? 3 : 1.5;
          g.beginPath(); g.roundRect ? g.roundRect(st.x - 50, st.y - 26, 100, 52, 10) : g.rect(st.x - 50, st.y - 26, 100, 52);
          g.fill(); g.stroke();
          g.fillStyle = active ? "#fff" : textColor(g.canvas);
          g.fillText(st.name, st.x - 32, st.y + 4);
        });

        /* Recent request strip */
        var yStrip = 225, bw = Math.max(14, (w - 40) / 24);
        g.fillStyle = textColor(g.canvas);
        g.fillText("Recent requests (green=OK, red=FAIL, orange=FAIL-FAST blocked):", 20, yStrip - 10);
        cb.log.forEach(function (r, idx) {
          g.fillStyle = r.blocked ? COL.orange : (r.ok ? COL.green : COL.red);
          g.fillRect(20 + idx * bw, yStrip, bw - 3, 28);
        });

        return { html: [
          ctx.tr(L("Current state", "État actuel", "الحالة الحالية")) + ': <b dir="ltr">' + cb.mode + '</b> | ' +
          ctx.tr(L("Consecutive failures", "Échecs consécutifs", "الأخطاء المتتالية (Échecs consécutifs)")) + ': <b dir="ltr">' + cb.fails + '/' + s.thresh + '</b>',
          ctx.tr(L("Passed / Failed / Fail-Fast Blocked", "Réussies / Échecs / Bloquées (Fail-Fast)", "ناجحة / فاشلة / مقطوعة بسرعة (Fail-Fast)")) +
          ': <b dir="ltr">' + cb.passed + ' / ' + cb.failed + ' / ' + cb.blocked + '</b> (' +
          ctx.tr(L("total", "total", "المجموع")) + ' <b dir="ltr">' + cb.total + '</b>)'
        ].join("<br>") };
      }
    });
  };

  /* ---------- 3. Sync REST vs Event-Driven Broker & Backpressure ---------- */
  SHSims.arch_eda = function (host, ctx) {
    frame(host, ctx, {
      h: 310,
      controls: [
        { k: "rate", v: 40, min: 10, max: 120, step: 5, label: L("Producer rate (orders/s)", "Débit producteur (commandes/s)", "سرعة المنتج (طلب/ث)") },
        { k: "cap", v: 50, min: 10, max: 120, step: 5, label: L("Consumer capacity (orders/s)", "Capacité consommateur (commandes/s)", "قدرة المستهلك (طلب/ث)") },
        { k: "down", v: 30, min: 0, max: 60, step: 5, label: L("Payment outage duration (s)", "Durée panne Paiement (s)", "مدّة عطل الخلاص (ث)") },
        { k: "buf", v: 1500, min: 200, max: 4000, step: 100, label: L("Broker buffer limit (events)", "Taille tampon Broker (événements)", "سعة طابور (tampon) الوسيط (Broker)") }
      ],
      presets: [
        { label: L("Normal: 30s outage, EDA absorbs", "Normal : panne 30s, EDA absorbe", "عادي: عطل 30 ث والوسيط (EDA) يستوعب"), set: { rate: 40, cap: 60, down: 30, buf: 1500 } },
        { label: L("Edge: peak load near buffer limit", "Limite : pic proche du tampon", "حدّ: ضغط قريب من امتلاء الطابور (tampon)"), set: { rate: 50, cap: 55, down: 30, buf: 1500 } },
        { label: L("Failure: slow consumer (rate > cap)", "Défaillance : consommateur trop lent", "انهيار: مستهلك (consommateur) أبطأ من المنتج"), set: { rate: 90, cap: 40, down: 30, buf: 1200 } }
      ],
      draw: function (g, w, h, s, rtl, ctx) {
        var syncLost = s.rate * s.down;
        var edaQueued = s.rate * s.down;
        var overflow = Math.max(0, edaQueued - s.buf);
        var netDrain = s.cap - s.rate;
        var recoveryS = netDrain > 0 ? Math.min(edaQueued, s.buf) / netDrain : Infinity;

        var x0 = 54, y0 = 24, x1 = w - 24, y1 = h - 42;
        g.strokeStyle = textColor(g.canvas);
        g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0, y1); g.lineTo(x1, y1); g.stroke();
        var Tmax = Math.max(60, s.down + (isFinite(recoveryS) ? Math.min(recoveryS, 90) : 60));
        var Qmax = Math.max(s.buf * 1.2, edaQueued * 1.1, 500);
        var X = function (t) { return x0 + (x1 - x0) * t / Tmax; };
        var Y = function (q) { return y1 - (y1 - y0) * Math.min(q, Qmax) / Qmax; };

        /* Buffer limit line */
        g.strokeStyle = COL.red; g.setLineDash([5, 4]);
        g.beginPath(); g.moveTo(x0, Y(s.buf)); g.lineTo(x1, Y(s.buf)); g.stroke();
        g.setLineDash([]);
        g.fillStyle = COL.red; g.fillText("Buffer max = " + s.buf, x0 + 8, Y(s.buf) - 6);

        /* EDA queue trajectory */
        g.strokeStyle = COL.blue; g.lineWidth = 3;
        g.beginPath(); g.moveTo(X(0), Y(0));
        g.lineTo(X(s.down), Y(edaQueued));
        if (netDrain > 0) {
          var tEnd = s.down + recoveryS;
          g.lineTo(X(Math.min(tEnd, Tmax)), Y(Math.max(0, edaQueued - netDrain * Math.min(recoveryS, Tmax - s.down))));
        } else {
          g.lineTo(X(Tmax), Y(edaQueued + (s.rate - s.cap) * (Tmax - s.down)));
        }
        g.stroke(); g.lineWidth = 1;

        /* Outage shaded band */
        g.fillStyle = "rgba(230,159,0,0.16)";
        g.fillRect(x0, y0, X(s.down) - x0, y1 - y0);
        g.fillStyle = textColor(g.canvas);
        g.fillText("Outage (" + s.down + "s)", x0 + 6, y0 + 14);
        g.fillText("Time (s)", x1 - 46, y1 + 20);
        g.fillText("Queue", 6, y0 + 12);

        var bpMsg = overflow > 0 || !isFinite(recoveryS)
          ? L("Backpressure REQUIRED: buffer overflows or consumer cannot catch up!", "Backpressure INDISPENSABLE : le tampon déborde ou le consommateur ne rattrape pas !", "الضغط العكسي (Backpressure) لازم: الطابور (tampon) يتعبّى ولا المستهلك (consommateur) ما يلحقش!")
          : L("EDA absorbs the 30s outage with 0 lost orders; eventual consistency reached after recovery.", "EDA absorbe la panne avec 0 commande perdue ; cohérence à terme après rattrapage.", "الوسيط (EDA) يستوعب العطل بـ 0 خسارة والنظام يرجع متناسق (cohérence à terme) بعد التعافي.");

        return { html: [
          ctx.tr(L("Sync REST lost orders during outage", "Commandes perdues en REST synchrone", "الطلبات الضايعة في المتزامن (REST synchrone)")) + ': <b dir="ltr">' + syncLost + '</b>',
          ctx.tr(L("EDA peak queued events / overflow", "Pic en file EDA / débordement", "الذروة في الطابور (file EDA) / الفائض (débordement)")) + ': <b dir="ltr">' + edaQueued + ' / ' + overflow + '</b>',
          ctx.tr(L("EDA recovery time after service returns", "Temps de rattrapage EDA au retour", "وقت التعافي (Temps de rattrapage EDA) بعد رجوع الخدمة")) + ': <b dir="ltr">' + (isFinite(recoveryS) ? f2(recoveryS, 1) + ' s' : 'NEVER (rate >= cap)') + '</b>',
          '<b>' + ctx.tr(bpMsg) + '</b>'
        ].join("<br>") };
      }
    });
  };
})();
