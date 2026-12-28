/* cyberops cheat sheet */
(function () {
  /* helpers: X builds {en, fr, aeb}; Latin runs in Darija are wrapped for right-to-left display */
  var FA = function (s, noPre) {
    if (typeof s !== "string") return s;
    s = s.replace(/`([^`]+)`/g, '<bdi dir="ltr"><code>$1</code></bdi>');
    var parts = s.split(/(<bdi[^>]*>[\s\S]*?<\/bdi>|<[^>]+>)/);
    for (var i = 0; i < parts.length; i += 2) {
      parts[i] = parts[i].replace(/[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-z0-9À-ÖØ-öø-ÿ'’.\/=+·&:\-_]*(?:[ ]+[A-Za-z0-9À-ÖØ-öø-ÿ'’.\/=+·&:\-_]+)*/g, function (m) {
        var tail = (m.match(/[ '’.:\-]+$/) || [""])[0]; m = m.slice(0, m.length - tail.length);
        return '<bdi dir="ltr">(' + m + ')</bdi>' + tail;
      });
    }
    s = parts.join("");
    if (!noPre && !/^(<[^>]+>|\*\*|[\d.\s])*[\u0600-\u06FF]/.test(s)) s = "يعني " + s;
    return s;
  };
  var X = function (a, noPre) {
    if (!Array.isArray(a)) return a;
    var o = { en: a[0], fr: a[1] == null ? a[0] : a[1] };
    if (a[2]) o.aeb = FA(a[2], noPre === true);
    return o;
  };
  /* table cells may be one string (same in every language) */
  var CELL = function (a) { return Array.isArray(a) ? X(a, true) : { en: a, fr: a, aeb: '<bdi dir="ltr">' + a + '</bdi>' }; };
  var P = function (en, fr, ar) { return { t: "p", text: X([en, fr, ar]) }; };
  var H = function (en, fr, ar) { return { t: "h2", text: X([en, fr, ar]) }; };
  var C = function (k, ti, tx) { return { t: "callout", kind: k, title: X(ti), text: X(tx) }; };
  var LI = function (items, o) { return { t: "list", ordered: !!o, items: items.map(function (i) { return X(i); }) }; };
  var TB = function (head, rows, cap) { return { t: "table", head: head.map(CELL), rows: rows.map(function (r) { return r.map(CELL); }), caption: cap ? X(cap) : undefined }; };
  var CODE = function (lang, code, cap) { return { t: "code", lang: lang, code: code, caption: cap ? X(cap) : undefined }; };
  var FIG = function (src, cap, credit) { return { t: "figure", src: "assets/img/exams/cyberops/" + src + ".webp", caption: X(cap), credit: credit }; };
  var HERO = function (m, ti, tx) { return { t: "hero", src: "assets/img/schem/cyberops/" + m + "_hero.svg", title: X(ti), text: X(tx) }; };
  /* inline schematics: labels are "en|fr" */
  var LG = 0, NID = 0;
  var K = { b: "#0072B2", g: "#009E73", o: "#E69F00", r: "#D55E00", p: "#CC79A7", n: "#7A8499" };
  var lab = function (s) { var p = String(s).split("|"); return p[LG] == null ? p[0] : p[LG]; };
  var esc = function (s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;"); };
  var tx = function (x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || "middle") + '" font-size="' + (o.s || 13) + '"' + (o.b ? ' font-weight="700"' : "") + (o.c ? ' fill="' + K[o.c] + '"' : "") + (o.m ? ' font-family="Consolas, monospace"' : "") + ">" + esc(lab(s)) + "</text>"; };
  var bx = function (x, y, w, h, s, c, o) {
    o = o || {}; var ls = lab(s).split(";"), fs = o.s || 13, lh = fs + 4, y0 = y + h / 2 - (ls.length - 1) * lh / 2 + fs * 0.35;
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7" fill="' + K[c] + '22" stroke="' + K[c] + '" stroke-width="1.6"/>' + ls.map(function (t, i) { return '<text x="' + (x + w / 2) + '" y="' + (y0 + i * lh).toFixed(1) + '" text-anchor="middle" font-size="' + fs + '"' + (i === 0 && ls.length > 1 ? ' font-weight="700"' : "") + ">" + esc(t) + "</text>"; }).join("");
  };
  var ar = function (x1, y1, x2, y2, c, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + K[c || "n"] + '" stroke-width="2"' + (d ? ' stroke-dasharray="5 4"' : "") + ' marker-end="url(#mk' + NID + ')"/>'; };
  var SV = function (w, h, fn, cap) {
    var o = {}; ["en", "fr", "aeb"].forEach(function (l, i) {
      LG = i ? 1 : 0; NID++;
      o[l] = '<svg viewBox="0 0 ' + w + " " + h + '" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif"><defs><marker id="mk' + NID + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#7A8499"/></marker></defs><g fill="currentColor">' + fn() + "</g></svg>";
    });
    return { t: "svg", svg: o, caption: X(cap) };
  };
  /* quiz item: Q1([q en, fr], [[option en, option fr, why en, why fr], ...], answer index, [explanation en, fr]) ; T1 = true/false */
  var Q1 = function (q, o, a, e) { return { q: X(q), options: o.map(function (v) { return X([v[0], v[1]]); }), answer: a, why: o.map(function (v, i) { return i === a ? { en: "Correct.", fr: "Correct." } : { en: v[2], fr: v[3] }; }), explain: X(e) }; };
  var T1 = function (q, v, e) { return { type: "tf", q: X(q), answer: v, explain: X(e) }; };
  var QC = function (items) { return { t: "quiz", title: { en: "Quick check", fr: "Vérification rapide", aeb: "تثبّت بسرعة" }, graded: false, items: items }; };
  var QG = function (items) { return { t: "quiz", title: { en: "Graded quiz", fr: "Quiz noté", aeb: "كويز بالنقاط" }, graded: true, items: items }; };
  var FL = function (pre, cards) { return [{ t: "h2", text: { en: "Flashcards", fr: "Cartes de révision", aeb: "بطاقات المراجعة" } }, { t: "flash", cards: cards.map(function (c, i) { return { id: pre + (i + 1), q: X(c[0]), a: X(c[1]) }; }) }]; };
  /* exam multiple-choice statement and solution. it = {n, q:[en,fr], o:[[en,fr]...], pre:[en,fr], r:"B", j:[en,fr]} ; org = 0 if the original is English, 1 if French */
  var LT = "ABCDEFGH";
  var EXQ = function (d) {
    var st = [0, 1].map(function (l) {
      var g = function (a) { return Array.isArray(a) ? (a[l] == null ? a[0] : a[l]) : a; };
      var pre = l === d.org ? "" : (l ? "<p><em>Traduction. Le texte original est en anglais.</em></p>" : "<p><em>Translation. The original text is in French.</em></p>");
      return pre + d.items.map(function (it) { return "<p><b>" + it.n + ". " + g(it.q) + "</b>" + (it.pre ? "<br>" + g(it.pre) : "") + it.o.map(function (o, i) { return "<br>" + LT[i] + ". " + g(o); }).join("") + "</p>"; }).join("");
    });
    return {
      t: "exercise", title: X(d.title), source: d.source, points: d.points, scan: d.scan ? "assets/img/exams/cyberops/" + d.scan + ".webp" : undefined, scanCaption: d.scan ? X(d.cap) : undefined,
      statement: { en: st[0], fr: st[1] }, blocks: d.blocks, official: false,
      solution: { blocks: [{ t: "table", head: [{ en: "Q", fr: "Q" }, { en: "Answer", fr: "Réponse" }, { en: "Justification", fr: "Justification" }], rows: d.items.map(function (it) { return [{ en: "" + it.n, fr: "" + it.n }, { en: "<b>" + it.r + "</b>", fr: "<b>" + it.r + "</b>" }, X(it.j)]; }) }].concat(d.after || []) }
    };
  };
  var EX = function (d) {
    return { t: "exercise", title: X(d.title), source: d.source, points: d.points, scan: d.scan ? "assets/img/exams/cyberops/" + d.scan + ".webp" : undefined, scanCaption: d.scan ? X(d.cap) : undefined, statement: X(d.st), blocks: d.blocks, hint: d.hint ? X(d.hint) : undefined, solution: { blocks: d.sol }, official: false };
  };
  var NOCORR = function (en, fr, ar) { return C("warning", ["Proposed answer, no official correction", "Réponse proposée, pas de correction officielle", "حلّ مقترح، ما فمّاش تصحيح رسمي"], ["No official correction of this exam exists in our files. The answers below are proposed and each one is justified. " + en, "Aucune correction officielle de cet examen n'existe dans nos fichiers. Les réponses ci-dessous sont proposées et chacune est justifiée. " + fr, "ما لقيناش تصحيح رسمي للامتحان هذا في الملفّات. الأجوبة اللي لوطة مقترحة وكل جواب معاه تبرير. " + ar]); };
  var SRC26 = "Examen CyberSecurity Operations · B. Ben Salah · INSAT RT5 · 12/01/2026", SRC22 = "Examen CyberSecurity Operations · B. M. Ben Salah · INSAT RT5 · 05/01/2022", SRC24 = "DS CyberSecurity Operations · B. Ben Salah · INSAT RT5 · 01/11/2024";
  /* teacher's slide: page n of the chapter file; pr = page number printed on the slide when it differs */
  var SL = function (ch, n, cap, pr) { var p = function (x) { return (x < 10 ? "00" : x < 100 ? "0" : "") + x; }; return { t: "slide", src: "assets/img/cours/cyberops/ch" + (ch < 10 ? "0" + ch : ch) + "/p" + p(n) + "_1.webp", ref: "CyberOps Chapter " + ch + " · Slide " + n + (pr ? " (printed " + pr + ")" : ""), caption: X(cap) }; };
  window.SHCheat = window.SHCheat || {};
  SHCheat.cyberops = [
    H("SOC and vocabulary", "SOC et vocabulaire", "مركز SOC والكلمات المهمّة"),
    LI([
      ["**SOC** = people, processes, technology. Tier 1 watches and triages, Tier 2 investigates, Tier 3 hunts.", "**SOC** = personnes, processus, technologie. Niveau 1 surveille et trie, niveau 2 enquête, niveau 3 chasse.", "المركز = عباد، طرق خدمة، تكنولوجيا. المستوى 1 يراقب، 2 يحقّق، 3 يفركس على التهديدات."],
      ["**Threat** can harm, **vulnerability** is the weakness, **exploit** uses it, **risk** = likelihood x impact.", "**Menace** peut nuire, **vulnérabilité** est la faiblesse, **exploit** l'utilise, **risque** = probabilité x impact.", "التهديد ينجّم يضرّ، الثغرة هي الضعف، exploit يستعملها، والخطر = الاحتمال في الضرر."],
      ["**Four answers to a risk**: avoid, reduce, share (transfer), accept (retain).", "**Quatre réponses au risque** : éviter, réduire, partager (transférer), accepter (conserver).", "أربعة أجوبة على الخطر: تتجنّبو، تنقّصو، تتشارك فيه، ولا تقبلو."],
      ["**Pyramid of Pain**, easy to hard: hash, IP, domain, network and host artefacts, tools, TTPs.", "**Pyramide de la douleur**, du facile au dur : hash, IP, domaine, artefacts réseau et hôte, outils, TTP.", "هرم الوجيعة من الساهل للصعيب: hash و IP و domaine و artefacts و outils و TTP."]
    ]),
    H("Ports to know", "Ports à connaître", "المنافذ اللي تحفظهم"),
    TB([["Service", "Service", "الخدمة"], ["Port", "Port", "المنفذ"], ["Service", "Service", "الخدمة"], ["Port", "Port", "المنفذ"]], [
      ["FTP", "TCP 20, 21", "SSH", "TCP 22"], ["Telnet", "TCP 23", "SMTP", "TCP 25"], ["DNS", "UDP/TCP 53", "DHCP", "UDP 67, 68"], ["HTTP / HTTPS", "TCP 80 / 443", "NTP", "UDP 123"], ["POP3 / IMAP", "TCP 110 / 143", "SMB", "TCP 445"], ["Syslog", "UDP 514", "RDP", "TCP 3389"]
    ]),
    H("Windows and Sysmon", "Windows et Sysmon", "ويندوز Windows و Sysmon"),
    LI([
      ["**4624** successful logon, **4625** failed logon, **4688** process created.", "**4624** ouverture réussie, **4625** ouverture échouée, **4688** processus créé.", "الرقم 4624 دخول ناجح، 4625 دخول فاشل، 4688 processus جديد."],
      ["**Sysmon**: 1 process, 3 network connection, 11 file created, 13 registry value set, 22 DNS query. It records, it does not block.", "**Sysmon** : 1 processus, 3 connexion réseau, 11 fichier créé, 13 valeur de registre, 22 requête DNS. Il enregistre, il ne bloque pas.", "أداة Sysmon: 1 processus، 3 connexion، 11 fichier، 13 registre، 22 DNS. تسجّل وما توقّفش."],
      ["**Syslog severity**: 0 emergency, 1 alert, 2 critical, 3 error, 4 warning, 5 notice, 6 informational, 7 debug. PRI = facility x 8 + severity.", "**Sévérité syslog** : 0 urgence, 1 alerte, 2 critique, 3 erreur, 4 avertissement, 5 notification, 6 information, 7 débogage. PRI = facility x 8 + sévérité.", "درجات syslog من 0 (الأخطر) لـ 7 (debug). و PRI = facility x 8 + sévérité."]
    ]),
    H("Crypto and access", "Crypto et accès", "التشفير والدخول"),
    TB([["Need", "Besoin", "شنوّة تحبّ"], ["Tool", "Outil", "الأداة"]], [
      [["Integrity", "Intégrité", "السلامة"], ["SHA-256 (MD5 and SHA-1 are weak)", "SHA-256 (MD5 et SHA-1 sont faibles)", "استعمل SHA-256، خاطر MD5 و SHA-1 ضعاف"]],
      [["Integrity + origin", "Intégrité + origine", "السلامة والمصدر"], "HMAC"],
      [["Confidentiality, fast", "Confidentialité, rapide", "السرّية بسرعة"], "AES"],
      [["Key exchange", "Échange de clé", "تبادل المفتاح"], "Diffie-Hellman, RSA"],
      [["Non-repudiation", "Non-répudiation", "عدم الإنكار"], ["Digital signature (private key signs, public key verifies)", "Signature numérique (la clé privée signe, la publique vérifie)", "التوقيع الرقمي: المفتاح الخاصّ يمضي، والعمومي يثبّت"]]
    ]),
    TB([["Point", "Point", "النقطة"], "RADIUS", "TACACS+"], [
      [["Transport", "Transport", "النقل"], "UDP 1812, 1813", "TCP 49"],
      [["Encryption", "Chiffrement", "التشفير"], ["password only", "mot de passe seul", "كلمة السرّ برك"], ["whole body", "tout le corps", "المحتوى الكل"]],
      [["AAA", "AAA", "خدمة AAA"], ["authentication + authorisation combined", "authentification + autorisation combinées", "الأوّل والثاني مع بعضهم"], ["three separate functions", "trois fonctions séparées", "ثلاثة وظائف مفصولة"]]
    ]),
    H("Data types and tools", "Types de données et outils", "أنواع المعطيات والأدوات"),
    TB([["Data", "Donnée", "المعطيات"], ["Answers", "Répond à", "تجاوب على"], ["Tool", "Outil", "الأداة"]], [
      [["Alert", "Alerte", "تنبيه"], ["Which rule fired?", "Quelle règle s'est déclenchée ?", "أنا قاعدة خدمت؟"], "Snort, Suricata, Sguil"],
      [["Session", "Session", "جلسة"], ["Who spoke to whom, how long?", "Qui a parlé à qui, combien de temps ?", "شكون حكى مع شكون وقدّاش؟"], "Zeek, NetFlow"],
      [["Transaction", "Transaction", "معاملة"], ["Which request, which reply?", "Quelle requête, quelle réponse ?", "أنا طلب وأنا جواب؟"], "Zeek, HTTP / DNS logs"],
      [["Full packet", "Paquet complet", "الباكي الكل"], ["What exactly was sent?", "Qu'a-t-on envoyé exactement ?", "شنوّة تبعث بالضبط؟"], "tcpdump, Wireshark"],
      [["Statistical", "Statistique", "إحصائي"], ["Is this normal?", "Est-ce normal ?", "هذا عادي؟"], "Cisco Secure Network Analytics"]
    ]),
    TB([["Alert?", "Alerte ?", "فمّا تنبيه؟"], ["Real attack", "Attaque réelle", "هجوم بالحقّ"], ["No attack", "Pas d'attaque", "ما فمّاش هجوم"]], [
      [["Alert", "Alerte", "فمّا"], ["True positive", "Vrai positif", "صحيح: vrai positif"], ["False positive (wasted time)", "Faux positif (temps perdu)", "غالط: faux positif يضيّع الوقت"]],
      [["No alert", "Pas d'alerte", "ما فمّاش"], ["False negative (the most dangerous)", "Faux négatif (le plus dangereux)", "الأخطر: faux négatif"], ["True negative", "Vrai négatif", "صحيح: vrai négatif"]]
    ]),
    H("Rules in one look", "Les règles d'un coup d'œil", "القواعد في نظرة"),
    CODE("text", "Snort : action proto srcIP srcPort -> dstIP dstPort (msg:\"...\"; content:\"...\"; sid:...; rev:1;)\nSigma : title / logsource / detection (selection, condition) / level\nYARA  : rule name { meta: ... strings: $a = \"...\" condition: ... }", ["Snort reads packets, Sigma reads logs, YARA reads files.", "Snort lit des paquets, Sigma des journaux, YARA des fichiers.", "الأوّل يقرا paquets، و Sigma سجلّات، و YARA ملفّات."]),
    H("Attack models", "Modèles d'attaque", "نماذج الهجوم"),
    LI([
      ["**Kill Chain**: reconnaissance, weaponization, delivery, exploitation, installation, C2, actions on objectives.", "**Kill Chain** : reconnaissance, armement, livraison, exploitation, installation, C2, actions sur objectifs.", "سلسلة الهجوم: استطلاع، تسليح، توصيل، استغلال، تركيب، تحكّم، تحقيق الهدف."],
      ["**Diamond**: adversary, capability, infrastructure, victim.", "**Diamant** : adversaire, capacité, infrastructure, victime.", "الماسة: مهاجم، قدرة، بنية، ضحية."],
      ["**ATT&CK**: tactic = why, technique = how, procedure = exact use.", "**ATT&CK** : tactique = pourquoi, technique = comment, procédure = usage exact.", "في ATT&CK: التكتيك = علاش، التقنية = كيفاش، والإجراء = بالضبط كيفاش."]
    ]),
    H("Evidence and incident", "Preuve et incident", "الدليل والحادث"),
    LI([
      ["**NIST 800-86**: collection, examination, analysis, reporting.", "**NIST 800-86** : collecte, examen, analyse, signalement.", "أربعة مراحل NIST 800-86: لمّ، فحص، تحليل، تقرير."],
      ["**Volatility**: registers and cache, RAM, temporary files, disk, remote logs, topology, archives.", "**Volatilité** : registres et cache, RAM, fichiers temporaires, disque, journaux distants, topologie, archives.", "ترتيب الزوال: registres و RAM و fichiers temporaires و disque وبعد archives."],
      ["**NIST 800-61r2**: preparation; detection and analysis; containment, eradication and recovery; post-incident activity.", "**NIST 800-61r2** : préparation ; détection et analyse ; confinement, éradication et rétablissement ; après l'incident.", "أربعة مراحل NIST 800-61r2: تحضير، كشف وتحليل، عزل وتنظيف ورجوع، وبعد الحادث."],
      ["**CVSS**: 0.1 to 3.9 low, 4.0 to 6.9 medium, 7.0 to 8.9 high, 9.0 to 10 critical.", "**CVSS** : 0,1 à 3,9 faible, 4,0 à 6,9 moyen, 7,0 à 8,9 élevé, 9,0 à 10 critique.", "نوتة CVSS: من 0.1 ضعيفة، من 4 متوسّطة، من 7 عالية، ومن 9 حرجة."]
    ])
  ];
})();
