/* entrepreneuriat m2: Stage 2 - Define (POV, HMW, Benchmark, Positioning, USP) */
(function () {
  /* video drawings: one function draws every frame of a video, frame i keeps what frame i-1 showed */
  var VK = (function () {
    var INK = "#1B2430", C = { b: "#0072B2", s: "#56B4E9", o: "#E69F00", g: "#009E73", r: "#D55E00", p: "#CC79A7", y: "#F0E442", n: "#8A94A3", w: "#FFFFFF", k: INK, l: "#C9D1DC" };
    function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
    function tx(x, y, s, o) {
      o = o || {}; var rt = /[\u0600-\u06ff]/.test(s), a = o.a || "middle";
      if (rt) a = a === "start" ? "end" : a === "end" ? "start" : a;
      return '<text x="' + x + '" y="' + y + '" font-size="' + (o.fs || 19) + '" text-anchor="' + a + '"' + (rt ? ' direction="rtl"' : "") + ' fill="' + (o.f || INK) + '"' + (o.b ? ' font-weight="700"' : "") + ">" + esc(s) + "</text>";
    }
    function at(o) { o = o || {}; return (o.st ? ' stroke="' + o.st + '" stroke-width="' + (o.sw || 3) + '"' : "") + (o.d ? ' stroke-dasharray="' + o.d + '"' : "") + (o.op ? ' opacity="' + o.op + '"' : "") + (o.cls ? ' class="' + o.cls + '"' : ""); }
    function rc(x, y, w, h, f, o) { o = o || {}; return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.rx == null ? 10 : o.rx) + '" fill="' + f + '"' + at(o) + "/>"; }
    function bx(x, y, w, h, f, ls, o) {
      o = o || {}; ls = [].concat(ls); var fs = o.fs || 19, lh = fs * 1.25, y0 = y + h / 2 - (ls.length - 1) * lh / 2 + fs * 0.35;
      var tc = o.tc || (/^#(F|E|56|C9|D)/.test(f) ? INK : "#FFFFFF");
      return rc(x, y, w, h, f, o) + ls.map(function (s, i) { return tx(x + w / 2, (y0 + i * lh).toFixed(1), s, { fs: fs, f: tc, b: !i && o.b !== 0 }); }).join("");
    }
    function ln(x1, y1, x2, y2, c, w, o) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + at(o) + "/>"; }
    function ar(x1, y1, x2, y2, c, w, o) {
      w = w || 4; var a = Math.atan2(y2 - y1, x2 - x1), L = 6 + w * 2.6, W = 3 + w * 1.5, bx1 = x2 - L * Math.cos(a), by1 = y2 - L * Math.sin(a), f = function (n) { return n.toFixed(1); };
      return ln(x1, y1, f(bx1), f(by1), c, w, o) + '<polygon points="' + x2 + "," + y2 + " " + f(bx1 - W * Math.sin(a)) + "," + f(by1 + W * Math.cos(a)) + " " + f(bx1 + W * Math.sin(a)) + "," + f(by1 - W * Math.cos(a)) + '" fill="' + c + '"/>';
    }
    function ci(x, y, r, f, o) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + at(o) + "/>"; }
    function pa(d, f, o) { return '<path d="' + d + '" fill="' + (f || "none") + '" stroke-linecap="round" stroke-linejoin="round"' + at(o) + "/>"; }
    /* appear after a wait (seconds); the drawn state is the final one */
    function ap(s, wait) { var T = (wait || 0) + 0.7; return '<g><animate attributeName="opacity" values="0;0;1" keyTimes="0;' + ((wait || 0) / T).toFixed(3) + ';1" dur="' + T + 's" fill="freeze"/>' + s + "</g>"; }
    /* slide in from an offset */
    function sl(s, dx, dy, dur) { return '<g><animateTransform attributeName="transform" type="translate" values="' + dx + " " + dy + ';0 0" dur="' + (dur || 1) + 's" calcMode="spline" keySplines=".3 0 .2 1" fill="freeze"/>' + s + "</g>"; }
    /* thing drawn at its start point that travels again and again */
    function mv(s, path, dur) { return "<g>" + s + '<animateMotion path="' + path + '" dur="' + dur + 's" repeatCount="indefinite"/></g>'; }
    function pu(s) { return '<g class="pulse">' + s + "</g>"; }
    function video(title, says, draw) {
      return { title: title, frames: says.map(function (s, i) {
        var o = {};
        ["en", "fr", "aeb"].forEach(function (l, k) {
          var t = function () { return arguments.length === 1 ? arguments[0] : arguments[k]; };
          var on = function (n, g, wait) { return i < n ? "" : i === n ? ap(g, wait) : g; };
          o[l] = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450" role="img" aria-label="' + esc(title[l]) + '" font-family="Segoe UI, Arial, sans-serif" direction="ltr"><rect width="800" height="450" rx="14" fill="#F7F9FC"/>' + draw(i, t, on) + "</svg>";
        });
        return { svg: o, say: { en: s[0], fr: s[1], aeb: s[2] }, ms: Math.round(s[1].length * 68) };
      }) };
    }
    return { INK: INK, C: C, tx: tx, rc: rc, bx: bx, ln: ln, ar: ar, ci: ci, pa: pa, ap: ap, sl: sl, mv: mv, pu: pu, video: video };
  })();
  var vidPov = (function () {
    var K = VK, C = K.C, tx = K.tx, bx = K.bx, ar = K.ar, rc = K.rc;
    var N = [[30, 60], [120, 120], [30, 180], [120, 240], [30, 300]];
    return K.video({ en: "From the POV to the HMW question", fr: "Du POV à la question HMW", aeb: "من الـ POV لسؤال الـ HMW" }, [
      ["A city wants people to recycle more. The first idea of the team is an application. But which problem does it solve? Nobody can say.", "Une ville veut que les habitants recyclent plus. Première idée de l'équipe : une application. Mais quel problème résout-elle ? Personne ne sait le dire.", "مدينة تحب السكّان يفرزوا الزبلة أكثر. أوّل فكرة متاع الفريق: تطبيق. أما شنوّة المشكل إلّي يحلّو؟ حتّى حد ما ينجّم يقول."],
      ["Before the ideas, you need one framing sentence. It is called the POV, the point of view. It squeezes all the field notes into a single precise problem.", "Avant les idées, il faut une phrase de cadrage. Elle s'appelle le POV, le point de vue. Elle serre toutes les notes du terrain en un seul problème précis.", "قبل الأفكار، يلزمك جملة تحدّد المشكل. إسمها POV، وجهة النظر. تلمّ الملاحظات الكل متاع الميدان في مشكل واحد واضح."],
      ["It has three ingredients. A real user. A need, written as a result and never as a technology. And an insight: what the field has taught you.", "Elle a trois ingrédients. Un utilisateur réel. Un besoin, écrit comme un résultat et jamais comme une technologie. Et un insight : ce que le terrain vous a appris.", "فيها ثلاثة مكوّنات. مستعمل حقيقي. حاجة، مكتوبة كنتيجة وعمرها ما تكون تكنولوجيا. و insight: إلّي علّمهولك الميدان."],
      ["Here is an invented example. A family on the third floor needs to sort its waste without effort, because the sorting point is eight hundred metres away and the bag stays in the kitchen.", "Voici un exemple inventé. Une famille du troisième étage a besoin de trier sans effort, parce que le point de tri est à huit cents mètres et que le sac reste dans la cuisine.", "هاو مثال من عندنا. عايلة في الطابق الثالث تستحق تفرز بلا تعب، على خاطر بلاصة الفرز بعيدة ثمانية مية متر والساشي يقعد في الكوجينة."],
      ["Look at the word because. Without it, you only have a wish. With it, the team knows where to search: the distance, and the bag in the kitchen.", "Regardez le mot parce que. Sans lui, vous n'avez qu'un souhait. Avec lui, l'équipe sait où chercher : la distance, et le sac dans la cuisine.", "أغزر لكلمة على خاطر. بلاش بيها، عندك كان أمنية. وبيها، الفريق يعرف وين يلوّج: البعد، والساشي في الكوجينة."],
      ["Now turn the sentence into a question. How might we let this family sort at home, without walking eight hundred metres? This is the HMW question.", "Maintenant, on retourne la phrase en question. Comment pourrions-nous permettre à cette famille de trier chez elle, sans marcher huit cents mètres ? C'est la question HMW.", "توّة نقلبوا الجملة لسؤال. كيفاش ننجّموا نخلّيوا العايلة هذي تفرز في دارها، من غير ما تمشي ثمانية مية متر؟ هذا هو سؤال الـ HMW."],
      ["This question opens doors. One bin per building, a collection every Tuesday, a bag with two pockets. Several answers are possible, and they all aim at the same problem.", "Cette question ouvre des portes. Un bac par immeuble, un ramassage le mardi, un sac à deux poches. Plusieurs réponses sont possibles, et toutes visent le même problème.", "السؤال هذا يحل بيبان. حاوية في كل عمارة، تجميع نهار الثلاثاء، ساشي بزوز جيوب. برشة أجوبة ممكنة، والكل تستهدف نفس المشكل."],
      ["The exam trap is the setting. Make everybody recycle: too broad. Lower the price of the green bag: too narrow. Keep the user and the constraint, and leave the solution open.", "Le piège à l'examen, c'est le réglage. Faire recycler tout le monde : trop large. Baisser le prix du sac vert : trop étroit. Gardez l'utilisateur et la contrainte, et laissez la solution ouverte.", "الفخ في الامتحان هو العيار. نخلّيوا الناس الكل تفرز: واسع برشة. ننقّصوا سوم الساشي الأخضر: ضيّق برشة. حافظ على المستعمل والقيد، وخلّي الحل مفتوح."],
      ["The POV closes, to aim well. The HMW opens, to search well. First the problem, then the ideas.", "Le POV ferme, pour bien viser. Le HMW ouvre, pour bien chercher. D'abord le problème, ensuite les idées.", "الـ POV يسكّر، باش تصوّب بالباهي. والـ HMW يحل، باش تلوّج بالباهي. المشكل الأوّل، ومن بعد الأفكار."]
    ], function (i, t, on) {
      var s = "";
      if (i >= 1) s += on(1, K.pa("M16,30 L250,150 L250,270 L16,390 Z", "#DCEBF7", { st: C.s, sw: 2 }));
      if (i >= 6) s += on(6, K.pa("M550,150 L784,30 L784,390 L550,270 Z", "#DFF3EC", { st: C.g, sw: 2 }));
      N.forEach(function (p, k) { var g = rc(p[0], p[1], 74, 44, C.y, { rx: 3, st: C.k, sw: 1.5 }) + K.ln(p[0] + 10, p[1] + 16, p[0] + 62, p[1] + 16, C.k, 2) + K.ln(p[0] + 10, p[1] + 29, p[0] + 46, p[1] + 29, C.k, 2); s += i === 1 ? K.sl(g, -14, (k - 2) * 12, 1.6) : g; });
      if (i === 0) s += K.pu(bx(520, 150, 200, 110, C.n, t("Application", "Application", "تطبيق"), { fs: 24 })) + tx(430, 232, "?", { fs: 90, b: 1, f: C.r }) + tx(112, 396, t("field notes", "notes de terrain", "ملاحظات الميدان"), { fs: 20 });
      if (i >= 1 && i < 6) s += K.mv(K.ci(205, 210, 7, C.b), "M0,0 L52,0", 1.2);
      if (i >= 1) s += on(1, rc(262, 40, 276, 230, "#FFFFFF", { st: C.b, sw: 4 }) + tx(400, 72, "POV", { b: 1, fs: 26, f: C.b }), 1);
      if (i === 1) s += K.pu(K.ci(400, 170, 44, C.b)) + K.ci(400, 170, 24, "#FFFFFF") + K.ci(400, 170, 9, C.r);
      var L = [t("User", "Utilisateur", "المستعمل"), t("Need", "Besoin", "الحاجة"), "Insight"], E = [t("a family", "une famille", "عايلة"), t("sort without effort", "trier sans effort", "تفرز بلا تعب"), t("800 m, bag at home", "800 m, sac à la maison", "800 متر، ساشي في الدار")], cc = [C.b, C.g, C.o];
      for (var k = 0; k < 3; k++) {
        if (i === 2) s += K.ap(bx(278, 86 + k * 60, 244, 50, cc[k], L[k], { tc: k === 2 ? C.k : "#FFFFFF", fs: 21 }), k * 2.4);
        if (i >= 3) s += on(3, bx(278, 86 + k * 60, 244, 50, cc[k], [L[k], E[k]], { tc: k === 2 ? C.k : "#FFFFFF", fs: 18 }), k * 1.8);
      }
      if (i === 4) s += K.pu(rc(270, 198, 260, 66, "none", { st: C.r, sw: 6 })) + K.ap(ar(640, 231, 538, 231, C.r, 6) + tx(655, 238, t("because", "parce que", "على خاطر"), { b: 1, fs: 24, f: C.r, a: "start" }), 0.4);
      if (i >= 5) s += on(5, ar(400, 274, 400, 304, C.k, 5) + rc(262, 308, 276, 96, C.k) + tx(400, 338, "HMW", { b: 1, fs: 24, f: C.y }) + tx(400, 364, t("How might we sort", "Comment trier chez soi,", "كيفاش نفرزوا في الدار"), { f: "#FFFFFF", fs: 18 }) + tx(400, 388, t("at home, no walk?", "sans marcher ?", "بلا مشي؟"), { f: "#FFFFFF", fs: 18 }), 0.6);
      if (i >= 6) {
        [t("1 bin per block", "1 bac par immeuble", "حاوية في كل عمارة"), t("Tuesday pick-up", "ramassage mardi", "تجميع الثلاثاء"), t("2-pocket bag", "sac à 2 poches", "ساشي بزوز جيوب")].forEach(function (x, j) { s += on(6, bx(590, 90 + j * 90, 186, 56, "#FFFFFF", x, { st: C.g, fs: 18 }), 0.6 + j * 1.6); });
        s += K.mv(K.ci(545, 210, 7, C.g), "M0,0 L42,0", 1.2);
      }
      if (i === 7) s += K.ap(K.ln(270, 430, 530, 430, C.g, 8) + K.ln(20, 430, 250, 430, C.r, 8, { d: "3 14" }) + K.ln(550, 430, 780, 430, C.r, 8, { d: "3 14" }) + tx(135, 418, t("too broad", "trop large", "واسع برشة"), { b: 1, f: C.r, fs: 20 }) + tx(665, 418, t("too narrow", "trop étroit", "ضيّق برشة"), { b: 1, f: C.r, fs: 20 }), 0.2) + "<g>" + K.ci(400, 430, 14, C.k) + '<animateTransform attributeName="transform" type="translate" values="-300 0;-300 0;300 0;300 0;0 0" dur="7s" fill="freeze"/></g>';
      if (i === 8) s += tx(135, 430, t("close", "fermer", "يسكّر"), { b: 1, f: C.b, fs: 24 }) + tx(665, 430, t("open", "ouvrir", "يحل"), { b: 1, f: C.g, fs: 24 });
      return s;
    });
  })();
  var FA = function (s, noPre) {
    if (typeof s !== "string") return s;
    var parts = s.split(/(<bdi[^>]*>[\s\S]*?<\/bdi>|<[^>]+>)/);
    for (var i = 0; i < parts.length; i += 2) {
      parts[i] = parts[i].replace(/[A-Za-z][A-Za-z0-9.\/=+·\-]*(?:[ ]+[A-Za-z0-9.\/=+·\-]+)*/g, function (m) {
        return '<bdi dir="ltr">(' + m + ')</bdi>';
      });
    }
    s = parts.join("");
    if (!noPre && !/^[\u0600-\u06FF]/.test(s)) s = "يعني " + s;
    return s;
  };
  var X = function (a, noPre) { if (!Array.isArray(a)) return a; if (a[0] === a[1] && a[1] === a[2]) return a[0]; return { en: a[0], fr: a[1], aeb: FA(a[2], noPre === true) }; };
  var XO = function (a) { return X(a, true); };
  var Bd = function (t) { return '<bdi dir="ltr">(' + t + ')</bdi>'; };
  var P = function (a) { return { t: "p", text: X(a) }; };
  var H = function (a) { return { t: "h2", text: X(a) }; };
  var C = function (k, ti, tx) { return { t: "callout", kind: k, title: X(ti), text: X(tx) }; };
  var TB = function (head, rows, cap) { return { t: "table", head: head.map(X), rows: rows.map(function (r) { return r.map(X); }), caption: cap ? X(cap) : undefined }; };
  var SV = function (svg, cap) { return { t: "svg", svg: svg, caption: X(cap) }; };
  var SL = function (src, ref, cap) { return { t: "slide", src: src, ref: ref, caption: X(cap) }; };
  var Q = function (title, items, graded) {
    return { t: "quiz", title: X(title), graded: !!graded, items: items.map(function (it) {
      if (it.tf != null) return { type: "tf", q: X(it.q), answer: it.tf, explain: X(it.e) };
      return { q: X(it.q), options: it.o.map(XO), answer: it.a, why: it.w.map(X), explain: X(it.e) };
    }) };
  };
  var OK = ["Correct.", "Correct.", "صحيح."];
  var pg = function (id, sub, blocks, video) { SHContent.page("entrepreneuriat.m2." + id, { subtitle: X(sub), blocks: blocks, video: video }); };
  var EXR = function (o) { return { t: "exercise", title: X(o.title), source: o.source, points: o.points, scan: o.scan, scanCaption: o.scanCaption ? X(o.scanCaption) : undefined, statement: X(o.statement), hint: X(o.hint), solution: { blocks: o.sol }, official: o.official }; };

  /* ---------- p01 story ---------- */
  pg("p01", ["A well-defined problem is already half solved", "Un problème bien défini est déjà à moitié résolu", "مشكل محدّد بالباهي راهو نصّ الحلّ"], [
    { t: "hero", src: "assets/img/schem/entrepreneuriat/m2_hero.svg", title: X(["Stage 2: Define", "Étape 2 : Définir", "المرحلة 2: تحديد الإشكالية"]), text: X(["Turning raw field notes into a razor-sharp POV, open HMW questions, an honest benchmark and a winning USP.", "Transformer les notes terrain en un POV précis, des questions HMW ouvertes, un benchmark honnête et un USP gagnant.", "تحويل معطيات الميدان لـ " + Bd("POV") + " دقيق، أسئلة " + Bd("HMW") + " مفتوحة، مقارنة منافسين و " + Bd("USP") + " رابح."]) },
    { t: "comic", panels: [
      { who: "youssef", say: X(["Dr. Karim, we finished our interviews! Our problem statement is: 'We need to build a LoRaWAN antenna in Kasserine.'", "Dr. Karim, on a fini nos entretiens ! Notre problématique est : « Il faut installer une antenne LoRaWAN à Kasserine. »", "دكتور كريم، كمّلنا المقابلات! الإشكالية متاعنا: لازم نركّبو هوائي " + Bd("LoRaWAN") + " في القصرين."]) },
      { who: "karim", say: X(["Stop right there! That is NOT a problem statement — that is a technical solution in disguise!", "Arrête tout de suite ! Ce n'est PAS une problématique — c'est une solution technique déguisée !", "أقف هوني! هاذي موش إشكالية <bdi dir=\"ltr\">(problématique)</bdi>، هاذي حلّ تقني متخفّي!"]) },
      { who: "youssef", say: X(["What is the difference?", "Quelle est la différence ?", "شنوّة الفرق؟"]) },
      { who: "karim", say: X(["A real POV (Point of View) names the Persona, their human Need, and the field Insight: 'Mabrouka needs a reliable way to alert help and get proof of receipt during blackouts because silence causes panic.'", "Un vrai POV relie le Persona, le Besoin humain et l'Insight terrain : « Mabrouka a besoin d'alerter les secours et d'être confirmée lors des coupures parce que le silence angoisse autant que l'isolement. »", "الـ " + Bd("POV") + " الصحيح يربط الشخصية بالحاجة الإنسانية وبالفهم الميداني: مبروكة تحتاج طريقة مضمونة تطلب بيها النجدة وتتأكّد إلّي وصلت خاطر السكوت يخوّف."]) },
      { who: "youssef", say: X(["And then we check if anyone else already solves that?", "Et ensuite on vérifie si quelqu'un résout déjà ce besoin ?", "وبعد نثبّتو كان فمّا شكون آخر يحلّ نفس المشكل؟"]) },
      { who: "karim", say: X(["Yes! Competitive Benchmarking (3 to 5 existing offers), a 2-axis Positioning Map, and the USP Matrix so you prove exactly why your offer sits in the winning zone — worth 6 full points on Exam 2026!", "Oui ! Benchmark concurrentiel (3 à 5 offres), carte de positionnement et matrice USP pour prouver votre zone gagnante — cela vaut 6 points sur 20 à l'examen 2026 !", "بالضبط! المقارنة المرجعية مع المنافسين، خريطة التموقع، ومصفوفة " + Bd("USP") + " باش تثبت المنطقة الرابحة — عليها 6 نقاط كاملة في امتحان 2026!"]) }
    ] },
    C("exam", ["Biggest written section in Exam 2026!", "La plus grosse section écrite de 2026 !", "أكبر قسم في امتحان 2026!"], ["Exam 2025 has 7 QCM questions on POV, HMW, Benchmark and USP (Q2, Q7, Q11, Q14, Q15, Q20, Q27), and Exam 2026 Section 2 awards 6/20 points to a 5-criterion Competitive Benchmark table!", "L'examen 2025 comporte 7 QCM sur POV, HMW, Benchmark et USP, et la Section 2 de l'examen 2026 vaut 6 points sur 20 sur le tableau de Benchmark concurrentiel !", "امتحان 2025 فيه 7 أسئلة على الموديل هذا، والقسم 2 في امتحان 2026 عليه 6 نقاط على جدول المقارنة المرجعية <bdi dir=\"ltr\">(Benchmark concurrentiel)</bdi>!"])
  ]);

  /* ---------- p02 POV & HMW ---------- */
  var svgPov = '<svg viewBox="0 0 580 185" xmlns="http://www.w3.org/2000/svg"><g font-size="12" font-family="system-ui,sans-serif">'
    + '<rect x="10" y="15" width="160" height="62" rx="8" fill="#0072B222" stroke="#0072B2" stroke-width="2"/><text x="90" y="38" text-anchor="middle" font-weight="700" fill="currentColor">[Persona]</text><text x="90" y="58" text-anchor="middle" fill="currentColor">Who in what context?</text>'
    + '<rect x="195" y="15" width="165" height="62" rx="8" fill="#E69F0022" stroke="#E69F00" stroke-width="2"/><text x="277" y="38" text-anchor="middle" font-weight="700" fill="currentColor">needs [Need]</text><text x="277" y="58" text-anchor="middle" fill="currentColor">Human outcome (verb)</text>'
    + '<rect x="385" y="15" width="185" height="62" rx="8" fill="#009E7322" stroke="#009E73" stroke-width="2"/><text x="477" y="38" text-anchor="middle" font-weight="700" fill="currentColor">because [Insight]</text><text x="477" y="58" text-anchor="middle" fill="currentColor">Field-backed reason</text>'
    + '<rect x="75" y="115" width="430" height="54" rx="10" fill="#CC79A722" stroke="#CC79A7" stroke-width="2"/>'
    + '<text x="290" y="138" text-anchor="middle" font-weight="700" fill="currentColor">HMW: How might we help [Persona] achieve [Need], given [Constraint]?</text>'
    + '<text x="290" y="157" text-anchor="middle" fill="currentColor">Open-ended question -> unlocks multiple creative solutions in Stage 3</text>'
    + '</g><g stroke="#E69F00" stroke-width="2" fill="none">'
    + '<path class="flow" d="M170 46 L195 46"/><path class="flow" d="M360 46 L385 46"/>'
    + '<path class="flow" stroke="#CC79A7" d="M290 77 L290 115"/>'
    + '</g></svg>';

  pg("p02", ["Framing the exact problem (POV) and opening ideation (HMW)", "Formuler le problème exact (POV) et ouvrir l'idéation (HMW)", "صياغة الإشكالية بدقّة وفتح باب الإبداع <bdi dir=\"ltr\">(idéation)</bdi>"], [
    H(["1. The POV (Point of View) statement", "1. Le POV (Point de vue)", "1. صياغة وجهة النظر POV"]),
    P(["The <dfn data-g=\"pov\">POV</dfn> synthesises everything learned during Empathy into one sharp, actionable problem statement. Its goal is to define the specific problem the design team will solve (Exam 2025 Q11). It always combines three mandatory ingredients: the <b>User/Persona</b> in a concrete situation, their <b>Need</b> (an expected human outcome, never a technology), and the <b>Insight</b> (the surprising field-backed 'why').", "Le <dfn data-g=\"pov\">POV</dfn> synthétise l'empathie en une problématique spécifique que l'équipe cherchera à résoudre (Examen 2025 Q11). Il réunit trois ingrédients obligatoires : l'<b>Utilisateur (Persona)</b> en situation, le <b>Besoin</b> (résultat humain, jamais une techno) et l'<b>Insight</b> (compréhension étayée par le terrain).", "وجهة النظر <dfn data-g=\"pov\">POV</dfn> تلخّص معطيات التعاطف في إشكالية واضحة يخدم عليها الفريق، وتربط ثلاث حاجات: المستعمل في وضعيتو، الحاجة الإنسانية، والفهم الميداني."]),
    SL("assets/img/cours/entrepreneuriat/e2/p006_1.webp", "Etape_2_Definition_Classroom · Slide 6", ["Stage 2 Slide 6: POV structure — [Persona in a situation] needs [expected outcome] because [data-backed insight].", "Étape 2 Slide 6 : Structure du POV — [Persona] a besoin de [résultat] parce que [insight terrain].", "السلايد 6 من المرحلة الثانية: قالب صياغة " + Bd("POV") + "."]),
    SV(svgPov, ["From POV (convergent problem framing) to HMW (divergent ideation trigger).", "Du POV (cadrage convergent du problème) au HMW (déclencheur d'idéation).", "من صياغة " + Bd("POV") + " المحدّدة لسؤال " + Bd("HMW") + " المفتوح."]),
    H(["2. The HMW (How Might We?) question", "2. La question HMW (Comment pourrions-nous ?)", "2. سؤال كيفاش ننجّمو HMW"]),
    P(["Once the POV is locked, you turn it into one or more <dfn data-g=\"hmw\">HMW</dfn> ('Comment pourrions-nous...?') questions. Slide 17 and Stage 2 Slide 7 specify the criteria of a good HMW: it must be centred on the user and their need, broad enough to invite multiple creative solutions, yet narrow enough to stay actionable under the real constraint.", "Une fois le POV posé, on le transforme en question <dfn data-g=\"hmw\">HMW</dfn> (« Comment pourrions-nous… ? »). Une bonne question HMW (Slide 17 et Étape 2 Slide 7) est centrée sur l'utilisateur, assez ouverte pour permettre plusieurs solutions, et ancrée sur une contrainte réelle.", "بعد ما نثبّتو الـ " + Bd("POV") + "، نحوّلوه لسؤال <dfn data-g=\"hmw\">HMW</dfn>: كيفاش ننجّمو نعاونو [المستعمل] باش [النتيجة] مع احترام [القيد]؟ لازم يكون مفتوح لبرشا حلول ومربوط بالواقع."]),
    SL("assets/img/cours/entrepreneuriat/e2/p007_1.webp", "Etape_2_Definition_Classroom · Slide 7", ["Stage 2 Slide 7: HMW formula — 'How might we help [persona] to [desired outcome], taking into account [essential constraint]?'", "Étape 2 Slide 7 : Structure de la question HMW issue du POV.", "السلايد 7 من المرحلة الثانية: قالب سؤال " + Bd("HMW") + "."]),
    C("intuition", ["Goldilocks rule for HMW: not too broad, not too narrow", "La règle d'or du HMW : ni trop large, ni trop étroit", "القاعدة الذهبية لـ HMW: لا واسع برشا ولا ضيّق برشا"], ["'How might we make everyone eat healthy?' is too broad (vague, ignores the low-budget constraint). 'How might we lower the price of organic apples by 2 DT?' is too narrow. A good HMW bridges the user's goal and constraint cleanly, opening ideation.", "« Comment faire en sorte que tout le monde mange sain ? » est trop vague. « Comment baisser le prix des pommes bio ? » est trop étroit. Un bon HMW relie objectif utilisateur et contrainte clé.", "سؤال واسع برشا كيف كيفاش الناس الكل تاكل صحّي ما يعاونش، وسؤال ضيّق برشا يقتل الإبداع. أحسن " + Bd("HMW") + " يربط الهدف بالقيد الحقيقي."]),
    C("example", ["Worked example: POV and HMW for urban recycling (Exam 2025 Q27) and Wasla", "Exemples : POV de recyclage urbain (Examen 2025 Q27) et Wasla", "مثال: صياغة POV و HMW للنفايات ولمشروع وصلة"], ["Urban waste POV (Exam 2025 Q27): 'City residents need an efficient and accessible way to recycle their waste while remaining aware of environmental impact.' (Links Persona + Need + Insight!). Wasla POV: 'Mabrouka, caregiver in an isolated douar, needs to alert health/rescue services and receive proof of receipt within seconds during outages, because silence during storms creates panic and delays care.' -> HMW: 'How might we let isolated households send and confirm an emergency alert without grid power, mobile signal or a smartphone?'", "POV déchets urbains (Q27) : « Les citadins veulent un moyen efficace et accessible pour recycler leurs déchets, tout en étant conscients de l'impact environnemental. » POV Wasla : « Mabrouka a besoin d'alerter les secours et d'être confirmée en quelques secondes sans courant ni réseau, parce que le silence angoisse autant que l'isolement. » -> HMW : « Comment pourrions-nous permettre aux foyers isolés d'alerter et de recevoir confirmation sans STEG, sans 4G et sans smartphone ? »", "في امتحان 2025 " + Bd("Q27") + ": سكّان المدينة يحتاجو وسيلة فعّالة وسهلة لفرز النفايات مع وعي بالأثر البيئي. وفي وصلة: كيفاش ننجّمو نخلّيو العائلات المعزولة يبعثو إنذار ويتأكّدو من وصولو بلا ضوّ وبلا شبكة وبلا سمارتفون؟"]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["What is the main purpose of a POV (Point of View) statement?", "Quel est l'objectif principal d'un POV ?", "شنوّة الهدف الرئيسي من الـ " + Bd("POV") + "؟"],
        o: [["To compute project costs", "Calculer les coûts du projet", "حساب تكاليف المشروع"], ["To define a specific user-centred problem that the design team will solve", "Définir une problématique spécifique que l'équipe cherchera à résoudre", "تحديد إشكالية دقيقة وموجّهة للمستعمل يخدم عليها الفريق"], ["To list marketing channels", "Lister les canaux marketing", "تعداد قنوات التسويق"]], a: 1,
        w: [["Costs belong to BMC / financial plan.", "Les coûts relèvent du BMC.", "التكاليف في نموذج العمل."], OK, ["Channels belong to BMC.", "Les canaux relèvent du BMC.", "القنوات في " + Bd("BMC") + "."]],
        e: ["Exam 2025 Q11: POV defines the specific problem to solve.", "Examen 2025 Q11 : définir une problématique spécifique.", "امتحان 2025 " + Bd("Q11") + ": تحديد إشكالية دقيقة."] },
      { q: ["Which three elements must appear in a POV?", "Quels trois éléments composent un POV ?", "شنوّة العناصر الثلاثة اللي لازم تكون في الـ " + Bd("POV") + "؟"],
        o: [["Persona, Need, Field Insight", "Utilisateur (Persona), Besoin, Insight terrain", "الشخصية، الحاجة، الفهم الميداني"], ["Price, Supplier, Margin", "Prix, Fournisseur, Marge", "السوم، المزوّد، الهامش"], ["Logo, Slogan, Colour", "Logo, Slogan, Couleur", "الشعار والألوان"]], a: 0,
        w: [OK, ["Financial/procurement parameters.", "Paramètres financiers.", "معطيات مالية."], ["Branding elements.", "Éléments de marque.", "عناصر هوية بصرية."]],
        e: ["Stage 2 Slide 6 & DT Slide 16: [User] + [Need] + [Insight].", "Slide 16 et Étape 2 Slide 6 : Utilisateur + Besoin + Insight.", "السلايد 16: المستعمل + الحاجة + الفهم الميداني."] }
    ])
  ], vidPov);

  /* ---------- p03 benchmark & positioning map ---------- */
  var svgPos = '<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg"><g font-size="11.5" font-family="system-ui,sans-serif">'
    + '<line x1="280" y1="20" x2="280" y2="195" stroke="currentColor" stroke-width="1.8"/>'
    + '<line x1="60" y1="108" x2="500" y2="108" stroke="currentColor" stroke-width="1.8"/>'
    + '<text x="280" y="14" text-anchor="middle" font-weight="700" fill="currentColor">High Reliability / Off-Grid Autonomy</text>'
    + '<text x="280" y="212" text-anchor="middle" font-weight="700" fill="currentColor">Low Autonomy (Needs Grid / 4G)</text>'
    + '<text x="54" y="104" text-anchor="end" font-weight="700" fill="currentColor">High Cost</text>'
    + '<text x="506" y="104" text-anchor="start" font-weight="700" fill="currentColor">Low Cost (0 DT/family)</text>'
    + '<circle cx="155" cy="52" r="22" fill="#0072B233" stroke="#0072B2" stroke-width="2"/><text x="155" y="56" text-anchor="middle" fill="currentColor">Sat Phone</text>'
    + '<circle cx="385" cy="155" r="22" fill="#D55E0033" stroke="#D55E00" stroke-width="2"/><text x="385" y="159" text-anchor="middle" fill="currentColor">GSM/4G</text>'
    + '<circle cx="185" cy="160" r="22" fill="#CC79A733" stroke="#CC79A7" stroke-width="2"/><text x="185" y="164" text-anchor="middle" fill="currentColor">SMS App</text>'
    + '<circle cx="420" cy="52" r="28" fill="#009E7344" stroke="#009E73" stroke-width="2.5" class="pulse"/><text x="420" y="50" text-anchor="middle" font-weight="700" fill="currentColor">WASLA</text><text x="420" y="64" text-anchor="middle" font-size="10" fill="currentColor">Open Gap!</text>'
    + '</g></svg>';

  pg("p03", ["Comparing real competitors and finding the underserved market gap", "Comparer les vrais concurrents et repérer l'espace mal couvert", "مقارنة المنافسين الحقيقيين ولقيان الفراغ في السوق"], [
    {
 "t": "svg",
 "svg": {
  "en": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 340\" role=\"img\" aria-label=\"A benchmark on persona criteria\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"340\" rx=\"14\" fill=\"#F7F9FC\"/><rect x=\"16\" y=\"262\" width=\"768\" height=\"56\" rx=\"10\" fill=\"#FCE9DD\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><rect x=\"290\" y=\"20\" width=\"140\" height=\"42\" rx=\"10\" fill=\"#0072B2\"/><text x=\"360\" y=\"47.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Offer A</text><rect x=\"460\" y=\"20\" width=\"140\" height=\"42\" rx=\"10\" fill=\"#0072B2\"/><text x=\"530\" y=\"47.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Offer B</text><rect x=\"630\" y=\"20\" width=\"140\" height=\"42\" rx=\"10\" fill=\"#0072B2\"/><text x=\"700\" y=\"47.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Offer C</text><text x=\"30\" y=\"106\" font-size=\"18\" text-anchor=\"start\" fill=\"#1B2430\">Cost</text><circle cx=\"325\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"360\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"395\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"495\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"530\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"565\" cy=\"100\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"665\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"700\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"735\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><line x1=\"20\" y1=\"131\" x2=\"780\" y2=\"131\" stroke=\"#DDE3EA\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><text x=\"30\" y=\"169\" font-size=\"18\" text-anchor=\"start\" fill=\"#1B2430\">Ease of use</text><circle cx=\"325\" cy=\"163\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"360\" cy=\"163\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"395\" cy=\"163\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"495\" cy=\"163\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"530\" cy=\"163\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"565\" cy=\"163\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"665\" cy=\"163\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"700\" cy=\"163\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"735\" cy=\"163\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"3\"/><line x1=\"20\" y1=\"194\" x2=\"780\" y2=\"194\" stroke=\"#DDE3EA\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><text x=\"30\" y=\"232\" font-size=\"18\" text-anchor=\"start\" fill=\"#1B2430\">Reliability</text><circle cx=\"325\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"360\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"395\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"495\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"530\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"565\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"665\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"700\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"735\" cy=\"226\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"3\"/><line x1=\"20\" y1=\"257\" x2=\"780\" y2=\"257\" stroke=\"#DDE3EA\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><text x=\"30\" y=\"295\" font-size=\"18\" text-anchor=\"start\" fill=\"#1B2430\" font-weight=\"700\">Environmental impact</text><circle cx=\"325\" cy=\"289\" r=\"11\" fill=\"#D55E00\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"360\" cy=\"289\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"395\" cy=\"289\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"495\" cy=\"289\" r=\"11\" fill=\"#D55E00\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"530\" cy=\"289\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"565\" cy=\"289\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"665\" cy=\"289\" r=\"11\" fill=\"#D55E00\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"700\" cy=\"289\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"735\" cy=\"289\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"3\"/></svg>",
  "fr": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 340\" role=\"img\" aria-label=\"Un benchmark sur les critères du persona\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"340\" rx=\"14\" fill=\"#F7F9FC\"/><rect x=\"16\" y=\"262\" width=\"768\" height=\"56\" rx=\"10\" fill=\"#FCE9DD\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><rect x=\"290\" y=\"20\" width=\"140\" height=\"42\" rx=\"10\" fill=\"#0072B2\"/><text x=\"360\" y=\"47.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Offre A</text><rect x=\"460\" y=\"20\" width=\"140\" height=\"42\" rx=\"10\" fill=\"#0072B2\"/><text x=\"530\" y=\"47.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Offre B</text><rect x=\"630\" y=\"20\" width=\"140\" height=\"42\" rx=\"10\" fill=\"#0072B2\"/><text x=\"700\" y=\"47.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Offre C</text><text x=\"30\" y=\"106\" font-size=\"18\" text-anchor=\"start\" fill=\"#1B2430\">Coût</text><circle cx=\"325\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"360\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"395\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"495\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"530\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"565\" cy=\"100\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"665\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"700\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"735\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><line x1=\"20\" y1=\"131\" x2=\"780\" y2=\"131\" stroke=\"#DDE3EA\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><text x=\"30\" y=\"169\" font-size=\"18\" text-anchor=\"start\" fill=\"#1B2430\">Facilité d'usage</text><circle cx=\"325\" cy=\"163\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"360\" cy=\"163\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"395\" cy=\"163\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"495\" cy=\"163\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"530\" cy=\"163\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"565\" cy=\"163\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"665\" cy=\"163\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"700\" cy=\"163\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"735\" cy=\"163\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"3\"/><line x1=\"20\" y1=\"194\" x2=\"780\" y2=\"194\" stroke=\"#DDE3EA\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><text x=\"30\" y=\"232\" font-size=\"18\" text-anchor=\"start\" fill=\"#1B2430\">Fiabilité</text><circle cx=\"325\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"360\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"395\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"495\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"530\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"565\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"665\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"700\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"735\" cy=\"226\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"3\"/><line x1=\"20\" y1=\"257\" x2=\"780\" y2=\"257\" stroke=\"#DDE3EA\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><text x=\"30\" y=\"295\" font-size=\"18\" text-anchor=\"start\" fill=\"#1B2430\" font-weight=\"700\">Impact environnemental</text><circle cx=\"325\" cy=\"289\" r=\"11\" fill=\"#D55E00\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"360\" cy=\"289\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"395\" cy=\"289\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"495\" cy=\"289\" r=\"11\" fill=\"#D55E00\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"530\" cy=\"289\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"565\" cy=\"289\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"665\" cy=\"289\" r=\"11\" fill=\"#D55E00\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"700\" cy=\"289\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"735\" cy=\"289\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"3\"/></svg>",
  "aeb": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 340\" role=\"img\" aria-label=\"مقارنة بمعايير الشخصية\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"340\" rx=\"14\" fill=\"#F7F9FC\"/><rect x=\"16\" y=\"262\" width=\"768\" height=\"56\" rx=\"10\" fill=\"#FCE9DD\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><rect x=\"290\" y=\"20\" width=\"140\" height=\"42\" rx=\"10\" fill=\"#0072B2\"/><text x=\"360\" y=\"47.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">عرض 1</text><rect x=\"460\" y=\"20\" width=\"140\" height=\"42\" rx=\"10\" fill=\"#0072B2\"/><text x=\"530\" y=\"47.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">عرض 2</text><rect x=\"630\" y=\"20\" width=\"140\" height=\"42\" rx=\"10\" fill=\"#0072B2\"/><text x=\"700\" y=\"47.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">عرض 3</text><text x=\"30\" y=\"106\" font-size=\"18\" text-anchor=\"end\" direction=\"rtl\" fill=\"#1B2430\">الكلفة</text><circle cx=\"325\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"360\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"395\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"495\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"530\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"565\" cy=\"100\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"665\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"700\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"735\" cy=\"100\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><line x1=\"20\" y1=\"131\" x2=\"780\" y2=\"131\" stroke=\"#DDE3EA\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><text x=\"30\" y=\"169\" font-size=\"18\" text-anchor=\"end\" direction=\"rtl\" fill=\"#1B2430\">سهولة الاستعمال</text><circle cx=\"325\" cy=\"163\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"360\" cy=\"163\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"395\" cy=\"163\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"495\" cy=\"163\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"530\" cy=\"163\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"565\" cy=\"163\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"665\" cy=\"163\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"700\" cy=\"163\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"735\" cy=\"163\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"3\"/><line x1=\"20\" y1=\"194\" x2=\"780\" y2=\"194\" stroke=\"#DDE3EA\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><text x=\"30\" y=\"232\" font-size=\"18\" text-anchor=\"end\" direction=\"rtl\" fill=\"#1B2430\">الموثوقية</text><circle cx=\"325\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"360\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"395\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"495\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"530\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"565\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"665\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"700\" cy=\"226\" r=\"11\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"3\"/><circle cx=\"735\" cy=\"226\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"3\"/><line x1=\"20\" y1=\"257\" x2=\"780\" y2=\"257\" stroke=\"#DDE3EA\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><text x=\"30\" y=\"295\" font-size=\"18\" text-anchor=\"end\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">الأثر البيئي</text><circle cx=\"325\" cy=\"289\" r=\"11\" fill=\"#D55E00\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"360\" cy=\"289\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"395\" cy=\"289\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"495\" cy=\"289\" r=\"11\" fill=\"#D55E00\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"530\" cy=\"289\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"565\" cy=\"289\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"665\" cy=\"289\" r=\"11\" fill=\"#D55E00\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"700\" cy=\"289\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"3\"/><circle cx=\"735\" cy=\"289\" r=\"11\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"3\"/></svg>"
 },
 "caption": {
  "en": "Schematic benchmark: one column per real offer, one row per criterion taken from the persona. The filled dots are only an example of scores. The row where all offers are weak shows the place to take.",
  "fr": "Benchmark schématique : une colonne par offre réelle, une ligne par critère issu du persona. Les points remplis sont un simple exemple de notes. La ligne où toutes les offres sont faibles montre la place à prendre.",
  "aeb": "مقارنة مبسّطة <bdi dir=\"ltr\">(Benchmark)</bdi>: عمود لكل عرض حقيقي، وسطر لكل معيار جاي من الشخصية <bdi dir=\"ltr\">(persona)</bdi>. النقاط المعبّية مجرّد مثال. السطر إلّي فيه العروض الكل ضعيفة يورّيك البلاصة الفارغة."
 }
},
    H(["1. Competitive Benchmarking (Benchmark)", "1. Le Benchmarking concurrentiel", "1. المقارنة المرجعية للمنافسين"]),
    P(["Never say 'we have no competitors'! Even if no identical startup exists, users always have an existing alternative or workaround (doing it manually, calling a neighbour, using an old tool). <dfn data-g=\"benchmark\">Benchmarking</dfn> compares 3 to 5 existing offers on criteria drawn from the persona: cost, accessibility, reliability, ease of use, and — in SDG-driven projects (Exam 2025 Q7 & Q20) — sustainability, carbon footprint and social impact.", "Ne dites jamais « nous n'avons aucun concurrent » ! Les utilisateurs ont toujours une alternative actuelle. Le <dfn data-g=\"benchmark\">benchmarking</dfn> compare 3 à 5 offres existantes selon des critères issus du persona : coût, accessibilité, fiabilité, facilité d'usage et — dans un projet ODD (Examen 2025 Q7 et Q20) — durabilité, empreinte carbone et engagement social.", "عمرك ما تقول ما عندناش منافسين! ديما فمّا بديل حالي. <dfn data-g=\"benchmark\">المقارنة المرجعية</dfn> تقارن 3 لـ 5 حلول موجودة حسب معايير المستعمل، وفي مشاريع " + Bd("ODD") + " نقارنو زادة الإنتاج المستدام والبصمة الكربونية والأثر الاجتماعي."]),
    SL("assets/img/cours/entrepreneuriat/e2/p003_1.webp", "Etape_2_Definition_Classroom · Slide 3", ["Stage 2 Slide 3: Benchmarking 3 to 5 existing offers or practices on persona-driven criteria.", "Étape 2 Slide 3 : Benchmarking de 3 à 5 offres existantes sur des critères issus du persona.", "السلايد 3 من المرحلة الثانية: جدول المقارنة المرجعية <bdi dir=\"ltr\">(Benchmarking)</bdi>."]),
    H(["2. Positioning Map and Pricing Quadrants", "2. Carte de positionnement et quadrants de prix/valeur", "2. خريطة التموقع واستراتيجيات التسعير"]),
    P(["From the benchmark matrix, you pick the two most decisive criteria for your persona as X and Y axes to draw a <dfn data-g=\"positioning_map\">Positioning Map</dfn>. Plotting every rival immediately shows overcrowded zones and empty underserved gaps. Course Slide 18 also links positioning to four classic price/value strategies: <b>Premium</b> (high price, high quality), <b>Penetration</b> (low price, high value to capture volume), <b>Economy</b> (low price, basic quality), and <b>Skimming</b> (high initial price targeting early adopters).", "À partir du benchmark, on choisit deux axes décisifs pour tracer une <dfn data-g=\"positioning_map\">carte de positionnement</dfn> et repérer un espace mal couvert. La slide 18 associe le positionnement à quatre stratégies prix/qualité : <b>Premium</b>, <b>Pénétration</b>, <b>Économie</b> et <b>Écrémage (Skimming)</b>.", "من جدول المقارنة نختارو زوز محاور مهمّة باش نرسمو <dfn data-g=\"positioning_map\">خريطة التموقع</dfn> ونلقاو البلاصة الفارغة. السلايد 18 تذكر أربعة تموقعات سعرية: " + Bd("Premium") + "، " + Bd("Penetration") + "، " + Bd("Economy") + " و " + Bd("Skimming") + "."]),
    SL("assets/img/cours/entrepreneuriat/dt/p018_1.webp", "DESIGN THINKING_INSAT2026 · Slide 18", ["Slide 18: Four strategic positioning quadrants — Skimming, Premium, Economy, Penetration.", "Slide 18 : Les quatre quadrants de positionnement — Skimming, Premium, Economy, Penetration.", "السلايد 18: أربعة مربّعات للتموقع الاستراتيجي <bdi dir=\"ltr\">(positionnement)</bdi>."]),
    SV(svgPos, ["Positioning Map for Wasla: plotting autonomy vs cost reveals an unoccupied top-right gap.", "Carte de positionnement de Wasla : autonomie hors réseau vs coût révèle un espace vide en haut à droite.", "خريطة تموقع <bdi dir=\"ltr\">(Carte de positionnement)</bdi> وصلة: الاستقلالية ضد الكلفة تبيّن فراغ واضح في الفوق على اليمين."]),
    C("intuition", ["Why SDG benchmarking is NOT just copying a rival's price", "Pourquoi le benchmark ODD ne se limite pas au prix", "علاش المقارنة في مشاريع ODD موش مقارنة أسعار برك"], ["In Exam 2025 Q7 and Q20, the wrong options suggest comparing prices without environmental impact or ignoring competitors altogether. A true SDG benchmark studies competitors' sustainable production practices, carbon footprint and social commitment so you can genuinely outperform them.", "Dans l'examen 2025 Q7 et Q20, les pièges proposent de comparer les prix sans l'impact écologique ou d'ignorer la concurrence. Un vrai benchmark ODD compare la durabilité, l'empreinte carbone et l'impact social des leaders du marché.", "في امتحان 2025 " + Bd("Q7") + " و " + Bd("Q20") + "، المقارنة المرجعية في مشاريع " + Bd("ODD") + " تدرس ممارسات المنافسين في الإنتاج المستدام والبصمة الكربونية والالتزام الاجتماعي باش تطوّر منتوجك."]),
    C("example", ["Worked example: Benchmark structure for Exam 2026 Section 2", "Exemple : structure du tableau de Benchmark (Examen 2026 Section 2)", "مثال: هيكل جدول المقارنة في امتحان 2026 القسم 2"], ["Exam 2026 asks you to compare 2 real competing companies (or existing solutions) against 'Our Project' across 5 exact rows: 1. Identification (name + country/type), 2. Targeting (Ciblage), 3. Offer (Offre), 4. Business Model, 5. Key Feature #1. Never leave a cell vague like 'good quality' — write concrete facts!", "L'examen 2026 demande de comparer 2 concurrents réels à « Notre Projet » sur 5 critères exacts : Identification, Ciblage, Offre, Business Model, Fonctionnalité clé #1. Soyez factuel dans chaque case !", "امتحان 2026 يطلب مقارنة زوز منافسين حقيقيين مع مشروعك على 5 معايير: التعريف <bdi dir=\"ltr\">(Identification)</bdi>، الاستهداف <bdi dir=\"ltr\">(Ciblage)</bdi>، العرض <bdi dir=\"ltr\">(Offre)</bdi>، نموذج العمل <bdi dir=\"ltr\">(Business Model)</bdi>، والميزة الرئيسية الأولى <bdi dir=\"ltr\">(Fonctionnalité clé #1)</bdi>."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["In an SDG-focused food startup, what is the MAIN goal of competitive benchmarking?", "Pour une start-up alimentaire bio axée ODD, quel est l'objectif PRINCIPAL du benchmarking ?", "لستارتاب غذائية بيولوجية تخدم " + Bd("ODD") + "، شنوّة الهدف الرئيسي من المقارنة المرجعية؟"],
        o: [["Studying competitors' sustainable production, carbon footprint and social commitment to improve your product", "Étudier leurs pratiques durables, leur empreinte carbone et leur engagement social pour améliorer votre produit", "دراسة ممارساتهم المستدامة وبصمتهم الكربونية والتزامهم الاجتماعي باش تحسّن منتوجك"], ["Comparing prices while ignoring environmental impact", "Comparer les prix sans tenir compte de l'environnement", "مقارنة الأسعار وتجاهل البيئة"], ["Ignoring all competitors", "Ignorer la concurrence", "تجاهل المنافسين"]], a: 0,
        w: [OK, ["Contradicts an SDG-driven benchmark.", "Contredit l'approche ODD.", "يناقض أهداف التنمية المستدامة."], ["Benchmarking is by definition studying competition.", "Le benchmark consiste justement à analyser les offres existantes.", "المقارنة المرجعية أساسها دراسة المنافسة."]],
        e: ["Exam 2025 Q20 & Q7: benchmark sustainability and social impact against market leaders.", "Examen 2025 Q20 et Q7 : comparer durabilité et impact social.", "امتحان 2025 " + Bd("Q20") + " و " + Bd("Q7") + ": قارن الاستدامة والأثر الاجتماعي."] },
      { q: ["What does a Positioning Map plot?", "Que représente une carte de positionnement ?", "شنوّة ترسم خريطة التموقع؟"],
        o: [["Competing offers on two decisive persona criteria to reveal market gaps", "Les offres concurrentes sur deux critères déterminants pour repérer les écarts", "العروض المنافسة على زوز محاور مهمّة باش نلقاو الفراغ في السوق"], ["Only the team's weekly schedule", "Uniquement le planning de l'équipe", "الرزنامة الأسبوعية للفريق برك"], ["The PCB schematic of a prototype", "Le schéma électronique d'un prototype", "المخطّط الإلكتروني للنموذج الأوّلي"]], a: 0,
        w: [OK, ["That is project planning.", "C'est un planning de projet.", "هذا تخطيط وقت."], ["That belongs to Prototyping.", "Cela relève du prototypage.", "هذا في النمذجة."]],
        e: ["Stage 2 Slide 4: two axes relevant to the persona -> visual gaps.", "Étape 2 Slide 4 : deux axes pertinents -> écarts visuels.", "السلايد 4 من المرحلة الثانية: محورين مهمّين لكشف الفراغات."] }
    ])
  ]);

  /* ---------- p04 USP & USP Matrix ---------- */
  var svgUsp = '<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg"><g font-size="11.5" font-family="system-ui,sans-serif">'
    + '<circle cx="280" cy="80" r="65" fill="#E69F0033" stroke="#E69F00" stroke-width="2"/>'
    + '<circle cx="220" cy="145" r="65" fill="#D55E0033" stroke="#D55E00" stroke-width="2"/>'
    + '<circle cx="340" cy="145" r="65" fill="#009E7333" stroke="#009E73" stroke-width="2"/>'
    + '<text x="280" y="36" text-anchor="middle" font-weight="700" fill="currentColor">What the USER wants</text>'
    + '<text x="155" y="168" text-anchor="middle" font-weight="700" fill="currentColor">Competitor</text><text x="155" y="182" text-anchor="middle" fill="currentColor">strengths</text>'
    + '<text x="405" y="168" text-anchor="middle" font-weight="700" fill="currentColor">OUR project</text><text x="405" y="182" text-anchor="middle" fill="currentColor">strengths</text>'
    + '<text x="330" y="108" text-anchor="middle" font-weight="700" fill="#009E73">WINNING</text><text x="330" y="121" text-anchor="middle" font-weight="700" fill="#009E73">ZONE (USP)</text>'
    + '<text x="230" y="114" text-anchor="middle" font-size="10.5" fill="#D55E00">Losing zone</text>'
    + '<text x="280" y="170" text-anchor="middle" font-size="10.5" fill="currentColor">Who cares?</text>'
    + '</g></svg>';

  pg("p04", ["Finding your Winning Zone with the USP Matrix", "Trouver votre zone gagnante avec la matrice USP", "لقيان المنطقة الرابحة بمصفوفة التميّز USP"], [
    H(["1. What is a Unique Selling Proposition (USP)?", "1. Qu'est-ce qu'une USP (Unique Selling Proposition) ?", "1. شنوّة مقترح القيمة الفريد USP"]),
    P(["Your <dfn data-g=\"usp\">USP</dfn> is the single clearest reason a user chooses your solution over every existing alternative. Stage 2 Slide 5 shows how it emerges from crossing three realities: (1) an underserved persona need, (2) a concrete limit of current offers, and (3) a distinctive capability your team can actually deliver.", "Votre <dfn data-g=\"usp\">USP</dfn> est la raison claire et unique pour laquelle l'utilisateur choisit votre solution plutôt que les alternatives. Elle croise trois réalités (Étape 2 Slide 5) : un besoin mal couvert, la limite des offres actuelles, et l'apport distinctif mobilisable par l'équipe.", "مقترح القيمة الفريد <dfn data-g=\"usp\">USP</dfn> هو السبب الواضح اللي يخلّي المستعمل يختارك على المنافسين، ويجمع بين حاجة غير مغطّاة، نقص في الحلول الحالية، وميزة حقيقية عند فريقك."]),
    SL("assets/img/cours/entrepreneuriat/dt/p021_1.webp", "DESIGN THINKING_INSAT2026 · Slide 21", ["Slide 21: Competitive USP Matrix comparing My Company against Competitors on Products/Services, Customer Segments, Value Proposition, Marketing and Organizational Strengths.", "Slide 21 : Matrice USP comparant votre entreprise aux concurrents sur 5 dimensions clés.", "السلايد 21: مصفوفة " + Bd("USP") + " لمقارنة مشروعك مع المنافسين."]),
    H(["2. The three zones of the USP Venn diagram", "2. Les trois zones du diagramme USP", "2. المناطق الثلاثة في رسمة USP"]),
    SV(svgUsp, ["Winning Zone (USP): wanted by the user, delivered well by us, missed by competitors. Avoid the 'Who cares?' trap!", "Zone gagnante (USP) : voulu par l'utilisateur, bien fait par nous, mal couvert par les concurrents. Évitez la zone « Who cares ? » !", "المنطقة الرابحة <bdi dir=\"ltr\">(Zone gagnante)</bdi>: يحبّها المستعمل، نعملوها بالباهي، والمنافس ما يعملهاش."]),
    P(["Look closely at the three intersections: (1) <b>Winning Zone (USP)</b> = what the user wants + what WE do well + what rivals miss; (2) <b>Losing Zone</b> = what the user wants + what rivals already do well (head-on price war!); (3) <b>'Who cares?' Zone</b> = clever features we and rivals build that the user does not even need.", "Observez les trois zones : (1) <b>Zone gagnante (USP)</b> = voulu par l'utilisateur + bien fait par nous + absent chez les concurrents ; (2) <b>Zone perdante</b> = déjà très bien couvert par les concurrents ; (3) <b>Zone « Who cares ? »</b> = fonctions dont personne n'a besoin.", "ركّز في الثلاثة مناطق: المنطقة الرابحة <bdi dir=\"ltr\">(Zone gagnante)</bdi> هي حاجة يحبّها المستعمل ونعملوها بالباهي وناقصين فيها المنافسين، والمنطقة الخاسرة <bdi dir=\"ltr\">(Zone perdante)</bdi> هي اللي المنافس غالب فيها، ومنطقة شكون مهتم هي ميزات زايدة ما يحتاجها حد."]),
    C("intuition", ["USP in SDG projects (Exam 2025 Q2 & Q14)", "L'USP dans un projet ODD (Examen 2025 Q2 et Q14)", "الـ USP في مشاريع التنمية المستدامة"], ["When a project targets SDGs, your USP must NEVER be 'cheapest purchase cost' or 'pure technical specs' alone. Exam 2025 Q2 and Q14 insist that the USP Matrix evaluates the relevance and uniqueness of your value proposition on a competitive market by showing clearly how it solves a social or environmental problem uniquely compared to rivals.", "Dans un projet ODD (Examen 2025 Q2 et Q14), l'USP ne se réduit ni au prix le plus bas ni aux seules performances techniques : elle doit démontrer clairement comment le produit résout un problème social ou environnemental tout en étant unique face à la concurrence.", "في امتحان 2025 " + Bd("Q2") + " و " + Bd("Q14") + "، الـ " + Bd("USP") + " لازم تبيّن بوضوح كيفاش المنتوج يحلّ مشكل اجتماعي ولا بيئي بطريقة فريدة مقارنة بالمنافسين."]),
    C("example", ["Worked example: Wasla's one-sentence USP (Pitch Slide 7 formula)", "Exemple : l'USP de Wasla en une phrase (Template Pitch Slide 7)", "مثال: جملة USP لمشروع وصلة"], ["Pitch template formula: 'For [target] who [problem], our solution [what it is + key benefit], unlike [competitors] because [USP].' Applied to Wasla: 'For mountain families in Kasserine cut off during storms and blackouts, Wasla is a 100 % solar LoRa relay network that sends an SOS and confirms receipt in 5 seconds at 0 DT per household, unlike mobile operators whose antennas fail without STEG power or satellite phones that are unaffordable.'", "Formule Pitch Slide 7 : « Pour les familles des douars de Kasserine coupées du monde lors des tempêtes, Wasla est un réseau solaire de relais radio qui alerte et confirme en 5 s à 0 DT pour le foyer, contrairement aux opérateurs mobiles qui tombent sans STEG et aux téléphones satellites hors de prix. »", "لفائدة عائلات دواوير القصرين اللي يتقصّ عليهم الضوّ والشبكة في العواصف، وصلة هي شبكة مرحّلات شمسية تبعث إنذار وتأكّد وصولو في 5 ثواني وببلاش للعائلة، بعكس المشغّلين اللي يطيحو مع الستاغ."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["What is the role of the USP Matrix in an SDG-centred product strategy?", "Quel est le rôle de l'USP Matrix dans une stratégie produit centrée sur les ODD ?", "شنوّة دور مصفوفة " + Bd("USP") + " في مشروع يخدم " + Bd("ODD") + "؟"],
        o: [["Evaluating the relevance and uniqueness of the value proposition on a competitive market, focusing on social and environmental impact", "Évaluer la pertinence et la singularité de la proposition de valeur sur un marché concurrentiel, axée sur l'impact social et environnemental", "تقييم ملاءمة وتفرّد مقترح القيمة في سوق منافس بالتركيز على الأثر الاجتماعي والبيئي"], ["Computing net profit margins only", "Calculer uniquement les marges bénéficiaires", "حساب هامش الربح برك"], ["Listing employee salaries", "Lister les salaires des employés", "تعداد شهريات العمّال"]], a: 0,
        w: [OK, ["Margins belong to financial modelling.", "Les marges relèvent du modèle financier.", "الهامش في الحساب المالي."], ["HR payroll is unrelated to USP.", "Les salaires ne définissent pas l'USP.", "الشهريات ما عندهاش علاقة بالـ " + Bd("USP") + "."]],
        e: ["Exam 2025 Q2: uniqueness + social/environmental impact on a competitive market.", "Examen 2025 Q2 : singularité + impact social et environnemental.", "امتحان 2025 " + Bd("Q2") + ": التفرّد مع الأثر الاجتماعي والبيئي."] },
      { q: ["In the USP diagram, what is the 'Who cares?' zone?", "Dans le schéma USP, qu'est-ce que la zone « Who cares ? » ?", "في رسمة " + Bd("USP") + "، شنوّة منطقة شكون مهتم؟"],
        o: [["Features we and competitors can build, but that the user does not actually want", "Des fonctionnalités que nous et les concurrents savons faire, mais dont l'utilisateur ne veut pas", "ميزات نعرفو نعملوها نحن والمنافسين أمّا المستعمل ما يحتاجهاش"], ["Features only the user wants and only we deliver", "Ce que seul notre produit offre et que l'utilisateur veut", "الحاجة اللي نعملوها نحن برك ويحبّها المستعمل"], ["The target market size", "La taille du marché cible", "حجم السوق المستهدف"]], a: 0,
        w: [OK, ["That is the Winning Zone (USP)!", "C'est la zone gagnante (USP) !", "هاذيكا المنطقة الرابحة!"], ["Market size is a separate estimate.", "La taille du marché est une estimation distincte.", "حجم السوق تقدير آخر."]],
        e: ["Building features outside the 'What the user wants' circle wastes effort.", "Construire hors du cercle « Ce que veut l'utilisateur » gaspille les ressources.", "بناء ميزات ما يحبّهاش المستعمل تضييع للوقت والفلوس."] }
    ])
  ]);

  /* ---------- p05 quiz ---------- */
  pg("p05", ["Graded check on POV, HMW, Benchmark, Positioning and USP", "Évaluation sur POV, HMW, Benchmark, Positionnement et USP", "اختبار مقيّم على مرحلة التحديد والمنافسة و USP"], [
    Q(["Module 2 QCM (10 questions)", "QCM du module 2 (10 questions)", "اختبار الموديل 2 (10 أسئلة)"], [
      { q: ["Which statement is a valid POV (not a disguised solution)?", "Quelle formulation est un vrai POV (et non une solution déguisée) ?", "أما جملة تمثّل " + Bd("POV") + " صحيح وموش حلّ متخفّي؟"],
        o: [["City residents need an efficient, accessible way to recycle waste while staying aware of environmental impact.", "Les citadins veulent un moyen efficace et accessible pour recycler leurs déchets, tout en étant conscients de l'impact environnemental.", "سكّان المدينة يحتاجو وسيلة فعّالة وسهلة لفرز النفايات مع وعي بالأثر البيئي."], ["We must install 500 smart bins with Bluetooth.", "Nous devons installer 500 poubelles Bluetooth.", "لازم نركّبو 500 سطلة بالبلوتوث."], ["Buy our recycling app for 5 DT.", "Achetez notre appli de recyclage à 5 DT.", "اشري التطبيق متاعنا بـ 5 دينار."]], a: 0,
        w: [OK, ["Bluetooth bins are a solution, not a POV.", "Les poubelles Bluetooth sont déjà une solution.", "هذا حلّ تقني موش إشكالية."], ["That is an advertisement, not a POV.", "C'est une publicité, pas un POV.", "هذا إشهار موش " + Bd("POV") + "."]],
        e: ["Exam 2025 Q27: Persona + Need + Insight.", "Examen 2025 Q27 : Persona + Besoin + Insight.", "امتحان 2025 " + Bd("Q27") + ": مستعمل + حاجة + فهم ميداني."] },
      { q: ["How many existing offers or practices does Stage 2 Slide 3 recommend comparing in a Benchmark?", "Combien d'offres existantes l'étape 2 Slide 3 recommande-t-elle de comparer ?", "قدّاش من عرض موجود ينصح الدرس نقارنو في المقارنة المرجعية؟"],
        o: [["Zero", "Zéro", "صفر"], ["3 to 5 existing offers or practices", "3 à 5 offres ou pratiques actuelles", "من 3 لـ 5 عروض ولا ممارسات حالية"], ["Exactly 100", "Exactement 100", "100 بالضبط"]], a: 1,
        w: [["Never claim zero competitors.", "Il existe toujours des alternatives.", "ديما فمّا بدائل موجودة."], OK, ["Too many for a focused comparison table.", "Trop nombreux pour une matrice lisible.", "عدد كبير برشا لجدول واضح."]],
        e: ["Etape_2_Definition_Classroom Slide 3: compare 3 to 5 offers.", "Étape 2 Slide 3 : comparer 3 à 5 offres actuelles.", "السلايد 3: قارن 3 لـ 5 عروض."] },
      { q: ["Which positioning quadrant (Slide 18) pairs high price with high quality?", "Quel quadrant de positionnement (Slide 18) associe prix élevé et haute qualité ?", "أما مربّع في السلايد 18 يجمع سوم عالي وجودة عالية؟"],
        o: [["Premium", "Premium", "الممتاز " + Bd("Premium")], ["Economy", "Economy", "الاقتصادي " + Bd("Economy")], ["Penetration", "Penetration", "الاختراق " + Bd("Penetration")]], a: 0,
        w: [OK, ["Economy is low price, basic quality.", "Economy = prix bas, qualité basique.", "الاقتصادي سوم رخيص وجودة أساسية."], ["Penetration uses low price to win share quickly.", "Penetration = prix bas pour conquérir vite.", "الاختراق سوم رخيص باش تربح السوق بسرعة."]],
        e: ["Slide 18: Premium = high value/quality + high price.", "Slide 18 : Premium = haute valeur et prix élevé.", "السلايد 18: " + Bd("Premium") + " جودة عالية وسوم عالي."] },
      { q: ["What does HMW stand for?", "Que signifie le sigle HMW ?", "شنوّة معنى اختصار " + Bd("HMW") + "؟"],
        o: [["How Much Weight", "How Much Weight", "قدّاش الوزن"], ["How Might We", "How Might We (Comment pourrions-nous ?)", "كيفاش ننجّمو " + Bd("How Might We")], ["High Market Worth", "High Market Worth", "قيمة سوق عالية"]], a: 1,
        w: [["Incorrect.", "Incorrect.", "غلط."], OK, ["Incorrect.", "Incorrect.", "غلط."]],
        e: ["DT Slide 17: HMW = How Might We? (Comment pourrions-nous ?).", "Slide 17 : Comment pourrions-nous ?", "السلايد 17: كيفاش ننجّمو؟"] },
      { tf: true, q: ["A good HMW question is derived directly from the POV and leaves room for several possible solutions.", "Une bonne question HMW découle du POV et laisse plusieurs solutions possibles.", "سؤال " + Bd("HMW") + " الباهي يخرج من الـ " + Bd("POV") + " ويخلّي الباب مفتوح لبرشا حلول."],
        e: ["True: Stage 2 Slide 7 explicitly defines this rule.", "Vrai : règle exacte de l'Étape 2 Slide 7.", "صحيح: قاعدة السلايد 7 من المرحلة الثانية."] },
      { q: ["In Exam 2026 Section 2, which 5 rows make up the Benchmark table?", "Dans l'examen 2026 Section 2, quels 5 critères composent le tableau de Benchmark ?", "في امتحان 2026 القسم 2، شنوّة المعايير الخمسة في جدول المقارنة؟"],
        o: [["Identification, Targeting, Offer, Business Model, Key Feature #1", "Identification, Ciblage, Offre, Business Model, Fonctionnalité clé #1", "التعريف، الاستهداف، العرض، نموذج العمل، الميزة الرئيسية الأولى"], ["Name, Age, City, Email, Phone", "Nom, Âge, Ville, Email, Téléphone", "الاسم والعمر والمدينة والإيميل"], ["CO2, Weight, Voltage, Current, Power", "CO2, Poids, Tension, Courant, Puissance", "الوزن والتوتّر والتيار"]], a: 0,
        w: [OK, ["Personal contact fields, not a benchmark.", "Coordonnées personnelles, pas un benchmark.", "معطيات اتصال شخصية."], ["Hardware/LCA metrics only.", "Métriques matérielles uniquement.", "مقاييس تقنية برك."]],
        e: ["Exact 5 rows of Exam 2026 Section 2 (6 points).", "Les 5 lignes exactes de la Section 2 de 2026.", "نفس الصفوف الخمسة في امتحان 2026."] },
      { q: ["For an environmentally friendly product, what is the MOST important factor in the USP Matrix?", "Pour un produit à fort impact environnemental, quel facteur est le PLUS important dans l'USP ?", "لمنتوج عندو أثر بيئي كبير، شنوّة أهمّ عامل في " + Bd("USP") + "؟"],
        o: [["Clearly showing how it solves a social/environmental problem uniquely vs existing solutions", "Démontrer clairement comment il résout un problème social ou environnemental de façon unique", "توضيح كيفاش يحلّ مشكل اجتماعي ولا بيئي بطريقة فريدة مقارنة بالموجود"], ["Focusing only on the lowest purchase cost", "Se concentrer uniquement sur le coût le plus bas", "التركيز كان على أرخص سوم"], ["Ignoring competitors completely", "Ignorer complètement les concurrents", "تجاهل المنافسين"]], a: 0,
        w: [OK, ["Cost alone misses differentiation and impact.", "Le coût seul ne suffit pas.", "السوم وحدو ما يكفيش."], ["USP is defined relative to competitors.", "L'USP se définit par rapport aux concurrents.", "الـ " + Bd("USP") + " يتقاس مقارنة بالمنافسين."]],
        e: ["Exam 2025 Q14 exact answer.", "Réponse exacte de l'Examen 2025 Q14.", "نفس جواب السؤال 14 في امتحان 2025."] },
      { q: ["Which of the 5 rows in the course USP Matrix (Slide 21) is NOT listed?", "Parmi les lignes de la matrice USP du cours (Slide 21), laquelle n'en fait PAS partie ?", "شنوّة اللي موش موجود في صفوف مصفوفة " + Bd("USP") + " في السلايد 21؟"],
        o: [["Products / Services", "Products / Services", "المنتوجات والخدمات"], ["Value Proposition", "Value Proposition", "مقترح القيمة"], ["Server IP Address", "Adresse IP du serveur", "عنوان " + Bd("IP") + " متاع الخادم"]], a: 2,
        w: [["Row 1 of Slide 21.", "Ligne 1 de la slide 21.", "الصف 1 في السلايد 21."], ["Row 3 of Slide 21.", "Ligne 3 de la slide 21.", "الصف 3 في السلايد 21."], OK],
        e: ["Slide 21 rows: Products/Services, Customer Segments, Value Proposition, Marketing, Organizational Strengths.", "Slide 21 : Produits, Segments, Proposition de valeur, Marketing, Forces organisationnelles.", "السلايد 21 فيها المنتوجات، الفئات، مقترح القيمة، التسويق، ونقاط القوّة."] },
      { tf: false, q: ["If your startup introduces a totally new technology, you do not need to do a Competitive Benchmark.", "Si votre start-up introduit une nouvelle technologie, le benchmark concurrentiel est inutile.", "كان الستارتاب متاعك تجيب تكنولوجيا جديدة، ما تستحقّش مقارنة مرجعية."],
        e: ["False: users always have existing alternatives or workarounds to solve the need today.", "Faux : les utilisateurs ont toujours des alternatives ou pratiques existantes.", "غلط: المستعملين ديما عندهم بديل ولا طريقة حالية."] },
      { q: ["In the Pitch Slide 7 one-sentence offer formula, what comes after 'unlike [competitor]'?", "Dans la phrase d'offre (Pitch Slide 7), que vient-on préciser après « contrairement à [concurrent] » ?", "في جملة العرض في السلايد 7، شنوّة نزيدو بعد بعكس المنافس؟"],
        o: [["The 1 differentiating element (USP)", "L'élément différenciant (USP)", "العنصر المميّز الفريد " + Bd("USP")], ["The team's university grades", "Les notes universitaires de l'équipe", "أعداد الفريق في الجامعة"], ["The office address", "L'adresse du bureau", "عنوان المكتب"]], a: 0,
        w: [OK, ["Not part of the value proposition.", "Hors sujet pour la proposition de valeur.", "خارج الموضوع."], ["Not a differentiator.", "Pas un facteur différenciant.", "موش ميزة تنافسية."]],
        e: ["Pitch Slide 7: 'Pour... qui..., notre solution... contrairement à...' + 3 benefits + 1 USP.", "Pitch Slide 7 : formule en une phrase + 1 USP.", "سلايد العرض 7: جملة وحدة تبرز الـ " + Bd("USP") + "."] }
    ], true),
      {
 "t": "h2",
 "text": {
  "en": "Flashcards",
  "fr": "Cartes de révision",
  "aeb": "بطاقات المراجعة"
 }
},
      {
 "t": "flash",
 "cards": [
  {
   "id": "entrepreneuriat-m2-f01",
   "q": {
    "en": "What are the three ingredients of a POV?",
    "fr": "Quels sont les trois ingrédients d'un POV ?"
   },
   "a": {
    "en": "User, need, insight.",
    "fr": "Utilisateur, besoin, insight."
   }
  },
  {
   "id": "entrepreneuriat-m2-f02",
   "q": {
    "en": "Give the sentence model of the POV.",
    "fr": "Donnez le modèle de phrase du POV."
   },
   "a": {
    "en": "[Persona] needs [result] because [field insight].",
    "fr": "[Persona] a besoin de [résultat] parce que [insight terrain]."
   }
  },
  {
   "id": "entrepreneuriat-m2-f03",
   "q": {
    "en": "What is the aim of a POV (Q11 of 2025)?",
    "fr": "Quel est l'objectif d'un POV (Q11 de 2025) ?"
   },
   "a": {
    "en": "To define a specific problem that the design team will try to solve.",
    "fr": "Définir une problématique spécifique que l'équipe de conception cherchera à résoudre."
   }
  },
  {
   "id": "entrepreneuriat-m2-f04",
   "q": {
    "en": "What makes a good HMW question?",
    "fr": "Qu'est-ce qu'une bonne question HMW ?"
   },
   "a": {
    "en": "It is centred on the user, open enough for several solutions, and precise enough to keep the real constraint.",
    "fr": "Elle est centrée sur l'utilisateur, assez ouverte pour plusieurs solutions, et assez précise pour garder la contrainte réelle."
   }
  },
  {
   "id": "entrepreneuriat-m2-f05",
   "q": {
    "en": "\"How might we make everyone eat healthily?\" What is wrong?",
    "fr": "« Comment faire en sorte que tout le monde mange sain ? » Quel est le défaut ?"
   },
   "a": {
    "en": "Too broad: no precise user and no constraint.",
    "fr": "Trop large : ni utilisateur précis, ni contrainte."
   }
  },
  {
   "id": "entrepreneuriat-m2-f06",
   "q": {
    "en": "On what criteria do you compare offers in a benchmark?",
    "fr": "Sur quels critères compare-t-on les offres dans un benchmark ?"
   },
   "a": {
    "en": "On criteria that come from the persona: cost, accessibility, reliability, ease of use, environmental impact.",
    "fr": "Sur des critères issus du persona : coût, accessibilité, fiabilité, facilité d'usage, impact environnemental."
   }
  },
  {
   "id": "entrepreneuriat-m2-f07",
   "q": {
    "en": "Which rows did the benchmark table of the 2026 exam have?",
    "fr": "Quelles lignes avait le tableau de benchmark de l'examen 2026 ?"
   },
   "a": {
    "en": "Identification, targeting, offer, business model, key feature #1.",
    "fr": "Identification, ciblage, offre, business model, fonctionnalité clé #1."
   }
  },
  {
   "id": "entrepreneuriat-m2-f08",
   "q": {
    "en": "What is the winning zone of the USP diagram?",
    "fr": "Quelle est la zone gagnante du diagramme USP ?"
   },
   "a": {
    "en": "What the user wants, that you do well and that competitors do not do well.",
    "fr": "Ce que veut l'utilisateur, que vous faites bien et que les concurrents ne font pas bien."
   }
  },
  {
   "id": "entrepreneuriat-m2-f09",
   "q": {
    "en": "What is the \"Who cares?\" zone?",
    "fr": "Qu'est-ce que la zone « Who cares ? »"
   },
   "a": {
    "en": "Features that nobody needs, even if you do them well.",
    "fr": "Des fonctions dont personne n'a besoin, même si vous les faites bien."
   }
  },
  {
   "id": "entrepreneuriat-m2-f10",
   "q": {
    "en": "Exam trap: can the USP of an SDG project be only \"the lowest price\"?",
    "fr": "Piège d'examen : l'USP d'un projet ODD peut-elle être seulement « le prix le plus bas » ?"
   },
   "a": {
    "en": "No. It must show how the product solves a social or environmental problem and why it is unique.",
    "fr": "Non. Elle doit montrer comment le produit résout un problème social ou environnemental et pourquoi il est unique."
   }
  }
 ]
}
  ]);

  /* ---------- p06 exam 2025 part 3 ---------- */
  pg("p06", ["Past exam QCM (2025) — POV, HMW, Benchmark and USP", "Examen QCM 2025 — POV, HMW, Benchmark et USP", "امتحان 2025 — POV، HMW، المقارنة المرجعية و USP"], [
    {
 "t": "callout",
 "kind": "warning",
 "title": {
  "en": "No official correction",
  "fr": "Pas de correction officielle",
  "aeb": "ما فمّاش تصحيح رسمي"
 },
 "text": {
  "en": "The 2025 paper (version V1, 35 questions) was found without an official correction. The yellow marks on the scan were added by an unknown person: they are <b>not</b> a correction. Our answers are justified one by one; they agree with these marks. The marking scale (points per question, negative marks) is not printed on the pages we have.",
  "fr": "L'épreuve 2025 (version V1, 35 questions) a été trouvée sans correction officielle. Les marques jaunes sur le scan ont été ajoutées par une personne inconnue : ce n'est <b>pas</b> une correction. Nos réponses sont justifiées une par une ; elles concordent avec ces marques. Le barème (points par question, points négatifs) n'est pas imprimé sur les pages que nous avons.",
  "aeb": "امتحان 2025 (35 سؤال) لقيناه من غير تصحيح رسمي. العلامات الصفراء في السكان زادها شخص ما نعرفوهش: <b>موش</b> تصحيح. أجوبتنا مفسّرة سؤال بسؤال وتتماشى مع العلامات. توزيع النقاط موش مكتوب في الصفحات إلّي عندنا."
 }
},
      EXR({
      title: ["Exam 2025, Part 3: Questions 2, 7, 11, 14, 15, 20, 27", "Examen 2025, Partie 3 : Questions 2, 7, 11, 14, 15, 20, 27", "امتحان 2025، الجزء 3: الأسئلة 2، 7، 11، 14، 15، 20، 27"],
      source: "Examen Création d'Entreprise 2025 (INSAT) · QCM Q2, Q7, Q11, Q14, Q15, Q20, Q27",
      points: "7 / 35 questions",
      scan: "assets/img/exams/entrepreneuriat/ent2025_p3.webp",
      scanCaption: ["Original scan of Exam 2025 (page 3, showing Q13 to Q23 including Q14, Q15 and Q20).", "Scan original de l'examen 2025 (page 3, Q13 à Q23 dont Q14, Q15 et Q20).", "نسخة من امتحان 2025 (الصفحة 3، فيها الأسئلة 14 و 15 و 20)."],
      statement: {
 "en": "<b>Q2.</b> What is the role of the USP Matrix in the product development strategy of a project centred on the SDGs?<br>a) Identify the possible technical innovations.<br>b) Assess the relevance and uniqueness of the product's value proposition in a competitive market, focusing on social and environmental impact.<br>c) Calculate the profit margins on each product.<br>d) Distinguish the different consumer segments.<br><br><b>Q7.</b> In which case is benchmarking particularly useful when building a business model within the SDGs?<br>a) When looking for a product with technical characteristics similar to those of an existing product.<br>b) When comparing your company's performance with that of the market leaders in terms of sustainability and social impact.<br>c) When looking for funding for a project without taking the competition into account.<br>d) When evaluating the user experience of a product only.<br><br><b>Q11.</b> The objective of a POV is to:<br>a) Summarise the key insights of the market.<br>b) Define a specific problem that the design team will try to solve.<br>c) Determine the costs associated with the solution.<br>d) Analyse the market opportunities.<br><br><b>Q14.</b> For the launch of an innovative product for the SDGs, you must determine the unique selling proposition (USP) of your product compared with the competition. Using the USP Matrix, which factor is the most important when you offer a product with a strong environmental impact?<br>a) The USP should focus only on the lowest purchase costs.<br>b) The USP should clearly show how the product solves a social or environmental problem while being unique compared with existing solutions.<br>c) The USP must focus only on the technical performance of the product.<br>d) The USP must take into account only short-term profitability.<br><br><b>Q15.</b> While creating an application to help the inhabitants of deprived neighbourhoods improve their diet, you formulated the problem: \"How can we help families get healthy food despite their low budget?\" What is the best \"How Might We\" question to stimulate innovation in this context?<br>a) \"How might we design an application that recommends low-cost recipes?\"<br>b) \"How might we make organic food products cheaper?\"<br>c) \"How might we make sure that all users adopt a healthy diet?\"<br>d) \"How might we help families better understand the nutrition labels of food products?\"<br><br><b>Q20.</b> You are developing an organic, environmentally friendly food product. Before launching it, you carry out a benchmarking to analyse the competition. Among the following, what would be the main objective of this benchmarking in a project focused on the SDGs?<br>a) Compare the price of your product with those of the market leaders without taking their environmental impact into account.<br>b) Study the competitors' practices in sustainable production, carbon footprint and social commitment, in order to improve your own product.<br>c) Analyse consumer preferences to determine popular tastes.<br>d) Measure the profit margins of the competing companies.<br><br><b>Q27.</b> In the development of an application to improve waste management in a large city, which Point of View could be formulated?<br>a) \"City dwellers want a quick way to get rid of their waste.\"<br>b) \"City dwellers want an effective and accessible way to recycle their waste, while being aware of the environmental impact.\"<br>c) \"City dwellers need a faster and cheaper waste collection system.\"<br>d) \"City dwellers simply want to reduce the amount of waste they produce.\"",
 "fr": "<b>Q2.</b> Quel est le rôle de l'USP Matrix dans la stratégie de développement produit pour un projet centré sur les ODD ?<br>a) Identifier les innovations techniques possibles.<br>b) Évaluer la pertinence et la singularité de la proposition de valeur du produit sur un marché concurrentiel, en se concentrant sur l'impact social et environnemental.<br>c) Calculer les marges bénéficiaires sur chaque produit.<br>d) Distinguer les différents segments de consommateurs.<br><br><b>Q7.</b> Dans quel cas un benchmarking est particulièrement utile lors de l'élaboration d'un modèle d'affaires dans le cadre des ODD ?<br>a) Lors de la recherche d'un produit ayant des caractéristiques techniques semblables à celles d'un produit déjà existant.<br>b) Lors de la comparaison de la performance de votre entreprise avec celle des leaders du marché en termes de durabilité et d'impact social.<br>c) Lors de la recherche de financements pour un projet sans tenir compte de la concurrence.<br>d) Lors de l'évaluation de l'expérience utilisateur d'un produit uniquement.<br><br><b>Q11.</b> L'objectif d'un POV est de :<br>a) Résumer les insights clés du marché.<br>b) Définir une problématique spécifique que l'équipe de conception cherchera à résoudre.<br>c) Déterminer les coûts associés à la solution.<br>d) Analyser les opportunités de marché.<br><br><b>Q14.</b> Dans le cadre du lancement d'un produit innovant pour les ODD, vous devez déterminer la proposition de valeur unique (USP) de votre produit par rapport à la concurrence. En utilisant l'USP Matrix, quel facteur est le plus important lorsque vous proposez un produit ayant un fort impact environnemental ?<br>a) L'USP devrait se concentrer uniquement sur les coûts d'achat les plus bas.<br>b) L'USP devrait démontrer clairement comment le produit résout un problème social ou environnemental tout en étant unique par rapport aux solutions existantes.<br>c) L'USP doit être uniquement axée sur les performances techniques du produit.<br>d) L'USP ne doit prendre en compte que la rentabilité à court terme.<br><br><b>Q15.</b> Dans le cadre de la création d'une application pour aider les habitants de quartiers défavorisés à améliorer leur alimentation, vous avez formulé la problématique : \"Comment aider les familles à accéder à une alimentation saine malgré leur faible budget ?\" Quelle est la meilleure question \"How Might We\" pour stimuler l'innovation dans ce contexte ?<br>a) \"Comment concevoir une application qui recommande des recettes à moindre coût ?\"<br>b) \"Comment rendre les produits alimentaires bio moins chers ?\"<br>c) \"Comment faire en sorte que l'ensemble des utilisateurs adoptent une alimentation saine ?\"<br>d) \"Comment aider les familles à mieux comprendre les étiquettes nutritionnelles des produits alimentaires ?\"<br><br><b>Q20.</b> Vous êtes en train de développer un produit alimentaire respectueux de l'environnement et bio. Avant de lancer votre produit, vous réalisez un benchmarking pour analyser la concurrence. Parmi les éléments suivants, quel serait l'objectif principal de ce benchmarking dans un projet axé sur les ODD ?<br>a) Comparer le prix de votre produit à ceux des leaders du marché sans prendre en compte leur impact environnemental.<br>b) Étudier les pratiques des concurrents en matière de production durable, d'empreinte carbone et d'engagement social, afin d'améliorer votre propre produit.<br>c) Analyser les préférences des consommateurs pour déterminer les goûts populaires.<br>d) Mesurer les marges bénéficiaires des entreprises concurrentes.<br><br><b>Q27.</b> Dans le développement d'une application visant à améliorer la gestion des déchets dans une grande ville, quel Point de Vue pourrait être formulé ?<br>a) \"Les citadins veulent une manière rapide de se débarrasser de leurs déchets.\"<br>b) \"Les citadins veulent un moyen efficace et accessible pour recycler leurs déchets, tout en étant conscients de l'impact environnemental.\"<br>c) \"Les citadins ont besoin d'un système de collecte des déchets plus rapide et moins cher.\"<br>d) \"Les citadins souhaitent simplement réduire la quantité de déchets qu'ils produisent.\""
},
      hint: ["For Q2/Q14 (USP) and Q7/Q20 (Benchmark), pick the option linking competitive comparison with sustainability/social impact. For Q11/Q27 (POV), look for specific user + need + insight.", "Pour Q2/Q14 (USP) et Q7/Q20 (Benchmark), reliez concurrence et impact durable. Pour Q11/Q27 (POV), cherchez utilisateur + besoin + insight.", "في أسئلة " + Bd("USP") + " والمقارنة اربط المنافسة بالأثر المستدام، وفي " + Bd("POV") + " ثبّت في المستعمل والحاجة والفهم."],
      official: false,
      sol: [
 {
  "t": "table",
  "head": [
   {
    "en": "Question",
    "fr": "Question"
   },
   {
    "en": "Answer",
    "fr": "Réponse"
   },
   {
    "en": "Why",
    "fr": "Justification"
   },
   {
    "en": "Source",
    "fr": "Source"
   }
  ],
  "rows": [
   [
    {
     "en": "Q2",
     "fr": "Q2"
    },
    {
     "en": "b",
     "fr": "b"
    },
    {
     "en": "The matrix compares what the consumer wants, what you do well and what the competitor does well, to find a distinctive value.",
     "fr": "La matrice croise ce que veut le consommateur, ce que vous faites bien et ce que fait bien le concurrent, pour trouver une valeur distinctive."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 20, 21</i>; <i>Etape_2_Definition_Classroom, slide 5</i>.",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 20, 21</i> ; <i>Etape_2_Definition_Classroom, slide 5</i>."
    }
   ],
   [
    {
     "en": "Q7",
     "fr": "Q7"
    },
    {
     "en": "b",
     "fr": "b"
    },
    {
     "en": "Benchmarking compares real offers on chosen criteria; for the SDGs these criteria include sustainability.",
     "fr": "Le benchmarking compare des offres réelles selon des critères choisis ; pour les ODD, la durabilité en fait partie."
    },
    {
     "en": "<i>Etape_2_Definition_Classroom, slide 3</i> (criteria: cost, accessibility, reliability, ease of use, environmental impact).",
     "fr": "<i>Etape_2_Definition_Classroom, slide 3</i> (critères : coût, accessibilité, fiabilité, facilité d'usage, impact environnemental)."
    }
   ],
   [
    {
     "en": "Q11",
     "fr": "Q11"
    },
    {
     "en": "b",
     "fr": "b"
    },
    {
     "en": "The POV states the problem from the user's point of view: user, need, insight.",
     "fr": "Le POV formule le problème du point de vue de l'utilisateur : utilisateur, besoin, insight."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 16</i>; <i>Etape_2_Definition_Classroom, slide 6</i>.",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 16</i> ; <i>Etape_2_Definition_Classroom, slide 6</i>."
    }
   ],
   [
    {
     "en": "Q14",
     "fr": "Q14"
    },
    {
     "en": "b",
     "fr": "b"
    },
    {
     "en": "A USP is a clear point of difference that meets a need.",
     "fr": "Une USP est un point de différence clair qui répond à un besoin."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 20</i> (\"Winning Zone\"); <i>Etape_2_Definition_Classroom, slide 5</i>.",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 20</i> (« Winning Zone ») ; <i>Etape_2_Definition_Classroom, slide 5</i>."
    }
   ],
   [
    {
     "en": "Q15",
     "fr": "Q15"
    },
    {
     "en": "a",
     "fr": "a"
    },
    {
     "en": "It keeps both constraints of the problem, the application and the low budget. b and d change the subject; c forgets the budget.",
     "fr": "Elle garde les deux contraintes du problème, l'application et le faible budget. b et d changent de sujet ; c oublie le budget."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 17</i> (open enough, precise enough to stay linked to the problem); <i>Etape_2_Definition_Classroom, slide 7</i>. Debatable: a already names a solution, so it is less open than the slide advises; it remains the closest to the problem.",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 17</i> (assez ouverte, assez précise pour rester liée au problème) ; <i>Etape_2_Definition_Classroom, slide 7</i>. Discutable : a nomme déjà une solution, elle est donc moins ouverte que ne le conseille la diapositive ; elle reste la plus proche du problème."
    }
   ],
   [
    {
     "en": "Q20",
     "fr": "Q20"
    },
    {
     "en": "b",
     "fr": "b"
    },
    {
     "en": "The aim is to learn from the competitors on the criteria that matter for the SDGs. a excludes them.",
     "fr": "Le but est d'apprendre des concurrents sur les critères qui comptent pour les ODD. a les exclut."
    },
    {
     "en": "<i>Etape_2_Definition_Classroom, slide 3</i>.",
     "fr": "<i>Etape_2_Definition_Classroom, slide 3</i>."
    }
   ],
   [
    {
     "en": "Q27",
     "fr": "Q27"
    },
    {
     "en": "b",
     "fr": "b"
    },
    {
     "en": "It contains the user, the need and an element of insight (awareness of the impact). a, c and d give only a wish or a solution.",
     "fr": "Elle contient l'utilisateur, le besoin et un élément d'insight (conscience de l'impact). a, c et d ne donnent qu'un souhait ou une solution."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 16</i>; <i>Etape_2_Definition_Classroom, slide 6</i>. Note: even b has no explicit \"because\", so it is the best of the four, not a perfect POV.",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 16</i> ; <i>Etape_2_Definition_Classroom, slide 6</i>. Remarque : même b n'a pas de « parce que » explicite ; c'est la meilleure des quatre, pas un POV parfait."
    }
   ]
  ],
  "caption": {
   "en": "Proposed answers. No official correction was found.",
   "fr": "Réponses proposées. Aucune correction officielle n'a été trouvée."
  }
 }
]
    })
  ]);

  /* ---------- p07 exam 2026 section 2 ---------- */
  pg("p07", ["Past exam (Jan 2026) — Section 2: Competitive Benchmark (6 pts)", "Examen janvier 2026 — Section 2 : Benchmark concurrentiel (6 pts)", "امتحان جانفي 2026 — القسم 2: المقارنة المرجعية (6 نقاط)"], [
    {
 "t": "callout",
 "kind": "warning",
 "title": {
  "en": "Before you use this model answer",
  "fr": "Avant d'utiliser cette réponse modèle",
  "aeb": "قبل ما تستعمل هذا الجواب"
 },
 "text": {
  "en": "There is no official correction, only the marking grid of page 1. The answer below uses the Wasla project as an example. In that report the persona is <b>fictional</b> and the performance figures are <b>simulated</b>: say so if you quote them, and answer with your own project.",
  "fr": "Il n'y a pas de correction officielle, seulement la grille de notation de la page 1. La réponse ci-dessous prend le projet Wasla comme exemple. Dans ce rapport, le persona est <b>fictif</b> et les performances sont <b>simulées</b> : dites-le si vous les citez, et répondez avec votre propre projet.",
  "aeb": "ما فمّاش تصحيح رسمي، كان جدول النقاط متاع الصفحة 1. الجواب التالي ياخو مشروع وصلة كمثال. في التقرير هذاكا الشخصية <bdi dir=\"ltr\">(persona)</bdi> <b>خيالية</b> والأرقام <b>محاكاة</b>: قولها كي تستعملهم، وجاوب بمشروعك إنت."
 }
},
      EXR({
      title: ["Exam 2026, Section 2: Benchmark (6 pts)", "Examen 2026, Section 2 : Benchmark (6 pts)", "امتحان 2026، القسم 2: المقارنة المرجعية (6 نقاط)"],
      source: "Examen Création d'Entreprise 07/01/2026 (Dr. Naouel Abdelmoula, INSAT) · Section 2",
      points: "6 pts",
      scan: "assets/img/exams/entrepreneuriat/ent2026_s2.webp",
      scanCaption: ["Original scan of Exam 2026 Section 2 (Q2: 2 real competitors vs Our Project across 5 criteria).", "Scan original de la Section 2 de l'examen 2026 (Q2 : 2 concurrents réels vs Notre Projet).", "نسخة من القسم 2 من امتحان 2026."],
      statement: {
 "en": "<b>Section 2 — Benchmark (6 pts)</b><br><b>Q2.</b> Choose 2 real competing companies (or existing solutions) and fill in the table below:<br>Columns: Criterion | Competitor 1 | Competitor 2 | Our Project<br>Rows: Identification | Targeting | Offer | Business Model | Key feature #1",
 "fr": "<b>Section 2 — Benchmark (6 pts)</b><br><b>Q2.</b> Choisir 2 entreprises concurrentes réelles (ou solutions existantes) et remplir le tableau ci-dessous :<br>Colonnes : Critère | Concurrent 1 | Concurrent 2 | Notre Projet<br>Lignes : Identification | Ciblage | Offre | Business Model | Fonctionnalite cle #1"
},
      hint: ["Notice that Identification alone is worth 2 points! Name real existing companies/solutions (never 'Competitor A') and make sure every row highlights how your project differentiates cleanly.", "Attention : l'Identification vaut 2 points ! Citez de vraies entreprises ou solutions existantes (jamais « Concurrent A ») et montrez clairement votre différenciation.", "ردّ بالك: خانة التعريف عليها وحدها نقطتين! اذكر شركات ولا حلول حقيقية وبيّن التميّز متاع مشروعك."],
      official: false,
      sol: [
        P(["Model 6/6 answer illustrated with the RT5 project <b>Wasla</b> (adapt to your own project on exam day):", "Exemple de réponse 6/6 illustré avec le projet RT5 <b>Wasla</b> (à adapter à votre projet le jour J) :", "جواب نموذجي 6/6 على مثال مشروع " + Bd("Wasla") + ":"]),
        {
 "t": "table",
 "head": [
  {
   "en": "Criterion (points from the grid)",
   "fr": "Critère (points de la grille)"
  },
  {
   "en": "Competitor 1: mobile operator",
   "fr": "Concurrent 1 : opérateur mobile"
  },
  {
   "en": "Competitor 2: satellite messenger",
   "fr": "Concurrent 2 : messager satellite"
  },
  {
   "en": "Our project: Wasla",
   "fr": "Notre projet : Wasla"
  }
 ],
 "rows": [
  [
   {
    "en": "Identification (2)",
    "fr": "Identification (2)"
   },
   {
    "en": "Tunisie Telecom (GSM/4G network)",
    "fr": "Tunisie Telecom (réseau GSM/4G)"
   },
   {
    "en": "Garmin inReach",
    "fr": "Garmin inReach"
   },
   {
    "en": "Wasla, solar LoRa alert network (Kasserine)",
    "fr": "Wasla, réseau d'alerte solaire LoRa (Kasserine)"
   }
  ],
  [
   {
    "en": "Targeting (1)",
    "fr": "Ciblage (1)"
   },
   {
    "en": "General public, in covered areas",
    "fr": "Grand public, en zone couverte"
   },
   {
    "en": "Individuals who go beyond the cellular networks",
    "fr": "Particuliers qui sortent des réseaux cellulaires"
   },
   {
    "en": "Isolated douars (users) and municipalities (payers)",
    "fr": "Douars isolés (usagers) et communes (payeurs)"
   }
  ],
  [
   {
    "en": "Offer (1)",
    "fr": "Offre (1)"
   },
   {
    "en": "Calls, SMS, mobile data",
    "fr": "Appels, SMS, données mobiles"
   },
   {
    "en": "Two-way messaging, SOS and location tracking by satellite",
    "fr": "Messagerie bidirectionnelle, SOS et suivi de position par satellite"
   },
   {
    "en": "SOS terminal with 3 buttons, solar relays, gateway at the school or town hall",
    "fr": "Borne SOS à 3 boutons, relais solaires, passerelle au collège ou à la mairie"
   }
  ],
  [
   {
    "en": "Business Model (1)",
    "fr": "Business Model (1)"
   },
   {
    "en": "Subscription or top-up paid by each user",
    "fr": "Abonnement ou recharge payés par chaque usager"
   },
   {
    "en": "Device bought, then a service plan paid by the user",
    "fr": "Appareil acheté, puis forfait de service payé par l'usager"
   },
   {
    "en": "28 000 DT per sector and 6 000 DT per year, paid by public bodies; free for families",
    "fr": "28 000 DT par secteur et 6 000 DT par an, payés par le public ; gratuit pour les familles"
   }
  ],
  [
   {
    "en": "Key feature #1 (1)",
    "fr": "Fonctionnalité clé #1 (1)"
   },
   {
    "en": "Voice and data, but depends on the antenna and the electricity",
    "fr": "Voix et données, mais dépend de l'antenne et du courant"
   },
   {
    "en": "SOS outside mobile coverage, but too expensive for these households",
    "fr": "SOS hors couverture mobile, mais trop cher pour ces foyers"
   },
   {
    "en": "Confirmation \"REÇU\" in about 5 s without network, electricity or smartphone (simulated)",
    "fr": "Accusé « REÇU » en environ 5 s sans réseau, sans courant et sans smartphone (simulé)"
   }
  ]
 ],
 "caption": {
  "en": "Model answer with one real company per column.",
  "fr": "Réponse modèle avec une entreprise réelle par colonne."
 }
},
      {
 "t": "p",
 "text": {
  "en": "<b>Source:</b> Wasla column and limits of the mobile and satellite solutions: <i>Groupe1_ProjetDT_RT5.pdf, page 6, 8, 9 and 29</i>. Garmin column: <i>Internet source:</i> Garmin, Overview: inReach subscription plans, https://www.garmin.com/en-CA/blog/outdoor/overview-inreach-subscription-plans/. The first column is general knowledge, no document was used. Method: <i>Etape_2_Definition_Classroom, slide 3</i>.",
  "fr": "<b>Source :</b> colonne Wasla et limites du mobile et du satellite : <i>Groupe1_ProjetDT_RT5.pdf, page 6, 8, 9 et 29</i>. Colonne Garmin : <i>Source internet :</i> Garmin, Overview: inReach subscription plans, https://www.garmin.com/en-CA/blog/outdoor/overview-inreach-subscription-plans/. La première colonne relève de la connaissance générale, sans document. Méthode : <i>Etape_2_Definition_Classroom, slide 3</i>."
 }
}
      ]
    })
  ]);
})();
