/* normes m4 */
(function () {
  var MOD = "m4";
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
  pg("p01", ["Before, during and after the job: 6.1, 6.2, 6.4, 6.5, 6.6", "Avant, pendant et après l'emploi : 6.1, 6.2, 6.4, 6.5, 6.6", "قبل وأثناء وبعد الخدمة: 6.1 و6.2 و6.4 و6.5 و6.6"], [
    HERO(["People and premises", "Les personnes et les locaux", "العباد والمحلات"], ["8 people controls and 14 physical controls: a badge, a contract, a locked drawer.", "8 mesures pour les personnes et 14 physiques : un badge, un contrat, un tiroir fermé.", "8 إجراءات للعباد و14 مادية: بطاقة، عقد، ودرج مسكّر."]),
    P("A company hires a database administrator in two days because the project is late. Nobody calls the previous employer. Six months later the customer file is for sale. The firewall worked perfectly. Theme 6 follows a person through three moments: <b>before</b>, <b>during</b> and <b>after</b> the job.",
      "Une entreprise recrute un administrateur de base en deux jours car le projet est en retard. Personne n'appelle l'ancien employeur. Six mois plus tard, le fichier clients est à vendre. Le pare-feu fonctionnait parfaitement. Le thème 6 suit une personne à trois moments : <b>avant</b>, <b>pendant</b> et <b>après</b> l'emploi.",
      "شركة خدّمت مدير قاعدة بيانات في نهارين خاطر المشروع متأخر. حد ما كلّم الشركة القديمة. بعد 6 شهور ملف الحرفاء يتباع. الجدار الناري كان يخدم مريقل. المحور 6 يتبّع الإنسان في ثلاثة أوقات: <b>قبل</b> و<b>أثناء</b> و<b>بعد</b> الخدمة."),
    S(77, "The eight people controls, 6.1 to 6.8. None of them is new in 2022.", "Les huit mesures liées aux personnes, 6.1 à 6.8. Aucune n'est nouvelle en 2022.", "الثمنية إجراءات متاع العباد من 6.1 لـ6.8. ما فيهم حتى واحد جديد في 2022."),
    GRID([[["Before", "Avant", "قبل"], ["6.1 screening, 6.2 terms", "6.1 présélection, 6.2 conditions", "6.1 تثبّت، 6.2 شروط"]], [["During", "Pendant", "أثناء"], ["6.3 awareness, 6.4 discipline, 6.7 remote work, 6.8 reporting", "6.3 sensibilisation, 6.4 discipline, 6.7 télétravail, 6.8 signalement", "6.3 توعية، 6.4 تأديب، 6.7 خدمة عن بعد، 6.8 تبليغ"]], [["After", "Après", "بعد"], ["6.5 responsibilities that remain, 6.6 confidentiality", "6.5 responsabilités qui restent, 6.6 confidentialité", "6.5 مسؤوليات تقعد، 6.6 سرّية"]]], 3, true, ["The timeline that arranges the eight controls.", "La ligne de temps qui range les huit mesures.", "خط الوقت اللي يرتّب الثمنية."]),
    CTL([
      [["<b>6.1</b> Screening", "<b>6.1</b> Présélection", "<b>6.1</b> التثبّت"], ["Background checks before joining, then ongoing, legal, ethical, proportionate", "Vérifications avant l'arrivée puis en continu, légales, éthiques, proportionnées", "تثبّت قبل الدخول وبعد، بالقانون وعلى قد المنصب"], ["Diploma and references checked", "Diplôme et références vérifiés", "شهادة ومراجع"]],
      [["<b>6.2</b> Terms of employment", "<b>6.2</b> Conditions d'embauche", "<b>6.2</b> شروط الخدمة"], ["The contract states security responsibilities of both sides", "Le contrat dit les responsabilités de sécurité des deux parties", "العقد يقول مسؤوليات الأمن"], ["Signed charter annexed", "Charte signée en annexe", "ميثاق ممضي"]],
      [["<b>6.4</b> Disciplinary process", "<b>6.4</b> Processus disciplinaire", "<b>6.4</b> التأديب"], ["Formal, communicated, for violations of the policy", "Formalisé, communiqué, pour les violations de la politique", "مكتوب ومعروف للي يخالف"], ["Graduated sanctions in the rules", "Sanctions graduées au règlement", "عقوبات متدرّجة"]],
      [["<b>6.5</b> After termination or change", "<b>6.5</b> Après la fin ou le changement", "<b>6.5</b> بعد الخروج ولا التغيير"], ["Duties that remain valid are defined, enforced, communicated", "Les devoirs qui restent valables sont définis, appliqués, communiqués", "الواجبات اللي تقعد معرّفة ومعروفة"], ["Exit interview, reminder letter", "Entretien de départ, rappel écrit", "مقابلة خروج وتذكير"]],
      [["<b>6.6</b> Confidentiality agreements", "<b>6.6</b> Accords de confidentialité", "<b>6.6</b> اتفاقيات السرّية"], ["Identified, documented, reviewed, signed", "Identifiés, documentés, revus, signés", "معرّفة ومراجعة وممضية"], ["NDA of staff and of providers", "NDA du personnel et des prestataires", "اتفاقية للموظفين والمزوّدين"]]
    ]),
    S(78, "6.1: checks must be proportionate to the job, the classification of information and the perceived risk.", "6.1 : les vérifications sont proportionnées au poste, à la classification et au risque perçu.", "6.1: التثبّت يكون على قد المنصب والمعلومات والخطر."),
    S(83, "6.5: the duty of confidentiality does not stop with the salary. It also applies to a change of post.", "6.5 : le devoir de confidentialité ne s'arrête pas avec le salaire. Il vaut aussi lors d'une mobilité.", "6.5: واجب السرّية ما يوفاش مع الشهرية. وينطبق زادة كي تبدّل المنصب."),
    C("warning", ["Proportionate means less, too", "Proportionné veut aussi dire moins", "على قد الحاجة تعني زادة أقل"], ["Asking the full bank history of a receptionist is not serious security, it is a violation of privacy (5.34). The rule cuts both ways.", "Demander tout l'historique bancaire d'un agent d'accueil n'est pas de la sécurité, c'est une atteinte à la vie privée (5.34). La règle joue dans les deux sens.", "كي تطلب الحساب البنكي الكامل متاع عون استقبال، هذا موش أمن، هذا تعدّي على الخصوصية (5.34). القاعدة تخدم في الجهتين."]),
    C("exam", ["Type trap", "Piège sur le type", "فخ النوع"], ["6.4 is preventive <b>and</b> corrective: the existence of a sanction discourages, the sanction corrects.", "6.4 est préventive <b>et</b> corrective : l'existence d'une sanction dissuade, la sanction corrige.", "6.4 وقائي <b>و</b>تصحيحي: وجود العقوبة يخوّف، والعقوبة تصلّح."]),
    CK([
      M(["A former employee tells a competitor about a project. Which control should have prepared this?", "Un ancien employé parle d'un projet à un concurrent. Quelle mesure devait le prévoir ?"], 2, [["6.1", "6.1", "It acts before hiring.", "Elle agit avant l'embauche."], ["6.8", "6.8", "Reporting of events.", "Signalement."], ["6.5, supported by 6.6", "6.5, appuyée par 6.6", "Duties after the contract.", "Devoirs après le contrat."]], ["ISO 27002 · Slides 83 and 84.", "ISO 27002 · Slides 83 et 84."]),
      TF(false, ["Screening ends on the day of hiring.", "La présélection s'arrête le jour de l'embauche."], ["Slide 78: also on an ongoing basis.", "Diapositive 78 : également en continu."])
    ])
  ]);
  pg("p02", ["Awareness, remote work, reporting: 6.3, 6.7, 6.8", "Sensibilisation, télétravail, signalement : 6.3, 6.7, 6.8", "التوعية والخدمة عن بعد والتبليغ: 6.3 و6.7 و6.8"], [
    P("Two employees click on the same false link. The first says nothing, afraid of being punished. The second calls the help desk after two minutes: the password is changed and the message removed from 300 mailboxes. Same mistake, opposite result. What made the difference is <b>reporting</b>.",
      "Deux employés cliquent sur le même faux lien. Le premier se tait, par peur d'être puni. Le second appelle le support au bout de deux minutes : le mot de passe est changé et le message retiré de 300 boîtes. Même erreur, résultat opposé. La différence, c'est le <b>signalement</b>.",
      "زوز موظفين نزلو على نفس الرابط المزوّر. الأول سكت خايف من العقوبة. الثاني كلّم المساندة بعد دقيقتين: تبدّلت كلمة السر وتنحّات الرسالة من 300 بريد. نفس الغلطة ونتيجة بالعكس. الفرق هو <b>التبليغ</b>."),
    S(81, "Three questions build a programme: who, what, how. The slide recalls that most incidents involve a human error (95 % according to the report it quotes).", "Trois questions construisent un programme : qui, quoi, comment. La diapositive rappelle que la plupart des incidents impliquent une erreur humaine (95 % selon le rapport qu'elle cite).", "ثلاثة أسئلة يبنيو البرنامج: شكون، شنوة، كيفاش. والصفحة تقول أغلب الحوادث فيها غلطة إنسان (95 % حسب التقرير)."),
    TB([["", "", ""], ["Awareness", "Sensibilisation", "التوعية"], ["Education and training", "Éducation et formation", "التعليم والتكوين"]], [
      [["Aim", "But", "الهدف"], ["Change reflexes", "Changer les réflexes", "تبدّل العادات"], ["Build a skill", "Construire une compétence", "تبني كفاءة"]],
      [["Public", "Public", "شكون"], ["Everybody", "Tout le monde", "الكل"], ["A role: developer, administrator", "Un rôle : développeur, administrateur", "دور: مطوّر ولا مدير نظام"]],
      [["Form", "Forme", "الشكل"], ["Short, frequent, simulated phishing", "Court, fréquent, faux hameçonnage", "قصير ومتكرّر وتصيّد تجريبي"], ["Course, laboratory, certificate", "Cours, laboratoire, certificat", "درس ومخبر وشهادة"]],
      [["Measure", "Mesure", "القياس"], ["Click rate and <b>reporting rate</b>", "Taux de clic et <b>taux de signalement</b>", "نسبة النقر و<b>نسبة التبليغ</b>"], ["Test passed", "Test réussi", "امتحان ناجح"]]
    ]),
    S(80, "6.3: suitable for each function, with regular updates of the policies.", "6.3 : adaptée à la fonction, avec mise à jour régulière sur les politiques.", "6.3: على قد كل وظيفة ومع تحديث دوري."),
    H("Working away from the office", "Travailler hors du bureau", "الخدمة برّا المكتب"),
    S(85, "6.7: protect information consulted, processed or stored outside the premises.", "6.7 : protéger l'information consultée, traitée ou stockée hors des locaux.", "6.7: نحميو المعلومة اللي تتقرا ولا تتخزّن برّا."),
    GRID([[["Place", "Lieu", "البلاصة"], ["screen filter, no calls in public", "filtre d'écran, pas d'appels en public", "فلتر شاشة وبلا مكالمات في العموم"]], [["Device", "Appareil", "الجهاز"], ["managed, encrypted disk, automatic lock", "géré, disque chiffré, verrouillage", "مُدار وقرص مشفّر وقفل"]], [["Link", "Liaison", "الربط"], ["VPN, MFA, no unknown Wi-Fi", "VPN, MFA, pas de Wi-Fi inconnu", "ربط مشفّر وتحقّق مضاعف"]], [["Rules", "Règles", "القواعد"], ["who, from where, with which data", "qui, d'où, avec quelles données", "شكون ومنين وبأنهي معطيات"]]], 4, false, ["Remote work in four layers.", "Le télétravail en quatre couches.", "الخدمة عن بعد في أربعة طبقات."]),
    H("Reporting must be easy", "Signaler doit être facile", "التبليغ لازم يكون ساهل"),
    S(86, "6.8: a mechanism, appropriate channels, in due time. Type: detective, because people are sensors.", "6.8 : un mécanisme, des canaux adaptés, en temps utile. Type : détective, car les personnes sont des capteurs.", "6.8: طريقة وقنوات مناسبة وفي الوقت. النوع: كاشف، خاطر العباد هوما أجهزة إنذار."),
    C("tip", ["One button, no blame", "Un bouton, pas de reproche", "زر واحد وبلا لوم"], ["A \"report\" button in the mail client, a phone number on the badge, an answer to every report. If the first person who reports is humiliated, there will be no second one.", "Un bouton « signaler » dans la messagerie, un numéro sur le badge, une réponse à chaque signalement. Si la première personne qui signale est humiliée, il n'y en aura pas de deuxième.", "زر تبليغ في البريد، رقم على البطاقة، وجواب لكل تبليغ. كي أول واحد يبلّغ يتبهدل، ما فمّاش ثاني."]),
    CK([
      M(["Best indicator of a mature awareness programme?", "Meilleur indicateur d'un programme mûr ?"], 1, [["Number of posters", "Nombre d'affiches", "It measures effort, not effect.", "Il mesure l'effort, pas l'effet."], ["Share of employees who report a simulated phishing", "Part des employés qui signalent un faux hameçonnage", "It measures the useful reflex.", "Il mesure le réflexe utile."], ["Price of the training", "Prix de la formation", "Irrelevant.", "Sans rapport."]], ["Clicks fall, reports rise.", "Les clics baissent, les signalements montent."]),
      M(["6.8 is of type", "6.8 est de type"], 0, [["Detective", "Détective", "Slide 86.", "Diapositive 86."], ["Preventive", "Préventive", "It reveals, it does not block.", "Elle révèle, elle ne bloque pas."], ["Corrective", "Corrective", "Correction comes later.", "La correction vient après."]], ["People are the first detector.", "Les personnes sont le premier détecteur."])
    ])
  ]);
  pg("p03", ["Perimeter, doors, cameras, desks: 7.1 to 7.7", "Périmètre, portes, caméras, bureaux : 7.1 à 7.7", "المحيط والأبواب والكاميرات والمكاتب: 7.1 لـ7.7"], [
    P("A man in a yellow vest carries a ladder. Someone holds the door for him. Ten minutes later he plugs a small box behind a printer. No password was broken. If the attacker can touch the machine, most software protections fall.",
      "Un homme en gilet jaune porte une échelle. Quelqu'un lui tient la porte. Dix minutes plus tard, il branche un petit boîtier derrière une imprimante. Aucun mot de passe n'a été cassé. Si l'attaquant touche la machine, la plupart des protections logicielles tombent.",
      "راجل لابس جيلي صفرا وهازز سلّوم. واحد شدّلو الباب. بعد عشرة دقايق ركّب جهاز صغير ورا الطابعة. حتى كلمة سر ما تكسرت. كي المهاجم يمسّ الجهاز بيدو، أغلب الحماية البرمجية تطيح."),
    S(88, "The 14 physical controls. 7.4 is the only new one.", "Les 14 mesures physiques. 7.4 est la seule nouvelle.", "الـ14 إجراء مادي. 7.4 هو الجديد الوحيد."),
    PYR([[["Asset", "Actif", "الأصل"], ["7.7 clear desk, 7.8 siting", "7.7 bureau propre, 7.8 emplacement", "7.7 مكتب نظيف، 7.8 البلاصة"]], [["Secure area", "Zone sécurisée", "منطقة آمنة"], ["7.3 rooms, 7.6 working rules", "7.3 salles, 7.6 règles de travail", "7.3 القاعات، 7.6 قواعد الخدمة"]], [["Building", "Bâtiment", "البناية"], ["7.2 entry, 7.4 monitoring", "7.2 accès, 7.4 surveillance", "7.2 الدخول، 7.4 المراقبة"]], [["Site", "Site", "الموقع"], ["7.1 perimeter, 7.5 fire, flood", "7.1 périmètre, 7.5 incendie, inondation", "7.1 المحيط، 7.5 حريق وفيضان"]]], ["Defence in depth: each ring gives time to detect and react.", "Défense en profondeur : chaque anneau donne du temps pour détecter et réagir.", "دفاع بالطبقات: كل دايرة تعطيك وقت تكتشف وتتصرّف."]),
    CTL([
      [["<b>7.1</b> Perimeters", "<b>7.1</b> Périmètres", "<b>7.1</b> المحيط"], ["Defined and used around sensitive areas", "Définis et utilisés autour des zones sensibles", "محدّد حول المناطق الحساسة"], ["Walls, fence, zone plan", "Murs, clôture, plan des zones", "حيوط وسياج ومخطط"]],
      [["<b>7.2</b> Physical entry", "<b>7.2</b> Accès physiques", "<b>7.2</b> الدخول"], ["Entry controls and access points", "Contrôles d'entrée et points d'accès", "تحكّم في نقاط الدخول"], ["Badge, visitor escorted, register", "Badge, visiteur accompagné, registre", "بطاقة وزائر معاه مرافق"]],
      [["<b>7.3</b> Offices, rooms", "<b>7.3</b> Bureaux, salles", "<b>7.3</b> المكاتب والقاعات"], ["Physical security designed and applied", "Sécurité physique conçue et appliquée", "حماية مدروسة ومطبّقة"], ["No sign \"server room\" on the street side", "Pas de panneau « salle serveurs » côté rue", "ما تكتبش قاعة الخوادم على الشارع"]],
      [["<b>7.4</b> Monitoring (new)", "<b>7.4</b> Surveillance (nouvelle)", "<b>7.4</b> المراقبة (جديد)"], ["Continuous monitoring for unauthorised access", "Surveillance continue contre l'accès non autorisé", "مراقبة متواصلة للدخول الممنوع"], ["Cameras, intrusion alarm, guards", "Caméras, alarme, gardiens", "كاميرات وإنذار وحرّاس"]],
      [["<b>7.5</b> Physical and environmental threats", "<b>7.5</b> Menaces physiques et environnementales", "<b>7.5</b> التهديدات البيئية"], ["Natural disasters, deliberate or accidental threats", "Catastrophes, menaces volontaires ou non", "كوارث وتهديدات مقصودة ولا لا"], ["Smoke detection, room above flood level", "Détection de fumée, salle hors zone inondable", "كشف الدخان وقاعة عالية"]],
      [["<b>7.6</b> Secure areas", "<b>7.6</b> Zones sécurisées", "<b>7.6</b> الخدمة في المناطق الآمنة"], ["Rules for those who work inside", "Règles pour ceux qui y travaillent", "قواعد للي يخدمو لداخل"], ["No phone, no photo, never alone", "Pas de téléphone ni photo, jamais seul", "لا تليفون لا تصاور لا وحدك"]],
      [["<b>7.7</b> Clear desk, clear screen", "<b>7.7</b> Bureau propre, écran vide", "<b>7.7</b> مكتب نظيف وشاشة مقفولة"], ["Papers, media and screens are not left exposed", "Papiers, supports et écrans non exposés", "أوراق وشاشات موش محلولة"], ["Lock after 5 minutes, drawers, printer release code", "Verrouillage à 5 minutes, tiroirs, code d'impression", "قفل بعد 5 دقايق وأدراج"]]
    ]),
    S(92, "7.4 is detective: it does not close the door, it says that someone is inside.", "7.4 est détective : elle ne ferme pas la porte, elle dit que quelqu'un est entré.", "7.4 كاشف: ما يسكّرش الباب، يقولك فمّا واحد لداخل."),
    S(95, "7.7: only confidentiality is protected by this control on the slide.", "7.7 : la diapositive ne lui attribue que la confidentialité.", "7.7: الصفحة تعطيه كان السرّية."),
    C("exam", ["Cameras and privacy", "Caméras et vie privée", "الكاميرات والخصوصية"], ["Video surveillance is a control <b>and</b> a processing of personal data: inform people, limit retention, respect the law (5.34). A complete answer says both.", "La vidéosurveillance est une mesure <b>et</b> un traitement de données personnelles : informer, limiter la conservation, respecter la loi (5.34). Une réponse complète dit les deux.", "الكاميرا إجراء أمن <b>و</b>معالجة معطيات شخصية: تعلم العباد، تحدّد المدة، وتحترم القانون (5.34). الجواب الكامل يقول الزوز."]),
    CK([
      M(["A visitor walks alone in the server corridor. Which control failed first?", "Un visiteur marche seul dans le couloir des serveurs. Quelle mesure a échoué d'abord ?"], 0, [["7.2", "7.2", "Entry and escort of visitors.", "Accès et accompagnement des visiteurs."], ["7.7", "7.7", "Desks and screens.", "Bureaux et écrans."], ["7.12", "7.12", "Cabling.", "Câblage."]], ["ISO 27002 · Slide 90.", "ISO 27002 · Slide 90."]),
      M(["Which physical control is new in 2022?", "Quelle mesure physique est nouvelle en 2022 ?"], 3, [["7.1", "7.1", "Old.", "Ancienne."], ["7.5", "7.5", "Old.", "Ancienne."], ["7.14", "7.14", "Old.", "Ancienne."], ["7.4", "7.4", "Physical security monitoring.", "Surveillance de la sécurité physique."]], ["ISO 27002 · Slide 19.", "ISO 27002 · Slide 19."])
    ])
  ]);
  pg("p04", ["Equipment from installation to disposal: 7.8 to 7.14", "Le matériel, de l'installation au rebut : 7.8 à 7.14", "الجهاز من التركيب للإتلاف: 7.8 لـ7.14"], [
    P("A student buys a second-hand hard disk at the market. He runs a free recovery tool and finds the pay slips of an entire company. The files had been \"deleted\" and the disk \"formatted\". Deleting removes the entry in the table of contents, not the pages of the book.",
      "Un étudiant achète un disque d'occasion au marché. Il lance un outil gratuit de récupération et trouve les fiches de paie d'une entreprise entière. Les fichiers avaient été « supprimés » et le disque « formaté ». Supprimer enlève l'entrée du sommaire, pas les pages du livre.",
      "طالب شرى قرص مستعمل من السوق. خدّم برنامج استرجاع ولقى شهريات شركة كاملة. الملفات كانت محذوفة والقرص مفورمط. الحذف ينحّي السطر من الفهرس موش الصفحات من الكتاب."),
    GRID([[["Install", "Installer", "التركيب"], ["7.8 siting, 7.11 power, 7.12 cables", "7.8 emplacement, 7.11 énergie, 7.12 câbles", "7.8 البلاصة، 7.11 الضو، 7.12 الكوابل"]], [["Use", "Utiliser", "الاستعمال"], ["7.9 off-site, 7.10 media", "7.9 hors site, 7.10 supports", "7.9 برّا، 7.10 الحوامل"]], [["Maintain", "Entretenir", "الصيانة"], ["7.13", "7.13", "7.13"]], [["Dispose", "Mettre au rebut", "الإتلاف"], ["7.14 erase, then prove", "7.14 effacer, puis prouver", "7.14 تمسح وتثبّت"]]], 4, true, ["Seven controls along the life of a machine.", "Sept mesures le long de la vie d'une machine.", "سبعة إجراءات على حياة الجهاز."]),
    CTL([
      [["<b>7.8</b> Siting and protection", "<b>7.8</b> Emplacement et protection", "<b>7.8</b> البلاصة والحماية"], ["Place equipment safely", "Placer le matériel en sécurité", "حطّ الجهاز في بلاصة آمنة"], ["Screens away from windows, locked racks", "Écrans loin des fenêtres, baies fermées", "شاشات بعيدة على الشبّاك"]],
      [["<b>7.9</b> Assets off-premises", "<b>7.9</b> Actifs hors locaux", "<b>7.9</b> الأصول برّا"], ["Protect them according to the different risks", "Les protéger selon les différents risques", "تحميها حسب المخاطر"], ["Encrypted laptop, never left in a car", "Portable chiffré, jamais laissé en voiture", "حاسوب مشفّر"]],
      [["<b>7.10</b> Storage media", "<b>7.10</b> Supports de stockage", "<b>7.10</b> حوامل التخزين"], ["Purchase, use, transport, disposal follow the classification", "Achat, usage, transport, élimination selon la classification", "شراء واستعمال ونقل وإتلاف حسب التصنيف"], ["Register of USB keys, encryption", "Registre des clés USB, chiffrement", "سجل المفاتيح"]],
      [["<b>7.11</b> Supporting utilities", "<b>7.11</b> Services généraux", "<b>7.11</b> المرافق"], ["Protect from power cuts and failures of utilities", "Protéger des coupures et pannes de services", "حماية من قصّان الضو والأعطال"], ["UPS, generator, cooling, monthly test", "Onduleur, groupe, climatisation, essai mensuel", "بطارية ومولّد وتبريد"]],
      [["<b>7.12</b> Cabling", "<b>7.12</b> Câblage", "<b>7.12</b> الكوابل"], ["No interception, interference or damage", "Ni interception, ni interférence, ni dommage", "لا تصنّت لا تشويش لا ضرر"], ["Data apart from power, locked cabinets", "Données séparées de l'énergie, armoires fermées", "فصل كوابل المعطيات على الضو"]],
      [["<b>7.13</b> Maintenance", "<b>7.13</b> Maintenance", "<b>7.13</b> الصيانة"], ["Correct maintenance of equipment", "Entretien correct du matériel", "صيانة مريقلة"], ["Maintenance log, supervised technician", "Carnet d'entretien, technicien surveillé", "دفتر صيانة"]],
      [["<b>7.14</b> Secure disposal or reuse", "<b>7.14</b> Mise au rebut ou recyclage", "<b>7.14</b> الإتلاف ولا إعادة الاستعمال"], ["Verify that sensitive data and licensed software are removed", "Vérifier que données sensibles et logiciels sous licence sont effacés", "تثبّت اللي المعطيات والرخص تمسحت"], ["Certificate of destruction with serial number", "Certificat de destruction avec numéro de série", "شهادة إتلاف بالرقم"]]
    ]),
    S(99, "7.11: preventive and detective, for availability only.", "7.11 : préventive et détective, pour la seule disponibilité.", "7.11: وقائي وكاشف وللتوفّر برك."),
    S(98, "7.10: a medium is followed during its whole life, in line with the classification.", "7.10 : un support est suivi toute sa vie, en accord avec la classification.", "7.10: الحامل يتتبّع حياتو الكل حسب التصنيف."),
    S(102, "7.14: check <b>before</b> disposal or reuse. The property at stake is confidentiality.", "7.14 : vérifier <b>avant</b> mise au rebut ou réutilisation. La propriété en jeu est la confidentialité.", "7.14: ثبّت <b>قبل</b> الإتلاف. والخاصية هي السرّية."),
    TB([["Method", "Méthode", "الطريقة"], ["Enough for confidential data?", "Suffisant pour du confidentiel ?", "تكفي للسرّي؟"]], [
      [["Move to the bin, quick format", "Corbeille, formatage rapide", "سلة المهملات ولا فورمات سريع"], ["No, data can be recovered", "Non, données récupérables", "لا، ترجع"]],
      [["Overwriting (magnetic disk)", "Réécriture (disque magnétique)", "الكتابة فوقها (قرص مغناطيسي)"], ["Yes, if verified", "Oui, si vérifiée", "إيه كي تثبّت"]],
      [["Destroying the encryption key", "Détruire la clé de chiffrement", "إتلاف مفتاح التشفير"], ["Yes, if the disk was always encrypted", "Oui, si le disque a toujours été chiffré", "إيه كي القرص مشفّر من الأول"]],
      [["Physical destruction", "Destruction physique", "التكسير"], ["Yes, with a certificate", "Oui, avec certificat", "إيه، بشهادة"]]
    ], ["General practice; the slides ask for the result, not for a method.", "Pratique générale ; les diapositives exigent le résultat, pas une méthode.", "ممارسة عامة؛ الدرس يطلب النتيجة موش الطريقة."]),
    C("exam", ["8.10 or 7.14?", "8.10 ou 7.14 ?", "8.10 ولا 7.14؟"], ["7.14 concerns the <b>equipment</b> that leaves or changes hands. 8.10 concerns the <b>information</b> that is no longer needed, wherever it is, even on a server that stays.", "7.14 concerne l'<b>équipement</b> qui part ou change de mains. 8.10 concerne l'<b>information</b> devenue inutile, où qu'elle soit, même sur un serveur qui reste.", "7.14 على <b>الجهاز</b> اللي يخرج. 8.10 على <b>المعلومة</b> اللي ما عادش حاجة بيها، حتى على خادم قاعد."]),
    CK([
      M(["Data and power cables are installed in separate ducts. Control:", "Câbles de données et d'énergie dans des conduits séparés. Mesure :"], 1, [["7.8", "7.8", "Siting of equipment.", "Emplacement."], ["7.12", "7.12", "Cabling security.", "Sécurité du câblage."], ["7.11", "7.11", "Utilities.", "Services généraux."]], ["ISO 27002 · Slide 100.", "ISO 27002 · Slide 100."]),
      TF(false, ["A quick format is enough before selling a computer.", "Un formatage rapide suffit avant de vendre un ordinateur."], ["Data remain readable with recovery tools.", "Les données restent récupérables."])
    ])
  ]);
  pg("p05", ["Test on themes 6 and 7", "Test sur les thèmes 6 et 7", "اختبار على المحاور 6 و7"], [
    Q(["Module 4 quiz", "Quiz du module 4"], [
      M(["How many people and physical controls?", "Combien de mesures Personnes et Physiques ?"], 2, [["14 and 8", "14 et 8", "Reversed.", "Inversé."], ["11 and 14", "11 et 14", "11 is the number of new controls.", "11 est le nombre de nouvelles mesures."], ["8 and 14", "8 et 14", "6.1 to 6.8 and 7.1 to 7.14.", "6.1 à 6.8 et 7.1 à 7.14."]], ["ISO 27002 · Slides 77 and 88.", "ISO 27002 · Slides 77 et 88."]),
      M(["The employment contract mentions security responsibilities:", "Le contrat de travail mentionne les responsabilités de sécurité :"], 0, [["6.2", "6.2", "Terms and conditions.", "Termes et conditions."], ["6.4", "6.4", "Discipline.", "Discipline."], ["5.20", "5.20", "Supplier agreements.", "Accords fournisseurs."], ["6.7", "6.7", "Remote work.", "Travail à distance."]], ["ISO 27002 · Slide 79.", "ISO 27002 · Slide 79."]),
      M(["6.6 protects mainly", "6.6 protège surtout"], 1, [["availability", "la disponibilité", "No.", "Faux."], ["confidentiality", "la confidentialité", "It is its only property on the slide.", "Sa seule propriété sur la diapositive."], ["integrity", "l'intégrité", "No.", "Faux."]], ["ISO 27002 · Slide 84.", "ISO 27002 · Slide 84."]),
      M(["The generator is tested every month. Control:", "Le groupe électrogène est essayé chaque mois. Mesure :"], 3, [["7.5", "7.5", "Environmental threats.", "Menaces environnementales."], ["7.13", "7.13", "Close, but the slide on utilities names power.", "Proche, mais la mesure sur l'énergie est une autre."], ["8.14", "8.14", "Redundancy of processing.", "Redondance des traitements."], ["7.11", "7.11", "Supporting utilities.", "Services généraux."]], ["ISO 27002 · Slide 99.", "ISO 27002 · Slide 99."]),
      M(["Session locks after five minutes of absence:", "La session se verrouille après cinq minutes d'absence :"], 1, [["7.6", "7.6", "Secure areas.", "Zones sécurisées."], ["7.7", "7.7", "Clear desk and clear screen.", "Bureau propre et écran vide."], ["7.9", "7.9", "Off-site assets.", "Actifs hors site."]], ["ISO 27002 · Slide 95.", "ISO 27002 · Slide 95."]),
      M(["The three questions of an awareness programme on slide 81", "Les trois questions d'un programme, diapositive 81"], 0, [["Who, what, how", "Qui, quoi, comment", "Exactly.", "Exactement."], ["Where, when, price", "Où, quand, prix", "No.", "Faux."], ["C, I, A", "C, I, D", "These are properties.", "Ce sont des propriétés."]], ["ISO 27002 · Slide 81.", "ISO 27002 · Slide 81."]),
      M(["A telecom cabinet in the street is open. Main risk?", "Une armoire télécom de rue est ouverte. Risque principal ?"], 2, [["Slow Wi-Fi", "Wi-Fi lent", "Not the point.", "Hors sujet."], ["Licence violation", "Violation de licence", "No.", "Faux."], ["Interception or damage of the link", "Interception ou dommage de la liaison", "Subject of 7.12.", "Objet de 7.12."]], ["ISO 27002 · Slide 100.", "ISO 27002 · Slide 100."]),
      TF(true, ["Background checks must respect law and ethics.", "Les vérifications d'antécédents doivent respecter la loi et l'éthique."], ["Slide 78.", "Diapositive 78."]),
      TF(false, ["7.4 is a preventive control on the slide.", "7.4 est une mesure préventive sur la diapositive."], ["Detective: slide 92.", "Détective : diapositive 92."]),
      M(["An employee moves from sales to accounting. What applies?", "Un employé passe du commercial à la comptabilité. Que faut-il appliquer ?"], 3, [["Nothing, he stays in the company", "Rien, il reste dans l'entreprise", "He would accumulate rights.", "Il accumulerait des droits."], ["6.1 only", "6.1 seulement", "A new check may be useful but is not enough.", "Une vérification peut servir mais ne suffit pas."], ["7.14", "7.14", "Disposal of equipment.", "Mise au rebut."], ["6.5 with 5.18", "6.5 avec 5.18", "Change of employment and review of rights.", "Changement d'emploi et revue des droits."]], ["ISO 27002 · Slides 83 and 49.", "ISO 27002 · Slides 83 et 49."]),
      M(["In a secure area, forbidding photographs is", "Interdire les photos dans une zone sécurisée relève de"], 1, [["7.1", "7.1", "Perimeter.", "Périmètre."], ["7.6", "7.6", "Working in secure areas.", "Travail en zone sécurisée."], ["7.10", "7.10", "Storage media.", "Supports."]], ["ISO 27002 · Slide 94.", "ISO 27002 · Slide 94."]),
      M(["The remote worker uses the family computer, shared and unpatched. Best answer?", "Le télétravailleur utilise l'ordinateur familial, partagé et non mis à jour. Meilleure réponse ?"], 0, [["Provide a managed, encrypted device or a controlled virtual desktop", "Fournir un appareil géré et chiffré ou un bureau virtuel contrôlé", "6.7 with 8.1.", "6.7 avec 8.1."], ["Ask him to be careful", "Lui demander de faire attention", "Not a control one can verify.", "Ce n'est pas vérifiable."], ["Forbid all remote work forever", "Interdire tout télétravail", "Removes the risk but also the need of the business.", "Supprime le risque mais aussi le besoin métier."]], ["ISO 27002 · Slides 85 and 105.", "ISO 27002 · Slides 85 et 105."])
    ], true)
  ].concat(FL([
    ["m4f1", ["6.1 to 6.8", "6.1 à 6.8"], ["Screening, terms, awareness, discipline, after employment, confidentiality, remote work, reporting.", "Présélection, conditions, sensibilisation, discipline, après l'emploi, confidentialité, travail à distance, signalement."]],
    ["m4f2", ["Is there a new people control in 2022?", "Une nouvelle mesure Personnes en 2022 ?"], ["None.", "Aucune."]],
    ["m4f3", ["New physical control", "Nouvelle mesure physique"], ["7.4 Physical security monitoring, detective.", "7.4 Surveillance de la sécurité physique, détective."]],
    ["m4f4", ["7.8 to 7.14", "7.8 à 7.14"], ["Siting, off-site assets, storage media, utilities, cabling, maintenance, disposal.", "Emplacement, actifs hors site, supports, services généraux, câblage, maintenance, mise au rebut."]],
    ["m4f5", ["7.14 against 8.10", "7.14 face à 8.10"], ["Equipment that leaves; information no longer needed.", "Équipement qui part ; information devenue inutile."]],
    ["m4f6", ["Awareness against training", "Sensibilisation face à formation"], ["Reflexes for all; skills for a role.", "Réflexes pour tous ; compétences pour un rôle."]],
    ["m4f7", ["Why is reporting detective?", "Pourquoi le signalement est-il détectif ?"], ["People see events that tools miss; they reveal, they do not block.", "Les personnes voient ce que les outils ratent ; elles révèlent, elles ne bloquent pas."]],
    ["m4f8", ["Screening must be", "La présélection doit être"], ["Legal, ethical, proportionate, and continued during employment.", "Légale, éthique, proportionnée, et poursuivie pendant l'emploi."]]
  ])));

})();
