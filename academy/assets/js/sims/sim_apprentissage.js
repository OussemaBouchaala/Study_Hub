/* Simulators for Techniques d'apprentissage avancees (apprentissage) */
(function () {
  var COL = { blue: "#0072B2", orange: "#E69F00", green: "#009E73", red: "#D55E00", sky: "#56B4E9", pink: "#CC79A7", olive: "#6A994E" };
  function L(en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; }
  function B(t) { return '<bdi dir="ltr">(' + t + ')</bdi>'; }
  function textColor(cv) { return getComputedStyle(cv).color || "#222"; }
  function f2(x, d) { return (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d); }
  function axes(g, x0, y0, x1, y1) { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0, y1); g.lineTo(x1, y1); g.stroke(); }

  var trRef = null;
  function SHTr(v) { return trRef ? trRef(v) : v.en; }
  function wrap(name) { var f = SHSims[name]; SHSims[name] = function (host, ctx) { trRef = ctx.tr; return f(host, ctx); }; }

  function frame(host, ctx, spec) {
    var state = {}, defaults = {};
    spec.controls.forEach(function (c) { state[c.k] = c.v; defaults[c.k] = c.v; });
    var root = ctx.el("div", { "class": "sim-apprentissage" });
    root.style.display = "grid"; root.style.gap = "10px";
    var ctrl = ctx.el("div");
    ctrl.style.display = "grid"; ctrl.style.gridTemplateColumns = "repeat(auto-fit,minmax(210px,1fr))"; ctrl.style.gap = "8px";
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
        Object.keys(p.set).forEach(function (k) { state[k] = p.set[k]; inputs[k].value = p.set[k]; });
        draw();
      });
      bar.appendChild(b); btns.push([b, p.label]);
    });
    var rb = ctx.el("button", { type: "button", "class": "btn" });
    rb.addEventListener("click", function () {
      Object.keys(defaults).forEach(function (k) { state[k] = defaults[k]; inputs[k].value = defaults[k]; });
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
      rb.innerHTML = ctx.tr(L("Reset", "Réinitialiser", "رجّع كيف ما كان (Réinitialiser)"));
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

  /* ---------- 1. Gradient Descent, Learning Rate & Batch/Epoch ---------- */
  SHSims.apprentissage_grad = function (host, ctx) {
    frame(host, ctx, {
      h: 320,
      controls: [
        { k: "lr", v: 0.18, min: 0.01, max: 1.15, step: 0.01, label: L("Learning rate (eta)", "Taux d'apprentissage (eta)", "خطوة التعلّم " + B("eta")), fmt: function (v) { return f2(v, 2); } },
        { k: "steps", v: 12, min: 1, max: 30, step: 1, label: L("Gradient steps", "Pas de gradient", "عدد الخطوات (Pas de gradient)") },
        { k: "N", v: 200, min: 50, max: 1000, step: 50, label: L("Dataset samples N", "Échantillons N", "عدد الأمثلة " + B("N")) },
        { k: "bs", v: 5, min: 5, max: 100, step: 5, label: L("Batch size", "Taille de batch", "حجم الدفعة " + B("Batch")) },
        { k: "ep", v: 1000, min: 10, max: 1000, step: 10, label: L("Epochs", "Époques", "عدد الدورات " + B("Epochs")) }
      ],
      presets: [
        { label: L("Normal: good convergence (eta=0.18)", "Normal : bonne convergence (eta=0,18)", "عادي: تقارب (convergence) باهي"), set: { lr: 0.18, steps: 12, N: 200, bs: 5, ep: 1000 } },
        { label: L("Edge: too slow (eta=0.02)", "Limite : trop lent (eta=0,02)", "حدّ (Limite): بطيء برشا"), set: { lr: 0.02, steps: 12, N: 200, bs: 5, ep: 1000 } },
        { label: L("Failure: diverges (eta=1.08)", "Défaillance : divergence (eta=1,08)", "انهيار: ينفجر " + B("eta=1.08")), set: { lr: 1.08, steps: 10, N: 200, bs: 5, ep: 1000 } }
      ],
      draw: function (g, w, h, s) {
        var x0 = 46, y0 = 18, x1 = w - 18, y1 = h - 32;
        axes(g, x0, y0, x1, y1);
        /* Quadratic loss L(w) = (w - 0)^2, w in [-4, 4] */
        var X = function (v) { return x0 + (x1 - x0) * (v + 4) / 8; };
        var Y = function (l) { return y1 - (y1 - y0) * Math.min(16, l) / 16; };
        g.strokeStyle = COL.blue; g.lineWidth = 2.2; g.beginPath();
        for (var i = 0; i <= 160; i++) {
          var v = -4 + 8 * i / 160, l = v * v;
          if (i === 0) g.moveTo(X(v), Y(l)); else g.lineTo(X(v), Y(l));
        }
        g.stroke(); g.lineWidth = 1;
        /* Trace gradient descent from w_init = -3.2 on L(w) = w^2 => grad = 2w => w <- w - lr * 2w */
        var cur = -3.2, pts = [{ w: cur, l: cur * cur }];
        var diverged = false;
        for (var k = 0; k < s.steps; k++) {
          cur = cur - s.lr * (2 * cur);
          if (Math.abs(cur) > 4.2) { diverged = true; pts.push({ w: cur > 0 ? 4 : -4, l: 16 }); break; }
          pts.push({ w: cur, l: cur * cur });
        }
        g.strokeStyle = diverged ? COL.red : COL.olive; g.lineWidth = 2;
        g.beginPath();
        pts.forEach(function (p, idx) { if (idx === 0) g.moveTo(X(p.w), Y(p.l)); else g.lineTo(X(p.w), Y(p.l)); });
        g.stroke(); g.lineWidth = 1;
        pts.forEach(function (p, idx) {
          g.fillStyle = idx === 0 ? COL.orange : (idx === pts.length - 1 ? (diverged ? COL.red : COL.green) : COL.olive);
          g.beginPath(); g.arc(X(p.w), Y(p.l), idx === pts.length - 1 ? 5.5 : 3.5, 0, 7); g.fill();
        });
        g.fillStyle = textColor(g.canvas);
        g.fillText("L(w) = w^2", x0 + 8, y0 + 14);
        g.fillText("w = 0 (min)", X(0) - 28, y1 + 16);
        g.fillText("-4", x0, y1 + 16); g.fillText("+4", x1 - 14, y1 + 16);

        var bpe = Math.ceil(s.N / s.bs), tot = bpe * s.ep;
        var last = pts[pts.length - 1];
        var status = diverged
          ? L("Diverged: step > 1 overshoots the bowl and grows!", "Divergence : le pas > 1 dépasse le minimum et explose !", "انفجار (Divergence): الخطوة (pas) كبيرة برشا، الخسارة (perte) تكبر عوض ما تصغار!")
          : (last.l < 0.05
            ? L("Converged cleanly near the minimum.", "Convergence propre près du minimum.", "تقارب (Convergence) باهي قريب من أدنى خسارة (minimum).")
            : L("Still descending: increase eta or steps.", "Descente encore lente : augmente eta ou les pas.", "مازال يهبط بشويّة: زيد في خطوة التعلّم (eta) ولا عدد الخطوات (pas)."));
        return { html: [
          SHTr(L("Final weight and loss", "Poids et perte finaux", "الوزن (Poids) والخسارة (perte) في الآخر")) + ": <b dir=\"ltr\">w = " + f2(last.w, 3) + ", L(w) = " + f2(last.l, 4) + "</b>",
          SHTr(L("Status", "État", "الحالة (État)")) + ": <b>" + SHTr(status) + "</b>",
          SHTr(L("Batches per epoch", "Batches par epoch", "عدد الدفعات (Batches) في الدورة (epoch)")) + ": <b dir=\"ltr\">" + s.N + " / " + s.bs + " = " + bpe + "</b>; " +
          SHTr(L("Total weight updates", "Mises à jour totales", "مجموع التحديثات (Mises à jour)")) + ": <b dir=\"ltr\">" + bpe + " x " + s.ep + " = " + tot + "</b>"
        ].join("<br>") };
      }
    });
  };

  /* ---------- 2. CNN Convolution & Pooling Volume Calculator ---------- */
  SHSims.apprentissage_cnn = function (host, ctx) {
    frame(host, ctx, {
      h: 320,
      controls: [
        { k: "W1", v: 28, min: 8, max: 224, step: 2, label: L("Input size W1 = H1", "Taille d'entrée W1 = H1", "حجم الصورة " + B("W1")) },
        { k: "D1", v: 3, min: 1, max: 64, step: 1, label: L("Input channels D1", "Canaux d'entrée D1", "عمق الدخل " + B("D1")) },
        { k: "K", v: 32, min: 1, max: 128, step: 1, label: L("Number of filters K", "Nombre de filtres K", "عدد الفلترات " + B("K")) },
        { k: "F", v: 3, min: 1, max: 7, step: 2, label: L("Kernel size F", "Taille de filtre F", "حجم الفلتر " + B("F")) },
        { k: "P", v: 1, min: 0, max: 4, step: 1, label: L("Zero padding P", "Zero padding P", "حشو الأصفار " + B("P")) },
        { k: "S", v: 1, min: 1, max: 4, step: 1, label: L("Stride S", "Pas (Stride) S", "خطوة الانزلاق " + B("S")) }
      ],
      presets: [
        { label: L("Normal: Same 3x3 (28x28x3)", "Normal : Same 3x3 (28x28x3)", "عادي: " + B("Same 3x3")), set: { W1: 28, D1: 3, K: 32, F: 3, P: 1, S: 1 } },
        { label: L("Edge: VGG-19 conv1 (224x224x3)", "Limite : VGG-19 conv1 (224x224x3)", "حدّ: " + B("VGG-19")), set: { W1: 224, D1: 3, K: 64, F: 3, P: 1, S: 1 } },
        { label: L("Failure: non-integer stride", "Défaillance : stride non entier", "خطأ (Défaillance): قسمة غير صحيحة (stride non entier)"), set: { W1: 28, D1: 3, K: 16, F: 5, P: 0, S: 3 } }
      ],
      draw: function (g, w, h, s) {
        var raw = (s.W1 - s.F + 2 * s.P) / s.S + 1;
        var valid = raw > 0 && Math.abs(raw - Math.round(raw)) < 1e-6;
        var W2 = Math.floor(raw);
        var Wpool = valid ? Math.floor((W2 - 2) / 2 + 1) : 0;
        var weightsPerFilter = s.F * s.F * s.D1;
        var totalWeights = weightsPerFilter * s.K;
        var totalWithBias = totalWeights + s.K;

        /* Draw 3 blocks: Input -> Conv Output -> MaxPool 2x2 */
        function drawBox(cx, cy, bw, bh, depth, col, title, dim) {
          var off = Math.min(24, Math.max(6, Math.round(Math.log2(depth + 1) * 4)));
          g.fillStyle = col; g.globalAlpha = 0.22;
          g.fillRect(cx + off, cy - off, bw, bh);
          g.globalAlpha = 0.45;
          g.fillRect(cx, cy, bw, bh);
          g.globalAlpha = 1; g.strokeStyle = col; g.lineWidth = 2;
          g.strokeRect(cx, cy, bw, bh);
          g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + off, cy - off);
          g.moveTo(cx + bw, cy); g.lineTo(cx + bw + off, cy - off);
          g.moveTo(cx + bw, cy + bh); g.lineTo(cx + bw + off, cy + bh - off);
          g.stroke(); g.lineWidth = 1;
          g.fillStyle = textColor(g.canvas);
          g.fillText(title, cx, cy + bh + 18);
          g.fillText(dim, cx, cy + bh + 34);
        }
        var sc = function (sz) { return Math.max(36, Math.min(115, 28 + Math.sqrt(Math.max(1, sz)) * 6)); };
        var b1 = sc(s.W1), b2 = valid ? sc(W2) : 44, b3 = valid ? sc(Wpool) : 34;
        var xA = 36, xB = Math.round(w * 0.40), xC = Math.round(w * 0.74);
        drawBox(xA, 100, b1, b1, s.D1, COL.blue, "Input", s.W1 + " x " + s.W1 + " x " + s.D1);
        drawBox(xB, 100, b2, b2, s.K, valid ? COL.olive : COL.red, "After Conv", valid ? (W2 + " x " + W2 + " x " + s.K) : "INVALID (" + f2(raw, 2) + ")");
        if (valid && Wpool >= 1) drawBox(xC, 115, b3, b3, s.K, COL.orange, "After Pool (2,2)", Wpool + " x " + Wpool + " x " + s.K);

        /* Connectors */
        g.strokeStyle = textColor(g.canvas); g.lineWidth = 1.5;
        g.beginPath(); g.moveTo(xA + b1 + 26, 145); g.lineTo(xB - 10, 145); g.stroke();
        g.fillText("Conv " + s.F + "x" + s.F + " (P=" + s.P + ",S=" + s.S + ")", xA + b1 + 12, 134);
        if (valid && Wpool >= 1) {
          g.beginPath(); g.moveTo(xB + b2 + 26, 145); g.lineTo(xC - 10, 145); g.stroke();
          g.fillText("MaxPool 2x2", xB + b2 + 16, 134);
        }

        var padNote = (s.S === 1 && s.P === (s.F - 1) / 2)
          ? L("Same padding: spatial size preserved (W2 = W1).", "Same padding : taille spatiale préservée (W2 = W1).", "حشو متساوي: حجم الصورة (taille spatiale) بقى نفسو.")
          : (s.P === 0 ? L("Valid padding (no zeros added).", "Valid padding (aucun zéro ajouté).", "من غير حشو أصفار (Valid padding).") : L("Custom padding P = " + s.P + ".", "Padding personnalisé P = " + s.P + ".", "حشو مخصّص " + B("P = " + s.P) + "."));

        return { html: [
          SHTr(L("Conv output formula", "Formule de sortie Conv", "قانون حجم الخرج (Formule de sortie Conv)")) + ": <b dir=\"ltr\">W2 = (" + s.W1 + " - " + s.F + " + 2*" + s.P + ") / " + s.S + " + 1 = " + f2(raw, 2) + "</b>",
          valid ? SHTr(padNote) : "<b style=\"color:#D55E00\">" + SHTr(L("Warning: (W1 - F + 2P) is not divisible by S!", "Attention : (W1 - F + 2P) n'est pas divisible par S !", "ردّ بالك: القسمة على الخطوة (stride) موش عدد صحيح!")) + "</b>",
          SHTr(L("Weights per filter", "Poids par filtre", "الأوزان (Poids) لكل فلتر")) + ": <b dir=\"ltr\">" + s.F + " x " + s.F + " x " + s.D1 + " = " + weightsPerFilter + "</b>; " +
          SHTr(L("Total Conv weights", "Total poids Conv", "مجموع الأوزان (Total poids Conv)")) + ": <b dir=\"ltr\">" + totalWeights + "</b> (" + SHTr(L("with K biases", "avec K biais", "مع الانحيازات (biais)")) + ": <b dir=\"ltr\">" + totalWithBias + "</b>)",
          valid ? (SHTr(L("After 2x2 MaxPool (S=2)", "Après MaxPool 2x2 (S=2)", "بعد " + B("MaxPool 2x2"))) + ": <b dir=\"ltr\">" + Wpool + " x " + Wpool + " x " + s.K + "</b> (0 " + SHTr(L("learnable parameters", "paramètres apprenables", "معاملات تتعلّم (paramètres apprenables)")) + ")") : ""
        ].filter(Boolean).join("<br>") };
      }
    });
  };

  /* ---------- 3. Rate-Distortion, Quantization Bitwidth & VAE KL ---------- */
  SHSims.apprentissage_rd = function (host, ctx) {
    frame(host, ctx, {
      h: 320,
      controls: [
        { k: "bits", v: 4, min: 1, max: 8, step: 1, label: L("Activation bitwidth a (bits)", "Bitwidth d'activation a (bits)", "دقّة التكميم " + B("a bits")) },
        { k: "mu", v: 0.6, min: -2.5, max: 2.5, step: 0.1, label: L("VAE latent mean (mu)", "Moyenne latente VAE (mu)", "متوسّط الفضاء الكامن " + B("mu")), fmt: function (v) { return f2(v, 1); } },
        { k: "sig", v: 0.8, min: 0.2, max: 2.2, step: 0.1, label: L("VAE latent std (sigma)", "Écart-type latent VAE (sigma)", "الانحراف المعياري " + B("sigma")), fmt: function (v) { return f2(v, 1); } }
      ],
      presets: [
        { label: L("Normal: 4-bit + near N(0,1)", "Normal : 4 bits + proche N(0,1)", "عادي: 4 بت وقريب من " + B("N(0,1)")), set: { bits: 4, mu: 0.6, sig: 0.8 } },
        { label: L("Edge: 1-bit high compression", "Limite : 1 bit forte compression", "حدّ (Limite): ضغط قوي (forte compression) 1 بت"), set: { bits: 1, mu: 0.0, sig: 1.0 } },
        { label: L("Failure: unregularized latent", "Défaillance : latent non régularisé", "انهيار (Défaillance): فضاء كامن (latent) بعيد"), set: { bits: 6, mu: 2.2, sig: 0.2 } }
      ],
      draw: function (g, w, h, s) {
        /* Left half: Gaussian N(0,1) vs q(z|x)=N(mu, sig^2). Right half: Bitwidth vs PSNR curve */
        var mid = Math.round(w * 0.52);
        var x0 = 36, y0 = 22, x1 = mid - 18, y1 = h - 34;
        axes(g, x0, y0, x1, y1);
        var X = function (z) { return x0 + (x1 - x0) * (z + 4.5) / 9; };
        var Y = function (p) { return y1 - (y1 - y0) * Math.min(1.2, p) / 1.2; };
        function gauss(z, m, sd) { return Math.exp(-0.5 * Math.pow((z - m) / sd, 2)) / (sd * Math.sqrt(2 * Math.PI)); }
        function plotG(m, sd, col) {
          g.strokeStyle = col; g.lineWidth = 2.2; g.beginPath();
          for (var i = 0; i <= 140; i++) {
            var z = -4.5 + 9 * i / 140, p = gauss(z, m, sd);
            if (i === 0) g.moveTo(X(z), Y(p)); else g.lineTo(X(z), Y(p));
          }
          g.stroke(); g.lineWidth = 1;
        }
        plotG(0, 1, COL.blue);
        plotG(s.mu, s.sig, COL.orange);
        g.fillStyle = COL.blue; g.fillText("p(z) = N(0,1)", x0 + 6, y0 + 14);
        g.fillStyle = COL.orange; g.fillText("q(z|x) = N(mu,sigma^2)", x0 + 6, y0 + 30);

        /* Right half: R-D curve (bitwidth 1..8 -> synthetic PSNR = 22 + 3.2*a) */
        var rx0 = mid + 34, ry0 = 22, rx1 = w - 16, ry1 = h - 34;
        axes(g, rx0, ry0, rx1, ry1);
        var RX = function (a) { return rx0 + (rx1 - rx0) * (a - 1) / 7; };
        var RY = function (psnr) { return ry1 - (ry1 - ry0) * (psnr - 20) / 30; };
        g.strokeStyle = COL.olive; g.lineWidth = 2.2; g.beginPath();
        for (var a = 1; a <= 8; a++) {
          var ps = 22 + 3.1 * a;
          if (a === 1) g.moveTo(RX(a), RY(ps)); else g.lineTo(RX(a), RY(ps));
        }
        g.stroke(); g.lineWidth = 1;
        var curPsnr = 22 + 3.1 * s.bits;
        var curLevels = Math.pow(2, s.bits);
        g.fillStyle = COL.red; g.beginPath(); g.arc(RX(s.bits), RY(curPsnr), 5.5, 0, 7); g.fill();
        g.fillStyle = textColor(g.canvas);
        g.fillText("PSNR (dB) vs bitwidth a", rx0 + 6, ry0 + 14);
        g.fillText("1 bit", rx0, ry1 + 16); g.fillText("8 bits", rx1 - 28, ry1 + 16);

        /* Closed-form KL(N(mu, sig^2) || N(0, 1)) = 0.5 * (mu^2 + sig^2 - ln(sig^2) - 1) */
        var kl = 0.5 * (s.mu * s.mu + s.sig * s.sig - Math.log(s.sig * s.sig) - 1);
        var mse = Math.pow(255, 2) / Math.pow(10, curPsnr / 10);
        return { html: [
          SHTr(L("KL divergence KL(q || N(0,1))", "Divergence KL(q || N(0,1))", "تباعد " + B("KL"))) + ": <b dir=\"ltr\">" + f2(kl, 4) + " nats</b> (" + SHTr(kl < 0.01 ? L("exact match!", "accord exact !", "تطابق تام (accord exact)!") : L("pushes q(z|x) toward N(0,1)", "pousse q(z|x) vers N(0,1)", "يدزّ التوزيع نحو التوزيع المعياري (N(0,1)")) + ")",
          SHTr(L("Quantization levels (2^a)", "Niveaux de quantification (2^a)", "مستويات التكميم (Niveaux de quantification)")) + ": <b dir=\"ltr\">2^" + s.bits + " = " + curLevels + "</b>; " +
          SHTr(L("Illustrative PSNR / MSE", "PSNR / MSE illustratifs", "تقدير " + B("PSNR / MSE"))) + ": <b dir=\"ltr\">" + f2(curPsnr, 1) + " dB (MSE = " + f2(mse, 1) + ")</b>"
        ].join("<br>") };
      }
    });
  };

  ["apprentissage_grad", "apprentissage_cnn", "apprentissage_rd"].forEach(wrap);
})();
