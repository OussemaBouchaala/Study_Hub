/* normes m8 */
(function () {
  var MOD = "m8";
  /* ---- helpers: texts are [en, fr, Tunisian Arabic]; quizzes, exercises and flashcards are [en, fr] ---- */
  var FA = function (s, noPre) {
    if (typeof s !== "string") return s;
    var parts = s.split(/(<bdi[^>]*>[\s\S]*?<\/bdi>|<[^>]+>)/);
    for (var i = 0; i < parts.length; i += 2) {
      parts[i] = parts[i].replace(/[A-Za-z][A-Za-zÀ-ÿ0-9.:&\/=+·\-_]*(?:[ ]+[A-Za-z0-9&][A-Za-zÀ-ÿ0-9.:&\/=+·\-_]*)*/g, function (m) {
        var t = /[.:\-]+$/.exec(m), tail = t ? t[0] : "";
        return '<bdi dir="ltr">(' + m.slice(0, m.length - tail.length) + ')</bdi>' + tail;
      });
    }
    s = parts.join("");
    if (!noPre && !/^[\u0600-\u06FF]/.test(s.replace(/<[^>]+>/g, "").replace(/^[\s\-\d.()،:]+/, ""))) s = "يعني " + s;
    return s;
  };
  var X = function (a, noPre) { if (!Array.isArray(a)) return a; var r = { en: a[0], fr: a[1] }; if (a.length > 2) r.aeb = FA(a[2], noPre === true); return r; };
  var XC = function (a) { return X(a, true); };
  var P = function (en, fr, ar) { return { t: "p", text: X([en, fr, ar]) }; };
  var H = function (en, fr, ar) { return { t: "h2", text: X([en, fr, ar]) }; };
  var C = function (k, ti, tx) { return { t: "callout", kind: k, title: X(ti), text: X(tx) }; };
  var LI = function (items, o) { return { t: "list", ordered: !!o, items: items.map(XC) }; };
  var TB = function (head, rows, cap) { return { t: "table", head: head.map(XC), rows: rows.map(function (r) { return r.map(XC); }), caption: cap ? X(cap) : undefined }; };
  var SV = function (svg, cap) { return { t: "svg", svg: svg, caption: X(cap) }; };
  var z3 = function (n) { return ("00" + n).slice(-3); };
  var S = function (n, en, fr, ar) { return { t: "slide", src: "assets/img/cours/normes/iso27002/p" + z3(n) + "_1.webp", ref: "ISO 27002 · Slide " + n, caption: X([en, fr, ar]) }; };
  var F = function (n, en, fr, ar) { return { t: "slide", src: "assets/img/cours/normes/csf/p" + z3(n) + "_1.webp", ref: "NIST CSF 2.0 (FR) · PDF page " + n, caption: X([en, fr, ar]) }; };
  var Q = function (title, items, graded) {
    return { t: "quiz", title: X(title), graded: !!graded, items: items.map(function (it) {
      if (it.tf != null) return { type: "tf", q: X(it.q), answer: it.tf, explain: X(it.e) };
      return { q: X(it.q), options: it.o.map(X), answer: it.a, why: it.w.map(X), explain: X(it.e) };
    }) };
  };
  var CK = function (items) { return Q(["Quick check", "Vérification rapide"], items); };
  var TF = function (tf, q, e) { return { tf: tf, q: q, e: e }; };
  var M = function (q, a, opts, e) { return { q: q, a: a, o: opts.map(function (x) { return [x[0], x[1]]; }), w: opts.map(function (x, i) { return [(i === a ? "Correct. " : "No. ") + x[2], (i === a ? "Correct. " : "Non. ") + x[3]]; }), e: e }; };
  var FL = function (cards) { return [{ t: "h2", text: { en: "Flashcards", fr: "Cartes de révision", aeb: "بطاقات المراجعة" } }, { t: "flash", cards: cards.map(function (c) { return { id: c[0], q: X(c[1]), a: X(c[2]) }; }) }]; };
  var JU = function (a) { return [{ t: "h3", text: { en: "Justification and sources", fr: "Justification et sources" } }, LI(a)]; };
  var EX = function (o) { return { t: "exercise", title: X(o.title), source: o.source, points: o.points, scan: o.scan, scanCaption: X(o.scanCaption), statement: X(o.statement), blocks: o.blocks, hint: X(o.hint), solution: { blocks: o.sol.concat(o.ju ? JU(o.ju) : []) }, official: false }; };
  var CTL = function (rows, cap) { return TB([["Control", "Mesure", "الإجراء"], ["What it asks, in plain words", "Ce qu'elle demande, en clair", "شنوة يطلب بالواضح"], ["Example of proof or practice", "Exemple de preuve ou de pratique", "مثال تطبيق ولا دليل"]], rows, cap); };

  /* ---- drawings built from trilingual labels ---- */
  var COL = ["#0072B2", "#117A65", "#B5651D", "#8E44AD", "#C0392B", "#5D6D7E", "#B7950B"];
  var esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); };
  var wrap = function (s, w, fs) { var max = Math.max(4, Math.floor(w / (fs * 0.54))), out = [], cur = ""; String(s).split(" ").forEach(function (x) { if (cur && (cur + " " + x).length > max) { out.push(cur); cur = x; } else cur = cur ? cur + " " + x : x; }); if (cur) out.push(cur); return out; };
  var tx = function (x, y, s, fs, b, fill) { return '<text x="' + x + '" y="' + y + '" font-size="' + fs + '" text-anchor="middle"' + (/[\u0600-\u06FF]/.test(s) ? ' style="direction:rtl"' : "") + (b ? ' font-weight="700"' : "") + (fill ? ' fill="' + fill + '"' : "") + ">" + esc(s) + "</text>"; };
  var L3 = function (f) { return { en: f(0), fr: f(1), aeb: f(2) }; };
  var pick = function (a, l) { return a == null ? "" : Array.isArray(a) ? (a[l] == null ? a[0] : a[l]) : a; };
  var boxH = function (it, w, l) { return 22 + wrap(pick(it[0], l), w - 14, 14).length * 18 + (it[1] ? wrap(pick(it[1], l), w - 14, 12).length * 16 : 0); };
  var box = function (x, y, w, h, it, l, c) {
    var a = wrap(pick(it[0], l), w - 14, 14), b = it[1] ? wrap(pick(it[1], l), w - 14, 12) : [], o = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + c + '22" stroke="' + c + '" stroke-width="1.6"/>';
    var yy = y + (h - a.length * 18 - b.length * 16) / 2 + 13;
    a.forEach(function (s) { o += tx(x + w / 2, yy, s, 14, true); yy += 18; }); b.forEach(function (s) { o += tx(x + w / 2, yy, s, 12); yy += 16; });
    return o;
  };
  var head = function (x, y, r, c) { return '<polygon points="0,-6 11,0 0,6" fill="' + c + '" transform="translate(' + x + " " + y + ") rotate(" + r + ')"/>'; };
  /* row(s) of boxes, joined by arrow heads when link is true */
  var GRID = function (items, cols, link, cap) {
    return SV(L3(function (l) {
      var W = 720, gap = link ? 26 : 12, w = (W - 20 - gap * (cols - 1)) / cols, y = 10, o = "";
      for (var r = 0; r < items.length; r += cols) {
        var row = items.slice(r, r + cols), h = Math.max.apply(null, row.map(function (it) { return boxH(it, w, l); }));
        row.forEach(function (it, i) { var x = 10 + i * (w + gap); o += box(x, y, w, h, it, l, it[2] || COL[(r + i) % COL.length]); if (link && i < row.length - 1) o += '<line x1="' + (x + w + 3) + '" y1="' + (y + h / 2) + '" x2="' + (x + w + 13) + '" y2="' + (y + h / 2) + '" stroke="#5D6D7E" stroke-width="2"/>' + head(x + w + 12, y + h / 2, 0, "#5D6D7E"); });
        y += h + (link ? 24 : 12);
      }
      return '<svg viewBox="0 0 ' + W + " " + (y + (link ? -14 : -2)) + '" xmlns="http://www.w3.org/2000/svg"><g fill="currentColor">' + o + "</g></svg>";
    }), cap);
  };
  /* closed loop with a centre label */
  var LOOP = function (items, centre, cap) {
    return SV(L3(function (l) {
      var n = items.length, W = 720, w = 172, rx = 262, ry = 132, cx = 360, cy = 178, o = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="#5D6D7E" stroke-width="2.5" class="flow"/>';
      for (var k = 0; k < n; k++) { var m = -Math.PI / 2 + (k + 0.5) * 2 * Math.PI / n; o += head(cx + rx * Math.cos(m), cy + ry * Math.sin(m), Math.atan2(ry * Math.cos(m), -rx * Math.sin(m)) * 180 / Math.PI + ") scale(1.8 1", "#5D6D7E"); }
      var bg = ""; items.forEach(function (it, i) { var a = -Math.PI / 2 + i * 2 * Math.PI / n, h = boxH(it, w, l), x = cx + rx * Math.cos(a) - w / 2, y = cy + ry * Math.sin(a) - h / 2; x = Math.max(6, Math.min(W - w - 6, x)); bg += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" style="fill:var(--surface,#fff)"/>' + box(x, y, w, h, it, l, COL[i % COL.length]); });
      o += bg; wrap(pick(centre, l), 210, 16).forEach(function (s, i, all) { o += tx(cx, cy - (all.length - 1) * 10 + i * 21 + 5, s, 16, true); });
      return '<svg viewBox="0 0 720 360" xmlns="http://www.w3.org/2000/svg"><g fill="currentColor">' + o + "</g></svg>";
    }), cap);
  };
  /* pyramid / layers, first item on top */
  var PYR = function (items, cap, flat) {
    return SV(L3(function (l) {
      var n = items.length, o = "", y = 8; items.forEach(function (it, i) { var w = flat ? 640 : 250 + (430 * (i + 1)) / n, h = Math.max(46, boxH(it, w, l)); o += box(360 - w / 2, y, w, h, it, l, it[2] || COL[i % COL.length]); y += h + 6; });
      return '<svg viewBox="0 0 720 ' + (y + 2) + '" xmlns="http://www.w3.org/2000/svg"><g fill="currentColor">' + o + "</g></svg>";
    }), cap);
  };
  var pg = function (id, sub, blocks) { SHContent.page("normes." + MOD + "." + id, { subtitle: X(sub), blocks: blocks }); };
  var HERO = function (ti, t) { return { t: "hero", src: "assets/img/schem/normes/" + MOD + "_hero.svg", title: X(ti), text: X(t) }; };
  var OUT = C("warning", ["This lesson does not come from the course slides", "Cette leçon ne vient pas des diapositives du cours", "الدرس هذا موش من شرائح القسم"], ["The slides cite ISO 27005 and risk assessment without teaching a method. This lesson is built from public sources named at the bottom of the page.", "Les diapositives citent ISO 27005 et l'appréciation du risque sans enseigner de méthode. Cette leçon est bâtie sur des sources publiques nommées en bas de page.", "الشرائح تذكر المعيار بلا ما تشرح الطريقة. الدرس هذا مبني على مصادر عامة مكتوبة في آخر الصفحة."]);
  pg("p01", ["ISO 31000 and ISO 27005: thinking about risk with method", "ISO 31000 et ISO 27005 : penser le risque avec méthode", "التفكير في الخطر بطريقة"], [
    HERO(["Managing risk, and proving your skills", "Gérer le risque, et prouver ses compétences", "إدارة الخطر وإثبات الكفاءة"], ["ISO 31000, ISO 27005, EBIOS RM, certifications of 2026.", "ISO 31000, ISO 27005, EBIOS RM, certifications de 2026.", "معايير الخطر، والطريقة الفرنسية، وشهادات 2026."]),
    P("You have 10 000 dinars and three worries: the old server, the staff who click on everything, the supplier with a permanent VPN. Without a method, the loudest person wins. With a method, each worry gets a scenario, a likelihood, a consequence and a rank.",
      "Tu as 10 000 dinars et trois soucis : le vieux serveur, le personnel qui clique sur tout, le fournisseur au VPN permanent. Sans méthode, celui qui parle le plus fort gagne. Avec une méthode, chaque souci reçoit un scénario, une vraisemblance, une conséquence et un rang.",
      "عندك 10 آلاف دينار وثلاثة هموم: الخادم القديم، العملة اللي ينزلو على كل شي، والمزوّد اللي داخل ديما. بلا طريقة يربح اللي صوتو عالي. بطريقة، كل هم ياخذ سيناريو واحتمال ونتيجة وترتيب."),
    OUT,
    S(13, "The course asks to choose controls from a risk assessment: this module says how.", "Le cours demande de choisir les mesures à partir d'une appréciation du risque : ce module dit comment.", "الدرس يطلب نختارو الإجراءات من تقييم الخطر: الوحدة هذي تقول كيفاش."),
    TB([["", "", ""], ["ISO 31000:2018", "ISO 31000:2018", "معيار ISO 31000:2018"], ["ISO/IEC 27005:2022", "ISO/IEC 27005:2022", "معيار ISO/IEC 27005:2022"]], [
      [["Subject", "Sujet", "الموضوع"], ["Every risk: money, safety, image...", "Tout risque : argent, sécurité, image...", "كل خطر"], ["Information security risk, for the ISMS", "Risque de sécurité de l'information, pour le SMSI", "خطر أمن المعلومات"]],
      [["Content", "Contenu", "المحتوى"], ["8 principles, a framework, a process", "8 principes, un cadre, un processus", "8 مبادئ وإطار وطريقة"], ["The process in detail, event-based or asset-based", "Le processus en détail, par événements ou par actifs", "الطريقة بالتفصيل"]],
      [["Certificate", "Certificat", "الشهادة"], ["No, guidelines", "Non, lignes directrices", "لا"], ["No; it helps clause 6.1 of ISO 27001", "Non ; elle aide l'article 6.1 d'ISO 27001", "لا، يعاون على ISO 27001"]]
    ]),
    P("Definition to know: a risk is the <b>effect of uncertainty on objectives</b>. No objective, no risk: first ask what the organisation wants to protect.",
      "Définition à savoir : un risque est l'<b>effet de l'incertitude sur les objectifs</b>. Sans objectif, pas de risque : demande d'abord ce que l'organisation veut protéger.",
      "تعريف لازم تحفظو: الخطر هو <b>تأثير عدم اليقين على الأهداف</b>. بلا هدف ما فمّاش خطر: اسأل قبل شنوة نحبّو نحميو."),
    H("The process, step by step", "Le processus, étape par étape", "الطريقة خطوة بخطوة"),
    GRID([[["1 Context", "1 Contexte", "1 السياق"], ["scope, scales, acceptance criteria", "périmètre, échelles, critères d'acceptation", "المجال والسلالم وحد القبول"]], [["2 Identify", "2 Identifier", "2 التعرّف"], ["scenarios, owners", "scénarios, propriétaires", "سيناريوهات ومالكين"]], [["3 Analyse", "3 Analyser", "3 التحليل"], ["likelihood, consequence", "vraisemblance, conséquence", "الاحتمال والنتيجة"]], [["4 Evaluate", "4 Évaluer", "4 التقييم"], ["compare, rank", "comparer, classer", "نقارنو ونرتّبو"]], [["5 Treat", "5 Traiter", "5 المعالجة"], ["choose, plan", "choisir, planifier", "نختارو ونخطّطو"]], [["6 Accept", "6 Accepter", "6 القبول"], ["residual risk signed", "risque résiduel signé", "الخطر الباقي ممضى"]]], 3, true, ["Steps 2 to 4 together are the risk assessment. Communication and monitoring go on all the time.", "Les étapes 2 à 4 forment l'appréciation du risque. Communication et surveillance sont permanentes.", "من 2 لـ4 هو تقييم الخطر. والتواصل والمتابعة ديما."]),
    TB([["Approach", "Approche", "المنهج"], ["Starts from", "Part de", "يبدا من"], ["Good for", "Bonne pour", "باهي لـ"]], [
      [["Event-based", "Par événements", "بالأحداث"], ["What bad event would hurt us? (top-down)", "Quel événement nous ferait mal ? (descendant)", "أنهي حدث يضرّنا؟"], ["Management, strategy", "Direction, stratégie", "الإدارة"]],
      [["Asset-based", "Par actifs", "بالأصول"], ["Which asset, which threat, which vulnerability? (detailed)", "Quel actif, quelle menace, quelle vulnérabilité ? (détaillé)", "أنهي أصل وتهديد وثغرة؟"], ["Technical work", "Travail technique", "الخدمة التقنية"]]
    ]),
    H("Treat: four classic answers", "Traiter : quatre réponses classiques", "المعالجة: أربعة أجوبة"),
    TB([["Option", "Option", "الاختيار"], ["Meaning", "Sens", "المعنى"], ["Example", "Exemple", "مثال"]], [
      [["Reduce", "Réduire", "نقّص"], ["Act on likelihood or consequences", "Agir sur la vraisemblance ou les conséquences", "تنقّص الاحتمال ولا النتيجة"], ["MFA; tested backup", "MFA ; sauvegarde testée", "تحقّق مضاعف ونسخ مجرّب"]],
      [["Avoid", "Éviter", "تجنّب"], ["Stop the activity", "Arrêter l'activité", "توقّف النشاط"], ["Close an old web service", "Fermer un ancien service web", "تسكّر خدمة قديمة"]],
      [["Share", "Partager", "شارك"], ["Insurance, contract", "Assurance, contrat", "تأمين ولا عقد"], ["The image damage stays yours", "L'atteinte à l'image reste la tienne", "السمعة تقعد عليك"]],
      [["Retain", "Conserver", "اقبل"], ["Informed, signed decision", "Décision éclairée et signée", "قرار واعي وممضى"], ["Small risk, costly remedy", "Petit risque, remède coûteux", "خطر صغير وحل غالي"]]
    ]),
    C("tip", ["Sources of this lesson", "Sources de cette leçon", "مصادر الدرس"], ["Internet sources: ISO/IEC 27005:2022, official sample (cdn.standards.iteh.ai); ISO 31000 presented by erm.ncsu.edu, splunk.com and en.wikipedia.org/wiki/ISO_31000. The full standards are sold and were not read.", "Sources internet : ISO/IEC 27005:2022, extrait officiel (cdn.standards.iteh.ai) ; ISO 31000 présentée par erm.ncsu.edu, splunk.com et en.wikipedia.org/wiki/ISO_31000. Les normes complètes sont payantes et n'ont pas été lues.", "مصادر الإنترنت: مقتطف رسمي من المعيار، وصفحات تشرح ISO 31000. النص الكامل بالفلوس وما قريناهش."]),
    CK([
      M(["Risk assessment contains", "L'appréciation du risque contient"], 1, [["treatment and acceptance", "traitement et acceptation", "They come after.", "Elles viennent après."], ["identification, analysis, evaluation", "identification, analyse, évaluation", "In this order.", "Dans cet ordre."], ["audit and certificate", "audit et certificat", "Another process.", "Un autre processus."]], ["ISO/IEC 27005:2022, clause 7.", "ISO/IEC 27005:2022, article 7."]),
      M(["Buying cyber insurance is", "Souscrire une cyberassurance, c'est"], 2, [["avoiding", "éviter", "The activity goes on.", "L'activité continue."], ["reducing the likelihood", "réduire la vraisemblance", "The attacker does not care.", "L'attaquant s'en moque."], ["sharing", "partager", "A part of the financial consequence.", "Une partie de la conséquence financière."]], ["Responsibility is not transferred.", "La responsabilité n'est pas transférée."])
    ])
  ]);
  pg("p02", ["A complete worked example with a 4 by 4 matrix", "Un exemple complet avec une matrice 4 sur 4", "مثال كامل بمصفوفة 4 على 4"], [
    P("An online shop with 20 employees sells dates and olive oil. One server, one administrator, a payment provider, a customer base. Let us do its risk analysis in one page: this is the format an exam question expects.",
      "Une boutique en ligne de 20 employés vend des dattes et de l'huile d'olive. Un serveur, un administrateur, un prestataire de paiement, une base de clients. Faisons son analyse de risque en une page : c'est le format attendu à l'examen.",
      "حانوت على الإنترنت فيه 20 خدّام يبيع التمر وزيت الزيتونة. خادم واحد، مدير واحد، مزوّد دفع، وقاعدة حرفاء. نعملو تحليل الخطر في صفحة: هذا الشكل المطلوب في الامتحان."),
    C("warning", ["Invented example", "Exemple inventé", "مثال من عندنا"], ["Scales, limits and values below are our choice, not values from a standard. Each organisation sets its own, before the assessment. Method: ISO/IEC 27005:2022 (sample, cdn.standards.iteh.ai) and the EBIOS RM guide (messervices.cyber.gouv.fr). It is not in the slides.", "Échelles, seuils et valeurs sont notre choix, pas ceux d'une norme. Chaque organisation fixe les siens avant l'appréciation. Méthode : ISO/IEC 27005:2022 (extrait, cdn.standards.iteh.ai) et guide EBIOS RM (messervices.cyber.gouv.fr). Absent des diapositives.", "السلالم والقيم من عندنا وموش من معيار. كل مؤسسة تحدّد متاعها قبل. الطريقة من المصادر المذكورة وموش من الشرائح."]),
    TB([["Level", "Niveau", "المستوى"], ["Likelihood", "Vraisemblance", "الاحتمال"], ["Consequence", "Gravité", "النتيجة"]], [
      ["1", ["Rare", "Rare", "نادر"], ["Minor: one hour lost", "Mineure : une heure perdue", "صغيرة: ساعة ضايعة"]],
      ["2", ["Possible", "Possible", "ممكن"], ["Significant: one day of sales", "Significative : un jour de ventes", "معتبرة: نهار مبيعات"]],
      ["3", ["Likely", "Probable", "متوقّع"], ["Serious: one week, complaints", "Grave : une semaine, plaintes", "خطيرة: جمعة وشكاوي"]],
      ["4", ["Almost certain", "Quasi certaine", "شبه أكيد"], ["Critical: survival of the shop", "Critique : survie de la boutique", "حرجة: بقاء الحانوت"]]
    ]),
    SV(L3(function (l) {
      var o = "", cs = ["#117A65", "#B7950B", "#C0392B"], x0 = 150, y0 = 14, w = 128, h = 62;
      var pts = { "3,4": "R1", "2,3": "R2", "2,2": "R3", "1,3": "R4" };
      o += tx(406, y0 + 4 * h + 42, pick(["Likelihood", "Vraisemblance", "الاحتمال"], l), 15, true) + tx(64, y0 + 2 * h, pick(["Severity", "Gravité", "النتيجة"], l), 15, true);
      for (var g = 4; g >= 1; g--) for (var v = 1; v <= 4; v++) { var n = g * v, c = n >= 9 ? cs[2] : n >= 4 ? cs[1] : cs[0], x = x0 + (v - 1) * w, y = y0 + (4 - g) * h; o += '<rect x="' + x + '" y="' + y + '" width="' + (w - 4) + '" height="' + (h - 4) + '" rx="7" fill="' + c + '33" stroke="' + c + '" stroke-width="1.6"/>' + tx(x + 62, y + 24, n, 15, false); var k = pts[v + "," + g]; if (k) o += tx(x + 62, y + 47, k, 18, true); }
      for (var i = 1; i <= 4; i++) { o += tx(x0 + (i - 1) * w + 62, y0 + 4 * h + 18, i, 15, true); o += tx(x0 - 18, y0 + (4 - i) * h + 34, i, 15, true); }
      return '<svg viewBox="0 0 720 310" xmlns="http://www.w3.org/2000/svg"><g fill="currentColor">' + o + "</g></svg>";
    }), ["Level = likelihood x severity. 1 to 3 acceptable, 4 to 8 tolerable under control, 9 to 16 unacceptable.", "Niveau = vraisemblance x gravité. 1 à 3 acceptable, 4 à 8 tolérable sous contrôle, 9 à 16 inacceptable.", "المستوى = الاحتمال في النتيجة. 1 لـ3 مقبول، 4 لـ8 تحت المراقبة، 9 لـ16 مرفوض."]),
    TB([["Risk scenario", "Scénario de risque", "السيناريو"], ["V", "V", "الاحتمال"], ["G", "G", "النتيجة"], ["Level", "Niveau", "المستوى"], ["Treatment", "Traitement", "المعالجة"], ["Residual", "Résiduel", "الباقي"]], [
      [["<b>R1</b> Ransomware by mail, server and its backup encrypted", "<b>R1</b> Rançongiciel par mail, serveur et sauvegarde chiffrés", "فيروس فدية يشفّر الخادم والنسخ <b>R1</b>"], "3", "4", ["<b>12</b> unacceptable", "<b>12</b> inacceptable", "<b>12</b> مرفوض"], ["Reduce: offline tested copy 8.13, EDR 8.7, training 6.3, patches 8.8", "Réduire : copie hors ligne testée 8.13, EDR 8.7, formation 6.3, correctifs 8.8", "ننقّصو: 8.13 و8.7 و6.3 و8.8"], "2 x 2 = 4"],
      [["<b>R2</b> Customer base stolen by SQL injection", "<b>R2</b> Base clients volée par injection SQL", "سرقة قاعدة الحرفاء <b>R2</b>"], "2", "3", ["<b>6</b> tolerable", "<b>6</b> tolérable", "<b>6</b> تحت المراقبة"], ["Reduce: 8.28, 8.29, 8.11", "Réduire : 8.28, 8.29, 8.11", "ننقّصو: 8.28 و8.29 و8.11"], "1 x 3 = 3"],
      [["<b>R3</b> The only administrator leaves suddenly", "<b>R3</b> L'unique administrateur part soudainement", "المدير الوحيد يخرج فجأة <b>R3</b>"], "2", "2", ["<b>4</b> tolerable", "<b>4</b> tolérable", "<b>4</b> تحت المراقبة"], ["Reduce: procedures 5.37, deputy, 6.5", "Réduire : procédures 5.37, suppléant, 6.5", "ننقّصو: إجراءات ومعوّض"], "2 x 1 = 2"],
      [["<b>R4</b> Payment provider unavailable for a week", "<b>R4</b> Prestataire de paiement indisponible une semaine", "مزوّد الدفع واقف جمعة <b>R4</b>"], "1", "3", ["<b>3</b> acceptable", "<b>3</b> acceptable", "<b>3</b> مقبول"], ["Retain, watch the contract 5.22", "Conserver, suivre le contrat 5.22", "نقبلو ونتابعو العقد"], "3"]
    ]),
    S(121, "A treatment is a control: here 8.13, the backup, reduces the severity, not the likelihood.", "Un traitement est une mesure : ici 8.13, la sauvegarde, réduit la gravité, pas la vraisemblance.", "المعالجة هي إجراء: 8.13 تنقّص النتيجة موش الاحتمال."),
    P("Now decide. R1 first: it is the only red box. After treatment it becomes 4, tolerable under control: the owner of the shop <b>signs</b> it. The controls chosen go into the Statement of Applicability, with their reason, date and owner.",
      "Maintenant, décide. R1 d'abord : seule case rouge. Après traitement il devient 4, tolérable sous contrôle : le patron le <b>signe</b>. Les mesures choisies entrent dans la Déclaration d'applicabilité, avec raison, date et responsable.",
      "توة قرّر. R1 الأول: الوحيد في الأحمر. بعد المعالجة يولّي 4 والعرف <b>يمضي</b> عليه. الإجراءات المختارة تدخل في وثيقة التطبيق بالسبب والتاريخ والمسؤول."),
    C("exam", ["How to write a scenario", "Comment écrire un scénario", "كيفاش تكتب سيناريو"], ["<b>Who or what</b> + <b>uses which weakness</b> + <b>on which asset</b> + <b>with what consequence</b>. \"Hacking\" is not a scenario.", "<b>Qui ou quoi</b> + <b>exploite quelle faiblesse</b> + <b>sur quel actif</b> + <b>avec quelle conséquence</b>. « Piratage » n'est pas un scénario.", "<b>شكون</b> + <b>أنهي ضعف</b> + <b>على أنهي أصل</b> + <b>بأنهي نتيجة</b>. كلمة قرصنة وحدها موش سيناريو."]),
    CK([
      M(["Likelihood 3, severity 3 in this matrix", "Vraisemblance 3, gravité 3 dans cette matrice"], 2, [["6, tolerable", "6, tolérable", "It is a product, not a sum.", "C'est un produit, pas une somme."], ["3, acceptable", "3, acceptable", "No.", "Faux."], ["9, unacceptable", "9, inacceptable", "9 and more is red.", "À partir de 9, rouge."]], ["The limits are fixed before the assessment.", "Les seuils sont fixés avant l'appréciation."]),
      M(["A tested offline backup mainly acts on", "Une sauvegarde hors ligne testée agit surtout sur"], 0, [["the severity", "la gravité", "The attack can still arrive, it hurts less.", "L'attaque peut encore arriver, elle fait moins mal."], ["the likelihood", "la vraisemblance", "It does not stop the mail.", "Elle n'arrête pas le mail."], ["the budget only", "le budget seulement", "No.", "Faux."]], ["Training and MFA act on the likelihood.", "Formation et MFA agissent sur la vraisemblance."])
    ])
  ]);
  pg("p03", ["EBIOS Risk Manager in five workshops", "EBIOS Risk Manager en cinq ateliers", "الطريقة الفرنسية في خمسة ورشات"], [
    P("The two previous lessons ask \"what can happen?\". EBIOS RM adds a question: \"<b>who</b> would want it, and by <b>which path</b>?\" A competitor who wants a formula will not attack the strong front door. He will try the small supplier who has a key.",
      "Les deux leçons précédentes demandent « que peut-il arriver ? ». EBIOS RM ajoute : « <b>qui</b> le voudrait, et par <b>quel chemin</b> ? » Un concurrent qui veut une formule n'attaquera pas la porte blindée. Il essaiera le petit fournisseur qui a une clé.",
      "الدرسين اللي قبل يسألو: شنوة ينجّم يصير؟ الطريقة هذي تزيد: <b>شكون</b> يحب يعملها ومن <b>أنهي ثنية</b>؟ منافس يحب وصفة ما يهجمش على الباب المصفّح، يجرّب المزوّد الصغير اللي عندو مفتاح."),
    C("warning", ["Not in the course slides", "Absent des diapositives", "موش في الشرائح"], ["Internet source: ANSSI, \"La méthode EBIOS Risk Manager, Le guide\", version 1.5 (messervices.cyber.gouv.fr). The guide presents the method as conforming to ISO/IEC 27005:2022.", "Source internet : ANSSI, « La méthode EBIOS Risk Manager, Le guide », version 1.5 (messervices.cyber.gouv.fr). Le guide présente la méthode comme conforme à l'ISO/IEC 27005:2022.", "المصدر: الدليل الرسمي متاع الوكالة الفرنسية، النسخة 1.5."]),
    GRID([[["1 Scope and baseline", "1 Cadrage et socle", "1 الإطار والأساس"], ["missions, business values, feared events", "missions, valeurs métier, événements redoutés", "المهام والقيم والأحداث المخيفة"]], [["2 Risk origins", "2 Sources de risque", "2 مصادر الخطر"], ["pairs: who / what goal", "couples source / objectif visé", "شكون وشنوة هدفو"]], [["3 Strategic scenarios", "3 Scénarios stratégiques", "3 سيناريوهات كبيرة"], ["ecosystem, paths; severity", "écosystème, chemins ; gravité", "المحيط والثنايا والنتيجة"]], [["4 Operational scenarios", "4 Scénarios opérationnels", "4 سيناريوهات تقنية"], ["technical steps; likelihood", "modes opératoires ; vraisemblance", "خطوات تقنية والاحتمال"]], [["5 Treatment", "5 Traitement", "5 المعالجة"], ["measures, residual risk, follow-up", "mesures, risque résiduel, suivi", "إجراءات وخطر باقي ومتابعة"]]], 5, true, ["The five workshops.", "Les cinq ateliers.", "الخمسة ورشات."]),
    TB([["Word", "Mot", "الكلمة"], ["Simple meaning", "Sens simple", "المعنى"], ["Example: biotech laboratory", "Exemple : laboratoire de biotechnologie", "مثال: مخبر"]], [
      [["Business value", "Valeur métier", "قيمة مهنية"], ["What the mission lives on", "Ce qui fait vivre la mission", "اللي تعيش بيه المهمة"], ["The formula of a vaccine", "La formule d'un vaccin", "وصفة لقاح"]],
      [["Supporting asset", "Bien support", "أصل داعم"], ["What carries the value", "Ce qui porte la valeur", "اللي يهز القيمة"], ["File server, laboratory room", "Serveur de fichiers, laboratoire", "خادم ومخبر"]],
      [["Feared event", "Événement redouté", "حدث مخيف"], ["Damage to a value, with a severity G1 to G4", "Atteinte à une valeur, gravité G1 à G4", "ضرر للقيمة بدرجة"], ["The formula is disclosed", "La formule est divulguée", "الوصفة تتسرّب"]],
      [["Risk origin / target objective", "Source de risque / objectif visé", "المصدر والهدف"], ["Who, and what he wants", "Qui, et ce qu'il veut", "شكون وشنوة يحب"], ["Competitor / steal research", "Concurrent / voler la recherche", "منافس يحب يسرق البحث"]],
      [["Ecosystem", "Écosystème", "المحيط"], ["Partners connected to us", "Partenaires reliés à nous", "الشركاء المربوطين بينا"], ["IT provider, university", "Prestataire informatique, université", "مزوّد وجامعة"]]
    ]),
    P("In the guide's example, the attacker has several paths: a trapped mail, a corrupted employee, somebody who enters the rooms with a trapped USB key. The answers mix all four themes: awareness, supplier contract and audit, encryption, physical access, detection. One supplier risk stays <b>high</b> and the management keeps it knowingly, with follow-up: honest residual risk is a normal result.",
      "Dans l'exemple du guide, l'attaquant a plusieurs chemins : un mail piégé, un employé corrompu, une personne qui entre dans les locaux avec une clé USB piégée. Les réponses mêlent les quatre thèmes : sensibilisation, contrat et audit du fournisseur, chiffrement, accès physique, détection. Un risque lié au prestataire reste <b>élevé</b> et la direction le conserve en connaissance de cause, avec un suivi : un risque résiduel honnête est un résultat normal.",
      "في مثال الدليل، المهاجم عندو برشة ثنايا: بريد ملغّم، خدّام مرشي، وواحد يدخل بمفتاح ملغّم. الأجوبة من الأربعة مواضيع: توعية وعقد وتشفير ودخول مادي وكشف. خطر واحد متاع المزوّد قعد <b>عالي</b> والإدارة قبلتو وهي واعية: هذي نتيجة عادية."),
    S(51, "Suppliers and partners: exactly the ecosystem that workshop 3 maps.", "Fournisseurs et partenaires : exactement l'écosystème cartographié dans l'atelier 3.", "المزوّدين والشركاء: هذا هو المحيط متاع الورشة 3."),
    { t: "compare", a: { label: X(["ISO 27005", "ISO 27005", "المعيار الدولي"]), text: X(["International guidance. Says which steps are needed; you choose the method, scales and tools. Covers accidents, errors and attacks.", "Recommandations internationales. Dit quelles étapes sont nécessaires ; tu choisis méthode, échelles, outils. Couvre accidents, erreurs et attaques.", "إرشادات دولية: تقول الخطوات وإنتي تختار الطريقة. تغطّي الحوادث والأغلاط والهجومات."]) }, b: { label: X(["EBIOS RM", "EBIOS RM", "الطريقة الفرنسية"]), text: X(["French method of ANSSI. Gives workshops and vocabulary. Workshop 1 uses a compliance baseline for common risks; scenarios concentrate on intentional attacks.", "Méthode française de l'ANSSI. Donne ateliers et vocabulaire. L'atelier 1 s'appuie sur un socle de conformité pour les risques courants ; les scénarios visent les attaques intentionnelles.", "طريقة فيها ورشات ومفردات. الأساس يغطّي المخاطر العادية، والسيناريوهات للهجومات المقصودة."]) } },
    C("tip", ["Rhythm", "Rythme", "الإيقاع"], ["Strategic cycle: all the workshops again, commonly every three years. Operational cycle: scenarios and measures, about every year or after an important change.", "Cycle stratégique : tous les ateliers, généralement tous les trois ans. Cycle opérationnel : scénarios et mesures, environ chaque année ou après un changement important.", "الدورة الكبيرة كل 3 سنين تقريبا، والدورة التقنية كل عام ولا بعد تغيير كبير."]),
    CK([
      M(["Severity is estimated mainly with the feared events and strategic scenarios; likelihood in", "La gravité s'estime avec les événements redoutés et scénarios stratégiques ; la vraisemblance dans"], 1, [["workshop 1", "l'atelier 1", "Values and feared events.", "Valeurs et événements redoutés."], ["workshop 4", "l'atelier 4", "Operational scenarios.", "Scénarios opérationnels."], ["workshop 5", "l'atelier 5", "Treatment.", "Traitement."]], ["Risk level = severity x likelihood.", "Niveau de risque = gravité x vraisemblance."]),
      M(["The pair \"competitor / steal the formula\" belongs to", "Le couple « concurrent / voler la formule » relève de"], 0, [["workshop 2", "l'atelier 2", "Risk origin and target objective.", "Source de risque et objectif visé."], ["workshop 3", "l'atelier 3", "Paths.", "Chemins."], ["workshop 5", "l'atelier 5", "Measures.", "Mesures."]], ["Five workshops.", "Cinq ateliers."])
    ])
  ]);

  pg("p04", ["Certifications in 2026: of an organisation, of a person", "Certifications en 2026 : d'une organisation, d'une personne", "شهادات 2026: للمؤسسة وللشخص"], [
    P("Two sentences on two profiles: \"My company is ISO 27001 certified.\" \"I am ISO 27001 certified.\" The first speaks about a management system audited by an external body. The second speaks about a course and an exam. Mixing them costs points, and sometimes a contract.",
      "Deux phrases sur deux profils : « Mon entreprise est certifiée ISO 27001. » « Je suis certifié ISO 27001. » La première parle d'un système de management audité par un organisme externe. La seconde parle d'une formation et d'un examen. Les confondre coûte des points, et parfois un contrat.",
      "زوز جمل: شركتي عندها شهادة، و: أنا عندي شهادة. الأولى على نظام إدارة دقّقتو هيئة خارجية. الثانية على تكوين وامتحان. كي تخلّط بيناتهم تخسر نقاط ومرّات عقد."),
    C("warning", ["Not in the course slides", "Absent des diapositives", "موش في الشرائح"], ["Checked in December 2026 on the official pages: isc2.org, isaca.org, comptia.org, offsec.com, pecb.com. Rules and versions change: read the page again before you register. The CEH page of eccouncil.org refused our access: only its existence is mentioned.", "Vérifié en décembre 2026 sur les pages officielles : isc2.org, isaca.org, comptia.org, offsec.com, pecb.com. Règles et versions changent : relis la page avant de t'inscrire. La page CEH d'eccouncil.org nous a refusé l'accès : seule son existence est mentionnée.", "ثبّتنا في ديسمبر 2026 من الصفحات الرسمية. القواعد تتبدّل: عاود اقرا الصفحة قبل ما تسجّل."]),
    S(10, "The reference texts a CISO must know: the certifications below test a part of them.", "Les référentiels qu'un RSSI doit connaître : les certifications ci-dessous en évaluent une partie.", "النصوص اللي لازم مسؤول الأمن يعرفها: الشهادات تختبر جزء منها."),
    H("For a person", "Pour une personne", "للشخص"),
    TB([["Certification", "Certification", "الشهادة"], ["For whom", "Pour qui", "لشكون"], ["To know", "À savoir", "لازم تعرف"]], [
      ["Security+ (CompTIA)", ["Beginner", "Débutant", "مبتدئ"], ["Version 8 is current; version 7 in English retires on 11 June 2027", "La version 8 est en cours ; la version 7 en anglais s'arrête le 11 juin 2027", "النسخة 8 هي الحالية"]],
      ["ISO 27001 Lead Auditor (PECB)", ["Auditor of an ISMS", "Auditeur de SMSI", "مدقّق"], ["7 domains; the full title asks for 5 years of experience, 2 in ISMS, and 300 hours of audit", "7 domaines ; le titre complet demande 5 ans d'expérience, dont 2 en SMSI, et 300 heures d'audit", "7 مجالات وخبرة 5 سنين"]],
      ["CISA (ISACA)", ["Information systems auditor", "Auditeur de systèmes d'information", "مدقّق أنظمة"], ["5 domains", "5 domaines", "5 مجالات"]],
      ["CISM (ISACA)", ["Security manager, future CISO", "Manager de la sécurité, futur RSSI", "مدير أمن"], ["4 domains: governance, risk, programme, incidents", "4 domaines : gouvernance, risque, programme, incidents", "4 مجالات"]],
      ["CISSP (ISC2)", ["Experienced professional", "Professionnel expérimenté", "محترف عندو خبرة"], ["8 domains, 5 years of experience; new outline on 15 April 2027", "8 domaines, 5 ans d'expérience ; nouveau programme le 15 avril 2027", "8 مجالات و5 سنين خبرة"]],
      ["OSCP, OSCP+ (OffSec)", ["Penetration tester", "Testeur d'intrusion", "مختبر اختراق"], ["Practical exam of about 24 hours; OSCP+ expires after 3 years", "Examen pratique d'environ 24 heures ; OSCP+ expire après 3 ans", "امتحان تطبيقي 24 ساعة تقريبا"]],
      ["CEH (EC-Council)", ["Ethical hacking", "Hacking éthique", "اختراق أخلاقي"], ["Not checked, see the note", "Non vérifié, voir la note", "ما ثبّتناش"]]
    ]),
    PYR([[["Manage", "Diriger", "تسيير"], ["CISM, CISSP", "CISM, CISSP", "تسيير الأمن بعد خبرة"]], [["Audit or attack", "Auditer ou attaquer", "تدقيق ولا اختبار"], ["Lead Auditor, CISA, OSCP", "Lead Auditor, CISA, OSCP", "مدقّق ولا مختبر اختراق"]], [["Begin", "Débuter", "البداية"], ["Security+, 27001 Foundation", "Security+, 27001 Foundation", "الأساسيات"]]], ["A possible path, our advice: base, then a speciality, then management after experience.", "Un parcours possible, notre conseil : base, puis spécialité, puis management avec l'expérience.", "ثنية ممكنة من عندنا: الأساس، التخصّص، ومبعد التسيير."]),
    H("For an organisation", "Pour une organisation", "للمؤسسة"),
    GRID([[["Stage 1", "Étape 1", "مرحلة 1"], ["documents, readiness", "documents, préparation", "الوثائق"]], [["Stage 2", "Étape 2", "مرحلة 2"], ["real application", "application réelle", "التطبيق بالحق"]], [["Certificate", "Certificat", "الشهادة"], ["3 years", "3 ans", "3 سنين"]], [["Surveillance", "Surveillance", "المتابعة"], ["each year", "chaque année", "كل عام"]], [["Recertification", "Renouvellement", "التجديد"], ["before the end", "avant la fin", "قبل النهاية"]]], 5, true, ["ISO 27001 certification cycle (Internet source: nqa.com).", "Cycle de certification ISO 27001 (source internet : nqa.com).", "دورة شهادة المؤسسة."]),
    C("exam", ["The trap sentence", "La phrase piège", "الجملة الفخ"], ["No organisation is certified ISO 27002, ISO 27005, ISO 31000 or NIST CSF. A person may hold a training certificate about them.", "Aucune organisation n'est certifiée ISO 27002, ISO 27005, ISO 31000 ou NIST CSF. Une personne peut détenir un certificat de formation à leur sujet.", "حتى مؤسسة ما تاخذ شهادة على 27002 ولا 27005 ولا 31000 ولا الإطار الأمريكي. الشخص ينجّم ياخذ شهادة تكوين."]),
    CK([
      M(["Best fit for a future CISO with five years of experience", "Le plus adapté à un futur RSSI avec cinq ans d'expérience"], 1, [["OSCP", "OSCP", "Technical penetration test.", "Test d'intrusion technique."], ["CISM", "CISM", "Management of security.", "Management de la sécurité."], ["CISA", "CISA", "Audit.", "Audit."]], ["CISSP is also a good answer when offered.", "CISSP est aussi une bonne réponse s'il est proposé."]),
      TF(false, ["The certificate of an organisation is valid for life.", "Le certificat d'une organisation est valable à vie."], ["Three years, with surveillance audits.", "Trois ans, avec audits de surveillance."])
    ])
  ]);
  pg("p05", ["Test on risk management and certifications", "Test sur la gestion des risques et les certifications", "اختبار على الخطر والشهادات"], [
    Q(["Module 8 quiz", "Quiz du module 8"], [
      M(["ISO definition of risk", "Définition ISO du risque"], 2, [["A computer virus", "Un virus informatique", "A threat.", "Une menace."], ["A missing patch", "Un correctif absent", "A vulnerability.", "Une vulnérabilité."], ["The effect of uncertainty on objectives", "L'effet de l'incertitude sur les objectifs", "ISO 31000 and 27005.", "ISO 31000 et 27005."]], ["The slides use the threat, vulnerability, consequence version.", "Les diapositives utilisent la version menace, vulnérabilité, conséquence."]),
      M(["ISO 31000 covers", "ISO 31000 couvre"], 0, [["all kinds of risks", "tous types de risques", "Any organisation.", "Toute organisation."], ["only cyber risk", "le seul risque cyber", "That is 27005.", "C'est 27005."], ["only financial audit", "le seul audit financier", "No.", "Faux."]], ["Guidelines, not certifiable.", "Lignes directrices, non certifiables."]),
      M(["Correct order", "Ordre correct"], 1, [["Treat, identify, accept, analyse", "Traiter, identifier, accepter, analyser", "Mixed.", "Mélangé."], ["Context, identify, analyse, evaluate, treat, accept", "Contexte, identifier, analyser, évaluer, traiter, accepter", "The process.", "Le processus."], ["Accept, context, treat, identify", "Accepter, contexte, traiter, identifier", "Mixed.", "Mélangé."]], ["ISO/IEC 27005:2022, clauses 6 to 8.", "ISO/IEC 27005:2022, articles 6 à 8."]),
      M(["Closing a risky service nobody uses is", "Fermer un service risqué et inutilisé, c'est"], 3, [["share", "partager", "Nobody else takes a part.", "Personne n'en prend une part."], ["retain", "conserver", "The opposite.", "Le contraire."], ["reduce the severity", "réduire la gravité", "The risk disappears.", "Le risque disparaît."], ["avoid", "éviter", "No activity, no risk.", "Plus d'activité, plus de risque."]], ["Four options.", "Quatre options."]),
      M(["Likelihood 2, severity 4 in the matrix of the lesson", "Vraisemblance 2, gravité 4 dans la matrice de la leçon"], 1, [["6", "6", "Product, not sum.", "Produit, pas somme."], ["8, tolerable under control", "8, tolérable sous contrôle", "4 to 8.", "4 à 8."], ["8, acceptable", "8, acceptable", "Acceptable stops at 3.", "Acceptable s'arrête à 3."], ["16", "16", "No.", "Faux."]], ["The limits are ours.", "Les seuils sont les nôtres."]),
      M(["The residual risk is", "Le risque résiduel est"], 0, [["what stays after treatment", "ce qui reste après traitement", "To be accepted by the owner.", "À accepter par le propriétaire."], ["the risk before any control", "le risque avant toute mesure", "Initial risk.", "Risque initial."], ["a risk forgotten", "un risque oublié", "Not identified.", "Non identifié."]], ["ISO 27001 clause 6.1.3.", "ISO 27001 article 6.1.3."]),
      M(["EBIOS RM is published by", "EBIOS RM est publiée par"], 2, [["NIST", "le NIST", "CSF.", "CSF."], ["ISO", "l'ISO", "31000, 27005.", "31000, 27005."], ["ANSSI", "l'ANSSI", "France.", "France."], ["OWASP", "l'OWASP", "Top 10.", "Top 10."]], ["messervices.cyber.gouv.fr.", "messervices.cyber.gouv.fr."]),
      M(["Workshop 3 of EBIOS RM", "L'atelier 3 d'EBIOS RM"], 1, [["chooses the measures", "choisit les mesures", "Workshop 5.", "Atelier 5."], ["builds strategic scenarios through the ecosystem", "bâtit les scénarios stratégiques via l'écosystème", "Attack paths.", "Chemins d'attaque."], ["defines missions", "définit les missions", "Workshop 1.", "Atelier 1."]], ["Five workshops.", "Cinq ateliers."]),
      M(["An asset-based approach starts with", "L'approche par actifs part"], 0, [["asset, threat, vulnerability", "de l'actif, la menace, la vulnérabilité", "Detailed view.", "Vue détaillée."], ["the marketing budget", "du budget marketing", "No.", "Faux."], ["the feared strategic event", "de l'événement stratégique", "Event-based.", "Par événements."]], ["Both may be combined.", "Les deux se combinent."]),
      M(["Who can be certified against ISO 27001 as a management system?", "Qui peut être certifié ISO 27001 en tant que système de management ?"], 3, [["A software", "Un logiciel", "No.", "Faux."], ["A student", "Un étudiant", "He gets a personal certificate.", "Il obtient un certificat personnel."], ["A country", "Un pays", "No.", "Faux."], ["An organisation", "Une organisation", "On a defined scope.", "Sur un périmètre défini."]], ["Person or organisation: always say which.", "Personne ou organisation : toujours préciser."]),
      TF(true, ["Criteria for acceptance must be fixed before the values are calculated.", "Les critères d'acceptation doivent être fixés avant de calculer les valeurs."], ["Otherwise one adapts the limit to the wish.", "Sinon on adapte le seuil à l'envie."]),
      TF(false, ["Insurance removes the responsibility of the company.", "L'assurance supprime la responsabilité de l'entreprise."], ["Only a part of the money is shared.", "Seule une part financière est partagée."])
    ], true)
  ].concat(FL([
    ["m8f1", ["Risk, ISO definition", "Risque, définition ISO"], ["Effect of uncertainty on objectives.", "Effet de l'incertitude sur les objectifs."]],
    ["m8f2", ["31000 or 27005", "31000 ou 27005"], ["All risks; information security risks. Neither gives a certificate to an organisation.", "Tous les risques ; risques de sécurité de l'information. Aucune ne certifie une organisation."]],
    ["m8f3", ["Assessment = ?", "Appréciation = ?"], ["Identification + analysis + evaluation.", "Identification + analyse + évaluation."]],
    ["m8f4", ["Four treatments", "Quatre traitements"], ["Reduce, avoid, share, retain.", "Réduire, éviter, partager, conserver."]],
    ["m8f5", ["EBIOS RM, five workshops", "EBIOS RM, cinq ateliers"], ["Scope and baseline; risk origins; strategic scenarios; operational scenarios; treatment.", "Cadrage et socle ; sources de risque ; scénarios stratégiques ; scénarios opérationnels ; traitement."]],
    ["m8f6", ["Parts of a good scenario", "Parties d'un bon scénario"], ["Who, which weakness, which asset, which consequence.", "Qui, quelle faiblesse, quel actif, quelle conséquence."]],
    ["m8f7", ["CISM, CISA, CISSP, OSCP", "CISM, CISA, CISSP, OSCP"], ["Security management; audit; wide experienced profile; practical penetration test.", "Management de la sécurité ; audit ; profil large expérimenté ; test d'intrusion pratique."]],
    ["m8f8", ["Certification cycle of an organisation", "Cycle de certification d'une organisation"], ["Stage 1, stage 2, certificate for 3 years, yearly surveillance, renewal.", "Étape 1, étape 2, certificat de 3 ans, surveillance annuelle, renouvellement."]]
  ])));

})();
