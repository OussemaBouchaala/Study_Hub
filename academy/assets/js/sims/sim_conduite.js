/* Simulators for "Conduite du changement" - classic script, no network, no modules. */
(function () {
  var C = { blue: "#0072B2", orange: "#E69F00", green: "#009E73", verm: "#D55E00", sky: "#56B4E9", purple: "#CC79A7", yellow: "#F0E442", grey: "#888" };
  var NS = "http://www.w3.org/2000/svg";
  function L(en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; }
  function sv(tag, attrs) { var e = document.createElementNS(NS, tag); for (var k in attrs) if (attrs.hasOwnProperty(k)) e.setAttribute(k, attrs[k]); return e; }
  function btn(ctx, label, primary) { var b = ctx.el("button", { "class": "btn" + (primary ? " primary" : ""), type: "button" }); b.textContent = ctx.tr(label); b._lab = label; return b; }
  function onLocale(fn) { window.addEventListener("localechange", fn); }

  /* ------------------------------------------------------------------ */
  /* 1. Kubler-Ross change curve explorer                                */
  /* ------------------------------------------------------------------ */
  var PHASES = [
    { to: 12, name: L("Shock / denial", "Choc / déni", "صدمة (Choc) / إنكار (déni)"), stage: L("1. Shock", "1. Choc", "1. الصدمة (Choc)"), role: L("INFORM: explain clearly, repeat, be available", "INFORMER : expliquer clairement, répéter, être disponible", "يعلم (INFORMER): يفسّر بوضوح، يعاود، يكون موجود"), col: C.sky },
    { to: 28, name: L("Anger / fear", "Colère / peur", "غضب (Colère) / خوف (peur)"), stage: L("1. Shock", "1. Choc", "1. الصدمة (Choc)"), role: L("INFORM and listen: let emotions out, do not argue back", "INFORMER et écouter : laisser s'exprimer, ne pas contre-argumenter", "يعلم (INFORMER) ويسمع: يخلّي المشاعر تخرج، ما يتجادلش"), col: C.verm },
    { to: 42, name: L("Bargaining / negotiation", "Marchandage / négociation", "مساومة (Marchandage) / تفاوض (négociation)"), stage: L("2. Questioning", "2. Remise en question", "2. المراجعة (Remise en question)"), role: L("GUIDE: clarify what is negotiable and what is not", "GUIDER : clarifier ce qui est négociable et ce qui ne l'est pas", "يوجّه (GUIDER): يوضّح شنوّة ينجم يتناقش وشنوّة لا"), col: C.orange },
    { to: 58, name: L("Sadness / depression (the dip)", "Tristesse / dépression (le creux)", "حزن (Tristesse) / إحباط (القاع (creux))"), stage: L("2. Questioning", "2. Remise en question", "2. المراجعة (Remise en question)"), role: L("GUIDE: support, train, set small achievable goals", "GUIDER : soutenir, former, fixer de petits objectifs atteignables", "يوجّه (GUIDER): يساند، يكوّن، يحطّ أهداف صغيرة ممكنة"), col: C.purple },
    { to: 78, name: L("Acceptance / discovering meaning", "Acceptation / découverte du sens", "قبول (Acceptation) / اكتشاف المعنى (découverte du sens)"), stage: L("3. Remobilisation", "3. Remobilisation", "3. إعادة التعبئة (Remobilisation)"), role: L("ENCOURAGE: celebrate first successes, give autonomy", "ENCOURAGER : célébrer les premiers succès, donner de l'autonomie", "يشجّع (ENCOURAGER): يحتفل بالنجاحات الأولى، يعطي استقلالية"), col: C.blue },
    { to: 101, name: L("Commitment / action", "Engagement / action", "التزام (Engagement) / فعل (action)"), stage: L("4. Commitment", "4. Engagement", "4. الالتزام (Engagement)"), role: L("RECOGNISE: reward, make the new way the norm", "RECONNAÎTRE : valoriser, faire du nouveau la norme", "يعترف (RECONNAÎTRE): يثمّن، يرجّع الجديد هو العادي"), col: C.green }
  ];
  function morale(t, acc) {
    /* t in 0..100; acc in 0..1 (accompaniment quality). Returns 0..100 */
    var depth = 55 - 30 * acc, centre = 45 - 8 * acc, width = 18 - 4 * acc;
    var end = 70 + 25 * acc;
    var base = 62 + (end - 62) * (1 / (1 + Math.exp(-(t - (60 - 10 * acc)) / 7)));
    var shock = t < 6 ? 8 * (t / 6) : 8 * Math.max(0, 1 - (t - 6) / 10);
    return Math.max(2, Math.min(98, base + shock - depth * Math.exp(-Math.pow((t - centre) / width, 2))));
  }
  SHSims["conduite_curve"] = function (host, ctx) {
    var st = { t: 0, acc: 0.3 };
    var W = 600, H = 260, X0 = 40, Y0 = 20, PW = 540, PH = 200;
    var svg = sv("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": "curve" });
    svg.style.inlineSize = "100%";
    svg.appendChild(sv("rect", { x: X0, y: Y0, width: PW, height: PH, fill: "none", stroke: "#bbb" }));
    var bands = sv("g", {}); svg.appendChild(bands);
    var pathNo = sv("path", { fill: "none", stroke: C.grey, "stroke-width": 2, "stroke-dasharray": "6 5" });
    var path = sv("path", { fill: "none", stroke: C.purple, "stroke-width": 4 });
    svg.appendChild(pathNo); svg.appendChild(path);
    var dot = sv("circle", { r: 9, fill: C.verm, stroke: "#fff", "stroke-width": 3 }); svg.appendChild(dot);
    var yl = sv("text", { x: 14, y: Y0 + PH / 2, "font-size": 12, fill: "#666", transform: "rotate(-90 14 " + (Y0 + PH / 2) + ")", "text-anchor": "middle" }); svg.appendChild(yl);
    var xl = sv("text", { x: X0 + PW / 2, y: H - 6, "font-size": 12, fill: "#666", "text-anchor": "middle" }); svg.appendChild(xl);
    function px(t) { return X0 + PW * t / 100; }
    function py(m) { return Y0 + PH - PH * m / 100; }
    function curve(acc) { var d = ""; for (var t = 0; t <= 100; t += 1) d += (t ? "L" : "M") + px(t).toFixed(1) + "," + py(morale(t, acc)).toFixed(1); return d; }
    var prev = 0;
    PHASES.forEach(function (p) { bands.appendChild(sv("rect", { x: px(prev), y: Y0, width: px(Math.min(p.to, 100)) - px(prev), height: PH, fill: p.col, opacity: 0.08 })); prev = p.to; });

    var ctl = ctx.el("div", { "class": "sim-controls", style: "display:flex;flex-wrap:wrap;gap:1rem;align-items:center;margin-block:.6rem" });
    var lt = ctx.el("label"); var rt = ctx.el("input", { type: "range", min: 0, max: 100, step: 1, value: 0 }); var ltt = ctx.el("span");
    lt.appendChild(ltt); lt.appendChild(rt);
    var la = ctx.el("label"); var ra = ctx.el("input", { type: "range", min: 0, max: 100, step: 5, value: 30 }); var lat = ctx.el("span");
    la.appendChild(lat); la.appendChild(ra);
    var pA = btn(ctx, L("Brutal announcement", "Annonce brutale", "إعلان مفاجئ"));
    var pB = btn(ctx, L("Well accompanied", "Bien accompagné", "مرافقة باهية"));
    var rs = btn(ctx, L("Reset", "Réinitialiser", "نعاود من الأوّل"));
    [lt, la, pA, pB, rs].forEach(function (x) { ctl.appendChild(x); });
    var out = ctx.el("div", { "class": "card", "aria-live": "polite", style: "margin-block:.4rem" });
    host.appendChild(svg); host.appendChild(ctl); host.appendChild(out);

    function draw() {
      path.setAttribute("d", curve(st.acc));
      pathNo.setAttribute("d", curve(0));
      var m = morale(st.t, st.acc);
      dot.setAttribute("cx", px(st.t)); dot.setAttribute("cy", py(m));
      var ph = PHASES[0]; for (var i = 0; i < PHASES.length; i++) { if (st.t < PHASES[i].to) { ph = PHASES[i]; break; } }
      var minM = 100; for (var t = 0; t <= 100; t++) minM = Math.min(minM, morale(t, st.acc));
      ltt.textContent = ctx.tr(L("Time since announcement: ", "Temps depuis l'annonce : ", "الوقت من الإعلان: ")) + st.t + " % ";
      lat.textContent = ctx.tr(L("Quality of accompaniment: ", "Qualité de l'accompagnement : ", "جودة المرافقة: ")) + Math.round(st.acc * 100) + " % ";
      yl.textContent = ctx.tr(L("energy / morale", "énergie / moral", "الطاقة / المعنويات"));
      xl.textContent = ctx.tr(L("time", "temps", "الوقت"));
      pA.textContent = ctx.tr(pA._lab); pB.textContent = ctx.tr(pB._lab); rs.textContent = ctx.tr(rs._lab);
      out.innerHTML = "<b>" + ctx.tr(ph.stage) + "</b>: " + ctx.tr(ph.name) + "<br>" +
        ctx.tr(L("Manager's role", "Rôle du manager", "دور المدير")) + ": <b>" + ctx.tr(ph.role) + "</b><br>" +
        ctx.tr(L("Morale now", "Moral actuel", "المعنويات توّا")) + ": " + Math.round(m) + " / 100. " +
        ctx.tr(L("Deepest point of the dip", "Point le plus bas du creux", "أعمق نقطة في القاع (creux)")) + ": " + Math.round(minM) + " / 100. " +
        ctx.tr(L("Dashed grey line: the same change with no accompaniment.", "Ligne grise pointillée : le même changement sans accompagnement.", "الخط الرمادي المتقطّع: نفس التغيير بلا مرافقة."));
    }
    rt.addEventListener("input", function () { st.t = +rt.value; draw(); });
    ra.addEventListener("input", function () { st.acc = +ra.value / 100; draw(); });
    pA.onclick = function () { st.acc = 0; ra.value = 0; st.t = 45; rt.value = 45; draw(); };
    pB.onclick = function () { st.acc = 0.9; ra.value = 90; st.t = 45; rt.value = 45; draw(); };
    rs.onclick = function () { st.acc = 0.3; ra.value = 30; st.t = 0; rt.value = 0; draw(); };
    onLocale(draw); draw();
  };

  /* ------------------------------------------------------------------ */
  /* 2. Stakeholder map (attitude x influence), drag the actors         */
  /* ------------------------------------------------------------------ */
  var ACTORS_DEFAULT = [
    { id: "dg", name: L("General management", "Direction générale", "الإدارة العامّة (Direction générale)"), x: 0.85, y: 0.9 },
    { id: "rh", name: L("HR", "RH", "الموارد البشرية (RH)"), x: 0.75, y: 0.55 },
    { id: "mp", name: L("Front-line managers", "Managers de proximité", "المديرين القريبين (Managers de proximité)"), x: 0.45, y: 0.75 },
    { id: "tl", name: L("Tech leads / seniors", "Tech leads / seniors", "التقنيين الكبار (Tech leads / seniors)"), x: 0.5, y: 0.6 },
    { id: "op", name: L("Operational teams", "Équipes opérationnelles", "الفرق الميدانية (Équipes opérationnelles)"), x: 0.2, y: 0.35 },
    { id: "sy", name: L("Union", "Syndicat", "النقابة (Syndicat)"), x: 0.15, y: 0.8 }
  ];
  SHSims["conduite_matrix"] = function (host, ctx) {
    var actors = JSON.parse(JSON.stringify(ctx.params.actors || ACTORS_DEFAULT));
    var init = JSON.parse(JSON.stringify(actors));
    var W = 600, H = 380, X0 = 50, Y0 = 20, PW = 530, PH = 320;
    var svg = sv("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": "stakeholder map" });
    svg.style.inlineSize = "100%"; svg.style.touchAction = "none";
    var zones = [[0, C.verm], [1 / 3, C.grey], [2 / 3, C.green]];
    zones.forEach(function (z) { svg.appendChild(sv("rect", { x: X0 + PW * z[0], y: Y0, width: PW / 3, height: PH, fill: z[1], opacity: 0.1 })); });
    svg.appendChild(sv("line", { x1: X0, y1: Y0 + PH / 2, x2: X0 + PW, y2: Y0 + PH / 2, stroke: "#aaa", "stroke-dasharray": "5 5" }));
    svg.appendChild(sv("rect", { x: X0, y: Y0, width: PW, height: PH, fill: "none", stroke: "#999" }));
    var labs = []; function lab(x, y, l, extra) { var t = sv("text", extra || { x: x, y: y, "font-size": 13, fill: "#444", "text-anchor": "middle" }); t._l = l; svg.appendChild(t); labs.push(t); return t; }
    lab(X0 + PW / 6, Y0 + 16, L("Opponents", "Opposants", "معارضين (Opposants)"));
    lab(X0 + PW / 2, Y0 + 16, L("Neutrals", "Neutres", "محايدين (Neutres)"));
    lab(X0 + 5 * PW / 6, Y0 + 16, L("Allies", "Alliés", "حلفاء (Alliés)"));
    lab(X0 + PW / 2, H - 12, L("attitude towards the change", "attitude face au changement", "الموقف من التغيير"));
    lab(0, 0, L("influence", "influence", "التأثير"), { x: 16, y: Y0 + PH / 2, "font-size": 13, fill: "#444", "text-anchor": "middle", transform: "rotate(-90 16 " + (Y0 + PH / 2) + ")" });
    var gTok = sv("g", {}); svg.appendChild(gTok);
    var cols = [C.blue, C.orange, C.purple, C.green, C.verm, C.sky, C.yellow];
    var toks = actors.map(function (a, i) {
      var g = sv("g", { tabindex: 0, style: "cursor:grab" });
      var c = sv("circle", { r: 14, fill: cols[i % cols.length], stroke: "#fff", "stroke-width": 2 });
      var tx = sv("text", { "font-size": 12, fill: "#222", "text-anchor": "middle" });
      g.appendChild(c); g.appendChild(tx); gTok.appendChild(g);
      g._a = a; g._c = c; g._t = tx; return g;
    });
    var out = ctx.el("div", { "class": "card", "aria-live": "polite" });
    var ctl = ctx.el("div", { style: "display:flex;flex-wrap:wrap;gap:.6rem;margin-block:.6rem" });
    var rs = btn(ctx, L("Reset", "Réinitialiser", "نعاود من الأوّل")); ctl.appendChild(rs);
    var hint = ctx.el("p", { "class": "page-sub", style: "font-size:.9rem" });
    host.appendChild(hint); host.appendChild(svg); host.appendChild(ctl); host.appendChild(out);
    function zoneOf(a) { return a.x < 1 / 3 ? 0 : (a.x < 2 / 3 ? 1 : 2); }
    var STRAT = [
      L("containment strategy: try to understand their motivations, listen to their criticism and convince them when possible", "stratégie de contention : essayer de comprendre leurs motivations, écouter leurs critiques et les convaincre (quand c'est possible)", "استراتيجية احتواء (stratégie de contention): نحاولو نفهمو دوافعهم، نسمعو انتقاداتهم ونقنعوهم كي ينجم"),
      L("engagement strategy: try to convince them by bringing them value and answering their questions (workshops, pilot groups)", "stratégie d'engagement : tenter de les convaincre en leur apportant de la valeur et en répondant à leurs questions (ateliers, groupes pilotes)", "استراتيجية إشراك (stratégie d'engagement): نحاولو نقنعوهم بإنّا نجيبولهم قيمة ونجاوبو على أسئلتهم (ورشات، مجموعات تجريبية (groupes pilotes))"),
      L("extension strategy: support and value their commitment, make them relays and ambassadors", "stratégie d'extension : soutenir et valoriser leur engagement, en faire des relais et ambassadeurs", "استراتيجية توسيع (stratégie d'extension): نساندو ونثمّنو التزامهم، نرجّعوهم نواقل (relais) وسفراء (ambassadeurs)")
    ];
    function draw() {
      toks.forEach(function (g) {
        var a = g._a, cx = X0 + a.x * PW, cy = Y0 + (1 - a.y) * PH;
        g._c.setAttribute("cx", cx); g._c.setAttribute("cy", cy);
        g._t.setAttribute("x", cx); g._t.setAttribute("y", cy - 19); g._t.textContent = ctx.tr(a.name);
      });
      labs.forEach(function (t) { t.textContent = ctx.tr(t._l); });
      rs.textContent = ctx.tr(rs._lab);
      hint.textContent = ctx.tr(L("Drag each actor to where you think they stand (keyboard: focus a dot and use the arrow keys). The strategy updates live.", "Faites glisser chaque acteur à sa place (clavier : sélectionnez un point et utilisez les flèches). La stratégie se met à jour en direct.", "جرّ كل فاعل للبلاصة اللي تظنّها متاعو (بالكلافيي: اختار النقطة واستعمل الأسهم). الاستراتيجية تتبدّل مباشرة."));
      var html = "<ul>";
      actors.slice().sort(function (p, q) { return q.y - p.y; }).forEach(function (a) {
        var z = zoneOf(a), hi = a.y >= 0.5;
        html += "<li><b>" + ctx.tr(a.name) + "</b> (" + ctx.tr(hi ? L("high influence", "forte influence", "تأثير كبير") : L("low influence", "faible influence", "تأثير صغير")) + "): " + ctx.tr(STRAT[z]) +
          (hi && z === 0 ? " <b>" + ctx.tr(L("Priority: a blocking risk.", "Priorité : risque de blocage.", "أولوية: خطر تعطيل.")) + "</b>" : "") +
          (hi && z === 1 ? " <b>" + ctx.tr(L("Priority: they can swing the project.", "Priorité : ils peuvent faire basculer le projet.", "أولوية: ينجمو يقلبو المشروع.")) + "</b>" : "") + "</li>";
      });
      out.innerHTML = html + "</ul>";
    }
    var drag = null;
    function toLocal(ev) { var r = svg.getBoundingClientRect(); return { x: (ev.clientX - r.x) * W / r.width, y: (ev.clientY - r.y) * H / r.height }; }
    toks.forEach(function (g) {
      g.addEventListener("pointerdown", function (ev) { drag = g; try { svg.setPointerCapture(ev.pointerId); } catch (e) {} ev.preventDefault(); });
      g.addEventListener("keydown", function (ev) {
        var a = g._a, d = 0.04, k = ev.key;
        if (k === "ArrowUp") a.y = Math.min(1, a.y + d); else if (k === "ArrowDown") a.y = Math.max(0, a.y - d);
        else if (k === "ArrowRight") a.x = Math.min(1, a.x + d); else if (k === "ArrowLeft") a.x = Math.max(0, a.x - d); else return;
        ev.preventDefault(); draw();
      });
    });
    svg.addEventListener("pointermove", function (ev) {
      if (!drag) return; var p = toLocal(ev);
      drag._a.x = Math.max(0.02, Math.min(0.98, (p.x - X0) / PW)); drag._a.y = Math.max(0.02, Math.min(0.98, 1 - (p.y - Y0) / PH)); draw();
    });
    svg.addEventListener("pointerup", function () { drag = null; });
    rs.onclick = function () { actors.forEach(function (a, i) { a.x = init[i].x; a.y = init[i].y; }); draw(); };
    onLocale(draw); draw();
  };

  /* ------------------------------------------------------------------ */
  /* 3. Kotter ordering game                                             */
  /* ------------------------------------------------------------------ */
  var KOTTER = [
    L("Create a sense of urgency", "Créer un sentiment d'urgence", "نخلقو إحساس بالاستعجال (sentiment d'urgence)"),
    L("Build a guiding coalition", "Former une coalition", "نكوّنو تحالف قيادة (coalition)"),
    L("Develop a vision and strategy", "Développer une vision et une stratégie", "نبنيو رؤية (vision) واستراتيجية"),
    L("Communicate the vision", "Communiquer la vision", "نوصلو الرؤية (vision)"),
    L("Empower action, remove obstacles (irritants)", "Inciter à l'action, lever les obstacles (irritants)", "نحرّكو الفعل ونحيّو العوائق (obstacles)"),
    L("Generate quick wins", "Générer des victoires rapides", "نحقّقو انتصارات سريعة (victoires rapides)"),
    L("Consolidate gains, produce more change", "Consolider les gains, poursuivre le changement", "نثبّتو المكاسب (Consolider les gains) ونكمّلو"),
    L("Anchor the change in the culture", "Ancrer le changement dans la culture", "نرسّخو التغيير (Ancrer le changement) في الثقافة")
  ];
  SHSims["conduite_kotter"] = function (host, ctx) {
    var order = [];
    function shuffle() { order = [0, 1, 2, 3, 4, 5, 6, 7]; for (var i = 7; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = order[i]; order[i] = order[j]; order[j] = t; } if (order.join() === "0,1,2,3,4,5,6,7") shuffle(); }
    shuffle();
    var checked = false;
    var hint = ctx.el("p", { "class": "page-sub", style: "font-size:.9rem" });
    var list = ctx.el("ol", { style: "padding-inline-start:1.6rem" });
    var ctl = ctx.el("div", { style: "display:flex;flex-wrap:wrap;gap:.6rem;margin-block:.6rem" });
    var bC = btn(ctx, L("Check my order", "Vérifier mon ordre", "ثبّت الترتيب متاعي"), true), bS = btn(ctx, L("Shuffle", "Mélanger", "خلّط")), bA = btn(ctx, L("Show the answer", "Voir la réponse", "ورّيني الجواب"));
    [bC, bS, bA].forEach(function (b) { ctl.appendChild(b); });
    var out = ctx.el("div", { "class": "card", "aria-live": "polite" });
    host.appendChild(hint); host.appendChild(list); host.appendChild(ctl); host.appendChild(out);
    function move(i, d) { var j = i + d; if (j < 0 || j > 7) return; var t = order[i]; order[i] = order[j]; order[j] = t; checked = false; draw(); }
    function draw() {
      hint.textContent = ctx.tr(L("Put Kotter's eight steps in the right order with the up and down buttons, then check.", "Remettez les huit étapes de Kotter dans l'ordre avec les boutons haut et bas, puis vérifiez.", "رتّب الثمنية مراحل متاع كوتر (Kotter) بالبوتونات فوق ولوطا، ومن بعد ثبّت."));
      [bC, bS, bA].forEach(function (b) { b.textContent = ctx.tr(b._lab); });
      list.innerHTML = "";
      order.forEach(function (k, i) {
        var li = ctx.el("li", { style: "margin-block:.35rem;display:flex;gap:.5rem;align-items:center" });
        var ok = checked && k === i;
        var tag = ctx.el("span", { style: "flex:1;padding:.35rem .6rem;border-radius:8px;border:2px solid " + (checked ? (ok ? C.green : C.verm) : "#ccc") });
        tag.textContent = ctx.tr(KOTTER[k]);
        var up = ctx.el("button", { "class": "btn", type: "button", "aria-label": "up" }); up.textContent = "+";
        var dn = ctx.el("button", { "class": "btn", type: "button", "aria-label": "down" }); dn.textContent = "-";
        up.onclick = function () { move(i, -1); }; dn.onclick = function () { move(i, 1); };
        li.appendChild(tag); li.appendChild(up); li.appendChild(dn); list.appendChild(li);
      });
      if (checked) {
        var good = 0; order.forEach(function (k, i) { if (k === i) good++; });
        out.innerHTML = "<b>" + good + " / 8</b> " + ctx.tr(good === 8 ? L("Perfect. Remember the three blocks: climate for change (1-3), engage the organisation (4-6), implement and sustain (7-8).", "Parfait. Retenez les trois blocs : créer le climat (1-3), engager l'organisation (4-6), mettre en œuvre et pérenniser (7-8).", "ممتاز. تفكّر الثلاثة بلوكات: نخلقو المناخ (1-3)، نحرّكو الشركة (4-6)، نطبّقو (mettre en œuvre) ونرسّخو (7-8).") :
          L("Green steps are in place. Tip: urgency always comes first, anchoring always last, and quick wins come after the vision is communicated.", "Les étapes vertes sont bien placées. Astuce : l'urgence toujours en premier, l'ancrage toujours en dernier, et les victoires rapides après la communication de la vision.", "المراحل الخضراء في بلاصتها. نصيحة: الاستعجال (urgence) ديما الأوّل، الترسيخ (ancrage) ديما الأخير، والانتصارات السريعة (victoires rapides) بعد ما نوصلو الرؤية (communication de la vision)."));
      } else out.textContent = ctx.tr(L("Not checked yet.", "Pas encore vérifié.", "مازال ما ثبّتتش."));
    }
    bC.onclick = function () { checked = true; draw(); };
    bS.onclick = function () { shuffle(); checked = false; draw(); };
    bA.onclick = function () { order = [0, 1, 2, 3, 4, 5, 6, 7]; checked = true; draw(); };
    onLocale(draw); draw();
  };

  /* ------------------------------------------------------------------ */
  /* 4. ADKAR barrier-point diagnosis                                    */
  /* ------------------------------------------------------------------ */
  var ADK = [
    { k: "A", n: L("Awareness of the need", "Awareness : conscience de la nécessité", "الوعي (Awareness) بالحاجة"), act: L("Explain the why: data, risks of not changing, the burning platform.", "Expliquer le pourquoi : données, risques de ne pas changer, plateforme en feu.", "نفسّرو العلاش: أرقام، مخاطر إذا ما نبدّلوش.") },
    { k: "D", n: L("Desire to take part", "Desire : désir de participer et soutenir", "الرغبة (Desire) في المشاركة"), act: L("Show personal benefits (what's in it for me), involve, listen to fears, use respected relays.", "Montrer les bénéfices individuels, impliquer, écouter les peurs, utiliser des relais respectés.", "نورّيو الفايدة الشخصية (bénéfices individuels)، ندخّلو الناس، نسمعو المخاوف، نستعملو نواقل (relais) محترمين.") },
    { k: "K", n: L("Knowledge of how to change", "Knowledge : savoir comment changer", "المعرفة (Knowledge) كيفاش نبدّلو"), act: L("Train: courses, guides, demonstrations, examples.", "Former : formations, guides, démonstrations, exemples.", "نكوّنو: تكوينات، أدلّة، عروض، أمثلة.") },
    { k: "A", n: L("Ability to implement", "Ability : capacité à mettre en œuvre", "القدرة (Ability) على التطبيق"), act: L("Practise with coaching, time and support on the job; accompany the first real uses.", "Pratiquer avec du coaching, du temps et un soutien sur le terrain ; accompagner les premières utilisations.", "نتدرّبو بالكوتشينغ (coaching) والوقت والمساندة في الخدمة؛ نرافقو أوّل استعمالات.") },
    { k: "R", n: L("Reinforcement to sustain", "Reinforcement : maintenir dans le temps", "التعزيز (Reinforcement) باش يدوم"), act: L("Recognise and reward, measure, celebrate, remove the old way so nobody slips back.", "Reconnaître et récompenser, mesurer, célébrer, supprimer l'ancienne façon pour éviter le retour en arrière.", "نعترفو ونكافيو، نقيسو، نحتفلو، ننحّيو الطريقة القديمة باش حتّى حدّ ما يرجع.") }
  ];
  SHSims["conduite_adkar"] = function (host, ctx) {
    var vals = (ctx.params.start || [4, 2, 3, 3, 2]).slice(), init = vals.slice();
    var intro = ctx.el("p", { "class": "page-sub", style: "font-size:.9rem" });
    var grid = ctx.el("div", { style: "display:grid;gap:.4rem" });
    var rows = ADK.map(function (a, i) {
      var r = ctx.el("label", { style: "display:grid;grid-template-columns:minmax(10rem,16rem) 1fr 2.5rem;gap:.6rem;align-items:center" });
      var n = ctx.el("span"); var s = ctx.el("input", { type: "range", min: 1, max: 5, step: 1, value: vals[i] }); var v = ctx.el("b");
      s.addEventListener("input", function () { vals[i] = +s.value; draw(); });
      r.appendChild(n); r.appendChild(s); r.appendChild(v); grid.appendChild(r);
      return { n: n, s: s, v: v };
    });
    var ctl = ctx.el("div", { style: "display:flex;flex-wrap:wrap;gap:.6rem;margin-block:.6rem" });
    var p1 = btn(ctx, L("Preset: paper to digital platform", "Préréglage : du papier à la plateforme numérique", "مثال: من الورق للمنصّة الرقمية"));
    var p2 = btn(ctx, L("Preset: trained but nobody uses it", "Préréglage : formés mais personne n'utilise", "مثال: تكوّنو أما حتّى حدّ ما يستعمل"));
    var rs = btn(ctx, L("Reset", "Réinitialiser", "نعاود من الأوّل"));
    [p1, p2, rs].forEach(function (b) { ctl.appendChild(b); });
    var out = ctx.el("div", { "class": "card", "aria-live": "polite" });
    host.appendChild(intro); host.appendChild(grid); host.appendChild(ctl); host.appendChild(out);
    function draw() {
      intro.textContent = ctx.tr(L("Rate one employee (or a team) from 1 to 5 on each element. ADKAR is sequential: the first element scoring 3 or less is the barrier point, and you must fix it before working on the next ones.", "Notez un salarié (ou une équipe) de 1 à 5 sur chaque élément. ADKAR est séquentiel : le premier élément à 3 ou moins est le point de blocage, à traiter avant les suivants.", "عطي عدد من 1 لـ 5 لخدّام (ولّا فريق) في كل عنصر. النموذج (ADKAR) متسلسل (séquentiel): أوّل عنصر عندو 3 ولّا أقلّ هو نقطة التعطيل (point de blocage)، لازم نصلّحوها قبل اللي بعدها."));
      [p1, p2, rs].forEach(function (b) { b.textContent = ctx.tr(b._lab); });
      var bar = -1;
      ADK.forEach(function (a, i) { rows[i].n.textContent = a.k + " - " + ctx.tr(a.n); rows[i].v.textContent = vals[i]; rows[i].s.value = vals[i]; if (bar < 0 && vals[i] <= 3) bar = i; });
      ADK.forEach(function (a, i) { rows[i].n.style.fontWeight = i === bar ? "700" : "400"; rows[i].n.style.color = i === bar ? C.verm : ""; });
      if (bar < 0) out.innerHTML = "<b>" + ctx.tr(L("No barrier point: the change is adopted. Keep reinforcing.", "Pas de point de blocage : le changement est adopté. Continuez à renforcer.", "ما فمّاش نقطة تعطيل (point de blocage): التغيير تقبّل. كمّل عزّز.")) + "</b>";
      else out.innerHTML = ctx.tr(L("Barrier point", "Point de blocage", "نقطة التعطيل (Point de blocage)")) + ": <b>" + ADK[bar].k + " (" + ctx.tr(ADK[bar].n) + ")</b><br>" +
        ctx.tr(L("Action", "Action", "الفعل")) + ": " + ctx.tr(ADK[bar].act) +
        (vals.slice(bar + 1).some(function (x) { return x >= 4; }) ? "<br><i>" + ctx.tr(L("Note: later elements look high, but they will not hold while this one is low. Training people who do not want the change (K before D) wastes money.", "Remarque : les éléments suivants semblent hauts, mais ils ne tiendront pas tant que celui-ci est bas. Former des gens qui ne veulent pas le changement (K avant D) gaspille de l'argent.", "ملاحظة: العناصر اللي بعدو تبان عالية، أما ما يصمدوش ما دام هذا ضعيف. تكوين ناس ما يحبّوش التغيير خسارة فلوس.")) + "</i>" : "");
    }
    p1.onclick = function () { vals = [4, 2, 2, 2, 1]; draw(); };
    p2.onclick = function () { vals = [5, 4, 5, 2, 1]; draw(); };
    rs.onclick = function () { vals = init.slice(); draw(); };
    onLocale(draw); draw();
  };

  /* ------------------------------------------------------------------ */
  /* 5. Force-field analysis (Lewin)                                     */
  /* ------------------------------------------------------------------ */
  var FORCES = {
    drive: [L("Clients ask for AI products", "Les clients demandent de l'IA", "الحرفاء يطلبو منتوجات ذكاء اصطناعي (IA)"), L("Better margins on AI projects", "Meilleures marges sur les projets IA", "ربح (marges) أكبر في مشاريع الذكاء الاصطناعي (IA)"), L("Support of general management", "Soutien de la direction générale", "مساندة الإدارة العامّة (direction générale)")],
    rest: [L("Fear of becoming a beginner again", "Peur de redevenir débutant", "الخوف من الرجوع مبتدئ"), L("Workload during training", "Charge de travail pendant la formation", "الخدمة الزايدة (Charge de travail) وقت التكوين"), L("Distrust of the provider", "Méfiance envers le prestataire", "عدم الثقة في المزوّد (prestataire)")]
  };
  SHSims["conduite_forces"] = function (host, ctx) {
    var d = [4, 3, 4], r = [5, 4, 3], d0 = d.slice(), r0 = r.slice();
    var intro = ctx.el("p", { "class": "page-sub", style: "font-size:.9rem" });
    var wrap = ctx.el("div", { style: "display:grid;grid-template-columns:1fr 1fr;gap:1rem" });
    var colD = ctx.el("div"), colR = ctx.el("div"); wrap.appendChild(colD); wrap.appendChild(colR);
    var hD = ctx.el("h4", { style: "color:" + C.green + ";margin:0" }), hR = ctx.el("h4", { style: "color:" + C.verm + ";margin:0" });
    colD.appendChild(hD); colR.appendChild(hR);
    function mk(col, arr, labs) { return labs.map(function (lb, i) { var l = ctx.el("label", { style: "display:block;margin-block:.4rem" }); var s = ctx.el("span"); var inp = ctx.el("input", { type: "range", min: 0, max: 5, step: 1, value: arr[i], style: "inline-size:100%" }); inp.addEventListener("input", function () { arr[i] = +inp.value; draw(); }); l.appendChild(s); l.appendChild(inp); col.appendChild(l); return { s: s, i: inp, lb: lb }; }); }
    var rd = mk(colD, d, FORCES.drive), rr = mk(colR, r, FORCES.rest);
    var svg = sv("svg", { viewBox: "0 0 600 70", role: "img", "aria-label": "balance" }); svg.style.inlineSize = "100%";
    var bg = sv("rect", { x: 20, y: 25, width: 560, height: 20, rx: 10, fill: "#eee" }); svg.appendChild(bg);
    var bar = sv("rect", { y: 25, height: 20, rx: 10 }); svg.appendChild(bar);
    svg.appendChild(sv("line", { x1: 300, y1: 15, x2: 300, y2: 55, stroke: "#333", "stroke-width": 2 }));
    var ctl = ctx.el("div", { style: "display:flex;flex-wrap:wrap;gap:.6rem;margin-block:.6rem" });
    var p1 = btn(ctx, L("Push harder (raise drivers)", "Pousser plus fort (augmenter les forces motrices)", "ندفعو أقوى (نزيدو القوى الدافعة (forces motrices))"));
    var p2 = btn(ctx, L("Reduce resistance (Lewin's advice)", "Réduire les résistances (conseil de Lewin)", "ننقّصو المقاومة (نصيحة لوين (Lewin))"));
    var rs = btn(ctx, L("Reset", "Réinitialiser", "نعاود من الأوّل"));
    [p1, p2, rs].forEach(function (b) { ctl.appendChild(b); });
    var out = ctx.el("div", { "class": "card", "aria-live": "polite" });
    host.appendChild(intro); host.appendChild(wrap); host.appendChild(svg); host.appendChild(ctl); host.appendChild(out);
    function draw() {
      intro.textContent = ctx.tr(L("Set the strength of each force (0 to 5). Change moves forward only when driving forces outweigh restraining forces.", "Réglez la force de chaque élément (0 à 5). Le changement n'avance que si les forces motrices l'emportent sur les forces de résistance.", "حدّد قوّة كل عنصر (من 0 لـ 5). التغيير يتقدّم كان كي القوى الدافعة (forces motrices) تغلب القوى المقاومة (forces de résistance)."));
      hD.textContent = ctx.tr(L("Driving forces", "Forces motrices", "القوى الدافعة (Forces motrices)")); hR.textContent = ctx.tr(L("Restraining forces", "Forces de résistance", "القوى المقاومة (Forces de résistance)"));
      rd.forEach(function (x, i) { x.s.textContent = ctx.tr(x.lb) + ": " + d[i]; x.i.value = d[i]; });
      rr.forEach(function (x, i) { x.s.textContent = ctx.tr(x.lb) + ": " + r[i]; x.i.value = r[i]; });
      [p1, p2, rs].forEach(function (b) { b.textContent = ctx.tr(b._lab); });
      var sd = d.reduce(function (a, b) { return a + b; }, 0), sr = r.reduce(function (a, b) { return a + b; }, 0), net = sd - sr;
      var w = Math.min(280, Math.abs(net) * 18);
      bar.setAttribute("x", net >= 0 ? 300 : 300 - w); bar.setAttribute("width", w); bar.setAttribute("fill", net > 0 ? C.green : (net < 0 ? C.verm : C.grey));
      var tension = Math.min(sd, sr);
      out.innerHTML = ctx.tr(L("Driving", "Motrices", "الدافعة (Motrices)")) + " = <b>" + sd + "</b>, " + ctx.tr(L("restraining", "résistance", "المقاومة (résistance)")) + " = <b>" + sr + "</b>, " + ctx.tr(L("balance", "solde", "الفرق (solde)")) + " = <b>" + (net > 0 ? "+" : "") + net + "</b>. " +
        ctx.tr(net > 0 ? L("The change moves (unfreezing is possible).", "Le changement avance (le dégel est possible).", "التغيير يتقدّم (الذوبان (dégel) ممكن).") : (net < 0 ? L("Status quo wins: the system stays frozen.", "Le statu quo l'emporte : le système reste figé.", "الوضع القديم (statu quo) يغلب: النظام يقعد مجمّد (figé).") : L("Equilibrium: nothing moves.", "Équilibre : rien ne bouge.", "توازن (Équilibre): حتّى شي ما يتحرّك."))) +
        "<br>" + ctx.tr(L("Tension in the system (smaller of the two sums)", "Tension dans le système (la plus petite des deux sommes)", "التوتّر (Tension) في النظام (الأصغر بين الزوز)")) + ": <b>" + tension + "</b>. " +
        ctx.tr(L("Pushing harder raises tension and resistance; lowering restraining forces moves the balance with less conflict.", "Pousser plus fort augmente la tension et la résistance ; réduire les forces de résistance déplace l'équilibre avec moins de conflit.", "كي تدزّ أقوى يزيد التوتّر (tension) والمقاومة (résistance)؛ كي تنقّص المقاومة يتحرّك التوازن (équilibre) بأقلّ صراع."));
    }
    function put(a, v) { for (var i = 0; i < a.length; i++) a[i] = v[i]; }
    p1.onclick = function () { put(d, [5, 5, 5]); put(r, r0); draw(); };
    p2.onclick = function () { put(d, d0); put(r, [2, 1, 1]); draw(); };
    rs.onclick = function () { put(d, d0); put(r, r0); draw(); };
    onLocale(draw); draw();
  };
})();
