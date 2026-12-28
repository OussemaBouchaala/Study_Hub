/* arch m1: SOLID, Package Cohesion, Coupling and Metrics */
(function () {
  var FA = function (s, noPre) {
    if (typeof s !== "string") return s;
    var parts = s.split(/(<bdi[^>]*>[\s\S]*?<\/bdi>|<[^>]+>)/);
    for (var i = 0; i < parts.length; i += 2) {
      parts[i] = parts[i].replace(/[A-Za-z][A-Za-z0-9.\/=+·\-_]*(?:[ ]+[A-Za-z0-9.\/=+·\-_]+)*/g, function (m) {
        return '<bdi dir="ltr">(' + m + ')</bdi>';
      });
    }
    s = parts.join("");
    if (!noPre && !/^[\u0600-\u06FF]/.test(s)) s = "يعني " + s;
    return s;
  };
  var X = function (a, noPre) { if (!Array.isArray(a)) return a; if (a[0] === a[1] && a[1] === a[2]) return a[0]; return { en: a[0], fr: a[1], aeb: FA(a[2], noPre === true) }; };
  var XO = function (a) { return X(a, true); };
  var P = function (a) { return { t: "p", text: X(a) }; };
  var H = function (a) { return { t: "h2", text: X(a) }; };
  var C = function (k, ti, tx) { return { t: "callout", kind: k, title: X(ti), text: X(tx) }; };
  var M = function (tex, cap) { return { t: "math", tex: tex, caption: cap ? X(cap) : undefined }; };
  var LI = function (items, o) { return { t: "list", ordered: !!o, items: items.map(X) }; };
  var ST = function (items) { return { t: "steps", items: items.map(function (s) { return { text: X(s[0]), tex: s[1] }; }) }; };
  var TB = function (head, rows, cap) { return { t: "table", head: head.map(X), rows: rows.map(function (r) { return r.map(X); }), caption: cap ? X(cap) : undefined }; };
  var SV = function (svg, cap) { return { t: "svg", svg: svg, caption: X(cap) }; };
  var CODE = function (lang, code, cap) { return { t: "code", lang: lang, code: code, caption: X(cap) }; };
  var SL = function (src, ref, cap) { return { t: "slide", src: src, ref: ref, caption: X(cap) }; };
  var Q = function (title, items, graded) {
    return { t: "quiz", title: X(title), graded: !!graded, items: items.map(function (it) {
      if (it.tf != null) return { type: "tf", q: X(it.q), answer: it.tf, explain: X(it.e) };
      return { q: X(it.q), options: it.o.map(XO), answer: it.a, why: it.w.map(X), explain: X(it.e) };
    }) };
  };
  var OK = ["Correct.", "Correct.", "صحيح."];
  /* narrated video kit start */
  /* ---------- narrated video: drawing kit (viewBox 0 0 800 450) ---------- */
  var VK = (function () {
    var K = { ink: "#1B2430", soft: "#8794A5", line: "#C9D3DF", b: "#0072B2", o: "#B87800", g: "#00805F", v: "#C44F00", p: "#A3487C", lb: "#CFE3F1", lo: "#FBE6BE", lg: "#CDE9E0", lv: "#F5D9C8", lp: "#F0DAE6", w: "#FFFFFF" };
    K.T = function (x, y, s, c, z, a) { return '<text x="' + x + '" y="' + y + '" font-family="Segoe UI, Arial, sans-serif" font-size="' + (z || 20) + '" font-weight="600" fill="' + (c || K.ink) + '" text-anchor="' + (a || "middle") + '"' + (!a && /[\u0600-\u06FF]/.test(s) ? ' direction="rtl"' : "") + '>' + s + "</text>"; };
    K.R = function (x, y, w, h, f, st, r, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 8 : r) + '" fill="' + f + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (sw || 2.5) + '"' : "") + "/>"; };
    K.C = function (x, y, r, f, st, sw) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (sw || 2.5) + '"' : "") + "/>"; };
    K.L = function (d, c, w, dash, cl) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : "") + (cl ? ' class="' + cl + '"' : "") + "/>"; };
    K.A = function (x1, y1, x2, y2, c, w, cl) {
      var a = Math.atan2(y2 - y1, x2 - x1), f = function (r, d) { return (x2 - r * Math.cos(a + d)).toFixed(1) + " " + (y2 - r * Math.sin(a + d)).toFixed(1); };
      return K.L("M" + x1 + " " + y1 + "L" + f(10, 0), c, w, null, cl) + '<polygon points="' + x2 + " " + y2 + " " + f(16, 0.42) + " " + f(16, -0.42) + '" fill="' + c + '"/>';
    };
    K.B = function (x, y, w, h, s, f, st, z, c) { return K.R(x, y, w, h, f, st) + K.T(x + w / 2, y + h / 2 + (z || 20) * 0.35, s, c, z); };
    /* travels along a path for ever */
    K.M = function (path, c, dur, r, begin) { return '<circle r="' + (r || 8) + '" fill="' + c + '" stroke="#FFFFFF" stroke-width="2"><animateMotion dur="' + (dur || 2.5) + 's" begin="-' + (begin || 0) + 's" repeatCount="indefinite" path="' + path + '"/></circle>'; };
    /* a new object appears softly and stays (d: delay in seconds) */
    K.N = function (s, d) { return "<g>" + '<animate attributeName="opacity" values="0.35;0.35;1" keyTimes="0;' + (d ? (d / (d + 0.8)).toFixed(3) : 0) + ';1" dur="' + ((d || 0) + 0.8) + 's" fill="freeze"/>' + s + "</g>"; };
    /* slides from (dx, dy) to its place */
    K.S = function (s, dx, dy, dur) { return '<g><animateTransform attributeName="transform" type="translate" from="' + dx + " " + dy + '" to="0 0" dur="' + (dur || 1.6) + 's" fill="freeze"/>' + s + "</g>"; };
    K.G = function (s, o) { return '<g opacity="' + (o || 0.25) + '">' + s + "</g>"; };
    K.H = function (x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="none" stroke="' + c + '" stroke-width="4"><animate attributeName="stroke-width" values="3;8;3" dur="1.6s" repeatCount="indefinite"/></rect>'; };
    K.X = function (x, y, s, c) { return K.L("M" + (x - s) + " " + (y - s) + "L" + (x + s) + " " + (y + s) + "M" + (x + s) + " " + (y - s) + "L" + (x - s) + " " + (y + s), c, 6); };
    K.V = function (x, y, s, c) { return K.L("M" + (x - s) + " " + y + "L" + (x - s * 0.25) + " " + (y + s * 0.75) + "L" + (x + s) + " " + (y - s * 0.75), c, 6); };
    /* title [en, fr, aeb]; draw(n, L): frame n from 1, L([en, fr, aeb]) picks the language; says: [[en, fr, aeb], ...] */
    K.film = function (title, draw, says) {
      var split = function (s) { return s.replace(/>([^<>]+)</g, function (m, t) { return ">" + t.replace(/[A-Za-z]{3,}/g, function (w) { return w.replace(/(..)(?=.)/g, "$1<tspan></tspan>"); }) + "<"; }); };
      return { title: { en: title[0], fr: title[1], aeb: title[2] }, frames: says.map(function (y, k) {
        var s = [0, 1, 2].map(function (i) { var o = '<svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg"><desc>' + title[i].replace(/<[^>]+>/g, "") + '</desc><rect width="800" height="450" rx="14" fill="#F7F9FC"/>' + draw(k + 1, function (a) { return Array.isArray(a) ? a[i] : a; }) + "</svg>"; return i === 2 ? split(o) : o; });
        return { svg: { en: s[0], fr: s[1], aeb: s[2] }, say: { en: y[0], fr: y[1], aeb: y[2] }, ms: Math.max(6500, y[1].length * 72) };
      }) };
    };
    return K;
  })();
  /* narrated video kit end */
  /* narrated video p05 start */
  var VID_p05 = VK.film(["Is this package dangerous to change? I, A and D", "Ce paquet est-il dangereux à changer ? I, A et D", "الحزمة هاذي خطيرة كي نبدّلوها؟ الأرقام الثلاثة"], function (n, L) {
    var K = VK, s = "", i, cy = [60, 145, 230];
    // left: the dependency graph
    var nm = [L(["Orders", "Commandes", "الطلبات"]), L(["Payment", "Paiement", "الدفع"]), L(["Invoices", "Factures", "الفاتورات"])];
    for (i = 0; i < 3; i++) {
      s += K.B(16, cy[i] - 23, 118, 46, nm[i], n === 1 ? K.lv : K.lb, n === 1 ? K.v : K.b, 18);
      s += K.A(136, cy[i], 198, 118 + i * 27, n === 2 || n === 8 ? K.b : K.soft, n === 2 ? 5 : 3, n === 2 ? "flow" : null);
    }
    s += K.R(200, 60, 210, 180, n === 1 ? K.lv : K.w, n === 1 ? K.v : K.ink, 10, 3) + K.T(305, 86, L(["Persistence", "Persistance", "التخزين"]), K.ink, 20);
    for (i = 0; i < 4; i++) {
      var ab = n >= 7 && i < 3, bx = 214 + (i % 2) * 94, by = 104 + Math.floor(i / 2) * 64, cell = K.R(bx, by, 86, 52, ab ? K.lg : K.lo, ab ? K.g : K.o, 5) + K.T(bx + 43, by + 32, ab ? L(["interface", "interface", "واجهة"]) : L(["class", "classe", "كلاس"]), ab ? K.g : K.o, 18);
      s += n === 7 && ab ? K.N(cell, 0.4 + i * 0.5) : cell;
    }
    s += K.A(305, 242, 305, 300, n === 3 || n === 8 ? K.v : K.soft, n === 3 ? 5 : 3, n === 3 ? "flow" : null) + K.B(235, 302, 140, 44, "JDBC", K.lp, K.p, 20);
    if (n === 1) s += K.H(194, 54, 222, 192, K.v);
    if (n === 5) s += K.H(207, 97, 196, 130, K.o);
    // right: the (I, A) plane
    var px = 520, py = 330, u = 250, X = function (v) { return px + v * u; }, Y = function (v) { return py - v * u; };
    var pl = K.R(px, py - u, u, u, K.w, K.line, 0, 2) + K.L("M" + X(0) + " " + Y(1) + "L" + X(1) + " " + Y(0), K.g, 5) + K.L("M" + px + " " + (py - u - 14) + "V" + py + "H" + (px + u + 14), K.ink, 3) + K.T(X(1) + 8, py + 26, "I = 1", K.ink, 18) + K.T(px - 4, py + 26, "0", K.ink, 18) + K.T(px - 8, Y(1) + 4, "A = 1", K.ink, 18, "end");
    if (n < 6) s += K.G(pl, 0.18) + K.T(X(0.5), Y(0.42), "?", K.soft, 70);
    else {
      s += '<path d="M' + X(0) + " " + Y(0) + "V" + Y(0.42) + "A" + 0.42 * u + " " + 0.42 * u + " 0 0 1 " + X(0.42) + " " + Y(0) + 'Z" fill="' + K.lv + '"/>' + '<path d="M' + X(1) + " " + Y(1) + "H" + X(0.58) + "A" + 0.42 * u + " " + 0.42 * u + " 0 0 0 " + X(1) + " " + Y(0.58) + 'Z" fill="' + (n >= 8 ? K.lp : K.w) + '"/>' + pl.replace('fill="#FFFFFF"', 'fill="none"');
      s += K.T(X(0) - 8, Y(0.16), L(["pain", "douleur", "وجيعة"]), K.v, 18, "end");
      if (n >= 8) s += K.T(X(0.99) - 4, Y(0.86), L(["useless", "inutile", "بلا فايدة"]), K.p, 18, "end");
      if (n === 6) s += K.L("M" + X(0.25) + " " + Y(0) + "V" + Y(0.75), K.v, 4, "7 7", "flow") + '<g class="pulse">' + K.C(X(0.25), Y(0), 11, K.v, K.w) + "</g>" + K.T(X(0.25) + 14, Y(0.2), "D = 0.75", K.v, 20, "start");
      else s += K.L("M" + X(0.25) + " " + Y(0) + "V" + Y(0.75), K.line, 3, "6 6") + (n === 7 ? K.S(K.C(X(0.25), Y(0.75), 12, K.g, K.w), 0, 0.75 * u, 2.4) : K.C(X(0.25), Y(0.75), 12, K.g, K.w));
    }
    // bottom: the numbers
    var num = function (x, t, c, k) { return (n === k ? K.N : function (q) { return q; })(K.T(x, 415, t, c, 24)); };
    if (n >= 2) s += num(62, "Ca = 3", K.b, 2);
    if (n >= 3) s += num(160, "Ce = 1", K.v, 3);
    if (n >= 4) s += num(330, "I = 1 / (3 + 1) = 0.25", K.ink, 4);
    if (n === 5 || n === 6) s += num(530, "A = 0 / 4 = 0", K.o, 5);
    if (n >= 7) s += num(545, "A = 3 / 4 = 0.75", K.g, 7);
    if (n >= 6) s += num(715, n === 6 ? "D = 0.75" : "D = 0", n === 6 ? K.v : K.g, n === 7 ? 7 : 6);
    if (n === 4 || n === 8) s += K.H(212, 386, 236, 44, n === 8 ? K.v : K.b);
    return s;
  }, [
    ["You change one line in the persistence package, and three other packages break. Could you have known it before? Yes, and it is enough to count arrows.", "Tu changes une seule ligne dans le paquet persistance, et trois autres paquets cassent. Pouvait-on le prévoir ? Oui, et il suffit de compter des flèches.", "تبدّل سطر واحد في الباكاج متاع التخزين <bdi dir=\"ltr\">(persistance)</bdi>، وثلاثة باكاجات أخرين يتكسّرو. كان ينجّم يتعرف من قبل؟ إيه، ويكفي نحسبو الأسهم."],
    ["First count the arrows that come in. Three packages depend on it, so Ca is three. The bigger this number, the more a change hurts.", "Compte d'abord les flèches qui arrivent. Trois paquets dépendent de lui : Ca vaut trois. Plus ce nombre est grand, plus un changement fait mal.", "أوّل حاجة نحسبو الأسهم اللي داخلين. ثلاثة باكاجات يعتمدو عليه، يعني Ca تساوي ثلاثة. كل ما يكبر العدد هذا، التبديل يوجّع أكثر."],
    ["Then count the arrows that go out. Our package itself depends on only one other, the JDBC library. So Ce is one.", "Compte ensuite les flèches qui sortent. Notre paquet, lui, ne dépend que d'un seul autre, la bibliothèque JDBC. Donc Ce vaut un.", "من بعد نحسبو الأسهم اللي خارجين. الباكاج متاعنا يعتمد كان على واحد، المكتبة JDBC. يعني Ce تساوي واحد."],
    ["The instability I is Ce divided by all the arrows. One over four, that is zero point twenty-five. Close to zero, so it is called stable: many others lean on it.", "L'instabilité I, c'est Ce divisé par toutes les flèches. Un sur quatre, soit zéro virgule vingt-cinq. Proche de zéro, on le dit stable : beaucoup s'appuient sur lui.", "عدم الاستقرار <bdi dir=\"ltr\">(instabilité)</bdi> I هو Ce مقسومة على الأسهم الكل. واحد على أربعة، يعني صفر فاصل خمسة وعشرين. قريب للصفر، نقولو عليه مستقر <bdi dir=\"ltr\">(stable)</bdi>، خاطر برشة متكّين عليه."],
    ["Now look inside: four classes, and no interface at all. The abstraction A is the share of abstract classes. Zero out of four gives zero.", "Regarde maintenant à l'intérieur : quatre classes, et aucune interface. L'abstraction A est la part de classes abstraites. Zéro sur quatre, cela donne zéro.", "توّة شوف الداخل: أربعة كلاسات، وحتى واجهة <bdi dir=\"ltr\">(interface)</bdi> ما فمّاش. التجريد <bdi dir=\"ltr\">(abstraction)</bdi> A هو النسبة متاع الكلاسات المجرّدة <bdi dir=\"ltr\">(classes abstraites)</bdi>. صفر على أربعة يعطي صفر."],
    ["Put the point on the plane. The green line is the main sequence, where A plus I equals one. Our package is far from it, at zero point seventy-five, on the side of the zone of pain.", "Place le point sur le plan. La ligne verte est la séquence principale, là où A plus I égale un. Notre paquet en est loin, à zéro virgule soixante-quinze, du côté de la zone de douleur.", "حط النقطة في الرسم. الخط الأخضر هو السلسلة الرئيسية <bdi dir=\"ltr\">(séquence principale)</bdi>، وين A زايد I تساوي واحد. الباكاج متاعنا بعيد عليها بصفر فاصل خمسة وسبعين، من جهة منطقة الوجيعة <bdi dir=\"ltr\">(zone de douleur)</bdi>."],
    ["Let us treat it. The details move to another package, and three interfaces and one class remain. A goes up to zero point seventy-five, and the distance falls to zero.", "Soignons-le. Les détails partent dans un autre paquet, et il reste trois interfaces et une classe. A monte à zéro virgule soixante-quinze, et la distance tombe à zéro.", "هيا نداويوه. التفاصيل يمشيو لباكاج آخر، ويقعدو ثلاثة واجهات <bdi dir=\"ltr\">(interfaces)</bdi> وكلاس وحدة. A تطلع لصفر فاصل خمسة وسبعين، والمسافة <bdi dir=\"ltr\">(distance)</bdi> تطيح للصفر."],
    ["The exam trap is to put Ca on top of the fraction. On top it is Ce, the arrows that go out. And the opposite corner, all abstract with no client, is the zone of uselessness.", "Le piège de l'examen, c'est de mettre Ca en haut de la fraction. En haut, c'est Ce, les flèches qui sortent. Et le coin opposé, abstrait et sans client, c'est la zone d'inutilité.", "الفخ متاع الامتحان هو إنك تحط Ca الفوق في الكسر. الفوق نحطّو Ce، الأسهم اللي خارجين. والركن المقابل، مجرّد وما يستعمل فيه حد، هو منطقة اللافائدة <bdi dir=\"ltr\">(zone d'inutilité)</bdi>."],
    ["Keep one sentence in mind: the more a package is used by the others, the more it must be made of abstractions.", "Retiens une seule phrase : plus un paquet est utilisé par les autres, plus il doit être fait d'abstractions.", "احفظ جملة وحدة برك: كل ما الباكاج يستعملوه الباكاجات الأخرين أكثر، كل ما يلزم يكون فيه التجريد <bdi dir=\"ltr\">(abstractions)</bdi> أكثر."]
  ]);
  /* narrated video p05 end */
  var pg = function (id, sub, blocks, video) { SHContent.page("arch.m1." + id, { subtitle: X(sub), video: video, blocks: blocks }); };

  /* ---------- p01 story ---------- */
  pg("p01", ["How clean code turns into a tangled mess -- and how to measure it", "Comment un code propre devient un plat de spaghettis -- et comment le mesurer", "كيفاش كود نظيف <bdi dir=\"ltr\">(clean code)</bdi> يولي متشابك وكيفاش نقيسوه بالأرقام"], [
    { t: "hero", src: "assets/img/schem/arch/m1_hero.svg", title: X(["SOLID, Cohesion and Coupling", "SOLID, cohésion et couplage", "مبادئ SOLID وتماسك وترابط الحزم"]), text: X(["Design principles are not rigid dogmas; they are compasses that keep your software able to change without collapsing.", "Les principes de conception ne sont pas des dogmes rigides, mais des boussoles pour changer sans s'effondrer.", "مبادئ التصميم <bdi dir=\"ltr\">(principes de conception)</bdi> موش قوانين جامدة، هي بوصلة تخلي البرمجية تتطوّر من غير ما تطيح."]) },
    { t: "comic", panels: [
      { who: "youssef", say: X(["Dr. Karim, at ShopFlow every small request -- adding crypto payment or a tax rule -- now takes two weeks and breaks unrelated screens!", "Dr. Karim, chez ShopFlow chaque petite demande -- ajouter un paiement crypto ou une règle fiscale -- prend maintenant deux semaines et casse d'autres écrans !", "دكتور كريم، في ShopFlow أي طلب صغير كيف زيادة خلاص ولا قانون ضرائب ولّى ياخذ جمعتين ويكسّر شاشات ما عندهاش علاقة!"]) },
      { who: "karim", say: X(["You just described Rigidity and Fragility -- the first two of the 7 symptoms of software rot.", "Tu viens de décrire la Rigidité et la Fragilité : les deux premiers des 7 symptômes du code qui pourrit.", "هذا بالضبط الصلابة <bdi dir=\"ltr\">(Rigidité)</bdi> والهشاشة <bdi dir=\"ltr\">(Fragilité)</bdi>، أوّل عرضين من أعراض تدهور الكود السبعة."]) },
      { who: "youssef", say: X(["And even worse: our `orders` and `billing` packages depend on each other in a loop! Nobody can deploy alone.", "Et pire : nos packages `orders` et `billing` dépendent l'un de l'autre en boucle ! Personne ne peut livrer seul.", "والأصعب: حزمة orders و billing يعتمدو على بعضهم في دورة! حتّى حد ما ينجّم ينشر وحدو."]) },
      { who: "karim", say: X(["That is the 'morning-after syndrome', caused by violating ADP (Acyclic Dependencies Principle). We can diagnose the whole architecture with 5 numbers: Ca, Ce, I, A and D.", "C'est le « syndrome du lendemain matin », causé par la violation de l'ADP. On peut diagnostiquer toute l'architecture avec 5 métriques : Ca, Ce, I, A et D.", "هذاك يسمّوه متلازمة صباح الغدوة خاطر كسرنا مبدأ منع الدوائر ADP. ننجمو نشخّصو الهندسة الكل بخمس أرقام: Ca و Ce و I و A و D."]) },
      { who: "youssef", say: X(["Wait -- we can actually compute a distance to an ideal architecture?", "Attends -- on peut vraiment calculer une distance à l'architecture idéale ?", "يعني ننجمو نحسبو المسافة عن الهندسة المثالية بالرياضيات؟"]) },
      { who: "karim", say: X(["Yes! D = |A + I - 1| measures how far a package is from the Main Sequence. Let's master SOLID at class level first, then package cohesion, coupling, and metrics.", "Oui ! D = |A + I - 1| mesure l'écart à la séquence principale. Maîtrisons d'abord SOLID au niveau des classes, puis cohésion, couplage et métriques des packages.", "إيه! القانون D = |A + I - 1| يقيس البعد عن السلسلة الرئيسية. نبداو بـ SOLID على مستوى الكلاسات ومن بعد نعدّيو للحزم والمقاييس."]) }
    ] },
    C("exam", ["High-yield exam topic", "Sujet garanti à l'examen", "موضوع مضمون في الامتحان"], ["Computing Ca, Ce, I = Ce/(Ca+Ce), A = Na/Nc, D = |A + I - 1|, identifying Zone of Pain / Zone of Uselessness, breaking a package cycle with DIP, and refactoring an OrderProcessor with SOLID are core exam and TP2 questions.", "Calculer Ca, Ce, I, A, D, repérer zone de douleur / inutilité, casser un cycle via DIP et refactorer un OrderProcessor avec SOLID sont des classiques d'examen et du TP2.", "حساب المقاييس الخمسة وتحديد منطقة الألم وكسر الدورة بـ DIP وإعادة هيكلة OrderProcessor يطيحو برشا في الامتحان و TP2."])
  ]);

  /* ---------- p02 lesson: 7 symptoms + YAGNI ---------- */
  pg("p02", ["Recognizing software rot before refactoring -- without over-engineering", "Reconnaître le code qui pourrit avant de refactorer -- sans sur-ingénierie", "كيفاش تعرف الكود اللي يفسد من غير تعقيد زايد"], [
    H(["1. The 7 symptoms of decaying design", "1. Les 7 symptômes d'une conception qui pourrit", "1. أعراض تدهور التصميم السبعة"]),
    P(["Software does not rust physically, yet poorly managed dependencies cause it to decay over time. Robert C. Martin and Chapter 2 identify 7 warning signs:", "Le logiciel ne rouille pas physiquement, mais des dépendances mal gérées le font pourrir. Le Chapitre 2 identifie 7 symptômes d'alerte :", "البرمجية ما تصدّيش فيزيائيا، أمّا التبعيات المخلوطة تخليها تفسد مع الوقت. الفصل الثاني يعدّد 7 أعراض واضحة:"]),
    TB([["Symptom", "Symptôme", "العرض"], ["What happens in practice", "Ce qui se passe en pratique", "شنوّة يصير في الواقع"]], [
      [["1. Rigidity", "1. Rigidité", "1. الصلابة"], ["A small change forces a cascade of modifications across many modules.", "Un petit changement déclenche une cascade de modifications.", "تغيير صغير يجبرك تبدّل برشا وحدات أخرى."]],
      [["2. Fragility", "2. Fragilité", "2. الهشاشة"], ["Changing one module breaks unrelated features elsewhere.", "Modifier un module casse des zones sans rapport direct.", "تبدّل حاجة هنا تتكسّر حاجة بعيدة ما عندهاش علاقة."]],
      [["3. Immobility", "3. Immobilité", "3. الجمود"], ["Cannot reuse a useful component in another project because it is glued to heavy dependencies.", "Impossible d'extraire un composant vers un autre projet car il est soudé à des dépendances.", "ما تنجّمش تعاود تستعمل كود باهي في مشروع آخر خاطر لاصق في تبعيات ثقيلة."]],
      [["4. Viscosity", "4. Viscosité", "4. اللزوجة"], ["Hacking a dirty workaround is easier than following the clean architecture.", "Faire un bricolage sale est plus facile que respecter l'architecture.", "الحلّ الترقيعي الخايب أسهل وأسرع من احترام الهندسة النظيفة."]],
      [["5. Needless Repetition", "5. Répétition inutile", "5. التكرار الزايد"], ["Copy-pasted logic in several places; a bug fix must be repeated everywhere.", "Logique dupliquée partout ; chaque correction doit être recopiée.", "نفس المنطق منسوخ في برشا بلايص، وكي تصلّح غلطة لازم تدوّر عليهم الكل."]],
      [["6. Opacity", "6. Opacité", "6. الغموض"], ["Code is hard to read and its intent is buried in tangled control flow.", "Le code est difficile à lire et son intention est masquée.", "الكود صعيب في القراية وما تفهمش شنوّة يقصد."]],
      [["7. Needless Complexity", "7. Complexité inutile", "7. التعقيد الزايد"], ["Speculative abstractions added for hypothetical future needs.", "Abstractions ajoutées par avance pour un futur hypothétique.", "تجريدات وكلاسات زايدة لمستقبل خيالي موش موجود توّا."]]
    ], ["The 7 design smells from Chapter 2.", "Les 7 symptômes du Chapitre 2.", "أعراض تدهور التصميم السبعة."]),
    SL("assets/img/cours/arch/oo/p006_1.webp", "Chapitre 2 Conception OO · Slide 6", ["Rigidity: how a single change ripples through dependent modules.", "Rigidité : comment une modification se propage en cascade.", "الصلابة <bdi dir=\"ltr\">(Rigidité)</bdi>: كيفاش تغيير واحد ينتشر في برشا وحدات."]),
    H(["2. The counterweight: YAGNI", "2. Le garde-fou : le principe YAGNI", "2. الميزان المضاد: مبدأ YAGNI"]),
    P(["The <dfn data-g=\"yagni\">YAGNI</dfn> principle ('You Aren't Gonna Need It') prevents symptom #7 (Needless Complexity): build clean abstractions for real, current needs -- never add speculative layers 'just in case'.", "Le principe <dfn data-g=\"yagni\">YAGNI</dfn> (« You Aren't Gonna Need It ») évite le symptôme n°7 : construire pour le besoin réel d'aujourd'hui, jamais pour un futur imaginaire.", "مبدأ YAGNI يحميك من التعقيد الزايد: ابني تجريدات للحاجة الحقيقية متاع اليوم برك، ما تزيدش طبقات خيالية."]),
    SL("assets/img/cours/arch/oo/p012_1.webp", "Chapitre 2 Conception OO · Slide 12", ["YAGNI principle: avoiding over-engineering.", "Principe YAGNI : éviter la sur-ingénierie.", "مبدأ YAGNI لتفادي التعقيد المبالغ فيه."]),
    C("intuition", ["Design is a balance, not maximal abstraction", "La conception est un équilibre, pas l'abstraction maximale", "التصميم توازن موش كثرة تجريد"], ["Zero abstraction produces rigidity; excessive speculative abstraction produces needless complexity. Good engineers refactor when a real second variation appears.", "Zéro abstraction mène à la rigidité ; trop d'abstractions spéculatives mènent à la complexité inutile. On introduit une abstraction quand un vrai besoin de variation existe.", "قلّة التجريد تعطيك صلابة <bdi dir=\"ltr\">(rigidité)</bdi>، وكثرتو بلا سبب تعطيك تعقيد زايد <bdi dir=\"ltr\">(complexité inutile)</bdi>. المهندس الذكي يجرّد وقت اللي يظهر تنوّع حقيقي."]),
    SV('<svg viewBox="0 0 540 130" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor"><rect x="15" y="35" width="150" height="58" rx="8" fill="#D55E0022" stroke="#D55E00"/><text x="35" y="60">Under-engineering</text><text x="30" y="78">Rigidity, Fragility</text><rect x="195" y="25" width="150" height="78" rx="8" fill="#009E7322" stroke="#009E73"/><text x="215" y="55">Pragmatic Sweet Spot</text><text x="220" y="75">SOLID + YAGNI</text><rect x="375" y="35" width="150" height="58" rx="8" fill="#CC79A722" stroke="#CC79A7"/><text x="395" y="60">Over-engineering</text><text x="390" y="78">Needless Complexity</text></g><g stroke="currentColor" stroke-width="1.6" fill="none"><path d="M165 64 L195 64"/><path d="M345 64 L375 64"/></g></svg>', ["Pragmatic design sits between under-engineering and over-engineering.", "La bonne conception se situe entre sous-ingénierie et sur-ingénierie.", "التصميم السليم في الوسط بين التقصير <bdi dir=\"ltr\">(sous-ingénierie)</bdi> والتعقيد المبالغ فيه <bdi dir=\"ltr\">(sur-ingénierie)</bdi>."]),
    C("example", ["Worked example: spotting smells in 3 lines", "Exemple : repérer les symptômes en 3 lignes", "مثال: تشخيص الأعراض في 3 سطور"], ["A utility class `PricingHelper` imports `javax.sql.DataSource` just to format dinars: that is Immobility (you cannot reuse it in a mobile app without SQL drivers). Copy-pasting the VAT formula in 4 controllers is Needless Repetition.", "Une classe `PricingHelper` qui importe `javax.sql.DataSource` juste pour formater des dinars crée de l'Immobilité. Copier la formule TVA dans 4 contrôleurs est de la Répétition inutile.", "كلاس لتنسيق الأسعار تجرّ معاها مكتبة قاعدة بيانات تعطيك جمود <bdi dir=\"ltr\">(Immobilité)</bdi>، ونسخ حساب الأداء في 4 بلايص يعطيك تكرار زايد <bdi dir=\"ltr\">(Répétition inutile)</bdi>."]),
    Q(["Quick check: Software rot & YAGNI", "Vérification rapide : Symptômes et YAGNI", "تثبّت بسرعة: الأعراض و YAGNI"], [
      { q: ["Modifying a billing calculation unexpectedly breaks the user profile screen. Which symptom is this?", "Modifier un calcul de facturation casse de façon inattendue l'écran de profil. Quel symptôme ?", "تبدّل حساب الفاتورة تتكسّر شاشة الحساب الشخصي. أنو عرض هذا؟"],
        o: [["Rigidity", "Rigidité", "الصلابة"], ["Fragility", "Fragilité", "الهشاشة"], ["Immobility", "Immobilité", "الجمود"]],
        a: 1, w: [["Rigidity means hard to change (many files to edit), not silent unrelated breakage.", "La rigidité est la difficulté à modifier, pas la casse imprévue ailleurs.", "الصلابة هي صعوبة التغيير، موش التكسير المفاجئ في بلاصة أخرى."], OK, ["Immobility is inability to reuse a module elsewhere.", "L'immobilité empêche la réutilisation.", "الجمود يمنع إعادة الاستعمال."]],
        e: ["Fragility is when a change breaks unrelated parts of the system.", "La fragilité survient quand un changement casse des zones sans rapport.", "الهشاشة هي كيف تعديل يكسّر أجزاء بعيدة."] },
      { tf: true, q: ["YAGNI warns against adding abstractions for hypothetical future requirements that do not exist today.", "YAGNI met en garde contre l'ajout d'abstractions pour des besoins futurs hypothétiques.", "مبدأ YAGNI يحذّر من زيادة تجريدات لاحتياجات خيالية ما هياش موجودة اليوم."],
        e: ["YAGNI directly combats Needless Complexity.", "YAGNI combat directement la complexité inutile.", "مبدأ YAGNI يحارب التعقيد الزايد مباشرة."] }
    ])
  ]);

  /* ---------- p03 lesson: SOLID ---------- */
  pg("p03", ["SRP, OCP, LSP, ISP and DIP with exact violations and clean fixes", "SRP, OCP, LSP, ISP et DIP : violations classiques et corrections propres", "مبادئ SOLID الخمسة مع الأمثلة الخاطئة والحلول الصحيحة"], [
    H(["1. The 5 SOLID principles at class level", "1. Les 5 principes SOLID au niveau des classes", "1. مبادئ SOLID الخمسة"]),
    TB([["Principle", "Principe", "المبدأ"], ["Rule", "Règle", "القاعدة"], ["Classic Violation", "Violation classique", "غلطة معروفة"]], [
      [["<dfn data-g=\"srp\">SRP</dfn>", "<dfn data-g=\"srp\">SRP</dfn>", "المسؤولية الواحدة SRP"], ["One class = one reason to change.", "Une classe = une seule raison de changer.", "كلاس وحدة = سبب واحد للتغيير."], ["`OrderProcessor` computes, pays, saves to DB, and emails.", "`OrderProcessor` calcule, paie, sauvegarde et envoie un e-mail.", "كلاس وحدة تحسب وتخلّص وتسجّل وتبعث إيميل."]],
      [["<dfn data-g=\"ocp\">OCP</dfn>", "<dfn data-g=\"ocp\">OCP</dfn>", "المفتوح والمغلق OCP"], ["Open for extension, closed for modification.", "Ouvert à l'extension, fermé à la modification.", "مفتوح للتوسيع ومغلق ضدّ التعديل."], ["`switch(paymentType)` edited for every new payment method.", "`switch(paymentType)` modifié à chaque nouveau paiement.", "شرط `switch` نعدّلوه كل مرّة نزيدو طريقة خلاص."]],
      [["<dfn data-g=\"lsp\">LSP</dfn>", "<dfn data-g=\"lsp\">LSP</dfn>", "الاستبدال LSP"], ["Subtypes must honor the base type's contract.", "Une sous-classe doit remplacer sa mère sans surprise.", "الكلاس البنت تعوّض الأم بلا مفاجآت."], ["`Penguin extends Bird` throws exception in `fly()`; `CashPayment` throws in `recurringCharge()`.", "`Pingouin` lève une exception dans `voler()` ; `CashPayment` dans `recurringCharge()`.", "البطريق يطلّع خطأ في دالّة الطيران."]],
      [["<dfn data-g=\"isp\">ISP</dfn>", "<dfn data-g=\"isp\">ISP</dfn>", "تجزئة الواجهات ISP"], ["Many client-specific interfaces beat one fat interface.", "Découper les interfaces par client plutôt qu'une interface fourre-tout.", "واجهات صغيرة حسب الكليون خير من واجهة ضخمة."], ["Fat `PaymentMethod` forcing `CashPayment` to implement `recurringCharge()`.", "Interface `PaymentMethod` trop grosse imposant `recurringCharge()`.", "واجهة كبيرة تجبر الكاش ينفّذ الاشتراك الدوري."]],
      [["<dfn data-g=\"dip\">DIP</dfn>", "<dfn data-g=\"dip\">DIP</dfn>", "عكس التبعية DIP"], ["High-level and low-level modules both depend on abstractions.", "Modules haut et bas niveau dépendent tous deux d'abstractions.", "المستوى العالي والتحتاني الزوز يعتمدو على واجهات."], ["`OrderProcessor` calls `new MySqlDatabase(...)` directly.", "`OrderProcessor` instancie `new MySqlDatabase(...)` en dur.", "الخدمة تصنع `new MySqlDatabase` مباشرة."]]
    ], ["The 5 SOLID principles from Chapter 2.", "Les 5 principes SOLID du Chapitre 2.", "مبادئ SOLID الخمسة من الفصل الثاني."]),
    SL("assets/img/cours/arch/oo/p015_1.webp", "Chapitre 2 Conception OO · Slide 15", ["OCP: open for extension, closed for modification.", "OCP : ouvert aux extensions, fermé aux modifications.", "مبدأ OCP: مفتوح للتوسيع ومغلق للتعديل."]),
    SL("assets/img/cours/arch/oo/p018_1.webp", "Chapitre 2 Conception OO · Slide 18", ["LSP: do not force Penguin to implement fly().", "LSP : ne pas obliger Pingouin à implémenter voler().", "مبدأ LSP: ما نجبرش البطريق يطبّق الطيران."]),
    SL("assets/img/cours/arch/oo/p020_1.webp", "Chapitre 2 Conception OO · Slide 20", ["ISP: split fat interfaces by client need.", "ISP : découper les interfaces selon les clients.", "مبدأ ISP: نقسّمو الواجهة الكبيرة حسب حاجة كل كليون."]),
    SL("assets/img/cours/arch/oo/p024_2.webp", "Chapitre 2 Conception OO · Slide 24", ["DIP: high-level business logic depends on interfaces implemented by low-level adapters.", "DIP : la logique métier dépend d'interfaces implémentées par le bas niveau.", "مبدأ DIP: منطق العمل يعتمد على واجهات يطبّقها المستوى التحتاني."]),
    C("intuition", ["How DIP flips the dependency arrow", "Comment le DIP retourne la flèche de dépendance", "كيفاش DIP يقلب سهم التبعية"], ["Without DIP, `OrderService -> MySqlOrderRepo`: if you swap MySQL for PostgreSQL, you must edit `OrderService`. With DIP, `OrderService` owns `interface OrderRepository` and `MySqlOrderRepo` implements it: now `OrderService -> OrderRepository <- MySqlOrderRepo`. The arrow is inverted!", "Sans DIP, `OrderService -> MySqlOrderRepo` : changer de base impose d'éditer `OrderService`. Avec DIP, `OrderService` définit `interface OrderRepository` et `MySqlOrderRepo` l'implémente : la flèche est inversée !", "من غير DIP الخدمة تعتمد على MySQL مباشرة. مع DIP الخدمة تعرّف واجهة `OrderRepository` و MySQL يطبّقها: وهكّا السهم ينقلب لداخل المجال."]),
    SV('<svg viewBox="0 0 560 150" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor"><rect x="15" y="45" width="135" height="50" rx="8" fill="#D55E0022" stroke="#D55E00"/><text x="30" y="68">OrderService</text><text x="30" y="85">(High level)</text><rect x="190" y="45" width="120" height="50" rx="8" fill="#D55E0022" stroke="#D55E00"/><text x="205" y="68">MySqlRepo</text><text x="205" y="85">(Low level)</text><text x="95" y="25">BEFORE (Coupled)</text><rect x="345" y="15" width="195" height="38" rx="8" fill="#009E7322" stroke="#009E73"/><text x="365" y="38">OrderService -> OrderRepo</text><rect x="345" y="95" width="195" height="38" rx="8" fill="#56B4E922" stroke="#2F6690"/><text x="360" y="118">MySqlRepo implements Repo</text></g><g stroke="#2F6690" stroke-width="2" fill="none"><path d="M150 70 L190 70"/><path class="flow" stroke="#009E73" d="M442 95 L442 53"/></g></svg>', ["DIP: low-level MySqlRepo now depends upward on the abstraction owned by high-level OrderService.", "DIP : le bas niveau MySqlRepo dépend vers le haut de l'abstraction définie par OrderService.", "مع DIP التبعية تنقلب من التحتاني للواجهة الفوقانية."]),
    C("example", ["Worked example: fixing LSP + ISP together", "Exemple : corriger LSP et ISP ensemble", "مثال: تصليح LSP و ISP مع بعضهم"], ["`CashPayment` throws `UnsupportedOperationException` on `recurringCharge()`. Fix: split `PaymentMethod` by client into `Payable { pay(); }`, `Refundable { refund(); }`, and `RecurringBillable { recurringCharge(); }`. `CashPayment` implements `Payable, Refundable`; `CreditCardPayment` implements all three. Zero unexpected exceptions!", "`CashPayment` lève `UnsupportedOperationException` dans `recurringCharge()`. Solution : séparer en `Payable`, `Refundable` et `RecurringBillable`. `CashPayment` n'implémente que les deux premières.", "الخلاص كاش يطلّع خطأ في الاشتراك الدوري. الحلّ نقسّمو الواجهة <bdi dir=\"ltr\">(interface)</bdi> لثلاث واجهات حسب الكليون، وهكّا الكاش يطبّق اللي يخصّو برك."]),
    Q(["Quick check: SOLID", "Vérification rapide : SOLID", "تثبّت بسرعة: SOLID"], [
      { q: ["Replacing a `switch(type)` with polymorphism via a common interface mainly enforces:", "Remplacer un `switch(type)` par du polymorphisme via une interface applique surtout :", "تعويض `switch` بواجهة وكلاسات متبادلة يطبّق أساسا:"],
        o: [["OCP (Open/Closed Principle)", "OCP (Ouvert/Fermé)", "مبدأ OCP"], ["LSP (Liskov Substitution)", "LSP (Substitution de Liskov)", "مبدأ LSP"], ["ISP (Interface Segregation)", "ISP (Ségrégation d'interfaces)", "مبدأ ISP"]],
        a: 0, w: [OK, ["LSP checks subtype contracts, not adding variants without modifying code.", "LSP vérifie le contrat des sous-types.", "LSP يخصّ استبدال الكلاس البنت."], ["ISP splits fat interfaces.", "ISP découpe les interfaces trop grosses.", "ISP لتقسيم الواجهات."]],
        e: ["Adding a new type becomes adding a new class without modifying the existing dispatcher (OCP).", "Ajouter un nouveau type revient à ajouter une classe sans modifier le code existant (OCP).", "تزيد نوع جديد بكلاس جديدة من غير ما تعدّل الكود القديم."] },
      { q: ["Why does `new MySqlDatabase()` inside `OrderProcessor` violate DIP?", "Pourquoi `new MySqlDatabase()` dans `OrderProcessor` viole-t-il le DIP ?", "علاش `new MySqlDatabase()` داخل `OrderProcessor` يكسر DIP؟"],
        o: [["Because a high-level business module depends directly on a concrete low-level detail", "Parce qu'un module métier haut niveau dépend directement d'un détail concret bas niveau", "خاطر وحدة عمل عالية المستوى تعتمد مباشرة على تفصيل تحتاني ملموس"], ["Because MySQL is slower than PostgreSQL", "Parce que MySQL est plus lent", "خاطر MySQL أبطأ"], ["Because constructors are forbidden in SOLID", "Parce que les constructeurs sont interdits", "خاطر البنّاء ممنوع"]],
        a: 0, w: [OK, ["DIP is about dependency direction, not database speed.", "DIP concerne le sens des dépendances, pas la vitesse.", "DIP يخصّ اتّجاه التبعية موش السرعة."], ["Constructor injection is actually how DIP is implemented.", "L'injection par constructeur est justement la solution DIP.", "بالعكس، الحقن في البنّاء هو كيفاش نطبّقو DIP."]],
        e: ["Inject an `OrderRepository` interface through the constructor instead.", "On injecte une interface `OrderRepository` par le constructeur.", "نحقنو واجهة `OrderRepository` عبر البنّاء."] }
    ])
  ]);

  /* ---------- p04 lesson: Package Cohesion & Coupling ---------- */
  pg("p04", ["Organizing classes into packages: REP, CCP, CRP and ADP, SDP, SAP", "Organiser les classes en packages : REP, CCP, CRP et ADP, SDP, SAP", "تنظيم الكلاسات في حزم <bdi dir=\"ltr\">(packages)</bdi>: مبادئ التماسك <bdi dir=\"ltr\">(cohésion)</bdi> والترابط <bdi dir=\"ltr\">(couplage)</bdi>"], [
    {
      t: "slide",
      src: "assets/img/cours/arch/oo/p042_1.webp",
      ref: "Chapitre 2 Conception OO · Slide 42",
      caption: { en: "The tension between REP, CCP and CRP: you respect two of them and pay the price written on the opposite side.",
        fr: "La tension entre REP, CCP et CRP : on en respecte deux et on paie le prix écrit sur le côté opposé.",
        aeb: "التوتّر بين <bdi dir=\"ltr\">REP</bdi> و <bdi dir=\"ltr\">CCP</bdi> و <bdi dir=\"ltr\">CRP</bdi>: تحترم زوز منهم وتخلّص الثمن المكتوب في الجهة المقابلة." }
    },
    H(["1. The 3 Package Cohesion principles (what goes inside a package)", "1. Les 3 principes de cohésion (que mettre ensemble dans un package)", "1. مبادئ تماسك الحزم الثلاثة"]),
    LI([
      ["<dfn data-g=\"rep\">REP (Reuse/Release Equivalence)</dfn>: classes reused together must be grouped in a versioned release (semver, changelog).", "<dfn data-g=\"rep\">REP (Équivalence réutilisation/livraison)</dfn> : ce qui est réutilisé ensemble doit être versionné et livré ensemble.", "مبدأ REP: الكلاسات اللي نعاودو نستعملوها مع بعضها لازم تتنشَر مع بعضها برقم إصدار واضح."],
      ["<dfn data-g=\"ccp\">CCP (Common Closure)</dfn>: classes that change for the same reason at the same time belong in the same package (SRP for packages). Favor CCP in an MVP!", "<dfn data-g=\"ccp\">CCP (Fermeture commune)</dfn> : les classes qui changent pour la même raison vont ensemble (SRP des packages). À privilégier en MVP !", "مبدأ CCP: الكلاسات اللي تتبدّل لنفس السبب نحطّوهم مع بعضهم، وهذا نفضّلوه في بداية المشروع MVP."],
      ["<dfn data-g=\"crp\">CRP (Common Reuse)</dfn>: do not force users of a package to depend on classes they do not use (ISP for packages). Favor CRP/REP at maturity.", "<dfn data-g=\"crp\">CRP (Réutilisation commune)</dfn> : ne pas imposer de dépendances inutiles aux utilisateurs d'un package (ISP des packages). À favoriser à maturité.", "مبدأ CRP: ما تجبرش مستعمل حزمة يجبد معاه كلاسات ما يستعملهاش، وهذا نركّزو عليه وقت النضج."]
    ]),
    SL("assets/img/cours/arch/ms25/p014_1.webp", "Microservices Synthèse · Slide 14", ["REP, CCP, and CRP package cohesion principles.", "Principes de cohésion des packages : REP, CCP et CRP.", "مبادئ تماسك الحزم REP و CCP و CRP."]),
    C("intuition", ["The Cohesion Tension Triangle", "Le triangle de tension de la cohésion", "مثلّث التوازن بين مبادئ التماسك"], ["CCP pulls classes TOGETHER (so a change touches only 1 package), while CRP pulls classes APART (so users do not import unused dependencies). You cannot maximize all three simultaneously: early startups prioritize CCP (fast change), mature libraries shift toward REP + CRP (clean reuse).", "CCP pousse à REGROUPER (un changement = 1 package), tandis que CRP pousse à SÉPARER (éviter les imports inutiles). En MVP on privilégie CCP ; à maturité on évolue vers REP et CRP.", "مبدأ CCP يلمّ الكلاسات مع بعضها باش التغيير يكون في بلاصة وحدة، و CRP يفرّقهم باش ما نجرّوش تبعيات زايدة. في البداية نفضّلو CCP، وكي يكبر المشروع نمشيو لـ REP و CRP."]),
    H(["2. The 3 Package Coupling principles (how packages depend on each other)", "2. Les 3 principes de couplage (comment les packages dépendent entre eux)", "2. مبادئ ترابط الحزم الثلاثة"]),
    LI([
      ["<dfn data-g=\"adp\">ADP (Acyclic Dependencies)</dfn>: the dependency graph must be a DAG (no cycles). Two ways to break a cycle A <-> B: (1) apply DIP (extract an interface in A implemented by B), or (2) create a new shared package C that both A and B depend on.", "<dfn data-g=\"adp\">ADP (Dépendances acycliques)</dfn> : aucun cycle dans le graphe. Deux façons de casser un cycle A <-> B : (1) DIP (interface dans A implémentée par B), ou (2) extraire un nouveau package C commun.", "مبدأ ADP: ممنوع الدوائر في التبعيات. نكسرو الدورة إمّا بـ DIP ولا نخرّجو حزمة ثالثة مشتركة."],
      ["<dfn data-g=\"sdp\">SDP (Stable Dependencies)</dfn>: depend in the direction of stability (target package must have lower instability I than caller).", "<dfn data-g=\"sdp\">SDP (Dépendances stables)</dfn> : dépendre vers plus stable (I cible < I appelant).", "مبدأ SDP: السهم ديما يمشي من الأقل ثبات للأكثر ثبات."],
      ["<dfn data-g=\"sap\">SAP (Stable Abstractions)</dfn>: a stable package should be abstract so it can be extended without being modified.", "<dfn data-g=\"sap\">SAP (Abstractions stables)</dfn> : plus un package est stable, plus il doit être abstrait.", "مبدأ SAP: قدّ ما الحزمة تكون ثابتة قدّ ما لازم تكون مجرّدة."]
    ]),
    SL("assets/img/cours/arch/oo/p053_1.webp", "Chapitre 2 Conception OO · Slide 53", ["SAP: aligning stability and abstraction.", "SAP : alignement entre stabilité et abstraction.", "مبدأ SAP: التوافق بين الثبات والتجريد."]),
    SV('<svg viewBox="0 0 560 155" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor"><rect x="20" y="55" width="100" height="44" rx="8" fill="#D55E0022" stroke="#D55E00"/><text x="45" y="81">orders</text><rect x="170" y="55" width="100" height="44" rx="8" fill="#D55E0022" stroke="#D55E00"/><text x="195" y="81">billing</text><text x="95" y="28">Cycle (ADP Violation)</text><rect x="330" y="25" width="190" height="42" rx="8" fill="#009E7322" stroke="#009E73"/><text x="342" y="50">orders (+ BillingPort)</text><rect x="330" y="100" width="190" height="42" rx="8" fill="#56B4E922" stroke="#2F6690"/><text x="345" y="125">billing (implements Port)</text><text x="355" y="15">Fixed via DIP (Acyclic)</text></g><g stroke-width="2" fill="none"><path stroke="#D55E00" d="M120 68 L170 68"/><path stroke="#D55E00" d="M170 86 L120 86"/><path class="flow" stroke="#009E73" d="M425 100 L425 67"/></g></svg>', ["Breaking the orders <-> billing cycle using DIP without adding an extra package.", "Casser le cycle orders <-> billing grâce au DIP sans créer de package supplémentaire.", "كسر الدورة بين orders و billing باستعمال DIP."]),
    C("example", ["Worked example: why cycles cause the 'morning-after syndrome'", "Exemple : pourquoi un cycle crée le « syndrome du lendemain matin »", "مثال: علاش الدورة تعمل متلازمة صباح الغدوة"], ["If `orders` depends on `billing` and `billing` depends on `orders`, they form one giant inseparable unit: when Team Billing changes a method at 6 pm, Team Orders arrives the next morning and their build fails, and neither team can release independently.", "Si `orders` et `billing` forment un cycle, ils sont inséparables : une modification de l'équipe Billing casse le build d'Orders le lendemain matin, et aucune équipe ne peut livrer seule.", "كان orders و billing مربوطين في دورة، أي تغيير من فريق يكسّر خدمة الفريق الآخر الصباح وما ينجّموش ينشرو وحدهم."]),
    Q(["Quick check: Package Cohesion & Coupling", "Vérification rapide : Cohésion et Couplage", "تثبّت بسرعة: التماسك والترابط"], [
      { q: ["A mobile calculator imports `core` just for `MoneyUtils`, pulling in heavy SQL drivers. Which principle is violated?", "Une calculatrice mobile importe `core` juste pour `MoneyUtils`, tirant des drivers SQL. Quel principe est violé ?", "تطبيق آلة حاسبة يجبد حزمة `core` على خاطر دالّة فلوس فيجرّ معاه مكتبات SQL. أنو مبدأ تكسّر؟"],
        o: [["CRP (Common Reuse Principle)", "CRP (Réutilisation commune)", "مبدأ CRP"], ["ADP (Acyclic Dependencies)", "ADP (Dépendances acycliques)", "مبدأ ADP"], ["SAP (Stable Abstractions)", "SAP (Abstractions stables)", "مبدأ SAP"]],
        a: 0, w: [OK, ["There is no dependency cycle here.", "Il n'y a pas de cycle ici.", "ما فمّاش دورة هوني."], ["SAP is about stability vs abstraction.", "SAP concerne stabilité et abstraction.", "SAP يخصّ الثبات والتجريد."]],
        e: ["CRP forbids forcing clients to depend on unused classes inside a package.", "CRP interdit d'imposer des classes inutilisées aux clients d'un package.", "مبدأ CRP يمنع إجبار المستعمل على تبعيات ما يستحقّهاش."] },
      { q: ["At the MVP stage of a startup, which cohesion principle should you favor?", "Au stade MVP d'une startup, quel principe de cohésion privilégier ?", "في مرحلة MVP متاع شركة ناشئة، أنو مبدأ تماسك نفضّلو؟"],
        o: [["CCP (fast, localized changes)", "CCP (changements localisés et rapides)", "مبدأ CCP للتغيير السريع"], ["CRP (maximal splitting)", "CRP (découpage maximal)", "مبدأ CRP للتقسيم الأقصى"], ["SAP only", "SAP uniquement", "مبدأ SAP برك"]],
        a: 0, w: [OK, ["CRP/REP become priorities once the product matures and libraries are reused widely.", "CRP/REP priment à maturité.", "CRP و REP يولّيو أولوية عند النضج."], ["SAP is a coupling principle, not cohesion.", "SAP est un principe de couplage.", "SAP مبدأ ترابط موش تماسك."]],
        e: ["In an MVP, requirements shift fast, so grouping classes that change together (CCP) minimizes friction.", "En MVP les besoins changent vite : regrouper ce qui change ensemble (CCP) réduit le coût.", "في البداية المتطلّبات تتبدّل بسرعة، فـ CCP يسهّل التعديل."] }
    ])
  ]);

  /* ---------- p05 lesson: Package Metrics & Main Sequence ---------- */
  pg("p05", ["Measuring architecture objectively: Ca, Ce, I, A, D and the Main Sequence", "Mesurer l'architecture objectivement : Ca, Ce, I, A, D et la séquence principale", "قيس الهندسة <bdi dir=\"ltr\">(architecture)</bdi> بالأرقام: المقاييس الخمسة والسلسلة الرئيسية <bdi dir=\"ltr\">(séquence principale)</bdi>"], [
    H(["1. The 5 package metrics", "1. Les 5 métriques de packages", "1. مقاييس الحزم الخمسة"]),
    P(["Instead of arguing subjectively about whether a package structure is 'clean', Chapter 2 defines five exact metrics computed from the package dependency graph:", "Au lieu de débattre subjectivement, le Chapitre 2 définit cinq métriques exactes calculées sur le graphe de dépendances :", "عوض الجدال النظري، الفصل الثاني يعطينا خمس مقاييس <bdi dir=\"ltr\">(métriques)</bdi> دقيقة تتحسب مباشرة من مخطّط التبعيات <bdi dir=\"ltr\">(graphe de dépendances)</bdi>:"]),
    M("I = \\frac{C_e}{C_a + C_e}, \\qquad A = \\frac{N_a}{N_c}, \\qquad D = |A + I - 1|", ["Instability I, Abstraction A, and Distance to the Main Sequence D (all in [0, 1]).", "Instabilité I, Abstraction A et Distance à la séquence principale D (toutes dans [0, 1]).", "عدم الاستقرار I والتجريد A والمسافة D كلّهم بين 0 و 1."]),
    ST([
      [["Count incoming dependencies Ca (Afferent: external packages depending on this package) and outgoing dependencies Ce (Efferent: external packages this package depends on). Sanity check: across the whole graph, sum(Ca) = sum(Ce) = total number of arrows!", "Compter Ca (afférent : packages entrants qui dépendent de moi) et Ce (efférent : packages dont je dépends). Vérification : somme(Ca) = somme(Ce) = nombre total de flèches !", "احسب Ca (قدّاش من حزمة تعتمد عليك) و Ce (قدّاش من حزمة تعتمد عليها). تثبّت ديما إنّو مجموع Ca يساوي مجموع Ce يساوي عدد الأسهم."], "\\sum C_a = \\sum C_e = |E|"],
      [["Compute <dfn data-g=\"instability\">Instability I</dfn>. I = 0 means maximally stable (everyone depends on it, it depends on nobody); I = 1 means maximally unstable (nobody depends on it).", "Calculer l'<dfn data-g=\"instability\">Instabilité I</dfn>. I = 0 signifie très stable (responsable) ; I = 1 signifie très instable (indépendant).", "احسب عدم الاستقرار I: الصفر معناه ثابت برشا والواحد معناه غير مستقر."], "I = \\frac{C_e}{C_a + C_e}"],
      [["Compute Abstraction A from the number of abstract classes/interfaces Na and total classes Nc.", "Calculer l'Abstraction A à partir du nombre de classes abstraites/interfaces Na et du total Nc.", "احسب التجريد A بقسمة عدد الكلاسات المجرّدة والواجهات على مجموع الكلاسات."], "A = \\frac{N_a}{N_c}"],
      [["Compute the <dfn data-g=\"main_sequence\">Distance D</dfn> to the Main Sequence (A + I = 1). D = 0 is ideal; D near 1 flags a severe architectural smell.", "Calculer la <dfn data-g=\"main_sequence\">Distance D</dfn> à la séquence principale (A + I = 1). D = 0 est idéal ; D proche de 1 signale une zone dangereuse.", "احسب المسافة D عن السلسلة الرئيسية: قريبة من 0 ممتازة، وقريبة من 1 خطر معماري."], "D = |A + I - 1|"]
    ]),
    SL("assets/img/cours/arch/oo/p055_1.webp", "Chapitre 2 Conception OO · Slide 55", ["Formulas for Ca, Ce, Instability I and Abstraction A.", "Formules de Ca, Ce, Instabilité I et Abstraction A.", "قوانين Ca و Ce و I و A من الدرس."]),
    SL("assets/img/cours/arch/oo/p057_1.webp", "Chapitre 2 Conception OO · Slide 57", ["Main Sequence graph: Zone of Pain (0,0) vs Zone of Uselessness (1,1).", "Graphe de la séquence principale : zone de douleur (0,0) vs zone d'inutilité (1,1).", "مخطّط السلسلة الرئيسية <bdi dir=\"ltr\">(séquence principale)</bdi> ومنطقة الألم <bdi dir=\"ltr\">(zone de douleur)</bdi> ومنطقة عدم الفائدة <bdi dir=\"ltr\">(zone d'inutilité)</bdi>."]),
    C("intuition", ["Zone of Pain vs Zone of Uselessness", "Zone de douleur vs Zone d'inutilité", "منطقة الألم مقابل منطقة عدم الفائدة"], ["At (I = 0, A = 0) sits the Zone of Pain: many packages depend on a concrete package (like JDBC persistence). Changing it hurts everyone! At (I = 1, A = 1) sits the Zone of Uselessness: abstract interfaces that nobody depends on (dead code). Every healthy package lies near the diagonal A + I = 1.", "En (I = 0, A = 0) : Zone de douleur, un package concret dont tout le monde dépend (ex. JDBC) -- très rigide ! En (I = 1, A = 1) : Zone d'inutilité, des abstractions inutilisées. Les packages sains suivent la diagonale A + I = 1.", "في (0, 0) نلقاو منطقة الألم <bdi dir=\"ltr\">(zone de douleur)</bdi>: حزمة ملموسة <bdi dir=\"ltr\">(package concret)</bdi> وبرشا يعتمدو عليها، أي تعديل فيها يوجّع الكل. وفي (1, 1) نلقاو منطقة عدم الفائدة <bdi dir=\"ltr\">(zone d'inutilité)</bdi>: واجهات مجرّدة <bdi dir=\"ltr\">(abstractions)</bdi> ما يستعملها حدّ."]),
    SV('<svg viewBox="0 0 540 210" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor"><rect x="170" y="15" width="180" height="170" fill="none" stroke="currentColor"/><path d="M170 185 A70 70 0 0 1 240 185 L170 185 Z" fill="#D55E0033"/><circle cx="170" cy="185" r="52" fill="#D55E0022"/><circle cx="350" cy="15" r="52" fill="#CC79A722"/><line x1="170" y1="15" x2="350" y2="185" stroke="#009E73" stroke-width="2.5" stroke-dasharray="6 4"/><text x="125" y="24">A = 1</text><text x="125" y="188">A = 0</text><text x="165" y="202">I = 0</text><text x="338" y="202">I = 1</text><text x="15" y="165" fill="#D55E00">Zone of Pain (0,0)</text><text x="365" y="38" fill="#CC79A7">Zone of Uselessness (1,1)</text><text x="235" y="95" fill="#009E73">Main Sequence</text><circle cx="178" cy="178" r="6" fill="#D55E00"/><text x="188" y="176">persistence</text><circle cx="242" cy="151" r="6" fill="#2F6690"/><text x="252" y="155">orders</text></g></svg>', ["The (I, A) plane showing ShopFlow's persistence package trapped in the Zone of Pain.", "Le plan (I, A) montrant le package persistence de ShopFlow dans la zone de douleur.", "المستوى (I, A) يبيّن حزمة persistence حاصلة في منطقة الألم."]),
    C("example", ["Worked example: Course QCM calculation (Slide 58)", "Exemple du cours (Slide 58)", "مثال حسابي من الدرس (Slide 58)"], ["A package has Ca = 15, Ce = 0, Na = 0, Nc = 10. Then I = 0 / (15 + 0) = 0 (maximally stable), A = 0 / 10 = 0 (fully concrete), and D = |0 + 0 - 1| = 1. Diagnosis: Zone of Pain! Note the exception: standard libraries like `java.lang.String` sit at (0,0) safely only because they almost never change.", "Un package a Ca = 15, Ce = 0, Na = 0, Nc = 10. Donc I = 0, A = 0 et D = 1 : Zone de douleur ! Exception connue : les bibliothèques très stables qui ne changent jamais (ex. `java.lang.String`).", "حزمة فيها Ca=15 و Ce=0 و Na=0 و Nc=10: تعطينا I=0 و A=0 و D=1، يعني منطقة الألم! الاستثناء الوحيد هو المكتبات القياسية اللي ما تتبدّلش أبدا."]),
    Q(["Quick check: Package metrics", "Vérification rapide : Métriques", "تثبّت بسرعة: مقاييس الحزم"], [
      { q: ["A package has Ca = 3, Ce = 1, Na = 3, Nc = 4. What are I, A and D?", "Un package a Ca = 3, Ce = 1, Na = 3, Nc = 4. Que valent I, A et D ?", "حزمة فيها Ca=3 و Ce=1 و Na=3 و Nc=4. قدّاش I و A و D؟"],
        o: [["I = 0.25, A = 0.75, D = 0", "I = 0,25, A = 0,75, D = 0", "القيم I = 0.25 و A = 0.75 و D = 0"], ["I = 0.75, A = 0.25, D = 1", "I = 0,75, A = 0,25, D = 1", "القيم I = 0.75 و A = 0.25 و D = 1"], ["I = 0.33, A = 0.75, D = 0.08", "I = 0,33, A = 0,75, D = 0,08", "القيم I = 0.33 و A = 0.75 و D = 0.08"]],
        a: 0, w: [OK, ["You swapped Ca and Ce in I = Ce/(Ca+Ce).", "Tu as inversé Ca et Ce dans I.", "قلبت Ca و Ce في القانون."], ["Denominator is Ca + Ce = 4, not Ca = 3.", "Le dénominateur est Ca + Ce = 4, pas 3.", "المقام هو مجموع Ca + Ce يعني 4."]],
        e: ["I = 1/4 = 0.25, A = 3/4 = 0.75, D = |0.75 + 0.25 - 1| = 0 (right on the Main Sequence!).", "I = 1/4 = 0,25, A = 3/4 = 0,75, D = |0,75 + 0,25 - 1| = 0.", "المسافة تساوي صفر، يعني الحزمة على السلسلة الرئيسية بالضبط."] },
      { q: ["A package with I = 0.95 and A = 0.95 lies in:", "Un package avec I = 0,95 et A = 0,95 se trouve dans :", "حزمة فيها I = 0.95 و A = 0.95 موجودة في:"],
        o: [["Zone of Pain", "Zone de douleur", "منطقة الألم"], ["Zone of Uselessness", "Zone d'inutilité", "منطقة عدم الفائدة"], ["The Main Sequence", "La séquence principale", "السلسلة الرئيسية"]],
        a: 1, w: [["Zone of Pain is near (0, 0).", "La zone de douleur est près de (0, 0).", "منطقة الألم قريبة من (0, 0)."], OK, ["On the Main Sequence, A + I = 1 (here A + I = 1.9, D = 0.9).", "Sur la séquence principale A + I = 1 (ici D = 0,9).", "على السلسلة الرئيسية المجموع 1، وهنا 1.9."]],
        e: ["Near (1, 1) means abstract interfaces that almost nobody uses.", "Près de (1, 1) : des abstractions dont presque personne ne dépend.", "قريب من (1, 1) معناه واجهات مجرّدة ما يستعملها حدّ."] }
    ])
  ], VID_p05);

  /* ---------- p06 lab ---------- */
  pg("p06", ["Experiment with Ca, Ce, Na, Nc and watch the package move across the (I, A) plane", "Expérimente avec Ca, Ce, Na, Nc et observe le déplacement dans le plan (I, A)", "جرّب تبدّل المقاييس <bdi dir=\"ltr\">(métriques)</bdi> وشوف الحزمة تتحرّك في المخطّط"], [
    { t: "sim", id: "arch_metrics", title: X(["Interactive Package Metrics & Main Sequence Explorer", "Explorateur interactif des métriques et de la séquence principale", "محاكي مقاييس الحزم والسلسلة الرئيسية"]) },
    C("tip", ["Guided experiments to try", "Expériences guidées à tester", "تجارب مهمّة جرّبها في المحاكي"], ["1. Click 'Failure: Zone of Pain' (ShopFlow persistence: Ca=2, Ce=0, Na=0, Nc=9 -> D=1.00). 2. Now simulate applying DIP by extracting 5 interfaces into the core (set Na=5, Nc=9 -> watch D drop!). 3. Click 'Zone of Uselessness' and see why unused interfaces waste effort (YAGNI).", "1. Clique sur « Zone de douleur » (persistence de ShopFlow : D=1,00). 2. Simule le DIP en ajoutant des abstractions (Na=5) et observe D diminuer. 3. Teste « Zone d'inutilité » pour voir le lien avec YAGNI.", "أوّلا اضغط على منطقة الألم وشوف D=1، ثانيا زيد في Na وشوف النقطة تقرب من الخطّ الأخضر، ثالثا جرّب منطقة عدم الفائدة."])
  ]);

  /* ---------- p07 graded quiz ---------- */
  pg("p07", ["Graded QCM on SOLID, Cohesion, Coupling and Metrics", "QCM noté sur SOLID, cohésion, couplage et métriques", "اختبار مقيّم في SOLID والتماسك والترابط"], [
    Q(["QCM: SOLID & Package Architecture (10 questions)", "QCM : SOLID et architecture des packages (10 questions)", "أسئلة اختيار: SOLID والحزم (10 أسئلة)"], [
      { q: ["Which symptom describes making a dirty hack because following the architecture is too slow or hard?", "Quel symptôme décrit un bricolage sale parce que respecter l'architecture est trop lourd ?", "أنو عرض يصير كي الحلّ الترقيعي يكون أسهل من احترام الهندسة؟"],
        o: [["Viscosity", "Viscosité", "اللزوجة"], ["Opacity", "Opacité", "الغموض"], ["Immobility", "Immobilité", "الجمود"]],
        a: 0, w: [OK, ["Opacity means hard to read.", "L'opacité concerne la lisibilité.", "الغموض يخصّ القراية."], ["Immobility blocks reuse.", "L'immobilité bloque la réutilisation.", "الجمود يمنع إعادة الاستعمال."]],
        e: ["Viscosity makes doing the right thing harder than doing the wrong thing.", "La viscosité rend la bonne solution plus pénible que le bricolage.", "اللزوجة تخلي الترقيع أسهل من الحلّ النظيف."] },
      { q: ["A class `Invoice` calculates totals, prints HTML, and writes to SQL. Which principle is violated first?", "Une classe `Invoice` calcule les totaux, génère du HTML et écrit en SQL. Quel principe est violé en premier ?", "كلاس `Invoice` تحسب وتعمل HTML وتسجّل في SQL. أنو مبدأ تكسّر؟"],
        o: [["SRP", "SRP", "مبدأ SRP"], ["LSP", "LSP", "مبدأ LSP"], ["ADP", "ADP", "مبدأ ADP"]],
        a: 0, w: [OK, ["LSP is about inheritance contracts.", "LSP concerne l'héritage.", "LSP يخصّ الوراثة."], ["ADP is about package cycles.", "ADP concerne les cycles de packages.", "ADP يخصّ دوائر الحزم."]],
        e: ["It has 3 distinct reasons to change (business rules, UI format, DB schema), violating SRP.", "Elle a 3 raisons de changer, violant SRP.", "عندها 3 أسباب مختلفة للتغيير وهذا يكسر SRP."] },
      { q: ["`CashPayment.recurringCharge()` throws `UnsupportedOperationException`. This violates:", "`CashPayment.recurringCharge()` lève `UnsupportedOperationException`. Cela viole :", "دالّة `recurringCharge()` في `CashPayment` تطلّع خطأ. هذا يكسر:"],
        o: [["LSP (and reveals an ISP issue)", "LSP (et révèle un problème ISP)", "مبدأ LSP ويكشف مشكل ISP"], ["REP", "REP", "مبدأ REP"], ["YAGNI", "YAGNI", "مبدأ YAGNI"]],
        a: 0, w: [OK, ["REP is about package releases.", "REP concerne les versions de packages.", "REP يخصّ إصدارات الحزم."], ["YAGNI is about avoiding speculative complexity.", "YAGNI évite la sur-ingénierie.", "YAGNI ضدّ التعقيد الزايد."]],
        e: ["A client holding a `PaymentMethod` expects `recurringCharge()` to work; throwing breaks LSP.", "Un client qui appelle `recurringCharge()` sur `PaymentMethod` plante : violation LSP.", "الكليون يستنّى الدالّة تخدم، فإطلاق خطأ يكسر LSP."] },
      { q: ["Which package principle corresponds to SRP at the package level?", "Quel principe de package correspond au SRP au niveau des packages ?", "أنو مبدأ حزم يقابل SRP على مستوى الحزم؟"],
        o: [["CCP (Common Closure Principle)", "CCP (Fermeture commune)", "مبدأ CCP"], ["CRP (Common Reuse Principle)", "CRP (Réutilisation commune)", "مبدأ CRP"], ["SDP (Stable Dependencies Principle)", "SDP (Dépendances stables)", "مبدأ SDP"]],
        a: 0, w: [OK, ["CRP corresponds to ISP.", "CRP correspond à ISP.", "CRP يقابل ISP."], ["SDP is a coupling principle.", "SDP est un principe de couplage.", "SDP مبدأ ترابط."]],
        e: ["CCP groups classes that change for the same reason into one package.", "CCP regroupe les classes qui changent pour la même raison.", "مبدأ CCP يجمّع الكلاسات اللي تتبدّل لنفس السبب."] },
      { q: ["If `orders` (I = 0.40) depends on `billing` (I = 0.67), which principle is violated?", "Si `orders` (I = 0,40) dépend de `billing` (I = 0,67), quel principe est violé ?", "كان `orders` (I=0.40) تعتمد على `billing` (I=0.67)، أنو مبدأ تكسّر؟"],
        o: [["SDP (depending on a less stable package)", "SDP (dépendre d'un package moins stable)", "مبدأ SDP خاطر اعتمدت على أقل ثبات"], ["REP", "REP", "مبدأ REP"], ["OCP", "OCP", "مبدأ OCP"]],
        a: 0, w: [OK, ["REP is about versioned reuse.", "REP concerne le versionnement.", "REP للتسليم بإصدار."], ["OCP is class-level.", "OCP est au niveau classe.", "OCP على مستوى الكلاسات."]],
        e: ["SDP requires dependencies to point toward lower I (more stable packages).", "SDP impose de dépendre vers un I plus faible (plus stable).", "السهم لازم يمشي ديما نحو I أصغر."] },
      { q: ["In any package dependency graph, `sum(Ca)` is always equal to:", "Dans tout graphe de dépendances de packages, `somme(Ca)` est toujours égale à :", "في أي مخطّط تبعيات حزم، مجموع `Ca` يساوي ديما:"],
        o: [["`sum(Ce)` and the total number of dependency arrows", "`somme(Ce)` et le nombre total de flèches", "مجموع `Ce` وعدد الأسهم الكل"], ["The total number of classes Nc", "Le nombre total de classes Nc", "مجموع الكلاسات Nc"], ["Zero", "Zéro", "صفر"]],
        a: 0, w: [OK, ["Nc counts classes inside packages, not inter-package edges.", "Nc compte les classes, pas les flèches entre packages.", "Nc يحسب الكلاسات موش الأسهم."], ["Only if there are no dependencies at all.", "Seulement s'il n'y a aucune dépendance.", "كان ما فمّا حتّى تبعية برك."]],
        e: ["Every arrow leaves one package (+1 to Ce) and enters one package (+1 to Ca).", "Chaque flèche sort d'un package (+1 Ce) et entre dans un autre (+1 Ca).", "كل سهم يخرج من حزمة ويدخل لحزمة، فالمجموع متساوي."] },
      { q: ["What are the two valid ways to break a cycle A <-> B (ADP)?", "Quelles sont les deux façons valides de casser un cycle A <-> B (ADP) ?", "شنوّة الطريقتين الصحيحين باش نكسرو دورة A <-> B؟"],
        o: [["Apply DIP (interface in A implemented by B) OR extract a common package C", "Appliquer DIP (interface dans A implémentée par B) OU extraire un package commun C", "تطبيق DIP ولا استخراج حزمة مشتركة C"], ["Merge the entire application into one class", "Fusionner toute l'app dans une seule classe", "دمج التطبيق الكل في كلاس وحدة"], ["Delete all interfaces", "Supprimer toutes les interfaces", "حذف الواجهات الكل"]],
        a: 0, w: [OK, ["Merging destroys modularity.", "Fusionner détruit la modularité.", "الدمج يفسد الهيكلة."], ["Deleting interfaces worsens coupling.", "Supprimer les interfaces aggrave le couplage.", "حذف الواجهات يزيد الترابط."]],
        e: ["DIP is often preferred because it adds no extra package and increases abstraction of the stable side.", "DIP est souvent préféré car il ne crée pas de package supplémentaire et rend la cible abstraite.", "غالبا نختارو DIP خاطر ما يزيدش حزمة أخرى ويرفع تجريد النواة."] },
      { q: ["A package with Ca = 2, Ce = 0, Na = 0, Nc = 9 has distance D equal to:", "Un package avec Ca = 2, Ce = 0, Na = 0, Nc = 9 a une distance D égale à :", "حزمة فيها Ca=2 و Ce=0 و Na=0 و Nc=9 قدّاش المسافة D متاعها؟"],
        o: [["1", "1", "تساوي 1"], ["0", "0", "تساوي 0"], ["0.5", "0,5", "تساوي 0.5"]],
        a: 0, w: [OK, ["I = 0 and A = 0, so |0 + 0 - 1| = 1, not 0.", "I = 0 et A = 0, donc |0 + 0 - 1| = 1.", "الحساب يعطي |0 + 0 - 1| = 1."], ["Check |A + I - 1| with A = 0, I = 0.", "Vérifie |A + I - 1| avec A = 0, I = 0.", "ثبّت في القانون مع A=0 و I=0."]],
        e: ["I = 0, A = 0 -> D = 1 (ShopFlow `persistence` in the Zone of Pain).", "I = 0, A = 0 -> D = 1 (`persistence` de ShopFlow en zone de douleur).", "هاذي بالضبط حالة `persistence` في TP2 في منطقة الألم."] },
      { tf: true, q: ["Creating one tiny interface per single method can backfire by exploding interface count and hurting cohesion.", "Créer une interface par méthode risque une explosion d'interfaces nuisant à la lisibilité.", "صنع واجهة صغيرة لكل دالّة وحدها ينجّم يضرّ القراية ويكثّر الواجهات."],
        e: ["ISP groups methods used together by the same client, not blindly one method per interface.", "ISP regroupe les méthodes utilisées ensemble par un même client.", "مبدأ ISP يجمّع الدوال اللي يستعملها نفس الكليون مع بعضها."] },
      { tf: false, q: ["A package with I = 0 is maximally unstable.", "Un package avec I = 0 est maximalement instable.", "حزمة فيها I = 0 تكون غير مستقرة بالكل."],
        e: ["I = 0 means Ce = 0 (depends on nothing) and Ca > 0 (others depend on it): maximally STABLE.", "I = 0 signifie Ce = 0 : maximalement STABLE.", "العكس: الصفر معناه ثابت برشا والواحد هو غير المستقر."] }
    ], true),
    { t: "h2", text: { en: "Flashcards", fr: "Cartes de révision", aeb: "بطاقات المراجعة" } },
    {
      t: "flash",
      cards: [
        {
          id: "m1f1",
          q: { en: "Rigidity or fragility?", fr: "Rigidité ou fragilité ?" },
          a: { en: "Rigidity: one small change forces many other changes. Fragility: one change breaks something unrelated.",
            fr: "Rigidité : un petit changement en impose beaucoup d'autres. Fragilité : un changement casse autre chose, sans rapport." }
        },
        {
          id: "m1f2",
          q: { en: "What does SRP say?", fr: "Que dit SRP ?" },
          a: { en: "One class has only one reason to change.", fr: "Une classe n'a qu'une seule raison de changer." }
        },
        {
          id: "m1f3",
          q: { en: "What does OCP say, and how do you respect it?", fr: "Que dit OCP, et comment le respecter ?" },
          a: { en: "Open for extension, closed for modification. A new case is a new class behind an interface, not a new branch of a switch.",
            fr: "Ouvert à l'extension, fermé à la modification. Un nouveau cas est une nouvelle classe derrière une interface, pas une branche de plus dans un switch." }
        },
        {
          id: "m1f4",
          q: { en: "CashPayment throws an exception in recurringCharge(). Which principles are broken?",
            fr: "CashPayment lève une exception dans recurringCharge(). Quels principes sont violés ?" },
          a: { en: "LSP: the subtype does not keep the contract. ISP: the interface is too fat. Split it by client need.",
            fr: "LSP : le sous-type ne tient pas le contrat. ISP : l'interface est trop grosse. On la découpe selon le besoin des clients." }
        },
        {
          id: "m1f5",
          q: { en: "In DIP, who owns the interface?", fr: "Dans DIP, à qui appartient l'interface ?" },
          a: { en: "The high-level module. The low-level class (SQL, email) implements it, so the dependency arrow is reversed.",
            fr: "Au module de haut niveau. La classe de bas niveau (SQL, email) l'implémente, donc la flèche de dépendance s'inverse." }
        },
        {
          id: "m1f6",
          q: { en: "What are Ca and Ce?", fr: "Que sont Ca et Ce ?" },
          a: { en: "Ca: incoming dependencies (who depends on me). Ce: outgoing dependencies (who I depend on).",
            fr: "Ca : dépendances entrantes (qui dépend de moi). Ce : dépendances sortantes (de qui je dépends)." }
        },
        {
          id: "m1f7",
          q: { en: "Give the formulas of I, A and D.", fr: "Donne les formules de I, A et D." },
          a: { en: "$I = \\frac{C_e}{C_a + C_e}$, $A = \\frac{N_a}{N_c}$, $D = |A + I - 1|$",
            fr: "$I = \\frac{C_e}{C_a + C_e}$, $A = \\frac{N_a}{N_c}$, $D = |A + I - 1|$" }
        },
        {
          id: "m1f8",
          q: { en: "Ca = 15, Ce = 0, Na = 0, Nc = 10. Diagnosis?", fr: "Ca = 15, Ce = 0, Na = 0, Nc = 10. Diagnostic ?" },
          a: { en: "I = 0, A = 0, D = 1: zone of pain. Many packages depend on it and it is fully concrete.",
            fr: "I = 0, A = 0, D = 1 : zone de douleur. Beaucoup de paquets en dépendent et il est entièrement concret." }
        },
        {
          id: "m1f9",
          q: { en: "ADP, SDP, SAP: one idea for each.", fr: "ADP, SDP, SAP : une idée pour chacun." },
          a: { en: "ADP: no cycle. SDP: depend on something more stable than you. SAP: what is stable must be abstract.",
            fr: "ADP : pas de cycle. SDP : dépendre de plus stable que soi. SAP : ce qui est stable doit être abstrait." }
        },
        {
          id: "m1f10",
          q: { en: "REP, CCP, CRP: one idea for each.", fr: "REP, CCP, CRP : une idée pour chacun." },
          a: { en: "REP: what is reused together is released together. CCP: what changes together stays together. CRP: do not impose classes that the user does not need.",
            fr: "REP : ce qui se réutilise ensemble se livre ensemble. CCP : ce qui change ensemble reste ensemble. CRP : ne pas imposer des classes dont l'utilisateur n'a pas besoin." }
        },
        {
          id: "m1f11",
          q: { en: "Two ways to break a cycle between two packages?", fr: "Deux façons de casser un cycle entre deux paquets ?" },
          a: { en: "Apply DIP (an interface in one, implemented in the other), or create a third package that both depend on.",
            fr: "Appliquer DIP (une interface dans l'un, implémentée dans l'autre), ou créer un troisième paquet dont les deux dépendent." }
        }
      ]
    }
  ]);

  /* ---------- p08 TD: TP2 ShopFlow ---------- */
  pg("p08", ["Complete solved audit of ShopFlow (TP2: SOLID + Package Metrics)", "Audit complet corrigé de ShopFlow (TP2 : SOLID + Métriques de packages)", "الحلّ الكامل لتطبيق ShopFlow: إعادة هيكلة SOLID وتدقيق الحزم"], [
    {
      t: "callout",
      kind: "warning",
      title: { en: "No official correction", fr: "Pas de correction officielle", aeb: "ما فمّاش إصلاح رسمي" },
      text: { en: "The statement below is the full text of the TP2 PDF (4 pages). No teacher correction was found, so the answers are proposed ones. One ambiguity: the course defines Ca and Ce by counting <b>classes</b>, but the TP only gives the arrows between <b>packages</b>, so here each arrow counts for one.",
        fr: "L'énoncé ci-dessous est le texte complet du PDF du TP2 (4 pages). Aucune correction de l'enseignante n'a été trouvée : les réponses sont proposées. Une ambiguïté : le cours définit Ca et Ce en comptant des <b>classes</b>, mais le TP ne donne que les flèches entre <b>packages</b> ; ici, chaque flèche compte donc pour un.",
        aeb: "النصّ اللي لوطة هو النصّ الكامل متاع <bdi dir=\"ltr\">TP2</bdi> (4 صفحات). ما لقيناش إصلاح متاع الأستاذة، يعني الإجابات مقترحة. حاجة موش واضحة: الدرس يحسب <bdi dir=\"ltr\">Ca</bdi> و <bdi dir=\"ltr\">Ce</bdi> بعدد الكلاسات، أمّا التمرين يعطي كان الأسهم بين الحزم، على هذاكا كل سهم يتحسب واحد." }
    },
    {
      t: "exercise",
      title: { en: "TP2, Part 1 (1.1): SOLID, diagnosis", fr: "TP2, partie 1 (1.1) : SOLID, diagnostic" },
      source: "TP2_SOLID_Cohesion_Couplage.pdf · INSAT, Chapitre 2",
      official: false,
      statement: { en: "<p><i>Translation (the original is in French).</i></p><p><b>TP2: SOLID refactoring and package analysis. Chapter 2: rules of object-oriented software design.</b></p><p><b>Context</b></p><p>You are an engineer in the ShopFlow team, a two-year-old e-commerce application. Each evolution (new means of payment, new notification channel, new tax rule) costs more and more. You are asked for a design audit, then a targeted refactoring.</p><p>Guiding principle: apply the golden rules without over-engineering. Each abstraction introduced must be justified by a real need (YAGNI).</p><p><b>Part 1: SOLID. Existing code</b></p>",
        fr: "<p><b>TP2 : Refactoring SOLID et analyse de packages. Chapitre 2 : Règles de conception logicielle orientée objet</b></p><p><b>Contexte</b></p><p>Vous êtes ingénieur(e) dans l'équipe ShopFlow, une application de commerce en ligne vieille de deux ans. Chaque évolution (nouveau moyen de paiement, nouveau canal de notification, nouvelle règle fiscale) coûte de plus en plus cher. On vous demande un audit de conception, puis un refactoring ciblé.</p><p>Principe directeur : appliquer les règles d'or sans sur-ingénierie. Chaque abstraction introduite doit être justifiée par un besoin réel (YAGNI).</p><p><b>Partie 1 : SOLID. Code existant</b></p>" },
      blocks: [
        {
          t: "code",
          lang: "java",
          code: "public class OrderProcessor {\n    public double process(Order order, String paymentType, String notifType) {\n        double total = 0;\n        for (Item i : order.getItems()) total += i.getPrice() * i.getQty();\n        if (order.getCustomerType().equals(\"VIP\")) total *= 0.9;\n\n        switch (paymentType) {\n            case \"CREDIT_CARD\": System.out.println(\"Débit CB : \" + total); break;\n            case \"PAYPAL\":      System.out.println(\"PayPal : \" + total);   break;\n            case \"CASH\":        System.out.println(\"Espèces : \" + total);  break;\n            default: throw new IllegalArgumentException(paymentType);\n        }\n\n        MySqlDatabase db = new MySqlDatabase(\"jdbc:mysql://localhost/shop\");\n        db.save(order, total);\n\n        if (notifType.equals(\"EMAIL\"))\n            new SmtpClient().send(order.getEmail(), \"Commande validée\");\n        else if (notifType.equals(\"SMS\"))\n            new SmsGateway().send(order.getPhone(), \"Commande validée\");\n        return total;\n    }\n}"
        },
        {
          t: "code",
          lang: "java",
          code: "public interface PaymentMethod {\n    void pay(double amount);\n    void refund(double amount);\n    void recurringCharge(double amount);   // abonnements\n}\n\npublic class CashPayment implements PaymentMethod {\n    public void pay(double a)             { /* encaissement */ }\n    public void refund(double a)          { /* remboursement */ }\n    public void recurringCharge(double a) { throw new UnsupportedOperationException(); }\n}"
        },
        {
          t: "p",
          text: { en: "<b>1.1 Diagnosis.</b> Complete the table for OrderProcessor and PaymentMethod:",
            fr: "<b>1.1 Diagnostic.</b> Complétez le tableau pour OrderProcessor et PaymentMethod :" }
        },
        {
          t: "table",
          head: [
            { en: "Symptom (rigidity, fragility, immobility, viscosity, repetition, opacity, complexity)",
              fr: "Symptôme (rigidité, fragilité, immobilité, viscosité, répétition, opacité, complexité)" },
            { en: "Line or area concerned", fr: "Ligne ou zone concernée" },
            { en: "SOLID principle violated", fr: "Principe SOLID violé" }
          ],
          rows: [["...", "...", "..."]]
        }
      ],
      solution: {
        blocks: [
          {
            t: "table",
            head: [
              { en: "Symptom", fr: "Symptôme" },
              { en: "Line or area concerned", fr: "Ligne ou zone concernée" },
              { en: "SOLID principle violated", fr: "Principe SOLID violé" }
            ],
            rows: [
              [
                { en: "Rigidity: one class has 4 reasons to change (price, payment, storage, notification)",
                  fr: "Rigidité : une classe a 4 raisons de changer (prix, paiement, stockage, notification)" },
                { en: "The whole method process()", fr: "Toute la méthode process()" },
                "SRP"
              ],
              [
                { en: "Rigidity: a new means of payment reopens a tested class", fr: "Rigidité : un nouveau moyen de paiement rouvre une classe testée" },
                "switch (paymentType)",
                "OCP"
              ],
              [
                { en: "Viscosity: the easy way to add a channel is one more else if",
                  fr: "Viscosité : la solution facile pour ajouter un canal est un else if de plus" },
                "if (notifType...) else if",
                "OCP"
              ],
              [
                { en: "Fragility: a change on the discount can break payment or saving, in the same method",
                  fr: "Fragilité : une modification de la remise peut casser le paiement ou l'enregistrement, dans la même méthode" },
                "total *= 0.9",
                "SRP, OCP"
              ],
              [
                { en: "Immobility: process() cannot be reused or tested without MySQL and an SMTP server",
                  fr: "Immobilité : process() ne peut être ni réutilisée ni testée sans MySQL et un serveur SMTP" },
                "new MySqlDatabase(...), new SmtpClient(), new SmsGateway()",
                "DIP"
              ],
              [
                { en: "Fragility: a subtype fails at run time", fr: "Fragilité : un sous-type échoue à l'exécution" },
                "CashPayment.recurringCharge()",
                "LSP"
              ],
              [
                { en: "Needless dependency: every payment must implement subscriptions", fr: "Dépendance inutile : tout paiement doit implémenter les abonnements" },
                { en: "PaymentMethod, 3 methods for different clients", fr: "PaymentMethod, 3 méthodes pour des clients différents" },
                "ISP"
              ]
            ]
          },
          {
            t: "p",
            text: { en: "An unknown <code>notifType</code> is also ignored silently (no final <code>else</code>), while an unknown <code>paymentType</code> throws an exception: two different behaviours for the same kind of error.",
              fr: "Un <code>notifType</code> inconnu est en plus ignoré en silence (pas de <code>else</code> final), alors qu'un <code>paymentType</code> inconnu lève une exception : deux comportements différents pour la même erreur." }
          },
          {
            t: "p",
            text: { en: "<i><b>Source:</b> Chapitre 2 (Principes de conception OO), slides 6 to 12 (the 7 risks) and 13 to 24 (the 5 SOLID principles; slide 15 is the same switch).</i>",
              fr: "<i><b>Source :</b> Chapitre 2 (Principes de conception OO), diapositives 6 à 12 (les 7 risques) et 13 à 24 (les 5 principes SOLID ; la diapositive 15 contient le même switch).</i>" }
          }
        ]
      }
    },
    {
      t: "exercise",
      title: { en: "TP2, Part 1 (1.2): refactoring SRP, OCP, DIP", fr: "TP2, partie 1 (1.2) : refactoring SRP, OCP, DIP" },
      source: "TP2_SOLID_Cohesion_Couplage.pdf · INSAT, Chapitre 2",
      official: false,
      statement: { en: "<p><b>1.2 Refactoring SRP, OCP, DIP</b></p><p>Refactor OrderProcessor so that:</p><ol><li>SRP: each responsibility is isolated in its own class (calculation of the total and discount, payment, persistence, notification).</li><li>OCP: adding a CRYPTO means of payment requires no modification of OrderProcessor.</li><li>DIP: OrderProcessor depends only on abstractions (OrderRepository, Notifier, PaymentMethod, DiscountPolicy), injected by the constructor.</li></ol><p>Deliverable: refactored code.</p>",
        fr: "<p><b>1.2 Refactoring SRP, OCP, DIP</b></p><p>Refactorez OrderProcessor pour que :</p><ol><li>SRP: Chaque responsabilité soit isolée dans sa propre classe (calcul du total et remise, paiement, persistance, notification).</li><li>OCP: L'ajout d'un moyen de paiement CRYPTO ne nécessite aucune modification de OrderProcessor.</li><li>DIP: OrderProcessor ne dépend que d'abstractions (OrderRepository, Notifier, PaymentMethod, DiscountPolicy), injectées par constructeur.</li></ol><p>Livrable : Code Refactorisé.</p>" },
      blocks: [],
      solution: {
        blocks: [
          {
            t: "p",
            text: { en: "<b>Abstractions</b> (four for OrderProcessor, plus the two optional payment capabilities of question 1.3):",
              fr: "<b>Abstractions</b> (quatre pour OrderProcessor, plus les deux capacités de paiement optionnelles de la question 1.3) :" }
          },
          {
            t: "code",
            lang: "java",
            code: "interface DiscountPolicy  { double apply(Order order, double amount); }\ninterface PaymentMethod   { void pay(double amount); }\ninterface Refundable      { void refund(double amount); }\ninterface Subscribable    { void recurringCharge(double amount); }\ninterface OrderRepository { void save(Order order, double total); }\ninterface Notifier        { void notify(Order order, String message); }"
          },
          { t: "p", text: { en: "<b>One responsibility per class:</b>", fr: "<b>Une responsabilité par classe :</b>" } },
          {
            t: "code",
            lang: "java",
            code: "class PriceCalculator {\n    private final DiscountPolicy discount;\n    PriceCalculator(DiscountPolicy discount) { this.discount = discount; }\n    double total(Order order) {\n        double sum = 0;\n        for (Item i : order.getItems()) sum += i.getPrice() * i.getQty();\n        return discount.apply(order, sum);\n    }\n}\nclass VipDiscount implements DiscountPolicy {\n    public double apply(Order o, double amount) { return \"VIP\".equals(o.getCustomerType()) ? amount * 0.9 : amount; }\n}\nclass CreditCardPayment implements PaymentMethod, Refundable, Subscribable {\n    public void pay(double a)             { System.out.println(\"Débit CB : \" + a); }\n    public void refund(double a)          { System.out.println(\"Remboursement CB : \" + a); }\n    public void recurringCharge(double a) { System.out.println(\"Abonnement CB : \" + a); }\n}\nclass PayPalPayment implements PaymentMethod, Refundable, Subscribable {\n    public void pay(double a)             { System.out.println(\"PayPal : \" + a); }\n    public void refund(double a)          { System.out.println(\"Remboursement PayPal : \" + a); }\n    public void recurringCharge(double a) { System.out.println(\"Abonnement PayPal : \" + a); }\n}\nclass CashPayment implements PaymentMethod, Refundable {        // no recurringCharge any more\n    public void pay(double a)    { System.out.println(\"Espèces : \" + a); }\n    public void refund(double a) { System.out.println(\"Remboursement espèces : \" + a); }\n}\nclass MySqlOrderRepository implements OrderRepository {\n    private final MySqlDatabase db;\n    MySqlOrderRepository(MySqlDatabase db) { this.db = db; }\n    public void save(Order o, double total) { db.save(o, total); }\n}\nclass EmailNotifier implements Notifier {\n    private final SmtpClient smtp;\n    EmailNotifier(SmtpClient smtp) { this.smtp = smtp; }\n    public void notify(Order o, String message) { smtp.send(o.getEmail(), message); }\n}\nclass SmsNotifier implements Notifier {\n    private final SmsGateway sms;\n    SmsNotifier(SmsGateway sms) { this.sms = sms; }\n    public void notify(Order o, String message) { sms.send(o.getPhone(), message); }\n}"
          },
          { t: "p", text: { en: "<b>OrderProcessor only coordinates:</b>", fr: "<b>OrderProcessor ne fait plus que coordonner :</b>" } },
          {
            t: "code",
            lang: "java",
            code: "class OrderProcessor {\n    private final DiscountPolicy discount;\n    private final PaymentMethod payment;\n    private final OrderRepository repository;\n    private final Notifier notifier;\n\n    OrderProcessor(DiscountPolicy discount, PaymentMethod payment,\n                   OrderRepository repository, Notifier notifier) {\n        this.discount = discount; this.payment = payment;\n        this.repository = repository; this.notifier = notifier;\n    }\n    public double process(Order order) {\n        double total = new PriceCalculator(discount).total(order);\n        payment.pay(total);\n        repository.save(order, total);\n        notifier.notify(order, \"Commande validée\");\n        return total;\n    }\n}"
          },
          {
            t: "p",
            text: { en: "The code was compiled and run: a VIP order of 200 gives a total of 180 in both cases below. <code>PriceCalculator</code> is a small pure calculation without input or output, so it has no interface: an abstraction there would answer no real need (YAGNI). The concrete classes are chosen in one place only, the start-up of the application:",
              fr: "Le code a été compilé et exécuté : une commande VIP de 200 donne un total de 180 dans les deux cas ci-dessous. <code>PriceCalculator</code> est un petit calcul pur, sans entrée-sortie ; il n'a donc pas d'interface : une abstraction n'y répondrait à aucun besoin réel (YAGNI). Les classes concrètes sont choisies à un seul endroit, le démarrage de l'application :" }
          },
          {
            t: "code",
            lang: "java",
            code: "OrderProcessor processor = new OrderProcessor(\n    new VipDiscount(),\n    new CashPayment(),\n    new MySqlOrderRepository(new MySqlDatabase(\"jdbc:mysql://localhost/shop\")),\n    new EmailNotifier(new SmtpClient()));\nprocessor.process(order);"
          },
          {
            t: "p",
            text: { en: "<i><b>Source:</b> Chapitre 2, slides 14 (SRP), 15-16 (OCP: switch replaced by PaymentMethod), 24 and 27 (DIP), 12 (needless complexity); Résumé_DS.pdf, pages 18, 20 and 25.</i>",
              fr: "<i><b>Source :</b> Chapitre 2, diapositives 14 (SRP), 15-16 (OCP : switch remplacé par PaymentMethod), 24 et 27 (DIP), 12 (complexité inutile) ; Résumé_DS.pdf, pages 18, 20 et 25.</i>" }
          }
        ]
      }
    },
    {
      t: "exercise",
      title: { en: "TP2, Part 1 (1.3 and 1.4): LSP, ISP and validation", fr: "TP2, partie 1 (1.3 et 1.4) : LSP, ISP et validation" },
      source: "TP2_SOLID_Cohesion_Couplage.pdf · INSAT, Chapitre 2",
      official: false,
      statement: { en: "<p><b>1.3 LSP and ISP</b></p><ol><li>LSP: does CashPayment respect the contract of PaymentMethod? Which existing client code can fail at run time?</li><li>ISP: propose a split of PaymentMethod into coherent interfaces (per client, not for convenience).</li><li>What is the opposite risk if you create one interface per method? Justify your split in one sentence.</li></ol><p><b>1.4 Validation</b></p><p>Add CryptoPayment and a notification channel PushNotifier without touching OrderProcessor. Note the number of modified files and of added files.</p>",
        fr: "<p><b>1.3 LSP et ISP</b></p><ol><li>LSP: CashPayment respecte-t-elle le contrat de PaymentMethod ? Quel code client existant peut échouer à l'exécution ?</li><li>ISP: Proposez une découpe de PaymentMethod en interfaces cohérentes (par client, pas par commodité).</li><li>Quel est le risque inverse si vous créez une interface par méthode ? Justifiez votre découpage en une phrase.</li></ol><p><b>1.4 Validation</b></p><p>Ajoutez CryptoPayment et un canal de notification PushNotifier sans toucher à OrderProcessor. Notez le nombre de fichiers modifiés et de fichiers ajoutés.</p>" },
      blocks: [],
      solution: {
        blocks: [
          {
            t: "p",
            text: { en: "<b>1.3.1 LSP.</b> No. The contract promises that <code>recurringCharge()</code> charges the customer, and CashPayment throws <code>UnsupportedOperationException</code>: it cannot replace its supertype. Any code that treats payments through the common type can fail, for example the monthly renewal of subscriptions:",
              fr: "<b>1.3.1 LSP.</b> Non. Le contrat promet que <code>recurringCharge()</code> débite le client, et CashPayment lève <code>UnsupportedOperationException</code> : elle ne peut pas remplacer son super-type. Tout code qui manipule les paiements par le type commun peut échouer, par exemple le renouvellement mensuel des abonnements :" }
          },
          {
            t: "code",
            lang: "java",
            code: "void renewAll(List<PaymentMethod> payments, double monthlyFee) {\n    for (PaymentMethod p : payments) p.recurringCharge(monthlyFee);   // crashes on CashPayment\n}"
          },
          { t: "p", text: { en: "It compiles: the compiler cannot see this violation.", fr: "Cela compile : le compilateur ne voit pas cette violation." } },
          { t: "p", text: { en: "<b>1.3.2 ISP.</b> One interface per client:", fr: "<b>1.3.2 ISP.</b> Une interface par client :" } },
          {
            t: "table",
            head: [
              { en: "Interface", fr: "Interface" },
              { en: "Method", fr: "Méthode" },
              { en: "Client that needs it", fr: "Client qui en a besoin" },
              { en: "Implemented by", fr: "Implémentée par" }
            ],
            rows: [
              [
                "PaymentMethod",
                "pay",
                { en: "Order (OrderProcessor)", fr: "Commande (OrderProcessor)" },
                { en: "all", fr: "tous" }
              ],
              [
                "Refundable",
                "refund",
                { en: "After-sales service", fr: "Service après-vente" },
                { en: "card, PayPal, cash", fr: "carte, PayPal, espèces" }
              ],
              [
                "Subscribable",
                "recurringCharge",
                { en: "Subscription service", fr: "Service d'abonnement" },
                { en: "card, PayPal", fr: "carte, PayPal" }
              ]
            ]
          },
          {
            t: "p",
            text: { en: "CashPayment no longer implements Subscribable: <code>renewAll(List&lt;Subscribable&gt;)</code> refuses it at compile time, so LSP is repaired at the same time.",
              fr: "CashPayment n'implémente plus Subscribable : <code>renewAll(List&lt;Subscribable&gt;)</code> la refuse à la compilation, donc le LSP est réparé en même temps." }
          },
          {
            t: "p",
            text: { en: "<b>1.3.3 Opposite risk.</b> Needless complexity: many tiny interfaces, classes that implement long lists of them, and a code that is hard to read. <i>Justification in one sentence:</i> the split follows three different clients (order, after-sales, subscription) that never call the methods of the others; here it happens to give one method per interface, but if the after-sales service also needed <code>refundStatus()</code>, that method would go into Refundable and not into a new interface.",
              fr: "<b>1.3.3 Risque inverse.</b> La complexité inutile : beaucoup de minuscules interfaces, des classes qui en implémentent de longues listes et un code difficile à lire. <i>Justification en une phrase :</i> le découpage suit trois clients différents (commande, après-vente, abonnement) qui n'appellent jamais les méthodes des autres ; il donne ici une méthode par interface, mais si l'après-vente avait aussi besoin de <code>refundStatus()</code>, cette méthode irait dans Refundable et non dans une nouvelle interface." }
          },
          { t: "p", text: { en: "<b>1.4 Validation.</b>", fr: "<b>1.4 Validation.</b>" } },
          {
            t: "code",
            lang: "java",
            code: "class CryptoPayment implements PaymentMethod {\n    public void pay(double a) { System.out.println(\"Crypto : \" + a); }\n}\nclass PushNotifier implements Notifier {\n    public void notify(Order o, String message) { System.out.println(\"Push : \" + message); }\n}"
          },
          {
            t: "table",
            head: [{ en: "", fr: "" }, { en: "Number", fr: "Nombre" }, { en: "Files", fr: "Fichiers" }],
            rows: [
              [{ en: "Added files", fr: "Fichiers ajoutés" }, "2", "CryptoPayment.java, PushNotifier.java"],
              [
                { en: "Modified business files", fr: "Fichiers métier modifiés" },
                "0",
                { en: "OrderProcessor is unchanged", fr: "OrderProcessor est inchangé" }
              ],
              [
                { en: "Modified start-up file", fr: "Fichier de démarrage modifié" },
                "1",
                { en: "only the line that builds the objects", fr: "seulement la ligne qui construit les objets" }
              ]
            ]
          },
          {
            t: "p",
            text: { en: "<i><b>Source:</b> Chapitre 2, slides 17 to 19 (LSP), 20 to 22 (ISP), 12 (needless complexity), 16 (OCP: extension = new class); Résumé_DS.pdf, page 19.</i>",
              fr: "<i><b>Source :</b> Chapitre 2, diapositives 17 à 19 (LSP), 20 à 22 (ISP), 12 (complexité inutile), 16 (OCP : extension = nouvelle classe) ; Résumé_DS.pdf, page 19.</i>" }
          }
        ]
      }
    },
    {
      t: "exercise",
      title: { en: "TP2, Part 2 (2.1): package metrics", fr: "TP2, partie 2 (2.1) : métriques de packages" },
      source: "TP2_SOLID_Cohesion_Couplage.pdf · INSAT, Chapitre 2",
      official: false,
      statement: { en: "<p><b>Part 2: cohesion and coupling of packages. Current architecture of ShopFlow</b></p><p>An arrow A -> B means \"A depends on B\". Na = abstract classes and interfaces, Nc = total number of classes.</p>",
        fr: "<p><b>Partie 2 : cohésion et couplage de packages. Architecture actuelle de ShopFlow</b></p><p>Une flèche A -> B signifie « A dépend de B ». Na = classes abstraites et interfaces, Nc = nombre total de classes.</p>" },
      blocks: [
        {
          t: "table",
          head: ["Package", "Nc", "Na", { en: "Depends on", fr: "Dépend de" }],
          rows: [
            ["ui", "12", "0", "orders, notifications"],
            ["orders", "10", "2", "billing, persistence"],
            ["billing", "8", "1", "orders, persistence"],
            ["notifications", "6", "0", "orders"],
            ["persistence (JDBC)", "9", "0", { en: "(none)", fr: "(aucun)" }]
          ]
        },
        {
          t: "p",
          text: { en: "<b>2.1 Metrics.</b> Calculate for each package: Ca (afferent coupling), Ce (efferent coupling), the instability I = Ce / (Ca + Ce), the abstractness A = Na / Nc and the distance to the main sequence D = |A + I - 1|.",
            fr: "<b>2.1 Métriques.</b> Calculez pour chaque package : Ca (couplage afférent), Ce (couplage efférent), l'instabilité I = Ce / (Ca + Ce), l'abstraction A = Na / Nc et la distance à la séquence principale D = |A + I - 1|." }
        },
        {
          t: "table",
          head: ["Package", "Ca", "Ce", "I", "A", "D"],
          rows: [
            ["ui", "", "", "", "", ""],
            ["orders", "", "", "", "", ""],
            ["billing", "", "", "", "", ""],
            ["notifications", "", "", "", "", ""],
            ["persistence", "", "", "", "", ""]
          ]
        }
      ],
      solution: {
        blocks: [
          {
            t: "table",
            head: [{ en: "Package", fr: "Package" }, "Ca", "Ce", "I = Ce / (Ca + Ce)", "A = Na / Nc", "D = |A + I - 1|"],
            rows: [
              ["ui", "0", "2", "2/2 = 1", "0/12 = 0", "|0 + 1 - 1| = 0"],
              [
                "orders",
                "3 (ui, billing, notifications)",
                "2 (billing, persistence)",
                "2/5 = 0.40",
                "2/10 = 0.20",
                "|0.20 + 0.40 - 1| = 0.40"
              ],
              [
                "billing",
                "1 (orders)",
                "2 (orders, persistence)",
                "2/3 = 0.67",
                "1/8 = 0.125",
                "|0.125 + 0.667 - 1| = 0.21"
              ],
              ["notifications", "1 (ui)", "1 (orders)", "1/2 = 0.50", "0/6 = 0", "|0 + 0.50 - 1| = 0.50"],
              ["persistence", "2 (orders, billing)", "0", "0/2 = 0", "0/9 = 0", "|0 + 0 - 1| = 1"]
            ]
          },
          {
            t: "p",
            text: { en: "Check: the sum of Ca (0 + 3 + 1 + 1 + 2 = 7) equals the sum of Ce (2 + 2 + 2 + 1 + 0 = 7), the number of arrows. Best package: ui (D = 0, concrete and unstable, normal for a screen). Worst: persistence (D = 1).",
              fr: "Vérification : la somme des Ca (0 + 3 + 1 + 1 + 2 = 7) est égale à la somme des Ce (2 + 2 + 2 + 1 + 0 = 7), le nombre de flèches. Meilleur package : ui (D = 0, concret et instable, normal pour un écran). Pire : persistence (D = 1)." }
          },
          {
            t: "p",
            text: { en: "<i><b>Source:</b> Chapitre 2, slides 55 to 57 (formulas of Ca, Ce, I, A, D and the zones); Résumé_DS.pdf, page 23.</i>",
              fr: "<i><b>Source :</b> Chapitre 2, diapositives 55 à 57 (formules de Ca, Ce, I, A, D et les zones) ; Résumé_DS.pdf, page 23.</i>" }
          }
        ]
      }
    },
    {
      t: "exercise",
      title: { en: "TP2, Part 2 (2.2): diagnosis ADP, SDP, SAP", fr: "TP2, partie 2 (2.2) : diagnostic ADP, SDP, SAP" },
      source: "TP2_SOLID_Cohesion_Couplage.pdf · INSAT, Chapitre 2",
      official: false,
      statement: { en: "<p><b>2.2 Diagnosis ADP, SDP, SAP (coupling)</b></p><ol><li>ADP: find the cycle. What is the consequence for the team (\"morning-after syndrome\")? Propose two corrections and choose one.</li><li>SDP: list the dependencies that point to a package less stable than the caller.</li><li>SAP: which package is in the zone of pain (stable and concrete)? Why is it a problem for ShopFlow?</li><li>Draw the corrected graph: all the arrows must go towards more stability, without a cycle.</li></ol>",
        fr: "<p><b>2.2 Diagnostic ADP, SDP, SAP (Couplage)</b></p><ol><li>ADP : repérez le cycle. Quelle conséquence en équipe (« syndrome du lendemain matin ») ? Proposez deux corrections et choisissez-en une.</li><li>SDP : listez les dépendances qui pointent vers un package moins stable que l'appelant.</li><li>SAP : quel package se trouve en zone de douleur (stable et concret) ? Pourquoi est-ce un problème pour ShopFlow ?</li><li>Dessinez le graphe corrigé : toutes les flèches doivent aller vers plus de stabilité, sans cycle.</li></ol>" },
      blocks: [],
      solution: {
        blocks: [
          {
            t: "p",
            text: { en: "<b>1. ADP.</b> The cycle is <b>orders -> billing -> orders</b>. Consequence: a change by the billing developer in the evening breaks the build of the orders team in the morning, and vice versa; neither package can be compiled, tested or released alone, so they form in fact one big package.<ul><li><b>Correction A (dependency inversion):</b> billing defines an interface (for example <code>Billable</code>: lines, amount) that the class Order implements. The arrow billing -> orders disappears.</li><li><b>Correction B (new package):</b> the shared interfaces go into a small package <code>shop-api</code>; orders and billing both depend on it and no longer on each other.</li></ul><b>Choice: B</b>, because it also solves questions 2 and 3: with A alone, orders and billing have the same instability and persistence stays in the zone of pain.",
              fr: "<b>1. ADP.</b> Le cycle est <b>orders -> billing -> orders</b>. Conséquence : une modification du développeur de billing le soir casse le matin le build de l'équipe orders, et inversement ; aucun des deux packages ne peut être compilé, testé ou livré seul, ils forment donc de fait un seul gros package.<ul><li><b>Correction A (inversion de dépendance) :</b> billing définit une interface (par exemple <code>Billable</code> : lignes, montant) que la classe Order implémente. La flèche billing -> orders disparaît.</li><li><b>Correction B (nouveau package) :</b> les interfaces partagées vont dans un petit package <code>shop-api</code> ; orders et billing en dépendent tous deux et ne dépendent plus l'un de l'autre.</li></ul><b>Choix : B</b>, car elle règle aussi les questions 2 et 3 : avec A seule, orders et billing ont la même instabilité et persistence reste en zone de douleur." }
          },
          {
            t: "p",
            text: { en: "<b>2. SDP.</b> Only one violation: <b>orders (I = 0.40) -> billing (I = 0.67)</b>, the caller is more stable than what it depends on. All the others go down: ui (1) -> orders (0.40) and notifications (0.50); billing (0.67) -> orders (0.40) and persistence (0); notifications (0.50) -> orders (0.40); orders (0.40) -> persistence (0).",
              fr: "<b>2. SDP.</b> Une seule violation : <b>orders (I = 0,40) -> billing (I = 0,67)</b>, l'appelant est plus stable que ce dont il dépend. Toutes les autres descendent : ui (1) -> orders (0,40) et notifications (0,50) ; billing (0,67) -> orders (0,40) et persistence (0) ; notifications (0,50) -> orders (0,40) ; orders (0,40) -> persistence (0)." }
          },
          {
            t: "p",
            text: { en: "<b>3. SAP.</b> <b>persistence</b>: I = 0 and A = 0, D = 1. It is very stable (orders and billing depend on it) but has no interface. For ShopFlow, changing JDBC or the database forces changes in the business packages, business tests need a real database, and the package can only be extended by modifying it.",
              fr: "<b>3. SAP.</b> <b>persistence</b> : I = 0 et A = 0, D = 1. Il est très stable (orders et billing en dépendent) mais n'a aucune interface. Pour ShopFlow, changer JDBC ou la base oblige à modifier les packages métier, les tests métier exigent une vraie base, et le package ne s'étend qu'en le modifiant." }
          },
          {
            t: "p",
            text: { en: "<b>4. Corrected graph.</b> <code>shop-api</code> contains only the interfaces really used between packages (Billable, BillingService, OrderRepository, InvoiceRepository, OrderEvents). The concrete packages implement or use them; the objects are assembled at start-up.",
              fr: "<b>4. Graphe corrigé.</b> <code>shop-api</code> ne contient que les interfaces réellement utilisées entre packages (Billable, BillingService, OrderRepository, InvoiceRepository, OrderEvents). Les packages concrets les implémentent ou les utilisent ; les objets sont assemblés au démarrage." }
          },
          {
            t: "svg",
            svg: { en: "<svg viewBox=\"0 0 760 330\" width=\"760\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><rect x=\"300\" y=\"20\" width=\"160\" height=\"52\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"380\" y=\"42\" text-anchor=\"middle\" font-weight=\"700\">ui</text><text x=\"380\" y=\"60\" text-anchor=\"middle\">I = 1</text><rect x=\"60\" y=\"130\" width=\"170\" height=\"52\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"145\" y=\"152\" text-anchor=\"middle\" font-weight=\"700\">notifications</text><text x=\"145\" y=\"170\" text-anchor=\"middle\">I = 0.5</text><rect x=\"300\" y=\"130\" width=\"160\" height=\"52\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"380\" y=\"152\" text-anchor=\"middle\" font-weight=\"700\">orders</text><text x=\"380\" y=\"170\" text-anchor=\"middle\">I = 0.5</text><rect x=\"530\" y=\"130\" width=\"90\" height=\"52\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"575\" y=\"152\" text-anchor=\"middle\" font-weight=\"700\">billing</text><text x=\"575\" y=\"170\" text-anchor=\"middle\">I = 1</text><rect x=\"640\" y=\"130\" width=\"110\" height=\"52\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"695\" y=\"152\" text-anchor=\"middle\" font-weight=\"700\">persistence</text><text x=\"695\" y=\"170\" text-anchor=\"middle\">I = 1</text><rect x=\"250\" y=\"250\" width=\"260\" height=\"60\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"2.4\"/><text x=\"380\" y=\"276\" text-anchor=\"middle\" font-weight=\"700\">shop-api</text><text x=\"380\" y=\"294\" text-anchor=\"middle\">I = 0, A = 1</text><line x1=\"330\" y1=\"72\" x2=\"199.2\" y2=\"126.2\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"190,130 201.2,130.8 197.3,121.6\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"380\" y1=\"72\" x2=\"380\" y2=\"120\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"380,130 385,120 375,120\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"160\" y1=\"182\" x2=\"261.5\" y2=\"244.7\" stroke=\"#009E73\" stroke-width=\"1.8\"/><polygon points=\"270,250 264.1,240.5 258.9,249\" fill=\"#009E73\" stroke=\"#009E73\"/><line x1=\"380\" y1=\"182\" x2=\"380\" y2=\"240\" stroke=\"#009E73\" stroke-width=\"1.8\"/><polygon points=\"380,250 385,240 375,240\" fill=\"#009E73\" stroke=\"#009E73\"/><line x1=\"575\" y1=\"182\" x2=\"488.1\" y2=\"244.2\" stroke=\"#009E73\" stroke-width=\"1.8\"/><polygon points=\"480,250 491,248.2 485.2,240.1\" fill=\"#009E73\" stroke=\"#009E73\"/><line x1=\"695\" y1=\"182\" x2=\"519.1\" y2=\"263.8\" stroke=\"#009E73\" stroke-width=\"1.8\"/><polygon points=\"510,268 521.2,268.3 517,259.3\" fill=\"#009E73\" stroke=\"#009E73\"/><text x=\"20\" y=\"225\" text-anchor=\"start\" font-size=\"12\">interfaces only</text></g></svg>",
              fr: "<svg viewBox=\"0 0 760 330\" width=\"760\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><rect x=\"300\" y=\"20\" width=\"160\" height=\"52\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"380\" y=\"42\" text-anchor=\"middle\" font-weight=\"700\">ui</text><text x=\"380\" y=\"60\" text-anchor=\"middle\">I = 1</text><rect x=\"60\" y=\"130\" width=\"170\" height=\"52\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"145\" y=\"152\" text-anchor=\"middle\" font-weight=\"700\">notifications</text><text x=\"145\" y=\"170\" text-anchor=\"middle\">I = 0.5</text><rect x=\"300\" y=\"130\" width=\"160\" height=\"52\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"380\" y=\"152\" text-anchor=\"middle\" font-weight=\"700\">orders</text><text x=\"380\" y=\"170\" text-anchor=\"middle\">I = 0.5</text><rect x=\"530\" y=\"130\" width=\"90\" height=\"52\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"575\" y=\"152\" text-anchor=\"middle\" font-weight=\"700\">billing</text><text x=\"575\" y=\"170\" text-anchor=\"middle\">I = 1</text><rect x=\"640\" y=\"130\" width=\"110\" height=\"52\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"695\" y=\"152\" text-anchor=\"middle\" font-weight=\"700\">persistence</text><text x=\"695\" y=\"170\" text-anchor=\"middle\">I = 1</text><rect x=\"250\" y=\"250\" width=\"260\" height=\"60\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"2.4\"/><text x=\"380\" y=\"276\" text-anchor=\"middle\" font-weight=\"700\">shop-api</text><text x=\"380\" y=\"294\" text-anchor=\"middle\">I = 0, A = 1</text><line x1=\"330\" y1=\"72\" x2=\"199.2\" y2=\"126.2\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"190,130 201.2,130.8 197.3,121.6\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"380\" y1=\"72\" x2=\"380\" y2=\"120\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"380,130 385,120 375,120\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"160\" y1=\"182\" x2=\"261.5\" y2=\"244.7\" stroke=\"#009E73\" stroke-width=\"1.8\"/><polygon points=\"270,250 264.1,240.5 258.9,249\" fill=\"#009E73\" stroke=\"#009E73\"/><line x1=\"380\" y1=\"182\" x2=\"380\" y2=\"240\" stroke=\"#009E73\" stroke-width=\"1.8\"/><polygon points=\"380,250 385,240 375,240\" fill=\"#009E73\" stroke=\"#009E73\"/><line x1=\"575\" y1=\"182\" x2=\"488.1\" y2=\"244.2\" stroke=\"#009E73\" stroke-width=\"1.8\"/><polygon points=\"480,250 491,248.2 485.2,240.1\" fill=\"#009E73\" stroke=\"#009E73\"/><line x1=\"695\" y1=\"182\" x2=\"519.1\" y2=\"263.8\" stroke=\"#009E73\" stroke-width=\"1.8\"/><polygon points=\"510,268 521.2,268.3 517,259.3\" fill=\"#009E73\" stroke=\"#009E73\"/><text x=\"20\" y=\"225\" text-anchor=\"start\" font-size=\"12\">interfaces seulement</text></g></svg>" },
            caption: { en: "Corrected graph: no cycle, and every arrow goes to a smaller I. shop-api is stable and abstract: D = |1 + 0 - 1| = 0. persistence is now unstable and concrete: D = 0.",
              fr: "Graphe corrigé : aucun cycle, et chaque flèche va vers un I plus petit. shop-api est stable et abstrait : D = |1 + 0 - 1| = 0. persistence devient instable et concret : D = 0." }
          },
          {
            t: "p",
            text: { en: "<i><b>Source:</b> Chapitre 2, slides 49 and 51 (ADP, morning-after syndrome, the two solutions), 52 (SDP), 53 (SAP), 57 (zone of pain); Résumé_DS.pdf, pages 22 and 26 (exercise 7, same kind of cycle).</i>",
              fr: "<i><b>Source :</b> Chapitre 2, diapositives 49 et 51 (ADP, syndrome du lendemain matin, les deux solutions), 52 (SDP), 53 (SAP), 57 (zone de douleur) ; Résumé_DS.pdf, pages 22 et 26 (exercice 7, même type de cycle).</i>" }
          }
        ]
      }
    },
    {
      t: "exercise",
      title: { en: "TP2, Part 2 (2.3): diagnosis REP, CCP, CRP and synthesis", fr: "TP2, partie 2 (2.3) : diagnostic REP, CCP, CRP et synthèse" },
      source: "TP2_SOLID_Cohesion_Couplage.pdf · INSAT, Chapitre 2",
      official: false,
      statement: { en: "<p><b>2.3 Diagnosis REP, CCP, CRP (cohesion)</b></p><p>For each scenario, identify the principle involved, the current cost and the proposed reorganisation.</p>",
        fr: "<p><b>2.3 Diagnostic REP, CCP, CRP (Cohésion)</b></p><p>Pour chaque scénario, identifiez le principe en jeu, le coût actuel et la réorganisation proposée.</p>" },
      blocks: [
        {
          t: "table",
          head: [
            { en: "Scenario", fr: "Scénario" },
            { en: "Principle", fr: "Principe" },
            { en: "Current cost", fr: "Coût actuel" },
            { en: "Reorganisation", fr: "Réorganisation" }
          ],
          rows: [
            [
              { en: "<b>A.</b> A new tax law requires modifying TaxCalculator (billing), InvoicePrinter (ui) and AccountingExport (exports).",
                fr: "<b>A.</b> Une nouvelle loi fiscale impose de modifier TaxCalculator (billing), InvoicePrinter (ui) et AccountingExport (exports)." },
              "",
              "",
              ""
            ],
            [
              { en: "<b>B.</b> The application \"Calculatrice Mobile\" imports the package core only for MoneyUtils, whereas core also contains the SQL drivers.",
                fr: "<b>B.</b> L'application « Calculatrice Mobile » importe le package core uniquement pour MoneyUtils, alors que core embarque aussi les drivers SQL." },
              "",
              "",
              ""
            ],
            [
              { en: "<b>C.</b> orders is used by the mobile team without a version number. You change the calculation of the discount.",
                fr: "<b>C.</b> orders est utilisé par l'équipe mobile sans numéro de version. Vous changez le calcul de la remise." },
              "",
              "",
              ""
            ]
          ]
        },
        {
          t: "p",
          text: { en: "Synthesis question: for a start-up at the MVP stage, which principle should be favoured, and towards what should we refactor at maturity? What tension do the three principles create between them?",
            fr: "Question de synthèse : pour une startup au stade MVP, quel principe faut-il favoriser, et vers quoi refactoriser à maturité ? Quelle tension les trois principes créent-ils entre eux ?" }
        }
      ],
      solution: {
        blocks: [
          {
            t: "table",
            head: [
              { en: "Scenario", fr: "Scénario" },
              { en: "Principle", fr: "Principe" },
              { en: "Current cost", fr: "Coût actuel" },
              { en: "Reorganisation", fr: "Réorganisation" }
            ],
            rows: [
              [
                "A",
                { en: "<b>CCP</b> (classes that change together stay together)", fr: "<b>CCP</b> (les classes qui changent ensemble restent ensemble)" },
                { en: "One law = 3 packages modified, retested and redeployed, by several teams; risk of forgetting one",
                  fr: "Une loi = 3 packages modifiés, retestés et redéployés, par plusieurs équipes ; risque d'en oublier un" },
                { en: "Group TaxCalculator, InvoicePrinter (legal text) and AccountingExport in one package, for example tax-billing; ui keeps only the display",
                  fr: "Regrouper TaxCalculator, InvoicePrinter (mentions légales) et AccountingExport dans un package, par exemple facturation-fiscale ; ui ne garde que l'affichage" }
              ],
              [
                "B",
                { en: "<b>CRP</b> (do not depend on what you do not use)", fr: "<b>CRP</b> (ne pas dépendre de ce qu'on n'utilise pas)" },
                { en: "Bigger mobile application, SQL drivers and their security flaws embedded, new release each time a driver changes",
                  fr: "Application mobile plus lourde, drivers SQL et leurs failles embarqués, nouvelle version à chaque changement de driver" },
                { en: "Split core: money-utils (light, no dependency) and persistence-sql",
                  fr: "Découper core : money-utils (léger, sans dépendance) et persistence-sql" }
              ],
              [
                "C",
                { en: "<b>REP</b> (what is reused is what is released)", fr: "<b>REP</b> (ce qui est réutilisé est ce qui est livré)" },
                { en: "The mobile team silently receives other totals; it must retest without warning and cannot stay on the old version",
                  fr: "L'équipe mobile reçoit silencieusement d'autres totaux ; elle doit retester sans préavis et ne peut pas rester sur l'ancienne version" },
                { en: "Publish orders with a version number (SemVer) and a change log: the mobile stays in 1.x, the new discount is 2.0.0 because the behaviour changes",
                  fr: "Publier orders avec un numéro de version (SemVer) et un journal des changements : le mobile reste en 1.x, la nouvelle remise sort en 2.0.0 car le comportement change" }
              ]
            ]
          },
          {
            t: "p",
            text: { en: "<b>Synthesis.</b> At the MVP stage, favour <b>CCP</b>: few packages, the classes that change together in the same place, quick changes; nobody reuses the code yet, so versioning 20 micro-packages would only slow the team down. At maturity, when other teams reuse the code, refactor towards <b>REP and CRP</b>: smaller, versioned packages with few useless dependencies.<br><b>Tension.</b> REP and CCP are inclusive: they make packages bigger. CRP is exclusive: it makes them smaller. We cannot satisfy the three fully: CCP + REP without CRP gives too many useless releases for the clients; CRP + REP without CCP gives a change that touches many packages; CCP + CRP without REP gives code that is hard to reuse. The architect moves the cursor with the maturity of the project.",
              fr: "<b>Synthèse.</b> Au stade MVP, favoriser le <b>CCP</b> : peu de packages, les classes qui changent ensemble au même endroit, des évolutions rapides ; personne ne réutilise encore le code, donc versionner 20 micro-packages ne ferait que ralentir l'équipe. À maturité, quand d'autres équipes réutilisent le code, refactoriser vers <b>REP et CRP</b> : des packages plus petits, versionnés, avec peu de dépendances inutiles.<br><b>Tension.</b> REP et CCP sont inclusifs : ils font grossir les packages. CRP est exclusif : il les réduit. On ne peut pas satisfaire pleinement les trois : CCP + REP sans CRP donne trop de livraisons inutiles pour les clients ; CRP + REP sans CCP donne une évolution qui touche beaucoup de packages ; CCP + CRP sans REP donne un code difficile à réutiliser. L'architecte déplace le curseur avec la maturité du projet." }
          },
          {
            t: "p",
            text: { en: "<i><b>Source:</b> Chapitre 2, slides 33 to 35 (REP), 36-37 (CCP and the tax-law scenario), 38-39 (CRP and the Calculatrice scenario), 40 to 44 (tension, strategy by maturity), 54; Résumé_DS.pdf, page 21.</i>",
              fr: "<i><b>Source :</b> Chapitre 2, diapositives 33 à 35 (REP), 36-37 (CCP et le scénario de la loi fiscale), 38-39 (CRP et le scénario Calculatrice), 40 à 44 (tension, stratégie selon la maturité), 54 ; Résumé_DS.pdf, page 21.</i>" }
          }
        ]
      }
    }
  ]);
})();
