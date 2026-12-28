/* ethical cheat sheet */
(function () {
  var MOD = "cheat";
  var FA = function (s) {
    var parts = s.split(/(<bdi[^>]*>[\s\S]*?<\/bdi>|<code[^>]*>[\s\S]*?<\/code>|<[^>]+>|&[a-z]+;)/);
    for (var i = 0; i < parts.length; i += 2) parts[i] = parts[i].replace(/(^|[^\d.])(\.\d+)(?![\d.]*\d)/g, '$1\u2066$2\u2069').replace(/(?:(?:^|(?<=[\s(]))-|(?:\d+\.)+)?[A-Za-z][A-Za-z0-9.\/=+\-_']*(?:[ ]+[A-Za-z0-9.\/=+\-_']+)*/g, function (m) {
      var e = /[.]$/.test(m) ? "." : ""; return '<bdi dir="ltr">(' + (e ? m.slice(0, -1) : m) + ')</bdi>' + e;
    });
    return parts.join("").replace(/\((<bdi dir="ltr">)\(([^()]*)\)(<\/bdi>)/g, "($1$2$3").replace(/(<bdi dir="ltr">)\(([^()]*)\)(<\/bdi>)\)/g, "$1$2$3)");
  };
  var X = function (a) { if (!Array.isArray(a)) return a; var o = { en: a[0], fr: a[1] }; if (a[2]) o.aeb = FA(a[2]); return o; };
  var P = function (e, f, a) { return { t: "p", text: X([e, f, a]) }; };
  var H = function (e, f, a) { return { t: "h2", text: X([e, f, a]) }; };
  var C = function (k, ti, tx) { return { t: "callout", kind: k, title: X(ti), text: X(tx) }; };
  var LI = function (items, o) { return { t: "list", ordered: !!o, items: items.map(X) }; };
  var TB = function (head, rows, cap) { return { t: "table", head: head.map(X), rows: rows.map(function (r) { return r.map(X); }), caption: cap ? X(cap) : undefined }; };
  var SL = function (c, p, e, f, a) { return { t: "slide", src: "assets/img/cours/ethical/ch" + c + "/p" + ("00" + p).slice(-3) + "_1.webp", ref: "Ethical Hacking Chapter " + c + " \u00b7 Slide " + p, caption: X([e, f, a]) }; };
  var CODE = function (lang, code, cap) { return { t: "code", lang: lang, code: code, caption: X(cap) }; };
  var HERO = function (m, ti, tx) { return { t: "hero", src: "assets/img/schem/ethical/" + m + "_hero.svg", title: X(ti), text: X(tx) }; };
  /* svg toolkit: t = text, b = box with lines separated by "|", a = arrow */
  var K = { blue: "#0072B2", red: "#C0392B", green: "#009E73", orange: "#B5651D", violet: "#8E6C8A", grey: "#6B7785" };
  var t = function (x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.s || 15) + '" text-anchor="' + (o.a || "middle") + '" fill="' + (o.c || "currentColor") + '"' + (o.w ? ' font-weight="700"' : "") + (o.m ? ' font-family="Consolas, monospace"' : "") + ">" + (/[\u0600-\u06ff]/.test(s) ? "\u2067" + s + "\u2069" : s) + "</text>"; };
  var b = function (x, y, w, h, s, c, o) {
    o = o || {}; var l = String(s).split("|"), fs = o.s || 15, lh = fs * 1.3, y0 = y + h / 2 - (l.length - 1) * lh / 2 + fs * 0.35;
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + c + '" fill-opacity="' + (o.f || 0.13) + '" stroke="' + c + '" stroke-width="2"' + (o.d ? ' stroke-dasharray="6 5"' : "") + "/>" + l.map(function (v, i) { return t(x + w / 2, y0 + i * lh, v, { s: i ? fs - 1.5 : fs, w: i === 0 && !o.n }); }).join("");
  };
  var a = function (x1, y1, x2, y2, c, o) {
    o = o || {}; var g = Math.atan2(y2 - y1, x2 - x1), k = 11, p = function (d) { return (x2 - k * Math.cos(g + d)).toFixed(1) + " " + (y2 - k * Math.sin(g + d)).toFixed(1); };
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + (x2 - 7 * Math.cos(g)).toFixed(1) + '" y2="' + (y2 - 7 * Math.sin(g)).toFixed(1) + '" stroke="' + c + '" stroke-width="' + (o.w || 2.5) + '"' + (o.d ? ' stroke-dasharray="6 5"' : "") + (o.flow ? ' class="flow"' : "") + '/><path d="M' + x2 + " " + y2 + "L" + p(0.45) + "L" + p(-0.45) + 'Z" fill="' + c + '"/>';
  };
  var SV = function (w, h, fn, cap) {
    var mk = function (i) { return '<svg viewBox="0 0 ' + w + " " + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' + fn(function (e, f, r) { return [e, f, r][i]; }) + "</svg>"; };
    return { t: "svg", svg: { en: mk(0), fr: mk(1), aeb: mk(2) }, caption: X(cap.map(function (c) { return "<span>" + c + "</span>"; })) };
  };
  /* quizzes: the correct option is written first in the source, then moved to a fixed position */
  var qn = 0, POS = [1, 0, 2, 3, 1, 2, 0, 3, 2, 1];
  var q = function (e, f, o, xe, xf) {
    var n = o.length, pos = POS[qn++ % POS.length] % n, l = o.slice(1); l.splice(pos, 0, o[0]);
    return { q: { en: e, fr: f }, options: l.map(function (v) { return { en: v[0], fr: v[1] }; }), answer: pos, why: l.map(function (v, i) { return i === pos ? { en: "Correct.", fr: "Correct." } : { en: v[2], fr: v[3] }; }), explain: { en: xe, fr: xf } };
  };
  var tf = function (e, f, v, xe, xf) { return { type: "tf", q: { en: e, fr: f }, answer: v, explain: { en: xe, fr: xf } }; };
  var QC = function () { return { t: "quiz", title: { en: "Quick check", fr: "Vérification rapide" }, items: [].slice.call(arguments) }; };
  var QCM = function (e, f, items) { return { t: "quiz", title: { en: e, fr: f }, graded: true, items: items }; };
  var FL = function (cards) { return [H("Flashcards", "Cartes de révision", "بطاقات المراجعة"), { t: "flash", cards: cards.map(function (c, i) { return { id: MOD + "c" + (i + 1), q: { en: c[0], fr: c[1] }, a: { en: c[2], fr: c[3] } }; }) }]; };
  var EX = function (o) { return { t: "exercise", title: { en: o.t[0], fr: o.t[1] }, source: o.src, scan: o.scan ? "assets/img/cours/ethical/" + o.scan + "_1.webp" : undefined, statement: { en: o.q[0], fr: o.q[1] }, hint: o.hint ? { en: o.hint[0], fr: o.hint[1] } : undefined, official: false, solution: { blocks: o.sol } }; };
  var TRAIN = { en: "Training exercise written for this site, not a past exam", fr: "Exercice d'entraînement écrit pour ce site, pas un ancien examen" };
  var pg = function (id, sub, blocks) { SHContent.page("ethical." + MOD + "." + id, { subtitle: X(sub), blocks: blocks }); };

  window.SHCheat = window.SHCheat || {};
SHCheat.ethical = [
H("1. Foundations", "1. Fondamentaux", "1. الأساسيات"),
LI([["**CIA**: confidentiality (who reads), integrity (who modifies), availability (it works when needed).", "**CIA** : confidentialité (qui lit), intégrité (qui modifie), disponibilité (ça marche quand il faut).", "ثلاثي **CIA**: السرّية (شكون يقرا)، السلامة (شكون يبدّل)، التوفّر (تخدم وقت نستحقّها)."],
["**AAA**: authentication (who are you?), authorization (what may you do?), accounting (what did you do?).", "**AAA** : authentification (qui êtes-vous ?), autorisation (que pouvez-vous faire ?), accounting (qu'avez-vous fait ?).", "مبدأ **AAA**: شكون إنت؟ شنوّة مسموحلك؟ شنوّة عملت؟"],
["Asset, threat, vulnerability, risk, control: **a threat uses a vulnerability to harm an asset; a control reduces the risk.**", "Actif, menace, vulnérabilité, risque, contrôle : **une menace utilise une vulnérabilité pour nuire à un actif ; un contrôle réduit le risque.**", "الجملة: **التهديد <bdi dir=\"ltr\">(menace)</bdi> يستعمل ثغرة <bdi dir=\"ltr\">(vulnérabilité)</bdi> باش يضرّ أصل <bdi dir=\"ltr\">(actif)</bdi>، وإجراء الحماية <bdi dir=\"ltr\">(contrôle)</bdi> ينقّص الخطر <bdi dir=\"ltr\">(risque)</bdi>.**"],
["White hat: authorized. Grey hat: no permission. Black hat: criminal. **Authorization is the legal line.**", "White hat : autorisé. Grey hat : sans permission. Black hat : criminel. **L'autorisation est la ligne légale.**", "الأبيض <bdi dir=\"ltr\">(White hat)</bdi> عندو إذن، الرمادي <bdi dir=\"ltr\">(Grey hat)</bdi> من غير إذن، الأسود <bdi dir=\"ltr\">(Black hat)</bdi> مجرم. **الإذن <bdi dir=\"ltr\">(autorisation)</bdi> هو الخطّ القانوني.**"]]),
H("2. Social engineering", "2. Ingénierie sociale", "2. الهندسة الاجتماعية"),
TB([["Name", "Nom", "الاسم"], ["Recognise it", "Reconnaître", "كيفاش تعرفو"]], [
["Phishing", ["Mass message, usually email", "Message de masse, souvent mail", "رسالة لبرشا ناس، غالبا إيميل"]],
["Spear phishing / whaling", ["One chosen person / an executive", "Une personne choisie / un dirigeant", "شخص مختار / مسؤول كبير"]],
["Vishing / smishing", ["Voice / SMS", "Voix / SMS", "صوت / رسائل قصيرة <bdi dir=\"ltr\">(SMS)</bdi>"]],
["Pretexting", ["An invented story", "Une histoire inventée", "قصّة مخترعة"]],
["Tailgating", ["Walking in behind somebody", "Entrer derrière quelqu'un", "يدخل وراء واحد"]]]),
C("tip", ["Reflex", "Réflexe", "ردّة الفعل"], ["Stop, verify by another channel, report.", "S'arrêter, vérifier par un autre canal, signaler.", "أوقف، ثبّت من طريق آخر، بلّغ."]),
H("3. Pentest in seven phases", "3. Le pentest en sept phases", "3. اختبار الاختراق في سبعة مراحل"),
LI([["Pre-engagement: written authorization, scope, rules.", "Pré-engagement : autorisation écrite, périmètre, règles.", "قبل البداية <bdi dir=\"ltr\">(pré-engagement)</bdi>: إذن مكتوب وحدود <bdi dir=\"ltr\">(périmètre)</bdi> وقواعد."], ["Reconnaissance: passive (no contact) then active (contact, detectable).", "Reconnaissance : passive (sans contact) puis active (contact, détectable).", "الاستطلاع <bdi dir=\"ltr\">(reconnaissance)</bdi>: سلبي (من غير اتّصال) وبعد نشيط (باتّصال وينجم يتكشف)."], ["Scanning and enumeration: what responds, then what it reveals.", "Scan et énumération : ce qui répond, puis ce que cela révèle.", "المسح <bdi dir=\"ltr\">(scan)</bdi> والتعداد <bdi dir=\"ltr\">(énumération)</bdi>: شنوّة يجاوب وشنوّة يكشف."], ["Vulnerability identification: CVE, CVSS, false positives.", "Identification : CVE, CVSS, faux positifs.", "تحديد الثغرات: CVE و CVSS والإنذارات الغالطة."], ["Exploitation: minimal, controlled proof.", "Exploitation : preuve minimale et contrôlée.", "الاستغلال <bdi dir=\"ltr\">(exploitation)</bdi>: دليل صغير ومحسوب."], ["Post-exploitation: how far could an attacker go?", "Post-exploitation : jusqu'où irait un attaquant ?", "بعد الاستغلال <bdi dir=\"ltr\">(post-exploitation)</bdi>: لوين ينجم يوصل المهاجم؟"], ["Reporting: evidence, impact, remediation, retest.", "Rapport : preuve, impact, correction, nouveau test.", "التقرير <bdi dir=\"ltr\">(rapport)</bdi>: دليل، تأثير <bdi dir=\"ltr\">(impact)</bdi>، تصليح <bdi dir=\"ltr\">(correction)</bdi>، وإعادة الاختبار <bdi dir=\"ltr\">(retest)</bdi>."]], true),
C("exam", ["Two pairs", "Deux paires", "زوز أزواج"], ["Vulnerability assessment **lists**; penetration test **proves**. CVSS gives the **severity**; priority also needs exposure, asset value and exploitability.", "L'évaluation **liste** ; le pentest **prouve**. CVSS donne la **sévérité** ; la priorité demande aussi exposition, valeur de l'actif et exploitabilité.", "التقييم **يعدّد** واختبار الاختراق **يثبّت**. الـ CVSS يعطي **الخطورة**، والأولوية تطلب زادة الانكشاف وقيمة الأصل وسهولة الاستغلال."]),
H("4. Nmap and ports", "4. Nmap et ports", "4. أداة Nmap والبورتات"),
TB([["Command", "Commande", "الأمر"], ["Effect", "Effet", "المفعول"]], [
["<code dir=\"ltr\">nmap -sn 192.168.1.0/24</code>", ["Hosts only, no port scan (old name: -sP)", "Hôtes seulement, sans scan de ports (ancien nom : -sP)", "الأجهزة برك من غير بورتات (الاسم القديم -sP)"]],
["<code dir=\"ltr\">nmap -sT 192.168.1.10</code>", ["Full TCP connect", "TCP connect complet", "اتّصال TCP كامل"]],
["<code dir=\"ltr\">sudo nmap -sS 192.168.1.10</code>", ["Half-open SYN scan", "Scan SYN semi-ouvert", "مسح SYN نصف محلول"]],
["<code dir=\"ltr\">nmap -sV 192.168.1.10</code>", ["Service versions", "Versions des services", "نسخ الخدمات <bdi dir=\"ltr\">(versions des services)</bdi>"]]], ["Only on systems that you are authorized to test.", "Seulement sur des systèmes que vous êtes autorisé à tester.", "كان على أنظمة عندك إذن تجرّبها."]),
TB([["Port", "Port", "البورت <bdi dir=\"ltr\">(port)</bdi>"], ["Service", "Service", "الخدمة"], ["Concern", "Problème", "المشكلة"]], [
["<bdi dir=\"ltr\">21 / 23 / 80</bdi>", "FTP / Telnet / HTTP", ["Cleartext", "En clair", "مكشوف من غير تشفير <bdi dir=\"ltr\">(en clair)</bdi>"]],
["<bdi dir=\"ltr\">22 / 3389</bdi>", "SSH / RDP", ["Weak credentials / exposed remote access", "Identifiants faibles / accès distant exposé", "كلمات ضعيفة <bdi dir=\"ltr\">(identifiants faibles)</bdi> / دخول عن بعد <bdi dir=\"ltr\">(accès distant)</bdi> مكشوف"]],
["25", "SMTP", ["Relay abuse", "Abus de relais", "استغلال الترحيل <bdi dir=\"ltr\">(abus de relais)</bdi>"]],
["53", "DNS", ["Manipulation, tunneling", "Manipulation, tunneling", "تلاعب وتمرير مخبّي <bdi dir=\"ltr\">(tunneling)</bdi>"]],
["443", "HTTPS", ["TLS misconfiguration, application flaws", "Mauvaise configuration TLS, failles applicatives", "إعداد غالط <bdi dir=\"ltr\">(mauvaise configuration)</bdi> وثغرات التطبيق <bdi dir=\"ltr\">(failles applicatives)</bdi>"]],
["445", "SMB", ["Unauthorized sharing, exploitation", "Partage non autorisé, exploitation", "مشاركة موش مسموحة <bdi dir=\"ltr\">(partage non autorisé)</bdi> واستغلال <bdi dir=\"ltr\">(exploitation)</bdi>"]]]),
H("5. Vulnerabilities and vectors", "5. Vulnérabilités et vecteurs", "5. الثغرات وطرق الهجوم"),
LI([["Six categories: software, configuration, authentication, authorization, network, human/process.", "Six catégories : logiciel, configuration, authentification, autorisation, réseau, humain/processus.", "ستّة أصناف: برامج <bdi dir=\"ltr\">(logiciel)</bdi>، إعداد <bdi dir=\"ltr\">(configuration)</bdi>، هويّة <bdi dir=\"ltr\">(authentification)</bdi>، صلاحيات <bdi dir=\"ltr\">(autorisation)</bdi>، شبكة <bdi dir=\"ltr\">(réseau)</bdi>، ناس وإجراءات <bdi dir=\"ltr\">(processus)</bdi>."],
["Passwords: brute force and dictionary (one account), **spraying** (one password, many accounts), **stuffing** (leaked pairs).", "Mots de passe : force brute et dictionnaire (un compte), **spraying** (un mot de passe, beaucoup de comptes), **stuffing** (couples fuités).", "كلمات السرّ: كل الاحتمالات <bdi dir=\"ltr\">(force brute)</bdi> والقاموس (حساب واحد)، **الرشّ** (كلمة وحدة وبرشا حسابات)، **المتسرّبة** (أزواج مسروقة)."],
["Malware: virus (file, execution), worm (alone), Trojan (disguise), ransomware (payment), spyware (secret), RAT (remote control).", "Malware : virus (fichier, exécution), ver (seul), cheval de Troie (déguisement), ransomware (paiement), spyware (secret), RAT (contrôle à distance).", "البرامج الخبيثة: فيروس (ملف وتشغيل)، دودة (وحدها)، حصان طروادة (تنكّر)، فدية (فلوس)، تجسّس (سرّ)، RAT (تحكّم عن بعد)."],
["Web: SQLi (database), XSS (browser of another), SSRF (server as messenger), traversal (files), broken access control (rights).", "Web : SQLi (base), XSS (navigateur d'un autre), SSRF (serveur messager), traversée (fichiers), contrôle d'accès (droits).", "الويب: SQLi (قاعدة البيانات)، XSS (متصفّح واحد آخر)، SSRF (السيرفر مرسول)، تجاوز المجلّد (ملفات)، تحكّم ناقص (حقوق)."],
["Chain: initial access, credentials, account, privileges, data, impact. **Cut one link and it stops.**", "Chaîne : accès initial, identifiants, compte, privilèges, données, impact. **Un maillon coupé et tout s'arrête.**", "السلسلة: أوّل دخول <bdi dir=\"ltr\">(accès initial)</bdi>، كلمة السرّ <bdi dir=\"ltr\">(identifiants)</bdi>، الحساب <bdi dir=\"ltr\">(compte)</bdi>، الصلاحيات <bdi dir=\"ltr\">(privilèges)</bdi>، البيانات <bdi dir=\"ltr\">(données)</bdi>، التأثير <bdi dir=\"ltr\">(impact)</bdi>. **قصّ حلقة وحدة وتوقف.**"]]),
H("6. Network", "6. Réseau", "6. الشبكة"),
TB([["Protocol", "Protocole", "البروتوكول"], ["Normal", "Normal", "العادي"], ["Attack", "Attaque", "الهجوم"], ["Defence", "Défense", "الحماية"]], [
["DNS", ["Name to IP", "Nom vers IP", "من اسم لعنوان IP"], ["False answer", "Fausse réponse", "جواب مزيّف"], "DNSSEC, HTTPS"],
["DHCP", ["Discover, Offer, Request, Acknowledge", "Discover, Offer, Request, Acknowledge", "اكتشاف <bdi dir=\"ltr\">(Discover)</bdi>، عرض <bdi dir=\"ltr\">(Offer)</bdi>، طلب <bdi dir=\"ltr\">(Request)</bdi>، تأكيد <bdi dir=\"ltr\">(Acknowledge)</bdi>"], ["False offer", "Fausse offre", "عرض مزيّف"], "DHCP snooping"],
["ARP", ["IP to MAC", "IP vers MAC", "من IP لـ MAC"], ["Two IP, one MAC", "Deux IP, une MAC", "زوز IP بنفس MAC"], "Dynamic ARP Inspection"],
["TCP", ["SYN, SYN-ACK, ACK", "SYN, SYN-ACK, ACK", "ثلاثة حزم: SYN و SYN-ACK و ACK"], ["SYN scan: RST instead of ACK", "Scan SYN : RST au lieu d'ACK", "مسح SYN: الـ RST في بلاصة ACK"], ["Firewall, IDS", "Pare-feu, IDS", "جدار حماية <bdi dir=\"ltr\">(pare-feu)</bdi> ومراقبة <bdi dir=\"ltr\">(IDS)</bdi>"]]]),
C("exam", ["Encryption hides the content, not the headers", "Le chiffrement cache le contenu, pas les en-têtes", "التشفير يخبّي المحتوى موش الترويسات"], ["MAC, IP and ports stay visible with HTTPS. The padlock guarantees the domain, not the honesty of the site.", "MAC, IP et ports restent visibles avec HTTPS. Le cadenas garantit le domaine, pas l'honnêteté du site.", "عناوين MAC و IP والبورتات تبقى ظاهرة مع HTTPS. القفل يضمن الدومان موش نظافة الموقع."])
];
})();
