/* conduite - m2 Résistances au changement et communication */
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
  var vidResist = (function () {
    var K = VK, C = K.C, tx = K.tx, bx = K.bx, pa = K.pa, ar = K.ar, ln = K.ln;
    var W = 170, cx = [106, 302, 498, 694];
    return K.video({ en: "Form or cause: how to read a resistance", fr: "Forme ou cause : comment lire une résistance", aeb: "شكل وإلّا سبب: كيفاش تقرا المقاومة" }, [
      ["On Monday, a new tool arrives in the workshop. On Friday, nobody uses it. Nobody complains either. The manager says: they are lazy. What if he is looking in the wrong place?", "Lundi, un nouvel outil arrive dans l'atelier. Vendredi, personne ne l'utilise. Personne ne proteste non plus. Le chef dit : ils sont paresseux. Et s'il regardait au mauvais endroit ?", "نهار الاثنين، أداة جديدة توصل للورشة. نهار الجمعة، حتّى حد ما يستعملها. وحتّى حد ما يشكي. المسؤول يقول: هاذم فنيانين. وكان جا يغزر في البلاصة الغالطة؟"],
      ["A resistance is like an iceberg. Above the water there is the form: what you see. Under the water there is the cause: what the person thinks, and does not always say.", "Une résistance ressemble à un iceberg. Au-dessus de l'eau, il y a la forme : ce que l'on voit. Sous l'eau, il y a la cause : ce que la personne pense, et ne dit pas toujours.", "المقاومة تشبه لجبل الثلج. فوق الماء فمّا الشكل: إلّي تشوفو. وتحت الماء فمّا السبب: إلّي يخمّم فيه الواحد وما يقولوش ديما."],
      ["The forms go from silence to action. Inertia: nothing moves. Argument: people discuss. Revolt: they refuse openly. Sabotage: they damage the project, often in secret.", "Les formes vont du silence à l'action. L'inertie : rien ne bouge. L'argumentation : on discute. La révolte : on refuse ouvertement. Le sabotage : on abîme le projet, souvent en cachette.", "الأشكال تبدا من السكات وتوصل للفعل. الجمود <bdi dir=\"ltr\">(inertie)</bdi>: شيء ما يتحرّك. النقاش <bdi dir=\"ltr\">(argumentation)</bdi>: الناس تجادل. التمرّد <bdi dir=\"ltr\">(révolte)</bdi>: يرفضوا بالمكشوف. التخريب <bdi dir=\"ltr\">(sabotage)</bdi>: يضرّوا المشروع، وبرشة مرّات بالسرقة."],
      ["Under the water, the course gives four causes. Fear, for example of losing one's job. Loss of control. Lack of meaning. And bad experiences in the past.", "Sous l'eau, le cours donne quatre causes. La peur, par exemple de perdre son poste. La perte de contrôle. Le manque de sens. Et les mauvaises expériences du passé.", "تحت الماء، الدرس يعطي أربعة أسباب. الخوف، مثلا من خسارة الخدمة. فقدان السيطرة. غياب المعنى. والتجارب الخايبة متاع قبل."],
      ["The same form can hide different causes. Two colleagues do not open the tool. The first is afraid of making a mistake. The second does not understand what it is for.", "Une même forme peut cacher des causes différentes. Deux collègues n'ouvrent pas l'outil. Le premier a peur de se tromper. Le second ne comprend pas à quoi il sert.", "نفس الشكل ينجّم يخبّي أسباب مختلفة. زوز زملاء ما يحلّوش الأداة. الأوّل خايف يغلط. والثاني ما فهمش لشنوّة تصلح."],
      ["So the answer aims at the cause. Against fear, train. Against loss of control, let people take part. Against lack of meaning, explain why. Against bad memories, show small wins.", "La réponse vise donc la cause. Contre la peur, on forme. Contre la perte de contrôle, on fait participer. Contre le manque de sens, on explique le pourquoi. Contre les mauvais souvenirs, on montre de petites victoires.", "الجواب إذن يستهدف السبب. ضد الخوف، نكوّنوا. ضد فقدان السيطرة، نشرّكوا الناس. ضد غياب المعنى، نفسّروا علاش. ضد الذكريات الخايبة، نورّيوا نجاحات صغيرة."],
      ["In the workshop, one hour of training solves the first case. The second needs a figure: before, one order in eight was lost. On Monday, both open the tool.", "Dans l'atelier, une heure de formation règle le premier cas. Le second a besoin d'un chiffre : avant, une commande sur huit était perdue. Le lundi, les deux ouvrent l'outil.", "في الورشة، ساعة تكوين تحلّ الحالة الأولى. والثاني يلزمو رقم: قبل، طلبيّة على ثمانية كانت تضيع. نهار الاثنين، الزوز يحلّوا الأداة."],
      ["The exam trap: they ask for the sources of resistance, and the student answers strike, or refusal. Those are forms. The source is fear, control, meaning or past experience.", "Le piège à l'examen : on demande les sources de résistance, et l'étudiant répond grève, ou refus. Ce sont des formes. La source, c'est la peur, le contrôle, le sens ou l'expérience passée.", "الفخ في الامتحان: يسألوك على مصادر المقاومة <bdi dir=\"ltr\">(sources de résistance)</bdi>، والطالب يجاوب إضراب، وإلّا رفض. هاذم أشكال. المصدر هو الخوف، السيطرة، المعنى، وإلّا التجربة متاع قبل."],
      ["See the form, look for the cause, then answer the cause. A resistance that is well read becomes useful information.", "Voir la forme, chercher la cause, puis répondre à la cause. Une résistance bien lue devient une information utile.", "شوف الشكل، لوّج على السبب، ومن بعد جاوب السبب. المقاومة كي تتقرا بالباهي ترجع معلومة تنفع."]
    ], function (i, t, on) {
      var s = "", forms = [t("Inertia", "Inertie", "جمود"), t("Argument", "Argumentation", "نقاش"), t("Revolt", "Révolte", "تمرّد"), t("Sabotage", "Sabotage", "تخريب")];
      var cause = [t("Fear", "Peur", "خوف"), t("Lost control", "Perte de contrôle", "فقدان السيطرة"), t("No meaning", "Manque de sens", "غياب المعنى"), t("Bad past", "Mauvais passé", "تجارب خايبة")];
      var answ = [t("Train", "Former", "تكوين"), t("Involve", "Impliquer", "تشريك"), t("Explain why", "Expliquer", "تفسير"), t("Small wins", "Petites victoires", "نجاحات صغيرة")];
      var cc = [C.r, C.p, C.o, C.n], dimF = i === 5 || i === 6;
      if (i >= 1) s += on(1, pa("M40," + W + " L14,320 L60,424 L740,424 L786,320 L760," + W + " Z", "#DCEBF7", { st: C.s, sw: 2 }));
      s += pa("M40," + W + " L150,78 L250,104 L400,40 L540,96 L640,72 L760," + W + " Z", "#FFFFFF", { st: C.s, sw: 3 });
      s += '<path d="M-60,' + W + ' q20,-9 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" fill="none" stroke="' + C.b + '" stroke-width="5"><animateTransform attributeName="transform" type="translate" values="0 0;-40 0;0 0" dur="5s" repeatCount="indefinite"/></path>';
      if (i === 0) s += K.rc(355, 86, 90, 60, "#1B2430", { rx: 6 }) + K.rc(363, 94, 74, 44, C.l, { rx: 3 }) + tx(400, 126, "0", { fs: 30, b: 1 }) + tx(400, 300, "?", { fs: 110, b: 1, f: C.l });
      if (i >= 1) s += on(1, tx(400, 28, t("FORM: what you see", "FORME : ce que l'on voit", "الشكل: إلّي يتشاف"), { b: 1, f: C.b, fs: 20 })) + on(1, tx(400, 444, t("CAUSE: what is not said", "CAUSE : ce qui n'est pas dit", "السبب: إلّي ما يتقالش"), { b: 1, f: C.r, fs: 20 }), 1.2);
      if (i === 1) s += K.pu(tx(400, 320, "?", { fs: 110, b: 1, f: C.r }));
      forms.forEach(function (f, k) { var hot = i < 4 || k === 0 && i < 7 || i === 8; s += on(2, bx(cx[k] - 84, 118, 168, 40, hot ? C.b : "#C9D1DC", f), k * 0.8); });
      cause.forEach(function (c, k) {
        var hot = i === 3 || i === 5 || i >= 7 || k === 0 || k === 2;
        s += on(3, bx(cx[k] - 90, 236, 180, 50, hot ? cc[k] : "#C9D1DC", c, { tc: hot && k !== 0 ? C.k : hot ? "#FFFFFF" : C.n }), k * 0.8);
      });
      if (i === 4 || i === 6) s += ar(cx[0], 160, cx[0], 234, C.k, 4, { cls: "flow" }) + ar(cx[0] + 40, 160, cx[2] - 60, 234, C.k, 4, { cls: "flow" });
      answ.forEach(function (a, k) {
        if (i >= 5) s += on(5, bx(cx[k] - 86, 348, 172, 46, "#FFFFFF", a, { st: C.g, tc: C.k }) + ar(cx[k], 346, cx[k], 290, C.g, 5), k * 0.9);
      });
      if (i === 6) s += K.ap(bx(556, 186, 160, 38, "#FFFFFF", t("1 in 8 lost", "1 sur 8 perdue", "1 على 8 تضيع"), { st: C.o, fs: 18 }), 1.5) + K.mv(K.ci(cx[0], 340, 8, C.g), "M0,0 L0,-46", 1.4) + K.mv(K.ci(cx[2], 340, 8, C.g), "M0,0 L0,-46", 1.4);
      if (i === 7) s += K.rc(10, 110, 780, 56, "none", { st: C.r, sw: 4, d: "10 7" }) + tx(400, 200, t("not a source", "pas une source", "موش مصدر"), { b: 1, f: C.r, fs: 20 }) + K.pu(K.rc(10, 226, 780, 70, "none", { st: C.g, sw: 5 }));
      if (i === 8) s += K.mv(K.ci(400, 170, 10, C.k), "M0,0 L0,150", 2.4);
      return s;
    });
  })();
  var L = function (en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; };
  var B = function (s) { return '<bdi dir="ltr">(' + s + ')</bdi>'; };
  var S = "assets/img/exams/conduite/", G = "assets/img/gen/conduite/";
  var SL = function (file, n, cap) { return { t: "slide", src: S + file, ref: "Conduite · Résistances et communication · Slide " + n, caption: cap }; };
  var CHK = L("Check yourself", "Vérifiez-vous", "ثبّت روحك");
  var INTU = L("Intuition", "Intuition", "باش تفهم");
  function q(qq, opts, a, why, ex) { return { q: qq, options: opts, answer: a, why: why, explain: ex }; }
  function F(s) { return L(s, s, s); } /* exam text kept verbatim in French in every language */

  /* ---------------- p01 story ---------------- */
  SHContent.page("conduite.m2.p01", {
    subtitle: L("Resistance is information, not an enemy", "La résistance est une information, pas un ennemi", "المقاومة <bdi dir=\"ltr\">(résistance)</bdi> معلومة موش عدوّ"),
    blocks: [
      { t: "hero", src: "assets/img/schem/conduite/m2_hero.svg", title: L("Night shift, a cable plant near Bizerte", "Équipe de nuit, une usine de câbles près de Bizerte", "فريق الليل، معمل كوابل قريب من بنزرت"), text: L(" The new rotation schedule was posted on the notice board at 22:00. Nobody had been asked.", " Le nouveau planning de rotation a été affiché à 22 h. Personne n'avait été consulté.", " الجدول الجديد <bdi dir=\"ltr\">(planning de rotation)</bdi> تعلّق في اللوحة مع 10 متاع الليل. حتّى حدّ ما تسأل.") },
      { t: "comic", panels: [
        { who: "youssef", say: L("During my internship the night team refused the new schedule. The plant manager called them 'resistant to change', like it was a disease.", "Pendant mon stage, l'équipe de nuit a refusé le nouveau planning. Le directeur d'usine les a traités de « résistants au changement », comme si c'était une maladie.", "في الستاج، فريق الليل رفض الجدول الجديد. مدير المعمل سمّاهم 'مقاومين للتغيير <bdi dir=\"ltr\">(résistants au changement)</bdi>' كأنّها مرض.") },
        { who: "karim", say: L("The course says the exact opposite: resistance is normal, predictable and useful. Normal because it is human. Predictable because you can anticipate it. Useful because it tells you what you forgot.", "Le cours dit exactement l'inverse : la résistance est normale, prévisible et utile. Normale parce qu'elle est humaine. Prévisible parce qu'on peut l'anticiper. Utile parce qu'elle vous dit ce que vous avez oublié.", "الكورس يقول العكس بالضبط: المقاومة <bdi dir=\"ltr\">(résistance)</bdi> طبيعية، متوقّعة ومفيدة. طبيعية خاطر إنسانية. متوقّعة خاطر تنجم تستبقها. مفيدة خاطر تقلّك شنوّة نسيت.") },
        { who: "youssef", say: L("What did they forget? The new schedule was fair on paper.", "Qu'est-ce qu'ils avaient oublié ? Le planning était équitable sur le papier.", "شنوّة نساو؟ الجدول كان عادل على الورق.") },
        { who: "karim", say: L("The school bus. Half the night team are parents. The new rotation made them finish at 7:30, when their children leave at 7:00. One listening circle would have revealed it in ten minutes.", "Le bus scolaire. La moitié de l'équipe de nuit sont des parents. La nouvelle rotation les faisait finir à 7 h 30, alors que leurs enfants partent à 7 h. Un seul cercle d'écoute l'aurait révélé en dix minutes.", "كار القراية. نصّ فريق الليل عندهم صغار. الجدول الجديد يخلّيهم يكمّلو مع 7 ونصف، والصغار يخرجو مع 7. حلقة استماع <bdi dir=\"ltr\">(cercle d'écoute)</bdi> وحدة كانت تكشفها في عشرة دقايق.") },
        { who: "youssef", say: L("So the resistance was a signal.", "Donc la résistance était un signal.", "يعني المقاومة كانت إشارة.") },
        { who: "karim", say: L("Exactly. In this module: why people resist, what it looks like, the emotional curve they go through, and the tools to answer: communication, participation, QQOQCP, the stakeholder map, listening circles and quick wins.", "Exactement. Dans ce module : pourquoi les gens résistent, à quoi cela ressemble, la courbe émotionnelle qu'ils traversent, et les outils pour y répondre : communication, participation, QQOQCP, carte des acteurs, cercles d'écoute et quick wins.", "بالضبط. في الموديل هذا: علاش الناس تقاوم، كيفاش تبان المقاومة، المنحنى العاطفي اللي يتعدّاو بيه، والأدوات باش نجاوبو: التواصل، المشاركة، " + B("QQOQCP") + " خريطة الفاعلين، حلقات الاستماع والانتصارات السريعة.") }
      ] },
      SL("cours_resist_p02.webp", 2, L("Success depends on the human factor: 70 percent of projects fail for lack of accompaniment.", "La réussite dépend du facteur humain : 70 % des projets échouent faute d'accompagnement.", "النجاح يتبع العامل البشري: 70 بالمية من المشاريع تفشل بسبب نقص المرافقة <bdi dir=\"ltr\">(accompagnement)</bdi>.")),
      {
 "t": "svg",
 "svg": {
  "en": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"Silence or listening\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><rect x=\"24\" y=\"125\" width=\"170\" height=\"80\" rx=\"10\" fill=\"#1B2430\"/><text x=\"109\" y=\"160.1\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">change</text><text x=\"109\" y=\"182.6\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\">announced</text><line x1=\"198\" y1=\"150\" x2=\"247.9\" y2=\"104.8\" stroke=\"#D55E00\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"262,92 255,112.5 240.9,97\" fill=\"#D55E00\"/><line x1=\"198\" y1=\"180\" x2=\"247.9\" y2=\"225.2\" stroke=\"#009E73\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"262,238 240.9,233 255,217.5\" fill=\"#009E73\"/><rect x=\"268\" y=\"56\" width=\"150\" height=\"66\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"343\" y=\"95.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">silence</text><line x1=\"422\" y1=\"89\" x2=\"441.6\" y2=\"89\" stroke=\"#D55E00\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"458,89 441.6,98 441.6,80\" fill=\"#D55E00\"/><rect x=\"464\" y=\"56\" width=\"140\" height=\"66\" rx=\"10\" fill=\"#FBE3D6\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"534\" y=\"95.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">rumours</text><line x1=\"608\" y1=\"89\" x2=\"627.6\" y2=\"89\" stroke=\"#D55E00\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"644,89 627.6,98 627.6,80\" fill=\"#D55E00\"/><rect x=\"650\" y=\"56\" width=\"130\" height=\"66\" rx=\"10\" fill=\"#D55E00\"/><text x=\"715\" y=\"95.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">conflict</text><rect x=\"268\" y=\"208\" width=\"150\" height=\"66\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"343\" y=\"247.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">listening</text><line x1=\"422\" y1=\"241\" x2=\"441.6\" y2=\"241\" stroke=\"#009E73\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"458,241 441.6,250 441.6,232\" fill=\"#009E73\"/><rect x=\"464\" y=\"208\" width=\"140\" height=\"66\" rx=\"10\" fill=\"#E3F4EE\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"534\" y=\"247.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">answers</text><line x1=\"608\" y1=\"241\" x2=\"627.6\" y2=\"241\" stroke=\"#009E73\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"644,241 627.6,250 627.6,232\" fill=\"#009E73\"/><rect x=\"650\" y=\"208\" width=\"130\" height=\"66\" rx=\"10\" fill=\"#009E73\"/><text x=\"715\" y=\"247.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">buy-in</text><text x=\"524\" y=\"32\" font-size=\"18\" text-anchor=\"middle\" fill=\"#A34700\">nobody asks</text><text x=\"524\" y=\"306\" font-size=\"18\" text-anchor=\"middle\" fill=\"#00704F\">fears are said aloud</text></svg>",
  "fr": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"Silence ou écoute\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><rect x=\"24\" y=\"125\" width=\"170\" height=\"80\" rx=\"10\" fill=\"#1B2430\"/><text x=\"109\" y=\"160.1\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">changement</text><text x=\"109\" y=\"182.6\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\">annoncé</text><line x1=\"198\" y1=\"150\" x2=\"247.9\" y2=\"104.8\" stroke=\"#D55E00\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"262,92 255,112.5 240.9,97\" fill=\"#D55E00\"/><line x1=\"198\" y1=\"180\" x2=\"247.9\" y2=\"225.2\" stroke=\"#009E73\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"262,238 240.9,233 255,217.5\" fill=\"#009E73\"/><rect x=\"268\" y=\"56\" width=\"150\" height=\"66\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"343\" y=\"95.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">silence</text><line x1=\"422\" y1=\"89\" x2=\"441.6\" y2=\"89\" stroke=\"#D55E00\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"458,89 441.6,98 441.6,80\" fill=\"#D55E00\"/><rect x=\"464\" y=\"56\" width=\"140\" height=\"66\" rx=\"10\" fill=\"#FBE3D6\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"534\" y=\"95.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">rumeurs</text><line x1=\"608\" y1=\"89\" x2=\"627.6\" y2=\"89\" stroke=\"#D55E00\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"644,89 627.6,98 627.6,80\" fill=\"#D55E00\"/><rect x=\"650\" y=\"56\" width=\"130\" height=\"66\" rx=\"10\" fill=\"#D55E00\"/><text x=\"715\" y=\"95.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">conflit</text><rect x=\"268\" y=\"208\" width=\"150\" height=\"66\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"343\" y=\"247.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">écoute</text><line x1=\"422\" y1=\"241\" x2=\"441.6\" y2=\"241\" stroke=\"#009E73\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"458,241 441.6,250 441.6,232\" fill=\"#009E73\"/><rect x=\"464\" y=\"208\" width=\"140\" height=\"66\" rx=\"10\" fill=\"#E3F4EE\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"534\" y=\"247.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">réponses</text><line x1=\"608\" y1=\"241\" x2=\"627.6\" y2=\"241\" stroke=\"#009E73\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"644,241 627.6,250 627.6,232\" fill=\"#009E73\"/><rect x=\"650\" y=\"208\" width=\"130\" height=\"66\" rx=\"10\" fill=\"#009E73\"/><text x=\"715\" y=\"247.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">adhésion</text><text x=\"524\" y=\"32\" font-size=\"18\" text-anchor=\"middle\" fill=\"#A34700\">personne ne demande</text><text x=\"524\" y=\"306\" font-size=\"18\" text-anchor=\"middle\" fill=\"#00704F\">les craintes sont dites</text></svg>",
  "aeb": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"السكات وإلّا الاستماع\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><rect x=\"24\" y=\"125\" width=\"170\" height=\"80\" rx=\"10\" fill=\"#1B2430\"/><text x=\"109\" y=\"160.1\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">التغيير</text><text x=\"109\" y=\"182.6\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\">تعلن</text><line x1=\"198\" y1=\"150\" x2=\"247.9\" y2=\"104.8\" stroke=\"#D55E00\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"262,92 255,112.5 240.9,97\" fill=\"#D55E00\"/><line x1=\"198\" y1=\"180\" x2=\"247.9\" y2=\"225.2\" stroke=\"#009E73\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"262,238 240.9,233 255,217.5\" fill=\"#009E73\"/><rect x=\"268\" y=\"56\" width=\"150\" height=\"66\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"343\" y=\"95.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">سكات</text><line x1=\"422\" y1=\"89\" x2=\"441.6\" y2=\"89\" stroke=\"#D55E00\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"458,89 441.6,98 441.6,80\" fill=\"#D55E00\"/><rect x=\"464\" y=\"56\" width=\"140\" height=\"66\" rx=\"10\" fill=\"#FBE3D6\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"534\" y=\"95.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">إشاعات</text><line x1=\"608\" y1=\"89\" x2=\"627.6\" y2=\"89\" stroke=\"#D55E00\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"644,89 627.6,98 627.6,80\" fill=\"#D55E00\"/><rect x=\"650\" y=\"56\" width=\"130\" height=\"66\" rx=\"10\" fill=\"#D55E00\"/><text x=\"715\" y=\"95.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">نزاع</text><rect x=\"268\" y=\"208\" width=\"150\" height=\"66\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"343\" y=\"247.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">استماع</text><line x1=\"422\" y1=\"241\" x2=\"441.6\" y2=\"241\" stroke=\"#009E73\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"458,241 441.6,250 441.6,232\" fill=\"#009E73\"/><rect x=\"464\" y=\"208\" width=\"140\" height=\"66\" rx=\"10\" fill=\"#E3F4EE\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"534\" y=\"247.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">أجوبة</text><line x1=\"608\" y1=\"241\" x2=\"627.6\" y2=\"241\" stroke=\"#009E73\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"644,241 627.6,250 627.6,232\" fill=\"#009E73\"/><rect x=\"650\" y=\"208\" width=\"130\" height=\"66\" rx=\"10\" fill=\"#009E73\"/><text x=\"715\" y=\"247.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">انخراط</text><text x=\"524\" y=\"32\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#A34700\">حدّ ما يسأل</text><text x=\"524\" y=\"306\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#00704F\">المخاوف تتقال</text></svg>"
 },
 "caption": {
  "en": "Two paths after the same announcement: let people speak before silence turns into rumours, then conflict.",
  "fr": "Deux chemins après la même annonce : libérer la parole avant que le silence ne devienne rumeur, puis conflit.",
  "aeb": "زوز ثنايا بعد نفس الإعلان: نخلّيو الناس تحكي قبل ما السكات يولّي إشاعات ومن بعد نزاع."
 }
}
    ]
  });

  /* ---------------- p02 lesson: resistance ---------------- */
  var svgForms = '<svg viewBox="0 0 640 170" role="img" aria-label="forms of resistance"><defs><linearGradient id="gr2" x1="0" x2="1"><stop offset="0" stop-color="#F0E442"/><stop offset="1" stop-color="#D55E00"/></linearGradient></defs>' +
    '<rect x="30" y="70" width="580" height="18" rx="9" fill="url(#gr2)"/><g font-size="14" text-anchor="middle" font-weight="700" fill="#333"><text x="90" y="55">inertie</text><text x="250" y="55">argumentation</text><text x="410" y="55">révolte</text><text x="560" y="55">sabotage</text></g>' +
    '<g font-size="12" text-anchor="middle" fill="#555"><text x="90" y="115">passive, silencieuse</text><text x="250" y="115">verbale, ouverte</text><text x="410" y="115">conflit déclaré</text><text x="560" y="115">active, cachée</text><text x="320" y="150">intensité croissante</text></g></svg>';
  SHContent.page("conduite.m2.p02", { video: vidResist,
    subtitle: L("Causes and forms: read resistance before answering it", "Causes et formes : lire la résistance avant d'y répondre", "الأسباب والأشكال: نقراو المقاومة قبل ما نجاوبوها"),
    blocks: [
      { t: "h2", text: L("1. Normal, predictable, useful", "1. Normale, prévisible, utile", "1. طبيعية، متوقّعة، مفيدة") },
      SL("cours_resist_p03.webp", 3, L("Resistance to change: a normal, predictable and useful phenomenon.", "La résistance au changement : phénomène normal, prévisible et utile.", "مقاومة التغيير <bdi dir=\"ltr\">(résistance au changement)</bdi>: ظاهرة طبيعية ومتوقّعة ومفيدة.")),
      { t: "list", items: [
        L("<b>Normal</b>: every human prefers what is known; resisting is not a fault.", "<b>Normale</b> : tout être humain préfère le connu ; résister n'est pas une faute.", "<b>طبيعية</b>: كل إنسان يحبّ اللي يعرفو؛ المقاومة موش غلطة."),
        L("<b>Predictable</b>: you can foresee who will resist and why, so you can prepare.", "<b>Prévisible</b> : on peut prévoir qui résistera et pourquoi, donc se préparer.", "<b>متوقّعة</b>: تنجم تعرف شكون باش يقاوم وعلاش، ياخي تتحضّر."),
        L("<b>Useful</b>: it reveals risks, forgotten constraints and badly explained points.", "<b>Utile</b> : elle révèle des risques, des contraintes oubliées, des points mal expliqués.", "<b>مفيدة</b>: تكشف مخاطر وقيود منسية ونقاط ما تفسّرتش مليح.")
      ] },
      { t: "h2", text: L("2. Four causes", "2. Quatre causes", "2. أربعة أسباب") },
      SL("cours_resist_p04.webp", 4, L("Causes: fear, loss of control, lack of meaning, bad experiences.", "Causes : peur, perte de contrôle, manque de sens, mauvaises expériences.", "الأسباب: خوف، فقدان السيطرة، غياب المعنى، تجارب خايبة.")),
      { t: "table", head: [L("Cause", "Cause", "السبب"), L("What the person thinks", "Ce que pense la personne", "شنوّة يخمّم الشخص"), L("First answer", "Première réponse", "أوّل جواب")], rows: [
        [L("Fear", "Peur", "الخوف"), L("'Will I keep my job? Will I be able to?'", "« Vais-je garder mon poste ? Vais-je y arriver ? »", "'باش نقعد في خدمتي؟ باش نجّم؟'"), L("reassure with facts, train, show the path", "rassurer avec des faits, former, montrer le chemin", "نطمّنو بالحقائق، نكوّنو، نورّيو الثنية")],
        [L("Loss of control", "Perte de contrôle", "فقدان السيطرة"), L("'Decisions are made without me, I lose my autonomy or power'", "« On décide sans moi, je perds mon autonomie ou mon pouvoir »", "'يقرّرو بلايا، نخسر استقلاليتي ولّا سلطتي'"), L("involve, give a role, co-construct", "impliquer, donner un rôle, co-construire", "ندخّلوه، نعطيوه دور، نبنيو مع بعضنا")],
        [L("Lack of meaning", "Manque de sens", "غياب المعنى"), L("'Why? It works fine today'", "« Pourquoi ? Ça marche très bien aujourd'hui »", "'علاش؟ توّا ماشية مليح'"), L("explain the why, the burning platform, the vision", "expliquer le pourquoi, l'urgence, la vision", "نفسّرو العلاش، الاستعجال، الرؤية")],
        [L("Bad past experiences", "Mauvaises expériences", "تجارب خايبة"), L("'Last reform was a disaster, this one will be too'", "« La dernière réforme a été un désastre, celle-ci aussi »", "'الإصلاح اللي فات كان كارثة، وهذا كيفو'"), L("acknowledge the past, prove with quick wins", "reconnaître le passé, prouver par des quick wins", "نعترفو بالماضي، نثبتو بانتصارات سريعة <bdi dir=\"ltr\">(quick wins)</bdi>")]
      ] },
      { t: "callout", kind: "tip", label: INTU, title: L("The new phone", "Le nouveau téléphone", "التليفون الجديد"),
        text: L("Your mother receives a new smartphone. Fear: she might break it or lose her photos. Loss of control: her son set it up without her. Lack of meaning: her old phone 'made calls just fine'. Bad experience: the last update erased her contacts. Four causes, four different answers. Treating them 'one by one' is exactly what slide 12 of the intro asked the manager to do.",
          "Votre mère reçoit un nouveau smartphone. Peur : le casser ou perdre ses photos. Perte de contrôle : son fils l'a configuré sans elle. Manque de sens : l'ancien « appelait très bien ». Mauvaise expérience : la dernière mise à jour a effacé ses contacts. Quatre causes, quatre réponses différentes. Les traiter « une par une », c'est exactement ce que demandait la diapositive 12 de l'introduction.",
          "أمّك جاها سمارتفون جديد. الخوف: تكسّرو ولّا تخسر التصاور. فقدان السيطرة: ولدها ركّبو بلاها. غياب المعنى: القديم 'كان يعيّط مليح'. تجربة خايبة: آخر تحديث مسح الأرقام. أربعة أسباب، أربعة أجوبة مختلفة. نعالجوهم وحدة بوحدة، هذا بالضبط اللي طلبتو السلايد 12 في المقدّمة.") },
      { t: "h2", text: L("3. Four forms, from silent to active", "3. Quatre formes, du silence à l'action", "3. أربعة أشكال، من السكوت للفعل") },
      SL("cours_resist_p06.webp", 6, L("Forms of resistance: indifference or inertia, argumentation, revolt, sabotage.", "Formes de résistance : indifférence ou inertie, argumentation, révolte, sabotage.", "أشكال المقاومة <bdi dir=\"ltr\">(formes de résistance)</bdi>: لامبالاة ولّا جمود <bdi dir=\"ltr\">(inertie)</bdi>، جدال <bdi dir=\"ltr\">(argumentation)</bdi>، تمرّد <bdi dir=\"ltr\">(révolte)</bdi>، تخريب <bdi dir=\"ltr\">(sabotage)</bdi>.")),
      { t: "svg", svg: svgForms, caption: L("The four forms ordered by intensity. Sabotage is the most dangerous because it is often hidden.", "Les quatre formes par intensité. Le sabotage est le plus dangereux car souvent caché.", "الأربعة أشكال حسب القوّة. التخريب أخطر حاجة خاطر عادة مخبّي.") },
      { t: "p", text: L("Going deeper: <b>argumentation</b> is actually good news. People who argue are still engaged and are giving you information. <b>Inertia</b> is harder: nothing is said, nothing changes, and you discover the failure months later (Youssef's cousin and the Excel files). The course draws two conclusions: resistance can have very different causes and modes of expression, and it is strategic to <b>anticipate resistances upstream</b>, along with every possible brake on the project.",
        "Plus loin : l'<b>argumentation</b> est en fait une bonne nouvelle. Ceux qui argumentent sont encore engagés et vous donnent de l'information. L'<b>inertie</b> est plus difficile : rien n'est dit, rien ne change, et on découvre l'échec des mois plus tard (le cousin de Youssef et les fichiers Excel). Le cours en tire deux conclusions : la résistance peut avoir des causes et des modes d'expression très différents, et il est stratégique d'<b>anticiper les résistances en amont</b>, ainsi que tous les freins possibles du projet.",
        "نتعمّقو: <b>الجدال</b> <bdi dir=\"ltr\">(argumentation)</bdi> في الحقيقة خبر باهي. اللي يتجادل مازال مهتمّ ويعطيك معلومة. <b>الجمود</b> <bdi dir=\"ltr\">(inertie)</bdi> أصعب: حتّى كلمة، حتّى تبديل، وتكتشف الفشل بعد شهور (ولد عمّ يوسف وفيشيات الإكسال). الكورس يخرج بزوز نتائج: المقاومة عندها أسباب وأشكال مختلفة برشا، ومن الاستراتيجي <b>نستبقو المقاومة من القبل</b>، مع كل الفرامل الممكنة.") },
      { t: "h2", text: L("4. Anticipate: the brutal announcement", "4. Anticiper : l'annonce brutale", "4. نستبقو: الإعلان المفاجئ") },
      SL("cours_resist_p07.webp", 7, L("Anticipate certain resistances: a brutal announcement triggers contestation.", "Anticiper certaines résistances : une annonce brusque suscite la contestation.", "نستبقو بعض المقاومة: الإعلان المفاجئ يولّد الاحتجاج.")),
      { t: "callout", kind: "tip", title: L("Rule to quote in any case study", "Règle à citer dans toute étude de cas", "قاعدة تذكرها في كل دراسة حالة"),
        text: L("A change announced abruptly, without preparation or possibility to give one's opinion, naturally triggers contestation. Any change approach must be accompanied by a communication that is <b>anticipated, transparent and understandable</b>, explaining the dimensions of the project, its impact on teams and the role expected of each person.",
          "Un changement annoncé de manière brusque, sans préparation ni possibilité de donner son avis, suscite naturellement des réactions de contestation. Toute démarche de conduite du changement doit être accompagnée d'une communication <b>anticipée, transparente et compréhensible</b>, qui explique les dimensions du projet, son impact sur les équipes et le rôle attendu de chacun.",
          "تغيير يتعلن فجأة، بلا تحضير وبلا ما تعطي رأيك، يولّد طبيعي الاحتجاج. كل منهجية تغيير <bdi dir=\"ltr\">(conduite du changement)</bdi> لازم يكون معاها تواصل <b>مسبق، شفّاف ومفهوم</b>، يفسّر أبعاد المشروع، تأثيرو على الفرق والدور المنتظر من كل واحد.") },
      { t: "callout", kind: "example", title: L("Worked case: name the cause and the form", "Cas résolu : nommer la cause et la forme", "حالة محلولة: نسمّيو السبب والشكل"),
        text: L("In a call centre in Tunis, a new quality-monitoring software records every call. (1) Senior agents keep 'forgetting' to log in: <b>inertia</b>, cause = <b>loss of control</b> (feeling watched). (2) The union writes a long letter about privacy: <b>argumentation</b>, cause = <b>fear</b> (sanctions) and <b>lack of meaning</b> (why record everything?). (3) Someone unplugs the recording server twice: <b>sabotage</b>. Answers: explain the purpose and the rules of use (meaning), involve agents in defining indicators (control), guarantee in writing how data is used (fear).",
          "Dans un centre d'appels à Tunis, un logiciel de contrôle qualité enregistre chaque appel. (1) Les agents seniors « oublient » de se connecter : <b>inertie</b>, cause = <b>perte de contrôle</b> (sentiment d'être surveillés). (2) Le syndicat écrit une longue lettre sur la vie privée : <b>argumentation</b>, causes = <b>peur</b> (sanctions) et <b>manque de sens</b> (pourquoi tout enregistrer ?). (3) Quelqu'un débranche deux fois le serveur : <b>sabotage</b>. Réponses : expliquer le but et les règles d'usage (sens), associer les agents à la définition des indicateurs (contrôle), garantir par écrit l'usage des données (peur).",
          "في مركز نداء في تونس، لوجيسيال جودة يسجّل كل مكالمة. (1) الأعوان القدام 'ينساو' يكونيكتيو: <b>جمود</b>، السبب = <b>فقدان السيطرة</b> (يحسّو روحهم مراقبين). (2) النقابة تكتب جواب طويل على الخصوصية: <b>جدال</b>، الأسباب = <b>خوف</b> (عقوبات) و <b>غياب المعنى</b> (علاش نسجّلو كل شي؟). (3) واحد يقلع السرفور مرّتين: <b>تخريب</b>. الأجوبة: نفسّرو الهدف وقواعد الاستعمال، ندخّلو الأعوان في تحديد المؤشّرات <bdi dir=\"ltr\">(indicateurs)</bdi>، نضمنو بالكتابة كيفاش تتستعمل المعطيات.") },
      { t: "quiz", title: CHK, items: [
        q(L("An employee keeps using the old tool without saying anything. Which form of resistance?", "Un salarié continue d'utiliser l'ancien outil sans rien dire. Quelle forme ?", "خدّام يكمّل يستعمل الأداة القديمة بلا ما يقول شي. أنهو شكل؟"), [L("inertia", "inertie", "جمود"), L("argumentation", "argumentation", "جدال"), L("revolt", "révolte", "تمرّد"), L("sabotage", "sabotage", "تخريب")], 0,
          [L("Yes: passive, silent.", "Oui : passive, silencieuse.", "إيه: سلبية وساكتة."), L("Argumentation is verbal.", "L'argumentation est verbale.", "الجدال بالكلام."), L("Revolt is open conflict.", "La révolte est un conflit ouvert.", "التمرّد صراع واضح."), L("Sabotage is active harm.", "Le sabotage nuit activement.", "التخريب ضرر مقصود.")], L("Indifference or inertia.", "Indifférence ou inertie.", "لامبالاة ولّا جمود.")),
        q(L("'It works fine today, why change?' expresses mainly...", "« Ça marche très bien aujourd'hui, pourquoi changer ? » exprime surtout...", "'توّا ماشية مليح، علاش نبدّلو؟' تعبّر خاصّة على..."), [L("a lack of meaning", "un manque de sens", "غياب المعنى"), L("a bad experience", "une mauvaise expérience", "تجربة خايبة"), L("sabotage", "du sabotage", "تخريب")], 0,
          [L("Yes: the why is missing.", "Oui : le pourquoi manque.", "إيه: العلاش ناقص."), L("Nothing about the past here.", "Rien sur le passé ici.", "ما فمّا شي على الماضي هوني."), L("It is a cause, not a form.", "C'est une cause, pas une forme.", "هذا سبب موش شكل.")], L("Answer: give meaning.", "Réponse : donner du sens.", "الجواب: نعطيو معنى.")),
        { type: "tf", q: L("According to the course, resistance is useful.", "Selon le cours, la résistance est utile.", "حسب الكورس، المقاومة مفيدة."), answer: true, explain: L("Normal, predictable and useful.", "Normale, prévisible et utile.", "طبيعية، متوقّعة ومفيدة.") }
      ] }
    ]
  });

  /* ---------------- p03 lesson: Kübler-Ross ---------------- */
  function fr(x, y, lab, col, path) {
    return '<svg viewBox="0 0 640 300" width="640" height="300" role="img" aria-label="curve"><line x1="40" y1="150" x2="610" y2="150" stroke="#999"/><line x1="325" y1="20" x2="325" y2="285" stroke="#999"/>' +
      '<text x="325" y="16" text-anchor="middle" font-size="11" fill="#777">énergie extériorisée</text><text x="600" y="168" text-anchor="end" font-size="11" fill="#777">énergie intériorisée</text>' +
      '<path d="M70,40 C110,140 150,250 220,262 C300,275 380,210 450,140 C500,90 560,50 600,30" fill="none" stroke="#ddd" stroke-width="5"/>' +
      '<path d="' + path + '" fill="none" stroke="' + col + '" stroke-width="5"/><circle cx="' + x + '" cy="' + y + '" r="10" fill="' + col + '" stroke="#fff" stroke-width="3"/>' +
      '<text x="' + x + '" y="' + (y < 150 ? y + 32 : y - 18) + '" text-anchor="middle" font-size="15" font-weight="700" fill="' + col + '">' + lab + '</text></svg>';
  }
  var P1 = "M70,40 C90,90 100,110 110,125", P2 = P1 + " C130,190 160,250 220,262", P3 = "M70,40 C110,140 150,250 220,262 C300,275 380,210 450,140", P4 = "M70,40 C110,140 150,250 220,262 C300,275 380,210 450,140 C500,90 560,50 600,30";
  SHContent.page("conduite.m2.p03", {
    subtitle: L("The emotional road every person travels, and what the manager does at each stage", "Le chemin émotionnel que chacun parcourt, et le rôle du manager à chaque étape", "الثنية العاطفية اللي كل واحد يمشيها، ودور المدير في كل مرحلة"),
    blocks: [
      { t: "p", text: L("Elisabeth Kübler-Ross described in 1969 (<i>On Death and Dying</i>) the stages people go through when facing grief. Management borrowed her curve because the same emotions appear when we lose a familiar way of working. This is the <dfn data-g=\"kubler\">courbe du deuil</dfn>.",
        "Elisabeth Kübler-Ross a décrit en 1969 (<i>On Death and Dying</i>) les étapes du deuil. Le management a emprunté sa courbe parce que les mêmes émotions apparaissent quand on perd une façon de travailler familière. C'est la <dfn data-g=\"kubler\">courbe du deuil</dfn>.",
        "إليزابيث كوبلر روس وصفت في 1969 المراحل اللي يتعدّى بيها الإنسان في الحزن. الإدارة خذات المنحنى متاعها خاطر نفس المشاعر تبان كي نخسرو طريقة خدمة تعوّدنا عليها. هذا هو <dfn data-g=\"kubler\">منحنى الحزن</dfn> <bdi dir=\"ltr\">(courbe du deuil)</bdi>.") },
      SL("cours_resist_p05.webp", 5, L("The Kübler-Ross curve with its four phases and the manager's four roles.", "La courbe de Kübler-Ross avec ses quatre phases et les quatre rôles du manager.", "منحنى كوبلر روس <bdi dir=\"ltr\">(courbe de Kübler-Ross)</bdi> بالأربعة مراحل والأربعة أدوار متاع المدير.")),
      { t: "scene", required: true, title: L("Walk the curve, phase by phase", "Parcourez la courbe, phase par phase", "امشي على المنحنى مرحلة بمرحلة"), frames: [
        { svg: fr(90, 85, "Déni", "#56B4E9", P1), say: L("<b>Phase 1, shock.</b> The announcement creates a shock. First reaction: <b>denial</b> ('it won't happen', 'they'll give up'). Energy is still turned outwards.", "<b>Phase 1, le choc.</b> L'annonce crée un choc. Première réaction : le <b>déni</b> (« ça n'arrivera pas », « ils vont abandonner »). L'énergie est encore extériorisée.", "<b>المرحلة 1، الصدمة.</b> الإعلان يعمل صدمة. أوّل ردّة فعل: <b>الإنكار</b> ('ما يصيرش'، 'باش يبطّلو'). الطاقة مازالت للبرّا."), ms: 5200 },
        { svg: fr(110, 125, "Colère (peur)", "#D55E00", P1), say: L("Then <b>anger, which is often fear</b>. Complaints, rumours, conflict. Manager's role in the whole shock phase: <b>INFORM</b>. Clear facts, repeated, and be present.", "Puis la <b>colère, qui est souvent de la peur</b>. Plaintes, rumeurs, conflits. Rôle du manager pendant toute la phase de choc : <b>INFORMER</b>. Des faits clairs, répétés, et être présent.", "من بعد <b>الغضب، اللي هو عادة خوف</b>. شكاوي، إشاعات، صراعات. دور المدير في مرحلة الصدمة الكلّ: <b>يعلم</b> <bdi dir=\"ltr\">(INFORMER)</bdi>. معلومات واضحة، يعاودها، ويكون موجود."), ms: 5200 },
        { svg: fr(150, 225, "Marchandage", "#E69F00", P2), say: L("<b>Phase 2, questioning.</b> Questions on the effort needed and the chances of success. First <b>bargaining / negotiation</b> ('OK, but not for my team', 'can we keep the old tool too?').", "<b>Phase 2, la remise en question.</b> Questions sur l'effort à réaliser et la probabilité de réussite. D'abord le <b>marchandage / la négociation</b> (« d'accord, mais pas pour mon équipe », « peut-on garder l'ancien outil aussi ? »).", "<b>المرحلة 2، المراجعة <bdi dir=\"ltr\">(remise en question)</bdi>.</b> أسئلة على الجهد اللازم وحظوظ النجاح. في الأوّل <b>المساومة / التفاوض</b> ('باهي أما موش لفريقي'، 'ننجمو نقعدو بالأداة القديمة زادة؟')."), ms: 5200 },
        { svg: fr(220, 262, "Tristesse, dépression", "#CC79A7", P2), say: L("Then the bottom of the curve: <b>sadness, depression</b>. Energy is turned inwards, productivity drops. Manager's role in phase 2: <b>GUIDE</b>. Training, support, small achievable goals, clarity on what is negotiable.", "Puis le bas de la courbe : <b>tristesse, dépression</b>. L'énergie est intériorisée, la productivité baisse. Rôle du manager en phase 2 : <b>GUIDER</b>. Formation, soutien, petits objectifs atteignables, clarté sur ce qui est négociable.", "ومن بعد قاع المنحنى: <b>الحزن، الإحباط</b> <bdi dir=\"ltr\">(tristesse, dépression)</bdi>. الطاقة للداخل، الإنتاجية تهبط. دور المدير في المرحلة 2: <b>يوجّه</b> <bdi dir=\"ltr\">(GUIDER)</bdi>. تكوين، مساندة، أهداف صغيرة، وضوح في شنوّة يتناقش."), ms: 5600 },
        { svg: fr(400, 185, "Acceptation", "#0072B2", P3), say: L("<b>Phase 3, remobilisation.</b> <b>Acceptance</b> ('OK, let's go') and <b>discovery of meaning</b> ('why not, let's seize the opportunities'). Manager's role: <b>ENCOURAGE</b>. Celebrate first successes, give autonomy.", "<b>Phase 3, la remobilisation.</b> <b>Acceptation</b> (« OK on y va ») et <b>découverte du sens</b> (« pourquoi pas, profitons des opportunités »). Rôle du manager : <b>ENCOURAGER</b>. Célébrer les premiers succès, donner de l'autonomie.", "<b>المرحلة 3، إعادة التعبئة <bdi dir=\"ltr\">(remobilisation)</bdi>.</b> <b>القبول</b> ('باهي يزّينا') و <b>اكتشاف المعنى</b> ('علاش لا، نستغلّو الفرص'). دور المدير: <b>يشجّع</b> <bdi dir=\"ltr\">(ENCOURAGER)</bdi>. يحتفل بالنجاحات الأولى، يعطي استقلالية."), ms: 5600 },
        { svg: fr(560, 55, "Action", "#009E73", P4), say: L("<b>Phase 4, commitment.</b> People integrate the change into their environment and act to make it happen. Manager's role: <b>RECOGNISE</b>. Value the effort, reward, make the new way the norm.", "<b>Phase 4, l'engagement.</b> Les individus intègrent le changement dans leur environnement et agissent pour le réaliser. Rôle du manager : <b>RECONNAÎTRE</b>. Valoriser l'effort, récompenser, faire du nouveau la norme.", "<b>المرحلة 4، الالتزام <bdi dir=\"ltr\">(engagement)</bdi>.</b> الناس يدخّلو التغيير في محيطهم ويخدمو باش يتحقّق. دور المدير: <b>يعترف</b> <bdi dir=\"ltr\">(RECONNAÎTRE)</bdi>. يثمّن الجهد، يكافي، يرجّع الجديد هو العادي."), ms: 5600 }
      ] },
      { t: "table", head: [L("Phase", "Phase", "المرحلة"), L("Emotions (points on the curve)", "Émotions (points de la courbe)", "المشاعر"), L("Manager", "Manager", "المدير")], rows: [
        [L("1. Shock", "1. Le choc", "1. الصدمة"), L("denial, anger (fear)", "déni, colère (peur)", "إنكار <bdi dir=\"ltr\">(déni)</bdi>، غضب (خوف)"), L("INFORM", "INFORMER", "يعلم <bdi dir=\"ltr\">(INFORMER)</bdi>")],
        [L("2. Questioning", "2. La remise en question", "2. المراجعة <bdi dir=\"ltr\">(remise en question)</bdi>"), L("bargaining / negotiation, sadness / depression", "marchandage / négociation, tristesse / dépression", "مساومة <bdi dir=\"ltr\">(marchandage)</bdi>، حزن / إحباط"), L("GUIDE", "GUIDER", "يوجّه <bdi dir=\"ltr\">(GUIDER)</bdi>")],
        [L("3. Remobilisation", "3. La remobilisation", "3. إعادة التعبئة <bdi dir=\"ltr\">(remobilisation)</bdi>"), L("acceptance, discovery of meaning", "acceptation, découverte du sens", "قبول <bdi dir=\"ltr\">(acceptation)</bdi>، اكتشاف المعنى <bdi dir=\"ltr\">(découverte du sens)</bdi>"), L("ENCOURAGE", "ENCOURAGER", "يشجّع <bdi dir=\"ltr\">(ENCOURAGER)</bdi>")],
        [L("4. Commitment", "4. L'engagement", "4. الالتزام <bdi dir=\"ltr\">(engagement)</bdi>"), L("action", "action", "الفعل"), L("RECOGNISE", "RECONNAÎTRE", "يعترف <bdi dir=\"ltr\">(RECONNAÎTRE)</bdi>")]
      ] },
      { t: "callout", kind: "tip", label: INTU, title: L("Why 'grief'?", "Pourquoi « deuil » ?", "علاش 'حزن'؟"),
        text: L("Every change is also a loss: of habits, of expertise ('I was the best on the old system'), of colleagues, of status. Before people can want the new, they must let go of the old. That is why a perfectly logical presentation does not stop the dip: emotions are not answered with slides.",
          "Tout changement est aussi une perte : d'habitudes, d'expertise (« j'étais le meilleur sur l'ancien système »), de collègues, de statut. Avant de vouloir le nouveau, il faut faire le deuil de l'ancien. C'est pourquoi une présentation parfaitement logique n'empêche pas le creux : on ne répond pas aux émotions avec des diapositives.",
          "كل تغيير هو زادة خسارة: عادات، خبرة ('كنت الأحسن في السيستام القديم')، زملاء، مكانة. قبل ما تحبّ الجديد لازم تودّع القديم. هاذاكا علاش عرض منطقي كامل ما يمنعش القاع: المشاعر ما يتجاوبوش بالسلايدات.") },
      { t: "callout", kind: "warning", title: L("Exam reflexes", "Réflexes d'examen", "ردود فعل الامتحان"),
        text: L("(1) Know the 4 phases AND the 4 roles in order: INFORMER, GUIDER, ENCOURAGER, RECONNAÎTRE. (2) Place a person on the curve from a quote: 'they will drop it in a month' = denial; 'OK, but only if...' = bargaining. (3) The goal of accompaniment is not to avoid the dip but to make it <b>shallower and shorter</b> (main objective: shortest learning time, earliest effects).",
          "(1) Connaître les 4 phases ET les 4 rôles dans l'ordre : INFORMER, GUIDER, ENCOURAGER, RECONNAÎTRE. (2) Placer une personne sur la courbe à partir d'une phrase : « ils vont abandonner dans un mois » = déni ; « d'accord, mais seulement si... » = marchandage. (3) Le but de l'accompagnement n'est pas d'éviter le creux mais de le rendre <b>moins profond et plus court</b> (objectif principal : apprentissage le plus bref, effets le plus tôt).",
          "(1) اعرف الأربعة مراحل والأربعة أدوار بالترتيب: يعلم، يوجّه، يشجّع، يعترف. (2) حطّ الشخص على المنحنى من جملة: 'باش يبطّلو بعد شهر' = إنكار؛ 'باهي أما كان إذا...' = مساومة. (3) هدف المرافقة موش نتجنّبو القاع، أما نخلّيوه <b>أقلّ عمق وأقصر</b>.") },
      { t: "quiz", title: CHK, items: [
        q(L("A technician says: 'Fine, I'll use the new app, but only if I can keep my paper checklist.' Where is he?", "Un technicien dit : « D'accord, j'utilise la nouvelle appli, mais seulement si je garde ma check-list papier. » Où est-il ?", "تقني يقول: 'باهي نستعمل التطبيقة الجديدة، أما كان إذا نخلّي الليستة الورق متاعي.' وين هو؟"), [L("bargaining / negotiation (questioning)", "marchandage / négociation (remise en question)", "مساومة (المراجعة)"), L("denial (shock)", "déni (choc)", "إنكار (الصدمة)"), L("action (commitment)", "action (engagement)", "فعل (الالتزام)")], 0,
          [L("Yes: conditional acceptance.", "Oui : acceptation sous condition.", "إيه: قبول بشرط."), L("Denial refuses the very idea.", "Le déni refuse l'idée même.", "الإنكار يرفض الفكرة من أصلها."), L("Not yet: he still negotiates.", "Pas encore : il négocie.", "مازال: قاعد يتفاوض.")], L("Phase 2: GUIDE.", "Phase 2 : GUIDER.", "المرحلة 2: يوجّه.")),
        q(L("Which manager role corresponds to the shock phase?", "Quel rôle du manager correspond à la phase de choc ?", "أنهو دور يتناسب مع مرحلة الصدمة؟"), [L("INFORMER", "INFORMER", "يعلم <bdi dir=\"ltr\">(INFORMER)</bdi>"), L("RECONNAÎTRE", "RECONNAÎTRE", "يعترف <bdi dir=\"ltr\">(RECONNAÎTRE)</bdi>"), L("ENCOURAGER", "ENCOURAGER", "يشجّع <bdi dir=\"ltr\">(ENCOURAGER)</bdi>"), L("GUIDER", "GUIDER", "يوجّه <bdi dir=\"ltr\">(GUIDER)</bdi>")], 0,
          [L("Yes.", "Oui.", "إيه."), L("Phase 4.", "Phase 4.", "المرحلة 4."), L("Phase 3.", "Phase 3.", "المرحلة 3."), L("Phase 2.", "Phase 2.", "المرحلة 2.")], L("Inform, guide, encourage, recognise.", "Informer, guider, encourager, reconnaître.", "يعلم، يوجّه، يشجّع، يعترف.")),
        { type: "tf", q: L("With good accompaniment, there is no dip at all.", "Avec un bon accompagnement, il n'y a aucun creux.", "بمرافقة باهية، ما فمّاش قاع أصلا."), answer: false, explain: L("False: the dip is human; accompaniment makes it shallower and shorter.", "Faux : le creux est humain ; l'accompagnement le rend moins profond et plus court.", "غالط: القاع إنساني؛ المرافقة تخلّيه أقلّ وأقصر.") }
      ] }
    ]
  });

  /* ---------------- p04 lesson: strategies and communication ---------------- */
  SHContent.page("conduite.m2.p04", {
    subtitle: L("Three strategies, and five qualities of a good change message", "Trois stratégies, et cinq qualités d'un bon message de changement", "ثلاثة استراتيجيات، وخمسة صفات لرسالة تغيير باهية"),
    blocks: [
      { t: "h2", text: L("1. Three strategies against resistance", "1. Trois stratégies face aux résistances", "1. ثلاثة استراتيجيات قدّام المقاومة") },
      SL("cours_resist_p08.webp", 8, L("Strategies: active listening, giving meaning, accompanying through competence.", "Stratégies : écoute active, donner du sens, accompagner par la compétence.", "الاستراتيجيات: الاستماع النشط <bdi dir=\"ltr\">(écoute active)</bdi>، نعطيو معنى، نرافقو بالكفاءة.")),
      { t: "compare", a: { label: L("What people hear", "Ce que les gens entendent", "شنوّة يسمعو الناس"), text: L("'Management decided. Training on Monday. Questions by email.'", "« La direction a décidé. Formation lundi. Questions par e-mail. »", "'الإدارة قرّرت. التكوين نهار الاثنين. الأسئلة بالإيميل.'") }, aKind: "bad",
        b: { label: L("What they need", "Ce dont ils ont besoin", "شنوّة يستحقّو"), text: L("Active listening (we hear your fears), meaning (why, and what's in it for you), competence (we train and support you until you are at ease).", "Écoute active (on entend vos craintes), sens (pourquoi, et ce que vous y gagnez), compétence (on vous forme et vous soutient jusqu'à l'aise).", "استماع نشط (نسمعو مخاوفكم)، معنى (علاش، وشنوّة تربحو)، كفاءة (نكوّنوكم ونساندوكم حتّى ترتاحو).") }, bKind: "good" },
      { t: "h3", text: L("a) Proactive and transparent communication", "a) Communication proactive et transparente", "أ) تواصل استباقي وشفّاف") },
      SL("cours_resist_p09.webp", 9, L("Give meaning, clarify real impacts, answer worries, share a clear calendar.", "Donner du sens, clarifier les impacts réels, répondre aux inquiétudes, partager un calendrier clair.", "نعطيو معنى، نوضّحو التأثيرات الحقيقية، نجاوبو على المخاوف، نعطيو روزنامة واضحة.")),
      { t: "h3", text: L("b) Participation and involvement of actors", "b) Participation et implication des acteurs", "ب) مشاركة وانخراط الفاعلين") },
      SL("cours_resist_p10.webp", 10, L("Consultation, co-construction, pilot groups, collaborative workshops: turn resistance into commitment.", "Consultation, co-construction, groupes pilotes, ateliers collaboratifs : transformer la résistance en engagement.", "استشارة <bdi dir=\"ltr\">(consultation)</bdi>، بناء مشترك <bdi dir=\"ltr\">(co-construction)</bdi>، مجموعات تجريبية <bdi dir=\"ltr\">(groupes pilotes)</bdi>، ورشات <bdi dir=\"ltr\">(ateliers collaboratifs)</bdi>: نحوّلو المقاومة <bdi dir=\"ltr\">(résistance)</bdi> لالتزام <bdi dir=\"ltr\">(engagement)</bdi>.")),
      { t: "p", text: L("These four forms go from the lightest (consultation: we ask your opinion) to the deepest (co-construction: we design it together). <b>Pilot groups</b> test the change on a small scale and become ambassadors; <b>collaborative workshops</b> produce solutions with the people concerned. The objective written on the slide: <b>transform resistance into commitment</b>.",
        "Ces quatre formes vont de la plus légère (consultation : on demande votre avis) à la plus profonde (co-construction : on conçoit ensemble). Les <b>groupes pilotes</b> testent le changement à petite échelle et deviennent ambassadeurs ; les <b>ateliers collaboratifs</b> produisent des solutions avec les personnes concernées. L'objectif écrit sur la diapositive : <b>transformer la résistance en engagement</b>.",
        "الأربعة أشكال هاذوما يمشيو من الأخفّ (استشارة <bdi dir=\"ltr\">(consultation)</bdi>: نسألو على رأيك) للأعمق (بناء مشترك <bdi dir=\"ltr\">(co-construction)</bdi>: نصمّمو مع بعضنا). <b>المجموعات التجريبية</b> <bdi dir=\"ltr\">(groupes pilotes)</bdi> تجرّب التغيير على نطاق صغير وتولّي سفيرة؛ <b>الورشات</b> <bdi dir=\"ltr\">(ateliers collaboratifs)</bdi> تطلّع حلول مع الناس المعنيين. الهدف المكتوب: <b>نحوّلو المقاومة <bdi dir=\"ltr\">(résistance)</bdi> لالتزام</b> <bdi dir=\"ltr\">(engagement)</bdi>.") },
      {
 "t": "svg",
 "svg": {
  "en": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"Four forms of participation\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><rect x=\"24\" y=\"206\" width=\"182\" height=\"90\" rx=\"10\" fill=\"#56B4E9\"/><text x=\"115\" y=\"238\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">consultation</text><text x=\"115\" y=\"264\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1B2430\">we ask</text><text x=\"115\" y=\"284\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1B2430\">your opinion</text><rect x=\"214\" y=\"156\" width=\"182\" height=\"140\" rx=\"10\" fill=\"#0072B2\"/><text x=\"305\" y=\"188\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">pilot groups</text><text x=\"305\" y=\"214\" font-size=\"16\" text-anchor=\"middle\" fill=\"#fff\">we test</text><text x=\"305\" y=\"234\" font-size=\"16\" text-anchor=\"middle\" fill=\"#fff\">on a small scale</text><rect x=\"404\" y=\"106\" width=\"182\" height=\"190\" rx=\"10\" fill=\"#007A5A\"/><text x=\"495\" y=\"138\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">workshops</text><text x=\"495\" y=\"164\" font-size=\"16\" text-anchor=\"middle\" fill=\"#fff\">we look for</text><text x=\"495\" y=\"184\" font-size=\"16\" text-anchor=\"middle\" fill=\"#fff\">solutions together</text><rect x=\"594\" y=\"56\" width=\"182\" height=\"240\" rx=\"10\" fill=\"#A34700\"/><text x=\"685\" y=\"88\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">co-construction</text><text x=\"685\" y=\"114\" font-size=\"16\" text-anchor=\"middle\" fill=\"#fff\">we design</text><text x=\"685\" y=\"134\" font-size=\"16\" text-anchor=\"middle\" fill=\"#fff\">together</text><line x1=\"60\" y1=\"150\" x2=\"454.2\" y2=\"38.5\" stroke=\"#1B2430\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"470,34 456.7,47.1 451.8,29.8\" fill=\"#1B2430\"/><text x=\"150\" y=\"50\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">deeper involvement</text></svg>",
  "fr": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"Quatre formes de participation\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><rect x=\"24\" y=\"206\" width=\"182\" height=\"90\" rx=\"10\" fill=\"#56B4E9\"/><text x=\"115\" y=\"238\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">consultation</text><text x=\"115\" y=\"264\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1B2430\">on demande</text><text x=\"115\" y=\"284\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1B2430\">votre avis</text><rect x=\"214\" y=\"156\" width=\"182\" height=\"140\" rx=\"10\" fill=\"#0072B2\"/><text x=\"305\" y=\"188\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">groupes pilotes</text><text x=\"305\" y=\"214\" font-size=\"16\" text-anchor=\"middle\" fill=\"#fff\">on teste</text><text x=\"305\" y=\"234\" font-size=\"16\" text-anchor=\"middle\" fill=\"#fff\">à petite échelle</text><rect x=\"404\" y=\"106\" width=\"182\" height=\"190\" rx=\"10\" fill=\"#007A5A\"/><text x=\"495\" y=\"138\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">ateliers</text><text x=\"495\" y=\"164\" font-size=\"16\" text-anchor=\"middle\" fill=\"#fff\">on cherche</text><text x=\"495\" y=\"184\" font-size=\"16\" text-anchor=\"middle\" fill=\"#fff\">des solutions</text><rect x=\"594\" y=\"56\" width=\"182\" height=\"240\" rx=\"10\" fill=\"#A34700\"/><text x=\"685\" y=\"88\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">co-construction</text><text x=\"685\" y=\"114\" font-size=\"16\" text-anchor=\"middle\" fill=\"#fff\">on conçoit</text><text x=\"685\" y=\"134\" font-size=\"16\" text-anchor=\"middle\" fill=\"#fff\">ensemble</text><line x1=\"60\" y1=\"150\" x2=\"454.2\" y2=\"38.5\" stroke=\"#1B2430\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"470,34 456.7,47.1 451.8,29.8\" fill=\"#1B2430\"/><text x=\"150\" y=\"50\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">implication plus forte</text></svg>",
  "aeb": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"أربعة أشكال متاع المشاركة\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><rect x=\"24\" y=\"206\" width=\"182\" height=\"90\" rx=\"10\" fill=\"#56B4E9\"/><text x=\"115\" y=\"238\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">استشارة</text><text x=\"115\" y=\"264\" font-size=\"16\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">نسألوك</text><text x=\"115\" y=\"284\" font-size=\"16\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">رايك</text><rect x=\"214\" y=\"156\" width=\"182\" height=\"140\" rx=\"10\" fill=\"#0072B2\"/><text x=\"305\" y=\"188\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">مجموعات تجريبية</text><text x=\"305\" y=\"214\" font-size=\"16\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\">نجرّبو</text><text x=\"305\" y=\"234\" font-size=\"16\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\">على نطاق صغير</text><rect x=\"404\" y=\"106\" width=\"182\" height=\"190\" rx=\"10\" fill=\"#007A5A\"/><text x=\"495\" y=\"138\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">ورشات</text><text x=\"495\" y=\"164\" font-size=\"16\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\">نلوّجو على</text><text x=\"495\" y=\"184\" font-size=\"16\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\">حلول مع بعضنا</text><rect x=\"594\" y=\"56\" width=\"182\" height=\"240\" rx=\"10\" fill=\"#A34700\"/><text x=\"685\" y=\"88\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">بناء مشترك</text><text x=\"685\" y=\"114\" font-size=\"16\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\">نصمّمو</text><text x=\"685\" y=\"134\" font-size=\"16\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\">مع بعضنا</text><line x1=\"60\" y1=\"150\" x2=\"454.2\" y2=\"38.5\" stroke=\"#1B2430\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"470,34 456.7,47.1 451.8,29.8\" fill=\"#1B2430\"/><text x=\"150\" y=\"50\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">مشاركة أعمق</text></svg>"
 },
 "caption": {
  "en": "From the lightest form (consultation) to the deepest (co-construction): those who will live the change design part of it. The order of the two middle steps is ours.",
  "fr": "De la forme la plus légère (consultation) à la plus profonde (co-construction) : ceux qui vivront le changement en conçoivent une partie. L'ordre des deux marches du milieu est le nôtre.",
  "aeb": "من أخفّ شكل (الاستشارة <bdi dir=\"ltr\">(consultation)</bdi>) لأعمق شكل (البناء المشترك <bdi dir=\"ltr\">(co-construction)</bdi>): إلّي باش يعيشو التغيير يصمّمو جزء منّو. ترتيب الدرجتين الوسطانيين من عندنا."
 }
},
      { t: "h3", text: L("c) Accompaniment, training and support", "c) Accompagnement, formation et soutien", "ج) مرافقة، تكوين ومساندة") },
      SL("cours_resist_p11.webp", 11, L("Targeted training, individual coaching, experts made available, simulation and trials.", "Formations ciblées, coaching individuel, mise à disposition d'experts, simulation et essais.", "تكوينات موجّهة، كوتشينغ فردي، خبراء على ذمّتكم، محاكاة وتجارب.")),
      { t: "h2", text: L("2. Five qualities of change communication", "2. Cinq qualités de la communication du changement", "2. خمسة صفات لتواصل التغيير") },
      SL("cours_resist_p12.webp", 12, L("Transparency, coherence, simplicity, repetition, feedback.", "Transparence, cohérence, simplicité, répétition, feedback.", "شفافية <bdi dir=\"ltr\">(Transparence)</bdi>، تناسق <bdi dir=\"ltr\">(Cohérence)</bdi>، بساطة <bdi dir=\"ltr\">(Simplicité)</bdi>، تكرار <bdi dir=\"ltr\">(Répétition)</bdi>، ردّ <bdi dir=\"ltr\">(Feedback)</bdi>.")),
      { t: "table", head: [L("Quality", "Qualité", "الصفة"), L("Meaning", "Sens", "المعنى"), L("Anti-example", "Contre-exemple", "مثال معاكس")], rows: [
        [L("Transparency", "Transparence", "الشفافية <bdi dir=\"ltr\">(Transparence)</bdi>"), L("say what is known, what is not yet known, and the bad news too", "dire ce qu'on sait, ce qu'on ne sait pas encore, et aussi les mauvaises nouvelles", "نقولو اللي نعرفوه واللي مازلنا ما نعرفوهش والأخبار الخايبة زادة"), L("hiding that 3 posts will be cut", "cacher que 3 postes seront supprimés", "نخبّيو إلّي 3 مناصب باش يتنحّاو")],
        [L("Coherence", "Cohérence", "التناسق <bdi dir=\"ltr\">(Cohérence)</bdi>"), L("the same message from every manager, and acts matching words", "le même message de chaque manager, et des actes conformes aux paroles", "نفس الرسالة من كل مدير، والأفعال كيف الكلام"), L("'people first' while cancelling the training budget", "« l'humain d'abord » en supprimant le budget formation", "'الإنسان قبل كل شي' ونقصّو ميزانية التكوين")],
        [L("Simplicity", "Simplicité", "البساطة <bdi dir=\"ltr\">(Simplicité)</bdi>"), L("short, concrete, without jargon", "court, concret, sans jargon", "قصير، ملموس، بلا مصطلحات معقّدة"), L("a 40-slide deck full of acronyms", "40 diapositives pleines d'acronymes", "40 سلايد مليانين اختصارات")],
        [L("Repetition", "Répétition", "التكرار <bdi dir=\"ltr\">(Répétition)</bdi>"), L("one message is not heard the first time; repeat through several channels", "un message n'est pas entendu la première fois ; répéter sur plusieurs canaux", "الرسالة ما تتسمعش من أوّل مرّة؛ نعاودوها في برشا قنوات"), L("one email, never again", "un e-mail, jamais plus", "إيميل واحد وبرّا")],
        [L("Feedback", "Feedback", "الردّ <bdi dir=\"ltr\">(Feedback)</bdi>"), L("two-way: collect reactions and answer them", "à double sens : recueillir les réactions et y répondre", "في الاتجاهين: نجمعو الردود ونجاوبو"), L("a no-reply address", "une adresse « ne pas répondre »", "عنوان 'ما تجاوبش'")]
      ] },
      { t: "callout", kind: "example", title: L("Worked case: rewrite a bad announcement", "Cas résolu : réécrire une mauvaise annonce", "حالة محلولة: نعاودو نكتبو إعلان خايب"),
        text: L("Bad: 'From 1 March, all purchase requests go through the new portal. Paper forms will be refused.' Better: 'Last year, a purchase request took 19 days on average and 1 in 8 was lost (<b>meaning</b>). From 1 March, requests go through a portal; target: 5 days (<b>impact</b>). Paper is accepted in parallel until 31 March (<b>answer to worries</b>). Training sessions of 2 hours on 12, 14 and 19 February, on work time; a referent per department (<b>competence</b>). Calendar attached; questions in the weekly meeting and to your referent (<b>calendar, feedback</b>).'",
          "Mauvais : « À partir du 1er mars, toutes les demandes d'achat passent par le nouveau portail. Les formulaires papier seront refusés. » Mieux : « L'an dernier, une demande d'achat prenait 19 jours en moyenne et 1 sur 8 était perdue (<b>sens</b>). À partir du 1er mars, les demandes passent par un portail ; objectif : 5 jours (<b>impact</b>). Le papier reste accepté en parallèle jusqu'au 31 mars (<b>réponse aux inquiétudes</b>). Formations de 2 h les 12, 14 et 19 février, sur le temps de travail ; un référent par service (<b>compétence</b>). Calendrier joint ; questions en réunion hebdomadaire et auprès de votre référent (<b>calendrier, feedback</b>). »",
          "خايب: 'من 1 مارس، الطلبات الكلّ تتعدّى بالبورتاي الجديد. الورق ما يتقبلش.' خير: 'العام اللي فات، طلب الشراء ياخذ 19 يوم في المعدّل وواحد من 8 يضيع (<b>المعنى</b>). من 1 مارس الطلبات بالبورتاي؛ الهدف 5 أيّام (<b>التأثير</b>). الورق يتقبل بالتوازي حتّى 31 مارس (<b>جواب على المخاوف</b>). تكوينات بساعتين نهار 12 و 14 و 19 فيفري في وقت الخدمة؛ مرجع في كل قسم (<b>الكفاءة</b>). الروزنامة مرفوقة؛ الأسئلة في الاجتماع الأسبوعي وعند المرجع (<b>روزنامة، ردود</b>).'") },
      { t: "quiz", title: CHK, items: [
        q(L("A pilot group belongs to which strategy?", "Un groupe pilote relève de quelle stratégie ?", "المجموعة التجريبية تابعة لأنهو استراتيجية؟"), [L("participation and involvement", "participation et implication", "المشاركة والانخراط"), L("transparent communication", "communication transparente", "التواصل الشفّاف"), L("sanction", "sanction", "العقوبة")], 0,
          [L("Slide 10.", "Diapositive 10.", "السلايد 10."), L("Communication informs; a pilot group makes people act.", "La communication informe ; le pilote fait agir.", "التواصل يعلم؛ التجريبية تخلّي الناس تعمل."), L("Not in the course.", "Pas dans le cours.", "موش في الكورس.")], L("Consultation, co-construction, pilot groups, workshops.", "Consultation, co-construction, groupes pilotes, ateliers.", "استشارة، بناء مشترك، تجريبية، ورشات.")),
        q(L("Which is NOT one of the five qualities of change communication?", "Laquelle n'est PAS une des cinq qualités ?", "أنهو موش من الخمسة صفات؟"), [L("Secrecy", "Confidentialité", "السرّية"), L("Repetition", "Répétition", "التكرار <bdi dir=\"ltr\">(Répétition)</bdi>"), L("Feedback", "Feedback", "الردّ <bdi dir=\"ltr\">(Feedback)</bdi>"), L("Simplicity", "Simplicité", "البساطة <bdi dir=\"ltr\">(Simplicité)</bdi>")], 0,
          [L("Correct: the opposite of transparency.", "Exact : l'inverse de la transparence.", "صحيح: عكس الشفافية."), L("It is one.", "C'en est une.", "واحدة منهم."), L("It is one.", "C'en est une.", "واحدة منهم."), L("It is one.", "C'en est une.", "واحدة منهم.")], L("Transparency, coherence, simplicity, repetition, feedback.", "Transparence, cohérence, simplicité, répétition, feedback.", "شفافية <bdi dir=\"ltr\">(Transparence)</bdi>، تناسق <bdi dir=\"ltr\">(Cohérence)</bdi>، بساطة <bdi dir=\"ltr\">(Simplicité)</bdi>، تكرار <bdi dir=\"ltr\">(Répétition)</bdi>، ردّ <bdi dir=\"ltr\">(Feedback)</bdi>.")),
        { type: "tf", q: L("Proactive communication includes sharing a clear calendar.", "La communication proactive inclut le partage d'un calendrier clair.", "التواصل الاستباقي فيه روزنامة واضحة."), answer: true, explain: L("Slide 9.", "Diapositive 9.", "السلايد 9.") }
      ] }
    ]
  });

  /* ---------------- p05 lesson: tools ---------------- */
  SHContent.page("conduite.m2.p05", {
    subtitle: L("Seven tools you can name and apply in any case study", "Sept outils à nommer et appliquer dans toute étude de cas", "سبعة أدوات تنجم تسمّيهم وتطبّقهم في أي دراسة حالة"),
    blocks: [
      { t: "h2", text: L("1. QQOQCP: make the change clear", "1. QQOQCP : clarifier le changement", "1. QQOQCP: نوضّحو التغيير") },
      SL("cours_resist_p14.webp", 14, L("QQOQCP clarifies the problem AND the change; less ambiguity, less resistance.", "Le QQOQCP clarifie le problème ET le changement ; moins d'ambiguïté, moins de résistance.", "QQOQCP يوضّح المشكلة والتغيير؛ غموض أقلّ مقاومة أقلّ.")),
      { t: "table", head: [L("Question", "Question", "السؤال"), L("Example: e-invoicing in an SME in Sousse", "Exemple : facture électronique dans une PME à Sousse", "مثال: الفاتورة الإلكترونية في شركة صغيرة في سوسة")], rows: [
        [L("Quoi (what)?", "Quoi ?", "شنوّة؟"), L("all client invoices issued through the national e-invoicing platform", "toutes les factures clients émises via la plateforme nationale de facturation électronique", "الفواتير الكلّ تخرج بالمنصّة الوطنية للفوترة الإلكترونية")],
        [L("Qui (who)?", "Qui ?", "شكون؟"), L("accounting (4 people), sales assistants (3), IT provider", "la comptabilité (4 personnes), les assistantes commerciales (3), le prestataire informatique", "المحاسبة (4)، المساعدات التجاريات (3)، المزوّد الإعلامي")],
        [L("Où (where)?", "Où ?", "وين؟"), L("head office first, then the two depots", "siège d'abord, puis les deux dépôts", "المقرّ في الأوّل، ومن بعد المخازن الزوز")],
        [L("Quand (when)?", "Quand ?", "وقتاش؟"), L("tests in May, mandatory from 1 July", "tests en mai, obligatoire au 1er juillet", "تجارب في ماي، إجباري من 1 جويلية")],
        [L("Comment (how)?", "Comment ?", "كيفاش؟"), L("connector in the ERP, 2 training sessions, a referent in accounting", "connecteur dans l'ERP, 2 sessions de formation, un référent en comptabilité", "رابط في الـ " + B("ERP") + " زوز تكوينات، مرجع في المحاسبة")],
        [L("Pourquoi (why)?", "Pourquoi ?", "علاش؟"), L("legal obligation, faster payment, fewer errors", "obligation légale, paiement plus rapide, moins d'erreurs", "التزام قانوني، خلاص أسرع، غلطات أقلّ")]
      ] },
      { t: "h2", text: L("2. Stakeholder map and interaction strategies", "2. Carte des acteurs et stratégies d'interaction", "2. خريطة الفاعلين واستراتيجيات التعامل") },
      SL("cours_resist_p15.webp", 15, L("Stakeholder map: allies, neutrals, opponents.", "Carte des acteurs : alliés, neutres, opposants.", "خريطة الفاعلين <bdi dir=\"ltr\">(Carte des acteurs)</bdi>: حلفاء <bdi dir=\"ltr\">(Alliés)</bdi>، محايدين <bdi dir=\"ltr\">(Neutres)</bdi>، معارضين <bdi dir=\"ltr\">(Opposants)</bdi>.")),
      SL("cours_resist_p16.webp", 16, L("Interaction strategies: extension, engagement, containment.", "Stratégies d'interaction : extension, engagement, contention.", "استراتيجيات التعامل <bdi dir=\"ltr\">(Stratégies d'interaction)</bdi>: توسيع <bdi dir=\"ltr\">(extension)</bdi>، إشراك <bdi dir=\"ltr\">(engagement)</bdi>، احتواء <bdi dir=\"ltr\">(contention)</bdi>.")),
      { t: "table", head: [L("Group", "Groupe", "المجموعة"), L("Strategy", "Stratégie", "الاستراتيجية <bdi dir=\"ltr\">(Stratégie)</bdi>"), L("What to do (slide 16)", "Que faire (diapositive 16)", "شنوّة نعملو")], rows: [
        [L("Allies", "Alliés", "حلفاء <bdi dir=\"ltr\">(Alliés)</bdi>"), L("extension", "extension", "توسيع <bdi dir=\"ltr\">(extension)</bdi>"), L("support and value their commitment", "soutenir et valoriser leur engagement", "نساندو ونثمّنو التزامهم")],
        [L("Neutrals", "Neutres", "محايدين <bdi dir=\"ltr\">(Neutres)</bdi>"), L("engagement", "engagement", "إشراك <bdi dir=\"ltr\">(engagement)</bdi>"), L("try to convince them by bringing value and answering their questions", "tenter de les convaincre en leur apportant de la valeur et en répondant à leurs questions", "نحاولو نقنعوهم بقيمة وبأجوبة على أسئلتهم")],
        [L("Opponents", "Opposants", "معارضين <bdi dir=\"ltr\">(Opposants)</bdi>"), L("containment", "contention", "احتواء <bdi dir=\"ltr\">(contention)</bdi>"), L("understand their motivations, listen to their criticism, convince them (when possible)", "comprendre leurs motivations, écouter leurs critiques et les convaincre (quand c'est possible)", "نفهمو دوافعهم، نسمعو انتقاداتهم ونقنعوهم (كي ينجم)")]
      ] },
      { t: "callout", kind: "tip", label: INTU, title: L("Add a second axis: influence", "Ajoutez un second axe : l'influence", "زيد محور ثاني: التأثير"), text: L("The slide sorts actors by attitude. In practice (and in your project) you also rate their <b>influence</b>. A neutral with high influence (a respected tech lead) is a priority: if he tips over, others follow. An opponent with low influence needs listening, not a campaign. Try it in the lab page.", "La diapositive classe les acteurs par attitude. En pratique (et dans votre projet), on note aussi leur <b>influence</b>. Un neutre très influent (un tech lead respecté) est prioritaire : s'il bascule, les autres suivent. Un opposant peu influent a besoin d'écoute, pas d'une campagne. Essayez-le dans la page labo.", "السلايد تصنّف الفاعلين <bdi dir=\"ltr\">(acteurs)</bdi> حسب الموقف. في الواقع (وفي مشروعك) نقيّمو زادة <b>التأثير</b> <bdi dir=\"ltr\">(influence)</bdi>. محايد عندو تأثير كبير (تقني كبير محترم) أولوية: إذا تقلب، الآخرين يتبعوه. معارض تأثيرو صغير يستحقّ استماع موش حملة. جرّبها في صفحة المخبر.") },
      { t: "h2", text: L("3. Impact analysis", "3. Analyse des impacts", "3. تحليل التأثيرات") },
      SL("cours_resist_p17.webp", 17, L("Impacts on skills, processes, behaviour, and potential risks.", "Impacts sur compétences, processus, comportement, et risques potentiels.", "التأثيرات على الكفاءات <bdi dir=\"ltr\">(compétences)</bdi>، الإجراءات <bdi dir=\"ltr\">(processus)</bdi>، السلوك، والمخاطر المحتملة <bdi dir=\"ltr\">(risques potentiels)</bdi>.")),
      { t: "h2", text: L("4. Communication plan", "4. Plan de communication", "4. مخطط التواصل") },
      SL("cours_resist_p18.webp", 18, L("Key messages, targets, media, calendar.", "Messages clés, cibles, supports, calendrier.", "رسائل مفاتيح <bdi dir=\"ltr\">(Messages clés)</bdi>، أهداف <bdi dir=\"ltr\">(cibles)</bdi>، وسائل <bdi dir=\"ltr\">(supports)</bdi>، روزنامة.")),
      { t: "table", head: [L("Target", "Cible", "الهدف <bdi dir=\"ltr\">(Cible)</bdi>"), L("Key message", "Message clé", "الرسالة <bdi dir=\"ltr\">(Message clé)</bdi>"), L("Medium", "Support", "الوسيلة <bdi dir=\"ltr\">(Support)</bdi>"), L("When", "Quand", "وقتاش")], rows: [
        [L("All staff", "Tout le personnel", "الخدّامة الكلّ"), L("why we change, the vision", "pourquoi on change, la vision", "علاش نبدّلو، الرؤية <bdi dir=\"ltr\">(vision)</bdi>"), L("plenary meeting", "réunion plénière", "اجتماع عام <bdi dir=\"ltr\">(réunion plénière)</bdi>"), L("day 1", "jour 1", "النهار 1")],
        [L("Directly affected team", "Équipe directement touchée", "الفريق المعني مباشرة"), L("what changes for you, what we offer", "ce qui change pour vous, ce qu'on propose", "شنوّة يتبدّل ليكم، شنوّة نعرضو"), L("individual interviews", "entretiens individuels", "مقابلات فردية <bdi dir=\"ltr\">(entretiens individuels)</bdi>"), L("day 1 to 5", "jours 1 à 5", "من 1 لـ 5")],
        [L("Managers", "Managers", "المديرين"), L("your role as relays, answers to likely questions", "votre rôle de relais, réponses aux questions probables", "دوركم كنواقل <bdi dir=\"ltr\">(relais)</bdi>، أجوبة على الأسئلة المتوقّعة"), L("briefing kit", "kit de briefing", "ملف تحضير <bdi dir=\"ltr\">(kit de briefing)</bdi>"), L("before day 1", "avant le jour 1", "قبل النهار 1")],
        [L("Everyone", "Tous", "الكلّ"), L("progress, quick wins, next steps", "avancement, victoires rapides, prochaines étapes", "التقدّم، الانتصارات، الخطوات الجاية"), L("weekly point, newsletter", "point hebdomadaire, lettre interne", "نقطة أسبوعية، نشرية"), L("every week", "chaque semaine", "كل جمعة")]
      ] },
      { t: "h2", text: L("5. Listening circles, quick wins and leadership", "5. Cercles d'écoute, quick wins et leadership", "5. حلقات الاستماع، الانتصارات السريعة والقيادة") },
      SL("cours_resist_p19.webp", 19, L("Listening circles: free speech, identify real fears, legitimise emotions, co-construct solutions.", "Cercles d'écoute : libérer la parole, identifier les craintes réelles, légitimer les émotions, co-construire des solutions.", "حلقات الاستماع <bdi dir=\"ltr\">(Cercles d'écoute)</bdi>: نحرّرو الكلام، نلقاو المخاوف الحقيقية، نعترفو بالمشاعر، نبنيو حلول مع بعضنا.")),
      SL("cours_resist_p20.webp", 20, L("Quick wins: small fast victories, motivation boost, concrete proof that the project moves.", "Quick wins : petites victoires rapides, boost de motivation, preuves concrètes que le projet avance.", "انتصارات سريعة <bdi dir=\"ltr\">(Quick wins)</bdi>: نجاحات صغيرة، دفعة تحفيز، إثبات إلّي المشروع ماشي.")),
      SL("cours_resist_p21.webp", 21, L("The four leadership roles: visionary, communicator, support, coach.", "Les quatre rôles du leadership : visionnaire, communicant, soutien, coach.", "الأربعة أدوار متاع القيادة <bdi dir=\"ltr\">(Leadership)</bdi>: صاحب رؤية <bdi dir=\"ltr\">(visionnaire)</bdi>، متواصل <bdi dir=\"ltr\">(communicant)</bdi>، سند <bdi dir=\"ltr\">(soutien)</bdi>، مدرّب <bdi dir=\"ltr\">(coach)</bdi>.")),
      { t: "list", items: [
        L("<b>Visionary</b>: draws the picture of 'after' and keeps the direction.", "<b>Visionnaire</b> : dessine l'image de « l'après » et garde le cap.", "<b>صاحب رؤية</b> <bdi dir=\"ltr\">(Visionnaire)</bdi>: يرسم صورة 'بعد' ويحافظ على الاتجاه."),
        L("<b>Communicator</b>: explains, repeats, listens.", "<b>Communicant</b> : explique, répète, écoute.", "<b>متواصل</b> <bdi dir=\"ltr\">(Communicant)</bdi>: يفسّر، يعاود، يسمع."),
        L("<b>Support</b>: protects the team, gives resources and time.", "<b>Soutien</b> : protège l'équipe, donne moyens et temps.", "<b>سند</b> <bdi dir=\"ltr\">(Soutien)</bdi>: يحمي الفريق، يعطي وسائل ووقت."),
        L("<b>Coach</b>: develops skills, helps each person progress.", "<b>Coach</b> : développe les compétences, aide chacun à progresser.", "<b>مدرّب</b> <bdi dir=\"ltr\">(Coach)</bdi>: يطوّر الكفاءات <bdi dir=\"ltr\">(compétences)</bdi>، يعاون كل واحد يتقدّم.")
      ] },
      SL("cours_resist_p22.webp", 22, L("Conclusion: the change must be explained, understood, embodied and supported.", "Conclusion : le changement doit être expliqué, compris, incarné et soutenu.", "الخاتمة: التغيير لازم يتفسّر، يتفهم، يتجسّد ويتساند.")),
      { t: "callout", kind: "tip", title: L("The conclusion in four words", "La conclusion en quatre mots", "الخاتمة في أربعة كلمات"), text: L("Resistance is normal and predictable. The manager helps teams cross the change curve. A change succeeds when it is <b>explained, understood, embodied and supported</b>.", "La résistance est normale et prévisible. Le manager aide les équipes à traverser la courbe du changement. Un changement réussit lorsqu'il est <b>expliqué, compris, incarné et soutenu</b>.", "المقاومة <bdi dir=\"ltr\">(résistance)</bdi> طبيعية ومتوقّعة. المدير يعاون الفرق تتعدّى المنحنى. التغيير ينجح كي يكون <b>متفسّر، مفهوم، متجسّد ومسنود</b>.") },
      { t: "quiz", title: CHK, items: [
        q(L("What is the stated purpose of QQOQCP in the course?", "Quel est le but du QQOQCP dans le cours ?", "شنوّة الهدف متاع QQOQCP في الكورس؟"), [L("reduce ambiguity, hence resistance", "réduire l'ambiguïté, donc la résistance", "ننقّصو الغموض والمقاومة"), L("compute the budget", "calculer le budget", "نحسبو الميزانية"), L("choose the software", "choisir le logiciel", "نختارو اللوجيسيال")], 0,
          [L("Slide 14.", "Diapositive 14.", "السلايد 14."), L("Not its purpose.", "Pas son but.", "موش الهدف."), L("Not its purpose.", "Pas son but.", "موش الهدف.")], L("Clarify problem and change.", "Clarifier problème et changement.", "نوضّحو المشكلة والتغيير.")),
        q(L("Which strategy for neutrals?", "Quelle stratégie pour les neutres ?", "أنهو استراتيجية للمحايدين؟"), [L("engagement", "engagement", "إشراك <bdi dir=\"ltr\">(engagement)</bdi>"), L("extension", "extension", "توسيع <bdi dir=\"ltr\">(extension)</bdi>"), L("containment", "contention", "احتواء <bdi dir=\"ltr\">(contention)</bdi>")], 0,
          [L("Yes.", "Oui.", "إيه."), L("For allies.", "Pour les alliés.", "للحلفاء."), L("For opponents.", "Pour les opposants.", "للمعارضين.")], L("Allies: extension; neutrals: engagement; opponents: containment.", "Alliés : extension ; neutres : engagement ; opposants : contention.", "حلفاء: توسيع؛ محايدين: إشراك؛ معارضين: احتواء.")),
        q(L("The four elements of a communication plan are...", "Les quatre éléments d'un plan de communication sont...", "الأربعة عناصر متاع مخطط التواصل هوما..."), [L("key messages, targets, media, calendar", "messages clés, cibles, supports, calendrier", "رسائل، أهداف، وسائل، روزنامة"), L("budget, suppliers, risks, contracts", "budget, fournisseurs, risques, contrats", "ميزانية، مزوّدين، مخاطر، عقود")], 0,
          [L("Slide 18.", "Diapositive 18.", "السلايد 18."), L("Those belong to project management.", "Cela relève de la gestion de projet.", "هاذوما متاع تسيير المشاريع.")], L("Messages, cibles, supports, calendrier.", "Messages, cibles, supports, calendrier.", "رسائل، أهداف، وسائل، روزنامة."))
      ] }
    ]
  });

  /* ---------------- p06 lab ---------------- */
  SHContent.page("conduite.m2.p06", {
    subtitle: L("Play with the change curve, then map the actors of a real project", "Jouez avec la courbe du changement, puis cartographiez les acteurs d'un vrai projet", "العب بمنحنى التغيير <bdi dir=\"ltr\">(courbe du changement)</bdi>، ومن بعد ارسم خريطة الفاعلين في مشروع حقيقي"),
    blocks: [
      { t: "h2", text: L("Lab 1: the change curve", "Labo 1 : la courbe du changement", "مخبر 1: منحنى التغيير") },
      { t: "p", text: L("Move the time slider and watch the phase and the manager's role change. Then compare the two presets: a brutal announcement versus a well-accompanied change. Notice that accompaniment does not remove the dip; it makes it shallower, shorter, and the curve ends higher.", "Déplacez le curseur du temps et observez la phase et le rôle du manager changer. Puis comparez les deux préréglages : annonce brutale contre changement bien accompagné. Remarquez que l'accompagnement ne supprime pas le creux ; il le rend moins profond, plus court, et la courbe finit plus haut.", "حرّك الوقت وشوف المرحلة ودور المدير يتبدّلو. ومن بعد قارن بين الزوز أمثلة: إعلان مفاجئ ولّا تغيير بمرافقة باهية. لاحظ إلّي المرافقة <bdi dir=\"ltr\">(accompagnement)</bdi> ما تنحّيش القاع؛ تخلّيه أقلّ عمق وأقصر، والمنحنى يوفى أعلى.") },
      { t: "sim", id: "conduite_curve", title: L("Kübler-Ross curve explorer", "Explorateur de la courbe de Kübler-Ross", "محاكي منحنى كوبلر روس") },
      { t: "callout", kind: "tip", title: L("What to observe", "Ce qu'il faut observer", "شنوّة تلاحظ"), text: L("Set the accompaniment to 0 and note the deepest point; then set it to 90. The gap between the two curves is the value of change management, and the main objective of slide 14: shortest learning time, earliest effects.", "Mettez l'accompagnement à 0 et notez le point le plus bas ; puis mettez-le à 90. L'écart entre les deux courbes, c'est la valeur de la conduite du changement, et l'objectif principal de la diapositive 14 : apprentissage le plus bref, effets le plus tôt.", "حطّ المرافقة <bdi dir=\"ltr\">(accompagnement)</bdi> على 0 وسجّل أعمق نقطة؛ ومن بعد حطّها على 90. الفرق بين المنحنيين هو قيمة قيادة التغيير <bdi dir=\"ltr\">(conduite du changement)</bdi>، والهدف الرئيسي في السلايد 14.") },
      { t: "h2", text: L("Lab 2: stakeholder map", "Labo 2 : carte des acteurs", "مخبر 2: خريطة الفاعلين") },
      { t: "p", text: L("Scenario: the NOVALIS case (exam 2026, case 4). A 1,200-employee company launches a global transformation; front-line managers were not involved in the design and weak signals of resistance appear. Drag each actor where you think they stand, then read the strategy proposed for each.", "Scénario : le cas NOVALIS (examen 2026, cas 4). Une entreprise de 1 200 salariés lance une transformation globale ; les managers de proximité n'ont pas été associés à la conception et des signaux faibles de résistance apparaissent. Placez chaque acteur, puis lisez la stratégie proposée pour chacun.", "السيناريو: حالة " + B("NOVALIS") + " (امتحان 2026، الحالة 4). شركة فيها 1200 خدّام تطلق تحوّل شامل؛ المديرين القريبين ما تدخّلوش في التصميم وبدات تبان إشارات مقاومة. جرّ كل فاعل لبلاصتو واقرا الاستراتيجية.") },
      { t: "sim", id: "conduite_matrix", title: L("Stakeholder map: attitude and influence", "Carte des acteurs : attitude et influence", "خريطة الفاعلين: الموقف والتأثير") },
      { t: "quiz", title: L("After the lab", "Après le labo", "بعد المخبر"), items: [
        q(L("Front-line managers who were not involved but have strong influence on their teams should be treated as...", "Des managers de proximité non impliqués mais très influents sur leurs équipes doivent être traités comme...", "المديرين القريبين اللي ما تدخّلوش أما عندهم تأثير كبير لازم نعاملوهم كـ..."), [L("a priority: engage them before they become opponents", "une priorité : les engager avant qu'ils deviennent opposants", "أولوية: نشركوهم قبل ما يوليو معارضين"), L("a detail: they will follow orders", "un détail : ils suivront les ordres", "تفصيل: باش يتبعو الأوامر"), L("opponents to sanction", "des opposants à sanctionner", "معارضين نعاقبوهم")], 0,
          [L("High influence + neutral = they can swing the project.", "Forte influence + neutre = ils peuvent faire basculer le projet.", "تأثير كبير + محايد = ينجمو يقلبو المشروع."), L("Ignoring them creates indirect resistance.", "Les ignorer crée une résistance indirecte.", "تجاهلهم يولّد مقاومة غير مباشرة."), L("Sanction is not a course strategy.", "La sanction n'est pas une stratégie du cours.", "العقوبة موش استراتيجية في الكورس.")], L("Engagement strategy, with priority.", "Stratégie d'engagement, en priorité.", "استراتيجية إشراك، بالأولوية.")),
        { type: "tf", q: L("In the curve explorer, a better accompaniment makes the change start later.", "Dans l'explorateur, un meilleur accompagnement fait démarrer le changement plus tard.", "في المحاكي، المرافقة الباهية تخلّي التغيير يبدا متأخّر."), answer: false, explain: L("False: recovery comes earlier and the dip is shallower.", "Faux : la remontée arrive plus tôt et le creux est moins profond.", "غالط: الطلوع يجي بكري والقاع أقلّ.") }
      ] }
    ]
  });

  /* ---------------- p07 QCM ---------------- */
  SHContent.page("conduite.m2.p07", {
    subtitle: L("15 questions on resistance and communication", "15 questions sur résistances et communication", "15 سؤال على المقاومة <bdi dir=\"ltr\">(résistances)</bdi> والتواصل"),
    blocks: [{ t: "quiz", graded: true, title: L("QCM: resistance and communication", "QCM : résistances et communication", "QCM: المقاومة والتواصل"), items: [
      q(L("Resistance to change is described as...", "La résistance au changement est décrite comme...", "مقاومة التغيير موصوفة كـ..."), [L("normal, predictable and useful", "normale, prévisible et utile", "طبيعية، متوقّعة ومفيدة"), L("abnormal and to be eliminated", "anormale et à éliminer", "موش طبيعية ولازم تتنحّى"), L("rare and unpredictable", "rare et imprévisible", "نادرة وما تتوقّعش")], 0, [L("Slide 3.", "Diapositive 3.", "السلايد 3."), L("Opposite of the course.", "Contraire au cours.", "عكس الكورس."), L("Opposite of the course.", "Contraire au cours.", "عكس الكورس.")], L("Normal, predictable, useful.", "Normale, prévisible, utile.", "طبيعية، متوقّعة، مفيدة.")),
      q(L("Which is NOT one of the four causes of slide 4?", "Laquelle n'est PAS une des quatre causes ?", "أنهو موش من الأربعة أسباب؟"), [L("Excess of information", "Excès d'information", "معلومات زايدة"), L("Fear", "Peur", "خوف"), L("Loss of control", "Perte de contrôle", "فقدان السيطرة"), L("Bad experiences", "Mauvaises expériences", "تجارب خايبة")], 0, [L("Correct.", "Exact.", "صحيح."), L("It is one.", "C'en est une.", "واحد منهم."), L("It is one.", "C'en est une.", "واحد منهم."), L("It is one.", "C'en est une.", "واحد منهم.")], L("Peur, perte de contrôle, manque de sens, mauvaises expériences.", "Peur, perte de contrôle, manque de sens, mauvaises expériences.", "خوف، فقدان السيطرة، غياب المعنى، تجارب خايبة.")),
      q(L("The most active and hidden form of resistance is...", "La forme de résistance la plus active et cachée est...", "أكثر شكل مقاومة نشيط ومخبّي هو..."), [L("sabotage", "le sabotage", "التخريب"), L("argumentation", "l'argumentation", "الجدال"), L("inertia", "l'inertie", "الجمود")], 0, [L("Yes.", "Oui.", "إيه."), L("Open and verbal.", "Ouverte et verbale.", "واضح وبالكلام."), L("Passive.", "Passive.", "سلبي.")], L("Sabotage.", "Sabotage.", "التخريب.")),
      q(L("Kübler-Ross published her work in...", "Kübler-Ross a publié ses travaux en...", "كوبلر روس نشرت خدمتها في..."), [L("1969", "1969", "1969"), L("1996", "1996", "1996"), L("1947", "1947", "1947")], 0, [L("On Death and Dying, 1969.", "On Death and Dying, 1969.", "1969."), L("That is Kotter.", "C'est Kotter.", "هذا كوتر."), L("That is Lewin's era.", "C'est l'époque de Lewin.", "هذا وقت لوين.")], L("1969.", "1969.", "1969.")),
      q(L("The bottom of the curve corresponds to...", "Le bas de la courbe correspond à...", "قاع المنحنى يتناسب مع..."), [L("sadness / depression", "tristesse / dépression", "حزن / إحباط"), L("denial", "déni", "إنكار"), L("action", "action", "فعل")], 0, [L("Yes, in phase 2.", "Oui, en phase 2.", "إيه، في المرحلة 2."), L("Denial is at the top-left.", "Le déni est en haut à gauche.", "الإنكار فوق على اليسار."), L("Action is at the end.", "L'action est à la fin.", "الفعل في الآخر.")], L("Phase 2, remise en question.", "Phase 2, remise en question.", "المرحلة 2.")),
      q(L("In phase 3 (remobilisation), the manager must...", "En phase 3 (remobilisation), le manager doit...", "في المرحلة 3، المدير لازم..."), [L("encourage", "encourager", "يشجّع <bdi dir=\"ltr\">(ENCOURAGER)</bdi>"), L("inform", "informer", "يعلم <bdi dir=\"ltr\">(INFORMER)</bdi>"), L("recognise", "reconnaître", "يعترف <bdi dir=\"ltr\">(RECONNAÎTRE)</bdi>"), L("guide", "guider", "يوجّه <bdi dir=\"ltr\">(GUIDER)</bdi>")], 0, [L("Yes.", "Oui.", "إيه."), L("Phase 1.", "Phase 1.", "المرحلة 1."), L("Phase 4.", "Phase 4.", "المرحلة 4."), L("Phase 2.", "Phase 2.", "المرحلة 2.")], L("Encourager.", "Encourager.", "يشجّع.")),
      q(L("A change announced abruptly without possibility to give one's opinion...", "Un changement annoncé brusquement sans possibilité de donner son avis...", "تغيير يتعلن فجأة بلا ما تعطي رأيك..."), [L("naturally triggers contestation", "suscite naturellement la contestation", "يولّد طبيعي الاحتجاج"), L("saves time and reduces resistance", "fait gagner du temps et réduit la résistance", "يربّح الوقت وينقّص المقاومة"), L("has no effect", "n'a aucun effet", "ما عندو حتّى تأثير")], 0, [L("Slide 7.", "Diapositive 7.", "السلايد 7."), L("The opposite.", "L'inverse.", "العكس."), L("False.", "Faux.", "غالط.")], L("Communication must be anticipated, transparent, understandable.", "Communication anticipée, transparente et compréhensible.", "تواصل مسبق، شفّاف، مفهوم.")),
      q(L("The three strategies of slide 8 are...", "Les trois stratégies de la diapositive 8 sont...", "الثلاثة استراتيجيات في السلايد 8 هوما..."), [L("active listening, giving meaning, accompanying through competence", "écoute active, donner du sens, accompagner par la compétence", "استماع نشط، نعطيو معنى، نرافقو بالكفاءة"), L("inform, guide, encourage", "informer, guider, encourager", "يعلم، يوجّه، يشجّع"), L("unfreeze, change, refreeze", "dégel, changement, regel", "ذوبان، تغيير، تجميد")], 0, [L("Yes.", "Oui.", "إيه."), L("Those are manager roles on the curve.", "Ce sont les rôles sur la courbe.", "هاذوما أدوار المنحنى."), L("That is Lewin.", "C'est Lewin.", "هذا لوين.")], L("Écoute, sens, compétence.", "Écoute, sens, compétence.", "استماع، معنى، كفاءة.")),
      q(L("The objective of participation (consultation, co-construction...) is to...", "L'objectif de la participation (consultation, co-construction...) est de...", "هدف المشاركة هو..."), [L("transform resistance into commitment", "transformer la résistance en engagement", "نحوّلو المقاومة لالتزام"), L("identify who to dismiss", "identifier qui licencier", "نلقاو شكون نطردو"), L("avoid communication", "éviter la communication", "نتجنّبو التواصل")], 0, [L("Slide 10.", "Diapositive 10.", "السلايد 10."), L("No.", "Non.", "لا."), L("No.", "Non.", "لا.")], L("Resistance into commitment.", "Résistance en engagement.", "مقاومة لالتزام.")),
      q(L("'Formations ciblées, coaching individuel, experts, simulation et essais' illustrate...", "« Formations ciblées, coaching individuel, experts, simulation et essais » illustrent...", "'تكوينات، كوتشينغ، خبراء، محاكاة' تمثّل..."), [L("accompaniment, training and support", "accompagnement, formation et soutien", "مرافقة، تكوين ومساندة"), L("the communication plan", "le plan de communication", "مخطط التواصل"), L("impact analysis", "l'analyse des impacts", "تحليل التأثيرات")], 0, [L("Slide 11.", "Diapositive 11.", "السلايد 11."), L("Plan = messages, targets, media, calendar.", "Plan = messages, cibles, supports, calendrier.", "المخطط = رسائل، أهداف، وسائل، روزنامة."), L("Impacts = skills, processes, behaviour, risks.", "Impacts = compétences, processus, comportement, risques.", "التأثيرات = كفاءات، إجراءات، سلوك، مخاطر.")], L("Accompagnement.", "Accompagnement.", "المرافقة.")),
      q(L("What does the second P of QQOQCP stand for?", "Que signifie le dernier P de QQOQCP ?", "شنوّة معنى آخر P في QQOQCP؟"), [L("Pourquoi (why)", "Pourquoi", "علاش"), L("Planning", "Planning", "تخطيط"), L("Prix", "Prix", "سوم")], 0, [L("Yes.", "Oui.", "إيه."), L("No.", "Non.", "لا."), L("No.", "Non.", "لا.")], L("Quoi, Qui, Où, Quand, Comment, Pourquoi.", "Quoi, Qui, Où, Quand, Comment, Pourquoi.", "شنوّة، شكون، وين، وقتاش، كيفاش، علاش.")),
      q(L("For opponents, the course recommends a strategy of...", "Pour les opposants, le cours recommande une stratégie de...", "للمعارضين، الكورس ينصح باستراتيجية..."), [L("containment", "contention", "احتواء <bdi dir=\"ltr\">(contention)</bdi>"), L("extension", "extension", "توسيع <bdi dir=\"ltr\">(extension)</bdi>"), L("exclusion", "exclusion", "إقصاء")], 0, [L("Understand, listen, convince when possible.", "Comprendre, écouter, convaincre quand c'est possible.", "نفهمو، نسمعو، نقنعو كي ينجم."), L("For allies.", "Pour les alliés.", "للحلفاء."), L("Not in the course.", "Pas dans le cours.", "موش في الكورس.")], L("Contention.", "Contention.", "احتواء.")),
      q(L("Listening circles make it possible to...", "Les cercles d'écoute permettent de...", "حلقات الاستماع تخلّينا..."), [L("legitimise emotions such as anger and worry", "légitimer les émotions comme la colère et l'inquiétude", "نعترفو بالمشاعر كيف الغضب والقلق"), L("evaluate employees individually", "évaluer individuellement les salariés", "نقيّمو الخدّامة واحد واحد"), L("announce sanctions", "annoncer des sanctions", "نعلنو عقوبات")], 0, [L("Slide 19.", "Diapositive 19.", "السلايد 19."), L("Not their aim.", "Pas leur but.", "موش الهدف."), L("Not their aim.", "Pas leur but.", "موش الهدف.")], L("Free speech, real fears, legitimise emotions, co-construct.", "Libérer la parole, craintes réelles, légitimer les émotions, co-construire.", "نحرّرو الكلام، المخاوف، المشاعر، البناء المشترك.")),
      q(L("Which is NOT a leadership role on slide 21?", "Lequel n'est PAS un rôle du leadership de la diapositive 21 ?", "أنهو موش دور قيادة في السلايد 21؟"), [L("Controller", "Contrôleur", "مراقب"), L("Visionary", "Visionnaire", "صاحب رؤية"), L("Coach", "Coach", "مدرّب"), L("Support", "Soutien", "سند")], 0, [L("Correct.", "Exact.", "صحيح."), L("It is one.", "C'en est un.", "واحد منهم."), L("It is one.", "C'en est un.", "واحد منهم."), L("It is one.", "C'en est un.", "واحد منهم.")], L("Visionnaire, communicant, soutien, coach.", "Visionnaire, communicant, soutien, coach.", "رؤية، تواصل، سند، تدريب.")),
      { type: "tf", q: L("Quick wins provide concrete proof that the project is moving forward.", "Les quick wins apportent des preuves concrètes que le projet avance.", "الانتصارات السريعة تعطي إثبات ملموس إلّي المشروع ماشي."), answer: true, explain: L("Slide 20.", "Diapositive 20.", "السلايد 20.") }
    ] },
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
   "id": "conduite-m2-f01",
   "q": {
    "en": "Which three adjectives describe resistance to change in the course?",
    "fr": "Quels trois adjectifs décrivent la résistance au changement dans le cours ?"
   },
   "a": {
    "en": "Normal, predictable and useful.",
    "fr": "Normale, prévisible et utile."
   }
  },
  {
   "id": "conduite-m2-f02",
   "q": {
    "en": "What are the four causes of resistance?",
    "fr": "Quelles sont les quatre causes de résistance ?"
   },
   "a": {
    "en": "Fear, loss of control, lack of meaning, bad past experiences.",
    "fr": "Peur, perte de contrôle, manque de sens, mauvaises expériences."
   }
  },
  {
   "id": "conduite-m2-f03",
   "q": {
    "en": "What are the four forms of resistance, from silence to action?",
    "fr": "Quelles sont les quatre formes de résistance, du silence à l'action ?"
   },
   "a": {
    "en": "Indifference or inertia, argumentation, revolt, sabotage.",
    "fr": "Indifférence ou inertie, argumentation, révolte, sabotage."
   }
  },
  {
   "id": "conduite-m2-f04",
   "q": {
    "en": "Why can argumentation be good news?",
    "fr": "Pourquoi l'argumentation peut-elle être une bonne nouvelle ?"
   },
   "a": {
    "en": "People who argue are still engaged and give you information. Inertia says nothing.",
    "fr": "Ceux qui argumentent sont encore engagés et vous donnent de l'information. L'inertie ne dit rien."
   }
  },
  {
   "id": "conduite-m2-f05",
   "q": {
    "en": "Kübler-Ross: the four phases?",
    "fr": "Kübler-Ross : les quatre phases ?"
   },
   "a": {
    "en": "Shock, questioning, remobilisation, commitment.",
    "fr": "Le choc, la remise en question, la remobilisation, l'engagement."
   }
  },
  {
   "id": "conduite-m2-f06",
   "q": {
    "en": "What are the manager's four roles along the curve, in order?",
    "fr": "Quels sont les quatre rôles du manager le long de la courbe, dans l'ordre ?"
   },
   "a": {
    "en": "Inform, guide, encourage, recognise.",
    "fr": "INFORMER, GUIDER, ENCOURAGER, RECONNAÎTRE."
   }
  },
  {
   "id": "conduite-m2-f07",
   "q": {
    "en": "\"All right, but only if...\": which point of the curve?",
    "fr": "« D'accord, mais seulement si... » : quel point de la courbe ?"
   },
   "a": {
    "en": "Bargaining, in phase 2 (questioning).",
    "fr": "Le marchandage, dans la phase 2 (remise en question)."
   }
  },
  {
   "id": "conduite-m2-f08",
   "q": {
    "en": "Name the five qualities of change communication.",
    "fr": "Citez les cinq qualités de la communication du changement."
   },
   "a": {
    "en": "Transparency, consistency, simplicity, repetition, feedback.",
    "fr": "Transparence, cohérence, simplicité, répétition, feedback."
   }
  },
  {
   "id": "conduite-m2-f09",
   "q": {
    "en": "Which strategy goes with allies, neutrals and opponents?",
    "fr": "Quelle stratégie pour les alliés, les neutres et les opposants ?"
   },
   "a": {
    "en": "Allies: extension. Neutrals: engagement. Opponents: contention (listen, understand, convince when possible).",
    "fr": "Alliés : extension. Neutres : engagement. Opposants : contention (écouter, comprendre, convaincre quand c'est possible)."
   }
  },
  {
   "id": "conduite-m2-f10",
   "q": {
    "en": "What does QQOQCP bring to a change project?",
    "fr": "Qu'apporte le QQOQCP à un projet de changement ?"
   },
   "a": {
    "en": "It clarifies the problem and the change: less ambiguity, so less resistance.",
    "fr": "Il clarifie le problème et le changement : moins d'ambiguïté, donc moins de résistance."
   }
  },
  {
   "id": "conduite-m2-f11",
   "q": {
    "en": "What does a communication plan contain?",
    "fr": "Que contient un plan de communication ?"
   },
   "a": {
    "en": "Key messages, targets, media and a calendar.",
    "fr": "Messages clés, cibles, supports et calendrier."
   }
  }
 ]
}]
  });

  /* ---------------- exam pages p08, p09, p10 ---------------- */
  var NOTE = { t: "callout", kind: "tip", title: L("Proposed answers", "Réponses proposées", "أجوبة مقترحة"), text: L("No official correction of the 2026 exam was published. The answers below are proposed and justified from the course.", "Aucune correction officielle de l'examen 2026 n'a été publiée. Les réponses ci-dessous sont proposées et justifiées par le cours.", "ما فمّاش تصحيح رسمي لامتحان 2026. الأجوبة لتحت مقترحة ومبرّرة من الكورس.") };

  SHContent.page("conduite.m2.p08", {
    subtitle: L("A transversal way of working that production and R&D do not want", "Un mode de travail transversal dont la production et la R&D ne veulent pas", "طريقة خدمة عرضية <bdi dir=\"ltr\">(mode de travail transversal)</bdi> ما يحبّوهاش الإنتاج والبحث"),
    blocks: [{
 "t": "callout",
 "kind": "warning",
 "title": {
  "en": "Proposed answers",
  "fr": "Réponses proposées",
  "aeb": "أجوبة مقترحة"
 },
 "text": {
  "en": "<b>No official correction of the 2026 exam was found.</b> The answers below are proposed and justified by the course.",
  "fr": "<b>Aucune correction officielle de l'examen 2026 n'a été trouvée.</b> Les réponses ci-dessous sont proposées et justifiées par le cours.",
  "aeb": "<b>ما لقيناش تصحيح رسمي لامتحان 2026.</b> الأجوبة مقترحة ومبرّرة بالكورس."
 }
},
      { t: "exercise", title: L("Case 2: BIOCARE", "Cas 2 : BIOCARE", "الحالة 2: BIOCARE"), source: L("Exam 2026, session principale, 06/01/2026, Part 2, case 2", "Examen 2026, session principale, 06/01/2026, Partie 2, cas 2", "امتحان 2026، الجزء 2، الحالة 2"), points: {
 "en": "QCM",
 "fr": "QCM"
}, scan: S + "e2026_cas2a.webp",
        statement: {
 "en": "<b>CASE 2:</b> The company <b>BIOCARE</b>, active in industrial biology, brings together production, quality and R&D teams. After several non-conformities detected during internal audits, management wants to strengthen the coordination between these departments. It decides to set up a <b>new cross-functional way of working</b>, with compulsory weekly meetings, standardised reporting and an interdepartmental coordination manager. However, the production teams consider that these new requirements slow down their work. The R&D teams, for their part, consider that their specific constraints are not taken into account. The managers are caught between management's expectations and the growing tensions in the field.<br><br><b>QUESTIONS:</b><br><b>Q5.</b> What are the <b>main stakes</b> of this change?<br>a. Improving compliance and quality<br>b. Reducing the workforce<br>c. Improving communication between departments<br>d. Automating the processes<br><br><b>Q6.</b> This change can mainly be described as:<br>a. A technical change<br>b. An organisational and managerial change<br>c. A purely cultural change<br>d. An external strategic change<br><br><b>Q7.</b> From the situation described, identify <b>two different sources of resistance</b> and link them to their origin.<br><br><b>Q8.</b> Which communication action would be the <b>most relevant upstream</b> of the project?<br>a. Present only the new rules<br>b. Explain the current problems and the expected benefits<br>c. Launch the new way of working directly<br>d. Communicate only by e-mail",
 "fr": "<b>CAS 2 :</b> La société <b>BIOCARE</b>, active dans le secteur de la biologie industrielle, regroupe des équipes de production, de qualité et de R&D. À la suite de plusieurs non-conformités détectées lors d'audits internes, la direction souhaite renforcer la coordination entre ces services. Elle décide de mettre en place un <b>nouveau mode de travail transversal</b>, avec des réunions hebdomadaires obligatoires, un reporting standardisé et un responsable de coordination interservices. Cependant, les équipes de production estiment que ces nouvelles exigences ralentissent leur travail. Les équipes R&D, de leur côté, considèrent que leurs contraintes spécifiques ne sont pas prises en compte. Les managers se retrouvent pris entre les attentes de la direction et les tensions croissantes sur le terrain.<br><br><b>QUESTIONS :</b><br><b>Q5.</b> Quels sont les <b>enjeux principaux</b> de ce changement ?<br>a. Amélioration de la conformité et de la qualité<br>b. Réduction des effectifs<br>c. Amélioration de la communication interservices<br>d. Automatisation des processus<br><br><b>Q6.</b> Ce changement peut être qualifié principalement comme :<br>a. Un changement technique<br>b. Un changement organisationnel et managérial<br>c. Un changement uniquement culturel<br>d. Un changement stratégique externe<br><br><b>Q7.</b> À partir de la situation décrite, identifiez <b>deux sources de résistance différentes</b> et associez-les à leur origine.<br><br><b>Q8.</b> Quelle action de communication serait la <b>plus pertinente en amont</b> du projet ?<br>a. Présenter uniquement les nouvelles règles<br>b. Expliquer les problèmes actuels et les bénéfices attendus<br>c. Lancer directement le nouveau mode de travail<br>d. Communiquer uniquement via e-mail"
},
        blocks: [{ t: "slide", src: S + "e2026_cas2b.webp", ref: "Examen 2026 · Cas 2 · Q8", caption: L("Question 8 as printed.", "Question 8 telle qu'imprimée.", "السؤال 8 كيف مطبوع.") }],
        hint: L("Q5: two enjeux are linked to the trigger (non-conformities, coordination). Q7: production and R&D resist for different reasons; name the cause from slide 4.", "Q5 : deux enjeux sont liés au déclencheur (non-conformités, coordination). Q7 : production et R&D résistent pour des raisons différentes ; nommez la cause de la diapositive 4.", "Q5: زوز رهانات مربوطين بالسبب (عدم المطابقة، التنسيق). Q7: الإنتاج والبحث يقاومو لأسباب مختلفة؛ سمّي السبب من السلايد 4."),
        official: false,
        solution: {
 "blocks": [
  {
   "t": "quiz",
   "title": {
    "en": "Q5, Q6, Q8: try first",
    "fr": "Q5, Q6, Q8 : essayez d'abord"
   },
   "items": [
    {
     "q": {
      "en": "Q5. What are the main stakes of this change? (letters of the statement)",
      "fr": "Q5. Quels sont les enjeux principaux de ce changement ? (lettres de l'énoncé)"
     },
     "options": [
      {
       "en": "a and c",
       "fr": "a et c"
      },
      {
       "en": "a only",
       "fr": "a seulement"
      },
      {
       "en": "b and d",
       "fr": "b et d"
      },
      {
       "en": "a, c and d",
       "fr": "a, c et d"
      }
     ],
     "answer": 0,
     "why": [
      {
       "en": "Yes: the trigger is non-conformities, the aim is better coordination.",
       "fr": "Oui : le déclencheur est la non-conformité, le but est une meilleure coordination."
      },
      {
       "en": "Coordination between departments (c) is written in the text too.",
       "fr": "La coordination entre services (c) est aussi dans le texte."
      },
      {
       "en": "No job cuts and no automation in the text.",
       "fr": "Ni suppression de postes ni automatisation dans le texte."
      },
      {
       "en": "Meetings, reporting and a coordinator are not automation.",
       "fr": "Réunions, reporting et coordinateur ne sont pas une automatisation."
      }
     ],
     "explain": {
      "en": "Proposed: a and c. Source: the case text (\"non-conformités détectées\", \"renforcer la coordination entre ces services\"); Introduction, slide 8 (an organisational change aims at a significant improvement of functioning and results).",
      "fr": "Proposé : a et c. Source : le texte du cas (« non-conformités détectées », « renforcer la coordination entre ces services ») ; Introduction, diapositive 8 (le changement organisationnel vise une amélioration significative du fonctionnement et des résultats)."
     }
    },
    {
     "q": {
      "en": "Q6. This change can mainly be described as:",
      "fr": "Q6. Ce changement peut être qualifié principalement comme :"
     },
     "options": [
      {
       "en": "a. A technical change",
       "fr": "a. Un changement technique"
      },
      {
       "en": "b. An organisational and managerial change",
       "fr": "b. Un changement organisationnel et managérial"
      },
      {
       "en": "c. A purely cultural change",
       "fr": "c. Un changement uniquement culturel"
      },
      {
       "en": "d. An external strategic change",
       "fr": "d. Un changement stratégique externe"
      }
     ],
     "answer": 1,
     "why": [
      {
       "en": "No new technology is introduced.",
       "fr": "Aucune technologie n'est introduite."
      },
      {
       "en": "Yes: new coordination, new reporting, managers in the middle.",
       "fr": "Oui : nouvelle coordination, nouveau reporting, managers au milieu."
      },
      {
       "en": "\"Uniquement\" is wrong: the rules of work change.",
       "fr": "« Uniquement » est faux : les règles de travail changent."
      },
      {
       "en": "Everything happens inside the company.",
       "fr": "Tout se passe à l'intérieur de l'entreprise."
      }
     ],
     "explain": {
      "en": "Proposed: b. Source: Introduction, slide 8 (organisational change) and slide 13 (structure: \"coordination de mécanismes\").",
      "fr": "Proposé : b. Source : Introduction, diapositive 8 (changement organisationnel) et diapositive 13 (structure : « coordination de mécanismes »)."
     }
    },
    {
     "q": {
      "en": "Q8. Which communication action would be the most relevant upstream of the project?",
      "fr": "Q8. Quelle action de communication serait la plus pertinente en amont du projet ?"
     },
     "options": [
      {
       "en": "a. Present only the new rules",
       "fr": "a. Présenter uniquement les nouvelles règles"
      },
      {
       "en": "b. Explain the current problems and the expected benefits",
       "fr": "b. Expliquer les problèmes actuels et les bénéfices attendus"
      },
      {
       "en": "c. Launch the new way of working directly",
       "fr": "c. Lancer directement le nouveau mode de travail"
      },
      {
       "en": "d. Communicate only by e-mail",
       "fr": "d. Communiquer uniquement via e-mail"
      }
     ],
     "answer": 1,
     "why": [
      {
       "en": "Rules without a reason feed the lack of meaning.",
       "fr": "Des règles sans raison nourrissent le manque de sens."
      },
      {
       "en": "Yes: this gives meaning.",
       "fr": "Oui : cela donne du sens."
      },
      {
       "en": "An abrupt start causes protest (Résistances, slide 7).",
       "fr": "Un lancement brusque suscite la contestation (Résistances, diapositive 7)."
      },
      {
       "en": "No interaction: the course prefers \"médias chauds\" (Models, slide 6).",
       "fr": "Pas d'interaction : le cours privilégie les « médias chauds » (Modèles, diapositive 6)."
      }
     ],
     "explain": {
      "en": "Proposed: b. Source: Résistances, slide 9 (\"Donner du sens (pourquoi changer ?)\") and slide 7 (early, transparent communication).",
      "fr": "Proposé : b. Source : Résistances, diapositive 9 (« Donner du sens (pourquoi changer ?) ») et diapositive 7 (communication anticipée et transparente)."
     }
    }
   ]
  },
  {
   "t": "h3",
   "text": {
    "en": "Q7. Two different sources of resistance and their origin (open question)",
    "fr": "Q7. Deux sources de résistance différentes et leur origine (question ouverte)"
   }
  },
  {
   "t": "list",
   "items": [
    {
     "en": "<b>Production teams: loss of efficiency and extra workload</b> (\"ces nouvelles exigences ralentissent leur travail\"). Origin: <b>lack of meaning</b>; the usefulness of the weekly meetings and of the reporting was not explained.",
     "fr": "<b>Équipes de production : perte d'efficacité et surcharge</b> (« ces nouvelles exigences ralentissent leur travail »). Origine : <b>manque de sens</b> ; l'utilité des réunions hebdomadaires et du reporting n'a pas été expliquée."
    },
    {
     "en": "<b>R&D teams: their specific needs are ignored</b> (\"leurs contraintes spécifiques ne sont pas prises en compte\"). Origin: <b>loss of control</b> and no consultation; a standard rule was decided without them.",
     "fr": "<b>Équipes R&D : leurs besoins propres sont ignorés</b> (« leurs contraintes spécifiques ne sont pas prises en compte »). Origine : <b>perte de contrôle</b> et absence de consultation ; une règle standard a été décidée sans elles."
    },
    {
     "en": "Also valid: the managers, caught between management and the field.",
     "fr": "Aussi valable : les managers, pris entre la direction et le terrain."
    }
   ]
  },
  {
   "t": "p",
   "text": {
    "en": "<b>Source:</b> Résistances, slide 4 (fear, loss of control, lack of meaning, bad experiences) and slide 10 (consultation, co-construction).",
    "fr": "<b>Source :</b> Résistances, diapositive 4 (peur, perte de contrôle, manque de sens, mauvaises expériences) et diapositive 10 (consultation, co-construction)."
   }
  }
 ]
} }
    ]
  });

  SHContent.page("conduite.m2.p09", {
    subtitle: L("A regulatory change in 6 months, imposed fast, with no communication strategy", "Un changement réglementaire en 6 mois, imposé vite, sans stratégie de communication", "تغيير قانوني <bdi dir=\"ltr\">(changement réglementaire)</bdi> في 6 شهور، مفروض بسرعة، بلا استراتيجية تواصل <bdi dir=\"ltr\">(stratégie de communication)</bdi>"),
    blocks: [{
 "t": "callout",
 "kind": "warning",
 "title": {
  "en": "Proposed answers",
  "fr": "Réponses proposées",
  "aeb": "أجوبة مقترحة"
 },
 "text": {
  "en": "<b>No official correction of the 2026 exam was found.</b> The answers below are proposed and justified by the course.",
  "fr": "<b>Aucune correction officielle de l'examen 2026 n'a été trouvée.</b> Les réponses ci-dessous sont proposées et justifiées par le cours.",
  "aeb": "<b>ما لقيناش تصحيح رسمي لامتحان 2026.</b> الأجوبة مقترحة ومبرّرة بالكورس."
 }
},
      { t: "exercise", title: L("Case 3: SERVINORD", "Cas 3 : SERVINORD", "الحالة 3: SERVINORD"), source: L("Exam 2026, session principale, 06/01/2026, Part 2, case 3", "Examen 2026, session principale, 06/01/2026, Partie 2, cas 3", "امتحان 2026، الجزء 2، الحالة 3"), points: {
 "en": "QCM",
 "fr": "QCM"
}, scan: S + "e2026_cas3.webp",
        statement: {
 "en": "<b>CASE 3:</b> The company <b>SERVINORD</b>, specialised in business services, must comply with a new regulation within 6 months. This regulation requires a modification of the internal procedures and a stronger traceability of the activities. Management wants to go fast and imposes a tight schedule. The managers express a lack of visibility on the steps of the project. The employees fear an increase in workload without additional means. No formal communication strategy has been defined yet.<br><br><b>Q9.</b> What is the <b>main risk</b> if the change is carried out without support?<br>a. A budget overrun only<br>b. A lack of buy-in from the actors and a failure of the project<br>c. A too fast improvement of performance<br>d. A temporary drop in productivity with no lasting impact<br><br><b>Q10.</b> Which actors must be <b>mobilised first</b> to secure the implementation<br>a. General management<br>b. Operational managers<br>c. Customers<br>d. Suppliers<br><br><b>Q11.</b> Propose <b>two concrete actions</b> that make it easier to accept the change in this context.",
 "fr": "<b>CAS 3 :</b> L'entreprise <b>SERVINORD</b>, spécialisée dans les services aux entreprises, doit se conformer à une nouvelle réglementation dans un délai de 6 mois. Cette réglementation impose une modification des procédures internes et un renforcement de la traçabilité des activités. La direction souhaite aller vite et impose un calendrier serré. Les managers expriment un manque de visibilité sur les étapes du projet. Les salariés craignent une augmentation de la charge de travail sans moyens supplémentaires. Aucune stratégie de communication formalisée n'a encore été définie.<br><br><b>Q9.</b> Quel est le <b>risque principal</b> si le changement est mené sans accompagnement ?<br>a. Un dépassement budgétaire uniquement<br>b. Une non-adhésion des acteurs et un échec du projet<br>c. Une amélioration trop rapide des performances<br>d. Une baisse temporaire de productivité sans impact durable<br><br><b>Q10.</b> Quels acteurs doivent être <b>prioritairement mobilisés</b> pour sécuriser la mise en œuvre<br>a. Direction générale<br>b. Managers opérationnels<br>c. Clients<br>d. Fournisseurs<br><br><b>Q11.</b> Proposez <b>deux actions concrètes</b> permettant de faciliter l'acceptation du changement dans ce contexte."
},
        hint: L("Q9: 'sans accompagnement' points to slide 9 of the intro. Q10: who carries the project and who relays it? Q11: think QQOQCP, communication plan, training, pilot group.", "Q9 : « sans accompagnement » renvoie à la diapositive 9 de l'introduction. Q10 : qui porte le projet et qui le relaie ? Q11 : pensez QQOQCP, plan de communication, formation, groupe pilote.", "Q9: 'بلا مرافقة' ترجّعك للسلايد 9 في المقدّمة. Q10: شكون يحمل المشروع وشكون ينقلو؟ Q11: فكّر في QQOQCP، مخطط تواصل، تكوين، مجموعة تجريبية."),
        official: false,
        solution: {
 "blocks": [
  {
   "t": "quiz",
   "title": {
    "en": "Q9 and Q10",
    "fr": "Q9 et Q10"
   },
   "items": [
    {
     "q": {
      "en": "Q9. What is the main risk if the change is carried out without support?",
      "fr": "Q9. Quel est le risque principal si le changement est mené sans accompagnement ?"
     },
     "options": [
      {
       "en": "a. A budget overrun only",
       "fr": "a. Un dépassement budgétaire uniquement"
      },
      {
       "en": "b. A lack of buy-in from the actors and a failure of the project",
       "fr": "b. Une non-adhésion des acteurs et un échec du projet"
      },
      {
       "en": "c. A too fast improvement of performance",
       "fr": "c. Une amélioration trop rapide des performances"
      },
      {
       "en": "d. A temporary drop in productivity with no lasting impact",
       "fr": "d. Une baisse temporaire de productivité sans impact durable"
      }
     ],
     "answer": 1,
     "why": [
      {
       "en": "\"Uniquement\": the human risk is forgotten.",
       "fr": "« Uniquement » : le risque humain est oublié."
      },
      {
       "en": "Yes: first failure factor of the course.",
       "fr": "Oui : premier facteur d'échec du cours."
      },
      {
       "en": "This is not a risk.",
       "fr": "Ce n'est pas un risque."
      },
      {
       "en": "It plays down a risk that is lasting.",
       "fr": "Cela minimise un risque qui est durable."
      }
     ],
     "explain": {
      "en": "Proposed: b. Source: Résistances, slide 2 (\"70% des projets échouent faute d'accompagnement\"); Introduction, slide 16 (first factor: \"Non adhésion des principaux acteurs\").",
      "fr": "Proposé : b. Source : Résistances, diapositive 2 (« 70% des projets échouent faute d'accompagnement ») ; Introduction, diapositive 16 (premier facteur : « Non adhésion des principaux acteurs »)."
     }
    },
    {
     "q": {
      "en": "Q10. Which actors must be mobilised first to secure the implementation? (letters of the statement)",
      "fr": "Q10. Quels acteurs doivent être prioritairement mobilisés pour sécuriser la mise en œuvre ? (lettres de l'énoncé)"
     },
     "options": [
      {
       "en": "a and b",
       "fr": "a et b"
      },
      {
       "en": "a only",
       "fr": "a seulement"
      },
      {
       "en": "b only",
       "fr": "b seulement"
      },
      {
       "en": "c and d",
       "fr": "c et d"
      }
     ],
     "answer": 0,
     "why": [
      {
       "en": "Yes: the sponsor who sets the calendar and the managers who relay it.",
       "fr": "Oui : le sponsor qui fixe le calendrier et les managers qui le relaient."
      },
      {
       "en": "Without the managers, nothing reaches the field.",
       "fr": "Sans les managers, rien n'arrive au terrain."
      },
      {
       "en": "Management decides the means and the schedule.",
       "fr": "La direction décide des moyens et du calendrier."
      },
      {
       "en": "Customers and suppliers do not apply the internal procedures.",
       "fr": "Clients et fournisseurs n'appliquent pas les procédures internes."
      }
     ],
     "explain": {
      "en": "Proposed: a and b. Source: Les modèles de changement, slide 7 (success needs the mobilisation of managers); Résistances, slide 21 (role of leadership).",
      "fr": "Proposé : a et b. Source : Les modèles de changement, diapositive 7 (la réussite passe par la mobilisation des managers) ; Résistances, diapositive 21 (rôle du leadership)."
     }
    }
   ]
  },
  {
   "t": "h3",
   "text": {
    "en": "Q11. Two concrete actions (open question)",
    "fr": "Q11. Deux actions concrètes (question ouverte)"
   }
  },
  {
   "t": "list",
   "items": [
    {
     "en": "<b>Build and launch a formal communication plan</b> (key messages, targets, media, calendar): why the regulation applies, the steps month by month for the managers, open answers about the workload.",
     "fr": "<b>Construire et lancer un plan de communication formalisé</b> (messages clés, cibles, supports, calendrier) : pourquoi la réglementation s'impose, les étapes mois par mois pour les managers, des réponses franches sur la charge de travail."
    },
    {
     "en": "<b>Train and test with a pilot group</b>: short targeted training on the new procedures, a pilot team first, then the other teams; review the workload with them and adapt the means.",
     "fr": "<b>Former et tester avec un groupe pilote</b> : formations courtes et ciblées sur les nouvelles procédures, une équipe pilote d'abord, puis les autres ; revoir la charge avec elles et adapter les moyens."
    }
   ]
  },
  {
   "t": "p",
   "text": {
    "en": "<b>Source:</b> Résistances, slides 9 (clear calendar, answer worries), 18 (communication plan), 10 (pilot groups) and 11 (targeted training).",
    "fr": "<b>Source :</b> Résistances, diapositives 9 (calendrier clair, répondre aux inquiétudes), 18 (plan de communication), 10 (groupes pilotes) et 11 (formations ciblées)."
   }
  }
 ]
} }
    ]
  });

  SHContent.page("conduite.m2.p10", {
    subtitle: L("A merger of two cultures in less than a year", "La fusion de deux cultures en moins d'un an", "اندماج <bdi dir=\"ltr\">(fusion)</bdi> زوز ثقافات في أقلّ من عام"),
    blocks: [{
 "t": "callout",
 "kind": "warning",
 "title": {
  "en": "Proposed answers",
  "fr": "Réponses proposées",
  "aeb": "أجوبة مقترحة"
 },
 "text": {
  "en": "<b>No official correction of the 2026 exam was found.</b> The answers below are proposed and justified by the course. Q20 is debatable: see the explanation.",
  "fr": "<b>Aucune correction officielle de l'examen 2026 n'a été trouvée.</b> Les réponses ci-dessous sont proposées et justifiées par le cours. Q20 est discutable : voir l'explication.",
  "aeb": "<b>ما لقيناش تصحيح رسمي لامتحان 2026.</b> الأجوبة مقترحة ومبرّرة بالكورس. السؤال Q20 فيه نقاش: شوف الشرح."
 }
},
      {
 "t": "callout",
 "kind": "warning",
 "title": {
  "en": "Quality of the scan",
  "fr": "Qualité du scan",
  "aeb": "نوعية السكان"
 },
 "text": {
  "en": "A fold of the sheet hides a few letters (for example \"eng[agé]\", \"[maj]eures\"). The restored letters are in square brackets. The end of option d of Q18 is hidden by the fold: only \"Un changement technologiq\" can be read.",
  "fr": "Un pli de la feuille masque quelques lettres (par exemple « eng[agé] », « [maj]eures »). Les lettres rétablies sont entre crochets. La fin de l'option d de Q18 est cachée par le pli : on lit seulement « Un changement technologiq ».",
  "aeb": "طيّة في الورقة تغطّي شويّة حروف. الحروف اللي رجّعناهم بين معقّفين. آخر الاختيار d متاع Q18 مغطّي بالطيّة."
 }
},
      { t: "exercise", title: L("Case 5: SYNERGIA", "Cas 5 : SYNERGIA", "الحالة 5: SYNERGIA"), source: L("Exam 2026, session principale, 06/01/2026, Part 2, case 5", "Examen 2026, session principale, 06/01/2026, Partie 2, cas 5", "امتحان 2026، الجزء 2، الحالة 5"), points: {
 "en": "QCM",
 "fr": "QCM"
}, scan: S + "e2026_cas5a.webp",
        statement: {
 "en": "<b>CASE 5:</b> The <b>SYNERGIA</b> group, a player in the services sector (2 000 employees), has recently carried out the <b>merger of two entities</b>:<ul><li><b>SYNERGIA Conseil</b>, historically oriented towards expertise, with strong autonomy of the consultants and a strong culture of individual results;</li><li><b>SYNERGIA Solutions</b>, more structured, with formalised processes, hierarchical management and a reporting culture.</li></ul>The merger was decided quickly to answer a market opportunity. On the operational side, the teams are now grouped under one management, with a stated objective of <b>pooling skills</b>, optimising costs and harmonising practices. However, several difficulties appear in the first months:<ul><li>misunderstandings about ways of working and priorities,</li><li>mutual distrust between the teams from the two former entities,</li><li>middle managers caught between management's demands and internal tensions,</li><li>a rising turnover rate among some key profiles.</li></ul>Management wants to \"create a common culture\" in less than a year, without calling the performance objectives into question.<br><br><b>Q18.</b> The change under way in this case can mainly be described as:<br>a. An incremental change (small steps)<br>b. A strategic and cultural change<br>c. A purely structural change<br>d. A technological change [illegible in the scan]<br><br><b>Q19.</b> What are the 2 <b>major sources of resistance</b> in this context?<br>a. The loss of identity landmarks<br>b. The insufficiency of the digital tools<br>c. The conflict of values and practices<br>d. The regulatory overload<br><br><b>Q20.</b> Which actor(s) present(s) the <b>highest risk of indirect resistance</b>?<br>a. General management<br>b. The senior consultants<br>c. The middle managers<br>d. The HR teams<br><br><b>Q21.</b> The resistance observed is mainly:<br>a. Technical resistance<br>b. Human resistance<br>c. Cultural resistance<br>d. Cyclical resistance (= linked to the current context)<br><br><b>Q22.</b> Which action would be the <b>most relevant in the short term</b> to limit tensions?<br>a. Impose identical procedures on everybody<br>b. Clarify the merger project and its collective benefits<br>c. Sanction non-cooperative behaviour<br>d. Postpone the organisational decisions<br><br><b>Q23.</b> Which message must be carried first to the teams?<br>a. \"The old cultures must disappear\"<br>b. \"The merger aims to combine the strengths of the two entities\"<br>c. \"Financial objectives come before methods\"<br>d. \"The current practices are inefficient\"<br><br><b>Q24.</b> What is the main risk if the cultural dimension is underestimated?<br>a. A simple slowdown of the project<br>b. A lasting loss of commitment and key skills<br>c. A one-off increase in costs<br>d. Increased administrative complexity",
 "fr": "<b>CAS 5 :</b> Le groupe <b>SYNERGIA</b>, acteur du secteur des services (2 000 salariés), a récemment procédé à la <b>fusion de deux entités</b> :<ul><li><b>SYNERGIA Conseil</b>, historiquement orientée expertise, autonomie forte des consultants et forte culture du résultat individuel ;</li><li><b>SYNERGIA Solutions</b>, davantage structurée, avec des processus formalisés, un management hiérarchique et une culture du reporting.</li></ul>La fusion [a] été décidée rapidement pour répondre à une opportunité de marché. Sur le plan opérationnel, les équipes sont désormais regroupées sous une même direction, avec un objectif affiché de <b>mutualisation des compétences</b>, d'optimisation des coûts et d'harmonisation des pratiques. Cependant, plusieurs difficultés apparaissent dès les premiers mois :<ul><li>des incompréhensions sur les modes de travail et les priorités,</li><li>une défiance réciproque entre les équipes issues des deux anciennes entités,</li><li>des managers intermédiaires pris entre les exigences de la direction et les tensions internes,</li><li>un taux de turnover en hausse chez certains profils clés.</li></ul>La direction souhaite « créer une culture commune » en moins d'un an, sans remettre en cause les objectifs de performance.<br><br><b>Q18.</b> Le changement eng[agé] dans ce cas peut être qualifié principalement comme :<br>a. Un changement incrément[al] (à petit pas)<br>b. Un changement stratégiq[ue] et culturel<br>c. Un changement uniqueme[nt s]tructurel<br>d. Un changement technologiq[ue] [illisible sur le scan]<br><br><b>Q19.</b> Quelles sont les 2 <b>sources [maj]eures de résistance</b> dans ce contexte ?<br>a. La perte de repères identitaires<br>b. L'insuffisance des outils numériq[ues]<br>c. Le conflit de valeurs et de pratique[s]<br>d. La surcharge réglementaire<br><br><b>Q20.</b> Quel(s) acteur(s) présente(nt) le <b>plus fort risque de résistance indirecte</b> ?<br>a. La direction générale<br>b. Les consultants seniors<br>c. Les managers intermédiaires<br>d. Les équipes RH<br><br><b>Q21.</b> Les résistances observées relèvent principalement de :<br>a. Résistances techniques<br>b. Résistances humaines<br>c. Résistances culturelles<br>d. Résistances conjoncturelles (=liées au contexte actuelle)<br><br><b>Q22.</b> Quelle action serait la <b>plus pertinente à court terme</b> pour limiter les tensions ?<br>a. Imposer des procédures identiques à tous<br>b. Clarifier le projet de fusion et ses bénéfices collectifs<br>c. Sanctionner les comportements non coopératifs<br>d. Reporter les décisions organisationnelles<br><br><b>Q23.</b> Quel message doit être prioritairement porté auprès des équipes ?<br>a. « Les anciennes cultures doivent disparaître »<br>b. « La fusion vise à combiner les forces des deux entités »<br>c. « Les objectifs financiers priment sur les méthodes »<br>d. « Les pratiques actuelles sont inefficaces »<br><br><b>Q24.</b> Quel est le risque principal si la dimension culturelle est sous-estimée ?<br>a. Un simple ralentissement du projet<br>b. Une perte durable d'engagement et de compétences clés<br>c. Une augmentation ponctuelle des coûts<br>d. Une complexité administrative accrue"
},
        blocks: [{ t: "slide", src: S + "e2026_cas5b.webp", ref: "Examen 2026 · Cas 5 · Q20 à Q24", caption: L("Questions 20 to 24 as printed.", "Questions 20 à 24 telles qu'imprimées.", "الأسئلة 20 لـ 24 كيف مطبوعين.") }],
        hint: L("Two cultures (autonomy and individual results versus process and hierarchy) plus a fast merger: think identity, values, and the managers in the middle.", "Deux cultures (autonomie et résultat individuel contre processus et hiérarchie) plus une fusion rapide : pensez identité, valeurs, et managers pris entre deux.", "زوز ثقافات (استقلالية ونتيجة فردية مقابل إجراءات وتراتبية) واندماج سريع: فكّر في الهوية، القيم، والمديرين في الوسط."),
        official: false,
        solution: { blocks: [
          {
 "t": "quiz",
 "title": {
  "en": "Q18 to Q24: proposed answers",
  "fr": "Q18 à Q24 : réponses proposées"
 },
 "items": [
  {
   "q": {
    "en": "Q18. The change under way in this case can mainly be described as:",
    "fr": "Q18. Le changement eng[agé] dans ce cas peut être qualifié principalement comme :"
   },
   "options": [
    {
     "en": "a. An incremental change (small steps)",
     "fr": "a. Un changement incrémental (à petit pas)"
    },
    {
     "en": "b. A strategic and cultural change",
     "fr": "b. Un changement stratégique et culturel"
    },
    {
     "en": "c. A purely structural change",
     "fr": "c. Un changement uniquement structurel"
    },
    {
     "en": "d. A technological change [illegible in the scan]",
     "fr": "d. Un changement technologiq[ue] [illisible sur le scan]"
    }
   ],
   "answer": 1,
   "why": [
    {
     "en": "A merger decided quickly is not a small step.",
     "fr": "Une fusion décidée rapidement n'est pas un petit pas."
    },
    {
     "en": "Yes: market opportunity (strategy) and \"créer une culture commune\" (culture).",
     "fr": "Oui : opportunité de marché (stratégie) et « créer une culture commune » (culture)."
    },
    {
     "en": "The structure changes, but \"uniquement\" leaves the culture out.",
     "fr": "La structure change, mais « uniquement » exclut la culture."
    },
    {
     "en": "No technology in the case.",
     "fr": "Aucune technologie dans le cas."
    }
   ],
   "explain": {
    "en": "Proposed: b. Source: Introduction, slide 5 (factors Strategy and Culture) and slide 7 (change of culture).",
    "fr": "Proposé : b. Source : Introduction, diapositive 5 (facteurs Stratégie et Culture) et diapositive 7 (changement de culture)."
   }
  },
  {
   "q": {
    "en": "Q19. What are the 2 major sources of resistance in this context? (letters of the statement)",
    "fr": "Q19. Quelles sont les 2 sources majeures de résistance dans ce contexte ? (lettres de l'énoncé)"
   },
   "options": [
    {
     "en": "a and c",
     "fr": "a et c"
    },
    {
     "en": "a and b",
     "fr": "a et b"
    },
    {
     "en": "c and d",
     "fr": "c et d"
    },
    {
     "en": "b and d",
     "fr": "b et d"
    }
   ],
   "answer": 0,
   "why": [
    {
     "en": "Yes: two identities and two sets of values collide.",
     "fr": "Oui : deux identités et deux systèmes de valeurs s'opposent."
    },
    {
     "en": "No digital tool is mentioned.",
     "fr": "Aucun outil numérique n'est mentionné."
    },
    {
     "en": "No regulation is mentioned.",
     "fr": "Aucune réglementation n'est mentionnée."
    },
    {
     "en": "Neither is in the text.",
     "fr": "Aucun des deux n'est dans le texte."
    }
   ],
   "explain": {
    "en": "Proposed: a and c. Source: the text (individual results and autonomy against hierarchy and reporting; \"défiance réciproque\"); Introduction, slide 5 (Culture: \"modification des valeurs de l'entreprise\").",
    "fr": "Proposé : a et c. Source : le texte (résultat individuel et autonomie contre hiérarchie et reporting ; « défiance réciproque ») ; Introduction, diapositive 5 (Culture : « modification des valeurs de l'entreprise »)."
   }
  },
  {
   "q": {
    "en": "Q20. Which actor(s) present(s) the highest risk of indirect resistance?",
    "fr": "Q20. Quel(s) acteur(s) présente(nt) le plus fort risque de résistance indirecte ?"
   },
   "options": [
    {
     "en": "a. General management",
     "fr": "a. La direction générale"
    },
    {
     "en": "b. The senior consultants",
     "fr": "b. Les consultants seniors"
    },
    {
     "en": "c. The middle managers",
     "fr": "c. Les managers intermédiaires"
    },
    {
     "en": "d. The HR teams",
     "fr": "d. Les équipes RH"
    }
   ],
   "answer": 2,
   "why": [
    {
     "en": "It decided the merger.",
     "fr": "Elle a décidé la fusion."
    },
    {
     "en": "Can be defended: they lose autonomy. But the text does not name them.",
     "fr": "Défendable : ils perdent de l'autonomie. Mais le texte ne les cite pas."
    },
    {
     "en": "Proposed: \"pris entre les exigences de la direction et les tensions internes\", they can slow down or filter the change without open opposition.",
     "fr": "Proposé : « pris entre les exigences de la direction et les tensions internes », ils peuvent freiner ou filtrer le changement sans opposition ouverte."
    },
    {
     "en": "Not mentioned.",
     "fr": "Non mentionnées."
    }
   ],
   "explain": {
    "en": "Proposed: c. The course does not define \"résistance indirecte\"; the closest idea is inertia (Résistances, slide 6). No source excludes b, and the question allows several answers.",
    "fr": "Proposé : c. Le cours ne définit pas la « résistance indirecte » ; l'idée la plus proche est l'inertie (Résistances, diapositive 6). Aucune source n'exclut b, et la question admet plusieurs réponses."
   }
  },
  {
   "q": {
    "en": "Q21. The resistance observed is mainly: (letters of the statement)",
    "fr": "Q21. Les résistances observées relèvent principalement de : (lettres de l'énoncé)"
   },
   "options": [
    {
     "en": "b and c",
     "fr": "b et c"
    },
    {
     "en": "a only",
     "fr": "a seulement"
    },
    {
     "en": "d only",
     "fr": "d seulement"
    },
    {
     "en": "a and d",
     "fr": "a et d"
    }
   ],
   "answer": 0,
   "why": [
    {
     "en": "Yes: distrust and departures (human), two cultures (cultural).",
     "fr": "Oui : défiance et départs (humain), deux cultures (culturel)."
    },
    {
     "en": "Nothing technical in the text.",
     "fr": "Rien de technique dans le texte."
    },
    {
     "en": "The cause is the meeting of two cultures, not the economic moment.",
     "fr": "La cause est la rencontre de deux cultures, pas la conjoncture."
    },
    {
     "en": "Neither is described.",
     "fr": "Aucune des deux n'est décrite."
    }
   ],
   "explain": {
    "en": "Proposed: b and c. Source: the text; Résistances, slides 2 and 4 (human factor, fear, loss of control); Introduction, slide 7 (change of culture).",
    "fr": "Proposé : b et c. Source : le texte ; Résistances, diapositives 2 et 4 (facteur humain, peur, perte de contrôle) ; Introduction, diapositive 7 (changement de culture)."
   }
  },
  {
   "q": {
    "en": "Q22. Which action would be the most relevant in the short term to limit tensions?",
    "fr": "Q22. Quelle action serait la plus pertinente à court terme pour limiter les tensions ?"
   },
   "options": [
    {
     "en": "a. Impose identical procedures on everybody",
     "fr": "a. Imposer des procédures identiques à tous"
    },
    {
     "en": "b. Clarify the merger project and its collective benefits",
     "fr": "b. Clarifier le projet de fusion et ses bénéfices collectifs"
    },
    {
     "en": "c. Sanction non-cooperative behaviour",
     "fr": "c. Sanctionner les comportements non coopératifs"
    },
    {
     "en": "d. Postpone the organisational decisions",
     "fr": "d. Reporter les décisions organisationnelles"
    }
   ],
   "answer": 1,
   "why": [
    {
     "en": "Imposing feeds distrust.",
     "fr": "Imposer nourrit la défiance."
    },
    {
     "en": "Yes: give meaning, reduce uncertainty.",
     "fr": "Oui : donner du sens, réduire l'incertitude."
    },
    {
     "en": "The course advises listening first.",
     "fr": "Le cours conseille d'abord l'écoute."
    },
    {
     "en": "Waiting increases uncertainty.",
     "fr": "Attendre augmente l'incertitude."
    }
   ],
   "explain": {
    "en": "Proposed: b. Source: Résistances, slides 8 and 9 (give meaning, clarify the real impacts); Introduction, slide 11 (management reduces the \"zones d'incertitudes\").",
    "fr": "Proposé : b. Source : Résistances, diapositives 8 et 9 (donner du sens, clarifier les impacts réels) ; Introduction, diapositive 11 (le management réduit les « zones d'incertitudes »)."
   }
  },
  {
   "q": {
    "en": "Q23. Which message must be carried first to the teams?",
    "fr": "Q23. Quel message doit être prioritairement porté auprès des équipes ?"
   },
   "options": [
    {
     "en": "a. \"The old cultures must disappear\"",
     "fr": "a. « Les anciennes cultures doivent disparaître »"
    },
    {
     "en": "b. \"The merger aims to combine the strengths of the two entities\"",
     "fr": "b. « La fusion vise à combiner les forces des deux entités »"
    },
    {
     "en": "c. \"Financial objectives come before methods\"",
     "fr": "c. « Les objectifs financiers priment sur les méthodes »"
    },
    {
     "en": "d. \"The current practices are inefficient\"",
     "fr": "d. « Les pratiques actuelles sont inefficaces »"
    }
   ],
   "answer": 1,
   "why": [
    {
     "en": "It attacks both identities.",
     "fr": "Cela attaque les deux identités."
    },
    {
     "en": "Yes: it respects both sides and gives a common goal.",
     "fr": "Oui : respecte les deux côtés et donne un but commun."
    },
    {
     "en": "No meaning for the people.",
     "fr": "Aucun sens pour les personnes."
    },
    {
     "en": "It belittles their work.",
     "fr": "Cela dévalorise leur travail."
    }
   ],
   "explain": {
    "en": "Proposed: b. Source: Résistances, slide 9 (give meaning); Chapter 4 La démarche (2024-25), slide 20 (\"Recentrer sur un objectif commun\").",
    "fr": "Proposé : b. Source : Résistances, diapositive 9 (donner du sens) ; chapitre 4 La démarche (2024-25), diapositive 20 (« Recentrer sur un objectif commun »)."
   }
  },
  {
   "q": {
    "en": "Q24. What is the main risk if the cultural dimension is underestimated?",
    "fr": "Q24. Quel est le risque principal si la dimension culturelle est sous-estimée ?"
   },
   "options": [
    {
     "en": "a. A simple slowdown of the project",
     "fr": "a. Un simple ralentissement du projet"
    },
    {
     "en": "b. A lasting loss of commitment and key skills",
     "fr": "b. Une perte durable d'engagement et de compétences clés"
    },
    {
     "en": "c. A one-off increase in costs",
     "fr": "c. Une augmentation ponctuelle des coûts"
    },
    {
     "en": "d. Increased administrative complexity",
     "fr": "d. Une complexité administrative accrue"
    }
   ],
   "answer": 1,
   "why": [
    {
     "en": "\"Simple\" plays it down.",
     "fr": "« Simple » le minimise."
    },
    {
     "en": "Yes: turnover of key profiles is already rising.",
     "fr": "Oui : le turnover des profils clés augmente déjà."
    },
    {
     "en": "\"Ponctuelle\" plays it down.",
     "fr": "« Ponctuelle » le minimise."
    },
    {
     "en": "Secondary.",
     "fr": "Secondaire."
    }
   ],
   "explain": {
    "en": "Proposed: b. Source: the text (\"turnover en hausse chez certains profils clés\"); Chapter 3 Gérer le changement (2024-25), slide 14 (integrating the change in the company culture is a success criterion).",
    "fr": "Proposé : b. Source : le texte (« turnover en hausse chez certains profils clés ») ; chapitre 3 Gérer le changement (2024-25), diapositive 14 (l'intégration dans la culture d'entreprise est un critère de réussite)."
   }
  }
 ]
},
          { t: "callout", kind: "tip", title: L("Pattern to remember", "Schéma à retenir", "قاعدة تحفظها"), text: L("In 2026 MCQs, options with <b>uniquement</b>, <b>simple</b>, <b>ponctuelle</b>, <b>imposer</b>, <b>sanctionner</b> or <b>reporter</b> are almost always wrong: they contradict the course's logic (complete view, accompaniment, meaning).", "Dans les QCM 2026, les options avec <b>uniquement</b>, <b>simple</b>, <b>ponctuelle</b>, <b>imposer</b>, <b>sanctionner</b> ou <b>reporter</b> sont presque toujours fausses : elles contredisent la logique du cours (vision complète, accompagnement, sens).", "في QCM 2026، الخيارات اللي فيها <b>uniquement</b> ولّا <b>simple</b> ولّا <b>ponctuelle</b> ولّا <b>imposer</b> ولّا <b>sanctionner</b> ولّا <b>reporter</b> تقريبا ديما غالطة: تعاكس منطق الكورس.") }
        ] } }
    ]
  });
})();
