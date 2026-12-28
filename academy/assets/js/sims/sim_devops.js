/* Interactive simulators for DevOps (devops) */
(function () {
  var COL = {
    accent: "#B5651D", blue: "#0072B2", orange: "#E69F00", green: "#009E73",
    red: "#D55E00", sky: "#56B4E9", pink: "#CC79A7", grey: "#888888"
  };
  function L(en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; }
  function B(t) { return '<bdi dir="ltr">(' + t + ')</bdi>'; }
  function textColor(cv) { return getComputedStyle(cv).color || "#222"; }

  /* ---------- Simulator 1: Deployment Strategies & Error-Rate Rollback ---------- */
  SHSims.devops_deploy = function (host, ctx) {
    var st = { strat: "rolling", replicas: 6, surge: 2, unavail: 1, canaryPct: 20, errRate: 1, step: 0, rolledBack: false };
    var root = ctx.el("div", { "class": "sim-devops" });
    root.style.display = "grid"; root.style.gap = "10px";

    var stratBar = ctx.el("div");
    stratBar.style.display = "flex"; stratBar.style.flexWrap = "wrap"; stratBar.style.gap = "6px";
    var strats = [
      { id: "recreate", lab: L("Recreate", "Recreate", "إعادة الإنشاء " + B("Recreate")) },
      { id: "rolling", lab: L("Rolling Update", "Rolling Update", "تدريجي " + B("Rolling")) },
      { id: "bluegreen", lab: L("Blue-Green", "Blue-Green", "أزرق-أخضر " + B("Blue-Green")) },
      { id: "canary", lab: L("Canary", "Canary", "كناري " + B("Canary")) }
    ];
    var sBtns = [];
    strats.forEach(function (s) {
      var b = ctx.el("button", { type: "button", "class": "btn" });
      b.addEventListener("click", function () { st.strat = s.id; st.step = 0; st.rolledBack = false; draw(); });
      stratBar.appendChild(b); sBtns.push([b, s]);
    });

    var ctrl = ctx.el("div");
    ctrl.style.display = "grid"; ctrl.style.gridTemplateColumns = "repeat(auto-fit,minmax(190px,1fr))"; ctrl.style.gap = "8px";
    var sliders = [
      { k: "replicas", min: 2, max: 8, step: 1, lab: L("Replicas", "Réplicas", "عدد النسخ " + B("Replicas")) },
      { k: "surge", min: 0, max: 3, step: 1, lab: L("Rolling maxSurge", "Rolling maxSurge", "الزيادة " + B("maxSurge")) },
      { k: "canaryPct", min: 5, max: 100, step: 5, lab: L("Canary traffic to v2 (%)", "Trafic Canary vers v2 (%)", "نسبة الكناري " + B("%")) },
      { k: "errRate", min: 0, max: 15, step: 1, lab: L("v2 error rate (%)", "Taux d'erreur v2 (%)", "نسبة أخطاء " + B("v2 %")) }
    ];
    var inputs = {}, labels = {}, vals = {};
    sliders.forEach(function (c) {
      var box = ctx.el("label"); box.style.display = "grid"; box.style.gap = "2px";
      var head = ctx.el("span"); head.style.display = "flex"; head.style.justifyContent = "space-between";
      var lab = ctx.el("span"), val = ctx.el("b"); val.setAttribute("dir", "ltr");
      head.appendChild(lab); head.appendChild(val);
      var inp = ctx.el("input", { type: "range", min: c.min, max: c.max, step: c.step, value: st[c.k] });
      inp.addEventListener("input", function () { st[c.k] = parseInt(inp.value, 10); if (st.errRate > 5 && st.step > 0 && st.strat !== "recreate") st.rolledBack = true; else if (st.errRate <= 5) st.rolledBack = false; draw(); });
      box.appendChild(head); box.appendChild(inp); ctrl.appendChild(box);
      inputs[c.k] = inp; labels[c.k] = lab; vals[c.k] = val;
    });

    var actBar = ctx.el("div");
    actBar.style.display = "flex"; actBar.style.flexWrap = "wrap"; actBar.style.gap = "6px";
    var bStep = ctx.el("button", { type: "button", "class": "btn" });
    var bBug = ctx.el("button", { type: "button", "class": "btn" });
    var bRollback = ctx.el("button", { type: "button", "class": "btn" });
    var bReset = ctx.el("button", { type: "button", "class": "btn" });
    bStep.addEventListener("click", function () {
      if (st.rolledBack) return;
      if (st.step < 3) st.step++;
      if (st.errRate > 5 && st.strat !== "recreate") st.rolledBack = true;
      draw();
    });
    bBug.addEventListener("click", function () {
      st.errRate = 12; inputs.errRate.value = 12;
      if (st.step === 0) st.step = 1;
      if (st.strat !== "recreate") st.rolledBack = true;
      draw();
    });
    bRollback.addEventListener("click", function () { st.step = 0; st.rolledBack = false; st.errRate = 1; inputs.errRate.value = 1; draw(); });
    bReset.addEventListener("click", function () {
      st.strat = "rolling"; st.replicas = 6; st.surge = 2; st.canaryPct = 20; st.errRate = 1; st.step = 0; st.rolledBack = false;
      sliders.forEach(function (c) { inputs[c.k].value = st[c.k]; });
      draw();
    });
    actBar.appendChild(bStep); actBar.appendChild(bBug); actBar.appendChild(bRollback); actBar.appendChild(bReset);

    var cv = ctx.el("canvas");
    cv.style.width = "100%"; cv.style.height = "300px"; cv.style.border = "1px solid rgba(128,128,128,.35)"; cv.style.borderRadius = "8px";
    var out = ctx.el("div"); out.style.lineHeight = "1.6"; out.style.fontVariantNumeric = "tabular-nums";

    root.appendChild(stratBar); root.appendChild(ctrl); root.appendChild(actBar); root.appendChild(cv); root.appendChild(out);
    host.appendChild(root);

    function drawPod(g, x, y, w, h, label, col, dim) {
      g.save();
      g.globalAlpha = dim ? 0.35 : 0.92;
      g.fillStyle = col;
      g.fillRect(x, y, w, h);
      g.globalAlpha = 1;
      g.strokeStyle = "rgba(0,0,0,0.35)";
      g.strokeRect(x, y, w, h);
      g.fillStyle = "#fff";
      g.font = "bold 12px system-ui, sans-serif";
      g.fillText(label, x + 8, y + h / 2 + 4);
      g.restore();
    }

    function draw() {
      sBtns.forEach(function (x) {
        x[0].innerHTML = ctx.tr(x[1].lab);
        x[0].style.outline = st.strat === x[1].id ? ("2px solid " + COL.accent) : "";
      });
      sliders.forEach(function (c) {
        labels[c.k].innerHTML = ctx.tr(c.lab);
        vals[c.k].textContent = String(st[c.k]) + (c.k === "canaryPct" || c.k === "errRate" ? "%" : "");
      });
      bStep.innerHTML = ctx.tr(L("Advance rollout step (" + st.step + "/3)", "Avancer le déploiement (" + st.step + "/3)", "قدّم خطوة في النشر (" + st.step + "/3)"));
      bBug.innerHTML = ctx.tr(L("Failure preset: inject 12% error bug in v2", "Défaillance : injecter 12% d'erreurs en v2", "عطب: زيد 12% أخطاء في " + B("v2")));
      bRollback.innerHTML = ctx.tr(L("Manual Rollback to v1", "Rollback manuel vers v1", "رجوع يدوي للنسخة " + B("v1")));
      bReset.innerHTML = ctx.tr(L("Reset", "Réinitialiser", "رجّع كيف ما كان"));

      var dpr = window.devicePixelRatio || 1, w = cv.clientWidth || 640, h = 300;
      cv.width = w * dpr; cv.height = h * dpr;
      var g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
      var tc = textColor(cv);
      g.font = "13px system-ui, sans-serif"; g.fillStyle = tc;

      var v1Count = st.replicas, v2Count = 0, downtime = false, costMult = 1.0, trafficV2 = 0, rollbackSpeed = "";
      if (st.rolledBack) {
        v1Count = st.replicas; v2Count = 0; trafficV2 = 0;
      } else if (st.strat === "recreate") {
        if (st.step === 0) { v1Count = st.replicas; v2Count = 0; trafficV2 = 0; }
        else if (st.step === 1) { v1Count = 0; v2Count = 0; downtime = true; trafficV2 = 0; }
        else { v1Count = 0; v2Count = st.replicas; trafficV2 = 100; }
        costMult = 1.0; rollbackSpeed = "Slow (redeploy v1)";
      } else if (st.strat === "rolling") {
        var frac = st.step / 3;
        v2Count = Math.round(st.replicas * frac);
        v1Count = Math.max(0, st.replicas - v2Count);
        var extra = (st.step > 0 && st.step < 3) ? st.surge : 0;
        v2Count = Math.min(st.replicas + extra, v2Count + (extra > 0 && st.step < 3 ? Math.min(extra, st.replicas - v2Count) : 0));
        if (st.step === 3) { v1Count = 0; v2Count = st.replicas; }
        trafficV2 = (v1Count + v2Count) > 0 ? Math.round(100 * v2Count / (v1Count + v2Count)) : 0;
        costMult = (st.replicas + st.surge) / st.replicas;
        rollbackSpeed = "Gradual (kubectl rollout undo)";
      } else if (st.strat === "bluegreen") {
        v1Count = st.replicas;
        v2Count = st.step >= 1 ? st.replicas : 0;
        trafficV2 = st.step >= 2 ? 100 : 0;
        costMult = st.step >= 1 ? 2.0 : 1.0;
        rollbackSpeed = "Instant (switch Service selector back to Blue)";
      } else if (st.strat === "canary") {
        v1Count = st.replicas;
        v2Count = st.step >= 1 ? Math.max(1, Math.round(st.replicas * st.canaryPct / 100)) : 0;
        trafficV2 = st.step === 0 ? 0 : (st.step === 3 ? 100 : st.canaryPct);
        if (st.step === 3) { v1Count = 0; v2Count = st.replicas; }
        costMult = (v1Count + v2Count) / st.replicas;
        rollbackSpeed = "Fast (set v2 weight to 0%)";
      }

      /* Draw Router / Load Balancer box */
      g.fillStyle = COL.accent;
      g.fillRect(20, 110, 110, 70);
      g.fillStyle = "#fff"; g.font = "bold 12px system-ui, sans-serif";
      g.fillText("Load Balancer", 32, 140);
      g.fillText("v1: " + (100 - trafficV2) + "% | v2: " + trafficV2 + "%", 25, 160);

      /* Draw v1 lane */
      g.fillStyle = tc; g.font = "bold 12px system-ui, sans-serif";
      g.fillText("Environment v1 (stable): " + v1Count + " pods", 180, 32);
      var pw = Math.min(54, (w - 220) / Math.max(1, st.replicas + 2) - 6);
      for (var i = 0; i < v1Count; i++) {
        drawPod(g, 180 + i * (pw + 6), 44, pw, 48, "v1-" + (i + 1), COL.blue, trafficV2 === 100);
      }

      /* Draw v2 lane */
      g.fillStyle = tc;
      g.fillText("Environment v2 (new): " + v2Count + " pods", 180, 142);
      for (var j = 0; j < v2Count; j++) {
        drawPod(g, 180 + j * (pw + 6), 154, pw, 48, "v2-" + (j + 1), st.errRate > 5 ? COL.red : COL.green, trafficV2 === 0);
      }

      /* Arrows from LB to lanes */
      g.strokeStyle = COL.blue; g.lineWidth = trafficV2 < 100 && !downtime ? 3 : 1;
      g.beginPath(); g.moveTo(130, 130); g.lineTo(178, 68); g.stroke();
      g.strokeStyle = st.errRate > 5 ? COL.red : COL.green; g.lineWidth = trafficV2 > 0 ? 3 : 1;
      g.beginPath(); g.moveTo(130, 160); g.lineTo(178, 178); g.stroke();
      g.lineWidth = 1;

      /* Status banner */
      var statusCol = downtime ? COL.red : (st.rolledBack ? COL.orange : COL.green);
      g.fillStyle = statusCol;
      g.fillRect(20, 232, w - 40, 46);
      g.fillStyle = "#fff"; g.font = "bold 13px system-ui, sans-serif";
      var msg = downtime
        ? "DOWNTIME: All v1 pods terminated before v2 pods are ready (503 Service Unavailable)"
        : (st.rolledBack
          ? "AUTO-ROLLBACK TRIGGERED: v2 error rate (" + st.errRate + "%) exceeded 5% SLO -> 100% traffic back on v1"
          : "SERVICE HEALTHY: Zero downtime | Traffic to v2 = " + trafficV2 + "% | Resource multiplier = " + costMult.toFixed(2) + "x");
      g.fillText(msg, 34, 260);

      var impacted = downtime ? 100 : Math.round(trafficV2 * st.errRate / 100);
      out.innerHTML = [
        ctx.tr(L("Active strategy", "Stratégie active", "الاستراتيجية المختارة")) + ": <b dir=\"ltr\">" + st.strat + "</b> | " + ctx.tr(L("Downtime", "Interruption", "انقطاع الخدمة")) + ": <b dir=\"ltr\">" + (downtime ? "YES" : "NO") + "</b>",
        ctx.tr(L("Peak resource cost", "Coût ressources pic", "مضاعف الموارد")) + ": <b dir=\"ltr\">" + costMult.toFixed(2) + "x</b> | " + ctx.tr(L("Users seeing errors", "Utilisateurs impactés", "المستعملين المتأثرين")) + ": <b dir=\"ltr\">" + impacted + "%</b>",
        ctx.tr(L("Rollback mechanism", "Mécanisme de rollback", "طريقة الرجوع")) + ": <b dir=\"ltr\">" + rollbackSpeed + "</b>"
      ].join("<br>");
    }

    window.addEventListener("localechange", draw);
    window.addEventListener("resize", draw);
    setTimeout(draw, 0);
  };

  /* ---------- Simulator 2: Kubernetes ReplicaSet Self-Healing & HPA Scaling ---------- */
  SHSims.devops_k8s = function (host, ctx) {
    var st = { desired: 3, minR: 2, maxR: 8, targetCpu: 60, load: 120, hpa: 1, nodes: [true, true, true], pods: [] };
    function initPods(n) {
      st.pods = [];
      for (var i = 0; i < n; i++) st.pods.push({ id: i + 1, node: i % 3, state: "Running" });
    }
    initPods(3);
    var nextId = 4;

    var root = ctx.el("div", { "class": "sim-devops-k8s" });
    root.style.display = "grid"; root.style.gap = "10px";

    var ctrl = ctx.el("div");
    ctrl.style.display = "grid"; ctrl.style.gridTemplateColumns = "repeat(auto-fit,minmax(190px,1fr))"; ctrl.style.gap = "8px";
    var sliders = [
      { k: "desired", min: 1, max: 8, step: 1, lab: L("Base desired replicas", "Réplicas désirés de base", "العدد المطلوب " + B("Replicas")) },
      { k: "load", min: 30, max: 500, step: 10, lab: L("Incoming cluster CPU load (m)", "Charge CPU totale (m)", "ضغط المعالج " + B("CPU load")) },
      { k: "targetCpu", min: 30, max: 90, step: 5, lab: L("HPA target CPU per pod (%)", "Cible CPU HPA (%)", "عتبة التوسّع " + B("HPA %")) }
    ];
    var inputs = {}, labels = {}, vals = {};
    sliders.forEach(function (c) {
      var box = ctx.el("label"); box.style.display = "grid"; box.style.gap = "2px";
      var head = ctx.el("span"); head.style.display = "flex"; head.style.justifyContent = "space-between";
      var lab = ctx.el("span"), val = ctx.el("b"); val.setAttribute("dir", "ltr");
      head.appendChild(lab); head.appendChild(val);
      var inp = ctx.el("input", { type: "range", min: c.min, max: c.max, step: c.step, value: st[c.k] });
      inp.addEventListener("input", function () { st[c.k] = parseInt(inp.value, 10); reconcile(); draw(); });
      box.appendChild(head); box.appendChild(inp); ctrl.appendChild(box);
      inputs[c.k] = inp; labels[c.k] = lab; vals[c.k] = val;
    });

    var bar = ctx.el("div"); bar.style.display = "flex"; bar.style.flexWrap = "wrap"; bar.style.gap = "6px";
    var bKillPod = ctx.el("button", { type: "button", "class": "btn" });
    var bKillNode = ctx.el("button", { type: "button", "class": "btn" });
    var bSpike = ctx.el("button", { type: "button", "class": "btn" });
    var bHeal = ctx.el("button", { type: "button", "class": "btn" });
    var bReset = ctx.el("button", { type: "button", "class": "btn" });

    var lastEvent = "Cluster healthy: actual state matches desired state.";
    function healthyNodes() {
      var arr = [];
      for (var i = 0; i < 3; i++) if (st.nodes[i]) arr.push(i);
      return arr;
    }
    function reconcile() {
      var hn = healthyNodes();
      var target = st.desired;
      if (st.hpa) {
        var needed = Math.ceil(st.load / st.targetCpu);
        target = Math.max(st.minR, Math.min(st.maxR, needed));
      }
      st.effectiveDesired = target;
      /* Remove pods on dead nodes */
      st.pods = st.pods.filter(function (p) { return st.nodes[p.node] && p.state === "Running"; });
      if (hn.length === 0) return;
      while (st.pods.length < target) {
        var nIdx = hn[st.pods.length % hn.length];
        st.pods.push({ id: nextId++, node: nIdx, state: "Running" });
      }
      while (st.pods.length > target) st.pods.pop();
    }

    bKillPod.addEventListener("click", function () {
      if (st.pods.length > 0) {
        var victim = st.pods.shift();
        reconcile();
        lastEvent = "Pod #" + victim.id + " crashed -> ReplicaSet controller immediately scheduled replacement Pod #" + (nextId - 1) + ".";
      }
      draw();
    });
    bKillNode.addEventListener("click", function () {
      st.nodes[2] = !st.nodes[2];
      reconcile();
      lastEvent = st.nodes[2]
        ? "Worker Node 3 recovered and rejoined the cluster."
        : "Worker Node 3 failed! Controller Manager rescheduled its Pods onto healthy Nodes 1 and 2.";
      draw();
    });
    bSpike.addEventListener("click", function () {
      st.load = 420; inputs.load.value = 420;
      reconcile();
      lastEvent = "Traffic spike (420m CPU)! HPA scaled replicas to " + st.pods.length + " to keep per-pod CPU <= " + st.targetCpu + "%.";
      draw();
    });
    bHeal.addEventListener("click", function () {
      st.load = 120; inputs.load.value = 120; st.nodes = [true, true, true];
      reconcile();
      lastEvent = "Normal preset restored: 3 healthy nodes, balanced load.";
      draw();
    });
    bReset.addEventListener("click", function () {
      st.desired = 3; st.load = 120; st.targetCpu = 60; st.nodes = [true, true, true];
      sliders.forEach(function (c) { inputs[c.k].value = st[c.k]; });
      nextId = 4; initPods(3); reconcile();
      lastEvent = "Cluster reset to initial state.";
      draw();
    });
    bar.appendChild(bKillPod); bar.appendChild(bKillNode); bar.appendChild(bSpike); bar.appendChild(bHeal); bar.appendChild(bReset);

    var cv = ctx.el("canvas");
    cv.style.width = "100%"; cv.style.height = "290px"; cv.style.border = "1px solid rgba(128,128,128,.35)"; cv.style.borderRadius = "8px";
    var out = ctx.el("div"); out.style.lineHeight = "1.6"; out.style.fontVariantNumeric = "tabular-nums";

    root.appendChild(ctrl); root.appendChild(bar); root.appendChild(cv); root.appendChild(out);
    host.appendChild(root);

    function draw() {
      sliders.forEach(function (c) {
        labels[c.k].innerHTML = ctx.tr(c.lab);
        vals[c.k].textContent = String(st[c.k]) + (c.k === "targetCpu" ? "%" : "");
      });
      bKillPod.innerHTML = ctx.tr(L("Kill 1 Pod (test self-healing)", "Tuer 1 Pod (auto-réparation)", "أقتل " + B("Pod") + " (اختبار الإصلاح الذاتي)"));
      bKillNode.innerHTML = ctx.tr(st.nodes[2] ? L("Fail Worker Node 3", "Couper Worker Node 3", "عطّل عقدة العمل 3") : L("Restore Worker Node 3", "Rétablir Worker Node 3", "رجّع عقدة العمل 3"));
      bSpike.innerHTML = ctx.tr(L("Edge: CPU spike (HPA scale-out)", "Pic CPU (autoscaling HPA)", "ذروة ضغط " + B("HPA")));
      bHeal.innerHTML = ctx.tr(L("Normal preset", "Scénario normal", "حالة عادية"));
      bReset.innerHTML = ctx.tr(L("Reset", "Réinitialiser", "رجّع كيف ما كان"));

      reconcile();
      var dpr = window.devicePixelRatio || 1, w = cv.clientWidth || 640, h = 290;
      cv.width = w * dpr; cv.height = h * dpr;
      var g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
      var tc = textColor(cv);

      /* Control plane banner */
      g.fillStyle = COL.accent;
      g.fillRect(16, 12, w - 32, 42);
      g.fillStyle = "#fff"; g.font = "bold 12px system-ui, sans-serif";
      g.fillText("Control Plane (API Server + etcd + Scheduler + Controller Manager + HPA)   |   Desired = " + st.effectiveDesired + "   |   Running = " + st.pods.length, 26, 37);

      /* 3 Worker Nodes */
      var nw = (w - 64) / 3;
      var cpuPerPod = st.pods.length > 0 ? Math.round(st.load / st.pods.length) : 0;
      for (var n = 0; n < 3; n++) {
        var nx = 16 + n * (nw + 16), ny = 70, nh = 160;
        g.fillStyle = st.nodes[n] ? "rgba(0,114,178,0.12)" : "rgba(213,94,0,0.18)";
        g.fillRect(nx, ny, nw, nh);
        g.strokeStyle = st.nodes[n] ? COL.blue : COL.red;
        g.lineWidth = 2; g.strokeRect(nx, ny, nw, nh); g.lineWidth = 1;
        g.fillStyle = tc; g.font = "bold 12px system-ui, sans-serif";
        g.fillText("Worker Node " + (n + 1) + (st.nodes[n] ? " (Ready)" : " (NotReady)"), nx + 10, ny + 22);

        var npods = st.pods.filter(function (p) { return p.node === n; });
        npods.forEach(function (p, idx) {
          var col = idx % 2, row = Math.floor(idx / 2);
          var px = nx + 10 + col * ((nw - 28) / 2 + 8), py = ny + 36 + row * 38, pw = (nw - 28) / 2;
          g.fillStyle = cpuPerPod > st.targetCpu ? COL.orange : COL.green;
          g.fillRect(px, py, pw, 30);
          g.fillStyle = "#fff"; g.font = "bold 11px system-ui, sans-serif";
          g.fillText("pod-" + p.id + " (" + cpuPerPod + "%)", px + 6, py + 19);
        });
      }

      g.fillStyle = tc; g.font = "12px system-ui, sans-serif";
      g.fillText("Event log: " + lastEvent, 16, 262);

      out.innerHTML = [
        ctx.tr(L("HPA desired replicas", "Réplicas désirés (HPA)", "النسخ المطلوبة من " + B("HPA"))) + ": <b dir=\"ltr\">ceil(" + st.load + " / " + st.targetCpu + ") clamped [" + st.minR + ".." + st.maxR + "] = " + st.effectiveDesired + "</b>",
        ctx.tr(L("Running Pods / Healthy Nodes", "Pods actifs / Nœuds sains", "الـ " + B("Pods") + " الشغّالة / العقد السليمة")) + ": <b dir=\"ltr\">" + st.pods.length + " / " + healthyNodes().length + "</b> | " + ctx.tr(L("CPU per Pod", "CPU par Pod", "ضغط كل " + B("Pod"))) + ": <b dir=\"ltr\">" + cpuPerPod + "%</b>"
      ].join("<br>");
    }

    window.addEventListener("localechange", draw);
    window.addEventListener("resize", draw);
    setTimeout(draw, 0);
  };
})();
