/* conduite - m4 Le diagnostic et la démarche CREER, examens 2022-2025, TD dérapage, Tourisk, Danone */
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
  var vidLadder = (function () {
    var K = VK, C = K.C, tx = K.tx, bx = K.bx, ar = K.ar, rc = K.rc;
    return K.video({ en: "From the request to the real objective: n, n+1, n+2", fr: "De la demande à l'objectif réel : n, n+1, n+2", aeb: "من الطلب للهدف الحقيقي" }, [
      ["A customer walks into a shop and says: I want a drill. The seller can simply sell the drill. Or he can ask one question: why?", "Un client entre dans un magasin et dit : je veux une perceuse. Le vendeur peut lui vendre la perceuse. Ou il peut lui poser une question : pourquoi ?", "حريف يدخل لحانوت ويقول: نحب مثقاب. البيّاع ينجّم يبيعلو المثقاب وبرّا. وإلّا ينجّم يسألو سؤال واحد: علاش؟"],
      ["To make a hole in the wall. And why this hole? To put up a shelf for his books. The drill was only the first step of a staircase.", "Pour faire un trou dans le mur. Et pourquoi ce trou ? Pour poser une étagère et ranger ses livres. La perceuse n'était que la première marche d'un escalier.", "باش يعمل ثقبة في الحيط. وعلاش الثقبة؟ باش يركّب رفّ ويحط كتبو. المثقاب كان مجرّد الدرجة الأولى من سلّوم."],
      ["In change management, the first step is called n: it is the request, in the words of the person who asks. Ask why, and you climb to n plus one, the real objective. Why again, and here is n plus two, the final stake.", "En conduite du changement, la première marche s'appelle n : c'est la demande, avec les mots du demandeur. On demande pourquoi, et on monte à n plus un, l'objectif réel. Encore pourquoi, et voici n plus deux, l'enjeu final.", "في قيادة التغيير <bdi dir=\"ltr\">(conduite du changement)</bdi>، الدرجة الأولى إسمها n: هي الطلب، بكلام صاحب الطلب. تسأل علاش، تطلع لـ n زايد واحد، الهدف الحقيقي. تعاود تسأل علاش، توصل لـ n زايد اثنين، الرهان الأخير."],
      ["Take the refinery exercise. A project director says: train my team in communication techniques. This is n. It is what he asks for, not yet what he needs.", "Prenons le travail dirigé de la raffinerie. Un directeur de projet demande : formez mon équipe aux techniques de communication. C'est n. C'est ce qu'il demande, pas encore ce dont il a besoin.", "ناخذوا تمرين المصفاة. مدير مشروع <bdi dir=\"ltr\">(directeur de projet)</bdi> يطلب: كوّنولي فريقي في تقنيات التواصل <bdi dir=\"ltr\">(techniques de communication)</bdi>. هذا n. هذا إلّي يطلب فيه، مازال موش إلّي يستحقّو."],
      ["Why this training? Because his project manager does not keep him informed, and the supplier is in conflict with them. The real objective, n plus one, is better coordination.", "Pourquoi cette formation ? Parce que son chef de projet ne l'informe pas, et que le fournisseur est en conflit avec eux. L'objectif réel, n plus un, est une meilleure coordination.", "علاش التكوين هذا؟ على خاطر رئيس المشروع <bdi dir=\"ltr\">(chef de projet)</bdi> ما يعلموش، والمزوّد <bdi dir=\"ltr\">(fournisseur)</bdi> داخل معاهم في خلاف. الهدف الحقيقي، n زايد واحد، هو تنسيق <bdi dir=\"ltr\">(coordination)</bdi> أحسن."],
      ["And why better coordination? The project is one month late, and some budgets have gone over by thirty to fifty percent. The stake, n plus two, is to deliver on time and on budget.", "Et pourquoi mieux se coordonner ? Le projet a un mois de retard, et des budgets ont dépassé de trente à cinquante pour cent. L'enjeu, n plus deux, est de livrer dans les délais et les coûts.", "وعلاش ننسّقوا خير؟ المشروع متأخّر بشهر، وفمّا ميزانيات فاتت بثلاثين حتّى لخمسين في المية. الرهان <bdi dir=\"ltr\">(enjeu)</bdi>، n زايد اثنين، هو نسلّموا في الوقت وبالكلفة المتفق عليها."],
      ["To check, walk down with the question how. How do we meet the deadline? By coordinating. How do we coordinate? By training, perhaps, but also with a seminar that brings all the actors together.", "Pour vérifier, redescendez avec la question comment. Comment tenir les délais ? En se coordonnant. Comment se coordonner ? Par une formation, peut-être, mais aussi par un séminaire avec tous les acteurs.", "باش تثبّت، اهبط بالسؤال كيفاش. كيفاش نحترموا الوقت؟ بالتنسيق. كيفاش ننسّقوا؟ بتكوين، بالك، أما زادة بسيمينار يجمع الأطراف <bdi dir=\"ltr\">(acteurs)</bdi> الكل."],
      ["The exam trap: stopping at n, and proposing a nice training course. The strategy must aim at n plus one. And the expected result must be visible, for example one meeting a week with everybody present.", "Le piège à l'examen : s'arrêter à n, et proposer une belle formation. La stratégie doit viser n plus un. Et le résultat attendu doit se voir, par exemple une réunion par semaine avec tout le monde présent.", "الفخ في الامتحان: تاقف في n، وتقترح تكوين مزيان. الاستراتيجية <bdi dir=\"ltr\">(stratégie)</bdi> يلزمها تستهدف n زايد واحد. والنتيجة المنتظرة <bdi dir=\"ltr\">(résultat attendu)</bdi> يلزمها تتشاف، مثلا اجتماع كل جمعة والناس الكل حاضرة."],
      ["The request is only a way in. Ask why to climb, ask how to come down, and work on the middle step.", "La demande n'est qu'une porte d'entrée. Demandez pourquoi pour monter, comment pour descendre, et travaillez sur la marche du milieu.", "الطلب <bdi dir=\"ltr\">(demande)</bdi> مجرّد باب تدخل منّو. اسأل علاش باش تطلع، كيفاش باش تهبط، واخدم على الدرجة إلّي في الوسط."]
    ], function (i, t, on) {
      var s = "", X = [40, 290, 540], Y = [330, 230, 130], cc = [C.n, C.g, C.b];
      var shop = [t("Drill", "Perceuse", "مثقاب"), t("Hole", "Trou", "ثقبة"), t("Shelf", "Étagère", "رفّ")];
      var ref = [[t("Train the", "Former", "تكوين"), t("team", "l'équipe", "الفريق")], [t("Better", "Mieux se", "تنسيق"), t("coordination", "coordonner", "أحسن")], [t("On time,", "Délais et", "الوقت"), t("on budget", "coûts tenus", "والكلفة")]];
      var nm = ["n", "n + 1", "n + 2"], sub = [t("request", "demande", "الطلب"), t("real objective", "objectif réel", "الهدف الحقيقي"), t("final stake", "enjeu final", "الرهان الأخير")];
      for (var k = 0; k < 3; k++) {
        var first = k === 0 ? 0 : 1; if (i < first) continue;
        var g = rc(X[k], Y[k], 220, 420 - Y[k], cc[k], { rx: 6 });
        s += k ? on(1, g, (k - 1) * 1.6) : g;
        if (i >= 2) s += on(2, tx(X[k] + 110, Y[k] + 38, nm[k], { b: 1, fs: 28, f: "#FFFFFF" }) + tx(X[k] + 110, Y[k] + 66, sub[k], { fs: 19, f: "#FFFFFF" }), k * 2);
        var it = i < 3 ? bx(X[k] + 40, Y[k] - 58, 140, 46, "#FFFFFF", shop[k], { st: cc[k] }) : bx(X[k] + 20, Y[k] - 72, 180, 60, "#FFFFFF", ref[k], { st: cc[k], fs: 19 });
        if (i < 3) s += k ? on(1, it, 0.4 + (k - 1) * 1.6) : it;
        else if (i >= 3 + k) s += on(3 + k, it);
      }
      if (i === 0) s += K.pu(tx(400, 210, t("Why?", "Pourquoi ?", "علاش؟"), { b: 1, fs: 44, f: C.r }));
      var why = t("why?", "pourquoi ?", "علاش؟"), how = t("how?", "comment ?", "كيفاش؟");
      if (i >= 1) {
        var hi = function (n) { return i === n ? "flow" : ""; };
        if (i < 4 || i >= 4) s += on(1, ar(90, 232, 262, 142, C.r, 5, { cls: i === 1 || i === 2 || i === 4 || i === 8 ? "flow" : "" }) + tx(120, 176, why, { b: 1, f: C.r, fs: 20 }), 0.6);
        s += on(1, ar(345, 128, 515, 40, C.r, 5, { cls: i === 1 || i === 2 || i === 5 || i === 8 ? "flow" : "" }) + tx(372, 74, why, { b: 1, f: C.r, fs: 20 }), 2.2);
      }
      if (i === 5) s += K.ap(bx(20, 24, 260, 72, "#FCE9DD", [t("1 month late", "1 mois de retard", "شهر تأخير"), t("+30 to +50 %", "+30 à +50 %", "30 - 50 %")], { st: C.r }), 1);
      if (i === 8) s += rc(284, 146, 232, 280, "none", { st: C.o, sw: 6 });
      if (i === 6 || i === 8) s += K.ap([525, 275].map(function (x) { return K.ln(x + 70, 384, x - 58, 384, "#FFFFFF", 13) + ar(x + 70, 384, x - 66, 384, C.k, 6) + K.mv(K.ci(x + 66, 384, 7, C.y, { st: C.k, sw: 2 }), "M0,0 L-112,0", 1.6) + bx(x - 62, 326, 124, 38, "#FFFFFF", how, { st: C.k, fs: 20 }); }).join(""), 0.3);
      if (i === 6) s += K.ap(bx(20, 24, 260, 60, "#FFFFFF", t("Seminar with all actors", "Séminaire avec tous", "سيمينار مع الكل"), { st: C.g }), 3);
      if (i === 7) s += K.pu(rc(284, 146, 232, 280, "none", { st: C.g, sw: 6 })) + K.pa("M60,346 L240,404 M240,346 L60,404", null, { st: C.r, sw: 7 }) + K.ap(bx(20, 24, 230, 68, "#FFFFFF", [t("1 meeting a week,", "1 réunion par semaine,", "اجتماع كل جمعة،"), t("everybody present", "tous présents", "الناس الكل حاضرة")], { st: C.g }), 2);
      return s;
    });
  })();
  var vidActors = (function () {
    var K = VK, C = K.C, tx = K.tx, bx = K.bx, ar = K.ar, ln = K.ln;
    return K.video({ en: "Draw the actors and see the block", fr: "Dessiner les acteurs pour voir le blocage", aeb: "ارسم الفاعلين باش تشوف وين واحلة" }, [
      ["A workshop manager proposes changes, and nothing moves. He tells his story for an hour. How can you see, in one look, where it is stuck?", "Un chef d'atelier propose des changements, et rien n'avance. Il raconte son histoire pendant une heure. Comment voir, d'un seul coup d'œil, où cela bloque ?", "رئيس ورشة يقترح تغييرات، وشيء ما يتقدّم. يحكي حكايتو ساعة كاملة. كيفاش تشوف، في غزرة وحدة، وين واحلة؟"],
      ["Draw the actors. The person who asks goes in the middle. Then the hierarchy, from top to bottom: the director, the production director. Then the groups: mechanics, young workers, the union.", "On dessine les acteurs. Celui qui demande se place au milieu. Puis la hiérarchie, de haut en bas : le directeur, le directeur de production. Puis les groupes : les mécaniciens, les jeunes, le syndicat.", "نرسموا الفاعلين <bdi dir=\"ltr\">(acteurs)</bdi>. صاحب الطلب في الوسط. من بعد السلّم الإداري <bdi dir=\"ltr\">(hiérarchie)</bdi>، من فوق للوطة: المدير، مدير الإنتاج. ومن بعد المجموعات: الميكانيكيّة، الشبّان، النقابة."],
      ["Next, the relations. A green line when information flows. The director talks to the production director, who talks to the workshop manager. The young workers support him.", "Ensuite, les relations. Un trait vert quand l'information circule. Le directeur parle au directeur de production, qui parle au chef d'atelier. Les jeunes, eux, soutiennent le chef.", "من بعد، العلاقات <bdi dir=\"ltr\">(relations)</bdi>. خط أخضر كي المعلومة تمشي. المدير يحكي مع مدير الإنتاج، وهو يحكي مع رئيس الورشة. والشبّان يساندوا الرئيس."],
      ["A red line means conflict. Here, the experienced mechanics oppose the workshop manager. In this reading of the course example, this is where the tension starts.", "Un trait rouge veut dire conflit. Ici, les mécaniciens expérimentés s'opposent au chef d'atelier. Dans cette lecture de l'exemple du cours, c'est là que naît la tension.", "الخط الأحمر معناها خلاف <bdi dir=\"ltr\">(conflit)</bdi>. لهنا، الميكانيكيّة إلّي عندهم خبرة ضد رئيس الورشة. في القراية هذي متاع مثال الدرس، من هنا يبدا التوتّر."],
      ["Now look at who pushes from behind. The union backs the mechanics, and it puts pressure on the production director. So the conflict climbs above the workshop manager.", "Regardez maintenant qui pousse derrière. Le syndicat appuie les mécaniciens, et il fait pression sur le directeur de production. Le conflit remonte donc au-dessus du chef d'atelier.", "توّة أغزر شكون يدفع من التالي. النقابة تساند الميكانيكيّة، وتضغط على مدير الإنتاج. يعني الخلاف <bdi dir=\"ltr\">(conflit)</bdi> يطلع فوق رئيس الورشة."],
      ["And one line is missing. The director never talks directly to the workshop manager. All the information goes through one person, the very one who is under pressure.", "Et il y a un trait qui manque. Le directeur ne parle jamais directement au chef d'atelier. Toute l'information passe par une seule personne, justement celle qui subit la pression.", "وفمّا خط ناقص. المدير عمرو ما يحكي ديراكت مع رئيس الورشة. المعلومة الكل تتعدّى من شخص واحد، وهو بيدو إلّي تحت الضغط."],
      ["This drawing is a photograph: it shows the relations at one moment. The course calls it synchronic. A film, with steps through time, would be a diachronic model.", "Ce dessin est une photographie : il montre les relations à un moment donné. Le cours dit synchronique. Un film, avec des étapes dans le temps, serait un modèle diachronique.", "الرسم هذا تصويرة: يورّي العلاقات <bdi dir=\"ltr\">(relations)</bdi> في لحظة معيّنة. الدرس يسمّيه synchronique. أما فيلم، بمراحل في الوقت، يولّي نموذج diachronique."],
      ["The exam trap: a drawing without a legend and without a comment. Add one sentence: the manager is caught between the mechanics and a hierarchy under pressure. That sentence is what shows you understood.", "Le piège à l'examen : un dessin sans légende et sans commentaire. Ajoutez une phrase : le chef est pris entre les mécaniciens et une hiérarchie sous pression. C'est elle qui montre que vous avez compris.", "الفخ في الامتحان: رسم بلا مفتاح <bdi dir=\"ltr\">(légende)</bdi> وبلا تعليق <bdi dir=\"ltr\">(commentaire)</bdi>. زيد جملة: رئيس الورشة محصور بين الميكانيكيّة وإدارة <bdi dir=\"ltr\">(hiérarchie)</bdi> تحت الضغط. الجملة هذي هي إلّي تبيّن إلّي فهمت."],
      ["Actors, relations, a legend, a comment. If the reader sees the block in ten seconds, your model is good.", "Des acteurs, des relations, une légende, un commentaire. Si le lecteur voit le blocage en dix secondes, votre modèle est bon.", "فاعلين <bdi dir=\"ltr\">(acteurs)</bdi>، علاقات <bdi dir=\"ltr\">(relations)</bdi>، مفتاح <bdi dir=\"ltr\">(légende)</bdi>، وتعليق <bdi dir=\"ltr\">(commentaire)</bdi>. كان إلّي يقرا يشوف وين واحلة في عشرة ثواني، النموذج <bdi dir=\"ltr\">(modèle)</bdi> متاعك باهي."]
    ], function (i, t, on) {
      var s = "", x0 = i === 0;
      var cf = i >= 6 ? "" : "flow";
      if (i === 6) s += K.rc(14, 12, 772, 372, "#FFFFFF", { st: C.k, sw: 5, rx: 8 });
      /* links under the boxes */
      if (i >= 2) s += on(2, ar(400, 72, 400, 104, C.g, 5) + ar(400, 158, 400, 202, C.g, 5) + ar(530, 326, 462, 262, C.g, 5), 0.6);
      if (i >= 3) s += on(3, ln(268, 326, 338, 262, C.r, 7) + K.pa("M288,286 l16,8 l-6,10 l18,8", null, { st: "#F7F9FC", sw: 3 }), 0.3);
      if (i >= 4) s += on(4, ar(108, 262, 136, 324, C.o, 5, { cls: cf }) + ar(188, 214, 312, 146, C.o, 5, { cls: cf }), 0.6);
      if (i >= 5) s += on(5, K.pa("M488,44 C640,60 640,220 492,232", null, { st: C.n, sw: 4, d: "4 10" }) + tx(612, 140, "?", { b: 1, fs: 34, f: C.r }), 0.4);
      s += (i === 7 || i === 8 ? K.pu(bx(312, 206, 176, 54, C.k, t("Workshop mgr", "Chef d'atelier", "رئيس الورشة"))) : bx(312, 206, 176, 54, C.k, t("Workshop mgr", "Chef d'atelier", "رئيس الورشة")));
      if (x0) s += K.pu(tx(400, 150, "?", { fs: 90, b: 1, f: C.r })) + [0, 1, 2, 3].map(function (k) { return K.mv(K.ci(400, 268, 7, C.l), "M0,0 L" + [-260, 260, -120, 140][k] + "," + [110, 100, 140, 130][k], 2.2 + k * 0.4); }).join("");
      if (i >= 1) {
        s += on(1, bx(312, 20, 176, 50, C.b, t("Director", "Directeur", "المدير")), 1.4) + on(1, bx(312, 106, 176, 50, C.b, t("Production dir.", "Dir. production", "مدير الإنتاج")), 2.2);
        s += on(1, bx(120, 326, 176, 50, C.p, t("Mechanics", "Mécaniciens", "الميكانيكيّة"), { tc: C.k }), 3) + on(1, bx(504, 326, 176, 50, C.s, t("Young workers", "Jeunes", "الشبّان")), 3.6) + on(1, bx(30, 212, 160, 50, C.o, t("Union", "Syndicat", "النقابة"), { tc: C.k }), 4.2);
      }
      if (i === 2) s += K.mv(K.ci(400, 72, 7, C.g, { st: "#FFFFFF", sw: 2 }), "M0,0 L0,130", 1.8);
      if (i === 4) s += K.mv(K.ci(188, 214, 8, C.r), "M0,0 L124,-68", 1.6);
      if (i === 5) s += K.pu(K.rc(304, 98, 192, 66, "none", { st: C.r, sw: 5 }));
      if (i >= 2) {
        s += on(2, ln(60, 418, 100, 418, C.g, 5) + tx(110, 424, t("works", "circule", "تمشي"), { a: "start" }));
        if (i >= 3) s += on(3, ln(230, 418, 270, 418, C.r, 7) + tx(280, 424, t("conflict", "conflit", "خلاف"), { a: "start" }));
        if (i >= 4) s += on(4, ln(400, 418, 440, 418, C.o, 5) + tx(450, 424, t("pressure", "pression", "ضغط"), { a: "start" }));
        if (i >= 5) s += on(5, ln(570, 418, 610, 418, C.n, 4, { d: "4 10" }) + tx(620, 424, t("nothing", "rien", "ما فمّاش"), { a: "start" }));
      }
      if (i === 6) s += K.ap(tx(680, 60, t("PHOTO", "PHOTO", "تصويرة"), { b: 1, fs: 26 }), 0.5);
      if (i === 7) s += K.pu(K.rc(46, 396, 660, 42, "none", { st: C.g, sw: 4 })) + K.ap(bx(566, 214, 218, 82, "#FFFFFF", [t("caught between", "pris entre", "محصور بين"), t("two pressures", "deux pressions", "زوز ضغوطات")], { st: C.g }), 2);
      return s;
    });
  })();
  var L = function (en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; };
  var B = function (s) { return '<bdi dir="ltr">(' + s + ')</bdi>'; };
  var S = "assets/img/exams/conduite/", G = "assets/img/gen/conduite/";
  var SD = function (n, cap) { return { t: "slide", src: S + "arch_diag_p" + (n < 10 ? "0" : "") + n + ".webp", ref: "Conduite (2024-25) · Chap. 2 Le diagnostic · Slide " + n, caption: cap }; };
  var SM = function (n, cap) { return { t: "slide", src: S + "arch_dem_p" + (n < 10 ? "0" : "") + n + ".webp", ref: "Conduite (2024-25) · Chap. 4 La démarche du changement · Slide " + n, caption: cap }; };
  var SC = function (file, n, cap, what) { return { t: "slide", src: S + file, ref: "Conduite (2024-25) · " + what + " · Slide " + n, caption: cap }; };
  var FIG = function (file, cap) { return { t: "figure", src: S + file, caption: cap, credit: L("Original document (scan)", "Document original (scan)", "الوثيقة الأصلية (سكان)") }; };
  var CHK = L("Check yourself", "Vérifiez-vous", "ثبّت روحك");
  var INTU = L("Intuition", "Intuition", "باش تفهم");
  function q(qq, opts, a, why, ex) { return { q: qq, options: opts, answer: a, why: why, explain: ex || why[a] }; }
  function F(s) { return L(s, s, s); }

  /* actor graph: nodes {id,x,y,label,c}, edges [a,b,kind,twoWay] kind: ok | bad | none | weak */
  function graph(id, w, h, nodes, edges) {
    var map = {}, i, s = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + id + '"><defs>' +
      '<marker id="' + id + 'a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#444"/></marker></defs>';
    for (i = 0; i < nodes.length; i++) map[nodes[i].id] = nodes[i];
    var col = { ok: "#009E73", bad: "#D55E00", none: "#999", weak: "#0072B2" };
    var dash = { ok: "", bad: "", none: ' stroke-dasharray="6 5"', weak: ' stroke-dasharray="2 4"' };
    for (i = 0; i < edges.length; i++) {
      var a = map[edges[i][0]], b = map[edges[i][1]], k = edges[i][2];
      var dx = b.x - a.x, dy = b.y - a.y, hw = 66, hh = 24;
      var t = Math.min(dx ? hw / Math.abs(dx) : 9, dy ? hh / Math.abs(dy) : 9);
      var x1 = a.x + dx * t, y1 = a.y + dy * t, x2 = b.x - dx * t, y2 = b.y - dy * t;
      s += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + col[k] + '" stroke-width="3"' + dash[k] +
        ' marker-end="url(#' + id + 'a)"' + (edges[i][3] ? ' marker-start="url(#' + id + 'a)"' : '') + '/>';
    }
    for (i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      s += '<rect x="' + (n.x - 62) + '" y="' + (n.y - 21) + '" width="124" height="42" rx="10" fill="' + (n.c || "#CC79A7") + '"/>' +
        '<text x="' + n.x + '" y="' + (n.y + 5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">' + n.label + '</text>';
    }
    s += '<g font-size="11" fill="#333"><line x1="10" y1="' + (h - 14) + '" x2="40" y2="' + (h - 14) + '" stroke="#009E73" stroke-width="3"/><text x="46" y="' + (h - 10) + '">relation qui fonctionne</text>' +
      '<line x1="190" y1="' + (h - 14) + '" x2="220" y2="' + (h - 14) + '" stroke="#D55E00" stroke-width="3"/><text x="226" y="' + (h - 10) + '">conflit / blocage</text>' +
      '<line x1="345" y1="' + (h - 14) + '" x2="375" y2="' + (h - 14) + '" stroke="#999" stroke-width="3" stroke-dasharray="6 5"/><text x="381" y="' + (h - 10) + '">pas de communication</text>' +
      '<line x1="520" y1="' + (h - 14) + '" x2="550" y2="' + (h - 14) + '" stroke="#0072B2" stroke-width="3" stroke-dasharray="2 4"/><text x="556" y="' + (h - 10) + '">influence faible</text></g></svg>';
    return s;
  }

  var INSTR = "Appliquez les différentes étapes de la conduite du changement à savoir : 1. le cadrage de la demande. 2. la modélisation des acteurs du système. 3. la réflexion stratégique. 4. les actions à engager. Veuillez répondre sur la feuille de réponses à cet effet NB: Avant de répondre, lisez le texte attentivement. : Répondez brièvement, clairement et avec précision. : Soignez votre présentation et votre écriture, elles seront prises en compte.";
  var CADHEAD = [L("Rubric", "Rubrique", "الرّبريك"), L("Proposed answer", "Réponse proposée", "الجواب المقترح")];

  /* ---------------- p01 story ---------------- */
  SHContent.page("conduite.m4.p01", {
    subtitle: L("Every final exam since 2022 asks the same four questions. This module teaches them.", "Chaque examen final depuis 2022 pose les mêmes quatre questions. Ce module vous les apprend.", "كل امتحان من 2022 يطرح نفس الأربعة أسئلة. الموديل هذا يعلّمهملك."),
    blocks: [
      { t: "hero", src: "assets/img/schem/conduite/m4_hero.svg", title: L("The consultant's method", "La méthode du consultant", "منهجية المستشار"), text: L("A company calls you in. Before any solution: listen, frame, map, then act.", "Une entreprise vous appelle. Avant toute solution : écouter, cadrer, cartographier, puis agir.", "شركة تعيّطلك. قبل أيّ حلّ: اسمع، أطّر <bdi dir=\"ltr\">(cadrer)</bdi>، ارسم الخريطة <bdi dir=\"ltr\">(cartographier)</bdi>، ومن بعد اعمل.") },
      { t: "comic", panels: [
        { who: "youssef", say: L("I opened the 2025 exam. One long story about a merger and then four lines: framing, modelling, strategy, actions. Twenty points. Where do I even start?", "J'ai ouvert l'examen 2025. Une longue histoire de fusion puis quatre lignes : cadrage, modélisation, stratégie, actions. Vingt points. Je commence par où ?", "حلّيت امتحان 2025. حكاية طويلة على اندماج <bdi dir=\"ltr\">(fusion)</bdi> ومن بعد أربعة سطور: تأطير <bdi dir=\"ltr\">(cadrage)</bdi>، نمذجة <bdi dir=\"ltr\">(modélisation)</bdi>، استراتيجية <bdi dir=\"ltr\">(stratégie)</bdi>، أفعال <bdi dir=\"ltr\">(actions)</bdi>. عشرين نقطة. نبدا منين؟") },
        { who: "karim", say: L("Like a doctor. A patient says 'give me antibiotics'. A good doctor does not obey: he asks where it hurts, since when, what was already tried. That is the framing.", "Comme un médecin. Un patient dit « donnez-moi des antibiotiques ». Un bon médecin n'obéit pas : il demande où ça fait mal, depuis quand, ce qui a déjà été essayé. C'est le cadrage.", "كيما الطبيب. المريض يقلّو 'اعطيني دوا'. الطبيب الباهي ما يطيعش: يسأل وين يوجعك، من وقتاش، شنوّة جرّبت. هذا هو التأطير <bdi dir=\"ltr\">(cadrage)</bdi>.") },
        { who: "youssef", say: L("And the modelling?", "Et la modélisation ?", "والنمذجة <bdi dir=\"ltr\">(modélisation)</bdi>؟") },
        { who: "karim", say: L("The X-ray: who talks to whom, who blocks whom. Then the strategy is the treatment plan, and the actions are the first doses. The 2022, 2024 and 2025 exams all used this exact grid, with 8 or 9 points on the framing alone.", "La radio : qui parle à qui, qui bloque qui. Ensuite la stratégie est le plan de traitement, et les actions sont les premières doses. Les examens 2022, 2024 et 2025 ont tous utilisé exactement cette grille, avec 8 ou 9 points rien que sur le cadrage.", "الراديو: شكون يحكي مع شكون، شكون يبلوكي شكون. الاستراتيجية <bdi dir=\"ltr\">(stratégie)</bdi> هي خطّة العلاج والأفعال <bdi dir=\"ltr\">(actions)</bdi> هوما أوّل دوا. امتحانات 2022 و 2024 و 2025 الكلّ استعملو نفس الشبكة، و 8 ولّا 9 نقاط على التأطير <bdi dir=\"ltr\">(cadrage)</bdi> وحدو.") },
        { who: "youssef", say: L("So if I master the framing, I already have almost half the exam.", "Donc si je maîtrise le cadrage, j'ai déjà presque la moitié de l'examen.", "يعني كان نتقن التأطير <bdi dir=\"ltr\">(cadrage)</bdi>، عندي تقريب نصّ الامتحان.") },
        { who: "karim", say: L("Exactly. And we will train on four real exams and three TDs with the teacher's own corrections.", "Exactement. Et on va s'entraîner sur quatre vrais examens et trois TD avec les corrections de l'enseignante elle-même.", "بالضبط. وباش نتدرّبو على أربعة امتحانات حقيقية وثلاثة TD بتصحيحات الأستاذة بيدها.") }
      ] },
      { t: "table", head: [L("Exam", "Examen", "الامتحان"), L("Framing", "Cadrage", "التأطير <bdi dir=\"ltr\">(Cadrage)</bdi>"), L("Modelling", "Modélisation", "النمذجة <bdi dir=\"ltr\">(Modélisation)</bdi>"), L("Strategy", "Stratégie", "الاستراتيجية <bdi dir=\"ltr\">(Stratégie)</bdi>"), L("Actions", "Actions", "الأفعال <bdi dir=\"ltr\">(Actions)</bdi>")], rows: [
        [F("2022 (LEGO)"), F("8"), F("4"), F("4"), F("4")],
        [F("2024 (Total)"), F("9"), F("4"), F("4"), F("3")],
        [F("2025 (Veolia Transdev)"), F("9"), F("4"), F("4"), F("3")]
      ], caption: L("Points per question in the last three main sessions. In 2024 and 2025 the barème reads 9/4/4/3 with a note '2 pour l'énoncé / 2 pour les réponses' (presentation counts).", "Points par question sur les trois dernières sessions principales. En 2024 et 2025 le barème est 9/4/4/3 avec la mention « 2 pour l'énoncé / 2 pour les réponses » (la présentation compte).", "النقاط على كل سؤال في آخر ثلاثة دورات رئيسية. في 2024 و 2025 السلّم 9/4/4/3 والتقديم يتحسب.") },
      SM(8, L("The systemic approach CREER: Cadrer, Représenter, Élaborer, Engager, and the transversal step Réguler.", "La démarche systémique CREER : Cadrer, Représenter, Élaborer, Engager, et l'étape transversale Réguler.", "المنهجية النظامية " + B("CREER") + ": نأطّرو، نمثّلو، نبنيو، نطلقو، ونعدّلو على طول.")),
      {
 "t": "svg",
 "svg": {
  "en": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 370\" role=\"img\" aria-label=\"The request is the tip\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"370\" rx=\"14\" fill=\"#F7F9FC\"/><rect x=\"0\" y=\"120\" width=\"800\" height=\"250\" rx=\"0\" fill=\"#CFE6F5\"/><line x1=\"0\" y1=\"120\" x2=\"800\" y2=\"120\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"14 8\"/><path d=\"M250,120 L310,40 L372,64 L420,120 Z\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M190,120 L480,120 L520,220 L440,320 L300,340 L170,240 Z\" fill=\"#8EC7E8\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"335\" y=\"104\" font-size=\"19\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">request</text><text x=\"338\" y=\"190\" font-size=\"28\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">n + 1</text><text x=\"338\" y=\"222\" font-size=\"19\" text-anchor=\"middle\" fill=\"#1B2430\">the real need</text><text x=\"338\" y=\"275\" font-size=\"28\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">n + 2</text><text x=\"338\" y=\"304\" font-size=\"19\" text-anchor=\"middle\" fill=\"#1B2430\">the final purpose</text><text x=\"520\" y=\"82\" font-size=\"18\" text-anchor=\"start\" fill=\"#1B2430\" font-weight=\"700\">objective n: what they ask for</text><rect x=\"560\" y=\"180\" width=\"216\" height=\"96\" rx=\"10\" fill=\"#1B2430\"/><text x=\"668\" y=\"223.1\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">the consultant asks</text><text x=\"668\" y=\"245.6\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\">why?</text><line x1=\"556\" y1=\"215\" x2=\"527.5\" y2=\"205.3\" stroke=\"#1B2430\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"512,200 530.4,196.8 524.6,213.8\" fill=\"#1B2430\"/><line x1=\"556\" y1=\"250\" x2=\"484.9\" y2=\"283.1\" stroke=\"#1B2430\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"470,290 481.1,274.9 488.7,291.2\" fill=\"#1B2430\"/></svg>",
  "fr": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 370\" role=\"img\" aria-label=\"La demande est la partie visible\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"370\" rx=\"14\" fill=\"#F7F9FC\"/><rect x=\"0\" y=\"120\" width=\"800\" height=\"250\" rx=\"0\" fill=\"#CFE6F5\"/><line x1=\"0\" y1=\"120\" x2=\"800\" y2=\"120\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"14 8\"/><path d=\"M250,120 L310,40 L372,64 L420,120 Z\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M190,120 L480,120 L520,220 L440,320 L300,340 L170,240 Z\" fill=\"#8EC7E8\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"335\" y=\"104\" font-size=\"19\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">demande</text><text x=\"338\" y=\"190\" font-size=\"28\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">n + 1</text><text x=\"338\" y=\"222\" font-size=\"19\" text-anchor=\"middle\" fill=\"#1B2430\">le vrai besoin</text><text x=\"338\" y=\"275\" font-size=\"28\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">n + 2</text><text x=\"338\" y=\"304\" font-size=\"19\" text-anchor=\"middle\" fill=\"#1B2430\">la finalité</text><text x=\"520\" y=\"82\" font-size=\"18\" text-anchor=\"start\" fill=\"#1B2430\" font-weight=\"700\">objectif n : ce qu'on demande</text><rect x=\"560\" y=\"180\" width=\"216\" height=\"96\" rx=\"10\" fill=\"#1B2430\"/><text x=\"668\" y=\"223.1\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">le consultant demande</text><text x=\"668\" y=\"245.6\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\">pourquoi ?</text><line x1=\"556\" y1=\"215\" x2=\"527.5\" y2=\"205.3\" stroke=\"#1B2430\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"512,200 530.4,196.8 524.6,213.8\" fill=\"#1B2430\"/><line x1=\"556\" y1=\"250\" x2=\"484.9\" y2=\"283.1\" stroke=\"#1B2430\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"470,290 481.1,274.9 488.7,291.2\" fill=\"#1B2430\"/></svg>",
  "aeb": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 370\" role=\"img\" aria-label=\"الطلب هو الجزء الظاهر\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"370\" rx=\"14\" fill=\"#F7F9FC\"/><rect x=\"0\" y=\"120\" width=\"800\" height=\"250\" rx=\"0\" fill=\"#CFE6F5\"/><line x1=\"0\" y1=\"120\" x2=\"800\" y2=\"120\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"14 8\"/><path d=\"M250,120 L310,40 L372,64 L420,120 Z\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M190,120 L480,120 L520,220 L440,320 L300,340 L170,240 Z\" fill=\"#8EC7E8\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"335\" y=\"104\" font-size=\"19\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">الطلب</text><text x=\"338\" y=\"190\" font-size=\"28\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">n + 1</text><text x=\"338\" y=\"222\" font-size=\"19\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">الحاجة الحقيقية</text><text x=\"338\" y=\"275\" font-size=\"28\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">n + 2</text><text x=\"338\" y=\"304\" font-size=\"19\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">الغاية</text><text x=\"520\" y=\"82\" font-size=\"18\" text-anchor=\"end\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">الهدف n: شنوّة طلبو</text><rect x=\"560\" y=\"180\" width=\"216\" height=\"96\" rx=\"10\" fill=\"#1B2430\"/><text x=\"668\" y=\"223.1\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">المستشار يسأل</text><text x=\"668\" y=\"245.6\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\">علاش؟</text><line x1=\"556\" y1=\"215\" x2=\"527.5\" y2=\"205.3\" stroke=\"#1B2430\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"512,200 530.4,196.8 524.6,213.8\" fill=\"#1B2430\"/><line x1=\"556\" y1=\"250\" x2=\"484.9\" y2=\"283.1\" stroke=\"#1B2430\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"470,290 481.1,274.9 488.7,291.2\" fill=\"#1B2430\"/></svg>"
 },
 "caption": {
  "en": "Listen before proposing: the request (objective n) is the visible part. Asking why brings out objective n+1, then n+2.",
  "fr": "Écouter avant de proposer : la demande (objectif n) est la partie visible. Demander pourquoi fait apparaître l'objectif n+1, puis n+2.",
  "aeb": "نسمعو قبل ما نقترحو: الطلب (الهدف <bdi dir=\"ltr\">(objectif)</bdi> n) هو الجزء الظاهر. كي نسألو علاش يظهر الهدف n+1 ومن بعد n+2."
 }
},
      { t: "callout", kind: "tip", title: L("How this module is built", "Comment ce module est construit", "كيفاش الموديل هذا مبني"), text: L("Pages 2 and 3: the diagnostic (chapter 2). Pages 4 to 6: the démarche and CREER (chapter 4). Page 7: a graded QCM. Pages 8 to 11: the past exams with proposed answers. Pages 12 to 14: three TDs with the teacher's official corrections, the best model of what she expects.", "Pages 2 et 3 : le diagnostic (chapitre 2). Pages 4 à 6 : la démarche et CREER (chapitre 4). Page 7 : un QCM noté. Pages 8 à 11 : les examens passés avec réponses proposées. Pages 12 à 14 : trois TD avec les corrections officielles de l'enseignante, le meilleur modèle de ce qu'elle attend.", "الصفحات 2 و 3: التشخيص. الصفحات 4 حتّى 6: المنهجية و " + B("CREER") + ". الصفحة 7: QCM بالنقاط. الصفحات 8 حتّى 11: الامتحانات القديمة بأجوبة مقترحة. الصفحات 12 حتّى 14: ثلاثة TD بالتصحيح الرسمي متاع الأستاذة.") }
    ]
  });

  /* ---------------- p02 diagnostic ---------------- */
  var svgEnv = '<svg viewBox="0 0 640 300" role="img" aria-label="diagnostic"><g text-anchor="middle">' +
    '<rect x="10" y="10" width="620" height="280" rx="20" fill="#E8F4FB" stroke="#56B4E9" stroke-width="2"/><text x="320" y="36" font-size="15" font-weight="700" fill="#0072B2">MACRO-ENVIRONNEMENT : PESTEL</text>' +
    '<text x="320" y="56" font-size="12" fill="#0072B2">Politique · Économique · Social · Technologique · Écologique · Légal</text>' +
    '<rect x="70" y="72" width="500" height="200" rx="18" fill="#FBEFF5" stroke="#CC79A7" stroke-width="2"/><text x="320" y="96" font-size="14" font-weight="700" fill="#8E3B6B">MICRO-ENVIRONNEMENT</text>' +
    '<text x="320" y="114" font-size="11" fill="#8E3B6B">concurrence · nouveaux entrants · clients · fournisseurs · substituts · État</text>' +
    '<rect x="170" y="130" width="300" height="125" rx="16" fill="#CC79A7"/><text x="320" y="156" font-size="14" font-weight="700" fill="#fff">L\'ENTREPRISE (interne)</text>' +
    '<text x="320" y="180" font-size="12" fill="#fff">ressources matérielles · immatérielles</text><text x="320" y="198" font-size="12" fill="#fff">financières · humaines</text>' +
    '<text x="320" y="226" font-size="12" fill="#fff">résultats actuels vs attendus = écarts</text></g></svg>';
  SHContent.page("conduite.m4.p02", {
    subtitle: L("Understand before changing: the diagnostic answers 'why change?'", "Comprendre avant de changer : le diagnostic répond à « pourquoi changer ? »", "نفهمو قبل ما نبدّلو: التشخيص <bdi dir=\"ltr\">(diagnostic)</bdi> يجاوب على 'علاش نبدّلو؟'"),
    blocks: [
      { t: "h2", text: L("1. The simple idea", "1. L'idée simple", "1. الفكرة الساهلة") },
      { t: "p", text: L("Imagine you want to renovate a house. If you start breaking walls before checking which ones carry the roof, the house falls. The <dfn data-g=\"diagnostic\">diagnostic</dfn> is that check. It is the first phase of every change project, and the course insists that it <b>conditions everything that follows</b>: a bad diagnostic wastes time, energy and money.", "Imaginez que vous voulez rénover une maison. Si vous cassez des murs avant de vérifier lesquels portent le toit, la maison tombe. Le <dfn data-g=\"diagnostic\">diagnostic</dfn> est cette vérification. C'est la première phase de tout projet de changement, et le cours insiste : il <b>conditionne toute la suite</b>. Un mauvais diagnostic fait perdre du temps, de l'énergie et de l'argent.", "تخيّل تحبّ ترنّوفي دار. كان تبدا تكسّر في الحيوط قبل ما تشوف أما حيط شادّ السقف، الدار تطيح. <dfn data-g=\"diagnostic\">التشخيص</dfn> <bdi dir=\"ltr\">(diagnostic)</bdi> هو هالتثبيت. هو أوّل مرحلة في كل مشروع تغيير، والكورس يأكّد إنّو <b>يتحكّم في كل اللي بعدو</b>: تشخيص غالط يضيّع الوقت والجهد والفلوس.") },
      SD(2, L("Opening quote (Marchat, 2018): change starts with understanding.", "Citation d'ouverture (Marchat, 2018) : le changement commence par la compréhension.", "جملة البداية (مارشا 2018): التغيير يبدا بالفهم.")),
      SD(3, L("Why the diagnostic matters: it conditions the rest of the project.", "Pourquoi le diagnostic compte : il conditionne la suite du projet.", "علاش التشخيص <bdi dir=\"ltr\">(diagnostic)</bdi> مهمّ: يتحكّم في بقيّة المشروع.")),
      SD(4, L("A word borrowed from medicine: evaluate a situation to understand the source, nature and causes of problems or opportunities.", "Un terme emprunté à la médecine : évaluer une situation pour comprendre la source, la nature et les causes des problèmes ou des opportunités.", "كلمة جاية من الطبّ: نقيّمو وضعية باش نفهمو مصدر وطبيعة وأسباب المشاكل ولّا الفرص.")),
      { t: "callout", kind: "tip", title: INTU, text: L("A diagnostic does not look only for <b>problems</b>. It also looks for <b>opportunities</b>. A company can change because it is sick, but also because a door is opening (a new market, a new technology). Slide 4 says both.", "Un diagnostic ne cherche pas seulement des <b>problèmes</b>. Il cherche aussi des <b>opportunités</b>. Une entreprise peut changer parce qu'elle est malade, mais aussi parce qu'une porte s'ouvre (nouveau marché, nouvelle technologie). La diapositive 4 dit les deux.", "التشخيص <bdi dir=\"ltr\">(diagnostic)</bdi> ما يلوّجش كان على <b>المشاكل</b>. يلوّج زادة على <b>الفرص</b> <bdi dir=\"ltr\">(opportunités)</bdi>. الشركة تنجم تتبدّل خاطرها مريضة، ولّا خاطر فمّا باب تحلّ (سوق جديد، تكنولوجيا جديدة).") },
      { t: "h2", text: L("2. The academic definition", "2. La définition académique", "2. التعريف الأكاديمي") },
      SD(5, L("Harrison (1989): the diagnostic uses conceptual models from the behavioural sciences to evaluate the current state of an organisation, in order to solve problems or increase efficiency.", "Harrison (1989) : le diagnostic utilise des modèles conceptuels des sciences du comportement pour évaluer l'état actuel d'une organisation, afin de résoudre des problèmes ou d'accroître l'efficacité.", "هاريسون (1989): التشخيص <bdi dir=\"ltr\">(diagnostic)</bdi> يستعمل نماذج <bdi dir=\"ltr\">(modèles conceptuels)</bdi> من علوم السلوك <bdi dir=\"ltr\">(sciences du comportement)</bdi> باش يقيّم الحالة الحالية متاع الشركة، باش يحلّ مشاكل ولّا يزيد في النجاعة <bdi dir=\"ltr\">(efficacité)</bdi>.")),
      SD(6, L("What it gives: the answer to 'Pourquoi changer ?', the 'quoi / comment', and the involvement of the actors.", "Ce qu'il apporte : la réponse à « Pourquoi changer ? », le « quoi / comment » et l'implication des acteurs.", "شنوّة يعطي: الجواب على 'علاش نبدّلو؟'، 'شنوّة وكيفاش'، وانخراط الفاعلين <bdi dir=\"ltr\">(implication des acteurs)</bdi>.")),
      SD(7, L("Why do a diagnostic: assess the context, personalise the change, evaluate efficiency, define an action plan. « Un diagnostic légitime et donne un sens au changement ».", "Pourquoi faire un diagnostic : apprécier le contexte, personnaliser le changement, évaluer l'efficacité, définir un plan d'action. « Un diagnostic légitime et donne un sens au changement ».", "علاش نعملو تشخيص <bdi dir=\"ltr\">(diagnostic)</bdi>: نقيّمو السياق، نفصّلو التغيير على قياس الشركة، نقيّمو النجاعة <bdi dir=\"ltr\">(efficacité)</bdi>، نحدّدو خطّة عمل <bdi dir=\"ltr\">(plan d'action)</bdi>.")),
      { t: "callout", kind: "warning", title: L("The sentence to quote in an exam", "La phrase à citer à l'examen", "الجملة اللي تكتبها في الامتحان"), text: L("« Un diagnostic légitime et donne un sens au changement. » Link it to resistance (module 2): people resist what they do not understand. A shared diagnostic is the first answer to the question 'why?', so it is also the first tool against resistance.", "« Un diagnostic légitime et donne un sens au changement. » Reliez-la à la résistance (module 2) : on résiste à ce qu'on ne comprend pas. Un diagnostic partagé est la première réponse à la question « pourquoi ? », donc le premier outil contre la résistance.", "« Un diagnostic légitime et donne un sens au changement. » اربطها بالمقاومة (الموديل 2): الناس تقاوم اللي ما تفهموش. تشخيص مشترك <bdi dir=\"ltr\">(diagnostic partagé)</bdi> هو أوّل جواب على 'علاش؟'، يعني أوّل سلاح ضدّ المقاومة.") },
      { t: "h2", text: L("3. What to analyse: the existing and the context", "3. Quoi analyser : l'existant et le contexte", "3. شنوّة نحلّلو: الموجود والسياق") },
      SD(8, L("How: study the existing (current versus expected results, gaps, opportunities) and the context (opportunities and threats).", "Comment : étudier l'existant (résultats actuels versus attendus, écarts, opportunités) et le contexte (opportunités et menaces).", "كيفاش: ندرسو الموجود (النتائج الحالية مقابل المنتظرة، الفوارق <bdi dir=\"ltr\">(écarts)</bdi>، الفرص <bdi dir=\"ltr\">(opportunités)</bdi>) والسياق (الفرص والتهديدات <bdi dir=\"ltr\">(menaces)</bdi>).")),
      SD(9, L("Internal resources and the external environment: micro (competition, new entrants, clients, suppliers, substitutes, State) and macro (PESTEL).", "Ressources internes et environnement externe : micro (concurrence, nouveaux entrants, clients, fournisseurs, substituts, État) et macro (PESTEL).", "الموارد الداخلية والمحيط الخارجي: الصغير (المنافسة، الداخلين الجدد، الحرفاء، المزوّدين، البدائل، الدولة) والكبير " + B("PESTEL") + ".")),
      { t: "svg", svg: svgEnv, caption: L("Three circles to scan: the company itself, its direct market (micro), and the big trends (macro, PESTEL).", "Trois cercles à balayer : l'entreprise elle-même, son marché direct (micro) et les grandes tendances (macro, PESTEL).", "ثلاثة دوائر نشوفوهم: الشركة بيدها، السوق المباشر <bdi dir=\"ltr\">(micro)</bdi>، والتوجّهات الكبيرة <bdi dir=\"ltr\">(macro, PESTEL)</bdi>.") },
      { t: "table", head: [L("Level", "Niveau", "المستوى"), L("What you look at", "Ce qu'on regarde", "شنوّة نشوفو"), L("Example (Tunisian bank going digital)", "Exemple (banque tunisienne qui se digitalise)", "مثال (بنك تونسي يتحوّل للرقمي)")], rows: [
        [L("Internal", "Interne", "داخلي <bdi dir=\"ltr\">(Interne)</bdi>"), L("material, intangible, financial, human resources; current vs expected results", "ressources matérielles, immatérielles, financières, humaines ; résultats actuels vs attendus", "الموارد المادية <bdi dir=\"ltr\">(ressources matérielles)</bdi> واللامادية <bdi dir=\"ltr\">(immatérielles)</bdi> والمالية <bdi dir=\"ltr\">(financières)</bdi> والبشرية <bdi dir=\"ltr\">(humaines)</bdi>؛ النتائج"), L("old core system, strong brand, staff aged 50 on average, 20% fewer new accounts than planned", "vieux système central, marque forte, personnel de 50 ans en moyenne, 20 % de nouveaux comptes en moins que prévu", "سيستام قديم، ماركة قويّة، معدّل عمر الخدّامة 50، حسابات جديدة أقلّ بـ 20%")],
        [L("Micro", "Micro", "صغير <bdi dir=\"ltr\">(Micro)</bdi>"), L("competition, new entrants, clients, suppliers, substitutes, State", "concurrence, nouveaux entrants, clients, fournisseurs, substituts, État", "المنافسة <bdi dir=\"ltr\">(concurrence)</bdi>، الداخلين <bdi dir=\"ltr\">(nouveaux entrants)</bdi>، الحرفاء <bdi dir=\"ltr\">(clients)</bdi>، المزوّدين <bdi dir=\"ltr\">(fournisseurs)</bdi>، البدائل <bdi dir=\"ltr\">(substituts)</bdi>، الدولة <bdi dir=\"ltr\">(État)</bdi>"), L("fintechs and mobile wallets (new entrants, substitutes), young clients who want an app", "fintechs et portefeuilles mobiles (nouveaux entrants, substituts), jeunes clients qui veulent une application", "شركات " + B("fintech") + " والمحافظ الرقمية، حرفاء صغار يحبّو تطبيقة")],
        [L("Macro (PESTEL)", "Macro (PESTEL)", "كبير <bdi dir=\"ltr\">(Macro (PESTEL)</bdi>"), L("political, economic, social, technological, ecological, legal", "politique, économique, social, technologique, écologique, légal", "سياسي <bdi dir=\"ltr\">(politique)</bdi>، اقتصادي <bdi dir=\"ltr\">(économique)</bdi>، اجتماعي <bdi dir=\"ltr\">(social)</bdi>، تكنولوجي <bdi dir=\"ltr\">(technologique)</bdi>، بيئي <bdi dir=\"ltr\">(écologique)</bdi>، قانوني <bdi dir=\"ltr\">(légal)</bdi>"), L("central bank rules on e-payment (legal), smartphone penetration (technological)", "règles de la banque centrale sur le paiement électronique (légal), taux d'équipement en smartphones (technologique)", "قوانين البنك المركزي على الخلاص الإلكتروني <bdi dir=\"ltr\">(paiement électronique)</bdi>، انتشار التليفونات الذكية <bdi dir=\"ltr\">(taux d'équipement en smartphones)</bdi>")]
      ], caption: L("Worked example. The conclusion of this diagnostic would be: the gap between current and expected results is explained by an internal weakness (old system, skills) facing an external threat (fintechs) and an opportunity (smartphones, new law).", "Exemple résolu. La conclusion de ce diagnostic serait : l'écart entre résultats actuels et attendus s'explique par une faiblesse interne (vieux système, compétences) face à une menace externe (fintechs) et une opportunité (smartphones, nouvelle loi).", "مثال محلول. الخلاصة: الفرق <bdi dir=\"ltr\">(écart)</bdi> بين النتائج الحالية <bdi dir=\"ltr\">(résultats actuels)</bdi> والمنتظرة <bdi dir=\"ltr\">(attendus)</bdi> يتفسّر بضعف داخلي <bdi dir=\"ltr\">(faiblesse interne)</bdi> قدّام تهديد خارجي <bdi dir=\"ltr\">(menace externe)</bdi> وفرصة <bdi dir=\"ltr\">(opportunité)</bdi>.") },
      SD(10, L("The diagnostic feeds the strategy. It must be objective and exhaustive.", "Le diagnostic alimente la stratégie. Il doit être objectif et exhaustif.", "التشخيص <bdi dir=\"ltr\">(diagnostic)</bdi> يغذّي الاستراتيجية <bdi dir=\"ltr\">(stratégie)</bdi>. لازمو يكون موضوعي وشامل.")),
      { t: "quiz", title: CHK, items: [
        q(L("Which sentence best describes the purpose of a diagnostic in change management?", "Quelle phrase décrit le mieux le but d'un diagnostic en conduite du changement ?", "أنهي جملة تفسّر خير هدف التشخيص؟"), [
          L("Choose the solution as fast as possible", "Choisir la solution le plus vite possible", "نختارو الحلّ في أسرع وقت"),
          L("Understand the current situation, its gaps and causes, to give meaning to the change", "Comprendre la situation actuelle, ses écarts et leurs causes, pour donner un sens au changement", "نفهمو الوضعية الحالية وفوارقها وأسبابها باش نعطيو معنى للتغيير"),
          L("Find the employees responsible for the problems", "Trouver les employés responsables des problèmes", "نلقاو الخدّامة المسؤولين على المشاكل")], 1,
          [L("The solution comes after (step 4 of slide 11). Jumping to it is exactly the trap of slide 13.", "La solution vient après (étape 4 de la diapositive 11). Y sauter est exactement le piège de la diapositive 13.", "الحلّ يجي من بعد. القفز ليه هو بالضبط الفخّ."), L("Yes: slides 6 and 7, 'légitime et donne un sens'.", "Oui : diapositives 6 et 7, « légitime et donne un sens ».", "إيه: السلايدات 6 و 7."), L("A diagnostic looks for causes, not culprits; hunting culprits creates resistance.", "Un diagnostic cherche des causes, pas des coupables ; chercher des coupables crée de la résistance.", "التشخيص يلوّج على أسباب موش على متّهمين.")]),
        q(L("'Arrival of two mobile-wallet start-ups' belongs to which level?", "« Arrivée de deux start-up de portefeuille mobile » appartient à quel niveau ?", "'دخول زوز شركات ناشئة' في أنهو مستوى؟"), [
          L("Internal resources", "Ressources internes", "الموارد الداخلية"),
          L("Micro-environment (new entrants)", "Micro-environnement (nouveaux entrants)", "المحيط الصغير (داخلين جدد)"),
          L("Macro-environment (PESTEL)", "Macro-environnement (PESTEL)", "المحيط الكبير")], 1,
          [L("They are outside the company.", "Elles sont hors de l'entreprise.", "هوما برّا الشركة."), L("Correct: direct competitors entering the market, one of the forces listed on slide 9.", "Correct : des concurrents directs qui entrent sur le marché, une des forces de la diapositive 9.", "صحيح: منافسين مباشرين يدخلو للسوق."), L("PESTEL is for broad trends (laws, technology in general), not a specific competitor.", "Le PESTEL concerne les grandes tendances (lois, technologie en général), pas un concurrent précis.", "PESTEL للتوجّهات الكبيرة موش لمنافس معيّن.")]),
        { type: "tf", q: L("A diagnostic only looks for problems.", "Un diagnostic ne cherche que des problèmes.", "التشخيص يلوّج كان على المشاكل."), answer: false, explain: L("False: slide 4 says 'problèmes ou opportunités'.", "Faux : la diapositive 4 dit « problèmes ou opportunités ».", "غالط: السلايد 4 تقول مشاكل ولّا فرص.") }
      ] }
    ]
  });

  /* ---------------- p03 collecting information ---------------- */
  SHContent.page("conduite.m4.p03", {
    subtitle: L("Four steps, six methods, four traps, and the art of the interview", "Quatre étapes, six méthodes, quatre pièges, et l'art de l'entretien", "أربعة مراحل، ستّة طرق، أربعة فخوخ، وفنّ المقابلة"),
    blocks: [
      SD(11, L("The four steps of a diagnostic: contact with the client, information collection, analysis and causes, solutions and choice.", "Les quatre étapes du diagnostic : contact avec le client, collecte d'information, analyse et recherche des causes, recherche de solutions et choix.", "الأربعة مراحل متاع التشخيص <bdi dir=\"ltr\">(diagnostic)</bdi>: الاتصال بالحريف <bdi dir=\"ltr\">(contact avec le client)</bdi>، جمع المعلومة <bdi dir=\"ltr\">(collecte d'information)</bdi>، التحليل والأسباب، الحلول والاختيار.")),
      { t: "steps", items: [
        { text: L("<b>Contact with the client</b>: his role, his expectations, the results he expects.", "<b>Contact avec le client</b> : son rôle, ses attentes, les résultats attendus.", "<b>الاتصال بالحريف</b> <bdi dir=\"ltr\">(Contact avec le client)</bdi>: دورو، شنوّة يستنّى، النتائج.") },
        { text: L("<b>Collect the information</b> (the six methods below).", "<b>Collecter l'information</b> (les six méthodes ci-dessous).", "<b>نجمعو المعلومة</b> (الستّة طرق لتحت).") },
        { text: L("<b>Analyse</b>: search for the causes, not the symptoms.", "<b>Analyser</b> : rechercher les causes, pas les symptômes.", "<b>نحلّلو</b> <bdi dir=\"ltr\">(Analyser)</bdi>: نلوّجو على الأسباب موش الأعراض <bdi dir=\"ltr\">(symptômes)</bdi>.") },
        { text: L("<b>Solutions</b>: remove or neutralise the causes, evaluate, choose (decision).", "<b>Solutions</b> : supprimer ou annihiler les causes, évaluer, choisir (décision).", "<b>الحلول</b>: نحيّو الأسباب، نقيّمو، نختارو.") }
      ] },
      SD(12, L("Six collection methods. The choice depends on objectives, time and budget; each has pros and cons.", "Six méthodes de collecte. Le choix dépend des objectifs, du temps imparti, du budget ; chacune a ses avantages et inconvénients.", "ستّة طرق لجمع المعلومة. الاختيار حسب الأهداف والوقت والميزانية.")),
      { t: "table", head: [L("Method", "Méthode", "الطريقة"), L("Strength", "Avantage", "الميزة"), L("Limit", "Limite", "الحدّ")], rows: [
        [L("1. Individual face-to-face interview", "1. Entrevue individuelle face-à-face", "1. مقابلة فردية <bdi dir=\"ltr\">(Entrevue individuelle)</bdi> وجه لوجه"), L("depth, non-verbal cues, trust", "profondeur, non-verbal, confiance", "عمق، لغة الجسد <bdi dir=\"ltr\">(non-verbal)</bdi>، ثقة"), L("slow, costly, interviewer bias", "lent, coûteux, biais de l'enquêteur", "بطيئة وغالية")],
        [L("2. Telephone interview", "2. Entrevue téléphonique", "2. مقابلة بالتليفون <bdi dir=\"ltr\">(Entrevue téléphonique)</bdi>"), L("fast, cheap, distant sites", "rapide, peu coûteux, sites éloignés", "سريعة ورخيصة"), L("no non-verbal, shorter answers", "pas de non-verbal, réponses plus courtes", "ما فمّاش لغة جسد <bdi dir=\"ltr\">(non-verbal)</bdi>")],
        [L("3. Group interview", "3. Entrevue de groupe", "3. مقابلة جماعية <bdi dir=\"ltr\">(Entrevue de groupe)</bdi>"), L("many views at once, ideas bounce", "plusieurs avis à la fois, les idées rebondissent", "برشا آراء في مرّة"), L("dominant voices, people hide disagreements", "voix dominantes, on cache ses désaccords", "فمّا اللي يسيطر، والناس تخبّي")],
        [L("4. Observation", "4. Observation", "4. الملاحظة <bdi dir=\"ltr\">(Observation)</bdi>"), L("what people do, not what they say", "ce que les gens font, pas ce qu'ils disent", "شنوّة يعملو موش شنوّة يقولو"), L("people change when observed; interpretation", "les gens changent quand on les observe ; interprétation", "الناس تتبدّل كي تتشاف")],
        [L("5. Document analysis", "5. Analyse documentaire", "5. تحليل الوثائق <bdi dir=\"ltr\">(Analyse documentaire)</bdi>"), L("facts, figures, history", "faits, chiffres, historique", "وقائع وأرقام"), L("official discourse can be embellished", "le discours officiel peut être embelli", "الخطاب الرسمي ينجم يكون مزوّق")],
        [L("6. Questionnaire", "6. Questionnaire", "6. الاستبيان <bdi dir=\"ltr\">(Questionnaire)</bdi>"), L("many people, anonymous, comparable", "beaucoup de personnes, anonyme, comparable", "برشا ناس، بلا اسم، قابل للمقارنة"), L("closed answers, low depth, response rate", "réponses fermées, peu de profondeur, taux de réponse", "أجوبة مسكّرة وعمق قليل")]
      ], caption: L("The six methods of slide 12. The strengths and limits are classic explanations added to help you justify a choice.", "Les six méthodes de la diapositive 12. Les avantages et limites sont des explications classiques ajoutées pour vous aider à justifier un choix.", "الستّة طرق. المزايا والحدود زدناهم باش تبرّر اختيارك.") },
      { t: "h2", text: L("Four traps with the person who asks", "Quatre pièges avec le demandeur", "أربعة فخوخ مع صاحب الطلب") },
      SD(13, L("Traps: the requester who does not say everything, has a narrow view, proposes solutions straight away, or whose expectations change during the mission.", "Pièges : le demandeur qui ne dit pas tout, qui a une vision rétrécie, qui propose d'emblée des solutions, ou dont les attentes varient en cours de mandat.", "الفخوخ: اللي ما يقولش كلّ شي، اللي نظرتو ضيّقة، اللي يقترح الحلّ من الأوّل، ولّا اللي طلباتو تتبدّل.")),
      { t: "callout", kind: "example", title: L("The trap in a real TD", "Le piège dans un vrai TD", "الفخّ في TD حقيقي"), text: L("In the TD 'dérapage d'un projet de ligne de raffinage' (page 12), M. Jeanlez asks: « Je voudrais que vous organisiez une formation spécifique pour mes collaborateurs ». That is the requester who <b>proposes a solution straight away</b>, with a <b>narrow view</b> (he does not see that he is part of the problem). The official correction shows that training would not reach his real objective.", "Dans le TD « dérapage d'un projet de ligne de raffinage » (page 12), M. Jeanlez demande : « Je voudrais que vous organisiez une formation spécifique pour mes collaborateurs ». C'est le demandeur qui <b>propose d'emblée une solution</b>, avec une <b>vision rétrécie</b> (il ne voit pas qu'il fait partie du problème). La correction officielle montre que la formation n'atteindrait pas son vrai objectif.", "في الـ TD متاع مشروع التكرير (الصفحة 12)، السيّد " + B("Jeanlez") + " يطلب تكوين لجماعتو. هذا صاحب الطلب اللي <b>يقترح الحلّ من الأوّل</b> و <b>نظرتو ضيّقة</b>: ما يشوفش إنّو هو جزء من المشكل.") },
      SD(14, L("Getting the maximum of information: before (confidentiality, objectives, permission to record), during (open question, listen, rephrase, no judgement), after (call back to fill gaps).", "Obtenir un maximum d'informations : avant (confidentialité, objectifs, autorisation d'enregistrer), pendant (question ouverte, écouter, reformuler, ne pas juger), après (rappeler pour combler les trous).", "باش تاخو أكثر معلومة: قبل (السرّية <bdi dir=\"ltr\">(confidentialité)</bdi>، الأهداف، الإذن بالتسجيل)، أثناء (سؤال مفتوح <bdi dir=\"ltr\">(question ouverte)</bdi>، اسمع، عاود، ما تحكمش)، بعد (عاود عيّط باش تكمّل).")),
      SD(15, L("Avoid biased questions, multiple questions and unclear questions.", "Évitez les questions tendancieuses, multiples et peu claires.", "تجنّب الأسئلة الموجّهة <bdi dir=\"ltr\">(questions tendancieuses)</bdi> والمتعدّدة والموش واضحة.")),
      { t: "compare", a: { label: L("Biased or multiple", "Tendancieuse ou multiple", "موجّهة ولّا متعدّدة"), text: L("« Ça doit être difficile de s'adapter à un tel changement ? » (the answer is suggested: « C'est sûr que... »)<br>« Est-ce que c'était une période difficile, facile ou ça allait ? »", "« Ça doit être difficile de s'adapter à un tel changement ? » (la réponse est suggérée : « C'est sûr que... »)<br>« Est-ce que c'était une période difficile, facile ou ça allait ? »", "« Ça doit être difficile de s'adapter à un tel changement ? » الجواب موجود في السؤال.") }, b: { label: L("Open and neutral", "Ouverte et neutre", "مفتوح ومحايد"), text: L("« Comment avez-vous vécu cette période ? »<br>« Pouvez-vous me raconter une journée type depuis le changement ? »", "« Comment avez-vous vécu cette période ? »<br>« Pouvez-vous me raconter une journée type depuis le changement ? »", "« Comment avez-vous vécu cette période ? » يخلّي الشخص يحكي بحرّية.") }, aKind: "bad", bKind: "good" },
      SD(16, L("Biases: yours (in documents, interviews, observations) and the respondents' (official discourse, memory, social desirability). Subjectivity in interpretation.", "Les biais : les vôtres (documents, entrevues, observations) et ceux des répondants (discours officiels, mémoire, désirabilité sociale). Subjectivité dans l'interprétation.", "الانحيازات <bdi dir=\"ltr\">(biais)</bdi>: متاعك ومتاع اللي تسألهم (الخطاب الرسمي <bdi dir=\"ltr\">(discours officiels)</bdi>، الذاكرة، يحبّ يبان باهي).")),
      { t: "callout", kind: "tip", title: INTU, text: L("<b>Social desirability</b> means people answer what makes them look good, not what is true. Ask a team 'do you share information?' and everyone says yes. Ask 'when did you last learn about a delay?' and the truth appears. Concrete questions about facts beat questions about opinions.", "La <b>désirabilité sociale</b> : les gens répondent ce qui les fait bien paraître, pas ce qui est vrai. Demandez à une équipe « partagez-vous l'information ? » et tout le monde dit oui. Demandez « quand avez-vous appris le dernier retard ? » et la vérité apparaît. Les questions concrètes sur des faits battent les questions d'opinion.", "<b>الرغبة في الظهور</b> <bdi dir=\"ltr\">(désirabilité sociale)</bdi>: الناس تجاوب باللي يبيّنها باهية موش باللي صحيح. اسأل 'تتشاركو المعلومة؟' الكلّ يقول إيه. اسأل 'وقتاش عرفت بآخر تأخير؟' تبان الحقيقة.") },
      SD(17, L("Conclusion: the steps of the diagnostic according to Charpentier (2004): pre-diagnostic, analysis, deepening by theme, synthesis and writing.", "Conclusion : les étapes du diagnostic selon Charpentier (2004) : pré-diagnostic, analyse, approfondissement par thème, synthèse et rédaction.", "الخلاصة: مراحل التشخيص <bdi dir=\"ltr\">(diagnostic)</bdi> حسب شاربونتيي 2004.")),
      { t: "steps", items: [
        { text: L("<b>Pre-diagnostic</b>: stakes, objectives, purpose, references.", "<b>Pré-diagnostic</b> : enjeux, objectifs, finalité, référents.", "<b>ما قبل التشخيص</b> <bdi dir=\"ltr\">(Pré-diagnostic)</bdi>: الرهانات والأهداف.") },
        { text: L("<b>Analysis of the problem</b>: collect information, themes to treat, working hypotheses emerge.", "<b>Analyse du problème</b> : recueil d'information, thèmes à traiter, émergence d'hypothèses de travail.", "<b>تحليل المشكل</b> <bdi dir=\"ltr\">(Analyse du problème)</bdi>: نجمعو، نطلّعو فرضيات.") },
        { text: L("<b>Deepening by theme</b>: validate or reformulate the hypotheses until an 'intime conviction'; first shaping of the data.", "<b>Approfondissement par thème</b> : valider ou reformuler les hypothèses jusqu'à une « intime conviction » ; première mise en forme.", "<b>التعمّق</b> <bdi dir=\"ltr\">(Approfondissement par thème)</bdi>: نثبّتو ولّا نعاودو صياغة الفرضيات.") },
        { text: L("<b>Synthesis and writing</b>: scenarios, flattening of the existing, recommendations, report.", "<b>Synthèse et rédaction</b> : scénarios, mise à plat de l'existant, recommandations, rapport.", "<b>التلخيص والكتابة</b> <bdi dir=\"ltr\">(Synthèse et rédaction)</bdi>: سيناريوهات <bdi dir=\"ltr\">(scénarios)</bdi> وتوصيات <bdi dir=\"ltr\">(recommandations)</bdi> وتقرير.") }
      ] },
      { t: "quiz", title: CHK, items: [
        q(L("The manager says: 'Just organise a training for my team.' Which trap of slide 13 is this?", "Le manager dit : « Organisez juste une formation pour mon équipe. » Quel piège de la diapositive 13 ?", "المدير يقول: 'اعمل تكوين لجماعتي وبرّا.' أنهو فخّ؟"), [
          L("The requester who proposes solutions straight away", "Le demandeur qui propose d'emblée des solutions", "اللي يقترح الحلّ من الأوّل"),
          L("Expectations that vary during the mission", "Les attentes qui varient en cours de mandat", "طلبات تتبدّل"),
          L("Social desirability", "La désirabilité sociale", "الرغبة في الظهور")], 0,
          [L("Yes: he gives you the solution before the problem is understood. Your job is to go back to the objective behind it.", "Oui : il donne la solution avant que le problème soit compris. Votre travail est de remonter à l'objectif derrière.", "إيه: يعطيك الحلّ قبل ما نفهمو المشكل."), L("Nothing has changed yet; he states his request at the start.", "Rien n'a encore changé ; il formule sa demande au départ.", "ما تبدّل حتّى شي مازال."), L("That is a respondent bias, not a requester trap.", "C'est un biais des répondants, pas un piège du demandeur.", "هذا انحياز موش فخّ متاع الطلب.")]),
        q(L("You must diagnose 400 employees on 5 sites in two weeks. Best main method?", "Vous devez diagnostiquer 400 employés sur 5 sites en deux semaines. Meilleure méthode principale ?", "لازمك تشخّص 400 خدّام في 5 مواقع في جمعتين. أحسن طريقة؟"), [
          L("Individual face-to-face interviews with everyone", "Entrevues individuelles face-à-face avec tout le monde", "مقابلات فردية مع الكلّ"),
          L("A questionnaire, completed by a few interviews", "Un questionnaire, complété par quelques entrevues", "استبيان مع شويّة مقابلات"),
          L("Observation only", "Observation seulement", "ملاحظة برك")], 1,
          [L("400 interviews in two weeks is impossible (time, budget).", "400 entrevues en deux semaines est impossible (temps, budget).", "400 مقابلة في جمعتين مستحيل."), L("Yes: the questionnaire covers the population; interviews add depth. Slide 12: the choice depends on objectives, time and budget.", "Oui : le questionnaire couvre la population ; les entrevues ajoutent la profondeur. Diapositive 12 : le choix dépend des objectifs, du temps et du budget.", "إيه: الاستبيان يغطّي والمقابلات تزيد العمق."), L("Observation gives behaviour but not feelings or causes, and it is slow across 5 sites.", "L'observation donne les comportements mais pas les ressentis ni les causes, et elle est lente sur 5 sites.", "الملاحظة ما تعطيش الأحاسيس والأسباب.")]),
        { type: "tf", q: L("During an interview, rephrasing the answer is a waste of time.", "Pendant une entrevue, reformuler la réponse est une perte de temps.", "في المقابلة، إعادة الجواب بكلماتك تضييع وقت."), answer: false, explain: L("False: slide 14, 'Résumer pour montrer l'écoute et valider'.", "Faux : diapositive 14, « Résumer pour montrer l'écoute et valider ».", "غالط: السلايد 14 تقول لخّص باش تورّي إنّك تسمع وتثبّت.") }
      ] }
    ]
  });

  /* ---------------- p04 phases + CREER + cadrage ---------------- */
  var svgCreer = '<svg viewBox="0 0 640 230" role="img" aria-label="CREER"><defs><marker id="crA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#555"/></marker></defs>' +
    '<g text-anchor="middle" font-weight="700" font-size="14" fill="#fff">' +
    '<rect x="10" y="40" width="140" height="80" rx="14" fill="#CC79A7"/><text x="80" y="75">1. CADRER</text><text x="80" y="96" font-size="11" font-weight="400">la demande</text>' +
    '<rect x="170" y="40" width="140" height="80" rx="14" fill="#E69F00"/><text x="240" y="75">2. REPRÉSENTER</text><text x="240" y="96" font-size="11" font-weight="400">les acteurs</text>' +
    '<rect x="330" y="40" width="140" height="80" rx="14" fill="#009E73"/><text x="400" y="75">3. ÉLABORER</text><text x="400" y="96" font-size="11" font-weight="400">une stratégie</text>' +
    '<rect x="490" y="40" width="140" height="80" rx="14" fill="#0072B2"/><text x="560" y="75">4. ENGAGER</text><text x="560" y="96" font-size="11" font-weight="400">une dynamique</text>' +
    '<rect x="10" y="160" width="620" height="50" rx="14" fill="#56B4E9"/><text x="320" y="191">5. RÉGULER le système (étape transversale, tout au long)</text></g>' +
    '<g stroke="#555" stroke-width="3"><line x1="152" y1="80" x2="166" y2="80" marker-end="url(#crA)"/><line x1="312" y1="80" x2="326" y2="80" marker-end="url(#crA)"/><line x1="472" y1="80" x2="486" y2="80" marker-end="url(#crA)"/></g>' +
    '<g stroke="#56B4E9" stroke-width="2" stroke-dasharray="4 4"><line x1="80" y1="122" x2="80" y2="158"/><line x1="240" y1="122" x2="240" y2="158"/><line x1="400" y1="122" x2="400" y2="158"/><line x1="560" y1="122" x2="560" y2="158"/></g></svg>';
  var svgLadder = '<svg viewBox="0 0 640 230" role="img" aria-label="objectifs"><g text-anchor="middle">' +
    '<rect x="150" y="10" width="340" height="56" rx="12" fill="#0072B2"/><text x="320" y="34" font-size="14" font-weight="700" fill="#fff">n+2 : l\'enjeu final</text><text x="320" y="54" font-size="12" fill="#fff">installer la ligne dans les délais et les coûts</text>' +
    '<rect x="120" y="86" width="400" height="56" rx="12" fill="#009E73"/><text x="320" y="110" font-size="14" font-weight="700" fill="#fff">n+1 : l\'objectif réel</text><text x="320" y="130" font-size="12" fill="#fff">améliorer la coordination entre les personnes du projet</text>' +
    '<rect x="90" y="162" width="460" height="56" rx="12" fill="#CC79A7"/><text x="320" y="186" font-size="14" font-weight="700" fill="#fff">n : la demande exprimée</text><text x="320" y="206" font-size="12" fill="#fff">former l\'équipe aux techniques de communication</text></g>' +
    '<g font-size="12" fill="#555" font-style="italic"><text x="600" y="160" text-anchor="end">pourquoi ?</text><text x="600" y="82" text-anchor="end">pourquoi ?</text><text x="40" y="160">comment ?</text><text x="40" y="82">comment ?</text></g></svg>';
  SHContent.page("conduite.m4.p04", { video: vidLadder,
    subtitle: L("The four phases of any change project, the CREER method, and the framing of the request in depth", "Les quatre phases de tout projet de changement, la démarche CREER, et le cadrage de la demande en profondeur", "الأربعة مراحل متاع كل مشروع تغيير، منهجية <bdi dir=\"ltr\">(démarche)</bdi> CREER، وتأطير الطلب <bdi dir=\"ltr\">(cadrage de la demande)</bdi> بالتفصيل"),
    blocks: [
      { t: "h2", text: L("1. Change is long, complex and progressive", "1. Le changement est long, complexe et progressif", "1. التغيير طويل ومعقّد وتدريجي") },
      SM(2, L("Changing requires: deep analysis, definition of needs, negotiation with stakeholders, an action plan, team accompaniment, follow-up.", "Changer nécessite : une analyse approfondie, une définition des besoins, des négociations avec les parties prenantes, un plan d'action, un accompagnement des équipes, un suivi.", "التغيير يستحقّ: تحليل معمّق <bdi dir=\"ltr\">(analyse approfondie)</bdi>، تحديد الحاجيات <bdi dir=\"ltr\">(définition des besoins)</bdi>، تفاوض <bdi dir=\"ltr\">(négociations)</bdi>، خطّة عمل <bdi dir=\"ltr\">(plan d'action)</bdi>، مرافقة <bdi dir=\"ltr\">(accompagnement)</bdi>، ومتابعة <bdi dir=\"ltr\">(suivi)</bdi>.")),
      SM(3, L("The four phases of every change project.", "Les quatre phases de tout projet de conduite du changement.", "الأربعة مراحل متاع كل مشروع.")),
      { t: "table", head: [L("Phase", "Phase", "المرحلة"), L("What happens (course words)", "Ce qui se passe (mots du cours)", "شنوّة يصير")], rows: [
        [L("1. Diagnostic", "1. Le diagnostic", "1. التشخيص <bdi dir=\"ltr\">(diagnostic)</bdi>"), L("understand functioning, culture, values, current situation and actors; detect dysfunctions; answer 'why must the organisation change?'", "comprendre le fonctionnement, la culture, les valeurs, la situation actuelle et les acteurs ; détecter les dysfonctionnements ; répondre à « pourquoi l'organisation doit-elle changer ? »", "نفهمو الخدمة والثقافة <bdi dir=\"ltr\">(culture)</bdi> والقيم <bdi dir=\"ltr\">(valeurs)</bdi> والفاعلين <bdi dir=\"ltr\">(acteurs)</bdi>؛ نلقاو الخلل <bdi dir=\"ltr\">(dysfonctionnements)</bdi>؛ نجاوبو على علاش")],
        [L("2. Strategy", "2. La définition d'une stratégie", "2. الاستراتيجية <bdi dir=\"ltr\">(stratégie)</bdi>"), L("find solutions to go from state A to state B; an action plan follows; the project leader distributes responsibilities and tasks by competence", "trouver des solutions pour passer de l'état A à l'état B ; un plan d'action en découle ; le chef de projet distribue les responsabilités et les tâches selon les compétences", "نلقاو حلول باش نتعدّاو من الحالة أ <bdi dir=\"ltr\">(état A)</bdi> للحالة ب <bdi dir=\"ltr\">(état B)</bdi>؛ خطّة عمل <bdi dir=\"ltr\">(plan d'action)</bdi>؛ توزيع المسؤوليات")],
        [L("3. Steering", "3. Le pilotage", "3. القيادة <bdi dir=\"ltr\">(pilotage)</bdi>"), L("deploy the plan, check it is respected, help teams cross obstacles and calm worries, identify and untie resistances", "déployer le plan, vérifier son respect, aider les équipes à franchir les obstacles et apaiser les inquiétudes, identifier et dénouer les résistances", "ننفّذو الخطّة، نعاونو الفرق، نهدّيو المخاوف، نحلّو المقاومة <bdi dir=\"ltr\">(résistances)</bdi>")],
        [L("4. Celebration and anchoring", "4. La célébration et l'ancrage", "4. الاحتفال <bdi dir=\"ltr\">(célébration)</bdi> والترسيخ <bdi dir=\"ltr\">(ancrage)</bdi>"), L("a final report of the whole project, honest, without hiding failures; anchor the change in the company", "un bilan final de tout le projet, honnête, sans masquer les échecs ; ancrer le changement dans l'entreprise", "حصيلة نهائية <bdi dir=\"ltr\">(bilan final)</bdi> صادقة بلا ما نخبّيو الفشل؛ نرسّخو التغيير <bdi dir=\"ltr\">(ancrer le changement)</bdi>")]
      ] },
      SM(7, L("Phase 3, steering: deploy, accompany, lift obstacles, identify resistances.", "Phase 3, le pilotage : déployer, accompagner, lever les obstacles, identifier les résistances.", "المرحلة 3: القيادة <bdi dir=\"ltr\">(pilotage)</bdi>.")),
      SM(24, L("Phase 4: celebration and anchoring; the final assessment must not hide failures.", "Phase 4 : célébration et ancrage ; le bilan final ne doit pas masquer les échecs.", "المرحلة 4: الاحتفال <bdi dir=\"ltr\">(célébration)</bdi> والترسيخ <bdi dir=\"ltr\">(ancrage)</bdi>.")),
      { t: "h2", text: L("2. The systemic method CREER", "2. La démarche systémique CREER", "2. المنهجية النظامية " + B("CREER")) },
      { t: "p", text: L("The four phases say <b>what</b> a project goes through. The <dfn data-g=\"creer\">CREER method</dfn> says <b>how the consultant works</b>, step by step. It is 'systemic': the organisation is seen as a system of actors linked by relations, so changing one relation moves the whole system.", "Les quatre phases disent <b>par quoi</b> passe un projet. La <dfn data-g=\"creer\">démarche CREER</dfn> dit <b>comment travaille le consultant</b>, étape par étape. Elle est « systémique » : l'organisation est vue comme un système d'acteurs liés par des relations ; changer une relation fait bouger tout le système.", "الأربعة مراحل يقولو <b>شنوّة</b> يعدّي المشروع. <dfn data-g=\"creer\">منهجية " + B("CREER") + "</dfn> تقول <b>كيفاش يخدم المستشار</b>. هي 'نظامية': الشركة نظام متاع فاعلين مربوطين بعلاقات، كي تبدّل علاقة يتحرّك النظام الكلّ.") },
      { t: "svg", svg: svgCreer, caption: L("CREER: four steps in sequence and one transversal step. Mnemonic: C-R-E-E-R.", "CREER : quatre étapes en séquence et une étape transversale. Moyen mnémotechnique : C-R-E-E-R.", "أربعة مراحل وراء بعضهم ومرحلة على طول <bdi dir=\"ltr\">(étape transversale)</bdi>.") },
      SM(9, L("What each CREER step does.", "Ce que fait chaque étape de CREER.", "شنوّة تعمل كل مرحلة.")),
      { t: "list", ordered: true, items: [
        L("<b>Cadrer</b>: discover the fundamental components of the field; gather the information needed so that the requester's objective is clearly defined.", "<b>Cadrer</b> : découvrir les composants fondamentaux du terrain ; réunir les informations nécessaires pour que l'objectif du demandeur soit clairement défini.", "<b>نأطّرو</b> <bdi dir=\"ltr\">(Cadrer)</bdi>: نكتشفو مكوّنات الميدان ونجمعو المعلومات باش هدف صاحب الطلب <bdi dir=\"ltr\">(demandeur)</bdi> يكون واضح."),
        L("<b>Représenter</b>: model the actors of the system and make their position towards the objective appear.", "<b>Représenter</b> : modéliser les acteurs du système en faisant émerger leur position vis-à-vis de l'objectif.", "<b>نمثّلو</b> <bdi dir=\"ltr\">(Représenter)</bdi>: نرسمو الفاعلين <bdi dir=\"ltr\">(acteurs)</bdi> ونبيّنو موقف كل واحد من الهدف."),
        L("<b>Élaborer</b>: to manage resistance, build a strategy that helps the actors move towards the objective.", "<b>Élaborer</b> : pour gérer les résistances, élaborer une stratégie pour aider les acteurs à se mettre en mouvement vers l'objectif.", "<b>نبنيو</b> <bdi dir=\"ltr\">(Élaborer)</bdi>: باش نتصرّفو في المقاومة <bdi dir=\"ltr\">(résistances)</bdi>، نبنيو استراتيجية <bdi dir=\"ltr\">(stratégie)</bdi> تحرّك الفاعلين <bdi dir=\"ltr\">(acteurs)</bdi> نحو الهدف."),
        L("<b>Engager</b>: the first action applying the strategy; decisive because it aims at an almost immediate change.", "<b>Engager</b> : la première action en application de la stratégie ; déterminante car elle vise un changement presque immédiat.", "<b>نطلقو</b> <bdi dir=\"ltr\">(Engager)</bdi>: أوّل فعل <bdi dir=\"ltr\">(première action)</bdi> يطبّق الاستراتيجية <bdi dir=\"ltr\">(stratégie)</bdi>؛ حاسم خاطر يستهدف تغيير تقريبا فوري."),
        L("<b>Réguler</b>: the actors must modify their relations and question their habits; they go through difficult phases before finding a new equilibrium.", "<b>Réguler</b> : les acteurs doivent modifier leurs relations, remettre en cause leurs habitudes ; ils passent par des phases difficiles avant de retrouver l'équilibre.", "<b>نعدّلو</b> <bdi dir=\"ltr\">(Réguler)</bdi>: الفاعلين <bdi dir=\"ltr\">(acteurs)</bdi> لازمهم يبدّلو علاقاتهم وعاداتهم ويعدّيو بمراحل صعيبة قبل ما يرجع التوازن <bdi dir=\"ltr\">(équilibre)</bdi>.")
      ] },
      { t: "h2", text: L("3. Step 1 in depth: framing the request", "3. L'étape 1 en profondeur : le cadrage de la demande", "3. المرحلة 1 بالتفصيل: تأطير الطلب") },
      SM(11, L("Framing: identify the requester (he may be mandated), the trigger, the levels of objectives (n, n+1), the solutions already tried, the constraints and resources.", "Cadrer : identifier le demandeur (il peut être mandaté), l'élément déclencheur, les niveaux d'objectifs (n, n+1), les solutions tentées, les contraintes et ressources.", "التأطير <bdi dir=\"ltr\">(Cadrer)</bdi>: صاحب الطلب <bdi dir=\"ltr\">(demandeur)</bdi>، العنصر المحرّك <bdi dir=\"ltr\">(élément déclencheur)</bdi>، مستويات الأهداف <bdi dir=\"ltr\">(niveaux d'objectifs)</bdi>، الحلول المجرّبة <bdi dir=\"ltr\">(solutions tentées)</bdi>، القيود <bdi dir=\"ltr\">(contraintes)</bdi> والموارد <bdi dir=\"ltr\">(ressources)</bdi>.")),
      { t: "table", head: [L("Rubric", "Rubrique", "الرّبريك"), L("Question to ask", "Question à se poser", "السؤال"), L("Typical mistake", "Erreur typique", "الغلطة المعروفة")], rows: [
        [L("Requester (demandeur)", "Demandeur", "صاحب الطلب <bdi dir=\"ltr\">(Demandeur)</bdi>"), L("Who asks? Is he mandated by someone else? Who decides?", "Qui demande ? Est-il mandaté par quelqu'un ? Qui décide ?", "شكون يطلب؟ مبعوث من عند حدّ <bdi dir=\"ltr\">(mandaté)</bdi>؟ شكون يقرّر؟"), L("confusing the person who speaks with the real decider", "confondre celui qui parle avec le vrai décideur", "نخلطو بين اللي يحكي واللي يقرّر <bdi dir=\"ltr\">(décideur)</bdi>")],
        [L("Trigger", "Élément déclencheur", "العنصر المحرّك <bdi dir=\"ltr\">(Élément déclencheur)</bdi>"), L("What event makes him ask now?", "Quel événement le pousse à demander maintenant ?", "شنوّة الحدث اللي خلّاه يطلب توّا؟"), L("writing the general context instead of the precise event", "écrire le contexte général au lieu de l'événement précis", "نكتبو السياق العام <bdi dir=\"ltr\">(contexte général)</bdi> عوض الحدث")],
        [L("Objective n", "Objectif n", "الهدف <bdi dir=\"ltr\">(Objectif)</bdi> n"), L("What does he literally ask for?", "Que demande-t-il littéralement ?", "شنوّة يطلب بالحرف؟"), L("skipping it because it looks naive", "l'oublier parce qu'il paraît naïf", "ننساوه")],
        [L("Objective n+1 (and n+2)", "Objectif n+1 (et n+2)", "الهدف <bdi dir=\"ltr\">(Objectif)</bdi> n+1 و n+2"), L("Why does he want that? What is it for?", "Pourquoi veut-il cela ? À quoi cela sert-il ?", "علاش يحبّ هذا؟ باش يعمل بيه شنوّة؟"), L("stopping at n", "s'arrêter à n", "نوقفو عند n")],
        [L("Expected results of n+1", "Résultats attendus de n+1", "النتائج المنتظرة <bdi dir=\"ltr\">(Résultats attendus)</bdi>"), L("How will we know that n+1 is reached? Observable signs.", "Comment saura-t-on que n+1 est atteint ? Signes observables.", "كيفاش نعرفو اللي n+1 تحقّق؟ علامات تتشاف <bdi dir=\"ltr\">(signes observables)</bdi>."), L("vague words ('better climate') instead of observable facts", "des mots vagues (« meilleur climat ») au lieu de faits observables", "كلام عام عوض وقائع <bdi dir=\"ltr\">(faits observables)</bdi>")],
        [L("Constraints and resources", "Contraintes et ressources", "القيود <bdi dir=\"ltr\">(Contraintes)</bdi> والموارد <bdi dir=\"ltr\">(ressources)</bdi>"), L("Budget, deadlines, people, rules, what cannot be touched; what can help", "Budget, délais, personnes, règles, ce qu'on ne peut pas toucher ; ce qui peut aider", "الميزانية، الآجال، الناس، القواعد؛ شنوّة يعاون"), L("forgetting that a constraint can become a resource", "oublier qu'une contrainte peut devenir une ressource", "ننساو إنّو القيد <bdi dir=\"ltr\">(contrainte)</bdi> ينجم يولّي مورد <bdi dir=\"ltr\">(ressource)</bdi>")],
        [L("Solutions already tried", "Solutions tentées", "الحلول المجرّبة <bdi dir=\"ltr\">(Solutions tentées)</bdi>"), L("What was already done, and what happened?", "Qu'est-ce qui a déjà été fait, et avec quel résultat ?", "شنوّة تعمل من قبل وشنوّة صار؟"), L("proposing again what already failed", "reproposer ce qui a déjà échoué", "نعاودو نقترحو اللي فشل")]
      ], caption: L("The framing grid used in all the official corrections. In the exam, write these headings literally: the corrector looks for them.", "La grille de cadrage utilisée dans toutes les corrections officielles. À l'examen, écrivez ces titres tels quels : le correcteur les cherche.", "شبكة التأطير <bdi dir=\"ltr\">(grille de cadrage)</bdi> المستعملة في التصحيحات الرسمية الكلّ. في الامتحان اكتب العناوين هاذي بالحرف.") },
      { t: "h3", text: L("The objective ladder: n, n+1, n+2", "L'échelle des objectifs : n, n+1, n+2", "سلّم الأهداف") },
      { t: "p", text: L("The requester often states a <b>means</b> (n). To find the logically higher objective (n+1), ask <b>'why?'</b>, or 'what will that allow you to do?'. Ask 'why?' again to reach n+2, the final stake. Going down, each level answers <b>'how?'</b> for the level above. The strategy must aim at <b>n+1</b>, not at n: that is the heart of the method.", "Le demandeur énonce souvent un <b>moyen</b> (n). Pour trouver l'objectif de niveau logique supérieur (n+1), demandez <b>« pourquoi ? »</b> ou « qu'est-ce que cela vous permettra ? ». Redemandez « pourquoi ? » pour atteindre n+2, l'enjeu final. En descendant, chaque niveau répond à <b>« comment ? »</b> pour le niveau au-dessus. La stratégie doit viser <b>n+1</b>, pas n : c'est le cœur de la méthode.", "صاحب الطلب <bdi dir=\"ltr\">(demandeur)</bdi> ساعات يقول <b>وسيلة</b> (n). باش تلقى الهدف الأعلى (n+1) اسأل <b>'علاش؟'</b>. عاود 'علاش؟' توصل لـ n+2، الرهان النهائي <bdi dir=\"ltr\">(enjeu final)</bdi>. كي تهبط، كل مستوى يجاوب على <b>'كيفاش؟'</b>. الاستراتيجية <bdi dir=\"ltr\">(stratégie)</bdi> لازم تستهدف <b>n+1</b> موش n.") },
      { t: "svg", svg: svgLadder, caption: L("The official correction of the refinery TD: the request (training) is only a means; the real target is coordination.", "La correction officielle du TD raffinerie : la demande (formation) n'est qu'un moyen ; la vraie cible est la coordination.", "التصحيح الرسمي متاع الـ TD: التكوين وسيلة <bdi dir=\"ltr\">(moyen)</bdi> برك؛ الهدف الحقيقي هو التنسيق <bdi dir=\"ltr\">(coordination)</bdi>.") },
      { t: "callout", kind: "tip", title: L("A constraint can become a resource", "Une contrainte peut devenir une ressource", "القيد ينجم يولّي مورد"), text: L("The official correction writes: « une contrainte peut devenir une ressource selon le regard porté ». Example: a deadline (end 2013) is a constraint, but it is also a lever for urgency. Writing a single list 'Contraintes / Ressources' is accepted.", "La correction officielle écrit : « une contrainte peut devenir une ressource selon le regard porté ». Exemple : une échéance (fin 2013) est une contrainte, mais aussi un levier d'urgence. Écrire une seule liste « Contraintes / Ressources » est accepté.", "التصحيح الرسمي يقول القيد <bdi dir=\"ltr\">(contrainte)</bdi> ينجم يولّي مورد <bdi dir=\"ltr\">(ressource)</bdi> حسب النظرة. مثلا الأجل قيد، أما زادة رافعة استعجال <bdi dir=\"ltr\">(levier d'urgence)</bdi>.") },
      { t: "quiz", title: CHK, items: [
        q(L("A director asks: 'Install a new ERP for my sales team.' He wants it 'so that quotes are sent within 24 h', so that 'we stop losing clients'. Which is n+1?", "Un directeur demande : « Installez un nouvel ERP pour mon équipe commerciale. » Il le veut « pour que les devis partent en 24 h », afin de « ne plus perdre de clients ». Quel est n+1 ?", "مدير يطلب سيستام جديد باش الدوفيات يخرجو في 24 ساعة باش ما يخسرش حرفاء. شنوّة n+1؟"), [
          L("Install the ERP", "Installer l'ERP", "نركّبو السيستام"),
          L("Send quotes within 24 h", "Envoyer les devis en 24 h", "الدوفيات في 24 ساعة"),
          L("Stop losing clients", "Ne plus perdre de clients", "ما نخسروش حرفاء")], 1,
          [L("That is n, the literal request (a means).", "C'est n, la demande littérale (un moyen).", "هذا n، الطلب بالحرف."), L("Yes: the first 'why?' gives n+1. It is measurable and other means could reach it (process, staffing).", "Oui : le premier « pourquoi ? » donne n+1. Il est mesurable et d'autres moyens pourraient l'atteindre (processus, effectifs).", "إيه: أوّل 'علاش' يعطي n+1."), L("That is n+2, the final stake.", "C'est n+2, l'enjeu final.", "هذا n+2.")]),
        q(L("In CREER, which step is transversal?", "Dans CREER, quelle étape est transversale ?", "في " + B("CREER") + " أنهي مرحلة على طول؟"), [
          L("Engager", "Engager", "نطلقو"), L("Réguler", "Réguler", "نعدّلو"), L("Cadrer", "Cadrer", "نأطّرو")], 1,
          [L("Engager is step 4, the first action.", "Engager est l'étape 4, la première action.", "هي المرحلة 4."), L("Yes: 'Étape transversale : Réguler le système', all along the steps.", "Oui : « Étape transversale : Réguler le système », tout au long des étapes.", "إيه: التعديل على طول المراحل."), L("Cadrer is step 1.", "Cadrer est l'étape 1.", "هي المرحلة 1.")]),
        { type: "tf", q: L("The final assessment of a change project should highlight successes and leave out failures to keep morale high.", "Le bilan final d'un projet de changement doit mettre en avant les succès et taire les échecs pour garder le moral.", "الحصيلة النهائية لازم تبيّن النجاحات وتخبّي الفشل."), answer: false, explain: L("False: phase 4 asks for a report that does not hide failures.", "Faux : la phase 4 demande un bilan qui ne masque pas les échecs.", "غالط: المرحلة 4 تطلب حصيلة ما تخبّيش الفشل.") }
      ] }
    ]
  });

  /* ---------------- p05 modelling ---------------- */
  var svgAtelier = graph("gAt", 640, 300, [
    { id: "dir", x: 320, y: 40, label: "Directeur", c: "#0072B2" },
    { id: "dp", x: 320, y: 120, label: "Dir. production", c: "#0072B2" },
    { id: "ca", x: 120, y: 200, label: "Chef d'atelier", c: "#CC79A7" },
    { id: "meca", x: 320, y: 230, label: "Mécaniciens", c: "#E69F00" },
    { id: "jeunes", x: 520, y: 200, label: "Jeunes", c: "#009E73" },
    { id: "syn", x: 520, y: 100, label: "Syndicat", c: "#D55E00" }
  ], [["dir", "dp", "ok", true], ["dp", "ca", "weak"], ["ca", "meca", "bad", true], ["ca", "jeunes", "ok", true], ["meca", "syn", "ok", true], ["syn", "dp", "bad", true], ["jeunes", "meca", "none"]]);
  SHContent.page("conduite.m4.p05", { video: vidActors,
    subtitle: L("Step 2 of CREER: draw the system to see who weighs what", "Étape 2 de CREER : dessiner le système pour voir qui pèse quoi", "المرحلة 2: نرسمو النظام <bdi dir=\"ltr\">(système)</bdi> باش نشوفو شكون يوزن قدّاش"),
    blocks: [
      SM(12, L("Represent the actors: represent as faithfully as possible the complexity of the system, graphically, in its current or future state. Two types: synchronic and diachronic.", "Représenter les acteurs : représenter le plus fidèlement possible la complexité du système, graphiquement, dans son état actuel ou futur. Deux types : synchronique et diachronique.", "نمثّلو الفاعلين <bdi dir=\"ltr\">(acteurs)</bdi>: نرسمو تعقيد النظام <bdi dir=\"ltr\">(complexité du système)</bdi> بأمانة. زوز أنواع.")),
      { t: "compare", a: { label: L("Synchronic", "Synchronique", "تزامني <bdi dir=\"ltr\">(Synchronique)</bdi>"), text: L("A <b>photograph</b> at a given moment of the <b>weight of the actors and their relations</b>. Who talks to whom, who blocks whom, who influences whom. This is what the exams ask for.", "Une <b>photographie</b>, à un instant donné, du <b>poids des acteurs et de leurs relations</b>. Qui parle à qui, qui bloque qui, qui influence qui. C'est ce que demandent les examens.", "<b>تصويرة</b> في لحظة معيّنة لـ <b>وزن الفاعلين <bdi dir=\"ltr\">(acteurs)</bdi> وعلاقاتهم</b> <bdi dir=\"ltr\">(relations)</bdi>. هذا اللي يطلبوه في الامتحان.") }, b: { label: L("Diachronic", "Diachronique", "تعاقبي <bdi dir=\"ltr\">(Diachronique)</bdi>"), text: L("A <b>film</b>: the process followed, or to follow, to go from one state to another. It shows the <b>steps</b> of a change approach over time (who does what, when).", "Un <b>film</b> : le processus suivi, ou à suivre, pour passer d'un état à un autre. Il montre les <b>étapes</b> d'une démarche de changement dans le temps (qui fait quoi, quand).", "<b>فيلم</b>: العملية <bdi dir=\"ltr\">(processus)</bdi> باش نتعدّاو من حالة لحالة. يورّي <b>المراحل</b> في الوقت.") }, aKind: "good", bKind: "good" },
      SM(13, L("Synchronic versus diachronic, and the nature of models according to D. Bériot (2006): descriptive or normative.", "Synchronique versus diachronique, et la nature des modélisations selon D. Bériot (2006) : descriptive ou normative.", "التزامني <bdi dir=\"ltr\">(Synchronique)</bdi> مقابل التعاقبي <bdi dir=\"ltr\">(diachronique)</bdi>، وطبيعة النماذج <bdi dir=\"ltr\">(modélisations)</bdi> حسب بيريو <bdi dir=\"ltr\">(D. Bériot)</bdi> 2006.")),
      { t: "table", head: [L("Type", "Type", "النوع"), L("Descriptive (what is)", "Descriptive (ce qui est)", "وصفي <bdi dir=\"ltr\">(Descriptive)</bdi>"), L("Normative (what should be)", "Spécifique normative (ce qui devrait être)", "معياري <bdi dir=\"ltr\">(normative)</bdi>")], rows: [
        [L("Synchronic", "Synchronique", "تزامني <bdi dir=\"ltr\">(Synchronique)</bdi>"), F("Donner un état des relations récurrentes entre les acteurs"), F("Proposer le mode de relations que le système devrait adopter")],
        [L("Diachronic", "Diachronique", "تعاقبي <bdi dir=\"ltr\">(Diachronique)</bdi>"), F("Représenter un processus de transformation ou une démarche existante"), F("Représenter un processus de transformation")]
      ], caption: L("Bériot's table, copied from slide 13. In an exam, the 'modélisation des acteurs' is a descriptive synchronic model; your actions can end with a normative synchronic model (the relations you want after the change).", "Le tableau de Bériot, recopié de la diapositive 13. À l'examen, la « modélisation des acteurs » est un modèle synchronique descriptif ; vos actions peuvent se terminer par un modèle synchronique normatif (les relations visées après le changement).", "جدول بيريو <bdi dir=\"ltr\">(Bériot)</bdi>. في الامتحان النمذجة <bdi dir=\"ltr\">(modélisation)</bdi> هي تزامنية <bdi dir=\"ltr\">(synchronique)</bdi> وصفية <bdi dir=\"ltr\">(descriptif)</bdi>.") },
      SM(14, L("A diachronic example: the timeline of a quality plan (framing by the President, project teams, steering committee, regulations).", "Un exemple diachronique : la chronologie d'un plan qualité (cadrage du Président, équipes projet, comité de direction, régulations).", "مثال تعاقبي <bdi dir=\"ltr\">(diachronique)</bdi>: روزنامة <bdi dir=\"ltr\">(chronologie)</bdi> مخطّط جودة <bdi dir=\"ltr\">(plan qualité)</bdi>.")),
      SM(15, L("A synchronic example to complete: a workshop head in a factory proposing changes; actors: director, production director, mechanics, young workers, union.", "Un exemple synchronique à compléter : un chef d'atelier dans une usine proposant des changements ; acteurs : directeur, directeur de production, mécaniciens, jeunes, syndicat.", "مثال تزامني <bdi dir=\"ltr\">(synchronique)</bdi> لازم يتكمّل: رئيس ورشة يقترح تغييرات.")),
      { t: "svg", svg: svgAtelier, caption: L("One possible completion of slide 15 (proposed, the slide leaves it to you). The workshop head is supported by the young workers, in conflict with the experienced mechanics, who are backed by the union; the union pushes back on the production director; the director only reaches the workshop head through the production director.", "Une complétion possible de la diapositive 15 (proposée, la diapositive vous la laisse). Le chef d'atelier est soutenu par les jeunes, en conflit avec les mécaniciens expérimentés, appuyés par le syndicat ; le syndicat fait pression sur le directeur de production ; le directeur n'atteint le chef d'atelier que via le directeur de production.", "تكملة ممكنة للسلايد 15 (مقترحة). رئيس الورشة مدعوم بالشباب، في صراع <bdi dir=\"ltr\">(conflit)</bdi> مع الميكانيكية المدعومين بالنقابة.") },
      { t: "h2", text: L("How to draw the model in an exam (4 points)", "Comment dessiner le modèle à l'examen (4 points)", "كيفاش ترسم النموذج في الامتحان (4 نقاط)") },
      { t: "steps", items: [
        { text: L("List every actor named in the text, including groups ('les cadres', 'les designers') and outsiders (spouses, government, unions). Leave out an actor only if he has no impact on the problem, and say so (the Tourisk correction writes: « La présence de DS dans ce modèle n'est pas indispensable »).", "Listez chaque acteur cité dans le texte, y compris les groupes (« les cadres », « les designers ») et les extérieurs (épouses, gouvernement, syndicats). N'écartez un acteur que s'il n'a aucun impact sur le problème, et dites-le (la correction Tourisk écrit : « La présence de DS dans ce modèle n'est pas indispensable »).", "اكتب الفاعلين <bdi dir=\"ltr\">(acteurs)</bdi> الكلّ اللي في النصّ، حتّى المجموعات والناس اللي برّا. ما تنحّي حدّ كان إذا ما عندو حتّى تأثير، وقول علاش.") },
        { text: L("Place the requester and the decider clearly; put the hierarchy top to bottom.", "Placez clairement le demandeur et le décideur ; mettez la hiérarchie de haut en bas.", "حطّ صاحب الطلب <bdi dir=\"ltr\">(demandeur)</bdi> والمقرّر <bdi dir=\"ltr\">(décideur)</bdi> بالوضوح؛ التسلسل <bdi dir=\"ltr\">(hiérarchie)</bdi> من فوق للوطى.") },
        { text: L("Draw the relations with a <b>legend</b>: information flows, blocked information, no communication in one direction, conflict, alliance, influence.", "Tracez les relations avec une <b>légende</b> : flux d'information, l'information ne passe pas, pas de communication dans un sens, conflit, alliance, influence.", "ارسم العلاقات <bdi dir=\"ltr\">(relations)</bdi> مع <b>مفتاح</b> <bdi dir=\"ltr\">(légende)</bdi>: معلومة تتعدّى <bdi dir=\"ltr\">(flux d'information)</bdi>، معلومة ما تتعدّاش، صراع <bdi dir=\"ltr\">(conflit)</bdi>، تحالف <bdi dir=\"ltr\">(alliance)</bdi>، تأثير <bdi dir=\"ltr\">(influence)</bdi>.") },
        { text: L("Write a short <b>comment</b> under the drawing: what the model reveals (example from the official correction: « l'influence de Jeanlez est plus institutionnelle que réelle (il est exclu du circuit) »).", "Écrivez un court <b>commentaire</b> sous le dessin : ce que révèle le modèle (exemple de la correction officielle : « l'influence de Jeanlez est plus institutionnelle que réelle (il est exclu du circuit) »).", "اكتب <b>تعليق</b> <bdi dir=\"ltr\">(commentaire)</bdi> قصير: شنوّة يكشف النموذج <bdi dir=\"ltr\">(modèle)</bdi>.") }
      ] },
      { t: "callout", kind: "warning", title: L("The comment is what earns the points", "C'est le commentaire qui rapporte les points", "التعليق هو اللي يجيب النقاط"), text: L("A drawing without interpretation is just a picture. The model exists to reveal something the requester did not see: an excluded leader, an information loop through spouses, two clans that never talk. Say it in one or two sentences.", "Un dessin sans interprétation n'est qu'une image. Le modèle sert à révéler ce que le demandeur ne voyait pas : un chef exclu, une boucle d'information par les épouses, deux clans qui ne se parlent pas. Dites-le en une ou deux phrases.", "رسمة بلا تفسير <bdi dir=\"ltr\">(interprétation)</bdi> تصويرة برك. النموذج <bdi dir=\"ltr\">(modèle)</bdi> موجود باش يكشف حاجة ما شافهاش صاحب الطلب <bdi dir=\"ltr\">(demandeur)</bdi>. قولها في جملة ولّا زوز.") },
      { t: "quiz", title: CHK, items: [
        q(L("You draw the timeline 'September: pilot team; November: extension; January: evaluation'. Which model is it?", "Vous dessinez la chronologie « septembre : équipe pilote ; novembre : extension ; janvier : évaluation ». Quel modèle ?", "ترسم روزنامة: سبتمبر فريق تجريبي، نوفمبر توسيع، جانفي تقييم. أنهو نموذج؟"), [
          L("Synchronic", "Synchronique", "تزامني <bdi dir=\"ltr\">(Synchronique)</bdi>"), L("Diachronic", "Diachronique", "تعاقبي <bdi dir=\"ltr\">(Diachronique)</bdi>"), L("Stakeholder matrix", "Matrice des parties prenantes", "مصفوفة")], 1,
          [L("Synchronic is a snapshot of relations, without time.", "Le synchronique est une photo des relations, sans le temps.", "التزامني تصويرة بلا وقت."), L("Yes: steps over time is the definition of diachronic.", "Oui : des étapes dans le temps, c'est la définition du diachronique.", "إيه: مراحل في الوقت."), L("The matrix maps attitude and influence, not time.", "La matrice positionne attitude et influence, pas le temps.", "المصفوفة ما فيهاش وقت.")]),
        q(L("In an exam model, what must accompany the drawing?", "Dans un modèle d'examen, qu'est-ce qui doit accompagner le dessin ?", "شنوّة لازم يكون مع الرسمة؟"), [
          L("A legend and a short comment", "Une légende et un court commentaire", "مفتاح وتعليق قصير"),
          L("The company's organisation chart copied from the text", "L'organigramme de l'entreprise recopié du texte", "الهيكل التنظيمي"),
          L("Nothing, the drawing speaks for itself", "Rien, le dessin parle de lui-même", "حتّى شي")], 0,
          [L("Yes: both official corrections show a legend and a comment.", "Oui : les deux corrections officielles montrent une légende et un commentaire.", "إيه: التصحيحات الرسمية فيها الزوز."), L("An org chart shows formal hierarchy, not the real relations (who blocks, who bypasses).", "Un organigramme montre la hiérarchie formelle, pas les relations réelles (qui bloque, qui contourne).", "الهيكل يورّي الرسمي موش العلاقات الحقيقية."), L("Without interpretation, the model earns few points.", "Sans interprétation, le modèle rapporte peu.", "بلا تفسير ما يجيبش نقاط.")])
      ] }
    ]
  });

  /* ---------------- p06 strategy, actions, regulation ---------------- */
  SHContent.page("conduite.m4.p06", {
    subtitle: L("Choose between evolutionary and rupture change, pick a strategic principle, launch the first action, regulate", "Choisir entre changement évolutif et de rupture, retenir un principe stratégique, lancer la première action, réguler", "نختارو بين التغيير التطوّري <bdi dir=\"ltr\">(changement évolutif)</bdi> والقطيعة <bdi dir=\"ltr\">(rupture)</bdi>، نختارو مبدأ <bdi dir=\"ltr\">(principe stratégique)</bdi>، نطلقو أوّل فعل، ونعدّلو <bdi dir=\"ltr\">(réguler)</bdi>"),
    blocks: [
      { t: "h2", text: L("1. Two families of change", "1. Deux familles de changement", "1. زوز عائلات متاع تغيير") },
      SM(16, L("Step 3, elaborate a strategy: identify the change. Evolutionary change versus rupture change.", "Étape 3, élaborer une stratégie : identifier le changement. Changement évolutif versus changement de rupture.", "المرحلة 3: نحدّدو نوع التغيير.")),
      { t: "compare", a: { label: L("Evolutionary", "Évolutif", "تطوّري"), text: L("A process that makes the system progress through <b>awareness, cooperation and contribution</b> of the actors concerned. Use it when actors can and want to take part.", "Un processus destiné à faire progresser le système par la <b>prise de conscience, la coopération, la contribution</b> des acteurs concernés. À utiliser quand les acteurs peuvent et veulent participer.", "عملية <bdi dir=\"ltr\">(processus)</bdi> تخلّي النظام <bdi dir=\"ltr\">(système)</bdi> يتقدّم بـ <b>الوعي <bdi dir=\"ltr\">(prise de conscience)</bdi> والتعاون <bdi dir=\"ltr\">(coopération)</bdi> والمساهمة</b> <bdi dir=\"ltr\">(contribution)</bdi> متاع الفاعلين <bdi dir=\"ltr\">(acteurs)</bdi>.") }, b: { label: L("Rupture", "Rupture", "قطيعة"), text: L("Less usual and <b>more destabilising</b>. Effective and well perceived by those who ask for it for themselves, but can raise ethical and psychological problems (for example dismissal) for those who undergo it. Use it when the system is blocked.", "Moins habituel et <b>plus déstabilisant</b>. Efficace et bien perçu par ceux qui le demandent pour eux-mêmes, mais peut poser des problèmes (éthique, psychologique, par ex. le licenciement) pour ceux qui en subissent l'impact. À utiliser quand le système est bloqué.", "أقلّ تعوّد و <b>يهزّ أكثر</b> <bdi dir=\"ltr\">(plus déstabilisant)</bdi>. ناجع للّي يطلبوه، أما ينجم يعمل مشاكل أخلاقية ونفسية للّي يتحمّلوه. نستعملوه كي النظام <bdi dir=\"ltr\">(système)</bdi> مسكّر.") }, aKind: "good", bKind: "bad" },
      { t: "h2", text: L("2. The six rupture principles", "2. Les six principes de rupture", "2. الستّة مبادئ متاع القطيعة") },
      SM(17, L("Rupture principles: divert attention from the tension, influence through the network, destabilise the system, modify the relational process, reframe the context, move from content to process.", "Principes de rupture : détourner l'attention de la tension, influencer par le réseau, déstabiliser le système, modifier le processus relationnel, recadrer le contexte, passer du contenu au processus.", "مبادئ القطيعة <bdi dir=\"ltr\">(Principes de rupture)</bdi> الستّة.")),
      SM(18, L("For each principle: context of application, principle, effect sought.", "Pour chaque principe : contexte d'application, principe stratégique, effet recherché.", "لكل مبدأ: السياق <bdi dir=\"ltr\">(contexte d'application)</bdi>، المبدأ <bdi dir=\"ltr\">(principe stratégique)</bdi>، الأثر المطلوب <bdi dir=\"ltr\">(effet recherché)</bdi>.")),
      { t: "table", head: [L("When (context)", "Quand (contexte)", "وقتاش"), L("Principle", "Principe", "المبدأ <bdi dir=\"ltr\">(Principe)</bdi>"), L("Effect sought", "Effet recherché", "الأثر <bdi dir=\"ltr\">(Effet recherché)</bdi>")], rows: [
        [F("Les acteurs dépensent en vain leur énergie à tenter de résoudre des problèmes de relation. Ou leur demander de modifier des relations risque de provoquer une forte résistance"), F("<b>Détourner l'attention de la tension</b> : placer les acteurs dans un mode de fonctionnement nouveau pour atteindre un objectif qui les détourne de leurs difficultés actuelles"), F("Conduire les acteurs à modifier leur comportement sans débattre sur leurs difficultés relationnelles")],
        [F("Le demandeur n'a pas le pouvoir de modifier l'attitude de blocage d'un ou plusieurs acteurs"), F("<b>Influencer par le réseau</b> : déclencher une influence de certains membres du réseau sur le système"), F("Exercer sur le système une pression telle qu'il ne puisse qu'y céder")],
        [F("Les acteurs ne s'adaptent pas aux évolutions extérieures et constituent eux-mêmes une menace pour leur survie"), F("<b>Déstabiliser le système</b> : toucher à la survie du système et imposer de nouvelles règles"), F("Déclencher une mobilisation des acteurs vers une autre direction et/ou obtenir l'acceptation de nouvelles règles du jeu")],
        [F("Les acteurs sont enfermés dans un mode répétitif d'interactions incohérentes"), F("<b>Modifier le processus relationnel</b> : sortir un élément clé du système concerné"), F("Contraindre le système à fonctionner autrement")],
        [F("Une personne ou un groupe est mal à l'aise face à une situation ou à un comportement"), F("<b>Recadrer le contexte</b> : modifier la perception négative qu'ils ont du contexte"), F("Proposer un nouveau sens pour mobiliser les ressources qu'un regard négatif sur le contexte paralyse")],
        [F("Les échanges sont bloqués"), F("<b>Passer du contenu au processus</b> : conduire le système à changer de niveau logique"), F("Poursuivre la relation entre les acteurs en évitant d'aborder le contenu qui bloque la progression des échanges")]
      ], caption: L("Slide 18 copied word for word. In the exam, quote the context to justify the principle you choose: 'the context matches because...'.", "Diapositive 18 recopiée mot pour mot. À l'examen, citez le contexte pour justifier le principe choisi : « le contexte correspond car... ».", "السلايد 18 بالحرف. في الامتحان استعمل السياق <bdi dir=\"ltr\">(contexte)</bdi> باش تبرّر المبدأ <bdi dir=\"ltr\">(principe)</bdi>.") },
      { t: "h2", text: L("3. The four evolutionary principles", "3. Les quatre principes évolutifs", "3. الأربعة مبادئ التطوّرية") },
      SM(20, L("Evolutionary principles explained.", "Les principes du changement évolutif expliqués.", "مبادئ التغيير التطوّري <bdi dir=\"ltr\">(principes du changement évolutif)</bdi>.")),
      { t: "list", items: [
        L("<b>Make the system author and actor of the change</b>: when many actors are concerned, representatives take part in clarifying objectives and designing solutions; new practices are then rolled out progressively, with micro-rupture strategies to unblock emerging resistances.", "<b>Rendre le système auteur et acteur du changement</b> : quand le changement concerne beaucoup d'acteurs, des représentants participent à la clarification des objectifs et à l'élaboration des solutions ; on engage ensuite progressivement les nouvelles pratiques, avec des micro-stratégies de rupture pour débloquer les résistances qui émergent.", "<b>نخلّيو النظام مؤلّف وفاعل</b> <bdi dir=\"ltr\">(système auteur et acteur)</bdi>: ممثّلين يشاركو في توضيح الأهداف والحلول، ومن بعد نطبّقو بالشويّة."),
        L("<b>Act locally to spread globally</b>: run an experiment in a sub-system, then extend it step by step. A success persuades the others.", "<b>Agir localement pour essaimer globalement</b> : réaliser une expérience sur un sous-système avant de l'étendre peu à peu. Une réussite persuade les autres.", "<b>نخدمو محلّيا <bdi dir=\"ltr\">(Agir localement)</bdi> باش ننشرو</b> <bdi dir=\"ltr\">(essaimer globalement)</bdi>: تجربة في جزء صغير <bdi dir=\"ltr\">(sous-système)</bdi> ومن بعد نوسّعو. النجاح يقنع البقيّة."),
        L("<b>Refocus on a common objective</b>: move from each party's specific objectives (level n) to a higher, shared level (like n+1), where individual interests fit.", "<b>Recentrer sur un objectif commun</b> : passer des objectifs spécifiques de chaque partie (niveau n) à un niveau logique supérieur commun (comme n+1), où les intérêts individuels s'inscrivent.", "<b>نرجعو لهدف مشترك</b> <bdi dir=\"ltr\">(objectif commun)</bdi>: من أهداف كل طرف للهدف الأعلى المشترك."),
        L("<b>Allow the system to self-regulate</b>: put actors in front of their own results and let them strongly influence the adjustments. Used when actors can block and their buy-in is absolutely necessary.", "<b>Autoriser le système à s'autoréguler</b> : placer les acteurs face à leurs résultats et les laisser influencer fortement les régulations. On l'utilise quand les acteurs peuvent s'opposer et que leur adhésion est absolument nécessaire.", "<b>نخلّيو النظام يعدّل روحو</b> <bdi dir=\"ltr\">(s'autoréguler)</bdi>: نحطّو الفاعلين <bdi dir=\"ltr\">(acteurs)</bdi> قدّام نتائجهم ويقرّرو التعديلات <bdi dir=\"ltr\">(régulations)</bdi>.")
      ] },
      { t: "table", head: [L("If the text shows...", "Si le texte montre...", "كان النصّ يورّي..."), L("Think of", "Pensez à", "فكّر في")], rows: [
        [L("two people or clans fighting about relations", "deux personnes ou clans qui se disputent sur des relations", "زوز أشخاص ولّا جماعات يتعاركو"), L("Détourner l'attention de la tension; Recentrer sur un objectif commun", "Détourner l'attention de la tension ; Recentrer sur un objectif commun", "تحويل الانتباه <bdi dir=\"ltr\">(Détourner l'attention)</bdi>؛ هدف مشترك <bdi dir=\"ltr\">(objectif commun)</bdi>")],
        [L("a requester without power over the blocker", "un demandeur sans pouvoir sur celui qui bloque", "صاحب طلب <bdi dir=\"ltr\">(demandeur)</bdi> ما عندوش سلطة"), L("Influencer par le réseau", "Influencer par le réseau", "التأثير بالشبكة <bdi dir=\"ltr\">(Influencer par le réseau)</bdi>")],
        [L("a company threatened in its survival, refusing to adapt", "une entreprise menacée dans sa survie, qui refuse de s'adapter", "شركة مهدّدة وما تحبّش تتأقلم"), L("Déstabiliser le système", "Déstabiliser le système", "نهزّو النظام <bdi dir=\"ltr\">(Déstabiliser le système)</bdi>")],
        [L("the same pointless loop every week, a key person feeding it", "la même boucle inutile chaque semaine, une personne clé qui l'alimente", "نفس الدورة <bdi dir=\"ltr\">(boucle)</bdi> كل جمعة"), L("Modifier le processus relationnel", "Modifier le processus relationnel", "نبدّلو العلاقة <bdi dir=\"ltr\">(Modifier le processus relationnel)</bdi>")],
        [L("fear, sadness, a negative reading of the situation", "peur, tristesse, lecture négative de la situation", "خوف، حزن، نظرة سلبية"), L("Recadrer le contexte", "Recadrer le contexte", "نعاودو نأطّرو السياق <bdi dir=\"ltr\">(Recadrer le contexte)</bdi>")],
        [L("negotiation fully blocked on a topic", "négociation totalement bloquée sur un sujet", "تفاوض مسكّر"), L("Passer du contenu au processus", "Passer du contenu au processus", "من المحتوى للعملية <bdi dir=\"ltr\">(du contenu au processus)</bdi>")],
        [L("many actors, time available, need for buy-in", "beaucoup d'acteurs, du temps, besoin d'adhésion", "برشا فاعلين <bdi dir=\"ltr\">(acteurs)</bdi> ووقت"), L("Rendre le système auteur et acteur; Agir localement", "Rendre le système auteur et acteur ; Agir localement", "النظام مؤلّف <bdi dir=\"ltr\">(système auteur et acteur)</bdi>؛ نخدمو محلّيا <bdi dir=\"ltr\">(Agir localement)</bdi>")]
      ], caption: L("A decision aid built from the 'context' column. It is a study tool, not a rule from the course.", "Une aide au choix construite à partir de la colonne « contexte ». C'est un outil d'étude, pas une règle du cours.", "أداة باش تختار. موش قاعدة من الكورس.") },
      { t: "h2", text: L("4. Step 4: engage, and step 5: regulate", "4. Étape 4 : engager, et étape 5 : réguler", "4. نطلقو ونعدّلو") },
      SM(21, L("Engage a dynamic: choose the actors, organise the process, plan regulation, design the information system, launch at the right moment.", "Engager une dynamique : choisir les acteurs, organiser le déroulement, prévoir la régulation, concevoir le dispositif d'information, lancer au bon moment.", "نطلقو <bdi dir=\"ltr\">(Engager une dynamique)</bdi>: نختارو الفاعلين <bdi dir=\"ltr\">(acteurs)</bdi>، ننظّمو، نحضّرو التعديل <bdi dir=\"ltr\">(régulation)</bdi>، نحضّرو التواصل <bdi dir=\"ltr\">(dispositif d'information)</bdi>، نطلقو في الوقت المناسب.")),
      SM(22, L("Three forms of regulation: by anticipation, in real time, deferred.", "Trois formes de régulation : par anticipation, en temps réel, en temps différé.", "ثلاثة أشكال متاع تعديل <bdi dir=\"ltr\">(régulation)</bdi>.")),
      { t: "table", head: [L("Regulation", "Régulation", "التعديل <bdi dir=\"ltr\">(Régulation)</bdi>"), L("Meaning", "Sens", "المعنى"), L("Example", "Exemple", "مثال")], rows: [
        [L("By anticipation", "Par anticipation", "بالاستباق <bdi dir=\"ltr\">(Par anticipation)</bdi>"), L("act on warning signs before the disturbance", "agir sur les signes annonciateurs avant la perturbation", "نتحرّكو قبل المشكل"), L("brief the union before the announcement", "informer le syndicat avant l'annonce", "نعلمو النقابة قبل الإعلان")],
        [L("In real time", "En temps réel", "في الوقت الحقيقي <bdi dir=\"ltr\">(En temps réel)</bdi>"), L("adjust as it happens; also motivates and encourages", "ajuster sur le moment ; sert aussi à motiver et encourager", "نعدّلو في الحين ونشجّعو"), L("weekly check-in, immediate answer to a blocking point", "point hebdomadaire, réponse immédiate à un blocage", "نقطة كل جمعة <bdi dir=\"ltr\">(point hebdomadaire)</bdi>")],
        [L("Deferred", "En temps différé", "مؤجّل <bdi dir=\"ltr\">(temps différé)</bdi>"), L("a regulation body meets over time according to progress", "une instance de régulation se réunit dans le temps selon la progression", "هيئة <bdi dir=\"ltr\">(instance de régulation)</bdi> تجتمع حسب التقدّم"), L("monthly steering committee reviewing indicators", "comité de pilotage mensuel qui revoit les indicateurs", "لجنة شهرية <bdi dir=\"ltr\">(comité de pilotage mensuel)</bdi>")]
      ] },
      { t: "callout", kind: "example", title: L("What the official corrections chose", "Ce qu'ont choisi les corrections officielles", "شنوّة اختارت التصحيحات الرسمية"), text: L("<b>Refinery TD</b>: the requester himself is an obstacle; principle « détourner l'attention des tensions » by making everyone converge on a common near-future objective; action: a seminar with all actors. <b>Tourisk TD</b>: « Déstabiliser le système pour travailler autrement »; actions: new roles named by the board, co-decision for one year; regulations: interviews and coaching.", "<b>TD raffinerie</b> : le demandeur est lui-même un obstacle ; principe « détourner l'attention des tensions » en faisant converger tout le monde vers un objectif commun proche ; action : un séminaire avec tous les acteurs. <b>TD Tourisk</b> : « Déstabiliser le système pour travailler autrement » ; actions : nouveaux rôles nommés par le conseil, codécision pendant un an ; régulations : entretiens et accompagnement.", "<b>TD التكرير</b>: صاحب الطلب هو العائق؛ تحويل الانتباه بهدف مشترك؛ سيمينار مع الكلّ. <b>TD " + B("Tourisk") + "</b>: نهزّو النظام؛ أدوار جديدة وقرار مشترك عام؛ مقابلات ومرافقة.") },
      { t: "quiz", title: CHK, items: [
        q(L("Two department heads fight in every meeting; asking them to 'get along' made it worse. Best principle?", "Deux chefs de département se disputent à chaque réunion ; leur demander de « s'entendre » a empiré les choses. Meilleur principe ?", "زوز رؤساء أقسام يتعاركو في كل اجتماع. أحسن مبدأ؟"), [
          L("Détourner l'attention de la tension", "Détourner l'attention de la tension", "تحويل الانتباه"),
          L("Déstabiliser le système", "Déstabiliser le système", "نهزّو النظام <bdi dir=\"ltr\">(Déstabiliser le système)</bdi>"),
          L("Autoriser le système à s'autoréguler", "Autoriser le système à s'autoréguler", "التعديل الذاتي")], 0,
          [L("Yes: the context is word for word 'leur demander de modifier des relations risque de provoquer une forte résistance'.", "Oui : le contexte est mot pour mot « leur demander de modifier des relations risque de provoquer une forte résistance ».", "إيه: السياق بالحرف."), L("Survival is not threatened; destabilising would be disproportionate.", "La survie n'est pas menacée ; déstabiliser serait disproportionné.", "البقاء موش مهدّد."), L("They would keep fighting; self-regulation needs actors able to adjust together.", "Ils continueraient à se battre ; l'autorégulation suppose des acteurs capables d'ajuster ensemble.", "باش يكمّلو يتعاركو.")]),
        q(L("A pilot in one branch, then extension to the 20 others. Which principle?", "Un pilote dans une agence, puis extension aux 20 autres. Quel principe ?", "تجربة في فرع واحد ومن بعد 20 فرع. أنهو مبدأ؟"), [
          L("Influencer par le réseau", "Influencer par le réseau", "التأثير بالشبكة <bdi dir=\"ltr\">(Influencer par le réseau)</bdi>"),
          L("Agir localement pour essaimer globalement", "Agir localement pour essaimer globalement", "نخدمو محلّيا وننشرو"),
          L("Recadrer le contexte", "Recadrer le contexte", "نعاودو نأطّرو")], 1,
          [L("The network principle is about pressure from influential members.", "Le réseau concerne la pression de membres influents.", "الشبكة هي ضغط من أعضاء مؤثّرين."), L("Yes: experiment on a sub-system, then spread.", "Oui : expérience sur un sous-système, puis diffusion.", "إيه."), L("Reframing changes a negative perception, not the rollout.", "Recadrer change une perception négative, pas le déploiement.", "إعادة التأطير تبدّل النظرة.")]),
        q(L("A monthly committee that reviews progress indicators is which regulation?", "Un comité mensuel qui revoit les indicateurs de progression est quelle régulation ?", "لجنة شهرية تراجع المؤشّرات. أنهو تعديل؟"), [
          L("By anticipation", "Par anticipation", "بالاستباق <bdi dir=\"ltr\">(Par anticipation)</bdi>"), L("In real time", "En temps réel", "في الوقت الحقيقي <bdi dir=\"ltr\">(En temps réel)</bdi>"), L("Deferred", "En temps différé", "مؤجّل <bdi dir=\"ltr\">(temps différé)</bdi>")], 2,
          [L("Anticipation acts on warning signs before a disturbance.", "L'anticipation agit sur les signes annonciateurs avant une perturbation.", "الاستباق قبل المشكل."), L("Real time is immediate adjustment.", "Le temps réel est un ajustement immédiat.", "في الحين."), L("Yes: 'une instance de régulation... dans le temps en fonction de la progression'.", "Oui : « une instance de régulation... dans le temps en fonction de la progression ».", "إيه: هيئة تعدّل في الوقت حسب التقدّم.")])
      ] }
    ]
  });

  /* ---------------- p07 QCM ---------------- */
  SHContent.page("conduite.m4.p07", {
    subtitle: L("15 graded questions on the diagnostic, CREER, models and strategies", "15 questions notées sur le diagnostic, CREER, la modélisation et les stratégies", "15 سؤال بالنقاط على التشخيص <bdi dir=\"ltr\">(diagnostic)</bdi> و CREER والنمذجة <bdi dir=\"ltr\">(modélisation)</bdi> والاستراتيجيات <bdi dir=\"ltr\">(stratégies)</bdi>"),
    blocks: [
      { t: "quiz", title: L("QCM: diagnostic and CREER", "QCM : diagnostic et CREER", "QCM: التشخيص و " + B("CREER")), graded: true, items: [
        q(L("Harrison (1989) defines the diagnostic as the evaluation of the current state using...", "Harrison (1989) définit le diagnostic comme l'évaluation de l'état actuel à l'aide de...", "هاريسون يعرّف التشخيص كتقييم بـ..."), [L("financial ratios only", "ratios financiers uniquement", "نسب مالية برك"), L("conceptual models from the behavioural sciences", "modèles conceptuels des sciences du comportement", "نماذج من علوم السلوك"), L("the opinion of the CEO", "l'avis du PDG", "رأي المدير العام")], 1,
          [L("Too narrow; the definition is about behaviour and organisation.", "Trop étroit ; la définition porte sur le comportement et l'organisation.", "ضيّق برشا."), L("Correct, slide 5.", "Correct, diapositive 5.", "صحيح."), L("One opinion is not a diagnostic; it is a bias.", "Un avis n'est pas un diagnostic ; c'est un biais.", "رأي واحد انحياز.")]),
        q(L("Which is NOT one of the four steps of the diagnostic (slide 11)?", "Laquelle n'est PAS une des quatre étapes du diagnostic (diapositive 11) ?", "أنهي موش من مراحل التشخيص؟"), [L("Contact with the client", "Contact avec le client", "الاتصال بالحريف"), L("Celebration of the change", "Célébration du changement", "الاحتفال بالتغيير"), L("Analysis and search for causes", "Analyse et recherche des causes", "التحليل والأسباب")], 1,
          [L("It is step 1.", "C'est l'étape 1.", "هي المرحلة 1."), L("Correct: celebration is phase 4 of the project, not a diagnostic step.", "Correct : la célébration est la phase 4 du projet, pas une étape du diagnostic.", "صحيح: الاحتفال مرحلة 4 متاع المشروع."), L("It is step 3.", "C'est l'étape 3.", "هي المرحلة 3.")]),
        q(L("'Les nouveaux entrants' belong to...", "« Les nouveaux entrants » appartiennent à...", "'الداخلين الجدد' ينتميو لـ..."), [L("the internal resources", "les ressources internes", "الموارد الداخلية"), L("the micro-environment", "le micro-environnement", "المحيط الصغير"), L("the PESTEL", "le PESTEL", "PESTEL")], 1,
          [L("They are outside.", "Ils sont à l'extérieur.", "برّا."), L("Correct, slide 9.", "Correct, diapositive 9.", "صحيح."), L("PESTEL is macro trends.", "Le PESTEL concerne les tendances macro.", "التوجّهات الكبيرة.")]),
        q(L("Which interview question is biased?", "Quelle question d'entretien est tendancieuse ?", "أنهو سؤال موجّه؟"), [L("« Comment avez-vous vécu le déménagement ? »", "« Comment avez-vous vécu le déménagement ? »", "« Comment avez-vous vécu le déménagement ? »"), L("« Ça a dû être difficile, ce déménagement ? »", "« Ça a dû être difficile, ce déménagement ? »", "« Ça a dû être difficile, ce déménagement ? »"), L("« Que s'est-il passé le premier jour ? »", "« Que s'est-il passé le premier jour ? »", "« Que s'est-il passé le premier jour ? »")], 1,
          [L("Open and neutral.", "Ouverte et neutre.", "مفتوح ومحايد."), L("Correct: it suggests the answer, like the example of slide 15.", "Correct : elle suggère la réponse, comme l'exemple de la diapositive 15.", "صحيح: يقترح الجواب."), L("Factual and open.", "Factuelle et ouverte.", "واقعي ومفتوح.")]),
        q(L("'Désirabilité sociale' is a bias of...", "La « désirabilité sociale » est un biais...", "'الرغبة في الظهور' انحياز متاع..."), [L("the respondents", "des répondants", "اللي يجاوبو"), L("the documents", "des documents", "الوثائق"), L("the consultant only", "du consultant seulement", "المستشار برك")], 0,
          [L("Correct, slide 16: interviews, memory, social desirability.", "Correct, diapositive 16 : entrevues, mémoire, désirabilité sociale.", "صحيح."), L("Documents carry the official-discourse bias.", "Les documents portent le biais du discours officiel.", "الوثائق فيها الخطاب الرسمي."), L("The consultant's own bias is subjectivity in interpretation.", "Le biais du consultant est la subjectivité d'interprétation.", "انحياز المستشار هو الذاتية.")]),
        q(L("CREER stands for...", "CREER signifie...", B("CREER") + " معناها..."), [L("Cadrer, Représenter, Élaborer, Engager, Réguler", "Cadrer, Représenter, Élaborer, Engager, Réguler", "Cadrer, Représenter, Élaborer, Engager, Réguler"), L("Créer, Relancer, Évaluer, Expliquer, Récompenser", "Créer, Relancer, Évaluer, Expliquer, Récompenser", "Créer, Relancer, Évaluer, Expliquer, Récompenser"), L("Comprendre, Réagir, Engager, Évaluer, Rédiger", "Comprendre, Réagir, Engager, Évaluer, Rédiger", "Comprendre, Réagir, Engager, Évaluer, Rédiger")], 0,
          [L("Correct, slide 8.", "Correct, diapositive 8.", "صحيح."), L("Invented words.", "Mots inventés.", "كلمات مخترعة."), L("Invented words.", "Mots inventés.", "كلمات مخترعة.")]),
        q(L("When framing, the 'objectif n+1' is obtained by asking...", "Au cadrage, l'« objectif n+1 » s'obtient en demandant...", "في التأطير، n+1 نلقاوه بالسؤال..."), [L("« Comment ? »", "« Comment ? »", "« Comment ? »"), L("« Pourquoi ? / Pour quoi faire ? »", "« Pourquoi ? / Pour quoi faire ? »", "« Pourquoi ? »"), L("« Combien ? »", "« Combien ? »", "« Combien ? »")], 1,
          [L("'How?' goes down the ladder, towards means.", "« Comment ? » descend l'échelle, vers les moyens.", "كيفاش تهبط للوسائل."), L("Correct: the higher logical level (slide 11).", "Correct : le niveau logique supérieur (diapositive 11).", "صحيح."), L("Quantity is part of expected results, not the objective level.", "La quantité relève des résultats attendus, pas du niveau d'objectif.", "الكمّية في النتائج.")]),
        q(L("Why must the consultant know the 'solutions tentées'?", "Pourquoi le consultant doit-il connaître les « solutions tentées » ?", "علاش لازم نعرفو الحلول المجرّبة؟"), [L("To avoid proposing the same thing", "Pour éviter de proposer la même chose", "باش ما نعاودوش نفس الحاجة"), L("To blame the requester", "Pour blâmer le demandeur", "باش نلومو صاحب الطلب"), L("It is optional", "C'est facultatif", "اختياري")], 0,
          [L("Correct, slide 11.", "Correct, diapositive 11.", "صحيح."), L("Blame creates resistance and is not the purpose.", "Blâmer crée de la résistance et n'est pas le but.", "اللوم يخلق مقاومة."), L("It is one of the framing rubrics.", "C'est une rubrique du cadrage.", "هي رّبريك من التأطير.")]),
        q(L("A synchronic model is...", "Une modélisation synchronique est...", "النمذجة التزامنية..."), [L("a photograph of the actors' weight and relations at a given moment", "une photographie du poids des acteurs et de leurs relations à un instant donné", "تصويرة للفاعلين وعلاقاتهم"), L("the steps of the change over time", "les étapes du changement dans le temps", "مراحل في الوقت"), L("the budget plan", "le plan budgétaire", "الميزانية")], 0,
          [L("Correct, slide 13.", "Correct, diapositive 13.", "صحيح."), L("That is diachronic.", "C'est le diachronique.", "هذا التعاقبي."), L("Not a model of actors.", "Pas un modèle d'acteurs.", "موش نموذج فاعلين.")]),
        q(L("According to Bériot, a model proposing the relations the system SHOULD adopt is...", "Selon Bériot, un modèle qui propose les relations que le système DEVRAIT adopter est...", "حسب بيريو، نموذج يقترح العلاقات اللي لازم تكون..."), [L("synchronic descriptive", "synchronique descriptif", "تزامني وصفي"), L("synchronic normative", "synchronique normatif", "تزامني معياري"), L("diachronic descriptive", "diachronique descriptif", "تعاقبي وصفي")], 1,
          [L("Descriptive states what is.", "Descriptif dit ce qui est.", "الوصفي يقول شنوّة موجود."), L("Correct.", "Correct.", "صحيح."), L("Diachronic is about processes.", "Le diachronique concerne les processus.", "التعاقبي للعمليات.")]),
        q(L("Rupture change is...", "Le changement de rupture est...", "تغيير القطيعة..."), [L("usual and gentle", "habituel et doux", "متعوّد وساهل"), L("less usual, more destabilising, may raise ethical and psychological issues", "moins habituel, plus déstabilisant, peut poser des problèmes éthiques et psychologiques", "أقلّ تعوّد، يهزّ أكثر، وينجم يعمل مشاكل"), L("forbidden by the course", "interdit par le cours", "ممنوع")], 1,
          [L("That describes neither type well.", "Cela ne décrit aucun des deux types.", "ما يوصفش حتّى نوع."), L("Correct, slide 16.", "Correct, diapositive 16.", "صحيح."), L("It is one of the two families.", "C'est l'une des deux familles.", "هو من العائلتين.")]),
        q(L("'Sortir un élément clé du système' is the principle...", "« Sortir un élément clé du système » est le principe...", "'نخرّجو عنصر مفتاح من النظام' هو مبدأ..."), [L("Modifier le processus relationnel", "Modifier le processus relationnel", "نبدّلو العلاقة <bdi dir=\"ltr\">(Modifier le processus relationnel)</bdi>"), L("Recadrer le contexte", "Recadrer le contexte", "نعاودو نأطّرو"), L("Recentrer sur un objectif commun", "Recentrer sur un objectif commun", "هدف مشترك")], 0,
          [L("Correct, slide 18.", "Correct, diapositive 18.", "صحيح."), L("Reframing changes perception.", "Recadrer change la perception.", "تبدّل النظرة."), L("Evolutionary principle on shared goals.", "Principe évolutif sur l'objectif partagé.", "مبدأ تطوّري.")]),
        q(L("'Les échanges sont bloqués' is the context of...", "« Les échanges sont bloqués » est le contexte de...", "'التبادل مسكّر' سياق متاع..."), [L("Influencer par le réseau", "Influencer par le réseau", "الشبكة"), L("Passer du contenu au processus", "Passer du contenu au processus", "من المحتوى للعملية <bdi dir=\"ltr\">(du contenu au processus)</bdi>"), L("Agir localement", "Agir localement", "محلّيا")], 1,
          [L("Its context is a requester without power over the blockers.", "Son contexte est un demandeur sans pouvoir sur les bloqueurs.", "سياقو صاحب طلب بلا سلطة."), L("Correct.", "Correct.", "صحيح."), L("Evolutionary pilot approach.", "Démarche pilote évolutive.", "تجربة تطوّرية.")]),
        q(L("Which is NOT part of step 4 'Engager une dynamique'?", "Lequel ne fait PAS partie de l'étape 4 « Engager une dynamique » ?", "أنهي موش من المرحلة 4؟"), [L("Choose the actors concerned", "Choisir les acteurs concernés", "نختارو الفاعلين"), L("Design the information system", "Concevoir le dispositif d'information", "نحضّرو التواصل"), L("Identify the trigger of the request", "Identifier l'élément déclencheur de la demande", "نحدّدو العنصر المحرّك")], 2,
          [L("It is in slide 21.", "C'est dans la diapositive 21.", "موجود."), L("It is in slide 21.", "C'est dans la diapositive 21.", "موجود."), L("Correct: the trigger belongs to step 1, framing.", "Correct : le déclencheur relève de l'étape 1, le cadrage.", "صحيح: هذا في التأطير.")]),
        q(L("Which phase of a change project includes 'identify the resistances and untie them'?", "Quelle phase d'un projet de changement inclut « identifier les résistances et les dénouer » ?", "أنهي مرحلة فيها 'نلقاو المقاومة ونحلّوها'؟"), [L("Phase 1, diagnostic", "Phase 1, diagnostic", "التشخيص"), L("Phase 3, steering", "Phase 3, pilotage", "القيادة <bdi dir=\"ltr\">(Leadership)</bdi>"), L("Phase 4, celebration", "Phase 4, célébration", "الاحتفال")], 1,
          [L("The diagnostic detects dysfunctions, not resistances to the plan.", "Le diagnostic détecte des dysfonctionnements, pas les résistances au plan.", "التشخيص يلقى الخلل."), L("Correct, slide 7.", "Correct, diapositive 7.", "صحيح."), L("Phase 4 is the final report and anchoring.", "La phase 4 est le bilan et l'ancrage.", "الحصيلة والترسيخ.")])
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
   "id": "conduite-m4-f01",
   "q": {
    "en": "Which sentence about the diagnosis can you quote in the exam?",
    "fr": "Quelle phrase sur le diagnostic pouvez-vous citer à l'examen ?"
   },
   "a": {
    "en": "A diagnosis legitimises the change and gives it meaning.",
    "fr": "« Un diagnostic légitime et donne un sens au changement. »"
   }
  },
  {
   "id": "conduite-m4-f02",
   "q": {
    "en": "What are the four steps of the diagnosis?",
    "fr": "Quelles sont les quatre étapes du diagnostic ?"
   },
   "a": {
    "en": "Contact with the client, collecting information, analysis and search for causes, solutions and choice.",
    "fr": "Contact avec le client, collecte d'information, analyse et recherche des causes, solutions et choix."
   }
  },
  {
   "id": "conduite-m4-f03",
   "q": {
    "en": "Name the six ways of collecting information.",
    "fr": "Citez les six méthodes de collecte d'information."
   },
   "a": {
    "en": "Face-to-face interview, telephone interview, group interview, observation, document analysis, questionnaire.",
    "fr": "Entrevue face-à-face, entrevue téléphonique, entrevue de groupe, observation, analyse documentaire, questionnaire."
   }
  },
  {
   "id": "conduite-m4-f04",
   "q": {
    "en": "What are the four traps with the requester?",
    "fr": "Quels sont les quatre pièges avec le demandeur ?"
   },
   "a": {
    "en": "He does not say everything, has a narrow view, proposes solutions at once, or changes his expectations during the mission.",
    "fr": "Il ne dit pas tout, a une vision rétrécie, propose d'emblée des solutions, ou ses attentes varient en cours de mandat."
   }
  },
  {
   "id": "conduite-m4-f05",
   "q": {
    "en": "What do the letters of CREER stand for?",
    "fr": "Que signifient les lettres de CREER ?"
   },
   "a": {
    "en": "Cadrer, Représenter, Élaborer, Engager, plus Réguler, which is transversal.",
    "fr": "Cadrer, Représenter, Élaborer, Engager, plus Réguler, étape transversale."
   }
  },
  {
   "id": "conduite-m4-f06",
   "q": {
    "en": "How do you go from objective n to n+1?",
    "fr": "Comment passer de l'objectif n à n+1 ?"
   },
   "a": {
    "en": "Ask \"why?\" about the request. Ask it again to reach n+2.",
    "fr": "Demander « pourquoi ? » à propos de la demande. Le redemander pour atteindre n+2."
   }
  },
  {
   "id": "conduite-m4-f07",
   "q": {
    "en": "Synchronic or diachronic model?",
    "fr": "Modélisation synchronique ou diachronique ?"
   },
   "a": {
    "en": "Synchronic: the relations between actors at a given time. Diachronic: a process over time.",
    "fr": "Synchronique : les relations entre acteurs à un moment donné. Diachronique : un processus dans le temps."
   }
  },
  {
   "id": "conduite-m4-f08",
   "q": {
    "en": "What must you always write under the actor map?",
    "fr": "Que faut-il toujours écrire sous le schéma des acteurs ?"
   },
   "a": {
    "en": "A legend for the relations and a short comment that says what the model reveals.",
    "fr": "Une légende des relations et un court commentaire qui dit ce que le modèle révèle."
   }
  },
  {
   "id": "conduite-m4-f09",
   "q": {
    "en": "Name the six principles of rupture.",
    "fr": "Citez les six principes de rupture."
   },
   "a": {
    "en": "Divert attention from the tension, influence through the network, destabilise the system, modify the relational process, reframe the context, move from content to process.",
    "fr": "Détourner l'attention de la tension, influencer par le réseau, déstabiliser le système, modifier le processus relationnel, recadrer le contexte, passer du contenu au processus."
   }
  },
  {
   "id": "conduite-m4-f10",
   "q": {
    "en": "Name the four principles of evolutionary change.",
    "fr": "Citez les quatre principes du changement évolutif."
   },
   "a": {
    "en": "Make the system author and actor, act locally to spread globally, refocus on a common objective, let the system regulate itself.",
    "fr": "Rendre le système auteur et acteur, agir localement pour essaimer globalement, recentrer sur un objectif commun, autoriser le système à s'autoréguler."
   }
  },
  {
   "id": "conduite-m4-f11",
   "q": {
    "en": "Exchanges are blocked. Which principle fits?",
    "fr": "Les échanges sont bloqués. Quel principe convient ?"
   },
   "a": {
    "en": "Move from content to process.",
    "fr": "Passer du contenu au processus."
   }
  },
  {
   "id": "conduite-m4-f12",
   "q": {
    "en": "What are the four phases of any change project?",
    "fr": "Quelles sont les quatre phases de tout projet de changement ?"
   },
   "a": {
    "en": "Diagnosis, definition of a strategy, steering, celebration and anchoring.",
    "fr": "Diagnostic, définition d'une stratégie, pilotage, célébration et ancrage."
   }
  }
 ]
}
    ]
  });

  /* ---------------- p08 exam 2025 Transdev ---------------- */
  var svgTd = graph("gTd", 640, 330, [
    { id: "og", x: 320, y: 40, label: "O. Grunberg (SG)", c: "#0072B2" },
    { id: "resp", x: 140, y: 140, label: "Resp. site (Veolia)", c: "#CC79A7" },
    { id: "ctd", x: 500, y: 140, label: "Cadres Transdev", c: "#E69F00" },
    { id: "ev", x: 140, y: 250, label: "Équipes ex-Veolia", c: "#56B4E9" },
    { id: "et", x: 500, y: 250, label: "Équipes ex-Transdev", c: "#E69F00" }
  ], [["og", "resp", "ok", true], ["og", "ctd", "weak"], ["resp", "ctd", "bad", true], ["resp", "ev", "ok", true], ["ctd", "et", "ok", true], ["ev", "et", "none"]]);
  SHContent.page("conduite.m4.p08", {
    subtitle: L("Session principale, 08/01/2025, 1h30, barème 9/4/4/3. Proposed answers.", "Session principale, 08/01/2025, 1h30, barème 9/4/4/3. Réponses proposées.", "الدورة الرئيسية، 08/01/2025، ساعة ونصف، 9/4/4/3. أجوبة مقترحة."),
    blocks: [
      {
 "t": "svg",
 "svg": {
  "en": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"The merger and the three sites\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><rect x=\"24\" y=\"40\" width=\"190\" height=\"64\" rx=\"10\" fill=\"#0072B2\"/><text x=\"119\" y=\"79\" font-size=\"20\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Transdev</text><rect x=\"24\" y=\"214\" width=\"190\" height=\"64\" rx=\"10\" fill=\"#009E73\"/><text x=\"119\" y=\"252.7\" font-size=\"19\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Veolia Transport</text><line x1=\"218\" y1=\"76\" x2=\"262.8\" y2=\"122.3\" stroke=\"#0072B2\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"276,136 255.2,129.6 270.3,115\" fill=\"#0072B2\"/><line x1=\"218\" y1=\"242\" x2=\"262.3\" y2=\"199.2\" stroke=\"#009E73\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"276,186 269.6,206.8 255,191.6\" fill=\"#009E73\"/><rect x=\"284\" y=\"116\" width=\"190\" height=\"90\" rx=\"10\" fill=\"#1B2430\"/><text x=\"379\" y=\"154.9\" font-size=\"22\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Veolia</text><text x=\"379\" y=\"182.4\" font-size=\"22\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Transdev</text><line x1=\"478\" y1=\"150\" x2=\"540\" y2=\"72\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"478\" y1=\"161\" x2=\"540\" y2=\"161\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"478\" y1=\"172\" x2=\"540\" y2=\"250\" stroke=\"#D55E00\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"544\" y=\"44\" width=\"232\" height=\"56\" rx=\"10\" fill=\"#E3F4EE\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"660\" y=\"78.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">Paris</text><rect x=\"544\" y=\"133\" width=\"232\" height=\"56\" rx=\"10\" fill=\"#E3F4EE\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"660\" y=\"167.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">Nanterre</text><rect x=\"544\" y=\"218\" width=\"232\" height=\"68\" rx=\"10\" fill=\"#FBE3D6\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"660\" y=\"247.3\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">Issy-les-Moulineaux</text><text x=\"660\" y=\"268.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">refuses the merger</text><text x=\"380\" y=\"240\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">160 people</text><text x=\"380\" y=\"266\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">listing in 12 months</text></svg>",
  "fr": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"La fusion et les trois sites\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><rect x=\"24\" y=\"40\" width=\"190\" height=\"64\" rx=\"10\" fill=\"#0072B2\"/><text x=\"119\" y=\"79\" font-size=\"20\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Transdev</text><rect x=\"24\" y=\"214\" width=\"190\" height=\"64\" rx=\"10\" fill=\"#009E73\"/><text x=\"119\" y=\"252.7\" font-size=\"19\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Veolia Transport</text><line x1=\"218\" y1=\"76\" x2=\"262.8\" y2=\"122.3\" stroke=\"#0072B2\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"276,136 255.2,129.6 270.3,115\" fill=\"#0072B2\"/><line x1=\"218\" y1=\"242\" x2=\"262.3\" y2=\"199.2\" stroke=\"#009E73\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"276,186 269.6,206.8 255,191.6\" fill=\"#009E73\"/><rect x=\"284\" y=\"116\" width=\"190\" height=\"90\" rx=\"10\" fill=\"#1B2430\"/><text x=\"379\" y=\"154.9\" font-size=\"22\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Veolia</text><text x=\"379\" y=\"182.4\" font-size=\"22\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Transdev</text><line x1=\"478\" y1=\"150\" x2=\"540\" y2=\"72\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"478\" y1=\"161\" x2=\"540\" y2=\"161\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"478\" y1=\"172\" x2=\"540\" y2=\"250\" stroke=\"#D55E00\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"544\" y=\"44\" width=\"232\" height=\"56\" rx=\"10\" fill=\"#E3F4EE\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"660\" y=\"78.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">Paris</text><rect x=\"544\" y=\"133\" width=\"232\" height=\"56\" rx=\"10\" fill=\"#E3F4EE\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"660\" y=\"167.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">Nanterre</text><rect x=\"544\" y=\"218\" width=\"232\" height=\"68\" rx=\"10\" fill=\"#FBE3D6\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"660\" y=\"247.3\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">Issy-les-Moulineaux</text><text x=\"660\" y=\"268.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">refuse la fusion</text><text x=\"380\" y=\"240\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">160 personnes</text><text x=\"380\" y=\"266\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">bourse sous 12 mois</text></svg>",
  "aeb": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"الاندماج والمواقع الثلاثة\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><rect x=\"24\" y=\"40\" width=\"190\" height=\"64\" rx=\"10\" fill=\"#0072B2\"/><text x=\"119\" y=\"79\" font-size=\"20\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">ترانسديف</text><rect x=\"24\" y=\"214\" width=\"190\" height=\"64\" rx=\"10\" fill=\"#009E73\"/><text x=\"119\" y=\"252.7\" font-size=\"19\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">فيوليا للنقل</text><line x1=\"218\" y1=\"76\" x2=\"262.8\" y2=\"122.3\" stroke=\"#0072B2\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"276,136 255.2,129.6 270.3,115\" fill=\"#0072B2\"/><line x1=\"218\" y1=\"242\" x2=\"262.3\" y2=\"199.2\" stroke=\"#009E73\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"276,186 269.6,206.8 255,191.6\" fill=\"#009E73\"/><rect x=\"284\" y=\"116\" width=\"190\" height=\"90\" rx=\"10\" fill=\"#1B2430\"/><text x=\"379\" y=\"154.9\" font-size=\"22\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">فيوليا</text><text x=\"379\" y=\"182.4\" font-size=\"22\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">ترانسديف</text><line x1=\"478\" y1=\"150\" x2=\"540\" y2=\"72\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"478\" y1=\"161\" x2=\"540\" y2=\"161\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"478\" y1=\"172\" x2=\"540\" y2=\"250\" stroke=\"#D55E00\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"544\" y=\"44\" width=\"232\" height=\"56\" rx=\"10\" fill=\"#E3F4EE\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"660\" y=\"78.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">باريس</text><rect x=\"544\" y=\"133\" width=\"232\" height=\"56\" rx=\"10\" fill=\"#E3F4EE\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"660\" y=\"167.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">نانتير</text><rect x=\"544\" y=\"218\" width=\"232\" height=\"68\" rx=\"10\" fill=\"#FBE3D6\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"660\" y=\"247.3\" font-size=\"17\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">إيسي لي مولينو</text><text x=\"660\" y=\"268.6\" font-size=\"17\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">رافض الاندماج</text><text x=\"380\" y=\"240\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">160 شخص</text><text x=\"380\" y=\"266\" font-size=\"17\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">البورصة في 12 شهر</text></svg>"
 },
 "caption": {
  "en": "The situation of the case: two companies merge; of the three sites, only Issy-les-Moulineaux refuses.",
  "fr": "La situation du cas : deux entreprises fusionnent ; des trois sites, seul Issy-les-Moulineaux refuse.",
  "aeb": "وضعية الحالة: زوز شركات يندمجو، ومن ثلاثة مواقع <bdi dir=\"ltr\">(Issy-les-Moulineaux)</bdi> برك رافض."
 }
},
      { t: "exercise", title: L("Exam 2025: the Veolia Transdev merger", "Examen 2025 : la fusion Veolia Transdev", "امتحان 2025: اندماج " + B("Veolia Transdev")), source: L("Exam RT5 2025, session principale, 08/01/25 (BIO5/CH5/GL5/RT5)", "Examen RT5 2025, session principale, 08/01/25 (BIO5/CH5/GL5/RT5)", "امتحان 2025، الدورة الرئيسية"), points: "9 / 4 / 4 / 3", scan: S + "e2025_p1.webp",
        statement: {
 "en": "Apply the different steps of change management, namely:<ol><li>the framing of the request.</li><li>the modelling of the actors of the system.</li><li>the strategic reflection.</li><li>the actions to engage.</li></ol>Please answer on the answer sheet provided.<br>NB: Before answering, read the text carefully.<br>: Answer briefly, clearly and precisely.<br>: Take care of your presentation and handwriting, they will be taken into account.",
 "fr": "Appliquez les différentes étapes de la conduite du changement à savoir :<ol><li>le cadrage de la demande.</li><li>la modélisation des acteurs du système.</li><li>la réflexion stratégique.</li><li>les actions à engager.</li></ol>Veuillez répondre sur la feuille de réponses à cet effet<br>NB: Avant de répondre, lisez le texte attentivement.<br>: Répondez brièvement, clairement et avec précision.<br>: Soignez votre présentation et votre écriture, elles seront prises en compte."
},
        blocks: [
          FIG("e2025_p2.webp", L("Page 2 of the exam: the end of the case.", "Page 2 de l'examen : la fin du cas.", "الصفحة 2 من الامتحان.")),
          { t: "callout", kind: "tip", title: L("The case in short (read the scan for the full text)", "Le cas en bref (lisez le scan pour le texte complet)", "الحالة باختصار (اقرا السكان للنصّ الكامل)"), text: {
 "en": "<b>Summary (the full text is in the two scans).</b> Transdev (12 million passengers a day, 102 000 people, 19 countries, 9.33 billion euros in 2023) merges next March with Veolia Transport into \"Veolia Transdev\"; a stock-market listing is planned within the following 12 months. Olivier Grunberg, secretary general (HR, legal, communication), who came from neither company, manages 160 people over Paris, Nanterre and Issy-les-Moulineaux: total neutrality, short seminars, one-to-one meetings every week with department heads and every two weeks with team leaders. Only Issy-les-Moulineaux refuses the merger. A manager from Veolia Transport was chosen for his skills to head this site; the Transdev executives, older and more numerous there, wanted one of theirs. Two clans form: Transdev against, Veolia in favour. The manager doubts himself and thinks of resigning; Grunberg refuses, suggests calling you and gives him carte blanche. <b>The manager contacts you</b>: help him to have the merger accepted by all the teams, to have his appointment accepted and so avoid his resignation. The merger would save production costs and preserve dozens of jobs.",
 "fr": "<b>Résumé (le texte complet est dans les deux scans).</b> Transdev (12 millions de passagers par jour, 102 000 personnes, 19 pays, 9,33 milliards d'euros en 2023) fusionne en mars prochain avec Veolia Transport pour donner « Veolia Transdev » ; une introduction en bourse est prévue dans les 12 mois qui suivent. Olivier Grunberg, secrétaire général (RH, juridique, communication), issu d'aucune des deux entreprises, manage 160 collaborateurs entre Paris, Nanterre et Issy-les-Moulineaux : neutralité absolue, séminaires courts, tête-à-tête chaque semaine par les patrons de services et tous les quinze jours par les chefs d'équipe. Seul le site d'Issy-les-Moulineaux refuse la fusion. Un manager issu de Veolia Transport, choisi pour ses compétences, a été nommé responsable du site ; les cadres de Transdev, plus anciens et plus nombreux sur ce site, auraient voulu l'un des leurs. Deux clans se forment : Transdev contre, Veolia pour. Le manager doute et pense à démissionner ; Grunberg refuse, lui propose de faire appel à vous et lui donne carte blanche. <b>C'est le manager qui vous contacte</b> : l'aider à faire accepter la fusion à toutes les équipes, à faire accepter sa nomination et donc éviter sa démission. La fusion permettrait d'économiser les frais de production et de préserver des dizaines d'emplois."
} }
        ],
        hint: {
 "en": "Start with the framing (9 points). Read the last paragraph again: who contacts you, and who gave him the freedom to act? For n+1, ask why he wants his appointment accepted.",
 "fr": "Commencez par le cadrage (9 points). Relisez le dernier paragraphe : qui vous contacte, et qui lui a donné carte blanche ? Pour n+1, demandez pourquoi il veut faire accepter sa nomination."
},
        official: false,
        solution: { blocks: [
          {
 "t": "callout",
 "kind": "warning",
 "title": {
  "en": "Proposed answer, no official correction",
  "fr": "Réponse proposée, pas de correction officielle"
 },
 "text": {
  "en": "No official correction of this exam was found in the files. The answer follows the structure of the teacher's TD corrections. Other strategies are acceptable if you justify them with the \"contexte d'application\" of slide 18.",
  "fr": "Aucune correction officielle de cet examen n'a été trouvée dans les fichiers. La réponse suit la structure des corrections de TD de l'enseignante. D'autres stratégies sont acceptables si vous les justifiez par le « contexte d'application » de la diapositive 18."
 }
},
          { t: "h3", text: L("1. Framing the request (9 pts)", "1. Cadrage de la demande (9 pts)", "1. تأطير الطلب (9 نقاط)") },
          {
 "t": "table",
 "head": [
  {
   "en": "Rubric",
   "fr": "Rubrique"
  },
  {
   "en": "Proposed answer",
   "fr": "Réponse proposée"
  }
 ],
 "rows": [
  [
   {
    "en": "Requester",
    "fr": "Demandeur"
   },
   {
    "en": "The <b>manager of the Issy-les-Moulineaux site</b> (from Veolia Transport): he contacts you and carries the request. He acts on the advice of O. Grunberg, his superior, who made the appointment, gave him carte blanche and stays the decision-maker.",
    "fr": "Le <b>manager responsable du site d'Issy-les-Moulineaux</b> (issu de Veolia Transport) : il vous contacte et porte la demande. Il agit sur le conseil d'O. Grunberg, son supérieur, auteur de la nomination, qui lui a donné carte blanche et reste le décideur."
   }
  ],
  [
   {
    "en": "Trigger",
    "fr": "Élément déclencheur"
   },
   {
    "en": "The strong tensions after his appointment: two clans, no buy-in from the Transdev teams, a manager who doubts and thinks of resigning.",
    "fr": "Les fortes tensions nées de sa nomination : deux clans, pas d'adhésion des équipes Transdev, un manager qui doute et pense à démissionner."
   }
  ],
  [
   {
    "en": "Objective n (the request)",
    "fr": "Objectif n (la demande)"
   },
   {
    "en": "Have the merger accepted by all the teams of the site and have his appointment accepted, so that he does not resign.",
    "fr": "Faire accepter la fusion à toutes les équipes du site et faire accepter sa nomination, pour éviter sa démission."
   }
  ],
  [
   {
    "en": "Objective n+1",
    "fr": "Objectif n+1"
   },
   {
    "en": "Make the former Transdev and Veolia teams work together as one team on the site.",
    "fr": "Faire travailler ensemble les équipes ex-Transdev et ex-Veolia, comme une seule équipe de site."
   }
  ],
  [
   {
    "en": "Objective n+2",
    "fr": "Objectif n+2"
   },
   {
    "en": "Make the merger succeed (listing within 12 months, lower production costs, dozens of jobs preserved).",
    "fr": "Réussir la fusion (introduction en bourse dans les 12 mois, économies de frais de production, dizaines d'emplois préservés)."
   }
  ],
  [
   {
    "en": "Expected results of n+1",
    "fr": "Résultats attendus de n+1"
   },
   {
    "en": "The manager stays; the Transdev executives take part in his meetings and apply the decisions; mixed teams carry out common files; the weekly and fortnightly one-to-ones no longer report clan conflicts; the site is no longer a worry for Grunberg.",
    "fr": "Le manager reste en poste ; les cadres Transdev participent à ses réunions et appliquent les décisions ; des équipes mixtes traitent des dossiers communs ; les tête-à-tête ne remontent plus de conflits de clans ; le site n'est plus une source d'inquiétude pour Grunberg."
   }
  ],
  [
   {
    "en": "Constraints / resources",
    "fr": "Contraintes / ressources"
   },
   {
    "en": "Constraints: 12-month deadline, separate sites, Transdev staff older and more numerous on the site, manager short of confidence. Resources: carte blanche, Grunberg's support and neutrality, the manager's skills, Veolia teams in favour, existing seminars and one-to-ones, experience of the Transdev executives.",
    "fr": "Contraintes : délai de 12 mois, sites séparés, personnel Transdev plus ancien et plus nombreux sur le site, manager en perte de confiance. Ressources : carte blanche, soutien et neutralité de Grunberg, compétences du manager, équipes Veolia favorables, séminaires et tête-à-tête déjà en place, expérience des cadres Transdev."
   }
  ],
  [
   {
    "en": "Solutions already tried",
    "fr": "Solutions tentées"
   },
   {
    "en": "Grunberg's recommendations, all applied by the manager without success on this site: neutrality, short seminars, regular one-to-ones.",
    "fr": "Les recommandations de Grunberg, toutes suivies par le manager sans succès sur ce site : neutralité, séminaires courts, tête-à-tête réguliers."
   }
  ]
 ]
},
          { t: "h3", text: L("2. Modelling the actors (4 pts)", "2. Modélisation des acteurs (4 pts)", "2. نمذجة الفاعلين (4 نقاط)") },
          { t: "svg", svg: svgTd, caption: {
 "en": "Comment: the manager has the official authority (appointed by Grunberg) but is cut off from the Transdev executives, who keep the real influence on their teams. The two clans do not work together. Lines are proposed from the text.",
 "fr": "Commentaire : le manager a l'autorité officielle (nommé par Grunberg) mais il est coupé des cadres Transdev, qui gardent l'influence réelle sur leurs équipes. Les deux clans ne travaillent pas ensemble. Les liens sont proposés d'après le texte."
} },
          { t: "h3", text: L("3. Strategic reflection (4 pts)", "3. Réflexion stratégique (4 pts)", "3. التفكير الاستراتيجي (4 نقاط)") },
          { t: "p", text: L("The request (n) is centred on one person; but working directly on 'accept your boss' would provoke resistance (context of « détourner l'attention de la tension »). Proposed strategy: an <b>evolutionary</b> change, <b>« Recentrer sur un objectif commun »</b> (the success of the merger, the jobs saved, the listing) combined with <b>« Rendre le système auteur et acteur du changement »</b>: involve the Transdev executives in building the new site organisation, so that the nomination becomes a detail inside a common project. A micro-rupture can be kept in reserve (« Influencer par le réseau » through Grunberg) if a key executive keeps blocking.", "La demande (n) est centrée sur une personne ; mais travailler directement sur « acceptez votre chef » provoquerait de la résistance (contexte de « détourner l'attention de la tension »). Stratégie proposée : un changement <b>évolutif</b>, <b>« Recentrer sur un objectif commun »</b> (la réussite de la fusion, les emplois sauvés, l'introduction en bourse) combiné à <b>« Rendre le système auteur et acteur du changement »</b> : associer les cadres Transdev à la construction de la nouvelle organisation du site, pour que la nomination devienne un détail dans un projet commun. Une micro-rupture peut rester en réserve (« Influencer par le réseau » via Grunberg) si un cadre clé continue de bloquer.", "الطلب مركّز على شخص؛ أما كي نخدمو مباشرة على 'اقبلو المسؤول' تجي المقاومة. الاستراتيجية المقترحة: تغيير <b>تطوّري</b>، نرجعو <b>لهدف مشترك</b> (نجاح الاندماج والخدمة المحفوظة) ونخلّيو <b>النظام مؤلّف وفاعل</b>: كوادر " + B("Transdev") + " يشاركو في بناء التنظيم الجديد.") },
          { t: "h3", text: L("4. Actions to engage (3 pts)", "4. Actions à engager (3 pts)", "4. الأفعال (3 نقاط)") },
          {
 "t": "list",
 "items": [
  {
   "en": "A joint seminar for the site, led by the manager with Grunberg: what is at stake for everybody (listing, costs, jobs preserved).",
   "fr": "Un séminaire commun du site, animé par le manager avec Grunberg : les enjeux pour tous (bourse, coûts, emplois préservés)."
  },
  {
   "en": "Mixed Transdev and Veolia working groups that propose the new organisation of the site; an experienced Transdev executive becomes the manager's deputy or referent.",
   "fr": "Des groupes de travail mixtes Transdev et Veolia qui proposent la nouvelle organisation du site ; un cadre Transdev expérimenté devient adjoint ou référent du manager."
  },
  {
   "en": "A first common file, chosen to succeed quickly, whose result is shown to everybody (quick win).",
   "fr": "Un premier dossier commun, choisi pour réussir vite, dont le résultat est montré à tous (quick win)."
  },
  {
   "en": "Coaching for the manager; individual meeting with each Transdev executive.",
   "fr": "Un accompagnement (coaching) du manager ; un entretien individuel avec chaque cadre Transdev."
  },
  {
   "en": "Regulation: weekly and fortnightly one-to-ones in real time; monthly review with Grunberg (deferred time) with simple indicators (participation, conflicts, departures).",
   "fr": "Régulation : tête-à-tête hebdomadaires et bimensuels en temps réel ; bilan mensuel avec Grunberg (temps différé) sur des indicateurs simples (participation, conflits, départs)."
  }
 ]
},
      {
 "t": "p",
 "text": {
  "en": "<b>Source:</b> Chapter 4 La démarche du changement (2024-25): slide 11 (framing), slides 12 and 13 (modelling), slides 16 to 20 (strategic principles), slides 21 and 22 (actions and regulation). Same answer structure as the teacher's \"Proposition de correction dérapage\". The content comes from the case text.",
  "fr": "<b>Source :</b> chapitre 4 La démarche du changement (2024-25) : diapositive 11 (cadrage), diapositives 12 et 13 (modélisation), diapositives 16 à 20 (principes stratégiques), diapositives 21 et 22 (actions et régulation). Même structure que la « Proposition de correction dérapage » de l'enseignante. Le contenu vient du texte du cas."
 }
}
        ] } }
    ]
  });

  /* ---------------- p09 exam 2024 Total ---------------- */
  var svgTot = graph("gTot", 640, 330, [
    { id: "gov", x: 120, y: 40, label: "Gouvernement / PM", c: "#999" },
    { id: "dir", x: 380, y: 40, label: "Direction Total", c: "#0072B2" },
    { id: "ce", x: 560, y: 140, label: "Conseil d'entreprise", c: "#56B4E9" },
    { id: "syn", x: 380, y: 150, label: "Syndicats", c: "#D55E00" },
    { id: "sal", x: 200, y: 250, label: "Salariés Dunkerque", c: "#E69F00" },
    { id: "st", x: 500, y: 250, label: "Sous-traitants (260)", c: "#E69F00" }
  ], [["gov", "dir", "weak"], ["dir", "sal", "none"], ["dir", "syn", "bad", true], ["syn", "sal", "ok", true], ["syn", "st", "weak"], ["dir", "ce", "weak"], ["sal", "dir", "bad"]]);
  SHContent.page("conduite.m4.p09", {
    subtitle: L("Session principale, 03/01/2024, 1h30, barème 9/4/4/3. Proposed answers.", "Session principale, 03/01/2024, 1h30, barème 9/4/4/3. Réponses proposées.", "الدورة الرئيسية، 03/01/2024، 9/4/4/3. أجوبة مقترحة."),
    blocks: [
      {
 "t": "svg",
 "svg": {
  "en": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 320\" role=\"img\" aria-label=\"Timeline of the Total case\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"320\" rx=\"14\" fill=\"#F7F9FC\"/><line x1=\"30\" y1=\"165\" x2=\"759\" y2=\"165\" stroke=\"#1B2430\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"778,165 759,175.5 759,154.5\" fill=\"#1B2430\"/><line x1=\"110\" y1=\"165\" x2=\"110\" y2=\"125\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"110\" cy=\"165\" r=\"12\" fill=\"#8A94A3\"/><text x=\"110\" y=\"197\" font-size=\"19\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">November</text><rect x=\"20\" y=\"55\" width=\"180\" height=\"70\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#8A94A3\" stroke-width=\"2.5\"/><text x=\"110\" y=\"85.3\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">550 job cuts</text><text x=\"110\" y=\"106.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">announced</text><line x1=\"290\" y1=\"165\" x2=\"290\" y2=\"205\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"290\" cy=\"165\" r=\"12\" fill=\"#D55E00\"/><text x=\"290\" y=\"145\" font-size=\"19\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">mid-December</text><rect x=\"200\" y=\"205\" width=\"180\" height=\"70\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"290\" y=\"235.3\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">strike and</text><text x=\"290\" y=\"256.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">offices occupied</text><line x1=\"470\" y1=\"165\" x2=\"470\" y2=\"125\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"470\" cy=\"165\" r=\"12\" fill=\"#0072B2\"/><text x=\"470\" y=\"197\" font-size=\"19\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">8 January</text><rect x=\"380\" y=\"55\" width=\"180\" height=\"70\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><text x=\"470\" y=\"85.3\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">works council</text><text x=\"470\" y=\"106.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">brought forward</text><line x1=\"660\" y1=\"165\" x2=\"660\" y2=\"205\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"660\" cy=\"165\" r=\"12\" fill=\"#D55E00\"/><text x=\"660\" y=\"145\" font-size=\"19\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">13 January</text><rect x=\"570\" y=\"205\" width=\"180\" height=\"70\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"660\" y=\"235.3\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">national strike</text><text x=\"660\" y=\"256.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">call</text></svg>",
  "fr": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 320\" role=\"img\" aria-label=\"Chronologie du cas Total\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"320\" rx=\"14\" fill=\"#F7F9FC\"/><line x1=\"30\" y1=\"165\" x2=\"759\" y2=\"165\" stroke=\"#1B2430\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"778,165 759,175.5 759,154.5\" fill=\"#1B2430\"/><line x1=\"110\" y1=\"165\" x2=\"110\" y2=\"125\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"110\" cy=\"165\" r=\"12\" fill=\"#8A94A3\"/><text x=\"110\" y=\"197\" font-size=\"19\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">novembre</text><rect x=\"20\" y=\"55\" width=\"180\" height=\"70\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#8A94A3\" stroke-width=\"2.5\"/><text x=\"110\" y=\"85.3\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">550 suppressions</text><text x=\"110\" y=\"106.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">d'emplois</text><line x1=\"290\" y1=\"165\" x2=\"290\" y2=\"205\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"290\" cy=\"165\" r=\"12\" fill=\"#D55E00\"/><text x=\"290\" y=\"145\" font-size=\"19\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">mi-décembre</text><rect x=\"200\" y=\"205\" width=\"180\" height=\"70\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"290\" y=\"235.3\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">grève et</text><text x=\"290\" y=\"256.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">bureaux occupés</text><line x1=\"470\" y1=\"165\" x2=\"470\" y2=\"125\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"470\" cy=\"165\" r=\"12\" fill=\"#0072B2\"/><text x=\"470\" y=\"197\" font-size=\"19\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">8 janvier</text><rect x=\"380\" y=\"55\" width=\"180\" height=\"70\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><text x=\"470\" y=\"85.3\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">Conseil</text><text x=\"470\" y=\"106.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">d'entreprise avancé</text><line x1=\"660\" y1=\"165\" x2=\"660\" y2=\"205\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"660\" cy=\"165\" r=\"12\" fill=\"#D55E00\"/><text x=\"660\" y=\"145\" font-size=\"19\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">13 janvier</text><rect x=\"570\" y=\"205\" width=\"180\" height=\"70\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"660\" y=\"235.3\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">grève nationale</text><text x=\"660\" y=\"256.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">annoncée</text></svg>",
  "aeb": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 320\" role=\"img\" aria-label=\"التسلسل الزمني\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"320\" rx=\"14\" fill=\"#F7F9FC\"/><line x1=\"30\" y1=\"165\" x2=\"759\" y2=\"165\" stroke=\"#1B2430\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"778,165 759,175.5 759,154.5\" fill=\"#1B2430\"/><line x1=\"110\" y1=\"165\" x2=\"110\" y2=\"125\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"110\" cy=\"165\" r=\"12\" fill=\"#8A94A3\"/><text x=\"110\" y=\"197\" font-size=\"19\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">نوفمبر</text><rect x=\"20\" y=\"55\" width=\"180\" height=\"70\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#8A94A3\" stroke-width=\"2.5\"/><text x=\"110\" y=\"85.3\" font-size=\"17\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">550 خدمة</text><text x=\"110\" y=\"106.6\" font-size=\"17\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">تتنحّى</text><line x1=\"290\" y1=\"165\" x2=\"290\" y2=\"205\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"290\" cy=\"165\" r=\"12\" fill=\"#D55E00\"/><text x=\"290\" y=\"145\" font-size=\"19\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">نصف ديسمبر</text><rect x=\"200\" y=\"205\" width=\"180\" height=\"70\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"290\" y=\"235.3\" font-size=\"17\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">إضراب</text><text x=\"290\" y=\"256.6\" font-size=\"17\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">واحتلال المكاتب</text><line x1=\"470\" y1=\"165\" x2=\"470\" y2=\"125\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"470\" cy=\"165\" r=\"12\" fill=\"#0072B2\"/><text x=\"470\" y=\"197\" font-size=\"19\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">8 جانفي</text><rect x=\"380\" y=\"55\" width=\"180\" height=\"70\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><text x=\"470\" y=\"85.3\" font-size=\"17\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">مجلس</text><text x=\"470\" y=\"106.6\" font-size=\"17\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">المؤسسة</text><line x1=\"660\" y1=\"165\" x2=\"660\" y2=\"205\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"660\" cy=\"165\" r=\"12\" fill=\"#D55E00\"/><text x=\"660\" y=\"145\" font-size=\"19\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">13 جانفي</text><rect x=\"570\" y=\"205\" width=\"180\" height=\"70\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"660\" y=\"235.3\" font-size=\"17\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">إضراب وطني</text><text x=\"660\" y=\"256.6\" font-size=\"17\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">معلن</text></svg>"
 },
 "caption": {
  "en": "Dates given by the case text. The unions find 8 January too late: that is the time pressure you must handle.",
  "fr": "Dates données par le texte du cas. Les syndicats jugent le 8 janvier trop tardif : c'est la pression du temps à gérer.",
  "aeb": "التواريخ من نصّ الحالة. النقابات <bdi dir=\"ltr\">(syndicats)</bdi> تقول إلّي 8 جانفي تالي برشا: هذا هو ضغط الوقت <bdi dir=\"ltr\">(pression du temps)</bdi>."
 }
},
      { t: "exercise", title: L("Exam 2024: strike at Total", "Examen 2024 : grève chez Total", "امتحان 2024: إضراب في " + B("Total")), source: L("Exam RT5 2023-2024, session principale, 03/01/24 (BIO5/CH5/GL5/IIA5/IMI5/RT5)", "Examen RT5 2023-2024, session principale, 03/01/24 (BIO5/CH5/GL5/IIA5/IMI5/RT5)", "امتحان 2024، الدورة الرئيسية"), points: "9 / 4 / 4 / 3", scan: S + "e2024_p1.webp",
        statement: {
 "en": "Apply the different steps of change management, namely:<ol><li>the framing of the request.</li><li>the modelling of the actors of the system.</li><li>the strategic reflection.</li><li>the actions to engage.</li></ol>Please answer on the answer sheet provided.<br>NB: Before answering, read the text carefully.<br>: Answer briefly, clearly and precisely.<br>: Take care of your presentation and handwriting, they will be taken into account.",
 "fr": "Appliquez les différentes étapes de la conduite du changement à savoir :<ol><li>le cadrage de la demande.</li><li>la modélisation des acteurs du système.</li><li>la réflexion stratégique.</li><li>les actions à engager.</li></ol>Veuillez répondre sur la feuille de réponses à cet effet<br>NB: Avant de répondre, lisez le texte attentivement.<br>: Répondez brièvement, clairement et avec précision.<br>: Soignez votre présentation et votre écriture, elles seront prises en compte."
},
        blocks: [
          FIG("e2024_p2.webp", L("Page 2 of the exam.", "Page 2 de l'examen.", "الصفحة 2.")),
          { t: "callout", kind: "tip", title: L("The case in short", "Le cas en bref", "الحالة باختصار"), text: L("« GREVE CHEZ TOTAL ». A super major, first French company in 2015, founded 1924, 4 100 stations, bought Elf in 2000. In November it cuts 550 jobs in France despite 13.9 bn euros of profit. Employees of the Dunkerque refinery heard of a closure; management did not answer. Since mid-December about a hundred strikers occupy offices; the director has left. Unions accuse a plan to raise profits; 620 people concerned, including 260 subcontractor jobs. National strike call for 13 January; the Prime Minister summoned management; the works council was advanced to 8 January, judged insufficient: « Nous demandons à la direction qu'elle bouge, ça suffit maintenant ! On veut savoir. La date du 8 janvier est trop tardive. Maintenant, ça suffit, on veut être informés ». Management asks you to help stop the strike (shortage risk, money lost).", "« GREVE CHEZ TOTAL ». Une super major, 1re entreprise française en 2015, fondée en 1924, 4 100 stations, rachat d'Elf en 2000. En novembre, 550 suppressions d'emplois en France malgré 13,9 Md€ de bénéfices. Les salariés de la raffinerie de Dunkerque ont entendu parler d'une fermeture ; la direction n'a pas répondu. Depuis mi-décembre, une centaine de grévistes occupent les bureaux ; le directeur est parti. Les syndicats dénoncent un plan pour augmenter les profits ; 620 personnes concernées dont 260 sous-traitants. Appel à la grève nationale le 13 janvier ; le Premier ministre a convoqué la direction ; le Conseil d'entreprise est avancé au 8 janvier, jugé insuffisant : « Nous demandons à la direction qu'elle bouge, ça suffit maintenant ! On veut savoir. La date du 8 janvier est trop tardive. Maintenant, ça suffit, on veut être informés ». La direction vous demande de l'aider à arrêter la grève (risque de pénurie, pertes d'argent).", "إضراب في مصفاة " + B("Dunkerque") + ": الخدّامة سمعو بإغلاق والإدارة ما جاوبتش. احتلال المكاتب، 620 شخص معنيين منهم 260 مقاول فرعي، إضراب وطني نهار 13 جانفي، والحكومة تضغط. الإدارة تطلب منك تعاونها توقّف الإضراب.") }
        ],
        hint: L("The strikers' quote is your diagnostic: their problem is information. What do they need before they can talk about the content?", "La citation des grévistes est votre diagnostic : leur problème, c'est l'information. De quoi ont-ils besoin avant de pouvoir parler du fond ?", "كلام المضربين هو التشخيص: المشكل هو المعلومة."),
        official: false,
        solution: { blocks: [
          {
 "t": "callout",
 "kind": "warning",
 "title": {
  "en": "Proposed answer, no official correction",
  "fr": "Réponse proposée, pas de correction officielle"
 },
 "text": {
  "en": "No official correction of this exam was found in the files. The answer follows the structure of the teacher's TD corrections. Other strategies are acceptable if you justify them with the \"contexte d'application\" of slide 18.",
  "fr": "Aucune correction officielle de cet examen n'a été trouvée dans les fichiers. La réponse suit la structure des corrections de TD de l'enseignante. D'autres stratégies sont acceptables si vous les justifiez par le « contexte d'application » de la diapositive 18."
 }
},
          { t: "h3", text: L("1. Framing (9 pts)", "1. Cadrage (9 pts)", "1. التأطير (9 نقاط)") },
          {
 "t": "table",
 "head": [
  {
   "en": "Rubric",
   "fr": "Rubrique"
  },
  {
   "en": "Proposed answer",
   "fr": "Réponse proposée"
  }
 ],
 "rows": [
  [
   {
    "en": "Requester",
    "fr": "Demandeur"
   },
   {
    "en": "The management of Total: it carries the request and decides. The government puts pressure on it.",
    "fr": "La direction de Total, porteuse de la demande et décideuse. Le gouvernement fait pression sur elle."
   }
  ],
  [
   {
    "en": "Trigger",
    "fr": "Élément déclencheur"
   },
   {
    "en": "The strike at Dunkerque since mid-December (offices occupied, plant stopped), the national strike call for 13 January and the summons by the Prime Minister.",
    "fr": "La grève à Dunkerque depuis mi-décembre (bureaux occupés, installations à l'arrêt), l'appel à la grève nationale du 13 janvier et la convocation par le 1er ministre."
   }
  ],
  [
   {
    "en": "Objective n (the request)",
    "fr": "Objectif n (la demande)"
   },
   {
    "en": "Stop the strike.",
    "fr": "Arrêter la grève."
   }
  ],
  [
   {
    "en": "Objective n+1",
    "fr": "Objectif n+1"
   },
   {
    "en": "Restore social dialogue and trust with the employees and unions: inform them and involve them in the future of the site.",
    "fr": "Rétablir le dialogue social et la confiance avec les salariés et les syndicats : les informer et les associer à l'avenir du site."
   }
  ],
  [
   {
    "en": "Objective n+2",
    "fr": "Objectif n+2"
   },
   {
    "en": "Get back a lasting social peace: no fuel shortage, no more losses, and a reorganisation of refining carried out in acceptable conditions.",
    "fr": "Retrouver une paix sociale durable : pas de pénurie de carburant, fin des pertes d'argent, et une réorganisation du raffinage menée dans des conditions acceptables."
   }
  ],
  [
   {
    "en": "Expected results of n+1",
    "fr": "Résultats attendus de n+1"
   },
   {
    "en": "Offices freed and work resumed; the 13 January strike cancelled or little followed; a works council held with a clear information calendar; written commitments on jobs, subcontractors included; no more news learned through rumours.",
    "fr": "Bureaux libérés et reprise du travail ; grève du 13 janvier annulée ou peu suivie ; Conseil d'entreprise tenu avec un calendrier d'information clair ; engagements écrits sur l'emploi, sous-traitants compris ; plus d'informations apprises par la rumeur."
   }
  ],
  [
   {
    "en": "Constraints / resources",
    "fr": "Contraintes / ressources"
   },
   {
    "en": "Constraints: 8 and 13 January; pressure of the government and politicians; 13.9 billion euros of profits against 550 job cuts; 620 people concerned, of whom 260 full-time equivalents at subcontractors; risk of shortage. Resources: financial means, five other refineries operated in France, the works council as a place for dialogue.",
    "fr": "Contraintes : 8 et 13 janvier ; pression du gouvernement et de la classe politique ; 13,9 milliards d'euros de profits face à 550 suppressions de postes ; 620 personnes concernées, dont 260 équivalents temps plein chez les sous-traitants ; risque de pénurie. Ressources : moyens financiers, cinq autres raffineries exploitées en France, le Conseil d'entreprise comme lieu de dialogue."
   }
  ],
  [
   {
    "en": "Solutions already tried",
    "fr": "Solutions tentées"
   },
   {
    "en": "Works council brought forward to 8 January, judged \"insuffisante\" by the unions. (Before that: no answer to the employees' questions, police and guards at the entrance.)",
    "fr": "Conseil d'entreprise avancé au 8 janvier, annonce jugée « insuffisante » par les syndicats. (Avant cela : aucune réponse aux questions des salariés, police et vigiles à l'entrée.)"
   }
  ]
 ]
},
          { t: "h3", text: L("2. Modelling (4 pts)", "2. Modélisation (4 pts)", "2. النمذجة (4 نقاط)") },
          { t: "svg", svg: svgTot, caption: L("Comment: information does not flow from management to the employees, who only learn through rumours and the unions. The unions hold the real link with the employees; the government acts as an external pressure on management.", "Commentaire : l'information ne passe pas de la direction aux salariés, qui n'apprennent que par la rumeur et les syndicats. Les syndicats détiennent le vrai lien avec les salariés ; le gouvernement agit comme une pression externe sur la direction.", "تعليق: المعلومة ما تتعدّاش من الإدارة للخدّامة. النقابات عندها الرابط الحقيقي.") },
          { t: "h3", text: L("3. Strategy (4 pts)", "3. Stratégie (4 pts)", "3. الاستراتيجية (4 نقاط)") },
          { t: "p", text: L("Exchanges are blocked and everything turns around the content (closure yes or no). Proposed rupture principle: <b>« Passer du contenu au processus »</b>: before discussing the closure, agree on <b>how</b> people will be informed and consulted (calendar, instance, guarantees). Complement: <b>« Recadrer le contexte »</b>, by giving a new meaning to the reorganisation (future of the site and of each person) instead of 'a plan to raise profits'.", "Les échanges sont bloqués et tout tourne autour du contenu (fermeture ou non). Principe de rupture proposé : <b>« Passer du contenu au processus »</b> : avant de discuter de la fermeture, se mettre d'accord sur <b>comment</b> les personnes seront informées et consultées (calendrier, instance, garanties). Complément : <b>« Recadrer le contexte »</b>, en donnant un nouveau sens à la réorganisation (avenir du site et de chacun) au lieu de « un plan pour augmenter les profits ».", "التبادل مسكّر والكلّ يدور على المحتوى (إغلاق ولّا لا). المبدأ المقترح: <b>من المحتوى للعملية</b>: قبل ما نحكيو على الإغلاق، نتّفقو <b>كيفاش</b> الناس باش تتعلم وتتشاور. وزادة <b>نعاودو نأطّرو السياق</b>.") },
          { t: "h3", text: L("4. Actions (3 pts)", "4. Actions (3 pts)", "4. الأفعال (3 نقاط)") },
          {
 "t": "list",
 "items": [
  {
   "en": "Immediate direct information of the Dunkerque employees by management, on site: what is decided, what is not, and when the rest will be known.",
   "fr": "Information immédiate et directe des salariés de Dunkerque par la direction, sur place : ce qui est décidé, ce qui ne l'est pas, et quand on saura le reste."
  },
  {
   "en": "Written commitment: no closure decision without consultation; a dialogue group (management, unions, subcontractors), if needed with a mediator, before 8 January.",
   "fr": "Engagement écrit : pas de décision de fermeture sans consultation ; un groupe de dialogue (direction, syndicats, sous-traitants), au besoin avec un médiateur, avant le 8 janvier."
  },
  {
   "en": "Concrete guarantees to discuss: transfers to the other French refineries, training, support for the subcontractors' staff.",
   "fr": "Des garanties concrètes à discuter : reclassement dans les autres raffineries françaises, formation, accompagnement du personnel des sous-traitants."
  },
  {
   "en": "Regulation: weekly information meeting (real time) and a follow-up committee for the commitments (deferred time).",
   "fr": "Régulation : point d'information hebdomadaire (temps réel) et comité de suivi des engagements (temps différé)."
  }
 ]
},
      {
 "t": "p",
 "text": {
  "en": "<b>Source:</b> Chapter 4 La démarche du changement (2024-25): slide 11 (framing), slides 12 and 13 (modelling), slides 16 to 20 (strategic principles), slides 21 and 22 (actions and regulation). Same answer structure as the teacher's \"Proposition de correction dérapage\". The content comes from the case text.",
  "fr": "<b>Source :</b> chapitre 4 La démarche du changement (2024-25) : diapositive 11 (cadrage), diapositives 12 et 13 (modélisation), diapositives 16 à 20 (principes stratégiques), diapositives 21 et 22 (actions et régulation). Même structure que la « Proposition de correction dérapage » de l'enseignante. Le contenu vient du texte du cas."
 }
}
        ] } }
    ]
  });

  /* ---------------- p10 exam 2022 LEGO ---------------- */
  var svgLego = graph("gLg", 640, 330, [
    { id: "pdg", x: 320, y: 40, label: "PDG Knudstorp", c: "#0072B2" },
    { id: "av", x: 110, y: 140, label: "Dir. audiovisuel", c: "#009E73" },
    { id: "jv", x: 320, y: 140, label: "Dir. jeux vidéo", c: "#009E73" },
    { id: "djek", x: 530, y: 140, label: "M. Djek (constr.)", c: "#CC79A7" },
    { id: "des", x: 530, y: 250, label: "Designers (constr.)", c: "#E69F00" },
    { id: "kk", x: 110, y: 250, label: "K. K. Kristiansen", c: "#999" }
  ], [["pdg", "av", "ok", true], ["pdg", "jv", "ok", true], ["pdg", "djek", "weak"], ["djek", "des", "none"], ["des", "pdg", "bad"], ["kk", "pdg", "weak"]]);
  SHContent.page("conduite.m4.p10", {
    subtitle: L("Session principale, 04/01/2022, 1h30, barème 8/4/4/4. Proposed answers.", "Session principale, 04/01/2022, 1h30, barème 8/4/4/4. Réponses proposées.", "الدورة الرئيسية، 04/01/2022، 8/4/4/4. أجوبة مقترحة."),
    blocks: [
      {
 "t": "svg",
 "svg": {
  "en": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"The three product directions\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><rect x=\"300\" y=\"26\" width=\"200\" height=\"56\" rx=\"10\" fill=\"#1B2430\"/><text x=\"400\" y=\"61\" font-size=\"20\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">CEO</text><line x1=\"400\" y1=\"82\" x2=\"400\" y2=\"112\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"140\" y1=\"112\" x2=\"660\" y2=\"112\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"140\" y1=\"112\" x2=\"140\" y2=\"132.2\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"140,146 132.5,132.2 147.5,132.2\" fill=\"#1B2430\"/><line x1=\"400\" y1=\"112\" x2=\"400\" y2=\"132.2\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"400,146 392.5,132.2 407.5,132.2\" fill=\"#1B2430\"/><line x1=\"660\" y1=\"112\" x2=\"660\" y2=\"132.2\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"660,146 652.5,132.2 667.5,132.2\" fill=\"#1B2430\"/><rect x=\"24\" y=\"150\" width=\"232\" height=\"60\" rx=\"10\" fill=\"#D55E00\"/><text x=\"140\" y=\"186.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">construction games</text><rect x=\"284\" y=\"150\" width=\"232\" height=\"60\" rx=\"10\" fill=\"#009E73\"/><text x=\"400\" y=\"186.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">video games</text><rect x=\"544\" y=\"150\" width=\"232\" height=\"60\" rx=\"10\" fill=\"#009E73\"/><text x=\"660\" y=\"186.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">audiovisual</text><rect x=\"70\" y=\"262\" width=\"142\" height=\"34\" rx=\"3\" fill=\"#D55E00\"/><rect x=\"78\" y=\"253\" width=\"22\" height=\"10\" rx=\"2\" fill=\"#D55E00\"/><rect x=\"112\" y=\"253\" width=\"22\" height=\"10\" rx=\"2\" fill=\"#D55E00\"/><rect x=\"146\" y=\"253\" width=\"22\" height=\"10\" rx=\"2\" fill=\"#D55E00\"/><rect x=\"180\" y=\"253\" width=\"22\" height=\"10\" rx=\"2\" fill=\"#D55E00\"/><rect x=\"104\" y=\"228\" width=\"74\" height=\"34\" rx=\"3\" fill=\"#E69F00\"/><rect x=\"112\" y=\"219\" width=\"22\" height=\"10\" rx=\"2\" fill=\"#E69F00\"/><rect x=\"146\" y=\"219\" width=\"22\" height=\"10\" rx=\"2\" fill=\"#E69F00\"/><rect x=\"330\" y=\"228\" width=\"140\" height=\"68\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"2.5\"/><path d=\"M385,245 L385,279 L418,262 Z\" fill=\"#009E73\"/><rect x=\"590\" y=\"228\" width=\"140\" height=\"68\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"2.5\"/><path d=\"M600,262 q12,-40 24,0 t24,0 t24,0 t24,0\" fill=\"none\" stroke=\"#009E73\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"140\" y=\"318\" font-size=\"18\" text-anchor=\"middle\" fill=\"#A34700\" font-weight=\"700\">worried</text><text x=\"400\" y=\"318\" font-size=\"18\" text-anchor=\"middle\" fill=\"#00704F\" font-weight=\"700\">enthusiastic director</text><text x=\"660\" y=\"318\" font-size=\"18\" text-anchor=\"middle\" fill=\"#00704F\" font-weight=\"700\">enthusiastic director</text></svg>",
  "fr": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"Les trois directions de produits\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><rect x=\"300\" y=\"26\" width=\"200\" height=\"56\" rx=\"10\" fill=\"#1B2430\"/><text x=\"400\" y=\"61\" font-size=\"20\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">PDG</text><line x1=\"400\" y1=\"82\" x2=\"400\" y2=\"112\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"140\" y1=\"112\" x2=\"660\" y2=\"112\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"140\" y1=\"112\" x2=\"140\" y2=\"132.2\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"140,146 132.5,132.2 147.5,132.2\" fill=\"#1B2430\"/><line x1=\"400\" y1=\"112\" x2=\"400\" y2=\"132.2\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"400,146 392.5,132.2 407.5,132.2\" fill=\"#1B2430\"/><line x1=\"660\" y1=\"112\" x2=\"660\" y2=\"132.2\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"660,146 652.5,132.2 667.5,132.2\" fill=\"#1B2430\"/><rect x=\"24\" y=\"150\" width=\"232\" height=\"60\" rx=\"10\" fill=\"#D55E00\"/><text x=\"140\" y=\"186.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">jeux de construction</text><rect x=\"284\" y=\"150\" width=\"232\" height=\"60\" rx=\"10\" fill=\"#009E73\"/><text x=\"400\" y=\"186.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">jeux vidéo</text><rect x=\"544\" y=\"150\" width=\"232\" height=\"60\" rx=\"10\" fill=\"#009E73\"/><text x=\"660\" y=\"186.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">audiovisuel</text><rect x=\"70\" y=\"262\" width=\"142\" height=\"34\" rx=\"3\" fill=\"#D55E00\"/><rect x=\"78\" y=\"253\" width=\"22\" height=\"10\" rx=\"2\" fill=\"#D55E00\"/><rect x=\"112\" y=\"253\" width=\"22\" height=\"10\" rx=\"2\" fill=\"#D55E00\"/><rect x=\"146\" y=\"253\" width=\"22\" height=\"10\" rx=\"2\" fill=\"#D55E00\"/><rect x=\"180\" y=\"253\" width=\"22\" height=\"10\" rx=\"2\" fill=\"#D55E00\"/><rect x=\"104\" y=\"228\" width=\"74\" height=\"34\" rx=\"3\" fill=\"#E69F00\"/><rect x=\"112\" y=\"219\" width=\"22\" height=\"10\" rx=\"2\" fill=\"#E69F00\"/><rect x=\"146\" y=\"219\" width=\"22\" height=\"10\" rx=\"2\" fill=\"#E69F00\"/><rect x=\"330\" y=\"228\" width=\"140\" height=\"68\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"2.5\"/><path d=\"M385,245 L385,279 L418,262 Z\" fill=\"#009E73\"/><rect x=\"590\" y=\"228\" width=\"140\" height=\"68\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"2.5\"/><path d=\"M600,262 q12,-40 24,0 t24,0 t24,0 t24,0\" fill=\"none\" stroke=\"#009E73\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"140\" y=\"318\" font-size=\"18\" text-anchor=\"middle\" fill=\"#A34700\" font-weight=\"700\">inquiets</text><text x=\"400\" y=\"318\" font-size=\"18\" text-anchor=\"middle\" fill=\"#00704F\" font-weight=\"700\">directeur enthousiaste</text><text x=\"660\" y=\"318\" font-size=\"18\" text-anchor=\"middle\" fill=\"#00704F\" font-weight=\"700\">directeur enthousiaste</text></svg>",
  "aeb": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"الإدارات الثلاثة\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><rect x=\"300\" y=\"26\" width=\"200\" height=\"56\" rx=\"10\" fill=\"#1B2430\"/><text x=\"400\" y=\"61\" font-size=\"20\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">المدير العام</text><line x1=\"400\" y1=\"82\" x2=\"400\" y2=\"112\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"140\" y1=\"112\" x2=\"660\" y2=\"112\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"140\" y1=\"112\" x2=\"140\" y2=\"132.2\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"140,146 132.5,132.2 147.5,132.2\" fill=\"#1B2430\"/><line x1=\"400\" y1=\"112\" x2=\"400\" y2=\"132.2\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"400,146 392.5,132.2 407.5,132.2\" fill=\"#1B2430\"/><line x1=\"660\" y1=\"112\" x2=\"660\" y2=\"132.2\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"660,146 652.5,132.2 667.5,132.2\" fill=\"#1B2430\"/><rect x=\"24\" y=\"150\" width=\"232\" height=\"60\" rx=\"10\" fill=\"#D55E00\"/><text x=\"140\" y=\"186.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">ألعاب البناء</text><rect x=\"284\" y=\"150\" width=\"232\" height=\"60\" rx=\"10\" fill=\"#009E73\"/><text x=\"400\" y=\"186.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">ألعاب الفيديو</text><rect x=\"544\" y=\"150\" width=\"232\" height=\"60\" rx=\"10\" fill=\"#009E73\"/><text x=\"660\" y=\"186.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">سمعي بصري</text><rect x=\"70\" y=\"262\" width=\"142\" height=\"34\" rx=\"3\" fill=\"#D55E00\"/><rect x=\"78\" y=\"253\" width=\"22\" height=\"10\" rx=\"2\" fill=\"#D55E00\"/><rect x=\"112\" y=\"253\" width=\"22\" height=\"10\" rx=\"2\" fill=\"#D55E00\"/><rect x=\"146\" y=\"253\" width=\"22\" height=\"10\" rx=\"2\" fill=\"#D55E00\"/><rect x=\"180\" y=\"253\" width=\"22\" height=\"10\" rx=\"2\" fill=\"#D55E00\"/><rect x=\"104\" y=\"228\" width=\"74\" height=\"34\" rx=\"3\" fill=\"#E69F00\"/><rect x=\"112\" y=\"219\" width=\"22\" height=\"10\" rx=\"2\" fill=\"#E69F00\"/><rect x=\"146\" y=\"219\" width=\"22\" height=\"10\" rx=\"2\" fill=\"#E69F00\"/><rect x=\"330\" y=\"228\" width=\"140\" height=\"68\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"2.5\"/><path d=\"M385,245 L385,279 L418,262 Z\" fill=\"#009E73\"/><rect x=\"590\" y=\"228\" width=\"140\" height=\"68\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"2.5\"/><path d=\"M600,262 q12,-40 24,0 t24,0 t24,0 t24,0\" fill=\"none\" stroke=\"#009E73\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"140\" y=\"318\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#A34700\" font-weight=\"700\">خايفين</text><text x=\"400\" y=\"318\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#00704F\" font-weight=\"700\">مدير متحمّس</text><text x=\"660\" y=\"318\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#00704F\" font-weight=\"700\">مدير متحمّس</text></svg>"
 },
 "caption": {
  "en": "The three directions of the case: the brick designers are the ones who worry; the two other directors support the new strategy.",
  "fr": "Les trois directions du cas : ce sont les designers de la brique qui s'inquiètent ; les deux autres directeurs soutiennent la nouvelle stratégie.",
  "aeb": "الإدارات الثلاثة في الحالة: مصمّمين البريك هوما الخايفين، والمديرين الآخرين مع الاستراتيجية الجديدة."
 }
},
      { t: "exercise", title: L("Exam 2022: LEGO's new strategic choices", "Examen 2022 : les nouveaux choix stratégiques de LEGO", "امتحان 2022: " + B("LEGO")), source: L("Exam RT5 2021-2022, session principale, 04-01-2022, Héla MZABI (BIO5/IIA5/GL5/RT5)", "Examen RT5 2021-2022, session principale, 04-01-2022, Héla MZABI (BIO5/IIA5/GL5/RT5)", "امتحان 2022، الدورة الرئيسية"), points: "8 / 4 / 4 / 4", scan: S + "e2022_p1x.webp",
        statement: {
 "en": "Apply the different steps of change management, namely:<ol><li>The framing of the request. (8 pts)</li><li>The modelling of the actors. (4 pts)</li><li>The strategic reflection. (4 pts)</li><li>The actions to engage. (4 pts)</li></ol>",
 "fr": "Appliquez les différentes étapes de la conduite du changement à savoir :<ol><li>Le cadrage de la demande. (8pts)</li><li>La modélisation des acteurs. (4pts)</li><li>La réflexion stratégique. (4pts)</li><li>Les actions à engager. (4pts)</li></ol>"
},
        blocks: [
          FIG("e2022_p2.webp", L("Page 2 of the exam.", "Page 2 de l'examen.", "الصفحة 2.")),
          FIG("e2022_p3.webp", L("Page 3 of the exam.", "Page 3 de l'examen.", "الصفحة 3.")),
          { t: "callout", kind: "tip", title: L("The case in short", "Le cas en bref", "الحالة باختصار"), text: L("« Les nouveaux choix stratégiques de LEGO ». Founded in 1932 by Ole Kirk Kristiansen. In the 2000s, diversification (video games, parks) to the detriment of the brick; simplified kits; turnover down 24%. Kjeld Kirk Kristiansen leaves management but stays main shareholder and vice-president; Jorgen Vig Knudstorp (Harvard, MIT) becomes CEO: layoffs, parks and plants closed. « La maison brûle… Nous sommes à court de liquidités … nous ne nous en remettrons pas ». The patent is about to fall into the public domain, so copies will appear. New choice: back to fundamentals, the brick plus digital (TV, films, video games); 200 designers to convince. The audiovisual and video-game directors are enthusiastic; M. Djek, recently named director of 'jeux de construction', is upset, has no privileged relations and takes time to observe; the designers are sad, mistrustful and afraid to be next. Djek calls you, as a consulting firm, to have the choice accepted by his designers.", "« Les nouveaux choix stratégiques de LEGO ». Fondée en 1932 par Ole Kirk Kristiansen. Dans les années 2000, diversification (jeux vidéo, parcs) au détriment de la brique ; kits simplifiés ; chiffre d'affaires en baisse de 24 %. Kjeld Kirk Kristiansen quitte la direction mais reste actionnaire principal et vice-président ; Jorgen Vig Knudstorp (Harvard, MIT) devient PDG : licenciements, parcs et usines fermés. « La maison brûle… Nous sommes à court de liquidités … nous ne nous en remettrons pas ». Le brevet va tomber dans le domaine public : des copies vont apparaître. Nouveau choix : retour aux fondamentaux, la brique plus le numérique (TV, films, jeux vidéo) ; 200 designers à convaincre. Les directeurs audiovisuel et jeux vidéo sont enthousiastes ; M. Djek, récemment nommé directeur « jeux de construction », est contrarié, n'a pas de relations privilégiées et prend le temps d'observer ; les designers sont tristes, méfiants et ont peur d'être les prochains. Djek fait appel à vous, cabinet de conseil, pour faire accepter le choix par ses designers.", "شركة " + B("LEGO") + " تنوّعت وخسرت؛ المدير العام الجديد سكّر مصانع وسرّح. « La maison brûle ». الرجوع للطوبة مع الرقمي. مديري السمعي البصري والألعاب فرحانين؛ السيّد " + B("Djek") + " (جديد) مقلّق؛ المصمّمين حزانى وخايفين. " + B("Djek") + " يطلب منك تخلّي المصمّمين يقبلو الاختيار.") }
        ],
        hint: L("Notice the CEO's sentence: it is a burning platform (module 3). Who is the requester, and who decides the strategy?", "Remarquez la phrase du PDG : c'est une plateforme en feu (module 3). Qui est le demandeur, et qui décide de la stratégie ?", "لاحظ جملة المدير العام: منصّة تشعل. شكون صاحب الطلب وشكون يقرّر؟"),
        official: false,
        solution: { blocks: [
          {
 "t": "callout",
 "kind": "warning",
 "title": {
  "en": "Proposed answer, no official correction",
  "fr": "Réponse proposée, pas de correction officielle"
 },
 "text": {
  "en": "No official correction of this exam was found in the files. The answer follows the structure of the teacher's TD corrections. Other strategies are acceptable if you justify them with the \"contexte d'application\" of slide 18.",
  "fr": "Aucune correction officielle de cet examen n'a été trouvée dans les fichiers. La réponse suit la structure des corrections de TD de l'enseignante. D'autres stratégies sont acceptables si vous les justifiez par le « contexte d'application » de la diapositive 18."
 }
},
          { t: "h3", text: L("1. Framing (8 pts)", "1. Cadrage (8 pts)", "1. التأطير (8 نقاط)") },
          {
 "t": "table",
 "head": [
  {
   "en": "Rubric",
   "fr": "Rubrique"
  },
  {
   "en": "Proposed answer",
   "fr": "Réponse proposée"
  }
 ],
 "rows": [
  [
   {
    "en": "Requester",
    "fr": "Demandeur"
   },
   {
    "en": "M. Djek, product director \"jeux de construction\", recently appointed: he carries the request. The CEO, J. V. Knudstorp, asked him to convince the designers and remains the decision-maker for the strategy.",
    "fr": "M. Djek, directeur de produits « jeux de construction », récemment nommé : il porte la demande. Le PDG, J. V. Knudstorp, l'a chargé de convaincre les designers et reste le décideur de la stratégie."
   }
  ],
  [
   {
    "en": "Trigger",
    "fr": "Élément déclencheur"
   },
   {
    "en": "The new strategic choice (the brick plus digital media) and the mistrust of his designers after the layoffs: they are sad and fear being next.",
    "fr": "Le nouveau choix stratégique (la brique et le numérique) et la méfiance de ses designers après les licenciements : ils sont tristes et craignent d'être les prochains."
   }
  ],
  [
   {
    "en": "Objective n (the request)",
    "fr": "Objectif n (la demande)"
   },
   {
    "en": "Have this strategic choice accepted by the designers of the \"jeux de construction\" department.",
    "fr": "Faire accepter ce choix stratégique aux designers de la direction « jeux de construction »."
   }
  ],
  [
   {
    "en": "Objective n+1",
    "fr": "Objectif n+1"
   },
   {
    "en": "Get these designers committed to the project: stay innovative and creative, and propose new construction games that customers like.",
    "fr": "Engager ces designers dans le projet : rester innovants et créatifs, et proposer de nouveaux jeux de construction qui plaisent aux clients."
   }
  ],
  [
   {
    "en": "Objective n+2",
    "fr": "Objectif n+2"
   },
   {
    "en": "Not lose market share to the copies; ensure the survival of the \"brique en plastique\" branch and, in the end, of Lego.",
    "fr": "Ne pas perdre de parts de marché face aux copies ; assurer la survie de la branche « brique en plastique » et, à terme, celle de Lego."
   }
  ],
  [
   {
    "en": "Expected results of n+1",
    "fr": "Résultats attendus de n+1"
   },
   {
    "en": "The designers propose new concepts; few departures; common projects with the audiovisual and video-game teams; Djek talks with his teams regularly and is recognised as their director.",
    "fr": "Les designers proposent de nouveaux concepts ; peu de départs ; projets communs avec les équipes audiovisuel et jeux vidéo ; Djek échange régulièrement avec ses équipes et est reconnu comme leur directeur."
   }
  ],
  [
   {
    "en": "Constraints / resources",
    "fr": "Contraintes / ressources"
   },
   {
    "en": "Constraints: lack of cash, patent about to expire, fear after the layoffs, no trust in the CEO's plans, a new director without close links. Resources: Djek's experience, the designers' know-how, two enthusiastic directors, the CEO's support, the brand.",
    "fr": "Contraintes : manque de liquidités, brevet bientôt dans le domaine public, peur après les licenciements, aucune confiance dans les plans du PDG, directeur nouveau et sans liens privilégiés. Ressources : l'expérience de Djek, le savoir-faire des designers, deux directeurs enthousiastes, le soutien du PDG, la marque."
   }
  ],
  [
   {
    "en": "Solutions already tried",
    "fr": "Solutions tentées"
   },
   {
    "en": "None really: Djek thought of holding meetings, then changed his mind and preferred to observe first. This silence increased the mistrust.",
    "fr": "Aucune réellement : Djek a pensé faire des réunions puis s'est ravisé et a préféré observer. Ce silence a augmenté la méfiance."
   }
  ]
 ]
},
          { t: "h3", text: L("2. Modelling (4 pts)", "2. Modélisation (4 pts)", "2. النمذجة (4 نقاط)") },
          { t: "svg", svg: svgLego, caption: {
 "en": "Comment: the CEO can rely on two enthusiastic directors. Djek is asked to convince but has no real link with his designers, who trust neither him nor the CEO. The missing link is Djek - designers.",
 "fr": "Commentaire : le PDG peut s'appuyer sur deux directeurs enthousiastes. Djek est chargé de convaincre mais n'a pas de vrai lien avec ses designers, qui ne font confiance ni à lui ni au PDG. Le lien à construire est Djek - designers."
} },
          { t: "h3", text: L("3. Strategy (4 pts)", "3. Stratégie (4 pts)", "3. الاستراتيجية (4 نقاط)") },
          { t: "p", text: L("The designers are uncomfortable with a situation they read negatively (they think the brick is being sacrificed, when in fact the strategy puts it back at the centre). Proposed principle: <b>« Recadrer le contexte »</b>, to give a new meaning: the brick is the heart of the new strategy, and digital is a way to make it live. Then an evolutionary path: <b>« Agir localement pour essaimer globalement »</b> with a pilot team, and <b>« Rendre le système auteur et acteur »</b> by involving designer representatives in defining the new ranges.", "Les designers sont mal à l'aise face à une situation qu'ils lisent négativement (ils pensent que la brique est sacrifiée, alors que la stratégie la remet au centre). Principe proposé : <b>« Recadrer le contexte »</b>, pour donner un nouveau sens : la brique est le cœur de la nouvelle stratégie, et le numérique est un moyen de la faire vivre. Puis un chemin évolutif : <b>« Agir localement pour essaimer globalement »</b> avec une équipe pilote, et <b>« Rendre le système auteur et acteur »</b> en associant des représentants des designers à la définition des nouvelles gammes.", "المصمّمين قارين الوضعية بالسلبي. المبدأ المقترح: <b>نعاودو نأطّرو السياق</b>: الطوبة هي قلب الاستراتيجية والرقمي وسيلة. ومن بعد <b>نخدمو محلّيا</b> بفريق تجريبي، و <b>النظام مؤلّف وفاعل</b>.") },
          { t: "h3", text: L("4. Actions (4 pts)", "4. Actions (4 pts)", "4. الأفعال (4 نقاط)") },
          {
 "t": "list",
 "items": [
  {
   "en": "Djek meets his designers, first one by one (listening to the fears), then together with the CEO: the brick stays at the heart of the strategy; clear words on the future of the team.",
   "fr": "Djek rencontre ses designers, d'abord un par un (écoute des peurs), puis en réunion avec le PDG : la brique reste au cœur de la stratégie ; parole claire sur l'avenir de l'équipe."
  },
  {
   "en": "A mixed pilot team (volunteer designers, video games, audiovisual) works on a first product; the result is presented and celebrated (quick win).",
   "fr": "Une équipe pilote mixte (designers volontaires, jeux vidéo, audiovisuel) travaille sur un premier produit ; le résultat est présenté et célébré (victoire rapide)."
  },
  {
   "en": "Training in digital tools; recognition of the creations.",
   "fr": "Formation aux outils numériques ; reconnaissance des créations."
  },
  {
   "en": "Regulation: weekly point with the pilot team (real time), monthly review with the CEO (deferred time), follow-up of departures and ideas.",
   "fr": "Régulation : point hebdomadaire avec l'équipe pilote (temps réel), bilan mensuel avec le PDG (temps différé), suivi des départs et des idées."
  }
 ]
},
      {
 "t": "p",
 "text": {
  "en": "<b>Source:</b> Chapter 4 La démarche du changement (2024-25): slide 11 (framing), slides 12 and 13 (modelling), slides 16 to 20 (strategic principles), slides 21 and 22 (actions and regulation). Same answer structure as the teacher's \"Proposition de correction dérapage\". The content comes from the case text.",
  "fr": "<b>Source :</b> chapitre 4 La démarche du changement (2024-25) : diapositive 11 (cadrage), diapositives 12 et 13 (modélisation), diapositives 16 à 20 (principes stratégiques), diapositives 21 et 22 (actions et régulation). Même structure que la « Proposition de correction dérapage » de l'enseignante. Le contenu vient du texte du cas."
 }
}
        ] } }
    ]
  });

  /* ---------------- p11 exam 2024 resit SEB ---------------- */
  SHContent.page("conduite.m4.p11", {
    subtitle: L("Session de contrôle, 29/1/2024, 1h00, barème 4-16. A diagnostic-type question, like the Danone TD. Proposed answers.", "Session de contrôle, 29/1/2024, 1h00, barème 4-16. Une question de type diagnostic, comme le TD Danone. Réponses proposées.", "دورة التدارك، 29/1/2024، ساعة، 4-16. سؤال تشخيص كيما TD " + B("Danone") + ". أجوبة مقترحة."),
    blocks: [
      {
 "t": "svg",
 "svg": {
  "en": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 320\" role=\"img\" aria-label=\"SEB in 2005 and 2006\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"320\" rx=\"14\" fill=\"#F7F9FC\"/><rect x=\"24\" y=\"30\" width=\"236\" height=\"250\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#8A94A3\" stroke-width=\"2.5\"/><text x=\"142\" y=\"161.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\"></text><text x=\"142\" y=\"62\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">sales 2005</text><line x1=\"50\" y1=\"96\" x2=\"234\" y2=\"96\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><rect x=\"70\" y=\"96\" width=\"54\" height=\"128\" rx=\"2\" fill=\"#D55E00\"/><rect x=\"160\" y=\"96\" width=\"54\" height=\"63\" rx=\"2\" fill=\"#E69F00\"/><text x=\"97\" y=\"248\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">-5.3%</text><text x=\"187\" y=\"184\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">-2.6%</text><text x=\"97\" y=\"270\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1B2430\">France</text><text x=\"187\" y=\"206\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1B2430\">other EU</text><rect x=\"282\" y=\"30\" width=\"236\" height=\"250\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#8A94A3\" stroke-width=\"2.5\"/><text x=\"400\" y=\"161.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\"></text><text x=\"400\" y=\"62\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">net profit 2005</text><text x=\"400\" y=\"146\" font-size=\"40\" text-anchor=\"middle\" fill=\"#D55E00\" font-weight=\"700\">-21.4%</text><text x=\"400\" y=\"196\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">down to</text><text x=\"400\" y=\"232\" font-size=\"22\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">103 M euros</text><rect x=\"540\" y=\"30\" width=\"236\" height=\"250\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#8A94A3\" stroke-width=\"2.5\"/><text x=\"658\" y=\"161.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\"></text><text x=\"658\" y=\"62\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">France 2006</text><text x=\"658\" y=\"146\" font-size=\"40\" text-anchor=\"middle\" fill=\"#D55E00\" font-weight=\"700\">890</text><text x=\"658\" y=\"180\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">jobs cut</text><text x=\"658\" y=\"228\" font-size=\"20\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">3 sites closed</text></svg>",
  "fr": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 320\" role=\"img\" aria-label=\"SEB en 2005 et 2006\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"320\" rx=\"14\" fill=\"#F7F9FC\"/><rect x=\"24\" y=\"30\" width=\"236\" height=\"250\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#8A94A3\" stroke-width=\"2.5\"/><text x=\"142\" y=\"161.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\"></text><text x=\"142\" y=\"62\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">ventes 2005</text><line x1=\"50\" y1=\"96\" x2=\"234\" y2=\"96\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><rect x=\"70\" y=\"96\" width=\"54\" height=\"128\" rx=\"2\" fill=\"#D55E00\"/><rect x=\"160\" y=\"96\" width=\"54\" height=\"63\" rx=\"2\" fill=\"#E69F00\"/><text x=\"97\" y=\"248\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">-5,3 %</text><text x=\"187\" y=\"184\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">-2,6 %</text><text x=\"97\" y=\"270\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1B2430\">France</text><text x=\"187\" y=\"206\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1B2430\">reste UE</text><rect x=\"282\" y=\"30\" width=\"236\" height=\"250\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#8A94A3\" stroke-width=\"2.5\"/><text x=\"400\" y=\"161.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\"></text><text x=\"400\" y=\"62\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">bénéfice net 2005</text><text x=\"400\" y=\"146\" font-size=\"40\" text-anchor=\"middle\" fill=\"#D55E00\" font-weight=\"700\">-21,4 %</text><text x=\"400\" y=\"196\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">ramené à</text><text x=\"400\" y=\"232\" font-size=\"22\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">103 M d'euros</text><rect x=\"540\" y=\"30\" width=\"236\" height=\"250\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#8A94A3\" stroke-width=\"2.5\"/><text x=\"658\" y=\"161.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\"></text><text x=\"658\" y=\"62\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">France 2006</text><text x=\"658\" y=\"146\" font-size=\"40\" text-anchor=\"middle\" fill=\"#D55E00\" font-weight=\"700\">890</text><text x=\"658\" y=\"180\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">emplois supprimés</text><text x=\"658\" y=\"228\" font-size=\"20\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">3 sites fermés</text></svg>",
  "aeb": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 320\" role=\"img\" aria-label=\"SEB في 2005 و2006\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"320\" rx=\"14\" fill=\"#F7F9FC\"/><rect x=\"24\" y=\"30\" width=\"236\" height=\"250\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#8A94A3\" stroke-width=\"2.5\"/><text x=\"142\" y=\"161.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\"></text><text x=\"142\" y=\"62\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">المبيعات 2005</text><line x1=\"50\" y1=\"96\" x2=\"234\" y2=\"96\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><rect x=\"70\" y=\"96\" width=\"54\" height=\"128\" rx=\"2\" fill=\"#D55E00\"/><rect x=\"160\" y=\"96\" width=\"54\" height=\"63\" rx=\"2\" fill=\"#E69F00\"/><text x=\"97\" y=\"248\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">-5.3%</text><text x=\"187\" y=\"184\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">-2.6%</text><text x=\"97\" y=\"270\" font-size=\"16\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">فرنسا</text><text x=\"187\" y=\"206\" font-size=\"16\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">بقية أوروبا</text><rect x=\"282\" y=\"30\" width=\"236\" height=\"250\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#8A94A3\" stroke-width=\"2.5\"/><text x=\"400\" y=\"161.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\"></text><text x=\"400\" y=\"62\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">الربح 2005</text><text x=\"400\" y=\"146\" font-size=\"40\" text-anchor=\"middle\" fill=\"#D55E00\" font-weight=\"700\">-21.4%</text><text x=\"400\" y=\"196\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">هبط لـ</text><text x=\"400\" y=\"232\" font-size=\"22\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">103 مليون يورو</text><rect x=\"540\" y=\"30\" width=\"236\" height=\"250\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#8A94A3\" stroke-width=\"2.5\"/><text x=\"658\" y=\"161.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\"></text><text x=\"658\" y=\"62\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">فرنسا 2006</text><text x=\"658\" y=\"146\" font-size=\"40\" text-anchor=\"middle\" fill=\"#D55E00\" font-weight=\"700\">890</text><text x=\"658\" y=\"180\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">خدمة تنحّات</text><text x=\"658\" y=\"228\" font-size=\"20\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">3 مواقع تسكّرو</text></svg>"
 },
 "caption": {
  "en": "The situation before the strategies: figures quoted in the case text. They are the starting point of the diagnosis.",
  "fr": "La situation avant les stratégies : chiffres cités dans le texte du cas. C'est le point de départ du diagnostic.",
  "aeb": "الوضعية قبل الاستراتيجيات <bdi dir=\"ltr\">(stratégies)</bdi>: الأرقام من نصّ الحالة. من هنا يبدا التشخيص <bdi dir=\"ltr\">(diagnostic)</bdi>."
 }
},
      { t: "exercise", title: L("Exam 2024 (resit): SEB reinvents its classics", "Examen 2024 (contrôle) : SEB réinvente ses grands classiques", "امتحان 2024 (تدارك): " + B("SEB")), source: L("Exam 2023-2024, session de contrôle, 29/1/2024, Héla Mzabi (GL5/CH5/BIO5/IIA5/RT5)", "Examen 2023-2024, session de contrôle, 29/1/2024, Héla Mzabi (GL5/CH5/BIO5/IIA5/RT5)", "امتحان 2024، دورة التدارك"), points: "4 + 16", scan: S + "e2024c_q.webp",
        statement: {
 "en": "QUESTIONS:<ol><li>Present the SEB group. Then present the situation of the company.</li><li>What are the 4 strategies adopted by the group in order to remain market leader.<br>- Identify the problems that led to each of these strategies<br>- Determine the actions proposed to carry out each of these strategies.</li></ol>NB: Your answers must be clear, precise and short. Get to the point.<br>Take care of your presentation and handwriting, they will be taken into account.",
 "fr": "QUESTIONS :<ol><li>Présentez le groupe SEB. Puis présentez la situation de l'entreprise.</li><li>Quelles sont les 4 stratégies adoptées par le groupe afin de rester leader sur le marché.<br>- Identifier les problèmes qui ont conduit à la mise en place de chacune de ces stratégies<br>- Déterminez les actions proposées pour mener à bien chacune de ces stratégies.</li></ol>NB : Vos réponses doivent être claires, précises et courtes. Allez à l'essentiel.<br>Soignez votre présentation et votre écriture, elles seront prises en compte."
},
        blocks: [
          FIG("e2024c_p1.webp", L("The case text, page 1 (« SEB REINVENTE SES GRANDS CLASSIQUES »).", "Le texte du cas, page 1 (« SEB REINVENTE SES GRANDS CLASSIQUES »).", "نصّ الحالة، الصفحة 1.")),
          FIG("e2024c_p2.webp", L("The case text, page 2.", "Le texte du cas, page 2.", "نصّ الحالة، الصفحة 2."))
        ],
        hint: L("The text is already cut into 4 numbered paragraphs: one strategy each. For each, write Diagnostic (problem), Strategy, Actions, exactly like the teacher's Danone correction (page 14).", "Le texte est déjà découpé en 4 paragraphes numérotés : une stratégie chacun. Pour chacun, écrivez Diagnostic (problème), Stratégie, Actions, exactement comme la correction Danone de l'enseignante (page 14).", "النصّ مقسوم 4 فقرات: استراتيجية في كل وحدة. لكل وحدة اكتب التشخيص، الاستراتيجية، الأفعال كيما تصحيح " + B("Danone") + "."),
        official: false,
        solution: { blocks: [
          { t: "h3", text: L("Q1. The group and its situation (4 pts)", "Q1. Le groupe et sa situation (4 pts)", "Q1. المجموعة ووضعيتها (4 نقاط)") },
          { t: "p", text: {
 "en": "<b>Presentation:</b> SEB was created in 1857 by Antoine Lescure, a tinsmith; a family business that became a public limited company named SEB in 1952, then the world leader in small domestic equipment. SEB = Société d'Emboutissage de Bourgogne. More than 7 000 people in France; brands or subsidiaries named in the text: Krups, Moulinex, Supor. <b>Situation:</b> sales down in 2005 (-5.3% in France, -2.6% in the other EU countries); 2005 net profit down 21.4% to 103 million euros; 890 jobs cut in 2006 because of Chinese competition; three French sites closed and fewer staff at Vernon; a mature market eaten away by low-price products from China or Korea. The net result was 146 million euros in 2009.",
 "fr": "<b>Présentation</b> : SEB a été créée en 1857 par Antoine Lescure, rétameur ; entreprise familiale devenue société anonyme appelée SEB en 1952, puis groupe leader mondial du petit équipement domestique. SEB = Société d'Emboutissage de Bourgogne. Plus de 7 000 personnes en France ; marques ou filiales citées dans le texte : Krups, Moulinex, Supor. <b>Situation</b> : ventes en recul en 2005 (-5,3 % en France, -2,6 % dans les autres pays de l'UE) ; bénéfice net 2005 en baisse de 21,4 % à 103 millions d'euros ; 890 emplois supprimés en 2006 face à la concurrence chinoise ; trois sites français fermés et effectifs de Vernon en baisse ; marché mature grignoté par les produits à bas prix venus de Chine ou de Corée. Le résultat net était de 146 millions d'euros en 2009."
} },
          { t: "h3", text: L("Q2. The four strategies (16 pts)", "Q2. Les quatre stratégies (16 pts)", "Q2. الأربعة استراتيجيات (16 نقطة)") },
          {
 "t": "table",
 "head": [
  {
   "en": "Strategy",
   "fr": "Stratégie"
  },
  {
   "en": "Problem (diagnostic)",
   "fr": "Problème (diagnostic)"
  },
  {
   "en": "Actions",
   "fr": "Actions"
  }
 ],
 "rows": [
  [
   {
    "en": "1. Turn to emerging markets",
    "fr": "1. Se tourner vers les marchés émergents"
   },
   {
    "en": "No strong growth possible in Europe; falling sales; production costs too high against Chinese competition.",
    "fr": "Pas de croissance importante possible en Europe ; ventes en recul ; coûts de production élevés face à la concurrence chinoise."
   },
   {
    "en": "Take control of Supor (number one in cookware in China); aim at Asia (more than 30% of sales within a year) and at countries with low equipment rates (Brazil, Russia, India, China); move the assembly of entry-level products to Asia (kettles, toasters, filter coffee makers).",
    "fr": "Prise de contrôle de Supor (numéro un chinois des articles de cuisine) ; viser l'Asie (plus de 30 % des ventes dans un an) et les pays à faible taux d'équipement (Brésil, Russie, Inde, Chine) ; délocaliser en Asie l'assemblage de l'entrée de gamme (bouilloires, grille-pains, cafetières à filtre)."
   }
  ],
  [
   {
    "en": "2. Remaster the old successes, at higher prices",
    "fr": "2. Remastériser les vieux succès, à des prix plus chers"
   },
   {
    "en": "Need to confirm its place as world leader; new needs, such as growing tea consumption in Europe.",
    "fr": "Besoin de confirmer sa place de leader mondial ; nouveaux besoins, comme la consommation croissante du thé en Europe."
   },
   {
    "en": "Give old standards a new youth (almost all of the 200 to 250 appliances launched each year): Krups kettle with temperature control (120 euros), Nutricook (200 euros), self-cleaning iron, fryer with one spoon of oil (135 euros, more than 2 million sold since 2006).",
    "fr": "Donner une nouvelle jeunesse aux vieux standards (quasi-totalité des 200 à 250 appareils sortis chaque année) : bouilloire Krups à température contrôlée (120 euros), Nutricook (200 euros), fer à semelle autonettoyante, friteuse à une cuillère d'huile (135 euros, plus de 2 millions vendues depuis 2006)."
   }
  ],
  [
   {
    "en": "3. Innovation at the heart of the model",
    "fr": "3. L'innovation au cœur du modèle économique"
   },
   {
    "en": "Mature market eaten away by low-price products from China or Korea; the example of Moulinex, bankrupt in 2001 after cutting its margins.",
    "fr": "Marché mature grignoté par les produits à bas prix venus de Chine ou de Corée ; l'exemple de Moulinex, en dépôt de bilan en 2001 à force de tirer sur ses marges."
   },
   {
    "en": "Never compromise on the R&D budget: about 50 million euros (1.5% of turnover); more than 700 researchers, engineers and designers; about a hundred patents a year; marketing teams visit kitchens to track new trends.",
    "fr": "« Ne jamais transiger sur le budget Recherche et Développement » : environ 50 millions d'euros (1,5 % du chiffre d'affaires) ; plus de 700 chercheurs, ingénieurs et designers ; une centaine de brevets par an ; équipes marketing dans les cuisines pour traquer les tendances."
   }
  ],
  [
   {
    "en": "4. Cross-functional work and partnerships",
    "fr": "4. Transversalité et partenariats"
   },
   {
    "en": "Discoveries do not always lead to real products; quarrels of pride between researchers and marketing.",
    "fr": "Les trouvailles ne débouchent pas toujours sur de vrais produits ; querelles de susceptibilités entre chercheurs et marketing."
   },
   {
    "en": "Review projects regularly and concentrate resources on the most feasible launches; mixed teams of researchers and marketing experts; alliances with other manufacturers (Krups with Nestlé for Nespresso).",
    "fr": "Revoir régulièrement les projets et concentrer les ressources sur les lancements les plus réalisables ; équipes mixtes chercheurs et experts en marketing ; alliances avec d'autres industriels (Krups avec Nestlé pour Nespresso)."
   }
  ]
 ],
 "caption": {
  "en": "Proposed answer (no official correction found). Source: the case text, paragraphs 1 to 4; same format as the teacher's Danone correction (2024-25), slides 3 to 7: diagnostic, strategy, actions. See also Chapter 2 Le diagnostic, slide 8.",
  "fr": "Réponse proposée (aucune correction officielle trouvée). Source : le texte du cas, paragraphes 1 à 4 ; même format que la correction Danone de l'enseignante (2024-25), diapositives 3 à 7 : diagnostic, stratégie, actions. Voir aussi le chapitre 2 Le diagnostic, diapositive 8."
 }
},
          { t: "callout", kind: "tip", title: L("Link with the course", "Lien avec le cours", "الرابط مع الكورس"), text: L("Note the conflict signal in strategy 1: « cette stratégie est vivement critiquée par les syndicats français ». In a framing question, that is a resistance to anticipate (regulation by anticipation).", "Notez le signal de conflit dans la stratégie 1 : « cette stratégie est vivement critiquée par les syndicats français ». Dans une question de cadrage, c'est une résistance à anticiper (régulation par anticipation).", "لاحظ: النقابات تنتقد الاستراتيجية 1. هذي مقاومة لازم نستبقوها.") }
        ] } }
    ]
  });

  /* ---------------- p12 TD dérapage ---------------- */
  SHContent.page("conduite.m4.p12", {
    subtitle: L("The reference exercise: the teacher's official correction, step by step", "L'exercice de référence : la correction officielle de l'enseignante, étape par étape", "التمرين المرجعي: التصحيح الرسمي خطوة بخطوة"),
    blocks: [
      {
 "t": "svg",
 "svg": {
  "en": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 320\" role=\"img\" aria-label=\"The refining line project\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"320\" rx=\"14\" fill=\"#F7F9FC\"/><line x1=\"40\" y1=\"190\" x2=\"759\" y2=\"190\" stroke=\"#1B2430\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"778,190 759,200.5 759,179.5\" fill=\"#1B2430\"/><circle cx=\"90\" cy=\"190\" r=\"12\" fill=\"#0072B2\"/><circle cx=\"400\" cy=\"190\" r=\"12\" fill=\"#D55E00\"/><circle cx=\"710\" cy=\"190\" r=\"12\" fill=\"#009E73\"/><rect x=\"90\" y=\"184\" width=\"310\" height=\"12\" rx=\"6\" fill=\"#0072B2\"/><rect x=\"24\" y=\"60\" width=\"170\" height=\"84\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><text x=\"109\" y=\"97\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">January 2012</text><text x=\"109\" y=\"119.5\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">decision</text><rect x=\"295\" y=\"40\" width=\"212\" height=\"104\" rx=\"10\" fill=\"#FBE3D6\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"401\" y=\"75.8\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">2 September 2012</text><text x=\"401\" y=\"98.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">one month late</text><text x=\"401\" y=\"120.8\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">budget overruns</text><rect x=\"612\" y=\"60\" width=\"170\" height=\"84\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"697\" y=\"97\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">end of 2013</text><text x=\"697\" y=\"119.5\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">line running</text><line x1=\"90\" y1=\"144\" x2=\"90\" y2=\"178\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"400\" y1=\"144\" x2=\"400\" y2=\"178\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"710\" y1=\"144\" x2=\"710\" y2=\"178\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><rect x=\"250\" y=\"232\" width=\"300\" height=\"56\" rx=\"10\" fill=\"#1B2430\"/><text x=\"400\" y=\"266.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">budget: 70 million euros</text></svg>",
  "fr": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 320\" role=\"img\" aria-label=\"Le projet de ligne de raffinage\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"320\" rx=\"14\" fill=\"#F7F9FC\"/><line x1=\"40\" y1=\"190\" x2=\"759\" y2=\"190\" stroke=\"#1B2430\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"778,190 759,200.5 759,179.5\" fill=\"#1B2430\"/><circle cx=\"90\" cy=\"190\" r=\"12\" fill=\"#0072B2\"/><circle cx=\"400\" cy=\"190\" r=\"12\" fill=\"#D55E00\"/><circle cx=\"710\" cy=\"190\" r=\"12\" fill=\"#009E73\"/><rect x=\"90\" y=\"184\" width=\"310\" height=\"12\" rx=\"6\" fill=\"#0072B2\"/><rect x=\"24\" y=\"60\" width=\"170\" height=\"84\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><text x=\"109\" y=\"97\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">janvier 2012</text><text x=\"109\" y=\"119.5\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">décision</text><rect x=\"295\" y=\"40\" width=\"212\" height=\"104\" rx=\"10\" fill=\"#FBE3D6\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"401\" y=\"75.8\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">2 septembre 2012</text><text x=\"401\" y=\"98.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">un mois de retard</text><text x=\"401\" y=\"120.8\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">budget qui dérape</text><rect x=\"612\" y=\"60\" width=\"170\" height=\"84\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"697\" y=\"97\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">fin 2013</text><text x=\"697\" y=\"119.5\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">ligne en service</text><line x1=\"90\" y1=\"144\" x2=\"90\" y2=\"178\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"400\" y1=\"144\" x2=\"400\" y2=\"178\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"710\" y1=\"144\" x2=\"710\" y2=\"178\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><rect x=\"250\" y=\"232\" width=\"300\" height=\"56\" rx=\"10\" fill=\"#1B2430\"/><text x=\"400\" y=\"266.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">budget : 70 millions d'euros</text></svg>",
  "aeb": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 320\" role=\"img\" aria-label=\"مشروع خطّ التكرير\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"320\" rx=\"14\" fill=\"#F7F9FC\"/><line x1=\"40\" y1=\"190\" x2=\"759\" y2=\"190\" stroke=\"#1B2430\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"778,190 759,200.5 759,179.5\" fill=\"#1B2430\"/><circle cx=\"90\" cy=\"190\" r=\"12\" fill=\"#0072B2\"/><circle cx=\"400\" cy=\"190\" r=\"12\" fill=\"#D55E00\"/><circle cx=\"710\" cy=\"190\" r=\"12\" fill=\"#009E73\"/><rect x=\"90\" y=\"184\" width=\"310\" height=\"12\" rx=\"6\" fill=\"#0072B2\"/><rect x=\"24\" y=\"60\" width=\"170\" height=\"84\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><text x=\"109\" y=\"97\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">جانفي 2012</text><text x=\"109\" y=\"119.5\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">القرار</text><rect x=\"295\" y=\"40\" width=\"212\" height=\"104\" rx=\"10\" fill=\"#FBE3D6\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"401\" y=\"75.8\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">2 سبتمبر 2012</text><text x=\"401\" y=\"98.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">شهر تأخير</text><text x=\"401\" y=\"120.8\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">الميزانية تفوت</text><rect x=\"612\" y=\"60\" width=\"170\" height=\"84\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"697\" y=\"97\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">آخر 2013</text><text x=\"697\" y=\"119.5\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">الخطّ يخدم</text><line x1=\"90\" y1=\"144\" x2=\"90\" y2=\"178\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"400\" y1=\"144\" x2=\"400\" y2=\"178\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"710\" y1=\"144\" x2=\"710\" y2=\"178\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><rect x=\"250\" y=\"232\" width=\"300\" height=\"56\" rx=\"10\" fill=\"#1B2430\"/><text x=\"400\" y=\"266.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">الميزانية: 70 مليون يورو</text></svg>"
 },
 "caption": {
  "en": "The project of the case: decided in January 2012, 70 million euros, to be running at the end of 2013. The request comes on 2 September 2012.",
  "fr": "Le projet du cas : décidé en janvier 2012, 70 millions d'euros, opérationnel fin 2013. La demande arrive le 2 septembre 2012.",
  "aeb": "مشروع الحالة: تقرّر في جانفي 2012، 70 مليون يورو، ويلزم يخدم آخر 2013. الطلب جا في 2 سبتمبر 2012."
 }
},
      { t: "exercise", title: L("TD 4: the drifting refinery project", "TD 4 : le dérapage d'un projet de ligne de raffinage", "TD 4: مشروع التكرير اللي خرج على السكّة"), source: L("TD 4 Conduite du changement (2023-24) and 'Proposition de correction dérapage' (2024-25)", "TD 4 Conduite du changement (2023-24) et « Proposition de correction dérapage » (2024-25)", "TD 4 والتصحيح الرسمي"), scan: S + "td4_p01.webp",
        statement: F("Questions : 1/ Cadrez la demande 2/ Modélisez les relations entre les acteurs 3/ Quelle(s) Stratégie(s) adopter pour répondre à la demande 4/ Quelles actions entreprendre pour mener à bien ce changement — La demande de M. Jeanlez : « Je voudrais que vous organisiez une formation spécifique pour mes collaborateurs, axée sur les problèmes de communication dans la conduite de projet. Il faut que chacun prenne conscience que la réussite passe par un échange constant d'informations, un respect rigoureux des procédures, un planning fiable et si possible, de bonnes relations. »"),
        blocks: [
          FIG("td4_p02.webp", L("Page 2 of the TD: the end of Jeanlez's request and the questions.", "Page 2 du TD : la fin de la demande de Jeanlez et les questions.", "الصفحة 2: آخر الطلب والأسئلة.")),
          { t: "callout", kind: "tip", title: L("The case in short", "Le cas en bref", "الحالة باختصار"), text: L("January 2012: Pétroleum decides a new refining line, operational end 2013, 70 M euros. M. Jeanlez (project director, two years from retirement) is assisted by M. Charlet (project manager). On 2 September 2012 Jeanlez complains: one month late, budget out of control, conflicts with the supplier Jobert (threatening letters), Charlet does not inform him and faced him four times with budget overruns of 30 to 50%, the operations department asks subcontractors for unplanned changes. He has free time and intervenes 'at all levels'. The refinery director gave him carte blanche: only delays and costs matter.", "Janvier 2012 : Pétroleum décide une nouvelle ligne de raffinage, opérationnelle fin 2013, 70 M€. M. Jeanlez (directeur de projet, à deux ans de la retraite) est assisté de M. Charlet (chef de projet). Le 2 septembre 2012, Jeanlez se plaint : un mois de retard, budget mal contrôlé, conflits avec le fournisseur Jobert (lettres comminatoires), Charlet ne l'informe pas et l'a mis quatre fois devant le fait accompli de dérapages de 30 à 50 %, l'exploitation demande aux sous-traitants des modifications non prévues. Il a du temps libre et intervient « à différents niveaux ». Le directeur de la raffinerie lui a donné carte blanche : seuls comptent les délais et les coûts.", "مشروع خط تكرير بـ 70 مليون، السيّد " + B("Jeanlez") + " مدير المشروع ومعاه " + B("Charlet") + ". تأخير شهر وميزانية خارجة على السيطرة وصراعات. " + B("Jeanlez") + " يطلب تكوين في التواصل.") }
        ],
        hint: L("Ask 'why?' on the training request. Then look at who talks to whom without Jeanlez.", "Demandez « pourquoi ? » sur la demande de formation. Puis regardez qui parle à qui sans Jeanlez.", "اسأل 'علاش؟' على طلب التكوين. ومن بعد شوف شكون يحكي مع شكون بلا " + B("Jeanlez") + "."),
        official: true,
        solution: { blocks: [
          { t: "callout", kind: "tip", title: L("Official correction", "Correction officielle", "التصحيح الرسمي"), text: L("Source: « Proposition de correction, Etude de cas : Dérapage d'un projet de ligne de raffinage » (teacher's slides, 2024-25). The teacher's text is reproduced; additions are marked as explanations.", "Source : « Proposition de correction, Etude de cas : Dérapage d'un projet de ligne de raffinage » (diapositives de l'enseignante, 2024-25). Le texte de l'enseignante est reproduit ; les ajouts sont signalés comme explications.", "المصدر: التصحيح متاع الأستاذة 2024-25.") },
          { t: "h3", text: L("1. Framing the request", "1. Cadrer la demande", "1. تأطير الطلب") },
          SC("corr_derapage_p02.webp", 2, L("Official correction: requester, trigger, hierarchy of objectives, expected results.", "Correction officielle : demandeur, déclencheur, hiérarchie des objectifs, résultats attendus.", "التصحيح: صاحب الطلب، المحرّك، الأهداف، النتائج."), "Proposition de correction dérapage"),
          { t: "table", head: CADHEAD, rows: [
            [F("Le demandeur"), F("Monsieur Jeanlez, directeur de projet, porteur de la demande et décideur.")],
            [F("Elément déclencheur"), F("Le retard par rapport au planning prévu et l'impossibilité de contrôler les engagements budgétaires.")],
            [F("Objectif n"), F("La demande : former les membres de l'équipe projet aux techniques de communication liées au déroulement d'un projet.")],
            [F("Objectif n+1"), F("Améliorer la coordination entre les personnes impliquées dans le projet.")],
            [F("Objectif n+2"), F("Installer une ligne de raffinage (dans les délais et coûts).")],
            [F("Résultats attendus de n+1"), F("M. Jeanlez est satisfait si : M. Jobert répond aux demandes de Jeanlez ; un modèle d'ajustement fiable du planning fonctionne ; les règles de modification sont respectées par l'exploitation ; Charlet rend compte de l'évolution du projet à Jeanlez ; la procédure budgétaire est respectée par chacune des parties et les dépenses conformes aux budgets alloués ; livraisons effectuées dans les délais.")],
            [F("Contraintes / ressources"), F("(une contrainte peut devenir une ressource selon le regard porté) : budget de 70 millions d'euros ; une équipe de projet performante mais réticente à suivre les directives de Jeanlez ; installation de la ligne fin 2013 ; superposition des responsabilités entre Jeanlez et Charlet ; cahier des charges et règles de qualité.")],
            [F("Actions déjà tentées"), F("Des lettres adressées à M. Jobert ayant provoqué de vives réactions ; des notes aux différentes parties pour demander le respect des procédures ; des réunions organisées par Jeanlez avec Charlet et son équipe pour rappeler les bonnes pratiques ; des explications individuelles avec les différents acteurs ; il est allé voir le directeur de la raffinerie pour lui expliquer la situation.")]
          ] },
          { t: "h3", text: L("2. Modelling the actors", "2. Modélisation des acteurs", "2. نمذجة الفاعلين") },
          SC("corr_derapage_p04.webp", 4, L("Official model with its comment.", "Le modèle officiel avec son commentaire.", "النموذج الرسمي مع التعليق."), "Proposition de correction dérapage"),
          { t: "p", text: F("<b>Commentaire (officiel)</b> : le modèle permet de voir l'influence de M. Charlet et des autres intervenants sur le fonctionnement du projet (hormis Jeanlez). Ces derniers communiquent ensemble sur le projet. Par contre, il montre que l'influence de Jeanlez est plus institutionnelle que réelle (il est exclu du circuit) bien qu'il soit le directeur du projet.") },
          { t: "h3", text: L("3. Strategic reflection", "3. Réflexion stratégique", "3. التفكير الاستراتيجي") },
          SC("corr_derapage_p05.webp", 5, L("Official strategic reflection.", "Réflexion stratégique officielle.", "التفكير الاستراتيجي الرسمي."), "Proposition de correction dérapage"),
          { t: "list", items: [
            F("Il y a un manque de cohérence entre la solution proposée par M. Jeanlez et l'objectif n+1 : les résultats attendus montrent que la formation ne permettra pas de les atteindre, bien au contraire."),
            F("En tant que consultant, il faut trouver une stratégie pour lever ou contourner sa résistance : le demandeur est lui-même un obstacle au changement de relations."),
            F("Proposer d'adresser un mail invitant à partager un stage de formation à la communication sur les projets, en précisant que les volontaires devront se faire connaître par retour de courrier. Or personne ne se portera volontaire. De ce fait, M. Jeanlez devient acheteur d'une solution."),
            F("Travailler alors sur l'objectif n+1 : ne pas aborder les membres du projet directement (ce serait répéter les actions déjà faites par Jeanlez) ; détourner leur attention des tensions : les faire converger vers un objectif commun qui, en les projetant dans un futur proche, les conduirait à redéfinir leurs relations sans traiter de leurs difficultés actuelles.")
          ] },
          { t: "callout", kind: "tip", title: L("Explanation (added)", "Explication (ajoutée)", "شرح (زيادة)"), text: L("The clever move: the consultant does not argue with the requester. He lets reality show that the training is not wanted (nobody volunteers). Jeanlez then 'buys' another solution himself. The principle used is the first rupture principle, « Détourner l'attention de la tension ».", "Le coup habile : le consultant ne contredit pas le demandeur. Il laisse la réalité montrer que la formation n'est pas souhaitée (personne ne se porte volontaire). Jeanlez « achète » alors lui-même une autre solution. Le principe utilisé est le premier principe de rupture, « Détourner l'attention de la tension ».", "الحركة الذكية: المستشار ما يتعاركش مع صاحب الطلب. يخلّي الواقع يورّي إنّو حتّى حدّ ما يحبّ التكوين، و " + B("Jeanlez") + " يشري بروحو حلّ آخر.") },
          { t: "h3", text: L("4. Actions to undertake", "4. Actions à entreprendre", "4. الأفعال") },
          SC("corr_derapage_p06.webp", 6, L("Official actions.", "Actions officielles.", "الأفعال الرسمية."), "Proposition de correction dérapage"),
          { t: "list", items: [
            F("Proposer un séminaire ayant pour objectif de réaliser avec les acteurs concernés un travail collectif pour définir les actions de progrès réciproques et préciser les conditions de mise en œuvre pour mener la phase suivante du projet."),
            F("Les acteurs concernés sont tous les acteurs du système."),
            F("La stratégie adoptée : concentrer le travail de groupe pour recueillir les attentes réciproques de chacun dans la phase suivante du projet afin de tendre vers n+1, et proposer les actions à mettre en œuvre pour les atteindre."),
            F("Obtenir l'engagement de Charlet et Jeanlez à travailler autrement ensemble : Jeanlez dans un rôle de superviseur et de conseil, et Charlet s'engage à faire des points réguliers avec Jeanlez pour le tenir au courant de l'évolution du projet.")
          ] },
      {
 "t": "p",
 "text": {
  "en": "<b>Source:</b> official file \"Proposition de correction dérapage.pdf\" (2023-24 and 2024-25), slides 2 to 6: framing (2, 3), modelling (4), strategy (5), actions (6).",
  "fr": "<b>Source :</b> fichier officiel « Proposition de correction dérapage.pdf » (2023-24 et 2024-25), diapositives 2 à 6 : cadrage (2, 3), modélisation (4), stratégie (5), actions (6)."
 }
}
        ] } }
    ]
  });

  /* ---------------- p13 TD Tourisk ---------------- */
  SHContent.page("conduite.m4.p13", {
    subtitle: L("A board where the deputy blocks every decision, and spouses who carry the information. Official correction.", "Un comité où l'adjoint bloque chaque décision, et des épouses qui font circuler l'information. Correction officielle.", "لجنة فيها النائب يبلوكي كل قرار، ونساء ينقلو المعلومة. تصحيح رسمي."),
    blocks: [
      {
 "t": "callout",
 "kind": "warning",
 "title": {
  "en": "What is missing in this TD",
  "fr": "Ce qui manque dans ce TD",
  "aeb": "شنوّة ناقص في الـ TD"
 },
 "text": {
  "en": "The scanned pages contain only the case text (they start at page 2); the page with the questions is not in the files. The questions below are copied from slide 2 of the teacher's correction.",
  "fr": "Les pages scannées contiennent seulement le texte du cas (elles commencent à la page 2) ; la page des questions n'est pas dans les fichiers. Les questions ci-dessous sont recopiées de la diapositive 2 de la correction de l'enseignante.",
  "aeb": "الصفحات المسكّنة فيها كان نصّ الحالة (تبدا من الصفحة 2)، وصفحة الأسئلة موش موجودة. الأسئلة منقولة من السلايد 2 متاع تصحيح الأستاذة."
 }
},
      { t: "exercise", title: L("TD 5: a decision process that escapes the board (Assurance-Tourisk)", "TD 5 : un processus de décision qui échappe au comité de direction (Assurance-Tourisk)", "TD 5: قرار يهرب من لجنة الإدارة"), source: L("TD 5 Conduite du changement (2023-24) and 'proposition correction processus de décision' (2024-25)", "TD 5 Conduite du changement (2023-24) et « proposition correction processus de décision » (2024-25)", "TD 5 والتصحيح الرسمي"), scan: S + "td5_p01.webp",
        statement: {
 "en": "<ol><li>Frame the request</li><li>Model the actors</li><li>Carry out a strategic reflection</li><li>Actions to undertake</li><li>Are regulations necessary?</li></ol>",
 "fr": "<ol><li>Cadrer la demande</li><li>Modéliser les acteurs</li><li>Faire une réflexion stratégique</li><li>Actions à entreprendre</li><li>Des régulations sont-elles nécessaires ?</li></ol>"
},
        blocks: [
          FIG("td5_p02.webp", L("Page 2: summary of the interviews (DGA, DM, DS, executives).", "Page 2 : synthèse des entretiens (DGA, DM, DS, cadres).", "الصفحة 2: ملخّص المقابلات.")),
          { t: "callout", kind: "tip", title: L("The case in short", "Le cas en bref", "الحالة باختصار"), text: L("Assurance-Tourisk, 400 people, building insurance, in recession for a year. Board: DG M. Bosseur (63, retiring in two years), DGA (25 years in the company, technical know-how, was refused the DG post but still wants it), DM (marketing, arrived 6 months ago, hired to become the next DG), DS (claims, little influence, retiring in a year). The PDG, a volunteer, rarely present, is Bosseur's friend. The DGA keeps questioning the board's decisions; the executives no longer receive directives. The DGA's wife pleads her husband's cause with Bosseur's wife, and the DG tells his wife what happens in the company. Bosseur: « Il est bien entendu exclu que vous rencontriez nos épouses ».", "Assurance-Tourisk, 400 personnes, assurance du bâtiment, en récession depuis un an. Comité : DG M. Bosseur (63 ans, retraite dans deux ans), DGA (25 ans de maison, savoir technique, non retenu pour le poste de DG mais toujours candidat), DM (marketing, arrivé il y a 6 mois, engagé pour devenir le futur DG), DS (sinistres, peu d'influence, retraite dans un an). Le PDG, bénévole et peu présent, est l'ami de Bosseur. Le DGA remet sans cesse en cause les décisions du comité ; les cadres ne reçoivent plus de directives. L'épouse du DGA plaide la cause de son mari auprès de l'épouse de Bosseur, et le DG relate à sa femme ce qui se passe dans l'entreprise. Bosseur : « Il est bien entendu exclu que vous rencontriez nos épouses ».", "شركة تأمين، 400 شخص. المدير العام " + B("Bosseur") + " باش يتقاعد. النائب يعاود في كل قرار، ومدير التسويق جديد ومعيّن باش يخلف. المرأة متاع النائب تضغط عن طريق مرت المدير العام. الكوادر ما عادش يوصلهم شي.") }
        ],
        hint: L("Draw the information flow through the spouses. A loop that repeats the same conflict calls for a rupture principle.", "Dessinez le flux d'information qui passe par les épouses. Une boucle qui répète le même conflit appelle un principe de rupture.", "ارسم المعلومة اللي تتعدّى بالنساء. دورة تعاود نفس الصراع تستحقّ مبدأ قطيعة."),
        official: true,
        solution: { blocks: [
          { t: "callout", kind: "tip", title: L("Official correction", "Correction officielle", "التصحيح الرسمي"), text: L("Source: « Pistes de Réflexion TD, Processus de décision qui échappe au comité de direction » (teacher's slides, 2024-25).", "Source : « Pistes de Réflexion TD, Processus de décision qui échappe au comité de direction » (diapositives de l'enseignante, 2024-25).", "المصدر: تصحيح الأستاذة 2024-25.") },
          SC("corr_td5_p03.webp", 3, L("Official framing.", "Cadrage officiel.", "التأطير الرسمي."), "Correction TD processus de décision"),
          { t: "table", head: CADHEAD, rows: [
            [F("Demandeur"), F("M. Bosseur (réel).")],
            [F("Eléments déclencheurs"), F("La pression des cadres et des épouses.")],
            [F("Demande / Objectif n"), F("Comment faire pour que les décisions du comité de direction ne soient plus remises en cause par le DGA.")],
            [F("Objectif n+1"), F("1. Les décisions opérationnelles du CD doivent être acceptées par le DGA et transmises aux cadres. 2. La succession de M. Bosseur doit se faire dans les meilleures conditions.")],
            [F("Résultats attendus de n+1"), F("1. Atteint si les décisions du CD ne sont plus remises en cause par le DGA. 2. Atteint si le nombre d'arbitrages entre DGA et DM est en forte baisse, la pression du DGA et des épouses sur le DG cesse, et le DM a pris ses fonctions de DG sans effets négatifs pour l'entreprise.")],
            [F("Objectif n+2"), F("M. Bosseur peut partir honorablement à la retraite après avoir mis son successeur en place. L'enjeu pour M. Bosseur est de partir à la retraite sereinement sans être stressé.")],
            [F("Contraintes / Ressources"), F("Promesse faite au DM ; le départ annoncé à la retraite de M. Bosseur ; savoir technique du DGA ; éviter la démission du DM ; éviter la démission du DGA avant 12 mois au moins ; ne pas interviewer les épouses ; relation forte entre les épouses et la pression qu'elles font subir à leurs maris ; le peu de disponibilité du PDG, bénévole dans cette mutuelle.")],
            [F("Actions déjà tentées"), F("Entretiens successifs entre DGA et Bosseur ; un entretien entre PDG, Bosseur et DGA pour lui dire qu'il ne sera pas DG.")]
          ] },
          SC("corr_td5_p05.webp", 5, L("Official model: PDG, DG, DGA, DM, executives, the two spouses; legend: information flow, information blocked, no communication in one direction.", "Modèle officiel : PDG, DG, DGA, DM, cadres, les deux épouses ; légende : flux d'information, l'information ne passe pas, pas de communication dans un sens.", "النموذج الرسمي."), "Correction TD processus de décision"),
          { t: "p", text: F("<b>Commentaire (officiel)</b> : la présence de DS dans ce modèle n'est pas indispensable car il n'a aucun impact sur les difficultés de prise de décision dans le comité de direction.") },
          { t: "h3", text: L("Strategic reflection", "Réflexion stratégique", "التفكير الاستراتيجي") },
          { t: "list", items: [
            F("Couper quelque part le circuit d'information transitant entre les épouses."),
            F("Modifier le processus actuel de décision."),
            F("Redéfinir un fonctionnement qui conduise à prendre les décisions opérationnelles transmises aux cadres."),
            F("<b>Stratégie : Déstabiliser le système pour travailler autrement.</b>")
          ] },
          { t: "h3", text: L("Actions", "Actions", "الأفعال <bdi dir=\"ltr\">(Actions)</bdi>") },
          { t: "list", items: [
            F("Nommer le DG conseiller du PDG et du futur DG."),
            F("Nommer le DM nouveau DG par le conseil d'administration."),
            F("Demander au DM et au DGA d'assurer les décisions du Comité de Direction en codécidant pendant 1 an."),
            F("Faire un entretien entre PDG et DGA pour s'assurer de son implication et de son intention de travailler avec le DM.")
          ] },
          { t: "h3", text: L("Regulations", "Régulations", "التعديلات") },
          { t: "list", items: [
            F("Actions ponctuelles d'assistance de M. Bosseur, dans son nouveau rôle de conseiller, au DM par des entretiens réguliers."),
            F("Travail d'accompagnement du DGA et du DM pour s'entraîner à travailler ensemble.")
          ] },
          { t: "callout", kind: "tip", title: L("Explanation (added)", "Explication (ajoutée)", "شرح (زيادة)"), text: L("Why 'déstabiliser'? Talking again with the DGA was already tried twice. The system repeats the same loop. By moving the DG out of the decision chain (adviser) and naming the DM DG now, the spouses' circuit loses its target: there is no longer a decision to influence through Bosseur. It also touches « modifier le processus relationnel » (taking a key element out of the system). The regulations then protect the new equilibrium.", "Pourquoi « déstabiliser » ? Reparler au DGA a déjà été tenté deux fois. Le système répète la même boucle. En sortant le DG de la chaîne de décision (conseiller) et en nommant le DM DG dès maintenant, le circuit des épouses perd sa cible : il n'y a plus de décision à influencer via Bosseur. Cela touche aussi « modifier le processus relationnel » (sortir un élément clé du système). Les régulations protègent ensuite le nouvel équilibre.", "علاش 'نهزّو النظام'؟ الحديث مع النائب تجرّب مرّتين. كي نخرّجو المدير العام من سلسلة القرار ونسمّيو مدير التسويق توّا، دورة النساء ما عادش عندها هدف.") },
      {
 "t": "p",
 "text": {
  "en": "<b>Source:</b> official file \"proposition correction processus de décision.pdf\" (2024-25), slides 3 and 4 (framing), 5 (modelling), 6 (strategy), 7 (actions), 8 (regulation).",
  "fr": "<b>Source :</b> fichier officiel « proposition correction processus de décision.pdf » (2024-25), diapositives 3 et 4 (cadrage), 5 (modélisation), 6 (stratégie), 7 (actions), 8 (régulations)."
 }
}
        ] } }
    ]
  });

  /* ---------------- p14 TD Danone ---------------- */
  SHContent.page("conduite.m4.p14", {
    subtitle: L("A diagnostic exercise: problem, strategy, actions for each of five situations. Official correction.", "Un exercice de diagnostic : problème, stratégie, actions pour chacune de cinq situations. Correction officielle.", "تمرين تشخيص <bdi dir=\"ltr\">(diagnostic)</bdi>: مشكل، استراتيجية <bdi dir=\"ltr\">(stratégie)</bdi>، أفعال لخمسة وضعيات. تصحيح رسمي."),
    blocks: [
      {
 "t": "svg",
 "svg": {
  "en": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 320\" role=\"img\" aria-label=\"Danone in 2008\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"320\" rx=\"14\" fill=\"#F7F9FC\"/><path d=\"M190,68 A92,92 0 1 1 135.9,234.4\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"44\"  stroke-linejoin=\"round\"/><path d=\"M135.9,234.4 A92,92 0 0 1 190,68\" fill=\"none\" stroke=\"#C5CDD8\" stroke-width=\"44\"  stroke-linejoin=\"round\"/><text x=\"190\" y=\"164\" font-size=\"30\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">60 %</text><text x=\"190\" y=\"190\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">yogurts</text><line x1=\"330\" y1=\"160\" x2=\"408.4\" y2=\"160\" stroke=\"#D55E00\" stroke-width=\"6\" stroke-linecap=\"round\"/><polygon points=\"430,160 408.4,172 408.4,148\" fill=\"#D55E00\"/><text x=\"600\" y=\"60\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">yogurt sales in France, end of 2008</text><rect x=\"490\" y=\"90\" width=\"80\" height=\"170\" rx=\"4\" fill=\"#0072B2\"/><rect x=\"630\" y=\"115.5\" width=\"80\" height=\"144.5\" rx=\"4\" fill=\"#D55E00\"/><line x1=\"470\" y1=\"260\" x2=\"740\" y2=\"260\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M570,90 L630,90\" fill=\"none\" stroke=\"#8A94A3\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"5 5\"/><text x=\"670\" y=\"106\" font-size=\"22\" text-anchor=\"middle\" fill=\"#A34700\" font-weight=\"700\">-15 %</text><text x=\"530\" y=\"288\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">before</text><text x=\"670\" y=\"288\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">after</text></svg>",
  "fr": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 320\" role=\"img\" aria-label=\"Danone en 2008\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"320\" rx=\"14\" fill=\"#F7F9FC\"/><path d=\"M190,68 A92,92 0 1 1 135.9,234.4\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"44\"  stroke-linejoin=\"round\"/><path d=\"M135.9,234.4 A92,92 0 0 1 190,68\" fill=\"none\" stroke=\"#C5CDD8\" stroke-width=\"44\"  stroke-linejoin=\"round\"/><text x=\"190\" y=\"164\" font-size=\"30\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">60 %</text><text x=\"190\" y=\"190\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">yaourts</text><line x1=\"330\" y1=\"160\" x2=\"408.4\" y2=\"160\" stroke=\"#D55E00\" stroke-width=\"6\" stroke-linecap=\"round\"/><polygon points=\"430,160 408.4,172 408.4,148\" fill=\"#D55E00\"/><text x=\"600\" y=\"60\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">ventes de yaourts en France, fin 2008</text><rect x=\"490\" y=\"90\" width=\"80\" height=\"170\" rx=\"4\" fill=\"#0072B2\"/><rect x=\"630\" y=\"115.5\" width=\"80\" height=\"144.5\" rx=\"4\" fill=\"#D55E00\"/><line x1=\"470\" y1=\"260\" x2=\"740\" y2=\"260\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M570,90 L630,90\" fill=\"none\" stroke=\"#8A94A3\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"5 5\"/><text x=\"670\" y=\"106\" font-size=\"22\" text-anchor=\"middle\" fill=\"#A34700\" font-weight=\"700\">-15 %</text><text x=\"530\" y=\"288\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">avant</text><text x=\"670\" y=\"288\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">après</text></svg>",
  "aeb": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 320\" role=\"img\" aria-label=\"دانون في 2008\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"320\" rx=\"14\" fill=\"#F7F9FC\"/><path d=\"M190,68 A92,92 0 1 1 135.9,234.4\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"44\"  stroke-linejoin=\"round\"/><path d=\"M135.9,234.4 A92,92 0 0 1 190,68\" fill=\"none\" stroke=\"#C5CDD8\" stroke-width=\"44\"  stroke-linejoin=\"round\"/><text x=\"190\" y=\"164\" font-size=\"30\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">60 %</text><text x=\"190\" y=\"190\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">ياغورت</text><line x1=\"330\" y1=\"160\" x2=\"408.4\" y2=\"160\" stroke=\"#D55E00\" stroke-width=\"6\" stroke-linecap=\"round\"/><polygon points=\"430,160 408.4,172 408.4,148\" fill=\"#D55E00\"/><text x=\"600\" y=\"60\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">مبيعات الياغورت في فرنسا، آخر 2008</text><rect x=\"490\" y=\"90\" width=\"80\" height=\"170\" rx=\"4\" fill=\"#0072B2\"/><rect x=\"630\" y=\"115.5\" width=\"80\" height=\"144.5\" rx=\"4\" fill=\"#D55E00\"/><line x1=\"470\" y1=\"260\" x2=\"740\" y2=\"260\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M570,90 L630,90\" fill=\"none\" stroke=\"#8A94A3\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"5 5\"/><text x=\"670\" y=\"106\" font-size=\"22\" text-anchor=\"middle\" fill=\"#A34700\" font-weight=\"700\">-15 %</text><text x=\"530\" y=\"288\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">قبل</text><text x=\"670\" y=\"288\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">بعد</text></svg>"
 },
 "caption": {
  "en": "Why the crisis hurts so much: yogurts bring 60% of the group's revenue, and their sales in France fall by 15%. Figures from the case text.",
  "fr": "Pourquoi la crise fait si mal : les yaourts font 60 % des revenus du groupe et leurs ventes en France chutent de 15 %. Chiffres du texte du cas.",
  "aeb": "علاش الأزمة توجّع: الياغورت يجيب 60% من مداخيل المجموعة ومبيعاتو في فرنسا هبطت 15%. الأرقام من نصّ الحالة."
 }
},
      {
 "t": "callout",
 "kind": "warning",
 "title": {
  "en": "What is missing in this TD",
  "fr": "Ce qui manque dans ce TD",
  "aeb": "شنوّة ناقص في الـ TD"
 },
 "text": {
  "en": "The scan of the case starts at printed page 2: the page with the questions is not in the files. The questions are copied from slide 2 of the teacher's correction.",
  "fr": "Le scan du cas commence à la page imprimée 2 : la page des questions n'est pas dans les fichiers. Les questions sont recopiées de la diapositive 2 de la correction de l'enseignante.",
  "aeb": "السكان متاع الحالة يبدا من الصفحة 2: صفحة الأسئلة موش موجودة في الملفات. الأسئلة منقولة من السلايد 2 متاع تصحيح الأستاذة."
 }
},
      { t: "exercise", title: L("TD 2: Danone's big manoeuvres to face the crisis", "TD 2 : les grandes manœuvres de Danone pour affronter la crise", "TD 2: " + B("Danone") + " قدّام الأزمة"), source: L("TD 2 Conduite du changement (2023-24) and 'ETUDE DE CAS DANONE correction' (2024-25)", "TD 2 Conduite du changement (2023-24) et « ETUDE DE CAS DANONE correction » (2024-25)", "TD 2 والتصحيح الرسمي"), scan: S + "td2_p01.webp",
        statement: {
 "en": "<ol><li>Present the Danone group, then its situation in relation to the crisis it went through between 2006 and 2008.</li><li>Determine the strategies adopted by the DANONE group in order to relaunch its activity. First make a diagnosis to identify the problems and/or opportunities that led to each of these strategies, then indicate the solutions/actions proposed.</li></ol>",
 "fr": "<ol><li>Présentez le groupe Danone puis sa situation en relation avec la crise qu'il connait entre 2006 et 2008.</li><li>Déterminez les stratégies adoptées par le groupe DANONE afin de relancer l'activité. Faites au préalable un diagnostic afin d'identifier les problèmes et/ou opportunités qui ont conduit à la mise en place de chacune de ces stratégies puis indiquez les solutions/actions proposées.</li></ol>"
},
        blocks: [FIG("td2_p02.webp", L("Page 3 of the case (Emmanuel Botta, Management, June 2010, reworked).", "Page 3 du cas (Emmanuel Botta, Management, juin 2010, retravaillé).", "الصفحة 3 من الحالة."))],
        hint: L("The text numbers five paragraphs: one situation each. For each: Diagnostic, Stratégie, Actions.", "Le texte numérote cinq paragraphes : une situation chacun. Pour chacun : Diagnostic, Stratégie, Actions.", "النصّ فيه 5 فقرات: وضعية في كل وحدة."),
        official: true,
        solution: { blocks: [
          { t: "callout", kind: "tip", title: L("Official correction", "Correction officielle", "التصحيح الرسمي"), text: L("Source: « ETUDE DE CAS 2 : DANONE, Conduite du changement chapitre 2 : le diagnostic » (teacher's slides, 2024-25). Question 1 is not on the correction slides; the presentation below is proposed from the text.", "Source : « ETUDE DE CAS 2 : DANONE, Conduite du changement chapitre 2 : le diagnostic » (diapositives de l'enseignante, 2024-25). La question 1 n'est pas sur les diapositives de correction ; la présentation ci-dessous est proposée d'après le texte.", "المصدر: تصحيح الأستاذة. السؤال 1 موش في التصحيح؛ التقديم مقترح.") },
          { t: "p", text: F("<b>Q1 (proposé d'après le texte)</b> : Danone, groupe agroalimentaire français créé en 1973, acteur international majeur des produits laitiers frais, de l'eau conditionnée, de l'alimentation infantile et de la nutrition médicale. CA 2006 : 15,6 Md€ (43 % hors d'Europe occidentale) ; 2007 : 12,776 Md€. Fin 2008, chute brutale des ventes de yaourts (60 % des revenus) : -15 % en France, consommateurs attirés par les marques de distributeurs ; « l'arrogance des dirigeants » sur les prix. Les pôles bébé (20 %), eaux (15 %) et nutrition médicale se portent bien.") },
          SC("corr_danone_p03.webp", 3, L("Situation 1 (official).", "Situation 1 (officielle).", "الوضعية 1."), "Correction Danone"),
          { t: "table", head: [L("Situation", "Situation", "الوضعية"), L("Diagnostic", "Diagnostic", "التشخيص"), L("Strategy", "Stratégie", "الاستراتيجية <bdi dir=\"ltr\">(Stratégie)</bdi>"), L("Actions", "Actions", "الأفعال <bdi dir=\"ltr\">(Actions)</bdi>")], rows: [
            [F("1"), F("Baisse des ventes de yaourts / mauvaise politique des prix ; les filiales ont réagi par ordre dispersé"), F("Mise en place de RESET"), F("Initiatives examinées au siège ; baisse des prix ; repositionnement par marque ; promotions et ristournes tenant compte des spécificités de chaque pays")],
            [F("2"), F("Les marques aux marges peu confortables et pas chères ont été délaissées"), F("Relancer les valeurs sûres de la marque"), F("Retour des produits comme Danette en 1re ligne et déclinaison d'anciennes marques (moins de risque dans les innovations)")],
            [F("3"), F("Communication mal gérée : peu proche des consommateurs, message orienté santé et moins convivial, support de communication peu ou mal adapté"), F("Politique de communication plus ciblée et plus proche du consommateur"), F("Changement du message de communication ; 14 % du budget consacré à internet")],
            [F("4"), F("Surcoûts engendrés par RESET"), F("Domination par les coûts"), F("Économies d'échelle : amortissement des coûts par l'augmentation des ventes ; bénéficier de la baisse du cours des matières premières")],
            [F("5"), F("Les produits Danone se doivent d'être compétitifs sur le long terme et pour toutes les filiales"), F("Améliorer la productivité des filiales"), F("Le PDG demande aux filiales de faire des efforts ; les managers ont une partie de la rémunération indexée sur l'augmentation des ventes")]
          ], caption: L("The five situations, copied from the official correction slides 3 to 7.", "Les cinq situations, recopiées des diapositives 3 à 7 de la correction officielle.", "الخمسة وضعيات من التصحيح الرسمي.") },
          SC("corr_danone_p07.webp", 7, L("Situation 5 (official).", "Situation 5 (officielle).", "الوضعية 5."), "Correction Danone"),
          { t: "callout", kind: "tip", title: L("The answer format to copy", "Le format de réponse à copier", "الشكل اللي تنسخو"), text: L("The teacher's format is three bullets per situation: <b>Diagnostic</b> (the problem or opportunity found in the text), <b>Stratégie</b> (a short name), <b>Actions</b> (the concrete measures quoted from the text). The SEB resit (page 11) asked exactly the same thing.", "Le format de l'enseignante est trois puces par situation : <b>Diagnostic</b> (le problème ou l'opportunité trouvé dans le texte), <b>Stratégie</b> (un nom court), <b>Actions</b> (les mesures concrètes citées du texte). Le rattrapage SEB (page 11) demandait exactement la même chose.", "شكل الأستاذة: ثلاثة نقاط لكل وضعية: <b>تشخيص</b>، <b>استراتيجية</b>، <b>أفعال</b>. امتحان " + B("SEB") + " طلب نفس الشي.") },
      {
 "t": "p",
 "text": {
  "en": "<b>Source:</b> official file \"ETUDE DE CAS DANONE correction.pdf\" (2023-24 and 2024-25), slides 3 to 7 for question 2. Question 1 has no official answer: it comes from the first two paragraphs of the case text.",
  "fr": "<b>Source :</b> fichier officiel « ETUDE DE CAS DANONE correction.pdf » (2023-24 et 2024-25), diapositives 3 à 7 pour la question 2. La question 1 n'a pas de réponse officielle : elle vient des deux premiers paragraphes du texte."
 }
}
        ] } }
    ]
  });
  /* DS 28 octobre 2024, etude de cas Decathlon (scan mega_archive/DSs-Exams/Conduite-du-changement-DS.pdf) */
  var EF = function (en, fr) { return { en: en, fr: fr }; };
  SHContent.page("conduite.m4.p15", {
    subtitle: L("Mid-term test (DS), 28/10/2024, 1h30, marks 3/17. Proposed answers.", "Devoir surveillé, 28/10/2024, 1h30, barème 3/17. Réponses proposées.", "فرض مراقبة، 28/10/2024، ساعة ونصف، 3/17. أجوبة مقترحة."),
    blocks: [
      { t: "callout", kind: "warning", title: L("What to know before you start", "À savoir avant de commencer", "شنوّة لازم تعرف قبل ما تبدا"), text: L(
        "The paper is complete (2 pages, fully legible), but <b>no official correction was found</b>: the answers below are proposed. The text does not name the five strategies. We follow its five numbered paragraphs, and paragraphs 1 and 3 overlap (both are about too many brands).",
        "Le sujet est complet (2 pages, entièrement lisibles), mais <b>aucune correction officielle n'a été trouvée</b> : les réponses ci-dessous sont proposées. Le texte ne nomme pas les cinq stratégies. Nous suivons ses cinq paragraphes numérotés, et les paragraphes 1 et 3 se recoupent (les deux parlent d'un trop grand nombre de marques).",
        "الموضوع كامل (2 صفحات، يتقراو الكل)، أما <b>ما لقيناش إصلاح رسمي</b>: الأجوبة اللوطة مقترحة. النصّ ما يسمّيش الخمسة استراتيجيات. نتبعو الخمسة فقرات المرقّمة، والفقرة 1 والفقرة 3 يتشابهو (الزوز على كثرة الماركات).") },
      { t: "exercise", title: L("DS October 2024: Decathlon case study", "DS octobre 2024 : étude de cas Decathlon", "فرض أكتوبر 2024: حالة " + B("Decathlon")), source: L("DS, 28 October 2024, Hela Mzabi (BIO5, CH5, RT5, GL5), documents not allowed", "Devoir surveillé, 28 octobre 2024, Hela Mzabi (BIO5, CH5, RT5, GL5), documents non autorisés", "فرض مراقبة 28 أكتوبر 2024، بلا وثائق"), points: "3 / 17", scan: S + "ds2024_p1.webp",
        scanCaption: L("Page 1 of the paper: the questions and the start of the case.", "Page 1 du sujet : les questions et le début du cas.", "الصفحة 1: الأسئلة وبداية الحالة."),
        statement: EF(
          "<b>CASE STUDY:</b><br>1) Present Décathlon and its situation in 2022, and explain the reason for this plan of changes.<br>2) Present your answers in the form of a table: What are the 5 strategies adopted by the Chief Executive of Décathlon? Make a diagnosis in order to identify the problems and/or opportunities that led to each of these strategies, then give the actions that were adopted.<br><b>Your answers must be short and precise. Go to the essential.</b>",
          "<b>ETUDE DE CAS :</b><br>1) Présentez Décathlon, sa situation en 2022 et expliquez la raison de ce plan de changements.<br>2) Présentez vos réponses sous forme d'un tableau : Quelles sont les 5 stratégies adoptées par la Directrice Générale de Décathlon. Faites un diagnostic afin d'identifier les problèmes et/ou opportunités qui ont conduit à la mise en place de chacune de ces stratégies puis indiquez les actions qui ont été adoptées.<br><b>Vos réponses doivent être courtes et précises. Allez à l'essentiel</b>"),
        blocks: [
          { t: "h3", text: EF("Decathlon case study (full text)", "Étude de Cas Decathlon (texte complet)") },
          { t: "p", text: EF(
            "A 180-degree turn at Decathlon! Despite growth of 12% in 2022, with revenue estimated at more than 15 billion euros and more than 1,700 stores around the world, the French group intends to stand out from its competitors. Barbara Martin Coppola, the new chief executive of Décathlon, is in fact marking the start of a deep transformation of this family company created in 1976 in Englos (Nord) by Michel Leclercq. For this executive, who has dual French and Spanish nationality and has worked at Ikea, Google, YouTube and Samsung, it could not be otherwise. While the company has almost never been in such good health, the group has presented its five-year strategic plan. The objective is threefold: a company that is ever more profitable, more digital and more environmental, at a time when competition in France has never been so strong since Intersport bought Gosport a few months ago. She adds, however, that Décathlon's reason for being will not change: \"<i>We will continue to make sport accessible to all and at every level, for beginners as well as for experts</i>\".",
            "Virage à 180 degrés chez Decathlon ! Malgré une croissance en hausse de 12 % en 2022, avec un chiffre d'affaires estimé à plus de 15 milliards d'euros et plus de 1 700 magasins à travers le monde, le groupe français entend se démarquer de ses concurrents. Barbara Martin Coppola, la nouvelle directrice générale de Décathlon, marque en fait le début d'une transformation en profondeur de cette entreprise familiale créée en 1976 à Englos (Nord) par Michel Leclercq. Pour cette dirigeante qui dispose de la double nationalité, française et espagnole, passée par Ikea, Google, YouTube ou Samsung, il ne pouvait en être autrement. Alors que l'entreprise ne s'est presque jamais aussi bien portée, le groupe a présenté son plan stratégique sur cinq ans. L'objectif est triple : une entreprise toujours plus rentable, plus digitale, et plus environnementale alors que la concurrence en France n'a jamais été aussi forte depuis que Intersport a racheté Gosport il y a quelques mois. Elle ajoute cependant que la raison d'être de Décathlon ne va pas changer : « <i>Nous allons continuer à rendre le sport accessible à tous et à tout niveau, pour les débutants comme pour les experts</i> ».") },
          { t: "p", text: EF(
            "<b>1-</b> Today Decathlon sells 49 own brands. Too many, according to the new chief executive, who wants to refocus operations and keep only about fifteen of them, around the Decathlon brand. Brands such as Kipsta for everything related to team sports, Tribord for water sports and Inesis for sports such as golf, darts or pétanque should thus be kept. Too many brands means too many complications for customers and too many costs in terms of stock, says management. Such an overhaul would reduce the range by 20% and bring in international brands. The four labels dedicated to expert athletes (hiking, skiing, cycling and running), which the company intends to raise into the top 5 of the best brands in the world, may in particular be sold in other sports retailers specialised in these fields. This rationalisation work, which runs over 3 years, will make it possible to remove the existing duplicates. \"<i>This reorganisation of the [brand] portfolio will allow us to make economies of scale in order to invest more in innovations</i>\", says the head of products and sports at Décathlon.",
            "<b>1-</b> Aujourd'hui, Decathlon vend 49 marques propres. Trop selon la nouvelle directrice qui veut recentrer les opérations et n'en garder qu'une quinzaine, autour de la marque Decathlon. Ainsi, les marques telles que Kipsta pour tout ce qui est sports collectifs, Tribord pour les sports aquatiques et Inesis pour les sports tels que le golf, les fléchettes ou la pétanque devraient être conservées. Trop de marques, signifie trop de complications pour les clients, et trop de coûts au niveau des stocks, affirme la direction. Une telle refonte permettrait de réduire l'offre de 20% et faire entrer des marques internationales. Les quatre griffes dédiées aux sportifs experts (randonnée, ski, vélo et running), que l'enseigne entend hisser dans le top 5 des meilleures marques du monde, pourront notamment être commercialisées dans d'autres enseignes de sport spécialisées dans ces domaines. Ce travail de rationalisation, qui court sur 3 ans, va permettre de supprimer les doublons qui existent. « <i>Cette réorganisation du portefeuille [de marques] va nous permettre de faire des économies d'échelle afin d'investir davantage dans les innovations</i> », confie le responsable des produits et des sports chez Décathlon.") },
          { t: "p", text: EF(
            "<b>2-</b> But Decathlon no longer wants to be seen only as a seller of products. \"<i>We want our brand to be the companion and friend of our customers</i>\", says Barbara Martin Coppola. So the sports retailer has put the emphasis on customer experience. Latest service to date: the Kiprun Pacer application. Running fans can now use a personalised application with training programmes specific to each user according to their level and goals (10 kilometres, half-marathon, marathon). A revolution that will also be visible in the stores. The whole network will be redesigned to convey this new image of sport as pleasure. Among the notable changes: a large place given to repair and second-hand, products better displayed for more visibility, a much larger fitting area, digital services to compare products and guide one's choice…",
            "<b>2-</b> Mais Decathlon ne veut plus être uniquement perçu comme un vendeur de produits. « <i>Nous voulons que notre marque soit le compagnon et l'ami de nos clients</i> », indique Barbara Martin Coppola. Alors l'enseigne de sport a mis l'accent sur l'expérience client. Dernier service en date : l'application Kiprun Pacer. Les adeptes du running peuvent désormais profiter d'une application personnalisée avec les programmes d'entraînement spécifiques pour chaque utilisateur en fonction de son niveau et de ses objectifs (10 kilomètres, semi-marathon, marathon). Une révolution qui sera aussi visible dans les magasins. Tout le parc va être refondu pour véhiculer cette nouvelle image de sport-plaisir. Parmi les changements notoires : une large place accordée à la réparation et à la seconde main, des produits mieux exposés pour plus de visibilité, une zone d'essayage beaucoup plus vaste, des services digitaux pour comparer les produits et orienter son choix…") },
          { t: "p", text: EF(
            "<b>3-</b> Since 2019 the group had developed nearly 50 sports, each with a reference brand or sub-brand. Four years later, this strategy therefore does not seem to have borne fruit. \"The results are there but we have lost efficiency; keeping 49 brands alive is too heavy a process, not to mention the logistical challenge of such a fragmented portfolio\", an executive concedes to our colleagues. Management confirms that \"work is currently under way to simplify the legibility and understanding of our product offers by our customers.\"",
            "<b>3-</b> Le groupe avait développé depuis 2019 près de 50 sports, avec chacun une marque ou sous-marque de référence. Quatre ans plus tard, cette stratégie ne semble donc pas avoir porté ses fruits. \"Les résultats sont là mais nous avons perdu en efficience, faire exister 49 marques est un processus trop lourd, sans compter le défi logistique d'un portefeuille aussi éclaté\", concède un cadre à nos confrères. La direction, confirme qu'\"un travail est actuellement mené afin de simplifier la lisibilité et la compréhension de nos offres de produits par nos clients.\"") },
          FIG("ds2024_p2.webp", L("Page 2 of the paper: paragraphs 2 to 5 of the case.", "Page 2 du sujet : la suite et la fin du cas.", "الصفحة 2: بقية الحالة.")),
          { t: "p", text: EF(
            "<b>4-</b> This plan also aims to limit Decathlon's carbon impact in a context of growing sales. In 2026, the company wants to lower its carbon impact by 20%, and to reach carbon neutrality in 2050. To achieve this, Decathlon has a target of 320 million euros of annual revenue. One of the levers could be the development of rental by subscription, which could be offered in all stores. For now, a strategic test is under way in Belgium. For a monthly subscription, the customer can collect products on a rental basis. \"The whole Decathlon catalogue is open, including textiles (except consumable and safety products)\", the company specifies. A first test had been validated in 2022; this year it is extended to a panel of 1000 subscribers. \"The system is proving particularly profitable but still needs adjustments to refine the logistics and make sure that the products intended for rental are always in sufficient number; it is also a matter of making products even more durable to cope, with rental, with a different use.\"",
            "<b>4-</b> Ce plan vise aussi à limiter l'impact carbone de Decathlon dans un contexte de croissance des ventes. En 2026, l'enseigne veut faire baisser son impact carbone de 20% et atteindre la neutralité carbone en 2050. Pour y parvenir, Decathlon a un objectif de 320 millions d'euros de chiffre d'affaires annuel. L'un des leviers pourrait être le développement de la location par abonnement qui pourrait être proposé dans tous les magasins. Pour l'heure, un test stratégique est en cours en Belgique. Moyennant un abonnement mensuel, le client peut récupérer sous forme de location des produits. \"Tout le catalogue Decathlon est ouvert, y compris le textile (sauf produits consommables et de sécurité)\", précise l'enseigne. Un premier test avait été validé en 2022, il est élargi cette année sur un panel de 1000 souscripteurs. \"Le système s'avère particulièrement rentable mais nécessite encore des ajustements pour affiner la logistique et faire en sorte que les produits destinés à la location soient toujours en nombre suffisant, il s'agit en outre de rendre des produits encore plus durables pour faire face, avec la location, à un usage différent.\"") },
          { t: "p", text: EF(
            "<b>5-</b> For now, although growth and profitability are still there, the latter has been declining in France for a quarter. Enough for management to announce a \"profit warning\". The company has forecast gross operating income of 172 million euros for the coming year. The first quarter was laborious; in May the shortfall against commitments amounted to 8 million euros. Management has set up a savings plan by limiting recruitment and training costs. Two stores in difficulty will close. Air conditioning in stores is set at 26 degrees and is switched off altogether at around 6 pm. In the longer term, Decathlon's management wants to boost profitability by two means. The first consists in reducing the sales area of certain large stores in order to reallocate this space to rental. This may mean, for example, hosting a gym in the space gained. Another option being studied: moving certain countries considered non-strategic to franchise contracts.<br><br>Sources: the magazines Challenge (July 2023) &amp; Capital (July 2023)",
            "<b>5-</b> Pour l'heure, si la croissance et la rentabilité sont toujours au rendez-vous, cette dernière est depuis un trimestre en retrait en France. Suffisamment pour que la direction ait annoncé un \"profit warning\", (avertissement sur résultat). L'enseigne a prévu un résultat brut d'exploitation de 172 millions d'euros pour l'année à venir. Le premier trimestre a été laborieux, en mai le retard par rapport aux engagements s'élevait à 8 millions d'euros. La direction a mis en place un plan d'économies en limitant les embauches et les frais de formation. Deux magasins en difficulté vont fermer. La climatisation dans les magasins est fixée à 26 degrés et elle est carrément coupée vers 18h. A plus long terme, la direction de Decathlon veut doper la rentabilité par deux moyens. Le premier consiste à réduire la surface de vente de certains grands magasins pour réallouer cette surface à la location. Il peut s'agir par exemple d'accueillir une salle de sport sur l'espace gagné. Autre hypothèse à l'étude : passer certains pays jugés non stratégiques en contrat de franchise.<br><br>Sources : Revues Challenge (juillet 2023) &amp; Capital (juillet 2023)") }
        ],
        hint: EF(
          "Question 1 is in the first paragraph only. For question 2, use one table row per numbered paragraph and ask three things each time: what is wrong or what door is opening (diagnosis), what does the management decide in a few words (strategy), which concrete measures does the text quote (actions)?",
          "La question 1 est tout entière dans le premier paragraphe. Pour la question 2, faites une ligne de tableau par paragraphe numéroté et posez trois questions à chaque fois : qu'est-ce qui ne va pas ou quelle porte s'ouvre (diagnostic), que décide la direction en quelques mots (stratégie), quelles mesures concrètes le texte cite-t-il (actions) ?"),
        official: false,
        solution: { blocks: [
          { t: "callout", kind: "warning", title: EF("Proposed answer, no official correction", "Réponse proposée, pas de correction officielle"), text: EF(
            "The facts come from the case text. The format (diagnosis, strategy, actions) is the one of the teacher's official Danone correction (page 14). The names of the strategies are ours: any short equivalent name is acceptable.",
            "Les faits viennent du texte du cas. Le format (diagnostic, stratégie, actions) est celui de la correction officielle Danone de l'enseignante (page 14). Les noms des stratégies sont de nous : tout nom court équivalent est acceptable.") },
          { t: "h3", text: EF("Question 1 (3 pts)", "Question 1 (3 pts)") },
          { t: "list", items: [
            EF("<b>Presentation:</b> French family company, sports retailer, created in 1976 in Englos (Nord) by Michel Leclercq; more than 1,700 stores worldwide; 49 own brands; new chief executive: Barbara Martin Coppola. Reason for being: make sport accessible to all, at every level.",
               "<b>Présentation :</b> entreprise familiale française, enseigne de sport, créée en 1976 à Englos (Nord) par Michel Leclercq ; plus de 1 700 magasins dans le monde ; 49 marques propres ; nouvelle directrice générale : Barbara Martin Coppola. Raison d'être : rendre le sport accessible à tous et à tout niveau."),
            EF("<b>Situation in 2022:</b> very good. Growth of 12%, revenue estimated at more than 15 billion euros; the company \"has almost never been in such good health\".",
               "<b>Situation en 2022 :</b> très bonne. Croissance de 12 %, chiffre d'affaires estimé à plus de 15 milliards d'euros ; l'entreprise « ne s'est presque jamais aussi bien portée »."),
            EF("<b>Reason for the plan:</b> not a crisis, but the will to stand out from competitors, because competition in France has never been so strong since Intersport bought Gosport. The new chief executive therefore launches a five-year plan with three objectives: more profitable, more digital, more environmental. Decathlon changes while it is strong: it anticipates.",
               "<b>Raison du plan :</b> pas une crise, mais la volonté de se démarquer des concurrents, car la concurrence en France n'a jamais été aussi forte depuis le rachat de Gosport par Intersport. La nouvelle directrice lance donc un plan sur cinq ans avec trois objectifs : plus rentable, plus digitale, plus environnementale. Decathlon change alors qu'elle est forte : elle anticipe.")
          ] },
          { t: "p", text: EF(
            "<b>Justification:</b> case text, first paragraph. Course, Introduction, slide 4 (Rondeau): \"Accroissement de la concurrence\" is an economic source of transformation. Slide 5 gives the factor \"Stratégie\".",
            "<b>Justification :</b> texte du cas, premier paragraphe. Cours, Introduction, diapositive 4 (Rondeau) : « Accroissement de la concurrence » est une source de nature économique. La diapositive 5 donne le facteur « Stratégie ».") },
          { t: "h3", text: EF("Question 2 (17 pts)", "Question 2 (17 pts)") },
          { t: "table", head: [EF("Strategy", "Stratégie"), EF("Diagnosis: problem and/or opportunity", "Diagnostic : problème et/ou opportunité"), EF("Actions adopted or planned", "Actions adoptées ou prévues")], rows: [
            [EF("<b>1. Refocus the brand portfolio</b> around the Decathlon brand", "<b>1. Recentrer le portefeuille de marques</b> autour de la marque Decathlon"),
             EF("<b>Problem:</b> 49 own brands, so complications for customers, high stock costs and duplicates.<br><b>Opportunity:</b> economies of scale to invest more in innovation; expert labels able to reach the world top 5.", "<b>Problème :</b> 49 marques propres, donc complications pour les clients, coûts de stocks élevés et doublons.<br><b>Opportunité :</b> économies d'échelle pour investir davantage dans l'innovation ; griffes expertes capables d'entrer dans le top 5 mondial."),
             EF("Keep about fifteen brands (Kipsta, Tribord, Inesis...); cut the range by 20%; remove duplicates over 3 years; bring in international brands; sell the four expert labels (hiking, skiing, cycling, running) in other specialised retailers.", "Garder une quinzaine de marques (Kipsta, Tribord, Inesis...) ; réduire l'offre de 20 % ; supprimer les doublons sur 3 ans ; faire entrer des marques internationales ; vendre les quatre griffes expertes (randonnée, ski, vélo, running) dans d'autres enseignes spécialisées.")],
            [EF("<b>2. Bet on customer experience</b>: from seller to companion", "<b>2. Miser sur l'expérience client</b> : de vendeur à compagnon"),
             EF("<b>Problem:</b> Decathlon is seen only as a seller of products.<br><b>Opportunity:</b> digital services, repair and second-hand make it possible to stay close to customers and to stand out.", "<b>Problème :</b> Decathlon est perçu uniquement comme un vendeur de produits.<br><b>Opportunité :</b> le digital, la réparation et la seconde main permettent de rester proche du client et de se démarquer."),
             EF("Kiprun Pacer application (personalised running programmes); redesign of all stores: repair and second-hand, better displayed products, larger fitting area, digital services to compare and choose.", "Application Kiprun Pacer (programmes de running personnalisés) ; refonte de tout le parc de magasins : réparation et seconde main, produits mieux exposés, zone d'essayage plus vaste, services digitaux pour comparer et choisir.")],
            [EF("<b>3. Simplify the offer</b> and regain efficiency", "<b>3. Simplifier l'offre</b> et regagner en efficience"),
             EF("<b>Problem:</b> the strategy followed since 2019 (nearly 50 sports, one brand or sub-brand each) has not borne fruit: lost efficiency, process too heavy, logistics of a fragmented portfolio, offer hard to read.<br><b>Opportunity:</b> \"the results are there\": there is a sound base to simplify.", "<b>Problème :</b> la stratégie suivie depuis 2019 (près de 50 sports, une marque ou sous-marque chacun) n'a pas porté ses fruits : perte d'efficience, processus trop lourd, défi logistique d'un portefeuille éclaté, offre peu lisible.<br><b>Opportunité :</b> « les résultats sont là » : la base à simplifier est saine."),
             EF("Work under way to simplify the legibility and understanding of the product offers by customers; it relies on the brand reduction of strategy 1.", "Travail en cours pour simplifier la lisibilité et la compréhension des offres de produits par les clients ; il s'appuie sur la réduction des marques de la stratégie 1.")],
            [EF("<b>4. Reduce the carbon impact</b> by developing rental", "<b>4. Réduire l'impact carbone</b> en développant la location"),
             EF("<b>Problem:</b> growing sales, hence a carbon impact to limit; rental logistics still to be refined.<br><b>Opportunity:</b> rental by subscription, \"particularly profitable\" in the test.", "<b>Problème :</b> des ventes en croissance, donc un impact carbone à limiter ; logistique de la location à affiner.<br><b>Opportunité :</b> la location par abonnement, « particulièrement rentable » pendant le test."),
             EF("Targets: carbon impact down 20% in 2026, neutrality in 2050. Test of monthly subscription rental in Belgium, extended to 1000 subscribers, on the whole catalogue except consumable and safety products; possible extension to all stores; more durable products and adjusted logistics.", "Objectifs : impact carbone en baisse de 20 % en 2026, neutralité en 2050. Test de location par abonnement mensuel en Belgique, élargi à 1000 souscripteurs, sur tout le catalogue sauf produits consommables et de sécurité ; extension possible à tous les magasins ; produits plus durables et logistique ajustée.")],
            [EF("<b>5. Restore profitability</b>: savings, then a better use of space and countries", "<b>5. Redresser la rentabilité</b> : économies, puis meilleur usage des surfaces et des pays"),
             EF("<b>Problem:</b> profitability declining in France for a quarter, profit warning, 8 million euros behind commitments in May, two stores in difficulty.<br><b>Opportunity:</b> large sales areas that can be used otherwise; franchise for non-strategic countries.", "<b>Problème :</b> rentabilité en retrait en France depuis un trimestre, « profit warning », 8 millions d'euros de retard sur les engagements en mai, deux magasins en difficulté.<br><b>Opportunité :</b> de grandes surfaces de vente utilisables autrement ; la franchise pour les pays non stratégiques."),
             EF("<b>Short term:</b> limit recruitment and training costs, close two stores, air conditioning at 26 degrees and off at around 6 pm.<br><b>Longer term:</b> reduce the sales area of some large stores and reallocate it to rental (a gym, for example); franchise contracts in some countries (being studied).", "<b>Court terme :</b> limiter les embauches et les frais de formation, fermer deux magasins, climatisation à 26 degrés et coupée vers 18h.<br><b>Plus long terme :</b> réduire la surface de vente de certains grands magasins et la réallouer à la location (une salle de sport par exemple) ; contrats de franchise dans certains pays (à l'étude).")]
          ] },
          SD(4, L("Why the table says problem and/or opportunity: the diagnosis looks for both.", "Pourquoi le tableau dit problème et/ou opportunité : le diagnostic cherche les deux.", "علاش الجدول يقول مشكل ولا فرصة: التشخيص يلوّج على الزوز.")),
          SD(8, L("The method: current results, expected results, gaps, opportunities, then the environment.", "La méthode : résultats actuels, résultats attendus, écarts, opportunités, puis l'environnement.", "الطريقة: النتائج الحالية، المنتظرة، الفوارق، الفرص، ومن بعد المحيط.")),
          { t: "callout", kind: "tip", title: EF("Two points of the text to handle with care", "Deux points du texte à manier avec prudence"), text: EF(
            "<b>Paragraphs 1 and 3 overlap.</b> Row 1 is about the brands (how many to keep), row 3 about the offer as the customer and the logistics see it. If you merge them, you only have four rows for five strategies.<br><b>\"320 million euros of annual revenue\"</b> is printed as such, although the group makes more than 15 billion. The text does not explain it (it may be the target of the rental activity), so do not build your answer on this figure.",
            "<b>Les paragraphes 1 et 3 se recoupent.</b> La ligne 1 porte sur les marques (combien en garder), la ligne 3 sur l'offre vue par le client et la logistique. Si vous les fusionnez, il ne reste que quatre lignes pour cinq stratégies.<br><b>« 320 millions d'euros de chiffre d'affaires annuel »</b> est imprimé tel quel, alors que le groupe fait plus de 15 milliards. Le texte ne l'explique pas (c'est peut-être l'objectif de l'activité de location) : ne bâtissez pas votre réponse sur ce chiffre.") },
          { t: "p", text: EF(
            "<b>Justification and source:</b> case text, paragraphs 1 to 5 (one per row). Course, chapter 2 Le diagnostic (2024-25): slide 4 (understand the source, nature and cause of the \"problèmes, défis ou opportunités\"), slide 8 (current and expected results, gaps, opportunities, threats), slide 9 (competition and customers are external; brand image, finances and premises are internal). Table format: \"ETUDE DE CAS DANONE correction.pdf\", slides 3 to 7. The sentences marked as opportunities in rows 2, 3 and 5 are our reading of the text.",
            "<b>Justification et source :</b> texte du cas, paragraphes 1 à 5 (un par ligne). Cours, chapitre 2 Le diagnostic (2024-25) : diapositive 4 (comprendre la source, la nature et la cause des « problèmes, défis ou opportunités »), diapositive 8 (résultats actuels et attendus, écarts, opportunités, menaces), diapositive 9 (concurrence et clients sont externes ; image de marque, finances et locaux sont internes). Format du tableau : « ETUDE DE CAS DANONE correction.pdf », diapositives 3 à 7. Les opportunités des lignes 2, 3 et 5 sont notre lecture du texte.") }
        ] } }
    ]
  });
})();
