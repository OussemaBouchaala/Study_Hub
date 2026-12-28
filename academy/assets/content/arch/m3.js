/* arch m3: Microservices, Resilience and Reactive Systems */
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
  var LI = function (items, o) { return { t: "list", ordered: !!o, items: items.map(X) }; };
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
  var VID_p05 = VK.film(["Event sourcing: find yesterday's balance", "Event sourcing : retrouver le solde d'hier", "تخزين الأحداث: كيفاش نلقاو رصيد البارح"], function (n, L) {
    var K = VK, s = "", i, X = [36, 182, 328, 474, 620], ev = ["+100", "-30", "+50", "-20", "+20"], st = [100, 70, 120, 100, 120];
    var card = function (i, hot) { var c = ev[i][0] === "+" ? K.g : K.v; return K.R(X[i], 190, 126, 74, ev[i][0] === "+" ? K.lg : K.lv, c, 8, hot ? 5 : 2.5) + K.T(X[i] + 63, 226, ev[i], c, 28) + K.T(X[i] + 63, 252, L(["event ", "événement ", "حدث "]) + (i + 1), K.ink, 18); };
    // top left: classic table; top right: the balance shown
    var tab = K.R(36, 40, 230, 96, K.w, K.ink, 6) + K.L("M36 74H266", K.ink, 2) + K.T(151, 64, L(["Table: balance", "Table : solde", "جدول: الرصيد"]), K.ink, 18);
    if (n === 1) {
      s += tab + '<g><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;0.4;0.5;1" dur="3.2s" fill="freeze"/>' + "</g>" + K.T(151, 116, "100", K.b, 32) + '<g opacity="0.35">' + K.T(76, 114, "120", K.soft, 24) + K.L("M52 106H100", K.v, 3) + "</g>";
      s += '<g class="pulse">' + K.T(400, 225, "-20 ?", K.v, 54) + "</g>" + K.A(294, 270, 502, 270, K.v, 5, "flow") + K.B(60, 240, 230, 60, L(["yesterday: 120", "hier : 120", "البارح: 120"]), K.lo, K.o, 24) + K.B(508, 240, 230, 60, L(["today: 100", "aujourd'hui : 100", "اليوم: 100"]), K.lb, K.b, 24);
      return s;
    }
    s += K.G(tab + K.T(151, 116, "100", K.b, 32), n === 8 ? 1 : 0.3);
    // the log
    s += K.R(22, 172, 756, 110, K.w, K.ink, 10, 2);
    if (n < 7) s += K.T(764, 304, L(["event log", "journal", "سجل الأحداث"]), K.soft, 18, "end");
    var shown = n >= 7 ? 5 : n === 2 ? 3 : 4;
    for (i = 0; i < shown; i++) {
      var c = card(i, n === 5 && i === 2);
      if (n === 5 && i === 3) c = K.G(c, 0.25);
      if (n === 6 && i < 3) c = K.G(c, 0.3);
      if (n === 2) c = K.N(c, 0.3 + i * 1.1);
      if (n === 3 && i === 3) c = K.S(c, 0, -110, 1.8);
      if (n === 7 && i === 4) c = K.N(c, 1.2);
      s += c;
    }
    if (n === 2) s += K.G(K.R(X[3], 190, 126, 74, K.w, K.soft), 0.6) + K.A(590, 227, 690, 227, K.soft, 3, "flow");
    // command path
    if (n === 3) s += K.B(300, 60, 150, 56, L(["withdraw 20", "retirer 20", "اسحب 20"]), K.lo, K.o, 20) + K.A(452, 88, 500, 88, K.o, 4, "flow") + K.B(502, 60, 160, 56, L(["rule: 120 > 20", "règle : 120 > 20", "القاعدة: 20 &lt; 120"]), K.lb, K.b, 18) + K.V(700, 88, 16, K.g) + K.A(537, 118, 537, 186, K.g, 4, "flow");
    // replay
    if (n >= 4) for (i = 0; i < shown; i++) {
      var off = (n === 5 && i === 3) || (n === 6 && i < 2), cx = X[i] + 63, last = n === 5 ? i === 2 : n === 6 || n === 4 ? i === 3 : i === shown - 1;
      var q = K.L("M" + cx + " 284V312", K.soft, 3) + (i ? K.A(X[i - 1] + 97, 342, cx - 34, 342, K.b, 3, "flow") : "") + K.C(cx, 342, 30, last ? K.b : K.lb, K.b) + K.T(cx, 349, st[i], last ? K.w : K.ink, 20);
      if (n === 6 && i === 2) q = K.R(cx - 44, 298, 88, 88, K.lo, K.o, 8, 4) + K.T(cx, 349, "120", K.ink, 24) + K.T(cx, 412, "snapshot", K.o, 20);
      if (n === 6 && i === 3) q = K.A(X[2] + 109, 342, cx - 32, 342, K.b, 4, "flow") + K.C(cx, 342, 30, K.b, K.b) + K.T(cx, 349, "100", K.w, 20);
      s += off ? K.G(q, 0.2) : n === 4 ? K.N(q, 0.3 + i * 1.3) : n === 7 && i === 4 ? K.N(q, 2) : q;
    }
    if (n === 4) s += K.T(400, 420, "100 - 30 + 50 - 20 = 100", K.b, 26);
    if (n === 5) s += K.H(X[2] - 8, 180, 142, 212, K.o) + K.T(X[2] + 63, 425, L(["yesterday: 120", "hier : 120", "البارح: 120"]), K.o, 24);
    if (n === 7) s += K.H(X[3] - 7, 182, 140, 90, K.v) + K.T(X[4] + 55, 415, L(["correction", "correction", "تصليح"]), K.g, 22) + K.T(X[3] + 55, 415, L(["never erased", "jamais effacé", "ما يتفسخش"]), K.v, 20, "middle");
    if (n === 8) {
      s += K.H(30, 34, 242, 108, K.o) + K.H(14, 164, 772, 126, K.g);
      s += K.T(290, 80, L(["direct read, no history", "lecture directe, sans historique", "قراية طول، بلا تاريخ"]), K.o, 20, "start");
      s += K.T(400, 420, L(["full history, state to compute", "tout l'historique, état à calculer", "التاريخ الكل، والحالة تتحسب"]), K.g, 22);
    }
    if (n === 9) s += K.H(14, 164, 772, 126, K.g) + K.T(300, 420, L(["events = truth", "événements = vérité", "الأحداث = الحقيقة"]), K.g, 24) + K.T(620, 420, L(["state = result", "état = résultat", "الحالة = نتيجة"]), K.b, 24);
    return s;
  }, [
    ["Your account shows one hundred dinars. Yesterday it was one hundred and twenty. Who took the twenty, and when? A classic table does not know: it overwrote the old value.", "Ton compte affiche cent dinars. Hier, il y avait cent vingt. Qui a retiré vingt, et quand ? Une table classique ne le sait pas : elle a écrasé l'ancienne valeur.", "حسابك فيه مية دينار. البارح كان فيه مية وعشرين. شكون جبد العشرين، ووقتاش؟ الجدول العادي ما يعرفش: كتب فوق القيمة القديمة."],
    ["Event sourcing works like a bank statement. Every operation becomes one line in a log. We add at the end, and we never erase anything.", "L'event sourcing fait comme un relevé de compte. Chaque opération devient une ligne dans un journal. On ajoute à la fin, et on n'efface jamais rien.", "الـ event sourcing يخدم كيما كشف الحساب. كل عملية تولّي سطر في سجل <bdi dir=\"ltr\">(journal)</bdi>. نزيدو في الآخر، وعمرنا ما نفسخو حتى حاجة."],
    ["A command arrives: withdraw twenty. The service checks the rule: is there enough money? Yes. Then it writes a fact in the past tense: twenty dinars were withdrawn.", "Une commande arrive : retirer vingt. Le service vérifie la règle : y a-t-il assez d'argent ? Oui. Alors il écrit un fait, au passé : vingt dinars ont été retirés.", "يوصل أمر <bdi dir=\"ltr\">(commande)</bdi>: اسحب عشرين. السرفيس يثبّت في القاعدة: فمّا فلوس تكفي؟ إيه. وقتها يكتب حاجة صارت، في الماضي: تسحبو عشرين دينار."],
    ["And where is the balance? We replay the log. One hundred, minus thirty: seventy. Plus fifty: one hundred and twenty. Minus twenty: one hundred. The state is computed.", "Et le solde, où est-il ? On rejoue le journal. Cent, moins trente : soixante-dix. Plus cinquante : cent vingt. Moins vingt : cent. L'état est calculé.", "والرصيد، وينو؟ نعاودو نلعبو السجل <bdi dir=\"ltr\">(journal)</bdi>. مية، ناقص ثلاثين: سبعين. زايد خمسين: مية وعشرين. ناقص عشرين: مية. الحالة <bdi dir=\"ltr\">(état)</bdi> تتحسب."],
    ["Now yesterday's question becomes easy. We stop the replay at the third event, and we read one hundred and twenty. We can go back to any moment.", "La question d'hier devient alors facile. On arrête la relecture au troisième événement, et on lit cent vingt. On peut revenir à n'importe quel moment.", "توّة السؤال متاع البارح يولّي ساهل. نوقفو عند الحدث الثالث، ونقراو مية وعشرين. نجّمو نرجعو لأي وقت نحبّو."],
    ["But with a million events, replaying is slow. So from time to time we save the state in a snapshot, and we replay only what comes after it.", "Mais avec un million d'événements, rejouer devient lent. Alors, de temps en temps, on garde l'état dans un snapshot, et on ne rejoue que la suite.", "أما بمليون حدث، الإعادة تولّي بطيئة. على هذاكا، من وقت لوقت نخبّيو الحالة في snapshot، ونعاودو كان اللي جا من بعدها."],
    ["And if the withdrawal was a mistake? We do not touch the old line. We add a new event that compensates it: plus twenty. The mistake and its correction both stay visible.", "Et si ce retrait était une erreur ? On ne touche pas à l'ancienne ligne. On ajoute un événement qui la compense : plus vingt. L'erreur et sa correction restent visibles.", "وكان السحب هذا طلع غلطة؟ ما نمسّوش السطر القديم. نزيدو حدث جديد يعوّضو: زايد عشرين. الغلطة وتصليحها يقعدو ظاهرين الزوز."],
    ["The exam trap: event sourcing does not make the current state quicker to read. What it gives is history and audit. The price is more storage, and a state to compute.", "Le piège de l'examen : l'event sourcing ne rend pas l'état actuel plus rapide à lire. Ce qu'il donne, c'est l'historique et l'audit. Le prix : plus de stockage, et un état à calculer.", "الفخ متاع الامتحان: الـ event sourcing ما يخلّيش الحالة <bdi dir=\"ltr\">(état)</bdi> متاع توّة أسرع في القراية. اللي يعطيه هو التاريخ والتدقيق <bdi dir=\"ltr\">(audit)</bdi>. والثمن: تخزين أكثر، وحالة يلزم تتحسب."],
    ["So remember where the truth is: it is in the events. The state is only the result of a calculation that we can always do again.", "Retiens donc où est la vérité : elle est dans les événements. L'état n'est que le résultat d'un calcul, qu'on peut toujours refaire.", "إذن احفظ وين الحقيقة: الحقيقة موجودة في الأحداث. والحالة <bdi dir=\"ltr\">(état)</bdi> ما هي إلا نتيجة حساب، ديما نجّمو نعاودوه."]
  ]);
  /* narrated video p05 end */
  var pg = function (id, sub, blocks, video) { SHContent.page("arch.m3." + id, { subtitle: X(sub), video: video, blocks: blocks }); };

  /* ---------- p01 story ---------- */
  pg("p01", ["What happens to your orders when the payment microservice stalls for 30 seconds", "Ce qui arrive à tes commandes quand le microservice paiement tombe 30 secondes", "شنوّة يصير للطلبات وقت اللي خدمة الخلاص تطيح 30 ثانية"], [
    { t: "hero", src: "assets/img/schem/arch/m3_hero.svg", title: X(["Microservices & Reactive Systems", "Microservices et systèmes réactifs", "الخدمات المصغّرة والأنظمة التفاعلية"]), text: X(["In distributed systems, networks fail and services slow down. Design for failure from day one.", "Dans un système distribué, le réseau échoue et les services ralentissent. Conçois pour la panne dès le premier jour.", "في الأنظمة الموزّعة الشبكة تتقصّ والخدمات تبطأ؛ صمّم للتعامل مع الأعطال من أوّل نهار."]) },
    { t: "comic", panels: [
      { who: "youssef", say: X(["Dr. Karim, we split our store into 6 microservices. Yesterday the Payment service froze for 30 seconds -- and somehow Orders, Cart, and even the Homepage all crashed!", "Dr. Karim, on a découpé notre boutique en 6 microservices. Hier le service Paiement a gelé 30 secondes -- et Commandes, Panier et même l'Accueil ont tous planté !", "دكتور كريم، قسّمنا المتجر لـ 6 خدمات مصغّرة <bdi dir=\"ltr\">(microservices)</bdi>. البارح خدمة الخلاص تجمدت 30 ثانية، وتفاجأنا إنّو الطلبات والسلة وحتّى الصفحة الرئيسية طاحو الكل!"]) },
      { who: "karim", say: X(["That is a cascading failure! Because Orders called Payment synchronously over REST, all its threads sat blocked waiting for Payment until the whole thread pool ran dry.", "C'est une défaillance en cascade ! Comme Commandes appelait Paiement en REST synchrone, tous ses threads ont bloqué jusqu'à épuisement.", "هذاك اسمو انهيار متسلسل <bdi dir=\"ltr\">(défaillance en cascade)</bdi>! خاطر الطلبات تنادي الخلاص بشكل متزامن، فكل المسارات <bdi dir=\"ltr\">(threads)</bdi> قعدت تستنّى لين تعبّات وطاح النظام."]) },
      { who: "youssef", say: X(["How do we stop one sick service from killing the rest?", "Comment empêcher un service malade de tuer tous les autres ?", "كيفاش نمنعو خدمة وحدة مريضة تطيّح البقية؟"]) },
      { who: "karim", say: X(["Two complementary weapons: (1) on synchronous calls, wrap them in a Circuit Breaker and Bulkhead so they fail fast instead of hanging; (2) better yet, decouple orders from payment using an asynchronous Event-Driven broker!", "Deux armes complémentaires : (1) en synchrone, protéger les appels avec un Circuit Breaker et un Bulkhead (échec rapide) ; (2) mieux encore, découpler via un broker événementiel asynchrone !", "عندك زوز أسلحة: في المتزامن نحطّو قاطع دارة Circuit Breaker باش يقصّ بسرعة، والأحسن نفصلوهم بوسيط أحداث غير متزامن!"]) },
      { who: "youssef", say: X(["And if the broker queues events while Payment is down, what if the queue grows faster than Payment can drain it?", "Et si le broker empile les événements pendant la panne, que faire si la file grossit plus vite que Paiement ne consomme ?", "وكان الوسيط <bdi dir=\"ltr\">(broker)</bdi> يكدّس الأحداث وقت العطل، شنوّة يصير كان الطابور <bdi dir=\"ltr\">(file)</bdi> يكبر أسرع من قدرة الخلاص؟"]) },
      { who: "karim", say: X(["Welcome to Reactive Architecture and Backpressure! Let's study microservices, resilience, reactive messaging, Saga, and CQRS step by step.", "Bienvenue dans l'architecture réactive et le Backpressure ! Étudions microservices, résilience, messagerie réactive, Saga et CQRS pas à pas.", "مرحبا بيك في الهندسة التفاعلية والضغط العكسي Backpressure! خلّينا نفهموهم الكل خطوة بخطوة."]) }
    ] },
    C("exam", ["Exam focus", "Points clés d'examen", "نقاط مهمة للامتحان"], ["Know Fowler's 9 microservice characteristics, Circuit Breaker states (Closed/Open/Half-Open), Sync REST vs Event-Driven tradeoffs (temporal decoupling vs eventual consistency), Message-Driven vs Event-Driven, Backpressure, Saga (Choreography vs Orchestration), and CQRS.", "Maîtrise les 9 caractéristiques de Fowler, les 3 états du Circuit Breaker, REST synchrone vs EDA (découplage temporel vs cohérence à terme), Backpressure, Saga et CQRS.", "احفظ خصائص Fowler التسعة، حالات Circuit Breaker الثلاثة، الفرق بين المتزامن والأحداث، الضغط العكسي، Saga و CQRS."])
  ]);

  /* ---------- p02 lesson: Monolith vs Microservices & Fowler's 9 ---------- */
  pg("p02", ["Componentization via services, Smart Endpoints / Dumb Pipes, and Design for Failure", "Composants par services, extrémités intelligentes / canaux stupides et Design for Failure", "المونوليث مقابل الخدمات المصغّرة وخصائص Fowler التسعة"], [
    H(["1. Monolith vs Microservices", "1. Monolithe vs Microservices", "1. المونوليث مقابل الخدمات المصغّرة"]),
    P(["A monolith packages all business modules into a single deployable process with a shared database. <dfn data-g=\"microservices\">Microservices</dfn> decompose the system into small, autonomous services organized around business capabilities, each deployed and scaled independently with its own database.", "Un monolithe regroupe tous les modules dans un seul processus déployable avec une base partagée. Les <dfn data-g=\"microservices\">microservices</dfn> découpent le système en petits services autonomes par capacité métier, chacun déployable et scalable indépendamment avec sa propre base.", "المونوليث <bdi dir=\"ltr\">(monolithe)</bdi> يجمّع التطبيق الكل في عملية <bdi dir=\"ltr\">(processus)</bdi> وحدة وقاعدة وحدة، أمّا الخدمات المصغّرة <bdi dir=\"ltr\">(microservices)</bdi> تقسّمو لخدمات صغيرة مستقلة كل وحدة تتنشر وتكبر وحدها وعندها قاعدتها الخاصة."]),
    {
      t: "slide",
      src: "assets/img/cours/arch/msc/p004_1.webp",
      ref: "cours-Microservices · Slide 4",
      caption: { en: "The monolith as the course describes it: one unit, so any change means building and deploying everything again.",
        fr: "Le monolithe tel que le décrit le cours : une seule unité, donc toute modification oblige à recompiler et redéployer le tout.",
        aeb: "المونوليث <bdi dir=\"ltr\">(monolithe)</bdi> كيما يوصفو الدرس: وحدة وحدة، يعني أي تبديل يلزّم تعاود تبني وتنشر الكل." }
    },
    H(["2. Martin Fowler's 9 Characteristics of Microservices", "2. Les 9 caractéristiques de Martin Fowler", "2. خصائص الخدمات المصغّرة التسعة عند Fowler"]),
    TB([["#", "#", "#"], ["Characteristic", "Caractéristique", "الخاصية"], ["Meaning", "Signification", "المعنى"]], [
      [["1", "1", "1"], ["Componentization via Services", "Composants via services", "مكوّنات عبر خدمات <bdi dir=\"ltr\">(Composants via services)</bdi>"], ["Independently replaceable and upgradeable services over the network.", "Services remplaçables et déployables indépendamment.", "خدمات تتبدّل وتتنشر وحدها عبر الشبكة."]],
      [["2", "2", "2"], ["Organized around Business Capabilities", "Organisés par capacités métier", "مرتّبة حسب مجالات العمل <bdi dir=\"ltr\">(capacités métier)</bdi>"], ["Cross-functional teams (UI + API + DB) per domain (Conway's Law).", "Équipes pluridisciplinaires par domaine (Loi de Conway).", "فرق متكاملة لكل مجال عمل."]],
      [["3", "3", "3"], ["Products not Projects", "Produits, pas Projets", "منتجات موش مشاريع <bdi dir=\"ltr\">(Produits, pas Projets)</bdi>"], ["'You build it, you run it' -- the team owns the service in production.", "L'équipe construit et exploite son service en production.", "الفريق يبني الخدمة ويشغّلها في الإنتاج."]],
      [["4", "4", "4"], ["Smart Endpoints and Dumb Pipes", "Extrémités intelligentes, canaux stupides", "أطراف ذكية وقنوات بسيطة <bdi dir=\"ltr\">(Smart Endpoints and Dumb Pipes)</bdi>"], ["Logic lives in services, not in a bloated central ESB.", "La logique est dans les services, pas dans un ESB lourd.", "المنطق في الخدمات، والربط يبقى خفيف بلا ESB ثقيل."]],
      [["5", "5", "5"], ["Decentralized Governance", "Gouvernance décentralisée", "حوكمة لامركزية <bdi dir=\"ltr\">(Gouvernance décentralisée)</bdi>"], ["Right tool/language for each service instead of one rigid stack.", "Chaque service choisit la technologie adaptée.", "كل خدمة تختار التكنولوجيا اللي تصلحلها."]],
      [["6", "6", "6"], ["Decentralized Data Management", "Données décentralisées", "إدارة بيانات لامركزية <bdi dir=\"ltr\">(Données décentralisées)</bdi>"], ["Database-per-service; no shared tables across services.", "Une base par service ; pas de tables partagées.", "قاعدة بيانات لكل خدمة ومنع مشاركة الجداول."]],
      [["7", "7", "7"], ["Infrastructure Automation", "Automatisation de l'infrastructure", "أتمتة البنية التحتية <bdi dir=\"ltr\">(Automatisation de l'infrastructure)</bdi>"], ["CI/CD, containers, automated tests and deployments.", "CI/CD, conteneurs, tests et déploiements automatisés.", "اختبار ونشر أوتوماتيكي بالحاويات <bdi dir=\"ltr\">(conteneurs)</bdi>."]],
      [["8", "8", "8"], ["Design for Failure", "Conception pour la panne", "التصميم للأعطال <bdi dir=\"ltr\">(Design for Failure)</bdi>"], ["Assume any remote call can fail; isolate faults and monitor.", "Tout appel réseau peut échouer : tolérance aux pannes.", "نفترض أي خدمة تنجّم تطيح ونعزل العطل."]],
      [["9", "9", "9"], ["Evolutionary Design", "Conception évolutive", "تصميم تطوّري <bdi dir=\"ltr\">(Conception évolutive)</bdi>"], ["Small services can be rewritten or retired cleanly.", "Des petits services faciles à faire évoluer ou remplacer.", "خدمات صغيرة ساهلة في التطوير ولا الاستبدال."]]
    ], ["Martin Fowler's 9 defining traits from cours-Microservices.", "Les 9 traits de Martin Fowler (cours-Microservices).", "الخصائص التسعة من درس الخدمات المصغّرة <bdi dir=\"ltr\">(microservices)</bdi>."]),
    {
      t: "slide",
      src: "assets/img/cours/arch/msc/p011_1.webp",
      ref: "cours-Microservices · Slide 11",
      caption: { en: "Products, not projects: the team keeps the service during its whole life.",
        fr: "Des produits, pas des projets : l'équipe garde le service pendant toute sa vie.",
        aeb: "منتوجات موش مشاريع: الفريق يبقى مسؤول على الخدمة طول حياتها." }
    },
    C("intuition", ["Every line between boxes is now a network call", "Chaque trait entre boîtes devient un appel réseau", "كل خطّ بين خدمتين ولّى اتصال شبكة"], ["In a monolith, calling `inventory.reserve()` takes nanoseconds in memory and shares an ACID transaction. In microservices, that call crosses a network: it adds milliseconds of latency, can time out, and cannot join a single local DB transaction. That is the 'microservices tax'.", "Dans un monolithe, un appel coûte quelques nanosecondes en mémoire avec transaction ACID. En microservices, c'est un appel réseau : latence, pannes, pas de transaction locale unique.", "في المونوليث <bdi dir=\"ltr\">(monolithe)</bdi> النداء يصير في الذاكرة في نانوثانية، أمّا في الخدمات المصغّرة <bdi dir=\"ltr\">(microservices)</bdi> يتعدّى عبر الشبكة وفيه تأخير واحتمال عطل."]),
    SV('<svg viewBox="0 0 560 165" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor"><rect x="10" y="55" width="95" height="50" rx="8" fill="#2F669022" stroke="#2F6690"/><text x="22" y="84">Clients</text><rect x="145" y="45" width="115" height="70" rx="8" fill="#E69F0022" stroke="#E69F00"/><text x="160" y="74">API Gateway</text><text x="155" y="94">(Auth, Route)</text><rect x="315" y="10" width="110" height="40" rx="8" fill="#009E7322" stroke="#009E73"/><text x="330" y="34">Orders MS</text><rect x="460" y="14" width="85" height="32" rx="14" fill="#56B4E922" stroke="#2F6690"/><text x="475" y="34">Orders DB</text><rect x="315" y="62" width="110" height="40" rx="8" fill="#009E7322" stroke="#009E73"/><text x="328" y="86">Payment MS</text><rect x="460" y="66" width="85" height="32" rx="14" fill="#56B4E922" stroke="#2F6690"/><text x="476" y="86">Pay DB</text><rect x="315" y="114" width="110" height="40" rx="8" fill="#009E7322" stroke="#009E73"/><text x="332" y="138">Stock MS</text><rect x="460" y="118" width="85" height="32" rx="14" fill="#56B4E922" stroke="#2F6690"/><text x="474" y="138">Stock DB</text></g><g stroke="#2F6690" stroke-width="1.6" fill="none"><path class="flow" d="M105 80 L145 80"/><path class="flow" d="M260 65 L315 30"/><path class="flow" d="M260 80 L315 82"/><path class="flow" d="M260 95 L315 134"/><path d="M425 30 L460 30"/><path d="M425 82 L460 82"/><path d="M425 134 L460 134"/></g></svg>', ["Microservices architecture: API Gateway front door + isolated services with database-per-service.", "Architecture microservices : API Gateway + services isolés avec base de données par service.", "بوابة API Gateway في الواجهة وكل خدمة عندها قاعدتها الخاصة."]),
    C("example", ["Worked example: why shared DB breaks microservices", "Exemple : pourquoi une BDD partagée casse les microservices", "مثال: علاش قاعدة بيانات مشتركة تفسد الخدمات المصغّرة"], ["If `Orders` and `Billing` both query the same `orders_table`, renaming a column in `Orders` immediately crashes `Billing` in production -- destroying independent deployment. Instead, `Orders` owns its DB and exposes a versioned API or domain events.", "Si `Orders` et `Billing` lisent la même table SQL, renommer une colonne casse `Billing` : plus de déploiement indépendant. Chaque service possède sa base et communique par API ou événements.", "كان خدمتين يقرأو من نفس الجدول، أي تغيير في عمود يكسر الخدمة الأخرى وتضيع الاستقلالية."]),
    Q(["Quick check: Microservices foundations", "Vérification rapide : Microservices", "تثبّت بسرعة: الخدمات المصغّرة"], [
      { q: ["What does 'Smart Endpoints and Dumb Pipes' mean?", "Que signifie « Extrémités intelligentes et canaux stupides » ?", "شنوّة معناه أطراف ذكية وقنوات بسيطة؟"],
        o: [["Business logic stays inside microservices while communication pipes stay lightweight (HTTP/REST or simple brokers), avoiding a heavy central ESB", "La logique métier reste dans les services et le transport reste léger (HTTP ou broker simple), sans ESB central lourd", "المنطق المهني يبقى في الخدمات والوسيط يبقى خفيف بلا ESB معقّد"], ["Microservices should have no business logic", "Les microservices n'ont aucune logique", "الخدمات ما فيهاش منطق"], ["All business rules go inside SQL triggers", "Toutes les règles vont dans des triggers SQL", "القواعد الكل في قاعدة البيانات"]],
        a: 0, w: [OK, ["Endpoints ARE the smart microservices.", "Les extrémités SONT les microservices intelligents.", "الأطراف هي الخدمات الذكية."], ["That centralizes logic in the DB, opposite of microservices.", "Cela centralise la logique en BDD.", "هذاك يرجّعنا للمركزية."]],
        e: ["Unlike SOA with a heavy ESB performing orchestration/transformations, microservices keep pipes dumb.", "Contrairement à une SOA centrée sur un ESB lourd, les microservices gardent des canaux simples.", "عكس ESB الثقيل، القنوات تنقل الرسائل برك والذكاء في الخدمات."] },
      { tf: false, q: ["In a true microservices architecture, all services should directly read and write the same relational database tables.", "Dans une vraie architecture microservices, tous les services lisent et écrivent directement dans les mêmes tables.", "في الخدمات المصغّرة، الخدمات الكل لازم يكتبو ويقرأو مباشرة من نفس الجداول."],
        e: ["Decentralized data management (database-per-service) is essential for loose coupling and independent deployments.", "La gestion décentralisée des données (une BDD par service) garantit le découplage.", "كل خدمة لازم تملك بياناتها وحدها باش تبقى مستقلة."] }
    ])
  ]);

  /* ---------- p03 lesson: Resilience & Circuit Breaker ---------- */
  pg("p03", ["Preventing cascading failures: Circuit Breaker, Bulkhead, Timeout, Retry and Fallback", "Éviter les pannes en cascade : Circuit Breaker, Bulkhead, Timeout, Retry et Fallback", "منع الانهيار المتسلسل <bdi dir=\"ltr\">(pannes en cascade)</bdi>: قاطع الدارة <bdi dir=\"ltr\">(Circuit Breaker)</bdi> والعزل <bdi dir=\"ltr\">(Bulkhead)</bdi> والمهلة <bdi dir=\"ltr\">(Timeout)</bdi>"], [
    H(["1. Design for Failure: the 5 Resilience Patterns", "1. Design for Failure : les 5 patrons de résilience", "1. أنماط المرونة الخمسة"]),
    P(["When a downstream service hangs, naive retries make things worse (a 'retry storm'). Five patterns work together to contain faults:", "Quand un service aval bloque, réessayer naïvement aggrave la panne (« retry storm »). Cinq patrons protègent le système :", "كي خدمة تطيح، إعادة المحاولة <bdi dir=\"ltr\">(Retry)</bdi> العشوائية تزيد تغرّقها. خمسة أنماط <bdi dir=\"ltr\">(patrons)</bdi> يحميو النظام:"]),
    LI([
      ["Timeout: never wait forever on a network socket; bound every call.", "Timeout : ne jamais attendre indéfiniment sur un appel réseau.", "المهلة الزمنية <bdi dir=\"ltr\">(Timeout)</bdi>: ما تستنّاش للأبد على اتصال شبكة."],
      ["Retry with Exponential Backoff + Jitter: retry transient glitches with growing random delays so clients do not synchronize into a thundering herd.", "Retry avec backoff exponentiel + jitter : espacer aléatoirement les essais pour éviter d'écraser le service.", "إعادة المحاولة <bdi dir=\"ltr\">(Retry)</bdi> بانتظار متصاعد <bdi dir=\"ltr\">(backoff exponentiel)</bdi> وعشوائي <bdi dir=\"ltr\">(jitter)</bdi> باش ما نهجموش على الخدمة مع بعضنا."],
      ["<dfn data-g=\"circuit_breaker\">Circuit Breaker</dfn>: monitors failures and trips OPEN to fail fast when a downstream service is sick.", "<dfn data-g=\"circuit_breaker\">Circuit Breaker</dfn> : surveille les échecs et ouvre le circuit (échec rapide) si le service aval échoue.", "قاطع الدارة <bdi dir=\"ltr\">(Circuit Breaker)</bdi>: يراقب الأعطال ويقصّ النداءات بسرعة كي تفوت العتبة."],
      ["Bulkhead (ship compartments): isolate thread pools / connections per downstream service so one slow service cannot exhaust threads used by healthy services.", "Bulkhead (cloisons étanches) : isoler les pools de threads par service aval pour éviter la contamination.", "العزل Bulkhead: كل خدمة عندها حصّتها من المسارات باش عطل ما يغرّقش البقية."],
      ["Fallback: return a graceful degraded answer (cached catalog, default recommendation) when the breaker is open.", "Fallback : renvoyer une réponse dégradée propre (cache, valeur par défaut) quand le circuit est ouvert.", "البديل Fallback: نرجّعو جواب احتياطي من الـ Cache وقت اللي القاطع مفتوح."]
    ]),
    SL("assets/img/cours/arch/msc/p016_1.webp", "cours-Microservices · Slide 16", ["Design for Failure: tolerating service failures gracefully.", "Design for Failure : tolérer les pannes de services proprement.", "التصميم للأعطال <bdi dir=\"ltr\">(Design for Failure)</bdi> من درس الخدمات المصغّرة <bdi dir=\"ltr\">(microservices)</bdi>."]),
    {
      t: "slide",
      src: "assets/img/cours/arch/tac/p017_1.webp",
      ref: "Leçon 3-1 Architectural Tactics · Slide 17",
      caption: { en: "The fault detection tactics of the course: ping/echo, heartbeat, system monitor, voting, exception detection.",
        fr: "Les tactiques de détection de fautes du cours : ping/echo, heartbeat, moniteur système, vote, détection d'exceptions.",
        aeb: "تكتيكات كشف الأعطال <bdi dir=\"ltr\">(détection de fautes)</bdi> في الدرس: <bdi dir=\"ltr\">ping/echo</bdi>، <bdi dir=\"ltr\">heartbeat</bdi>، مراقب النظام <bdi dir=\"ltr\">(moniteur système)</bdi>، التصويت <bdi dir=\"ltr\">(vote)</bdi>، وكشف الاستثناءات <bdi dir=\"ltr\">(détection d'exceptions)</bdi>." }
    },
    H(["2. The Circuit Breaker State Machine", "2. La machine à états du Circuit Breaker", "2. آلة حالات قاطع الدارة"]),
    SV('<svg viewBox="0 0 560 175" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor"><rect x="20" y="45" width="125" height="58" rx="10" fill="#009E7322" stroke="#009E73" stroke-width="2"/><text x="55" y="70">CLOSED</text><text x="34" y="89">Normal traffic</text><rect x="218" y="45" width="125" height="58" rx="10" fill="#D55E0022" stroke="#D55E00" stroke-width="2"/><text x="260" y="70">OPEN</text><text x="230" y="89">Fail-fast + fallback</text><rect x="415" y="45" width="125" height="58" rx="10" fill="#E69F0022" stroke="#E69F00" stroke-width="2"/><text x="440" y="70">HALF-OPEN</text><text x="430" y="89">Test probe calls</text></g><g stroke="currentColor" stroke-width="1.8" fill="none"><path class="flow" d="M145 74 L218 74"/><path class="flow" d="M343 74 L415 74"/><path class="flow" d="M477 103 C400 168 160 168 82 103"/><path stroke="#D55E00" stroke-dasharray="4 3" d="M477 45 C420 6 330 6 280 45"/></g><g font-size="11" fill="currentColor"><text x="150" y="65">fails &gt;= N</text><text x="352" y="65">timeout T</text><text x="245" y="158">probe succeeds -> close</text><text x="348" y="18" fill="#D55E00">probe fails -> re-open</text></g></svg>', ["Circuit Breaker state machine: Closed -> Open -> Half-Open -> Closed (or back to Open).", "Machine à états du Circuit Breaker : Closed -> Open -> Half-Open -> Closed (ou retour Open).", "مخطّط حالات <bdi dir=\"ltr\">(machine à états)</bdi> قاطع الدارة <bdi dir=\"ltr\">(Circuit Breaker)</bdi>: مغلق <bdi dir=\"ltr\">(Closed)</bdi>، مفتوح <bdi dir=\"ltr\">(Open)</bdi>، ونصف مفتوح <bdi dir=\"ltr\">(Half-Open)</bdi>."]),
    C("intuition", ["Like the electrical breaker in your apartment", "Comme le disjoncteur électrique chez toi", "كيف قاطع الضو في الدار"], ["When a toaster short-circuits, the breaker trips OPEN immediately to protect the wiring of the whole house. You wait a moment, fix the toaster, flip the switch halfway to test (Half-Open): if it holds, power stays on (Closed); if it sparks again, it trips straight back to OPEN.", "Lors d'un court-circuit, le disjoncteur coupe immédiatement pour protéger toute la maison. En informatique, il protège les threads et évite la panne en cascade.", "كيف يصير تماس كهربائي القاطع يقصّ في الحين باش يحمي الدار الكل، ومن بعد تجرّب ترجّعو: كان لاباس يكمل، وإلّا يعاود يقصّ."]),
    C("example", ["Worked example: Exam 2025 Q22 connection", "Exemple : lien avec l'Examen 2025 Q22", "مثال: علاقتو بسؤال 22 في امتحان 2025"], ["In the 2025 RT5 exam (Q22), students were asked which architectural tactic is crucial for robustness in a Service Mesh / Event Mesh. Answer: introducing a Circuit Breaker on inter-service calls to rapidly detect failures and isolate the failing service from the rest of the system!", "À l'examen RT5 2025 (Q22), la tactique cruciale pour la robustesse d'un Service Mesh est bien d'introduire un Circuit Breaker pour détecter rapidement les défaillances et isoler le service en panne.", "في امتحان 2025 سؤال 22، الجواب الصحيح للتكتيك الأساسي لصلابة الشبكة هو قاطع الدارة Circuit Breaker لعزل الخدمة الطايحة."]),
    Q(["Quick check: Resilience patterns", "Vérification rapide : Résilience", "تثبّت بسرعة: أنماط المرونة"], [
      { q: ["In the OPEN state of a Circuit Breaker, what happens to incoming requests?", "Dans l'état OPEN d'un Circuit Breaker, qu'arrive-t-il aux requêtes entrantes ?", "وقت اللي قاطع الدارة يكون في حالة OPEN، شنوّة يصير للطلبات؟"],
        o: [["They fail fast immediately (or execute a fallback) without calling the failing service", "Elles échouent rapidement (ou exécutent un fallback) sans appeler le service en panne", "تتقصّ بسرعة ولا ترجّع بديل من غير ما تنادي الخدمة الطايحة"], ["They retry 100 times in a tight loop", "Elles réessaient 100 fois en boucle", "تعاود تحاول 100 مرّة"], ["They reboot the database", "Elles redémarrent la base", "تعاود تشغّل القاعدة"]],
        a: 0, w: [OK, ["That would cause a retry storm.", "Cela provoquerait une tempête de retries.", "هذاك يزيد يغرّق الخدمة."], ["Circuit breakers operate at the caller/proxy level, not DB admin.", "Le disjoncteur agit côté appelant/proxy.", "القاطع يخدم في جهة النداء موش القاعدة."]],
        e: ["Failing fast frees threads immediately and gives the sick service breathing room to recover.", "L'échec rapide libère les threads et laisse au service le temps de récupérer.", "القطع السريع يحرّر المسارات ويعطي الخدمة وقت تتعافى."] },
      { q: ["What happens in the HALF-OPEN state if the test probe request FAILS?", "Que se passe-t-il dans l'état HALF-OPEN si la requête sonde ÉCHOUE ?", "في حالة HALF-OPEN، كان طلب التجربة يفشل شنوّة يصير؟"],
        o: [["The breaker immediately returns to OPEN and resets the timeout", "Le circuit repasse immédiatement en OPEN et réinitialise le délai", "القاطع يرجع في الحين لحالة OPEN ويعاود المهلة"], ["The breaker switches to CLOSED", "Le circuit passe en CLOSED", "يرجع لحالة CLOSED"], ["The breaker shuts down permanently", "Le circuit s'arrête définitivement", "يوقف للأبد"]],
        a: 0, w: [OK, ["It only closes when the probe(s) succeed.", "Il ne se ferme que si les sondes réussissent.", "ما يتسكّرش كان كي تنجح التجربة."], ["It will probe again after the next timeout.", "Il retentera après le délai suivant.", "يعاود يجرّب بعد المهلة الجاية."]],
        e: ["A failed probe confirms the remote service is still unhealthy, so the breaker trips right back to OPEN.", "Une sonde en échec confirme que la panne dure : retour immédiat en OPEN.", "فشل التجربة معناه الخدمة مازالت طايحة فيرجع مفتوح."] }
    ])
  ]);

  /* ---------- p04 lesson: Reactive Manifesto, EDA vs Message-Driven & Backpressure ---------- */
  pg("p04", ["Responsive, Resilient, Elastic, Message-Driven -- and controlling flow with Backpressure", "Réactif, Résilient, Élastique, Orienté Messages -- et contrôle de flux par Backpressure", "البيان التفاعلي، المتزامن مقابل الأحداث والضغط العكسي <bdi dir=\"ltr\">(Backpressure)</bdi>"], [
    {
      t: "svg",
      svg: { en: "<svg viewBox=\"0 0 720 300\" width=\"720\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><rect x=\"230\" y=\"14\" width=\"260\" height=\"56\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"360\" y=\"38\" text-anchor=\"middle\" font-weight=\"700\">Responsive</text><text x=\"360\" y=\"56\" text-anchor=\"middle\">answers in time</text><rect x=\"60\" y=\"122\" width=\"240\" height=\"56\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"180\" y=\"146\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"13\">Elastic</text><text x=\"180\" y=\"164\" text-anchor=\"middle\" font-size=\"13\">adds or removes instances</text><rect x=\"420\" y=\"122\" width=\"240\" height=\"56\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"540\" y=\"146\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"13\">Resilient</text><text x=\"540\" y=\"164\" text-anchor=\"middle\" font-size=\"13\">survives failures</text><rect x=\"130\" y=\"230\" width=\"460\" height=\"56\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"360\" y=\"254\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"13\">Message-Driven</text><text x=\"360\" y=\"272\" text-anchor=\"middle\" font-size=\"13\">asynchronous messages + backpressure</text><line x1=\"200\" y1=\"120\" x2=\"290.9\" y2=\"78.2\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"300,74 288.8,73.6 293,82.7\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"520\" y1=\"120\" x2=\"429.1\" y2=\"78.2\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"420,74 427,82.7 431.2,73.6\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"210\" y1=\"228\" x2=\"189.8\" y2=\"190.8\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"185,182 185.4,193.2 194.2,188.4\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"510\" y1=\"228\" x2=\"530.2\" y2=\"190.8\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"535,182 525.8,188.4 534.6,193.2\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"360\" y1=\"228\" x2=\"360\" y2=\"84\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"360,74 355,84 365,84\" fill=\"#7a869a\" stroke=\"#7a869a\"/></g></svg>",
        fr: "<svg viewBox=\"0 0 720 300\" width=\"720\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><rect x=\"230\" y=\"14\" width=\"260\" height=\"56\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"360\" y=\"38\" text-anchor=\"middle\" font-weight=\"700\">Responsive</text><text x=\"360\" y=\"56\" text-anchor=\"middle\">répond à temps</text><rect x=\"60\" y=\"122\" width=\"240\" height=\"56\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"180\" y=\"146\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"13\">Elastic</text><text x=\"180\" y=\"164\" text-anchor=\"middle\" font-size=\"13\">ajoute ou retire des instances</text><rect x=\"420\" y=\"122\" width=\"240\" height=\"56\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"540\" y=\"146\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"13\">Resilient</text><text x=\"540\" y=\"164\" text-anchor=\"middle\" font-size=\"13\">survit aux pannes</text><rect x=\"130\" y=\"230\" width=\"460\" height=\"56\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"360\" y=\"254\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"13\">Message-Driven</text><text x=\"360\" y=\"272\" text-anchor=\"middle\" font-size=\"13\">messages asynchrones + backpressure</text><line x1=\"200\" y1=\"120\" x2=\"290.9\" y2=\"78.2\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"300,74 288.8,73.6 293,82.7\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"520\" y1=\"120\" x2=\"429.1\" y2=\"78.2\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"420,74 427,82.7 431.2,73.6\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"210\" y1=\"228\" x2=\"189.8\" y2=\"190.8\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"185,182 185.4,193.2 194.2,188.4\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"510\" y1=\"228\" x2=\"530.2\" y2=\"190.8\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"535,182 525.8,188.4 534.6,193.2\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"360\" y1=\"228\" x2=\"360\" y2=\"84\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"360,74 355,84 365,84\" fill=\"#7a869a\" stroke=\"#7a869a\"/></g></svg>",
        aeb: "<svg viewBox=\"0 0 720 300\" width=\"720\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><rect x=\"230\" y=\"14\" width=\"260\" height=\"56\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"360\" y=\"38\" text-anchor=\"middle\" font-weight=\"700\">سريع الاستجابة</text><text x=\"360\" y=\"56\" text-anchor=\"middle\" direction=\"rtl\">يجاوب في الوقت</text><rect x=\"60\" y=\"122\" width=\"240\" height=\"56\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"180\" y=\"146\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"13\">مرن</text><text x=\"180\" y=\"164\" text-anchor=\"middle\" font-size=\"13\" direction=\"rtl\">يزيد وينقّص النسخ</text><rect x=\"420\" y=\"122\" width=\"240\" height=\"56\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"540\" y=\"146\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"13\">صامد</text><text x=\"540\" y=\"164\" text-anchor=\"middle\" font-size=\"13\" direction=\"rtl\">يقاوم الأعطال</text><rect x=\"130\" y=\"230\" width=\"460\" height=\"56\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"360\" y=\"254\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"13\">مبني على الرسائل</text><text x=\"360\" y=\"272\" text-anchor=\"middle\" font-size=\"13\" direction=\"rtl\">رسائل غير متزامنة مع ضغط عكسي</text><line x1=\"200\" y1=\"120\" x2=\"290.9\" y2=\"78.2\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"300,74 288.8,73.6 293,82.7\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"520\" y1=\"120\" x2=\"429.1\" y2=\"78.2\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"420,74 427,82.7 431.2,73.6\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"210\" y1=\"228\" x2=\"189.8\" y2=\"190.8\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"185,182 185.4,193.2 194.2,188.4\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"510\" y1=\"228\" x2=\"530.2\" y2=\"190.8\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"535,182 525.8,188.4 534.6,193.2\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"360\" y1=\"228\" x2=\"360\" y2=\"84\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"360,74 355,84 365,84\" fill=\"#7a869a\" stroke=\"#7a869a\"/></g></svg>" },
      caption: { en: "The four properties of a reactive system: messages at the base, elasticity and resilience built on them, responsiveness as the goal.",
        fr: "Les quatre propriétés d'un système réactif : les messages à la base, élasticité et résilience construites dessus, la réactivité comme but.",
        aeb: "الخاصيات الأربعة متاع نظام تفاعلي <bdi dir=\"ltr\">(système réactif)</bdi>: الرسائل في الأساس، فوقهم المرونة <bdi dir=\"ltr\">(élasticité)</bdi> والصمود <bdi dir=\"ltr\">(résilience)</bdi>، والهدف هو سرعة الاستجابة <bdi dir=\"ltr\">(réactivité)</bdi>." }
    },
    H(["1. The 4 Pillars of the Reactive Manifesto", "1. Les 4 piliers du Manifeste Réactif", "1. ركائز البيان التفاعلي الأربعة"]),
    P(["A Reactive System combines four properties: Responsive (timely replies), Resilient (stays responsive despite failures via replication/isolation/delegation), Elastic (stays responsive under varying workload by scaling up/down), and Message-Driven (asynchronous message passing establishes loose coupling, isolation, and non-blocking <dfn data-g=\"backpressure\">Backpressure</dfn>).", "Un système réactif repose sur 4 piliers : Réactif (Responsive), Résilient (reste disponible malgré les pannes), Élastique (s'adapte à la charge) et Orienté Messages (messagerie asynchrone assurant découplage et <dfn data-g=\"backpressure\">Backpressure</dfn>).", "النظام التفاعلي <bdi dir=\"ltr\">(système réactif)</bdi> مبني على أربعة ركائز: سريع الاستجابة <bdi dir=\"ltr\">(Responsive)</bdi>، مرن قدّام الأعطال <bdi dir=\"ltr\">(Résilient)</bdi>، قابل للتوسّع حسب الضغط <bdi dir=\"ltr\">(Élastique)</bdi>، ومبني على الرسائل <bdi dir=\"ltr\">(Orienté Messages)</bdi> غير المتزامنة مع الضغط العكسي <bdi dir=\"ltr\">(Backpressure)</bdi>."]),
    {
      t: "slide",
      src: "assets/img/cours/arch/ms1/p001_1.webp",
      ref: "Microservices-1 · Slide 1",
      caption: { en: "Monolith against microservices: the same four functions, together in one building or spread over small services that must talk to each other.",
        fr: "Monolithe contre microservices : les mêmes quatre fonctions, dans un seul bâtiment ou réparties dans de petits services qui doivent se parler.",
        aeb: "مونوليث ضدّ خدمات مصغّرة <bdi dir=\"ltr\">(microservices)</bdi>: نفس الأربعة وظائف، يا في بناية وحدة يا موزّعين على خدمات صغار لازم يحكيو مع بعضهم." }
    },
    H(["2. Event-Driven (EDA) vs Message-Driven (Lightbend / Cours-ApresDS)", "2. Event-Driven vs Message-Driven (Cours-ApresDS)", "2. الفرق بين المبني على الأحداث والمبني على الرسائل"]),
    P(["The course notes (`Cours-ApresDS.txt`) highlight a subtle distinction from Lightbend/Akka: in <dfn data-g=\"eda\">Event-Driven Architecture</dfn>, a producer emits a fact ('OrderCreated') to a broker without knowing who (if anyone) listens -- zero address coupling. In Message-Driven systems, a sender addresses a specific recipient (or mailbox/actor) with a command/message ('ChargeCard'), which enables point-to-point supervision and explicit Backpressure.", "Le cours (`Cours-ApresDS.txt`) distingue deux notions : en Event-Driven, le producteur publie un fait (« OrderCreated ») sans connaître les consommateurs ; en Message-Driven, un message a un destinataire précis (ex. acteur/file), ce qui facilite supervision et contrôle de flux.", "الدرس يفرّق بين الزوز: في Event-Driven المنتج يبعث حدث واقع من غير ما يعرف شكون يسمع، وفي Message-Driven الرسالة موجهة لمستقبل محدّد وهكّا تسهل المراقبة والضغط العكسي."]),
    {
      t: "slide",
      src: "assets/img/cours/arch/ms1/p012_1.webp",
      ref: "Microservices-1 · Slide 12",
      caption: { en: "Course quiz: what must stay dumb is the connections, not the endpoints. A broker carries messages, it does not decide.",
        fr: "Quiz du cours : ce qui doit rester « stupide », ce sont les connexions, pas les extrémités. Un broker transporte, il ne décide pas.",
        aeb: "كويز الدرس: اللي لازم يبقى بسيط هي الوصلات موش الأطراف. الـ <bdi dir=\"ltr\">broker</bdi> يوصّل الرسائل وما يقرّرش." }
    },
    TB([["Dimension", "Dimension", "البعد"], ["Synchronous REST", "REST synchrone", "المتزامن REST"], ["Asynchronous EDA (Broker)", "EDA asynchrone (Broker)", "غير المتزامن EDA"]], [
      [["Temporal coupling", "Couplage temporel", "الترابط الزمني <bdi dir=\"ltr\">(couplage temporel)</bdi>"], ["High: caller blocks until callee responds.", "Fort : l'appelant bloque en attendant.", "قوي: الطالب يقف يستنّى الجواب."], ["Decoupled: events wait safely in the broker.", "Découplé : les événements attendent dans le broker.", "مفصول <bdi dir=\"ltr\">(découplé)</bdi>: الأحداث تستنّى في الوسيط <bdi dir=\"ltr\">(broker)</bdi>."]],
      [["30s Payment outage", "Panne Paiement 30s", "عطل الخلاص 30 ث"], ["All incoming orders fail!", "Toutes les commandes échouent !", "الطلبات الكل تفشل!"], ["Orders accepted; Payment catches up on return.", "Commandes acceptées ; Paiement rattrape au retour.", "الطلبات تتقبل والخلاص يكمل كي يرجع."]],
      [["Consistency", "Cohérence", "التناسق <bdi dir=\"ltr\">(cohérence)</bdi>"], ["Immediate.", "Immédiate.", "فوري."], ["Eventual consistency (+ duplicate/ordering handling).", "Cohérence à terme (+ doublons/ordre).", "تناسق مؤجّل <bdi dir=\"ltr\">(cohérence à terme)</bdi> مع معالجة التكرار والترتيب."]]
    ], ["Sync REST vs Event-Driven Architecture tradeoff.", "Compromis REST synchrone vs Event-Driven.", "مقارنة المتزامن REST بـ EDA."]),
    C("intuition", ["What is Backpressure?", "Qu'est-ce que le Backpressure ?", "شنوّة الضغط العكسي Backpressure؟"], ["Imagine a baker (Producer) putting 90 baguettes/min onto a conveyor belt while the cashier (Consumer) can only bag 40/min. Without Backpressure, baguettes pile up and spill onto the floor (OutOfMemory crash). With Backpressure (Reactive Streams `request(n)`), the cashier tells the baker 'send me at most 40/min'!", "Imagine un boulanger (90/min) et un caissier (40/min). Sans Backpressure, le tapis déborde (crash mémoire). Avec Backpressure, le consommateur demande explicitement combien il peut traiter (`request(n)`).", "تخيّل خبّاز يحطّ 90 خبزة في الدقيقة والكيسيي يلحق يعبّي 40 برك. بلا ضغط عكسي <bdi dir=\"ltr\">(Backpressure)</bdi> الدنيا تتكدّس وتفيض؛ بالضغط العكسي المستهلك يقلّو ابعثلي قدّ ما نجم نعالج برك."]),
    SV('<svg viewBox="0 0 560 140" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor"><rect x="15" y="42" width="115" height="52" rx="8" fill="#2F669022" stroke="#2F6690"/><text x="30" y="65">Producer</text><text x="30" y="83">Orders MS</text><rect x="200" y="35" width="150" height="66" rx="8" fill="#E69F0022" stroke="#E69F00"/><text x="220" y="62">Event Broker</text><text x="218" y="82">(Kafka / RabbitMQ)</text><rect x="420" y="42" width="125" height="52" rx="8" fill="#009E7322" stroke="#009E73"/><text x="435" y="65">Consumer</text><text x="435" y="83">Payment MS</text></g><g stroke="#2F6690" stroke-width="2" fill="none"><path class="flow" d="M130 62 L200 62"/><path class="flow" d="M350 62 L420 62"/><path stroke="#D55E00" stroke-dasharray="5 3" d="M420 82 L350 82"/><path stroke="#D55E00" stroke-dasharray="5 3" d="M200 82 L130 82"/></g><g font-size="11" fill="currentColor"><text x="135" y="54">events</text><text x="360" y="54">deliver</text><text x="202" y="122" fill="#D55E00">Backpressure signal: slow down / request(n)</text></g></svg>', ["Events flow forward through the broker; Backpressure signals flow backward to prevent buffer overflow.", "Les événements avancent ; le signal de Backpressure remonte pour empêcher la saturation.", "الأحداث تمشي للقدّام وإشارة الضغط العكسي <bdi dir=\"ltr\">(Backpressure)</bdi> ترجع للتالي باش تمنع الامتلاء."]),
    C("example", ["Worked example: 30s outage math", "Exemple chiffré : panne de 30 secondes", "مثال رقمي: عطل 30 ثانية"], ["Producer emits 40 orders/s; Payment capacity is 60 orders/s; Payment goes down for 30 s. Under Sync REST: 40 x 30 = 1200 orders fail! Under EDA: 1200 events wait in the broker (buffer 1500 -> 0 overflow). When Payment returns, net drain rate is 60 - 40 = 20 orders/s, so the backlog clears in 1200 / 20 = 60 seconds with 0 lost orders.", "Producteur = 40 cmd/s, Paiement = 60 cmd/s, panne 30 s. En REST synchrone : 1200 commandes perdues ! En EDA : 1200 événements tamponnés ; au retour, rattrapage à 60 - 40 = 20 cmd/s -> file vidée en 60 s, 0 perte.", "في المتزامن يضيعو 40 ضرب 30 = 1200 طلب. في EDA يتخبّاو في الوسيط، وكي يرجع الخلاص يفرّغهم بمعدّل 60 - 40 = 20 في الثانية، يعني في 60 ثانية يرجع كل شي عادي بـ 0 خسارة."]),
    Q(["Quick check: Reactive & EDA", "Vérification rapide : Réactif et EDA", "تثبّت بسرعة: التفاعلي و EDA"], [
      { q: ["What is the main price paid when switching from synchronous REST to asynchronous EDA?", "Quel est le coût principal du passage de REST synchrone à EDA asynchrone ?", "شنوّة الثمن الرئيسي اللي ندفعه كي نبدّلو من REST المتزامن لـ EDA؟"],
        o: [["Eventual consistency (plus handling duplicate events, ordering, and distributed tracing)", "Cohérence à terme (plus gestion des doublons, de l'ordre et traçabilité)", "التناسق المؤجّل ومعالجة التكرار والترتيب"], ["Higher temporal coupling", "Couplage temporel plus fort", "ترابط زمني أقوى"], ["Elimination of all brokers", "Suppression de tout broker", "حذف كل الوسطاء"]],
        a: 0, w: [OK, ["EDA removes temporal coupling.", "EDA supprime le couplage temporel.", "بالعكس EDA ينحّي الترابط الزمني."], ["EDA relies on a broker.", "EDA repose sur un broker.", "EDA يعتمد على وسيط."]],
        e: ["You gain resilience and decoupling, and accept eventual consistency.", "On gagne résilience et découplage au prix de la cohérence à terme.", "تربح المرونة والفصل الزمني وتقبل بالتناسق المؤجّل."] },
      { tf: true, q: ["Backpressure prevents a fast producer from overwhelming a slower consumer's memory buffers.", "Le Backpressure empêche un producteur rapide de saturer la mémoire d'un consommateur lent.", "الضغط العكسي يمنع منتج سريع يغرّق ذاكرة مستهلك بطيء."],
        e: ["Backpressure is a core Reactive Streams mechanism for bounded-memory stability.", "Le Backpressure garantit la stabilité à mémoire bornée.", "الضغط العكسي يحافظ على استقرار الذاكرة."] }
    ]),
    {
      t: "h2",
      text: { en: "3. Event, command, pub/sub, streaming: the words of the 2026 exam",
        fr: "3. Événement, commande, pub/sub, streaming : les mots de l'examen 2026",
        aeb: "3. حدث، أمر، <bdi dir=\"ltr\">pub/sub</bdi> و <bdi dir=\"ltr\">streaming</bdi>: كلمات امتحان 2026" }
    },
    {
      t: "p",
      text: { en: "\"The order was paid\" is an event: a fact, already done, that nobody can refuse. \"Charge this card\" is a command: a request sent to one receiver, who can refuse. The sender of a command expects a result; the producer of an event does not know who listens, nor what they will do.",
        fr: "« La commande a été payée » est un événement : un fait, déjà arrivé, que personne ne peut refuser. « Débite cette carte » est une commande : une demande envoyée à un destinataire, qui peut refuser. L'émetteur d'une commande attend un résultat ; le producteur d'un événement ne sait pas qui écoute, ni ce qu'ils feront.",
        aeb: "كي نقولو الطلبية تخلّصت، هذا حدث <bdi dir=\"ltr\">(événement)</bdi>: حاجة صارت وما ينجّم حدّ يرفضها. وكي نقولو اخصم من الكارطة هاذي، هذا أمر <bdi dir=\"ltr\">(commande)</bdi>: طلب ماشي لواحد معيّن وينجّم يرفض. اللي يبعث الأمر يستنّى في نتيجة، أمّا اللي ينشر الحدث ما يعرفش شكون يسمع وشنوّة باش يعمل." }
    },
    {
      t: "table",
      head: [
        { en: "Model", fr: "Modèle", aeb: "النموذج" },
        { en: "What happens to the message", fr: "Ce que devient le message", aeb: "شنوّة يصير في الرسالة" },
        { en: "Can a newcomer read the past?", fr: "Un nouveau venu peut-il lire le passé ?", aeb: "واحد جديد ينجّم يقرا القديم؟" }
      ],
      rows: [
        [
          { en: "Command", fr: "Commande", aeb: "أمر <bdi dir=\"ltr\">(commande)</bdi>" },
          { en: "It goes to one receiver that must act. It can be synchronous or wait in a queue.",
            fr: "Elle va à un destinataire qui doit agir. Elle peut être synchrone ou attendre dans une file.",
            aeb: "يمشي لواحد لازمو يخدم. ينجّم يكون متزامن ولا يستنّى في صفّ <bdi dir=\"ltr\">(file)</bdi>." },
          { en: "No", fr: "Non", aeb: "لا" }
        ],
        [
          { en: "Pub/sub", fr: "Pub/sub", aeb: "نشر واشتراك <bdi dir=\"ltr\">(pub/sub)</bdi>" },
          { en: "The broker sends it to each subscriber, then it is not replayed.",
            fr: "Le broker l'envoie à chaque abonné, puis il n'est plus rejoué.",
            aeb: "الوسيط <bdi dir=\"ltr\">(broker)</bdi> يبعثو لكل مشترك، وبعد ما عادش يتعاود." },
          { en: "No", fr: "Non", aeb: "لا" }
        ],
        [
          { en: "Event streaming", fr: "Event streaming", aeb: "تدفّق أحداث <bdi dir=\"ltr\">(event streaming)</bdi>" },
          { en: "It is written in an ordered log. Each reader advances at its own speed.",
            fr: "Il est écrit dans un journal ordonné. Chaque lecteur avance à son rythme.",
            aeb: "يتكتب في سجلّ <bdi dir=\"ltr\">(journal)</bdi> مرتّب، وكل قارئ يتقدّم بسرعتو." },
          { en: "Yes, from any point of the log", fr: "Oui, depuis n'importe quel point du journal", aeb: "إيه، من أي بلاصة في السجلّ <bdi dir=\"ltr\">(journal)</bdi>" }
        ]
      ],
      caption: { en: "Red Hat article given in the course links (Cours-ApresDS.txt).",
        fr: "Article de Red Hat donné dans les liens du cours (Cours-ApresDS.txt).",
        aeb: "مقال <bdi dir=\"ltr\">Red Hat</bdi> اللي في روابط الدرس." }
    },
    {
      t: "callout",
      kind: "warning",
      title: { en: "Low coupling is not zero coupling", fr: "Couplage faible ne veut pas dire couplage nul", aeb: "ربط ضعيف موش معناها بلا ربط" },
      text: { en: "Events remove the waiting and the need to be online together. Two links stay: <b>semantic</b> (the consumer must understand the format and the meaning of the event) and <b>logical</b> (if the rule behind \"order validated\" changes, the consumer may have to change). The exam asks you to tell the links that stay from those that disappear.",
        fr: "Les événements suppriment l'attente et le besoin d'être en ligne en même temps. Deux liens restent : <b>sémantique</b> (le consommateur doit comprendre le format et le sens de l'événement) et <b>logique</b> (si la règle derrière « commande validée » change, le consommateur devra peut-être changer). L'examen demande de séparer les liens qui restent de ceux qui disparaissent.",
        aeb: "الأحداث تنحّي الاستنّاء والحاجة باش يكونو الزوز خدّامين في نفس الوقت. أمّا يبقاو زوز روابط: <b>في المعنى</b> (المستهلك لازمو يفهم شكل الحدث ومعناه) و <b>في المنطق</b> (كي تتبدّل قاعدة تأكيد الطلبية، ينجّم المستهلك يتبدّل زادة). الامتحان يطلب تفرّق بين الروابط اللي تبقى واللي تمشي." }
    },
    {
      t: "callout",
      kind: "example",
      title: { en: "The passive-aggressive event", fr: "L'événement passif-agressif", aeb: "الحدث اللي مخبّي أمر" },
      text: { en: "The Order service publishes \"StockMustBeReserved\" and is blocked if nobody reserves. This is a command dressed as an event. Martin Fowler calls it a passive-aggressive command. Either send a real command, or publish the fact \"OrderPlaced\" and really accept not knowing what follows.",
        fr: "Le service Commande publie « StockDoitÊtreRéservé » et se bloque si personne ne réserve. C'est une commande déguisée en événement. Martin Fowler parle de « passive-aggressive command ». Soit on envoie une vraie commande, soit on publie le fait « CommandePassée » et on accepte vraiment de ne pas savoir la suite.",
        aeb: "خدمة الطلبيات تنشر حدث معناه لازم الستوك يتحجز، وتتعطّل كان ما حجز حدّ. هذا أمر لابس لبسة حدث. <bdi dir=\"ltr\">Martin Fowler</bdi> يسمّيه <bdi dir=\"ltr\">passive-aggressive command.</bdi> يا إمّا تبعث أمر صحيح، يا إمّا تنشر اللي صار وتقبل بالحق اللي ما تعرفش شنوّة باش يصير بعد." }
    },
    {
      t: "callout",
      kind: "info",
      title: { en: "An event-driven quality scenario", fr: "Un scénario de qualité orienté événements", aeb: "سيناريو جودة موجّه بالأحداث" },
      text: { en: "Source: a customer. Stimulus: the event \"order placed\" occurs. Environment: sales day. Artifact: broker and payment service. Response: the order is accepted and paid later. Measure: answer in less than 200 ms, no order lost. The stimulus is the event itself; the measure is a number.",
        fr: "Source : un client. Stimulus : l'événement « commande passée » survient. Environnement : jour de soldes. Artefact : broker et service de paiement. Réponse : la commande est acceptée puis payée plus tard. Mesure : réponse en moins de 200 ms, aucune commande perdue. Le stimulus est l'événement lui-même ; la mesure est un nombre.",
        aeb: "المصدر <bdi dir=\"ltr\">(Source)</bdi>: حريف. المحفّز <bdi dir=\"ltr\">(Stimulus)</bdi>: صار حدث طلبية جديدة. المحيط <bdi dir=\"ltr\">(Environnement)</bdi>: نهار صولد. القطعة <bdi dir=\"ltr\">(Artefact)</bdi>: الوسيط <bdi dir=\"ltr\">(broker)</bdi> وخدمة الخلاص. الاستجابة <bdi dir=\"ltr\">(Réponse)</bdi>: الطلبية تتقبل وتتخلّص بعد. القياس <bdi dir=\"ltr\">(Mesure)</bdi>: جواب في أقل من 200 ميلي ثانية وحتى طلبية ما تضيع. المحفّز هو الحدث بيدو، والقياس رقم." }
    }
  ]);

  /* ---------- p05 lesson: Saga, CQRS and Event Sourcing ---------- */
  pg("p05", ["Distributed transactions without 2PC: Saga, CQRS and Event Sourcing", "Transactions distribuées sans 2PC : Saga, CQRS et Event Sourcing", "المعاملات الموزّعة: Saga و CQRS و Event Sourcing"], [
    H(["1. The Saga Pattern: Choreography vs Orchestration", "1. Le patron Saga : Chorégraphie vs Orchestration", "1. نمط Saga: التناغم مقابل التنسيق المركزي"]),
    P(["Because each microservice owns its own database, classic ACID transactions across services do not work well (2-Phase Commit locks resources and kills availability). A <dfn data-g=\"saga\">Saga</dfn> splits a business workflow into local transactions; if step k fails, compensating transactions undo steps k-1..1.", "Chaque microservice ayant sa propre base, une transaction ACID distribuée (2PC) bloque la disponibilité. Une <dfn data-g=\"saga\">Saga</dfn> enchaîne des transactions locales ; si l'étape k échoue, des transactions de compensation annulent les étapes précédentes.", "خاطر كل خدمة عندها قاعدتها، المعاملة الواحدة ما تمشيش. نمط Saga يقسّم العملية لمعاملات محليّة، وكان وحدة تفشل ننفّذو عمليات تعويض ترجّع الخطوات اللي قبلها."]),
    TB([["Style", "Style", "الأسلوب"], ["How it works", "Fonctionnement", "كيفاش يخدم"], ["Pros / Cons", "Avantages / Limites", "المزايا والحدود"]], [
      [["Choreography", "Chorégraphie", "التناغم (Choreography)"], ["No central coordinator: each service emits an event and the next service reacts.", "Pas de coordinateur central : chaque service publie un événement, le suivant réagit.", "بلا منسّق مركزي <bdi dir=\"ltr\">(coordinateur central)</bdi>: كل خدمة تبعث حدث والجاية تتفاعل."], ["+ Simple for 2-4 steps, no SPOF. - Hard to trace complex workflows; risk of cyclic events.", "+ Simple pour 2-4 étapes. - Difficile à suivre si complexe.", "+ ساهل لـ 2-4 خطوات. - صعيب التتبّع كي يكبر."]],
      [["Orchestration", "Orchestration", "التنسيق المركزي (Orchestration)"], ["A dedicated Saga Orchestrator sends commands to each participant and triggers compensations on failure.", "Un orchestrateur central envoie les commandes et déclenche les compensations en cas d'échec.", "منسّق مركزي <bdi dir=\"ltr\">(orchestrateur central)</bdi> يبعث الأوامر <bdi dir=\"ltr\">(commandes)</bdi> لكل خدمة ويدير التعويض <bdi dir=\"ltr\">(compensations)</bdi> عند الفشل."], ["+ Clear central flow, easy to monitor complex workflows. - Extra orchestrator component to keep clean.", "+ Flux clair et traçable. - Composant supplémentaire à maintenir.", "+ واضح وساهل للمراقبة في العمليات المعقّدة."]]
    ], ["Saga Choreography vs Orchestration.", "Comparaison Saga Chorégraphie vs Orchestration.", "مقارنة أسلوبي Saga."]),
    SL("assets/img/cours/arch/msc/p014_1.webp", "cours-Microservices · Slide 14", ["Decentralized data management across microservices.", "Gestion décentralisée des données entre microservices.", "إدارة البيانات اللامركزية في الخدمات المصغّرة <bdi dir=\"ltr\">(microservices)</bdi>."]),
    H(["2. CQRS and Event Sourcing", "2. CQRS et Event Sourcing", "2. فصل القراءة والكتابة CQRS و Event Sourcing"]),
    P(["<dfn data-g=\"cqrs\">CQRS</dfn> (Command Query Responsibility Segregation) separates the Write Model (commands enforcing business invariants on a normalized DB) from the Read Model (denormalized, pre-joined views optimized for fast queries). Event Sourcing stores every state change as an immutable sequence of domain events (like a bank ledger) instead of overwriting a single row -- enabling full audit trails and time-travel replay.", "<dfn data-g=\"cqrs\">CQRS</dfn> sépare le modèle d'écriture (commandes, règles métier) du modèle de lecture (vues dénormalisées rapides). L'Event Sourcing stocke chaque changement comme une suite immuable d'événements (comme un grand livre bancaire), offrant audit et rejouabilité.", "نمط CQRS يفصل نموذج الكتابة اللي فيه قواعد العمل على نموذج القراءة المسرّع للاستعلامات. و Event Sourcing يخزّن كل تغيير كسجلّ أحداث ما يتفسّخش كيف كشف حساب بنكي."]),
    C("intuition", ["The bank statement analogy for Event Sourcing + CQRS", "L'analogie du relevé bancaire", "مثال كشف الحساب البنكي"], ["A bank never just overwrites `balance = 500 DT` and deletes history; it appends `+700 DT`, `-200 DT` (Event Sourcing). The current balance shown in your mobile app is a fast pre-computed Read Model (CQRS) projected from those events!", "Une banque n'écrase pas juste `solde = 500 DT` : elle enregistre chaque crédit/débit (Event Sourcing), et ton app affiche une vue rapide projetée (CQRS).", "البنك ما يفسّخش التاريخ ويكتب 500 دينار برك؛ يسجّل كل عملية إيداع وسحب (Event Sourcing)، والرصيد اللي تشوفو في التطبيق هو عرض قراءة سريع (CQRS)."]),
    SV('<svg viewBox="0 0 560 155" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor"><rect x="10" y="52" width="85" height="48" rx="8" fill="#2F669022" stroke="#2F6690"/><text x="30" y="80">Client</text><rect x="150" y="15" width="145" height="46" rx="8" fill="#D55E0022" stroke="#D55E00"/><text x="165" y="36">Write Model</text><text x="165" y="52">(Commands + Rules)</text><rect x="360" y="18" width="105" height="40" rx="14" fill="#D55E0022" stroke="#D55E00"/><text x="378" y="42">Write DB</text><rect x="150" y="95" width="145" height="46" rx="8" fill="#009E7322" stroke="#009E73"/><text x="165" y="116">Read Model</text><text x="165" y="132">(Fast Views)</text><rect x="360" y="98" width="105" height="40" rx="14" fill="#009E7322" stroke="#009E73"/><text x="380" y="122">Read DB</text></g><g stroke="#2F6690" stroke-width="1.8" fill="none"><path class="flow" d="M95 66 L150 38"/><path class="flow" d="M95 86 L150 118"/><path class="flow" d="M295 38 L360 38"/><path class="flow" d="M295 118 L360 118"/><path class="flow" stroke="#E69F00" stroke-dasharray="5 3" d="M412 58 L412 98"/></g><text x="422" y="82" font-size="11" fill="#E69F00">async projection</text></svg>', ["CQRS: Write DB projects asynchronously to Read DB, giving fast reads at the cost of eventual consistency.", "CQRS : la base d'écriture projette vers la base de lecture de façon asynchrone (cohérence à terme).", "في CQRS قاعدة الكتابة تحدّث قاعدة القراءة بشكل غير متزامن."]),
    C("example", ["Worked example: E-commerce Order Saga compensation", "Exemple : compensation d'une Saga commande", "مثال: تعويض فشل في Saga"], ["1) Order MS creates Order (PENDING) -> 2) Stock MS reserves item -> 3) Payment MS declines card (FAIL). Compensations run backward: Stock MS executes `ReleaseReservation` -> Order MS marks Order `CANCELLED` and notifies user.", "1) Order crée commande (PENDING) -> 2) Stock réserve -> 3) Paiement échoue. Compensations : Stock libère la réservation -> Order passe en CANCELLED.", "1) إنشاء طلب، 2) حجز المخزون، 3) فشل الخلاص. التعويض: المخزون يفكّ الحجز والطلب يتلغى."]),
    Q(["Quick check: Saga & CQRS", "Vérification rapide : Saga et CQRS", "تثبّت بسرعة: Saga و CQRS"], [
      { q: ["In a Saga, how is a failure at step 3 handled after steps 1 and 2 already committed locally?", "Dans une Saga, comment gère-t-on un échec à l'étape 3 après commit local des étapes 1 et 2 ?", "في Saga، كيف تفشل الخطوة 3 بعد ما تسجّلت 1 و 2 محليّا، كيفاش نرجعو؟"],
        o: [["By running compensating transactions for steps 2 and 1", "En exécutant des transactions de compensation pour les étapes 2 et 1", "بتنفيذ معاملات تعويض للخطوة 2 و 1"], ["By rolling back a global SQL lock", "Par un rollback SQL global", "بـ rollback SQL عالمي"], ["By ignoring the failure", "En ignorant l'échec", "نتجاهلو الفشل"]],
        a: 0, w: [OK, ["Microservices have separate databases without global SQL locks.", "Chaque microservice a sa propre base.", "كل خدمة عندها قاعدتها الخاصة."], ["Ignoring leaves stock permanently locked.", "Ignorer laisserait le stock bloqué.", "التجاهل يخلّي المخزون محبوس."]],
        e: ["Sagas achieve eventual consistency via compensating actions.", "Les Sagas assurent la cohérence via des actions de compensation.", "الـ Saga تستعمل عمليات تعويض عكسية."] },
      { q: ["What is the direct architectural consequence of separating Write DB and Read DB in CQRS?", "Quelle est la conséquence directe de la séparation base d'écriture / base de lecture dans CQRS ?", "شنوّة النتيجة المباشرة لفصل قاعدة الكتابة على القراءة في CQRS؟"],
        o: [["Eventual consistency on reads (brief projection lag)", "Cohérence à terme en lecture (léger délai de projection)", "تناسق مؤجّل في القراءة (تأخير صغير في التحديث)"], ["Zero database storage needed", "Zéro stockage nécessaire", "ما نستحقّوش تخزين"], ["Synchronous blocking on every read", "Blocage synchrone sur chaque lecture", "توقّف متزامن في كل قراءة"]],
        a: 0, w: [OK, ["CQRS actually stores data in two optimized models.", "CQRS stocke dans deux modèles.", "بالعكس، نخزّنو في نموذجين."], ["Reads become non-blocking and faster.", "Les lectures deviennent plus rapides.", "القراءة تولّي أسرع."]],
        e: ["Because the Read DB updates asynchronously after writes, a reader may see slightly stale data for milliseconds.", "La vue de lecture étant mise à jour après l'écriture, la cohérence est à terme.", "تحديث قاعدة القراءة يصير بعد الكتابة بلحظات."] }
    ]),
    {
      t: "h2",
      text: { en: "3. Event Sourcing in detail: replay, snapshot, trade-offs",
        fr: "3. L'Event Sourcing en détail : rejeu, snapshot, compromis",
        aeb: "3. الـ <bdi dir=\"ltr\">Event Sourcing</bdi> بالتفصيل: الإعادة، اللقطة، والثمن" }
    },
    {
      t: "p",
      text: { en: "A classic CRUD table keeps only \"balance = 100\". With event sourcing we keep the four operations that led to it, and we compute the balance by replaying them. Nothing is erased: to correct a mistake, we add a new event that compensates it.",
        fr: "Une table CRUD classique garde seulement « solde = 100 ». Avec l'event sourcing, on garde les quatre opérations qui y ont mené, et on calcule le solde en les rejouant. Rien n'est effacé : pour corriger une erreur, on ajoute un nouvel événement qui la compense.",
        aeb: "في جدول <bdi dir=\"ltr\">CRUD</bdi> عادي نحفظو كان الرصيد <bdi dir=\"ltr\">(solde)</bdi> 100. مع <bdi dir=\"ltr\">event sourcing</bdi> نحفظو العمليات الأربعة اللي وصّلو ليه، ونحسبو الرصيد كي نعاودوهم. ما نمسحو شيء: باش نصلّحو غلطة، نزيدو حدث جديد يعوّضها." }
    },
    {
      t: "svg",
      svg: { en: "<svg viewBox=\"0 0 760 280\" width=\"760\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><text x=\"20\" y=\"30\" text-anchor=\"start\" font-weight=\"700\">the log: we only add at the end</text><rect x=\"20\" y=\"46\" width=\"96\" height=\"46\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"68\" y=\"74\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\">+100</text><line x1=\"68\" y1=\"92\" x2=\"68\" y2=\"128\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"68,138 73,128 63,128\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"68\" y=\"166\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\">100</text><rect x=\"130\" y=\"46\" width=\"96\" height=\"46\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"178\" y=\"74\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\">-30</text><line x1=\"178\" y1=\"92\" x2=\"178\" y2=\"128\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"178,138 183,128 173,128\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"178\" y=\"166\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\">70</text><line x1=\"100\" y1=\"160\" x2=\"136\" y2=\"160\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"146,160 136,155 136,165\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"240\" y=\"46\" width=\"96\" height=\"46\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"288\" y=\"74\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\">+50</text><line x1=\"288\" y1=\"92\" x2=\"288\" y2=\"128\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"288,138 293,128 283,128\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"288\" y=\"166\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\">120</text><line x1=\"210\" y1=\"160\" x2=\"246\" y2=\"160\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"256,160 246,155 246,165\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"350\" y=\"46\" width=\"96\" height=\"46\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"398\" y=\"74\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\">-20</text><line x1=\"398\" y1=\"92\" x2=\"398\" y2=\"128\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"398,138 403,128 393,128\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"398\" y=\"166\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\" fill=\"#009E73\">100</text><line x1=\"320\" y1=\"160\" x2=\"356\" y2=\"160\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"366,160 356,155 356,165\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"20\" y=\"200\" text-anchor=\"start\" font-size=\"13\">replay, one event after another</text><rect x=\"352\" y=\"140\" width=\"90\" height=\"38\" rx=\"8\" fill=\"none\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"470\" y=\"166\" text-anchor=\"start\" font-weight=\"700\" fill=\"#009E73\">balance now</text><rect x=\"180\" y=\"218\" width=\"220\" height=\"42\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"290\" y=\"244\" text-anchor=\"middle\">snapshot after 2 events: 70</text><line x1=\"400\" y1=\"239\" x2=\"460\" y2=\"239\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"470,239 460,234 460,244\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"480\" y=\"244\" text-anchor=\"start\" font-size=\"13\">then replay 2 events, not 4</text></g></svg>",
        fr: "<svg viewBox=\"0 0 760 280\" width=\"760\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><text x=\"20\" y=\"30\" text-anchor=\"start\" font-weight=\"700\">le journal : on ajoute seulement à la fin</text><rect x=\"20\" y=\"46\" width=\"96\" height=\"46\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"68\" y=\"74\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\">+100</text><line x1=\"68\" y1=\"92\" x2=\"68\" y2=\"128\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"68,138 73,128 63,128\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"68\" y=\"166\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\">100</text><rect x=\"130\" y=\"46\" width=\"96\" height=\"46\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"178\" y=\"74\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\">-30</text><line x1=\"178\" y1=\"92\" x2=\"178\" y2=\"128\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"178,138 183,128 173,128\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"178\" y=\"166\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\">70</text><line x1=\"100\" y1=\"160\" x2=\"136\" y2=\"160\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"146,160 136,155 136,165\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"240\" y=\"46\" width=\"96\" height=\"46\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"288\" y=\"74\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\">+50</text><line x1=\"288\" y1=\"92\" x2=\"288\" y2=\"128\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"288,138 293,128 283,128\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"288\" y=\"166\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\">120</text><line x1=\"210\" y1=\"160\" x2=\"246\" y2=\"160\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"256,160 246,155 246,165\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"350\" y=\"46\" width=\"96\" height=\"46\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"398\" y=\"74\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\">-20</text><line x1=\"398\" y1=\"92\" x2=\"398\" y2=\"128\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"398,138 403,128 393,128\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"398\" y=\"166\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\" fill=\"#009E73\">100</text><line x1=\"320\" y1=\"160\" x2=\"356\" y2=\"160\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"366,160 356,155 356,165\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"20\" y=\"200\" text-anchor=\"start\" font-size=\"13\">rejeu, un événement après l'autre</text><rect x=\"352\" y=\"140\" width=\"90\" height=\"38\" rx=\"8\" fill=\"none\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"470\" y=\"166\" text-anchor=\"start\" font-weight=\"700\" fill=\"#009E73\">solde actuel</text><rect x=\"180\" y=\"218\" width=\"220\" height=\"42\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"290\" y=\"244\" text-anchor=\"middle\">snapshot après 2 événements : 70</text><line x1=\"400\" y1=\"239\" x2=\"460\" y2=\"239\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"470,239 460,234 460,244\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"480\" y=\"244\" text-anchor=\"start\" font-size=\"13\">puis on rejoue 2 événements, pas 4</text></g></svg>",
        aeb: "<svg viewBox=\"0 0 760 280\" width=\"760\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><text x=\"20\" y=\"30\" text-anchor=\"end\" font-weight=\"700\" direction=\"rtl\">السجلّ: نزيدو كان في الآخر</text><rect x=\"20\" y=\"46\" width=\"96\" height=\"46\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"68\" y=\"74\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\">+100</text><line x1=\"68\" y1=\"92\" x2=\"68\" y2=\"128\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"68,138 73,128 63,128\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"68\" y=\"166\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\">100</text><rect x=\"130\" y=\"46\" width=\"96\" height=\"46\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"178\" y=\"74\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\">-30</text><line x1=\"178\" y1=\"92\" x2=\"178\" y2=\"128\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"178,138 183,128 173,128\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"178\" y=\"166\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\">70</text><line x1=\"100\" y1=\"160\" x2=\"136\" y2=\"160\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"146,160 136,155 136,165\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"240\" y=\"46\" width=\"96\" height=\"46\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"288\" y=\"74\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\">+50</text><line x1=\"288\" y1=\"92\" x2=\"288\" y2=\"128\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"288,138 293,128 283,128\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"288\" y=\"166\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\">120</text><line x1=\"210\" y1=\"160\" x2=\"246\" y2=\"160\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"256,160 246,155 246,165\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"350\" y=\"46\" width=\"96\" height=\"46\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"398\" y=\"74\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\">-20</text><line x1=\"398\" y1=\"92\" x2=\"398\" y2=\"128\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"398,138 403,128 393,128\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"398\" y=\"166\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"18\" fill=\"#009E73\">100</text><line x1=\"320\" y1=\"160\" x2=\"356\" y2=\"160\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"366,160 356,155 356,165\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"20\" y=\"200\" text-anchor=\"end\" font-size=\"13\" direction=\"rtl\">نعاودو الأحداث وحدة بوحدة</text><rect x=\"352\" y=\"140\" width=\"90\" height=\"38\" rx=\"8\" fill=\"none\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"470\" y=\"166\" text-anchor=\"end\" font-weight=\"700\" fill=\"#009E73\" direction=\"rtl\">الرصيد توّا</text><rect x=\"180\" y=\"218\" width=\"220\" height=\"42\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"290\" y=\"244\" text-anchor=\"middle\" direction=\"rtl\">لقطة بعد حدثين: 70</text><line x1=\"400\" y1=\"239\" x2=\"460\" y2=\"239\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"470,239 460,234 460,244\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"480\" y=\"244\" text-anchor=\"end\" font-size=\"13\" direction=\"rtl\">وبعد نعاودو 2 موش 4</text></g></svg>" },
      caption: { en: "100, then 70, 120 and 100: the state is computed from the log. A snapshot keeps an intermediate state, so there is less to replay.",
        fr: "100, puis 70, 120 et 100 : l'état est calculé à partir du journal. Un snapshot garde un état intermédiaire, il y a donc moins à rejouer.",
        aeb: "من 100 لـ 70 وبعد 120 وبعد 100: الحالة <bdi dir=\"ltr\">(état)</bdi> تتحسب من السجلّ <bdi dir=\"ltr\">(journal)</bdi>. واللقطة <bdi dir=\"ltr\">(snapshot)</bdi> تحفظ حالة في الوسط، يعني نعاودو أقلّ." }
    },
    {
      t: "table",
      head: [
        { en: "What you gain", fr: "Ce qu'on gagne", aeb: "شنوّة تربح" },
        { en: "What you pay", fr: "Ce qu'on paie", aeb: "شنوّة تخلّص" }
      ],
      rows: [
        [
          { en: "Auditability: who did what, and when", fr: "Auditabilité : qui a fait quoi, et quand", aeb: "تتبّع <bdi dir=\"ltr\">(Auditabilité)</bdi>: شكون عمل شنوّة ووقتاش" },
          { en: "More storage, because everything is kept", fr: "Plus de stockage, car tout est gardé", aeb: "تخزين أكثر، خاطر كل شيء يتحفظ" }
        ],
        [
          { en: "Debugging: rebuild any past state", fr: "Débogage : reconstruire n'importe quel état passé", aeb: "تصليح <bdi dir=\"ltr\">(Débogage)</bdi>: نرجّعو أي حالة قديمة" },
          { en: "The latest state must be computed, or kept in a projection",
            fr: "Le dernier état doit être calculé, ou gardé dans une projection",
            aeb: "آخر حالة لازم تتحسب ولا تتحفظ في <bdi dir=\"ltr\">projection</bdi>" }
        ],
        [
          { en: "Fast writing: we only add", fr: "Écriture rapide : on ne fait qu'ajouter", aeb: "كتابة سريعة: نزيدو برك" },
          { en: "Slow replay when the log is long: use snapshots or a cache",
            fr: "Rejeu lent quand le journal est long : snapshots ou cache",
            aeb: "إعادة <bdi dir=\"ltr\">(Rejeu)</bdi> بطيئة كي السجلّ <bdi dir=\"ltr\">(journal)</bdi> يطوال: لقطات <bdi dir=\"ltr\">(snapshots)</bdi> ولا <bdi dir=\"ltr\">cache</bdi>" }
        ],
        [
          { en: "Other services can follow the events", fr: "D'autres services peuvent suivre les événements", aeb: "خدمات أخرى تنجّم تتبّع الأحداث" },
          { en: "A single central log can become a bottleneck",
            fr: "Un journal central unique peut devenir un goulot",
            aeb: "سجلّ مركزي <bdi dir=\"ltr\">(journal central)</bdi> واحد ينجّم يولّي عنق زجاجة <bdi dir=\"ltr\">(goulot)</bdi>" }
        ]
      ],
      caption: { en: "Microsoft Learn, Event Sourcing pattern, except the last point on the right, which is our reasoning.",
        fr: "Microsoft Learn, Event Sourcing pattern, sauf le dernier point à droite, qui est notre raisonnement.",
        aeb: "من <bdi dir=\"ltr\">Microsoft Learn</bdi>، ما عدا آخر نقطة في عمود الثمن، هاذي تحليلنا." }
    },
    {
      t: "callout",
      kind: "info",
      title: { en: "Who does what in a layered application?", fr: "Qui fait quoi dans une application en couches ?", aeb: "شكون يعمل شنوّة في تطبيق بالطبقات؟" },
      text: { en: "Presentation sends a command. <b>Application/service</b> loads the events, starts the replay and saves the new event. Domain knows how one event changes the state and checks the rules. Persistence only reads and adds lines in the event store.",
        fr: "La présentation envoie une commande. La couche <b>application/service</b> charge les événements, lance le rejeu et enregistre le nouvel événement. Le domaine sait comment un événement change l'état et vérifie les règles. La persistance ne fait que lire et ajouter des lignes dans l'event store.",
        aeb: "طبقة العرض <bdi dir=\"ltr\">(présentation)</bdi> تبعث أمر <bdi dir=\"ltr\">(commande)</bdi>. طبقة <b>التطبيق والخدمات</b> تجيب الأحداث، تطلق الإعادة <bdi dir=\"ltr\">(rejeu)</bdi> وتسجّل الحدث الجديد <bdi dir=\"ltr\">(nouvel événement)</bdi>. الدومان <bdi dir=\"ltr\">(domaine)</bdi> يعرف كيفاش الحدث يبدّل الحالة ويثبّت في القواعد. وطبقة التخزين <bdi dir=\"ltr\">(persistance)</bdi> تقرا وتزيد سطور برك." }
    }
  ], VID_p05);

  /* ---------- p06 lab: Circuit Breaker & EDA Backpressure ---------- */
  pg("p06", ["Hands-on labs: trip a Circuit Breaker and test EDA absorption during a 30s outage", "Labs interactifs : déclenche un Circuit Breaker et teste la résilience EDA lors d'une panne", "مخبر تفاعلي: جرّب قاطع الدارة <bdi dir=\"ltr\">(Circuit Breaker)</bdi> ومحاكاة الضغط العكسي <bdi dir=\"ltr\">(Backpressure)</bdi>"], [
    H(["Lab 1: Circuit Breaker State Machine", "Lab 1 : Machine à états du Circuit Breaker", "المخبر 1: محاكي قاطع الدارة"]),
    { t: "sim", id: "arch_circuit", title: X(["Interactive Circuit Breaker Simulator", "Simulateur interactif de Circuit Breaker", "محاكي قاطع الدارة التفاعلي"]) },
    C("tip", ["Try this sequence in Lab 1", "Séquence à tester dans le Lab 1", "جرّب الخطوات هاذي في المخبر 1"], ["1. Click 'Send FAIL request' 3 times -> watch CLOSED trip to OPEN. 2. Click 'Send OK request' while OPEN -> notice it is blocked (Fail-Fast, orange bar) without hitting the sick service. 3. Click 'Advance timeout' (-> HALF-OPEN), then send 2 OK requests -> watch it recover to CLOSED!", "1. Clique 3 fois « ÉCHEC » -> CLOSED passe à OPEN. 2. Envoie une requête en OPEN -> bloquée (Fail-Fast). 3. Avance le délai (-> HALF-OPEN) puis envoie 2 succès -> retour CLOSED !", "ابعث 3 أخطاء وشوفو يتفتح، جرّب تبعث طلب وهو مفتوح شوفو يتقصّ بسرعة، وبعد عدّي المهلة وابعث نجاحين يرجع يتسكّر."]),
    H(["Lab 2: Sync REST vs Event-Driven Broker & Backpressure", "Lab 2 : REST synchrone vs Broker EDA et Backpressure", "المخبر 2: المتزامن مقابل الوسيط والضغط العكسي"]),
    { t: "sim", id: "arch_eda", title: X(["Interactive EDA Outage & Backpressure Simulator", "Simulateur de panne EDA et Backpressure", "محاكي عطل الخدمة والضغط العكسي"]) },
    C("tip", ["Compare the 3 presets in Lab 2", "Compare les 3 scénarios du Lab 2", "قارن بين الحالات الثلاثة في المخبر 2"], ["Notice how in 'Normal (30s outage)', Sync REST loses 1200 orders while EDA loses 0 and drains the queue in 60s. Then click 'Failure: slow consumer (rate > cap)' to see why Backpressure is mandatory when producers outrun consumers!", "Compare « Normal » (1200 pertes en REST vs 0 en EDA) puis « Défaillance : consommateur trop lent » pour voir pourquoi le Backpressure est indispensable !", "شوف كيفاش في العادي REST يضيّع 1200 طلب و EDA صفر، وبعد اضغط على المستهلك البطيء وشوف علاش الضغط العكسي ضروري."])
  ]);

  /* ---------- p07 graded quiz ---------- */
  pg("p07", ["Graded QCM on Microservices, Resilience and Reactive Systems", "QCM noté sur les microservices, la résilience et le réactif", "اختبار مقيّم <bdi dir=\"ltr\">(QCM noté)</bdi> في الخدمات المصغّرة <bdi dir=\"ltr\">(microservices)</bdi> والأنظمة التفاعلية"], [
    Q(["QCM: Microservices & Reactive Systems (10 questions)", "QCM : Microservices et systèmes réactifs (10 questions)", "أسئلة اختيار: الخدمات المصغّرة والتفاعلية (10 أسئلة)"], [
      { q: ["Which of the following is NOT one of the 4 pillars of the Reactive Manifesto?", "Lequel n'est PAS un des 4 piliers du Manifeste Réactif ?", "شنوّة اللي موش من ركائز البيان التفاعلي الأربعة؟"],
        o: [["Responsive", "Réactif (Responsive)", "سريع الاستجابة"], ["Resilient", "Résilient", "مرن"], ["Synchronous Monolithic", "Monolithique synchrone", "مونوليثي متزامن"]],
        a: 2, w: [["Core pillar.", "Pilier clé.", "ركيزة أساسية."], ["Core pillar.", "Pilier clé.", "ركيزة أساسية."], OK],
        e: ["The 4 pillars are Responsive, Resilient, Elastic, and Message-Driven.", "Les 4 piliers : Responsive, Resilient, Elastic, Message-Driven.", "الأربعة ركائز هي سريع الاستجابة، مرن، قابل للتوسّع، ومبني على الرسائل."] },
      { q: ["What problem does the Bulkhead pattern solve?", "Quel problème résout le patron Bulkhead ?", "شنوّة المشكل اللي يحلّو نمط Bulkhead؟"],
        o: [["Isolating thread/connection pools per dependency so one slow service does not starve healthy ones", "Isoler les pools de threads par dépendance pour éviter qu'un service lent ne sature tout", "عزل مسارات كل خدمة باش عطل ما يغرّقش الخدمات السليمة"], ["Encrypting JSON payloads", "Chiffrer les messages JSON", "تشفير رسائل JSON"], ["Replacing databases with files", "Remplacer les BDD par des fichiers", "تعويض قواعد البيانات بملفات"]],
        a: 0, w: [OK, ["That is TLS/encryption.", "C'est du chiffrement.", "هذاك تشفير."], ["Unrelated.", "Sans rapport.", "ما عندوش علاقة."]],
        e: ["Like watertight hull compartments in a ship, Bulkheads contain failures.", "Comme les cloisons étanches d'un navire, Bulkhead confine la panne.", "كيف الحجرات المعزولة في الباخرة، يعزل العطل في بلاصتو."] },
      { q: ["Which Circuit Breaker state sends limited probe requests to check if the remote service recovered?", "Quel état du Circuit Breaker envoie des requêtes sondes pour tester la reprise ?", "أنو حالة في قاطع الدارة تبعث طلبات تجربة باش تتثبّت من رجوع الخدمة؟"],
        o: [["HALF-OPEN", "HALF-OPEN", "حالة HALF-OPEN"], ["CLOSED", "CLOSED", "حالة CLOSED"], ["OPEN", "OPEN", "حالة OPEN"]],
        a: 0, w: [OK, ["CLOSED passes all traffic normally.", "CLOSED laisse passer tout le trafic.", "مغلق يعدّي كل شي عادي."], ["OPEN blocks all calls immediately.", "OPEN bloque tous les appels.", "مفتوح يقصّ كل شي."]],
        e: ["After the Open timeout expires, the breaker enters HALF-OPEN to test recovery safely.", "Après le délai Open, HALF-OPEN teste prudemment la reprise.", "بعد المهلة يدخل لنصف مفتوح باش يجرّب بأمان."] },
      { q: ["Why add random Jitter to Exponential Backoff retries?", "Pourquoi ajouter du Jitter aléatoire au backoff exponentiel ?", "علاش نزيدو توقيت عشوائي Jitter في إعادة المحاولة؟"],
        o: [["To prevent thousands of clients from retrying at the exact same millisecond (thundering herd)", "Pour éviter que des milliers de clients réessaient exactement à la même milliseconde", "باش نمنعو آلاف المستعملين يعاودو الهجوم في نفس اللحظة"], ["To disable timeouts", "Pour désactiver les timeouts", "باش نلغيو المهلة"], ["To guarantee immediate consistency", "Pour garantir une cohérence immédiate", "باش نضمنو التناسق الفوري"]],
        a: 0, w: [OK, ["Timeouts remain mandatory.", "Les timeouts restent obligatoires.", "المهلة تبقى لازمة."], ["Jitter is about traffic smoothing, not consistency.", "Le jitter lisse le trafic.", "هذا لتوزيع الحمل موش التناسق."]],
        e: ["Jitter spreads retry waves out in time so a recovering service is not crushed again.", "Le jitter étale les tentatives dans le temps.", "التوزيع العشوائي يحمي الخدمة اللي قاعدة تتعافى."] },
      { q: ["In Event-Driven Architecture, a producer:", "Dans une architecture Event-Driven, un producteur :", "في هندسة الأحداث EDA، المنتج:"],
        o: [["Publishes an event to a broker without knowing which consumers will subscribe", "Publie un événement dans un broker sans connaître les consommateurs abonnés", "يبعث حدث للوسيط من غير ما يعرف شكون المشتركين"], ["Must hold an open TCP connection to every consumer", "Maintient une connexion TCP directe avec chaque consommateur", "يربط اتصال مباشر مع كل مستهلك"], ["Deletes the database after each event", "Supprime la base après chaque événement", "يفسخ القاعدة بعد كل حدث"]],
        a: 0, w: [OK, ["That describes synchronous point-to-point coupling.", "C'est du couplage synchrone.", "هذاك ترابط مباشر."], ["Events are durable facts.", "Les événements sont persistés.", "الأحداث تتحفظ."]],
        e: ["Adding a new consumer requires zero changes to the producer.", "Ajouter un consommateur ne modifie pas le producteur.", "تزيد مستهلك جديد من غير ما تمسّ المنتج."] },
      { q: ["Which Saga style uses a central coordinator sending commands and triggering compensations?", "Quel style de Saga utilise un coordinateur central qui envoie commandes et compensations ?", "أنو أسلوب Saga يستعمل منسّق مركزي يبعث الأوامر والتعويضات؟"],
        o: [["Orchestration", "Orchestration", "التنسيق المركزي Orchestration"], ["Choreography", "Chorégraphie", "التناغم Choreography"], ["Singleton", "Singleton", "نمط Singleton"]],
        a: 0, w: [OK, ["Choreography has no central coordinator.", "La chorégraphie n'a pas de coordinateur central.", "التناغم ما عندوش منسّق مركزي."], ["Singleton is a GoF creational pattern.", "Singleton est un patron GoF.", "Singleton نمط تصميم."]],
        e: ["Orchestration centralizes workflow logic, making complex multi-step Sagas easier to monitor.", "L'orchestration centralise le flux et facilite le suivi.", "التنسيق المركزي يسهّل تتبّع العمليات الطويلة."] },
      { q: ["What does CQRS stand for?", "Que signifie l'acronyme CQRS ?", "شنوّة معناه اختصار CQRS؟"],
        o: [["Command Query Responsibility Segregation", "Command Query Responsibility Segregation", "فصل مسؤولية الأوامر والاستعلامات CQRS"], ["Central Queue Routing Service", "Central Queue Routing Service", "خدمة توجيه الطوابير"], ["Cloud Quality Resilience Standard", "Cloud Quality Resilience Standard", "معيار مرونة السحابة"]],
        a: 0, w: [OK, ["Incorrect expansion.", "Mauvais acronyme.", "تفسير غالط."], ["Incorrect expansion.", "Mauvais acronyme.", "تفسير غالط."]],
        e: ["CQRS separates the Write (Command) model from the Read (Query) model.", "CQRS sépare modèle d'écriture (Command) et modèle de lecture (Query).", "يفصل الكتابة على القراءة."] },
      { q: ["Event Sourcing stores state by:", "L'Event Sourcing stocke l'état en :", "نمط Event Sourcing يخزّن الحالة عبر:"],
        o: [["Appending an immutable log of all state-changing events", "Ajoutant un journal immuable de tous les événements de changement d'état", "تسجيل قائمة أحداث ما تتبدّلش لكل تغيير صار"], ["Overwriting a single mutable row and discarding history", "Écrasant une seule ligne sans historique", "تعويض سطر واحد ومسح التاريخ"], ["Storing only UI screenshots", "Stockant des captures d'écran", "حفظ صور للشاشة"]],
        a: 0, w: [OK, ["That is traditional CRUD state storage.", "C'est le stockage CRUD classique.", "هذاك التخزين التقليدي."], ["Unrelated.", "Sans rapport.", "ما عندوش علاقة."]],
        e: ["Current state is reconstructed by replaying events, giving a built-in audit trail.", "L'état courant se reconstruit en rejouant les événements.", "الحالة الحالية تتكوّن بإعادة قراءة الأحداث، وهذا يعطيك سجلّ تدقيق كامل."] },
      { tf: true, q: ["An API Gateway centralizes cross-cutting edge concerns like authentication, rate limiting, and routing in front of microservices.", "Une API Gateway centralise authentification, limitation de débit et routage devant les microservices.", "بوابة API Gateway تجمع المصادقة وتحديد السرعة والتوجيه قدّام الخدمات المصغّرة."],
        e: ["Clients talk to one gateway instead of tracking dozens of internal service endpoints.", "Les clients parlent à une seule passerelle.", "الكليون يتعامل مع بوابة وحدة عوض عشرات العناوين."] },
      { tf: false, q: ["Two-Phase Commit (2PC) is recommended for high-availability microservice transactions across independent databases.", "Le Two-Phase Commit (2PC) est recommandé pour les transactions haute disponibilité entre microservices.", "بروتوكول 2PC ينصحو بيه للمعاملات عالية التوفّر بين الخدمات المصغّرة."],
        e: ["2PC holds distributed locks and blocks on coordinator/network failure; Sagas are preferred in microservices.", "2PC verrouille les ressources et réduit la disponibilité ; on préfère les Sagas.", "بروتوكول 2PC يحبس الموارد ويطيّح التوفّر، فالبديل هو Saga."] }
    ], true),
    { t: "h2", text: { en: "Flashcards", fr: "Cartes de révision", aeb: "بطاقات المراجعة" } },
    {
      t: "flash",
      cards: [
        {
          id: "m3f1",
          q: { en: "What does \"smart endpoints, dumb pipes\" mean?", fr: "Que veut dire « smart endpoints, dumb pipes » ?" },
          a: { en: "The logic is in the services. The network only carries the messages, unlike a heavy ESB.",
            fr: "La logique est dans les services. Le réseau ne fait que transporter les messages, contrairement à un ESB lourd." }
        },
        {
          id: "m3f2",
          q: { en: "Why one database per service?", fr: "Pourquoi une base par service ?" },
          a: { en: "A shared table links the services: changing a column breaks the others, and they can no longer be deployed alone.",
            fr: "Une table partagée lie les services : changer une colonne casse les autres, et on ne peut plus les déployer seuls." }
        },
        {
          id: "m3f3",
          q: { en: "What are the three states of a circuit breaker?", fr: "Quels sont les trois états d'un circuit breaker ?" },
          a: { en: "Closed: calls pass. Open: calls fail at once, without touching the sick service. Half-open: a few test calls.",
            fr: "Fermé : les appels passent. Ouvert : les appels échouent tout de suite, sans toucher le service malade. Semi-ouvert : quelques appels de test." }
        },
        {
          id: "m3f4",
          q: { en: "What does a bulkhead do?", fr: "Que fait un bulkhead (cloison) ?" },
          a: { en: "It gives each dependency its own threads or connections, so one slow service cannot take everything.",
            fr: "Il donne à chaque dépendance ses propres threads ou connexions : un service lent ne peut pas tout prendre." }
        },
        {
          id: "m3f5",
          q: { en: "What are the four properties of a reactive system?", fr: "Quelles sont les quatre propriétés d'un système réactif ?" },
          a: { en: "Responsive, resilient, elastic, message-driven.", fr: "Réactif (responsive), résilient, élastique, orienté messages." }
        },
        {
          id: "m3f6",
          q: { en: "What is backpressure?", fr: "Qu'est-ce que la backpressure ?" },
          a: { en: "The consumer tells the producer how much it can take, so the buffer does not overflow.",
            fr: "Le consommateur dit au producteur combien il peut prendre, pour que le tampon ne déborde pas." }
        },
        {
          id: "m3f7",
          q: { en: "Event-driven or message-driven?", fr: "Orienté événements ou orienté messages ?" },
          a: { en: "Event: a fact is published, the producer does not know who listens. Message: it is sent to a precise recipient.",
            fr: "Événement : un fait est publié, le producteur ne sait pas qui écoute. Message : il est envoyé à un destinataire précis." }
        },
        {
          id: "m3f8",
          q: { en: "What do you gain and lose from REST to events?", fr: "Que gagne-t-on et que perd-on en passant de REST aux événements ?" },
          a: { en: "You gain temporal decoupling: a stopped service catches up later. You pay with eventual consistency, duplicates and ordering.",
            fr: "On gagne le découplage temporel : un service arrêté rattrape plus tard. On paie en cohérence à terme, doublons et ordre des messages." }
        },
        {
          id: "m3f9",
          q: { en: "How does a Saga cancel a failed workflow?", fr: "Comment une Saga annule-t-elle un processus qui échoue ?" },
          a: { en: "Each step already done is undone by a compensating transaction, in reverse order. There is no global rollback.",
            fr: "Chaque étape déjà faite est défaite par une transaction de compensation, en ordre inverse. Il n'y a pas de rollback global." }
        },
        {
          id: "m3f10",
          q: { en: "Choreography or orchestration?", fr: "Chorégraphie ou orchestration ?" },
          a: { en: "Choreography: each service reacts to events, no chief. Orchestration: one component gives the orders and follows the flow.",
            fr: "Chorégraphie : chaque service réagit aux événements, sans chef. Orchestration : un composant donne les ordres et suit le processus." }
        },
        {
          id: "m3f11",
          q: { en: "What does CQRS separate?", fr: "Que sépare CQRS ?" },
          a: { en: "The write model (commands) and the read model (queries). Reading may lag a little behind writing.",
            fr: "Le modèle d'écriture (commandes) et le modèle de lecture (requêtes). La lecture peut avoir un léger retard sur l'écriture." }
        }
      ]
    }
  ]);
})();
