/* normes cheat sheet */
(function () {
  var MOD = "cheat";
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

  window.SHCheat = window.SHCheat || {};
  SHCheat.normes = [
    H("The family in one line each", "La famille en une ligne", "العائلة في سطر"),
    TB([["Text", "Texte", "النص"], ["Role", "Rôle", "الدور"], ["Certificate for an organisation", "Certificat pour une organisation", "شهادة للمؤسسة"]], [
      ["ISO/IEC 27001", ["Requirements of the ISMS", "Exigences du SMSI", "متطلبات <bdi dir=\"ltr\">(Exigences)</bdi> النظام <bdi dir=\"ltr\">(SMSI)</bdi>"], ["<b>Yes</b>", "<b>Oui</b>", "<b>إيه</b>"]],
      ["ISO/IEC 27002", ["93 controls explained", "93 mesures expliquées", "93 إجراء <bdi dir=\"ltr\">(mesures)</bdi> مشروحين"], ["No", "Non", "لا"]],
      ["ISO/IEC 27005", ["Information security risk", "Risque de sécurité de l'information", "خطر أمن المعلومات <bdi dir=\"ltr\">(Risque de sécurité de l'information)</bdi>"], ["No", "Non", "لا"]],
      ["ISO 31000", ["All risks", "Tous les risques", "كل المخاطر <bdi dir=\"ltr\">(risques)</bdi>"], ["No", "Non", "لا"]],
      ["ISO 22301", ["Business continuity", "Continuité d'activité", "الاستمرارية <bdi dir=\"ltr\">(Continuité d'activité)</bdi>"], ["Yes", "Oui", "إيه"]],
      ["NIST CSF 2.0", ["Voluntary framework, 6 functions", "Cadre volontaire, 6 fonctions", "إطار اختياري <bdi dir=\"ltr\">(Cadre volontaire)</bdi>"], ["No", "Non", "لا"]]
    ]),
    H("ISO 27001: clauses 4 to 10", "ISO 27001 : articles 4 à 10", "البنود 4 لـ10"),
    LI([["<b>4</b> context, <b>5</b> leadership, <b>6</b> planning: PLAN", "<b>4</b> contexte, <b>5</b> leadership, <b>6</b> planification : PLAN", "<b>4</b> السياق <bdi dir=\"ltr\">(contexte)</bdi>، <b>5</b> القيادة <bdi dir=\"ltr\">(leadership)</bdi>، <b>6</b> التخطيط <bdi dir=\"ltr\">(planification)</bdi>"], ["<b>7</b> support, <b>8</b> operation: DO", "<b>7</b> support, <b>8</b> fonctionnement : DO", "<b>7</b> الدعم <bdi dir=\"ltr\">(support)</bdi>، <b>8</b> التشغيل <bdi dir=\"ltr\">(fonctionnement)</bdi>"], ["<b>9</b> evaluation: CHECK; <b>10</b> improvement: ACT", "<b>9</b> évaluation : CHECK ; <b>10</b> amélioration : ACT", "<b>9</b> التقييم <bdi dir=\"ltr\">(évaluation)</bdi>، <b>10</b> التحسين <bdi dir=\"ltr\">(amélioration)</bdi>"]]),
    H("The 93 controls", "Les 93 mesures", "الـ93 إجراء"),
    TB([["Theme", "Thème", "الموضوع"], ["Number", "Nombre", "العدد"], ["Remember", "À retenir", "احفظ"]], [
      [["5 Organisational", "5 Organisationnelles", "5 تنظيمية <bdi dir=\"ltr\">(Organisationnelles)</bdi>"], "37", ["5.1 policy, 5.3 duties, 5.7 intelligence, 5.12 classification, 5.15-5.18 access, 5.19-5.23 suppliers and cloud, 5.24-5.28 incidents, 5.29-5.30 continuity, 5.31-5.36 compliance", "5.1 politique, 5.3 tâches, 5.7 menaces, 5.12 classification, 5.15-5.18 accès, 5.19-5.23 fournisseurs et cloud, 5.24-5.28 incidents, 5.29-5.30 continuité, 5.31-5.36 conformité", "السياسة <bdi dir=\"ltr\">(politique)</bdi> والمهام <bdi dir=\"ltr\">(tâches)</bdi> والتصنيف <bdi dir=\"ltr\">(classification)</bdi> والدخول <bdi dir=\"ltr\">(accès)</bdi> والمزوّدين <bdi dir=\"ltr\">(fournisseurs)</bdi> والحوادث <bdi dir=\"ltr\">(incidents)</bdi> والاستمرارية <bdi dir=\"ltr\">(continuité)</bdi> والمطابقة <bdi dir=\"ltr\">(conformité)</bdi>"]],
      [["6 People", "6 Personnes", "6 العباد <bdi dir=\"ltr\">(Personnes)</bdi>"], "8", ["6.1 screening, 6.3 awareness, 6.5 leaving, 6.7 remote work, 6.8 reporting", "6.1 sélection, 6.3 sensibilisation, 6.5 départ, 6.7 télétravail, 6.8 signalement", "التثبّت <bdi dir=\"ltr\">(sélection)</bdi> والتوعية <bdi dir=\"ltr\">(sensibilisation)</bdi> والمغادرة <bdi dir=\"ltr\">(départ)</bdi> والخدمة عن بعد <bdi dir=\"ltr\">(télétravail)</bdi> والتبليغ <bdi dir=\"ltr\">(signalement)</bdi>"]],
      [["7 Physical", "7 Physiques", "7 مادية <bdi dir=\"ltr\">(Physiques)</bdi>"], "14", ["7.1 perimeter, 7.2 entry, 7.4 monitoring, 7.7 clear desk, 7.14 disposal", "7.1 périmètre, 7.2 accès, 7.4 surveillance, 7.7 bureau propre, 7.14 rebut", "المحيط <bdi dir=\"ltr\">(périmètre)</bdi> والدخول <bdi dir=\"ltr\">(accès)</bdi> والمراقبة <bdi dir=\"ltr\">(surveillance)</bdi> والمكتب <bdi dir=\"ltr\">(bureau propre)</bdi> والإتلاف <bdi dir=\"ltr\">(rebut)</bdi>"]],
      [["8 Technological", "8 Technologiques", "8 تكنولوجية <bdi dir=\"ltr\">(Technologiques)</bdi>"], "34", ["8.2 privileges, 8.5 authentication, 8.7 malware, 8.8 vulnerabilities, 8.13 backup, 8.15-8.17 logs, 8.22 segregation, 8.24 crypto, 8.25-8.34 development", "8.2 privilèges, 8.5 authentification, 8.7 malveillants, 8.8 vulnérabilités, 8.13 sauvegarde, 8.15-8.17 journaux, 8.22 cloisonnement, 8.24 crypto, 8.25-8.34 développement", "الصلاحيات <bdi dir=\"ltr\">(privilèges)</bdi> والتحقّق <bdi dir=\"ltr\">(authentification)</bdi> والثغرات <bdi dir=\"ltr\">(vulnérabilités)</bdi> والنسخ <bdi dir=\"ltr\">(sauvegarde)</bdi> والسجلات <bdi dir=\"ltr\">(journaux)</bdi> والتشفير <bdi dir=\"ltr\">(crypto)</bdi> والتطوير <bdi dir=\"ltr\">(développement)</bdi>"]]
    ]),
    P("<b>11 new in 2022</b>: 5.7, 5.23, 5.30, 7.4, 8.9, 8.10, 8.11, 8.12, 8.16, 8.23, 8.28. Slides 19 and 104 swap 8.22 and 8.23.", "<b>11 nouvelles en 2022</b> : 5.7, 5.23, 5.30, 7.4, 8.9, 8.10, 8.11, 8.12, 8.16, 8.23, 8.28. Les slides 19 et 104 inversent 8.22 et 8.23.", "<b>11 جديدة في 2022</b>: 5.7 و5.23 و5.30 و7.4 و8.9 و8.10 و8.11 و8.12 و8.16 و8.23 و8.28."),
    H("Who does what in detection", "Qui fait quoi en détection", "الكشف: شكون يعمل شنوة"),
    LI([["<b>Antivirus</b>: known files, one machine. <b>EDR</b>: behaviour of endpoints. <b>XDR</b>: endpoints + network + mail + identity + cloud.", "<b>Antivirus</b> : fichiers connus, un poste. <b>EDR</b> : comportement des terminaux. <b>XDR</b> : terminaux + réseau + mail + identité + cloud.", "مضاد الفيروسات للملفات المعروفة، EDR للسلوك، XDR لكل الطبقات."], ["<b>SIEM</b>: tool that correlates. <b>SOC</b>: team + processes + tools.", "<b>SIEM</b> : outil qui corrèle. <b>SOC</b> : équipe + processus + outils.", "نظام SIEM أداة، والـ SOC فريق وإجراءات وأدوات."], ["8.15 records, 8.16 watches, 8.17 same time.", "8.15 enregistre, 8.16 surveille, 8.17 même heure.", "8.15 يسجّل، 8.16 يراقب، 8.17 نفس الوقت."]]),
    H("NIST CSF 2.0", "NIST CSF 2.0", "إطار NIST"),
    P("<b>GV</b> Govern, <b>ID</b> Identify, <b>PR</b> Protect, <b>DE</b> Detect, <b>RS</b> Respond, <b>RC</b> Recover. 22 categories. Profiles: current, target. Tiers: Partial, Risk Informed, Repeatable, Adaptive.", "<b>GV</b> Gouverner, <b>ID</b> Identifier, <b>PR</b> Protéger, <b>DE</b> Détecter, <b>RS</b> Répondre, <b>RC</b> Récupérer. 22 catégories. Profils : actuel, cible. Niveaux : Partiel, Informé, Répétable, Adaptatif.", "ستة وظائف: الحوكمة <bdi dir=\"ltr\">(Gouverner)</bdi> والتعرّف <bdi dir=\"ltr\">(Identifier)</bdi> والحماية <bdi dir=\"ltr\">(Protéger)</bdi> والكشف <bdi dir=\"ltr\">(Détecter)</bdi> والرد <bdi dir=\"ltr\">(Répondre)</bdi> والرجوع <bdi dir=\"ltr\">(Récupérer)</bdi>. 22 فئة. ملف حالي <bdi dir=\"ltr\">(Profil actuel)</bdi> وملف هدف <bdi dir=\"ltr\">(Profil cible)</bdi>. أربعة مستويات."),
    H("Numbers and formulas", "Nombres et formules", "أرقام"),
    LI([["Backup <b>3-2-1-1-0</b>: 3 copies, 2 media, 1 outside, 1 offline or immutable, 0 error.", "Sauvegarde <b>3-2-1-1-0</b> : 3 copies, 2 supports, 1 hors site, 1 hors ligne ou immuable, 0 erreur.", "النسخ <bdi dir=\"ltr\">(Sauvegarde)</bdi> 3-2-1-1-0: ثلاثة نسخ، زوز وسائط <bdi dir=\"ltr\">(supports)</bdi>، وحدة برّا <bdi dir=\"ltr\">(hors site)</bdi>، وحدة مفصولة <bdi dir=\"ltr\">(hors ligne)</bdi>، صفر أغلاط."], ["<b>RPO</b> looks back (data lost), <b>RTO</b> looks forward (time stopped).", "<b>RPO</b> regarde en arrière (données perdues), <b>RTO</b> en avant (durée d'arrêt).", "الـ RPO على المعطيات الضايعة والـ RTO على مدة الوقوف."], ["Risk level = likelihood x severity. Treat: reduce, avoid, share, retain.", "Niveau de risque = vraisemblance x gravité. Traiter : réduire, éviter, partager, conserver.", "المستوى <bdi dir=\"ltr\">(Niveau de risque)</bdi> = الاحتمال <bdi dir=\"ltr\">(vraisemblance)</bdi> في النتيجة <bdi dir=\"ltr\">(gravité)</bdi>. المعالجة <bdi dir=\"ltr\">(Traiter)</bdi>: نقّص <bdi dir=\"ltr\">(réduire)</bdi>، تجنّب <bdi dir=\"ltr\">(éviter)</bdi>، شارك <bdi dir=\"ltr\">(partager)</bdi>، اقبل <bdi dir=\"ltr\">(conserver)</bdi>."], ["<b>4P</b>: People, Process, Product, Provider.", "<b>4P</b> : People, Process, Product, Provider.", "الأربعة: العباد <bdi dir=\"ltr\">(People)</bdi> والإجراءات <bdi dir=\"ltr\">(Process)</bdi> والمنتوج <bdi dir=\"ltr\">(Product)</bdi> والمزوّد <bdi dir=\"ltr\">(Provider)</bdi>."]]),
    H("OWASP Top 10, 2021", "OWASP Top 10, 2021", "قائمة OWASP 2021"),
    P("1 Broken Access Control, 2 Cryptographic Failures, 3 Injection, 4 Insecure Design, 5 Security Misconfiguration, 6 Vulnerable and Outdated Components, 7 Identification and Authentication Failures, 8 Software and Data Integrity Failures, 9 Security Logging and Monitoring Failures, 10 SSRF.", "1 Broken Access Control, 2 Cryptographic Failures, 3 Injection, 4 Insecure Design, 5 Security Misconfiguration, 6 Vulnerable and Outdated Components, 7 Identification and Authentication Failures, 8 Software and Data Integrity Failures, 9 Security Logging and Monitoring Failures, 10 SSRF.", "الأولى Broken Access Control، ومبعد Cryptographic Failures، و Injection، و Insecure Design، و Security Misconfiguration، و Vulnerable and Outdated Components، و Identification and Authentication Failures، و Software and Data Integrity Failures، و Security Logging and Monitoring Failures، والعاشرة SSRF."),
    C("exam", ["Plan of a case answer", "Plan d'une réponse de cas", "خطة جواب"], ["Fact, risk (threat + weakness + consequence), controls with numbers, priority, proof. Then one sentence on people, process, product and provider.", "Constat, risque (menace + faiblesse + conséquence), mesures numérotées, priorité, preuve. Puis une phrase sur personnes, processus, produits et prestataires.", "الواقع <bdi dir=\"ltr\">(Constat)</bdi>، الخطر <bdi dir=\"ltr\">(risque)</bdi>، الإجراءات <bdi dir=\"ltr\">(mesures)</bdi> بالأرقام، الأولوية <bdi dir=\"ltr\">(priorité)</bdi>، والإثبات <bdi dir=\"ltr\">(preuve)</bdi>. ومبعد جملة على الأربعة زوايا."])
  ];
})();
