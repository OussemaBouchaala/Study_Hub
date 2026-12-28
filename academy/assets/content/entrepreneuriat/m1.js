/* entrepreneuriat m1: Stage 1 - Empathise (Empathy Map, Persona, Customer Journey) */
(function () {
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
  var pg = function (id, sub, blocks) { SHContent.page("entrepreneuriat.m1." + id, { subtitle: X(sub), blocks: blocks }); };
  var EXR = function (o) { return { t: "exercise", title: X(o.title), source: o.source, points: o.points, scan: o.scan, scanCaption: o.scanCaption ? X(o.scanCaption) : undefined, statement: X(o.statement), hint: X(o.hint), solution: { blocks: o.sol }, official: o.official }; };

  /* ---------- p01 story ---------- */
  pg("p01", ["Field observation beats guessing from a classroom", "L'observation terrain vaut mieux que deviner depuis une salle de classe", "الميدان خير من التخمين في قاعة الدرس"], [
    { t: "hero", src: "assets/img/schem/entrepreneuriat/m1_hero.svg", title: X(["Stage 1: Empathise", "Étape 1 : L'Empathie", "المرحلة 1: التعاطف"]), text: X(["Understanding what users really say, think, do and feel before inventing anything.", "Comprendre ce que les utilisateurs disent, pensent, font et ressentent avant d'inventer quoi que ce soit.", "نفهمو شنوّة يقول المستعمل ويخمم ويعمل ويحسّ قبل ما نخترعو أيّ حاجة."]) },
    { t: "comic", panels: [
      { who: "youssef", say: X(["Dr. Karim, for our mountain emergency project in Kasserine, we already know what people want: a smartphone app with GPS tracking!", "Dr. Karim, pour notre projet d'urgence en montagne à Kasserine, on sait déjà ce que les gens veulent : une appli smartphone avec GPS !", "دكتور كريم، لمشروع الطوارئ في جبال القصرين نعرفو شنوّة يحبّو الناس: تطبيق سمارتفون بالـ " + Bd("GPS") + "!"]) },
      { who: "karim", say: X(["Hold on, Youssef! Have you actually walked in Mabrouka's shoes during a winter storm in Foussana?", "Minute, Youssef ! As-tu vraiment marché dans les chaussures de Mabrouka un soir de tempête à Foussana ?", "استنّى يا يوسف! حطّيت روحك في بلاصة مبروكة ليلة عاصفة في فوسانة؟"]) },
      { who: "youssef", say: X(["Who is Mabrouka?", "Qui est Mabrouka ?", "شكون مبروكة؟"]) },
      { who: "karim", say: X(["A 48-year-old caregiver in douar Ain Djnane looking after her diabetic father. She has a basic keypad phone, no home Internet, and when STEG power drops, the cell tower dies too!", "Une aidante de 48 ans au douar Aïn Djnane qui veille sur son père diabétique. Elle a un téléphone basique, pas d'Internet à la maison, et quand la STEG coupe, l'antenne tombe aussi !", "مرا عمرها 48 سنة في دوّار عين جنان تهتم ببوها المريض بالسكري. عندها تليفون عادي بلا أنترنت، وكي يتقصّ الضوّ متاع الستاغ، البرج يطيح زادة!"]) },
      { who: "youssef", say: X(["Oh... so our smartphone GPS app would be completely useless to her!", "Oh... donc notre appli smartphone GPS serait complètement inutile pour elle !", "أوه... يعني التطبيق متاعنا بالسمارتفون ما ينفعها بحتّى شي!"]) },
      { who: "karim", say: X(["That is why Stage 1 gives you three concrete tools: the Empathy Map (emotions and pains), the Persona (a real face, not abstract demographics), and the Customer Journey (every friction point step by step).", "Voilà pourquoi l'étape 1 te donne trois outils concrets : la Carte d'empathie (émotions et douleurs), le Persona (un visage réel, pas juste des stats) et le Customer Journey (chaque point de friction).", "داكا علاش المرحلة الأولى تعطيك ثلاثة أدوات: خريطة التعاطف للمشاعر والوجايع، " + Bd("Persona") + " باش تعطي وجه حقيقي، ورحلة الحريف لكل نقطة احتكاك."]) }
    ] },
    C("exam", ["Heavy exam weight!", "Gros poids à l'examen !", "وزن كبير في الامتحان!"], ["Seven questions of Exam 2025 (Q10, Q12, Q16, Q21, Q26, Q30, Q35) AND Section 1 of Exam 2026 (4 points on your project's Persona) come straight from this module.", "Sept questions de l'examen 2025 (Q10, Q12, Q16, Q21, Q26, Q30, Q35) ET la Section 1 de l'examen 2026 (4 points sur le Persona) viennent directement de ce module.", "سبعة أسئلة في امتحان 2025 والقسم الأوّل من امتحان 2026 (4 نقاط على " + Bd("Persona") + ") يجيو مباشرة من الموديل هذا."])
  ]);

  /* ---------- p02 empathy map ---------- */
  var svgEmp = '<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg"><g font-size="12" font-family="system-ui,sans-serif">'
    + '<rect x="10" y="10" width="265" height="82" rx="8" fill="#0072B222" stroke="#0072B2" stroke-width="1.8"/><text x="22" y="30" font-weight="700" fill="currentColor">SAYS (Ce qu\'il dit)</text><text x="22" y="50" fill="currentColor">Direct quotes from interviews</text><text x="22" y="68" fill="currentColor">"When snow blocks the road, we are cut off."</text>'
    + '<rect x="285" y="10" width="265" height="82" rx="8" fill="#E69F0022" stroke="#E69F00" stroke-width="1.8"/><text x="297" y="30" font-weight="700" fill="currentColor">THINKS (Ce qu\'il pense)</text><text x="297" y="50" fill="currentColor">Worries, unspoken beliefs</text><text x="297" y="68" fill="currentColor">"Did anyone even receive my call?"</text>'
    + '<rect x="10" y="102" width="265" height="82" rx="8" fill="#009E7322" stroke="#009E73" stroke-width="1.8"/><text x="22" y="122" font-weight="700" fill="currentColor">DOES (Ce qu\'il fait)</text><text x="22" y="142" fill="currentColor">Observable behaviours &amp; workarounds</text><text x="22" y="160" fill="currentColor">Climbs the hill at night to catch signal</text>'
    + '<rect x="285" y="102" width="265" height="82" rx="8" fill="#CC79A722" stroke="#CC79A7" stroke-width="1.8"/><text x="297" y="122" font-weight="700" fill="currentColor">FEELS (Ce qu\'il ressent)</text><text x="297" y="142" fill="currentColor">Emotions, anxieties, motivations</text><text x="297" y="160" fill="currentColor">Fear of silence, helplessness, urgency</text>'
    + '<rect x="10" y="194" width="265" height="46" rx="8" fill="#D55E0022" stroke="#D55E00" stroke-width="1.8"/><text x="22" y="214" font-weight="700" fill="currentColor">PAINS (Frustrations)</text><text x="22" y="231" fill="currentColor">No signal, no power, no confirmation</text>'
    + '<rect x="285" y="194" width="265" height="46" rx="8" fill="#56B4E922" stroke="#56B4E9" stroke-width="1.8"/><text x="297" y="214" font-weight="700" fill="currentColor">GAINS (Objectifs)</text><text x="297" y="231" fill="currentColor">Fast alert + proof that help received it</text>'
    + '<circle cx="280" cy="97" r="24" fill="#fff" stroke="#E69F00" stroke-width="2.5"/><text x="280" y="101" text-anchor="middle" font-weight="700" fill="#222">USER</text>'
    + '</g></svg>';

  pg("p02", ["Mapping what the user says, thinks, does and feels", "Cartographier ce que l'utilisateur dit, pense, fait et ressent", "رسم شنوّة يقول المستعمل ويخمم ويعمل ويحسّ"], [
    {
 "t": "svg",
 "svg": {
  "en": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"What is said and what is done\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><text x=\"180\" y=\"36\" font-size=\"20\" text-anchor=\"middle\" fill=\"#0072B2\" font-weight=\"700\">Interview: SAYS</text><text x=\"620\" y=\"36\" font-size=\"20\" text-anchor=\"middle\" fill=\"#009E73\" font-weight=\"700\">Observation: DOES</text><rect x=\"40\" y=\"56\" width=\"280\" height=\"90\" rx=\"18\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><polygon points=\"90,144 80,176 130,144\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><rect x=\"88\" y=\"136\" width=\"46\" height=\"9\" rx=\"0\" fill=\"#FFFFFF\"/><text x=\"180\" y=\"95\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">\"The app is easy,</text><text x=\"180\" y=\"122\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">I use it every day.\"</text><rect x=\"480\" y=\"56\" width=\"280\" height=\"90\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"620\" y=\"95\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">Opens it, waits,</text><text x=\"620\" y=\"122\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">closes it, then calls.</text><line x1=\"230\" y1=\"176\" x2=\"325.1\" y2=\"219.2\" stroke=\"#0072B2\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"340,226 321.3,227.4 328.8,211\" fill=\"#0072B2\"/><line x1=\"570\" y1=\"150\" x2=\"475.4\" y2=\"216.6\" stroke=\"#009E73\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"462,226 470.2,209.2 480.6,223.9\" fill=\"#009E73\"/><rect x=\"240\" y=\"232\" width=\"320\" height=\"64\" rx=\"10\" fill=\"#D55E00\"/><text x=\"400\" y=\"259.1\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">The gap</text><text x=\"400\" y=\"281.6\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\">the real difficulty is here</text></svg>",
  "fr": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"Ce qui est dit et ce qui est fait\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><text x=\"180\" y=\"36\" font-size=\"20\" text-anchor=\"middle\" fill=\"#0072B2\" font-weight=\"700\">Entretien : DIT</text><text x=\"620\" y=\"36\" font-size=\"20\" text-anchor=\"middle\" fill=\"#009E73\" font-weight=\"700\">Observation : FAIT</text><rect x=\"40\" y=\"56\" width=\"280\" height=\"90\" rx=\"18\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><polygon points=\"90,144 80,176 130,144\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><rect x=\"88\" y=\"136\" width=\"46\" height=\"9\" rx=\"0\" fill=\"#FFFFFF\"/><text x=\"180\" y=\"95\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">« L'application est facile,</text><text x=\"180\" y=\"122\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">je l'utilise chaque jour. »</text><rect x=\"480\" y=\"56\" width=\"280\" height=\"90\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"620\" y=\"95\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">L'ouvre, attend,</text><text x=\"620\" y=\"122\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">la ferme, puis téléphone.</text><line x1=\"230\" y1=\"176\" x2=\"325.1\" y2=\"219.2\" stroke=\"#0072B2\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"340,226 321.3,227.4 328.8,211\" fill=\"#0072B2\"/><line x1=\"570\" y1=\"150\" x2=\"475.4\" y2=\"216.6\" stroke=\"#009E73\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"462,226 470.2,209.2 480.6,223.9\" fill=\"#009E73\"/><rect x=\"240\" y=\"232\" width=\"320\" height=\"64\" rx=\"10\" fill=\"#D55E00\"/><text x=\"400\" y=\"259.1\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">L'écart</text><text x=\"400\" y=\"281.6\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\">la vraie difficulté est ici</text></svg>",
  "aeb": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"إلّي يتقال وإلّي يتعمل\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><text x=\"180\" y=\"36\" font-size=\"20\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#0072B2\" font-weight=\"700\">المقابلة: يقول</text><text x=\"620\" y=\"36\" font-size=\"20\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#009E73\" font-weight=\"700\">الملاحظة: يعمل</text><rect x=\"40\" y=\"56\" width=\"280\" height=\"90\" rx=\"18\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><polygon points=\"90,144 80,176 130,144\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><rect x=\"88\" y=\"136\" width=\"46\" height=\"9\" rx=\"0\" fill=\"#FFFFFF\"/><text x=\"180\" y=\"95\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">«التطبيق ساهل،</text><text x=\"180\" y=\"122\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">نستعملو كل يوم.»</text><rect x=\"480\" y=\"56\" width=\"280\" height=\"90\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"620\" y=\"95\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">يحلّو، يستنّى،</text><text x=\"620\" y=\"122\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">يسكّرو، ومن بعد يكلّم.</text><line x1=\"230\" y1=\"176\" x2=\"325.1\" y2=\"219.2\" stroke=\"#0072B2\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"340,226 321.3,227.4 328.8,211\" fill=\"#0072B2\"/><line x1=\"570\" y1=\"150\" x2=\"475.4\" y2=\"216.6\" stroke=\"#009E73\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"462,226 470.2,209.2 480.6,223.9\" fill=\"#009E73\"/><rect x=\"240\" y=\"232\" width=\"320\" height=\"64\" rx=\"10\" fill=\"#D55E00\"/><text x=\"400\" y=\"259.1\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">الفرق</text><text x=\"400\" y=\"281.6\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\">الصعوبة الحقيقية لهنا</text></svg>"
 },
 "caption": {
  "en": "The interview gives what the user says, the observation gives what the user does. The difference between the two is the most useful information. The example is invented.",
  "fr": "L'entretien donne ce que l'utilisateur dit, l'observation donne ce qu'il fait. L'écart entre les deux est l'information la plus utile. L'exemple est inventé.",
  "aeb": "المقابلة تعطيك شنوّة يقول المستعمل، والملاحظة تعطيك شنوّة يعمل. الفرق بيناتهم هو أهم معلومة. المثال من عندنا."
 }
},
    H(["1. Goal of Stage 1 and the Empathy sentence", "1. Objectif de l'étape 1 et phrase d'empathie", "1. هدف المرحلة الأولى وجملة التعاطف"]),
    P(["Before inventing anything, we build deep personal empathy with users through interviews and shadowing (observing them in their real environment without judging). Slide 2 of Stage 1 asks every team to complete one diagnostic sentence: 'Our users need a better way to [action] in order to [goal].'", "Avant d'inventer, nous construisons une empathie profonde par entretiens et observation (shadowing) sans jugement. La slide 2 de l'étape 1 demande de compléter : « Nos utilisateurs ont besoin d'un meilleur moyen de [action] pour [objectif]. »", "قبل ما نخترعو أيّ حاجة، لازم نبنيو تعاطف حقيقي عبر المقابلات والملاحظة <bdi dir=\"ltr\">(shadowing)</bdi> بلا أحكام. الدرس يطلب نكمّلو جملة وحدة: المستعملين متاعنا يحتاجو طريقة أحسن باش [الفعل] على خاطر [الهدف]."]),
    SL("assets/img/cours/entrepreneuriat/e1/p003_1.webp", "Etape 1_ Empathie · Slide 3", ["Slide 3: The Empathy Map captures what the user says, thinks, does and feels to uncover needs, emotions, frustrations and motivations.", "Slide 3 : La carte d'empathie capte ce que l'utilisateur dit, pense, fait et ressent.", "السلايد 3: خريطة التعاطف <bdi dir=\"ltr\">(carte d'empathie)</bdi> تجمع شنوّة يقول ويخمم ويعمل ويحسّ المستعمل."]),
    H(["2. Anatomy of the Empathy Map", "2. Structure de la carte d'empathie", "2. مكوّنات خريطة التعاطف"]),
    P(["The <dfn data-g=\"empathy_map\">Empathy Map</dfn> organises raw field evidence into four quadrants around the user — Says, Thinks, Does, Feels (sometimes complemented by Sees and Hears) — plus two synthesis zones at the bottom: Pains (fears, obstacles, frustrations) and Gains (hopes, success criteria). Watch out for the gap between Says and Does: people often say one thing in an interview yet behave differently in real life!", "La <dfn data-g=\"empathy_map\">carte d'empathie</dfn> organise les données terrain en quatre quadrants — Dit, Pense, Fait, Ressent (parfois complétés par Voit et Entend) — plus deux synthèses : Douleurs (frustrations, peurs) et Gains (motivations). Attention à l'écart entre ce que l'utilisateur dit et ce qu'il fait réellement !", "خريطة التعاطف <dfn data-g=\"empathy_map\">Empathy Map</dfn> ترتّب معطيات الميدان في أربعة مربّعات: يقول، يخمم، يعمل، ويحسّ، وتحتهم الوجايع والمكاسب. ردّ بالك للفرق بين شنوّة يقول المستعمل وشنوّة يعمل بصح!"]),
    SV(svgEmp, ["Empathy Map structure applied to Mabrouka (Wasla project): qualitative emotions and behaviours, NOT raw statistics.", "Structure de la carte d'empathie appliquée à Mabrouka (projet Wasla) : émotions et comportements, PAS de simples statistiques.", "خريطة التعاطف <bdi dir=\"ltr\">(carte d'empathie)</bdi> لمبروكة في مشروع وصلة: مشاعر وسلوكيات، موش أرقام وإحصائيات برك."]),
    C("intuition", ["Exam trap: what does NOT belong in an Empathy Map?", "Piège d'examen : ce qui n'est PAS l'objectif d'une carte d'empathie", "فخّ الامتحان: شنوّة اللي موش هدف خريطة التعاطف؟"], ["Exam 2025 asks about the Empathy Map three times (Q10, Q21, Q26)! Every time, the wrong options try to trick you with raw demographics (age, gender, average income), TV hours, distribution channels, or financial data. An Empathy Map is strictly about emotional, psychological and behavioural needs, frustrations and motivations.", "L'examen 2025 pose trois questions sur la carte d'empathie (Q10, Q21, Q26) ! À chaque fois, les pièges proposent des données démographiques brutes (âge, revenu moyen), des canaux de distribution ou des données financières. La carte d'empathie vise uniquement les besoins émotionnels, psychologiques et comportementaux, les frustrations et les motivations.", "امتحان 2025 سأل ثلاث مرّات على خريطة التعاطف (" + Bd("Q10, Q21, Q26") + ")! ديما الخيارات الغالطة تحكي على العمر والدخل المالي وقنوات التوزيع. خريطة التعاطف هدفها الوحيد: المشاعر، الوجايع، الدوافع والاحتياجات السلوكية."]),
    C("example", ["Worked example: energy-saving product for urban households", "Exemple concret : réduire la consommation d'énergie en ville", "مثال: منتوج ينقّص استهلاك الضوّ في الديار"], ["Suppose you build a device to cut household electricity bills in Tunis. In your Empathy Map, the most relevant entry is NOT 'average household income' or 'hours spent watching TV', but 'frustrations about unpredictable summer STEG bills and anxiety about environmental impact' (Exam 2025 Q26).", "Si vous concevez un produit pour réduire la facture d'électricité en ville, l'information clé de la carte d'empathie n'est pas le revenu moyen, mais les frustrations face aux factures d'électricité et la préoccupation pour l'impact environnemental (Examen 2025 Q26).", "كان تخدم على منتوج ينقّص فاتورة الضوّ، أهمّ معلومة في خريطة التعاطف هي قلق العائلات من فواتير الستاغ وخوفهم على البيئة، موش الدخل الشهري (امتحان 2025 " + Bd("Q26") + ")."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["What is the primary objective of an Empathy Map?", "Quel est l'objectif principal d'une carte d'empathie ?", "شنوّة الهدف الرئيسي من خريطة التعاطف؟"],
        o: [["To compute the startup's break-even point", "Calculer le seuil de rentabilité de la start-up", "حساب عتبة المردودية"], ["To identify emotional, psychological and behavioural needs, frustrations and motivations", "Identifier les besoins émotionnels, psychologiques et comportementaux, frustrations et motivations", "تحديد الاحتياجات العاطفية والنفسية والسلوكية والوجايع والدوافع"], ["To list competing companies' prices", "Lister les prix des concurrents", "تعداد أسعار المنافسين"]], a: 1,
        w: [["That belongs to financial analysis / BMC.", "Cela relève du BMC et du chiffrage financier.", "هذا متاع نموذج العمل والحسابات."], OK, ["That belongs to Competitive Benchmarking.", "Cela relève du benchmarking concurrentiel.", "هذا متاع المقارنة المرجعية."]],
        e: ["Empathy Map = Say, Think, Do, Feel, Pains, Gains (Exam 2025 Q10).", "Carte d'empathie = Dit, Pense, Fait, Ressent, Douleurs, Gains (Examen 2025 Q10).", "خريطة التعاطف تركّز على المشاعر والسلوكيات والوجايع."] },
      { q: ["Which information is MOST relevant to put in an Empathy Map for farmers managing water?", "Quelle information est la PLUS pertinente dans une carte d'empathie pour des agriculteurs gérant l'eau ?", "شنوّة أهمّ معلومة نحطّوها في خريطة التعاطف لفلاّحة يسيّرو في الماء؟"],
        o: [["Their fear of water shortage and motivation to optimise irrigation", "Leur peur d'une pénurie d'eau et leur envie d'optimiser la gestion des ressources", "خوفهم من نقص الماء ورغبتهم في تحسين الريّ"], ["Their age and gender statistics only", "Uniquement leurs statistiques d'âge et de sexe", "أعمارهم وجنسهم برك"], ["The app's advertising channels", "Les canaux publicitaires de l'application", "قنوات الإشهار متاع التطبيق"]], a: 0,
        w: [OK, ["Raw demographics do not explain emotions or pain points.", "La démographie brute n'explique pas les émotions.", "الإحصائيات الخام ما تفسّرش المشاعر."], ["Channels belong to BMC, not Empathy Map.", "Les canaux appartiennent au BMC.", "قنوات التوزيع في " + Bd("BMC") + "."]],
        e: ["Exam 2025 Q21: emotions (fear of drought) and motivations sit at the heart of the Empathy Map.", "Examen 2025 Q21 : émotions et motivations sont au cœur de la carte d'empathie.", "امتحان 2025 " + Bd("Q21") + ": المشاعر والدوافع في قلب خريطة التعاطف."] }
    ])
  ]);

  /* ---------- p03 persona ---------- */
  var svgPer = '<svg viewBox="0 0 560 195" xmlns="http://www.w3.org/2000/svg"><g font-size="12" font-family="system-ui,sans-serif">'
    + '<rect x="10" y="12" width="165" height="170" rx="10" fill="#E69F0022" stroke="#E69F00" stroke-width="2"/>'
    + '<circle cx="92" cy="56" r="24" fill="#E69F0055" stroke="#E69F00" stroke-width="2"/><text x="92" y="61" text-anchor="middle" font-weight="700" fill="currentColor">Mabrouka</text>'
    + '<text x="22" y="102" font-weight="700" fill="currentColor">Role: Caregiver (48)</text>'
    + '<text x="22" y="122" fill="currentColor">Loc: Foussana, Kasserine</text>'
    + '<text x="22" y="142" fill="currentColor">Tech: Basic keypad phone</text>'
    + '<text x="22" y="162" fill="currentColor">Net: No home Internet</text>'
    + '<rect x="190" y="12" width="360" height="50" rx="8" fill="#0072B222" stroke="#0072B2"/><text x="202" y="32" font-weight="700" fill="currentColor">Role Objectives (Objectifs)</text><text x="202" y="50" fill="currentColor">Keep her diabetic father safe; reach the nurse fast in storms</text>'
    + '<rect x="190" y="72" width="360" height="50" rx="8" fill="#009E7322" stroke="#009E73"/><text x="202" y="92" font-weight="700" fill="currentColor">Decisions &amp; Criteria (Décisions)</text><text x="202" y="110" fill="currentColor">Call, send a neighbour, or wait? Needs certainty call arrived</text>'
    + '<rect x="190" y="132" width="360" height="50" rx="8" fill="#D55E0022" stroke="#D55E00"/><text x="202" y="152" font-weight="700" fill="currentColor">Challenges &amp; Pain Points (Défis)</text><text x="202" y="170" fill="currentColor">STEG outage kills cell tower; snow blocks road; silence causes panic</text>'
    + '</g></svg>';

  pg("p03", ["Turning field data into a concrete user archetype", "Transformer les données terrain en un profil utilisateur concret", "تحويل معطيات الميدان لشخصية نموذجية <bdi dir=\"ltr\">(profil utilisateur)</bdi> حقيقية"], [
    H(["1. What a Persona is (and why we need one)", "1. Qu'est-ce qu'un Persona (et pourquoi il est indispensable)", "1. شنوّة الـ Persona وعلاش نستحقّوه"]),
    P(["A <dfn data-g=\"persona\">Persona</dfn> is a concrete archetype representing a target user group, built from real field data (never invented from thin air). Its purpose is to give a real face, context, constraints and goals to the target audience so the engineering team never designs for an abstract 'average user'.", "Un <dfn data-g=\"persona\">Persona</dfn> est un profil type d'utilisateur construit à partir de données terrain. Son objectif est de donner un visage concret au public cible et d'éviter de concevoir une solution pour un utilisateur abstrait.", "الشخصية النموذجية <dfn data-g=\"persona\">Persona</dfn> هي ملفّ لمستعمل نموذجي مبني على معطيات الميدان، باش نعطيو وجه حقيقي للفئة المستهدفة وما نصمّموش لـ مستعمل خيالي."]),
    SL("assets/img/cours/entrepreneuriat/e2/p002_1.webp", "Etape_2_Definition_Classroom · Slide 2", ["Stage 2 Slide 2: Deepening the persona — Role objectives, Decisions, Challenges and difficulties, Pain points.", "Étape 2 Slide 2 : Approfondissement du persona — Objectifs liés au rôle, Décisions, Défis et difficultés.", "السلايد 2 من المرحلة الثانية: تعميق الـ " + Bd("Persona") + " حسب الأهداف والقرارات والتحدّيات."]),
    SV(svgPer, ["A strong persona links context, role objectives, decision criteria and field-verified pain points.", "Un bon persona relie contexte, objectifs liés au rôle, critères de décision et obstacles vérifiés sur le terrain.", "الشخصية <bdi dir=\"ltr\">(persona)</bdi> القويّة تربط بين الظروف والأهداف ومعايير القرار <bdi dir=\"ltr\">(critères de décision)</bdi> والصعوبات الميدانية."]),
    H(["2. Relevant vs irrelevant data in a Persona", "2. Données pertinentes vs non pertinentes dans un Persona", "2. المعطيات المهمّة ضد الزايدة في الـ Persona"]),
    P(["A classic student mistake is filling a persona card with trivia (favourite music, astrological sign, random hobbies) that has zero link to the problem. Always pick attributes that directly constrain the solution: location, equipment/connectivity, habits related to the problem, barriers to access, organisation/role, and whether this person is the priority target.", "Erreur classique : remplir la fiche persona avec des détails inutiles (goûts musicaux, loisirs sans lien). Choisissez toujours des données liées au problème : lieu de résidence, équipement/connectivité, habitudes d'usage, obstacles d'accès, rôle/organisation et cible prioritaire.", "غلطة مشهورة عند الطلبة: يعمّرو الـ " + Bd("Persona") + " بتفاصيل ما عندها حتّى علاقة بالمشكل كيف نوع الموسيقى. ديما اختار معطيات تأثّر على الحلّ: البلاصة، التجهيزات والأنترنت، العادات، والعوائق."]),
    C("intuition", ["Why 'rural student' beats 'Ahmed, 20, likes football'", "Pourquoi les obstacles d'accès comptent plus que les loisirs", "علاش عوائق النفاذ أهمّ من الهوايات"], ["In Exam 2025 Q35 (digital education in rural areas), the right persona data is residence, internet habits, and barriers to digital education — NOT music preferences or family size. In Exam 2026 Section 1, you must fill 5 exact fields: Persona, Function/Role, Organisation, Localisation, Priority Target.", "Dans l'examen 2025 Q35 (éducation numérique en zone rurale), les données pertinentes sont le lieu de résidence, les habitudes internet et les obstacles d'accès — pas les goûts musicaux. Dans l'examen 2026 Section 1, il faut remplir 5 champs précis : Persona, Fonction/rôle, Organisation, Localisation, Cible prioritaire.", "في امتحان 2025 " + Bd("Q35") + " (التعليم الرقمي في الريف)، أهمّ معطيات هي السكنى وعادات الأنترنت وعوائق النفاذ، موش الموسيقى. وفي امتحان 2026 القسم 1، لازم تعمّر 5 خانات بالضبط."]),
    C("example", ["Worked example: Exam 2026 Persona table filled for Wasla", "Exemple : tableau Persona (Examen 2026) rempli pour Wasla", "مثال: جدول امتحان 2026 معمّر لمشروع وصلة"], ["Persona: Mabrouka, 48 years old | Function/Role: Family caregiver for her diabetic father | Organisation: Rural household (douar Ain Djnane) | Localisation: Foussana delegation, Kasserine governorate | Priority target: Yes — primary end user facing winter power/network blackouts.", "Persona : Mabrouka, 48 ans | Fonction / rôle : Aidante familiale de son père diabétique | Organisation : Foyer rural (douar Aïn Djnane) | Localisation : Délégation de Foussana, gouvernorat de Kasserine | Cible prioritaire : Oui — utilisatrice finale principale en zone blanche.", "الشخصية <bdi dir=\"ltr\">(Persona)</bdi>: مبروكة، 48 سنة | الدور: مرافقة عائلية لبوها المريض | المؤسّسة: عائلة ريفية بدوّار عين جنان | المكان: فوسانة، القصرين | الفئة ذات الأولوية <bdi dir=\"ltr\">(Cible prioritaire)</bdi>: نعم، المستعمل النهائي <bdi dir=\"ltr\">(utilisatrice finale)</bdi> الأوّل في المناطق البيضاء <bdi dir=\"ltr\">(zone blanche)</bdi>."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["For a rural digital-education platform, which data is MOST relevant for a student Persona?", "Pour une plateforme d'éducation numérique rurale, quelle donnée est la PLUS pertinente pour le Persona étudiant ?", "لمنصّة تعليم رقمي في الريف، شنوّة أهمّ معطى للـ " + Bd("Persona") + "؟"],
        o: [["Favourite music and hobbies", "Ses préférences de musique et loisirs", "الموسيقى والهوايات"], ["Place of residence, internet habits and barriers to digital access", "Son lieu de résidence, ses habitudes internet et ses obstacles d'accès", "بلاصة السكنى، عادات الأنترنت، وعوائق النفاذ"], ["Favourite food only", "Uniquement son plat préféré", "أكلتو المفضّلة برك"]], a: 1,
        w: [["Irrelevant to digital access design.", "Sans lien avec le problème d'accès.", "ما عندهاش علاقة بالمشكل."], OK, ["Irrelevant to education technology.", "Aucun lien avec la solution.", "ما تأثّرش على الحلّ."]],
        e: ["Exam 2025 Q35: always select persona data tied to the user's real barriers.", "Examen 2025 Q35 : toujours retenir les données liées aux obstacles réels.", "امتحان 2025 " + Bd("Q35") + ": ديما المعطيات المربوطة بالعوائق الحقيقية."] },
      { tf: false, q: ["A Persona should be invented purely from the team's imagination without field data.", "Un Persona doit être inventé uniquement par l'imagination de l'équipe sans données terrain.", "الـ " + Bd("Persona") + " يتصنع من خيال الفريق برك بلا معطيات ميدانية."],
        e: ["False: Stage 1 Slide 4 states a Persona is built from gathered field data.", "Faux : un Persona est construit à partir des données recueillies sur le terrain.", "غلط: الـ " + Bd("Persona") + " يتبنى على معطيات الميدان."] }
    ])
  ]);

  /* ---------- p04 customer journey ---------- */
  var svgCJ = '<svg viewBox="0 0 600 205" xmlns="http://www.w3.org/2000/svg"><g font-size="11.5" font-family="system-ui,sans-serif">'
    + '<rect x="10" y="15" width="110" height="44" rx="6" fill="#0072B222" stroke="#0072B2"/><text x="65" y="34" text-anchor="middle" font-weight="700" fill="currentColor">1. Awareness</text><text x="65" y="50" text-anchor="middle" fill="currentColor">Reads articles</text>'
    + '<rect x="128" y="15" width="110" height="44" rx="6" fill="#56B4E922" stroke="#56B4E9"/><text x="183" y="34" text-anchor="middle" font-weight="700" fill="currentColor">2. Consideration</text><text x="183" y="50" text-anchor="middle" fill="currentColor">Checks reviews</text>'
    + '<rect x="246" y="15" width="110" height="44" rx="6" fill="#E69F0022" stroke="#E69F00"/><text x="301" y="34" text-anchor="middle" font-weight="700" fill="currentColor">3. Purchase</text><text x="301" y="50" text-anchor="middle" fill="currentColor">Orders / pays</text>'
    + '<rect x="364" y="15" width="110" height="44" rx="6" fill="#009E7322" stroke="#009E73"/><text x="419" y="34" text-anchor="middle" font-weight="700" fill="currentColor">4. Use</text><text x="419" y="50" text-anchor="middle" fill="currentColor">Daily experience</text>'
    + '<rect x="482" y="15" width="108" height="44" rx="6" fill="#CC79A722" stroke="#CC79A7"/><text x="536" y="34" text-anchor="middle" font-weight="700" fill="currentColor">5. Advocacy</text><text x="536" y="50" text-anchor="middle" fill="currentColor">Recommends</text>'
    + '<line x1="15" y1="125" x2="585" y2="125" stroke="currentColor" stroke-dasharray="4 4" opacity="0.4"/>'
    + '<path d="M65 115 C115 115, 140 165, 183 160 C230 155, 260 175, 301 168 C345 160, 380 90, 419 92 C465 94, 495 78, 536 82" fill="none" stroke="#E69F00" stroke-width="3"/>'
    + '<circle cx="183" cy="160" r="6" fill="#D55E00"/><circle cx="301" cy="168" r="6" fill="#D55E00"/><circle cx="419" cy="92" r="6" fill="#009E73"/>'
    + '<text x="183" y="185" text-anchor="middle" fill="#D55E00" font-weight="700">Friction point</text>'
    + '<text x="301" y="195" text-anchor="middle" fill="#D55E00" font-weight="700">Pain peak (opportunity!)</text>'
    + '<text x="419" y="80" text-anchor="middle" fill="#009E73" font-weight="700">Delight moment</text>'
    + '</g></svg>';

  pg("p04", ["Mapping every touchpoint, emotion and friction point (B2C and B2B)", "Cartographier chaque point de contact, émotion et friction (BtoC et BtoB)", "رسم كل نقطة تماس <bdi dir=\"ltr\">(point de contact)</bdi> وشعور ونقطة احتكاك <bdi dir=\"ltr\">(friction)</bdi> في رحلة الحريف"], [
    H(["1. What the Customer Journey Map reveals", "1. Ce que révèle le parcours utilisateur (Customer Journey Map)", "1. شنوّة تكشف رحلة الحريف"]),
    P(["While an Empathy Map is a snapshot of the user, the <dfn data-g=\"customer_journey\">Customer Journey Map</dfn> is a movie over time. It traces every step a user takes to reach a goal: their actions, the touchpoints (website, shop, phone, SMS, nurse), their emotional curve (happy vs frustrated), and the friction points where the current experience breaks down. Each friction point is a direct opportunity for innovation.", "Alors que la carte d'empathie est une photo, le <dfn data-g=\"customer_journey\">Customer Journey Map</dfn> est un film dans le temps. Il décrit chaque étape vécue par l'utilisateur : actions, points de contact (touchpoints), émotions et difficultés rencontrées. Chaque point de friction devient une opportunité concrète d'amélioration.", "خريطة التعاطف <bdi dir=\"ltr\">(carte d'empathie)</bdi> تصويرة ثابتة، أمّا <dfn data-g=\"customer_journey\">رحلة الحريف</dfn> <bdi dir=\"ltr\">(Customer Journey Map)</bdi> فهي فيلم كامل في الزمن: تتبّع المراحل، نقاط التماس <bdi dir=\"ltr\">(touchpoints)</bdi>، منحنى المشاعر ونقاط الاحتكاك <bdi dir=\"ltr\">(points de friction)</bdi>. كل نقطة وجيعة هي فرصة للابتكار."]),
    SL("assets/img/cours/entrepreneuriat/e1/p005_1.webp", "Etape 1_ Empathie · Slide 5", ["Slide 5: User Journey Map — steps, actions, emotions and difficulties to spot friction points and improvement opportunities.", "Slide 5 : Parcours utilisateur — étapes, actions, émotions et difficultés pour repérer les frictions.", "السلايد 5: رحلة المستعمل <bdi dir=\"ltr\">(Parcours utilisateur)</bdi> لكشف نقاط الاحتكاك <bdi dir=\"ltr\">(frictions)</bdi> وفرص التحسين."]),
    SV(svgCJ, ["Emotional curve across the 5 classic journey stages: every dip in the curve marks a friction point to fix.", "Courbe émotionnelle sur les 5 étapes classiques : chaque creux marque un point de friction à résoudre.", "منحنى المشاعر <bdi dir=\"ltr\">(Courbe émotionnelle)</bdi> عبر 5 مراحل: كل هبوط في المنحنى يعني نقطة احتكاك <bdi dir=\"ltr\">(point de friction)</bdi> لازم نصلّحوها."]),
    H(["2. B2C vs B2B Customer Journeys", "2. Parcours BtoC vs parcours BtoB", "2. الفرق بين رحلة B2C ورحلة B2B"]),
    P(["Slides 12 and 13 of the main deck highlight two distinct journeys. In B2C (Business-to-Consumer), an individual user discovers, evaluates, buys and uses a product quickly (e.g., buying a portable water filter or ordering eco-bike delivery). In B2B (Business-to-Business) or B2G (Business-to-Government), the cycle is longer and involves multiple stakeholders: technical evaluators, budget approvers, end users and maintenance teams.", "Les slides 12 et 13 distinguent deux parcours. En BtoC, un individu découvre, compare, achète et utilise vite (filtre à eau, livraison à vélo). En BtoB (ou BtoG), le cycle décisionnel est plus long et implique plusieurs acteurs : évaluateurs techniques, décideurs budgétaires, utilisateurs finaux.", "الدرس يفرّق بين " + Bd("B2C") + " (حريف فردي يكتشف ويقارن ويشري بسرعة) و " + Bd("B2B / B2G") + " (دورة قرار أطول فيها برشا أطراف: تقنيين ومقرّرين ومستعملين)."]),
    SL("assets/img/cours/entrepreneuriat/dt/p012_1.webp", "DESIGN THINKING_INSAT2026 · Slide 12", ["Slide 12: BtoC Customer Journey Map across touchpoints.", "Slide 12 : Exemple de BtoC Customer Journey Map.", "السلايد 12: مثال لرحلة الحريف في " + Bd("BtoC") + "."]),
    C("intuition", ["Spotting the exact stage in an exam scenario", "Repérer la bonne étape dans un scénario d'examen", "كيفاش تلقط المرحلة الصحيحة في الامتحان"], ["Read the verb in the question carefully! If the question says 'a customer starts looking for a solution' (Exam 2025 Q16), that is the Awareness stage (reading articles about contaminated water). Before placing an order (Exam 2025 Q30), checking delivery reviews is the Consideration touchpoint.", "Lisez bien le verbe de l'énoncé ! Si le client « commence à chercher une solution » (Examen 2025 Q16), on est en phase de découverte (consulter des articles). Avant de commander (Q30), lire les avis sur l'efficacité de la livraison est un point de contact clé de considération.", "اقرا السؤال بالباهي! كي يقلّك الحريف بدا يلوج على حلّ (امتحان 2025 " + Bd("Q16") + ") يعني مرحلة الاكتشاف، وكي يثبّت في التقييمات قبل الطلب (" + Bd("Q30") + ") يعني مرحلة المقارنة."]),
    C("example", ["Worked example: Mabrouka's storm-night journey (Wasla)", "Exemple : le parcours de Mabrouka une nuit de tempête (Wasla)", "مثال: رحلة مبروكة ليلة عاصفة في مشروع وصلة"], ["1. Weather alert (charges phone, calm) -> 2. STEG power cut (lights candles, worried) -> 3. Network lost ('No service', anxious) -> 4. Father feels ill (panic peak!) -> 5. Walks outside in snow to find signal (extreme danger) -> 6. Delayed help. Friction peaks at steps 3-5; Wasla directly eliminates that valley.", "1. Alerte météo -> 2. Coupure STEG -> 3. Réseau perdu -> 4. Malaise du père (pic d'angoisse) -> 5. Sortir dans la neige chercher du réseau -> 6. Secours tardifs. Le pic de friction aux étapes 3-5 est exactement ce que Wasla supprime.", "1. نشرة جوية -> 2. قصّان الضوّ -> 3. انقطاع الشبكة -> 4. مرض الأب (أقصى خوف) -> 5. طلوع الجبل في الثلج. نقاط الاحتكاك في 3 و 4 و 5 هي اللي مشروع وصلة جا يحلّها."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["Why is the Customer Journey Map essential when building a sustainable product?", "Pourquoi le Customer Journey est-il essentiel pour concevoir un produit durable ?", "علاش رحلة الحريف أساسية في تصميم منتوج مستدام؟"],
        o: [["To measure sales revenue only", "Pour mesurer uniquement les ventes", "لحساب المبيعات برك"], ["To identify key customer touchpoints and optimise the experience at every stage", "Pour identifier les moments clés de contact et optimiser l'expérience à chaque étape", "لتحديد نقاط التماس المهمّة وتحسين التجربة في كل مرحلة"], ["To write software code faster", "Pour coder plus vite", "باش نبرمجو أسرع"]], a: 1,
        w: [["Sales metrics are not the journey map's goal.", "Les ventes ne suffisent pas à décrire l'expérience.", "المبيعات وحدها ما توصفش التجربة."], OK, ["It is a UX/design tool, not an IDE.", "C'est un outil d'expérience utilisateur.", "هي أداة تجربة مستعمل موش برمجة."]],
        e: ["Exam 2025 Q12: touchpoints + stage-by-stage optimisation.", "Examen 2025 Q12 : moments clés de contact et optimisation.", "امتحان 2025 " + Bd("Q12") + ": نقاط التماس وتحسين التجربة."] },
      { q: ["How does a B2B Customer Journey mainly differ from a B2C one?", "Comment un Customer Journey BtoB diffère-t-il surtout d'un BtoC ?", "في شنوّة تختلف رحلة " + Bd("B2B") + " على " + Bd("B2C") + "؟"],
        o: [["B2B involves longer decision cycles and multiple stakeholders", "Le BtoB implique des cycles plus longs et plusieurs décideurs", "في " + Bd("B2B") + " دورة القرار أطول وفيها برشا أطراف"], ["B2B has no touchpoints", "Le BtoB n'a aucun point de contact", "ما فيهاش نقاط تماس"], ["B2B never uses prototypes", "Le BtoB n'utilise jamais de prototypes", "ما تستعملش نماذج أوّلية"]], a: 0,
        w: [OK, ["B2B has many touchpoints (demos, contracts, support).", "Le BtoB comporte de nombreux points de contact.", "بالعكس فيها برشا نقاط تماس."], ["B2B relies heavily on PoCs and pilots.", "Le BtoB utilise beaucoup les PoC et pilotes.", "بالعكس تعتمد برشا على الـ " + Bd("PoC") + "."]],
        e: ["B2B/B2G journeys include evaluators, payers, end users and partners.", "Les parcours BtoB/BtoG impliquent évaluateurs, payeurs et utilisateurs.", "رحلة " + Bd("B2B") + " فيها مقرّرين ومستعملين ومموّلين."] }
    ])
  ]);

  /* ---------- p05 quiz ---------- */
  pg("p05", ["Graded check on Empathy Map, Persona and Customer Journey", "Évaluation sur la Carte d'empathie, le Persona et le Customer Journey", "اختبار مقيّم على أدوات التعاطف"], [
    Q(["Module 1 QCM (10 questions)", "QCM du module 1 (10 questions)", "اختبار الموديل 1 (10 أسئلة)"], [
      { q: ["What are the four main quadrants of an Empathy Map?", "Quels sont les quatre quadrants principaux d'une carte d'empathie ?", "شنوّة المربّعات الأربعة الرئيسية في خريطة التعاطف؟"],
        o: [["Says, Thinks, Does, Feels", "Dit, Pense, Fait, Ressent", "يقول، يخمم، يعمل، يحسّ"], ["Price, Product, Place, Promotion", "Prix, Produit, Place, Promotion", "السوم، المنتوج، المكان، الإشهار"], ["Strengths, Weaknesses, Opportunities, Threats", "Forces, Faiblesses, Opportunités, Menaces", "نقاط القوّة والضعف والفرص والتهديدات"]], a: 0,
        w: [OK, ["That is the 4P marketing mix.", "Ce sont les 4P du marketing.", "هاذم الـ " + Bd("4P") + " متاع التسويق."], ["That is a SWOT analysis.", "C'est une analyse SWOT.", "هذا تحليل " + Bd("SWOT") + "."]],
        e: ["Stage 1 Slide 3: Says, Thinks, Does, Feels (+ Pains & Gains).", "Étape 1 Slide 3 : Dit, Pense, Fait, Ressent.", "المرحلة 1 السلايد 3: يقول، يخمم، يعمل، يحسّ."] },
      { q: ["Which attitude is required during Stage 1 user interviews?", "Quelle attitude est exigée lors des entretiens d'empathie ?", "شنوّة السلوك اللازم في مقابلات التعاطف؟"],
        o: [["Non-judgmental listening and observation", "Écoute bienveillante sans jugement et observation", "الاستماع والملاحظة من غير أحكام مسبقة"], ["Convincing the user to buy your idea immediately", "Convaincre l'utilisateur d'acheter votre idée tout de suite", "إقناع المستعمل يشري فكرتك توّا"], ["Interrupting to explain your technology", "Interrompre pour expliquer votre technologie", "مقاطعتو باش تفسّرلو التكنولوجيا"]], a: 0,
        w: [OK, ["Selling biases the interview and hides true needs.", "Vendre biaise l'entretien et masque les vrais besoins.", "البيع يفسّد المقابلة ويخبّي الحاجة الحقيقية."], ["Empathy is about listening, not pitching.", "L'empathie consiste à écouter, pas à pitcher.", "التعاطف للاستماع موش للعرض."]],
        e: ["Stanford d.school Slide 7: Interviews, Shadowing, Seek to understand, Non-judgmental.", "Slide 7 : entretiens, shadowing, chercher à comprendre, sans jugement.", "السلايد 7: اسمع ولاحظ من غير أحكام."] },
      { q: ["What is the main risk of designing WITHOUT a Persona?", "Quel est le risque principal si l'on conçoit SANS Persona ?", "شنوّة أكبر خطر كي تصمّم من غير " + Bd("Persona") + "؟"],
        o: [["Designing for an abstract, imaginary user whose real constraints are missed", "Concevoir pour un utilisateur abstrait dont on ignore les contraintes réelles", "تصمّم لمستعمل خيالي وتتجاهل قيودو الحقيقية"], ["Spending too little money", "Dépenser trop peu d'argent", "تصرف شويّة فلوس"], ["Having too many interviews", "Avoir trop d'entretiens", "تعمل برشا مقابلات"]], a: 0,
        w: [OK, ["Not a risk of missing a persona.", "Pas lié à l'absence de persona.", "ما عندهاش علاقة."], ["More field evidence is helpful, not harmful.", "Les preuves terrain sont utiles.", "معطيات الميدان ديما مفيدة."]],
        e: ["Stage 1 Slide 4: give a concrete face to avoid an abstract user.", "Étape 1 Slide 4 : éviter un utilisateur abstrait.", "السلايد 4: باش تتفادى مستعمل خيالي."] },
      { q: ["In a Customer Journey Map, a sudden drop in the user's emotional curve indicates:", "Dans un Customer Journey, une chute brutale de la courbe émotionnelle indique :", "في رحلة الحريف، هبوط منحنى المشاعر فجأة يعني:"],
        o: [["A friction point and an opportunity for improvement", "Un point de friction et une opportunité d'amélioration", "نقطة احتكاك وفرصة للتحسين"], ["A finished product", "Un produit terminé", "منتوج جاهز"], ["High profit margin", "Une forte marge bénéficiaire", "هامش ربح كبير"]], a: 0,
        w: [OK, ["A negative emotion means an unsolved pain.", "Une émotion négative signale une douleur non résolue.", "شعور سلبي يعني مشكل مازال ما تحلّش."], ["Emotions do not measure profit directly.", "Les émotions ne mesurent pas la marge.", "المشاعر ما تقيسش الربح مباشرة."]],
        e: ["Stage 1 Slide 5: identify friction points and improvement opportunities.", "Étape 1 Slide 5 : repérer les points de friction.", "السلايد 5: كشف نقاط الاحتكاك وفرص التحسين."] },
      { tf: true, q: ["Shadowing means observing users in their real daily environment to spot behaviours they might forget to mention.", "Le shadowing consiste à observer les utilisateurs dans leur environnement réel pour repérer des comportements non dits.", "الملاحظة الميدانية " + Bd("Shadowing") + " معناها تتبّع المستعمل في محيطو الحقيقي باش تلقط تصرّفات ينسى يحكي عليها."],
        e: ["True: users often forget workarounds they do out of habit.", "Vrai : les utilisateurs oublient souvent leurs contournements habituels.", "صحيح: الناس ينساو يحكيو على الحلول الترقيعية اللي يعملوها بالعادة."] },
      { q: ["Which item should be EXCLUDED from an Empathy Map for an energy-saving home product?", "Quel élément est le MOINS pertinent dans la carte d'empathie d'un produit d'économie d'énergie ?", "شنوّة أقلّ معلومة مفيدة في خريطة التعاطف لمنتوج يقتصد في الضوّ؟"],
        o: [["Frustrations over high electricity bills", "Frustrations face aux factures d'électricité", "القلق من فواتير الضوّ الغالية"], ["Worries about environmental impact", "Préoccupations sur l'impact environnemental", "الخوف على البيئة"], ["Number of hours spent watching TV per week", "Nombre d'heures passées devant la télévision par semaine", "عدد ساعات التفرّج في التلفزة في الجمعة"]], a: 2,
        w: [["Core pain point!", "Douleur centrale !", "وجيعة أساسية!"], ["Core motivation/value!", "Motivation centrale !", "دافع أساسي!"], OK],
        e: ["Exam 2025 Q26: TV hours do not capture user pains or emotions.", "Examen 2025 Q26 : les heures de TV ne capturent ni douleurs ni émotions.", "امتحان 2025 " + Bd("Q26") + ": ساعات التلفزة ما تعبّرش على الوجيعة."] },
      { q: ["In Exam 2026 Section 1, which 5 fields describe the project Persona?", "Dans l'examen 2026 Section 1, quels 5 champs décrivent le Persona ?", "في امتحان 2026 القسم 1، شنوّة الخمسة خانات متاع الـ " + Bd("Persona") + "؟"],
        o: [["Persona, Function/role, Organisation, Localisation, Priority target", "Persona, Fonction/rôle, Organisation, Localisation, Cible prioritaire", "الشخصية، الوظيفة/الدور، المؤسّسة، المكان، الفئة ذات الأولوية"], ["Price, Cost, Margin, Tax, Profit", "Prix, Coût, Marge, Taxe, Profit", "السوم، الكلفة، الهامش، الأداء، الربح"], ["CPU, RAM, Disk, Battery, Antenna", "CPU, RAM, Disque, Batterie, Antenne", "المعالج، الذاكرة، القرص، البطارية، الهوائي"]], a: 0,
        w: [OK, ["Those are financial terms.", "Ce sont des termes financiers.", "هاذم معطيات مالية."], ["Those are hardware specs.", "Ce sont des specs matérielles.", "هاذم مواصفات تقنية."]],
        e: ["Exam 2026 Section 1 exact table columns.", "Tableau exact de la Section 1 de l'examen 2026.", "نفس خانات جدول القسم 1 في امتحان 2026."] },
      { q: ["A rural customer begins searching for a way to get safe drinking water. Which Customer Journey touchpoint matches this start?", "Un client rural commence à chercher une solution pour l'eau potable. Quel point de contact correspond à ce début ?", "حريف ريفي بدا يلوج على حلّ للماء الصالح للشراب، أما نقطة تماس توافق البداية هاذي؟"],
        o: [["Reading articles on the health effects of contaminated water", "Consulter des articles sur les effets de l'eau contaminée sur la santé", "قراءة مقالات على خطر الماء الملوّث على الصحّة"], ["Recommending the filter to friends", "Recommander le filtre à ses amis", "ينصح صحابو بالفلتر"], ["Receiving a replacement cartridge one year later", "Recevoir une cartouche de rechange un an plus tard", "استلام قطعة غيار بعد عام"]], a: 0,
        w: [OK, ["Advocacy is the very last stage.", "La recommandation est la dernière étape.", "التوصية تجي في الآخر بالكل."], ["Retention/post-use comes much later.", "La maintenance vient bien plus tard.", "الصيانة تجي بعد الاستعمال."]],
        e: ["Exam 2025 Q16: Awareness / discovery starts when the user researches the problem.", "Examen 2025 Q16 : la découverte commence quand l'utilisateur se renseigne.", "امتحان 2025 " + Bd("Q16") + ": مرحلة الاكتشاف تبدا بالبحث على المشكل."] },
      { tf: true, q: ["In Stage 2 Slide 2, deepening a Persona requires identifying role objectives, decisions, and challenges.", "Dans l'étape 2 Slide 2, approfondir un Persona implique d'identifier objectifs liés au rôle, décisions et défis.", "تعميق الـ " + Bd("Persona") + " يطلب تحديد أهداف الدور، القرارات، والتحدّيات."],
        e: ["True: Etape_2_Definition_Classroom Slide 2 lists exactly these dimensions.", "Vrai : Étape 2 Slide 2 liste exactement ces dimensions.", "صحيح: السلايد 2 من المرحلة الثانية تذكرهم بالضبط."] },
      { q: ["Which sentence template closes the Empathy introduction (Stage 1 Slide 2)?", "Quel modèle de phrase conclut l'introduction à l'empathie (Étape 1 Slide 2) ?", "شنوّة القالب اللي نكمّلوه في مقدّمة التعاطف؟"],
        o: [["Our users need a better way to [action] in order to [goal].", "Nos utilisateurs ont besoin d'un meilleur moyen de [action] pour [objectif].", "المستعملين متاعنا يحتاجو طريقة أحسن باش [الفعل] على خاطر [الهدف]."], ["Our startup needs a bigger budget to buy servers.", "Notre start-up a besoin d'un plus gros budget pour acheter des serveurs.", "الستارتاب متاعنا تستحق ميزانية أكبر."], ["Our competitors have higher prices than us.", "Nos concurrents ont des prix plus élevés que nous.", "منافسينا أغلى منّا."]], a: 0,
        w: [OK, ["That is company-centred, not user-centred.", "Centré sur l'entreprise, pas l'utilisateur.", "هذا يركّز على المؤسّسة موش المستعمل."], ["That is pricing/benchmarking.", "C'est du benchmark de prix.", "هذا مقارنة أسعار."]],
        e: ["Stage 1 Slide 2: 'Nos utilisateurs ont besoin d'un meilleur moyen de ___ pour ___.'", "Étape 1 Slide 2 : phrase d'empathie centrée utilisateur.", "السلايد 2 من المرحلة الأولى: جملة التعاطف الموجّهة للمستعمل."] }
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
   "id": "entrepreneuriat-m1-f01",
   "q": {
    "en": "What does the empathy map capture?",
    "fr": "Que capte la carte d'empathie ?"
   },
   "a": {
    "en": "What the user says, thinks, does and feels, then the pains and the gains.",
    "fr": "Ce que l'utilisateur dit, pense, fait et ressent, puis ses douleurs et ses gains."
   }
  },
  {
   "id": "entrepreneuriat-m1-f02",
   "q": {
    "en": "Which data do NOT belong in an empathy map?",
    "fr": "Quelles données n'ont PAS leur place dans une carte d'empathie ?"
   },
   "a": {
    "en": "Raw demographic data, financial data, distribution channels.",
    "fr": "Les données démographiques brutes, financières, et les canaux de distribution."
   }
  },
  {
   "id": "entrepreneuriat-m1-f03",
   "q": {
    "en": "What is a persona?",
    "fr": "Qu'est-ce qu'un persona ?"
   },
   "a": {
    "en": "A typical user profile built from field data, which gives a concrete face to the target.",
    "fr": "Un profil type d'utilisateur construit à partir de données terrain, qui donne un visage concret à la cible."
   }
  },
  {
   "id": "entrepreneuriat-m1-f04",
   "q": {
    "en": "Which five fields did the 2026 exam ask for?",
    "fr": "Quels cinq champs l'examen 2026 demandait-il ?"
   },
   "a": {
    "en": "Persona, function / role, organisation, location, priority target.",
    "fr": "Persona, fonction / rôle, organisation, localisation, cible prioritaire."
   }
  },
  {
   "id": "entrepreneuriat-m1-f05",
   "q": {
    "en": "Persona of a rural student for online education: which data matter?",
    "fr": "Persona d'un étudiant rural pour l'éducation numérique : quelles données comptent ?"
   },
   "a": {
    "en": "Place of residence, internet habits, obstacles to access. Not musical tastes.",
    "fr": "Lieu de résidence, habitudes internet, obstacles d'accès. Pas les goûts musicaux."
   }
  },
  {
   "id": "entrepreneuriat-m1-f06",
   "q": {
    "en": "Empathy map or customer journey: what is the difference?",
    "fr": "Carte d'empathie ou customer journey : quelle différence ?"
   },
   "a": {
    "en": "The map is a photo of one user at one moment; the journey is a film, step by step in time.",
    "fr": "La carte est une photo de l'utilisateur à un moment ; le parcours est un film, étape par étape."
   }
  },
  {
   "id": "entrepreneuriat-m1-f07",
   "q": {
    "en": "What do you look for in a customer journey?",
    "fr": "Que cherche-t-on dans un customer journey ?"
   },
   "a": {
    "en": "The touchpoints, the emotions and the friction points, which become opportunities.",
    "fr": "Les points de contact, les émotions et les points de friction, qui deviennent des opportunités."
   }
  },
  {
   "id": "entrepreneuriat-m1-f08",
   "q": {
    "en": "The customer \"is starting to look for a solution\". Which stage is it?",
    "fr": "Le client « commence à chercher une solution ». Quelle étape est-ce ?"
   },
   "a": {
    "en": "Awareness: he reads articles about his problem (Q16 of 2025).",
    "fr": "La prise de conscience : il consulte des articles sur son problème (Q16 de 2025)."
   }
  },
  {
   "id": "entrepreneuriat-m1-f09",
   "q": {
    "en": "Why is a BtoB journey longer than a BtoC journey?",
    "fr": "Pourquoi un parcours BtoB est-il plus long qu'un parcours BtoC ?"
   },
   "a": {
    "en": "Several actors decide: technical evaluators, budget holders, end users.",
    "fr": "Plusieurs acteurs décident : évaluateurs techniques, décideurs budgétaires, utilisateurs finaux."
   }
  },
  {
   "id": "entrepreneuriat-m1-f10",
   "q": {
    "en": "Complete the empathy sentence: \"Our users need a better way to ...\"",
    "fr": "Complétez la phrase d'empathie : « Nos utilisateurs ont besoin d'un meilleur moyen de ... »"
   },
   "a": {
    "en": "... [action] in order to [goal].",
    "fr": "... [action] pour [objectif]."
   }
  }
 ]
}
  ]);

  /* ---------- p06 exam 2025 part 2 ---------- */
  pg("p06", ["Past exam QCM (2025) — Empathy Map, Persona and Customer Journey", "Examen QCM 2025 — Carte d'empathie, Persona et Customer Journey", "امتحان 2025 — خريطة التعاطف، Persona ورحلة الحريف"], [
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
      title: ["Exam 2025, Part 2: Questions 10, 12, 16, 21, 26, 30, 35", "Examen 2025, Partie 2 : Questions 10, 12, 16, 21, 26, 30, 35", "امتحان 2025، الجزء 2: الأسئلة 10، 12، 16، 21، 26، 30، 35"],
      source: "Examen Création d'Entreprise 2025 (INSAT) · QCM Q10, Q12, Q16, Q21, Q26, Q30, Q35",
      points: "7 / 35 questions",
      scan: "assets/img/exams/entrepreneuriat/ent2025_p4.webp",
      scanCaption: ["Original scan of Exam 2025 (page 4, showing Q24 to Q35 including Q26, Q30 and Q35).", "Scan original de l'examen 2025 (page 4, Q24 à Q35 dont Q26, Q30 et Q35).", "نسخة من امتحان 2025 (الصفحة 4، فيها الأسئلة 26 و 30 و 35)."],
      statement: {
 "en": "<b>Q10.</b> Which statement best describes the objective of an empathy map in the Design Thinking process?<br>a) Provide a visual representation of a customer's demographic characteristics.<br>b) Identify the emotional, psychological and behavioural needs of a user in order to create solutions centred on him or her.<br>c) Collect quantitative data on consumer preferences.<br>d) Analyse the users' pain points through financial data.<br><br><b>Q12.</b> Why is the Customer Journey an essential Design Thinking tool for a company that wants to develop a sustainable product?<br>a) It identifies the key moments of contact with the customer and optimises the experience at each step.<br>b) It visualises buying behaviour through a focus on technology.<br>c) It is used to measure the company's performance in terms of sales only.<br>d) It focuses only on analysing the brand's communication strategies.<br><br><b>Q16.</b> Imagine that you have launched a start-up that develops portable water filters. You want to analyse the experience of a customer who is starting to look for a solution to improve the quality of drinking water in a rural region. Using a Customer Journey, you focus on the key touchpoints. Which of the following would be a key moment in the customer's journey?<br>a) The customer reads articles about the effects of contaminated water on health.<br>b) The customer finds an online shop where he can buy the water filter.<br>c) The customer receives the product and starts using it.<br>d) The customer recommends the product to his friends.<br><br><b>Q21.</b> You are developing a mobile application to help farmers manage their water resources better. Using an empathy map, you try to understand the users' emotions and needs better. Which of the following best represents your main objective in this context?<br>a) Identify the demographic characteristics of the farmers (age, sex, location).<br>b) Collect data on the habits of using a mobile application.<br>c) Understand the farmers' emotions, needs and motivations, such as the fear of a water shortage or the wish to optimise resource management.<br>d) Analyse the possible distribution channels for the application.<br><br><b>Q26.</b> You are developing a product to reduce energy consumption in urban households. Using the empathy map, you want to understand the users better. Which information is the most relevant to include in your empathy map?<br>a) The average income of urban households.<br>b) The users' frustrations about electricity bills and their concerns about the environmental impact.<br>c) The number of hours spent per week watching television.<br>d) The places where users buy their electrical appliances.<br><br><b>Q30.</b> You are developing a sustainable bicycle delivery service for local shops. Studying the Customer Journey, you analyse each step of the customer's path. What would be a key step in a customer's journey?<br>a) The customer receives a notification on the application that an order is on its way.<br>b) The customer makes a first purchase on your platform without any guarantee that the delivery will be made on time.<br>c) The customer chooses a fast delivery mode without taking the ecological impact into account.<br>d) The customer reads reviews about the efficiency of the delivery before ordering.<br><br><b>Q35.</b> In a project that aims to improve access to education in rural regions through digital platforms, you create a \"persona\" based on a student. Which type of data is the most relevant to define this \"persona\"?<br>a) Place of residence, internet use habits, and obstacles to accessing digital education.<br>b) Age, gender and out-of-school activities.<br>c) Preferences in music and entertainment.<br>d) Family size and annual income.",
 "fr": "<b>Q10.</b> Quelle affirmation décrit le mieux l'objectif d'une carte d'empathie dans le processus de Design Thinking ?<br>a) Fournir une représentation visuelle des caractéristiques démographiques d'un client.<br>b) Identifier les besoins émotionnels, psychologiques et comportementaux d'un utilisateur pour créer des solutions centrées sur celui-ci.<br>c) Collecter des données quantitatives sur les préférences des consommateurs.<br>d) Analyser les points de douleur des utilisateurs à travers des données financières.<br><br><b>Q12.</b> Pourquoi le Customer Journey est-il un outil essentiel dans le Design Thinking pour une entreprise qui cherche à développer un produit durable ?<br>a) Il permet d'identifier les moments clés de contact avec le client et d'optimiser l'expérience à chaque étape.<br>b) Il permet de visualiser les comportements d'achat à travers un focus sur la technologie.<br>c) Il sert à mesurer les performances de l'entreprise en termes de ventes uniquement.<br>d) Il se concentre sur l'analyse des stratégies de communication de la marque uniquement.<br><br><b>Q16.</b> Imaginons que vous avez lancé une start-up qui développe des filtres à eau portables. Vous souhaitez analyser l'expérience d'un client qui commence à chercher une solution pour améliorer la qualité de l'eau potable dans une région rurale. En utilisant un Customer Journey, vous vous concentrez sur les points de contact clés. Lequel des suivants serait un moment clé dans le parcours du client ?<br>a) Le client consulte des articles sur les effets de l'eau contaminée sur la santé.<br>b) Le client trouve un magasin en ligne où il peut acheter le filtre à eau.<br>c) Le client reçoit le produit et commence à l'utiliser.<br>d) Le client recommande le produit à ses amis.<br><br><b>Q21.</b> Vous êtes en train de développer une application mobile pour aider les agriculteurs à mieux gérer leurs ressources en eau. En utilisant une carte d'empathie, vous cherchez à mieux comprendre les émotions et besoins des utilisateurs. Parmi les éléments suivants, lequel représente le mieux votre objectif principal dans ce contexte ?<br>a) Identifier les caractéristiques démographiques des agriculteurs (âge, sexe, localisation).<br>b) Recueillir des données sur les habitudes d'utilisation d'une application mobile.<br>c) Comprendre les émotions, les besoins et les motivations des agriculteurs, tels que la peur d'une pénurie d'eau ou l'envie d'optimiser la gestion des ressources.<br>d) Analyser les canaux de distribution possibles pour l'application.<br><br><b>Q26.</b> Vous développez un produit visant à réduire la consommation d'énergie dans les foyers urbains. En utilisant la carte d'empathie, vous voulez mieux comprendre les utilisateurs. Quelle information est la plus pertinente à inclure dans votre carte d'empathie ?<br>a) Le revenu moyen des foyers urbains.<br>b) Les frustrations des utilisateurs concernant les factures d'électricité et leurs préoccupations sur l'impact environnemental.<br>c) Le nombre d'heures passées par semaine devant la télévision.<br>d) Les lieux où les utilisateurs achètent leurs appareils électriques.<br><br><b>Q30.</b> Vous développez un service de livraison durable à vélo pour les commerces de proximité. En étudiant le Customer Journey, vous analysez chaque étape du parcours client. Quelle serait une étape clé dans le parcours d'un client ?<br>a) Le client reçoit une notification sur l'application qu'une commande est en route.<br>b) Le client fait un premier achat sur votre plateforme sans avoir de garantie que la livraison sera effectuée à temps.<br>c) Le client choisit un mode de livraison rapide sans prendre en compte l'impact écologique.<br>d) Le client consulte des critiques sur l'efficacité de la livraison avant de commander.<br><br><b>Q35.</b> Dans le cadre d'un projet qui vise à améliorer l'accès à l'éducation dans les régions rurales grâce à des plateformes numériques, vous créez un « persona » basé sur un étudiant. Quel type de donnée est le plus pertinent pour définir ce « persona » ?<br>a) Son lieu de résidence, ses habitudes de consommation d'internet, et ses obstacles à l'accès à l'éducation numérique.<br>b) Son âge, son genre, et ses activités extrascolaires.<br>c) Ses préférences en matière de musique et de divertissement.<br>d) La taille de sa famille et son revenu annuel."
},
      hint: ["Empathy Map = emotions, frustrations, motivations (never raw demographics). Customer Journey = touchpoints across stages. Persona = attributes directly tied to the problem.", "Carte d'empathie = émotions et frustrations. Customer Journey = points de contact clés. Persona = données directement liées au problème.", "خريطة التعاطف للمشاعر والوجايع، رحلة الحريف لنقاط التماس، والـ " + Bd("Persona") + " للمعطيات المربوطة بالمشكل."],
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
     "en": "Q10",
     "fr": "Q10"
    },
    {
     "en": "b",
     "fr": "b"
    },
    {
     "en": "The map is about what the user says, thinks, does and feels, not about demography or finance.",
     "fr": "La carte porte sur ce que l'utilisateur dit, pense, fait et ressent, pas sur la démographie ou la finance."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 9</i>.",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 9</i>."
    }
   ],
   [
    {
     "en": "Q12",
     "fr": "Q12"
    },
    {
     "en": "a",
     "fr": "a"
    },
    {
     "en": "The journey describes the steps, the emotions and the friction points, to improve each step.",
     "fr": "Le parcours décrit les étapes, les émotions et les points de friction, pour améliorer chaque étape."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 11</i>.",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 11</i>."
    }
   ],
   [
    {
     "en": "Q16",
     "fr": "Q16"
    },
    {
     "en": "a",
     "fr": "a"
    },
    {
     "en": "The customer \"is starting to look\": this is the awareness stage. b, c and d come later (finding the shop, use, recommendation).",
     "fr": "Le client « commence à chercher » : c'est l'étape de prise de conscience. b, c et d viennent après (magasin, usage, recommandation)."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 13</i> (first column \"Awareness & Consideration\", row \"Touchpoints\"). Debatable: b is also a touchpoint, but of a later step.",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 13</i> (première colonne « Awareness & Consideration », ligne « Touchpoints »). Discutable : b est aussi un point de contact, mais d'une étape suivante."
    }
   ],
   [
    {
     "en": "Q21",
     "fr": "Q21"
    },
    {
     "en": "c",
     "fr": "c"
    },
    {
     "en": "Emotions, needs and motivations are exactly the objective written on the slide.",
     "fr": "Émotions, besoins et motivations : c'est exactement l'objectif écrit sur la diapositive."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 9</i>.",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 9</i>."
    }
   ],
   [
    {
     "en": "Q26",
     "fr": "Q26"
    },
    {
     "en": "b",
     "fr": "b"
    },
    {
     "en": "Frustrations and concerns go into the map; income, television hours and shops do not explain what the user feels.",
     "fr": "Frustrations et préoccupations entrent dans la carte ; revenu, heures de télévision et magasins n'expliquent pas ce que l'utilisateur ressent."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 9</i>.",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 9</i>."
    }
   ],
   [
    {
     "en": "Q30",
     "fr": "Q30"
    },
    {
     "en": "d",
     "fr": "d"
    },
    {
     "en": "Reading reviews before ordering is a real decision step. b and c describe a bad experience or a choice against the purpose of the service.",
     "fr": "Consulter des critiques avant de commander est une vraie étape de décision. b et c décrivent une mauvaise expérience ou un choix contraire au but du service."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 13</i> (columns \"Awareness & Consideration\" then \"Decision\"). Debatable: a is also a touchpoint, after the order.",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 13</i> (colonnes « Awareness & Consideration » puis « Decision »). Discutable : a est aussi un point de contact, après la commande."
    }
   ],
   [
    {
     "en": "Q35",
     "fr": "Q35"
    },
    {
     "en": "a",
     "fr": "a"
    },
    {
     "en": "Behaviour and difficulties linked to the problem define the persona; b, c and d say nothing about access to online education.",
     "fr": "Les comportements et difficultés liés au problème définissent le persona ; b, c et d ne disent rien de l'accès à l'éducation numérique."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 14</i>; <i>Etape_2_Definition_Classroom, slide 2</i>.",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 14</i> ; <i>Etape_2_Definition_Classroom, slide 2</i>."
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

  /* ---------- p07 exam 2026 section 1 ---------- */
  pg("p07", ["Past exam (Jan 2026) — Section 1: Field Anchoring and Persona (4 pts)", "Examen janvier 2026 — Section 1 : Ancrage terrain et Persona (4 pts)", "امتحان جانفي 2026 — القسم 1: التجذّر الميداني و Persona"], [
    {
 "t": "callout",
 "kind": "warning",
 "title": {
  "en": "Before you use this model answer",
  "fr": "Avant d'utiliser cette réponse modèle",
  "aeb": "قبل ما تستعمل هذا الجواب"
 },
 "text": {
  "en": "There is no official correction, only the marking grid of page 1. The answer below uses the Wasla project as an example. In that report the persona is <b>fictional</b> and the performance figures are <b>simulated</b>: say so if you quote them, and answer with your own project. On the grid, the five elements of Q1 count 1 point each, that is 5, while the section is announced on 4 points: the scan does not explain the difference.",
  "fr": "Il n'y a pas de correction officielle, seulement la grille de notation de la page 1. La réponse ci-dessous prend le projet Wasla comme exemple. Dans ce rapport, le persona est <b>fictif</b> et les performances sont <b>simulées</b> : dites-le si vous les citez, et répondez avec votre propre projet. Sur la grille, les cinq éléments de Q1 comptent 1 point chacun, soit 5, alors que la section est annoncée sur 4 points : le scan n'explique pas cet écart.",
  "aeb": "ما فمّاش تصحيح رسمي، كان جدول النقاط متاع الصفحة 1. الجواب التالي ياخو مشروع وصلة كمثال. في التقرير هذاكا الشخصية <bdi dir=\"ltr\">(persona)</bdi> <b>خيالية</b> والأرقام <b>محاكاة</b>: قولها كي تستعملهم، وجاوب بمشروعك إنت. في الجدول، الخمسة عناصر متاع السؤال 1 كل واحد بنقطة، يعني 5، أما القسم مكتوب على 4: السكان ما يفسّرش الفرق."
 }
},
      EXR({
      title: ["Exam 2026, Section 1: Field Anchoring (4 pts)", "Examen 2026, Section 1 : Ancrage terrain (4 pts)", "امتحان 2026، القسم 1: التجذّر الميداني (4 نقاط)"],
      source: "Examen Création d'Entreprise 07/01/2026 (Dr. Naouel Abdelmoula, INSAT) · Section 1",
      points: "4 pts",
      scan: "assets/img/exams/entrepreneuriat/ent2026_s1.webp",
      scanCaption: ["Original scan of Exam 2026 Section 1 (Q1: single project persona table).", "Scan original de la Section 1 de l'examen 2026 (Q1 : tableau Persona).", "نسخة من القسم 1 من امتحان 2026."],
      statement: {
 "en": "<b>Section 1 — Field anchoring (4 pts)</b><br><b>Q1.</b> From your project, fill in <b>a single persona</b><ul><li>Persona</li><li>Function / role</li><li>Organisation</li><li>Location</li><li>Priority target</li></ul>",
 "fr": "<b>Section 1 — Ancrage terrain (4 pts)</b><br><b>Q1.</b> À partir de votre projet, renseignez <b>un seul persona</b><ul><li>Persona</li><li>Fonction / rôle</li><li>Organisation</li><li>Localisation</li><li>Cible prioritaire</li></ul>"
},
      hint: ["Pick ONE real, specific persona from your project (never write 'everyone' or 'all Tunisians'), anchor them to a real Tunisian locality, and state clearly why they are the priority target.", "Choisis UN seul persona précis (jamais « tout le monde »), ancre-le dans une localité réelle et précise clairement la cible prioritaire.", "اختار شخصية وحدة دقيقة من مشروعك، اربطها ببلاصة حقيقية في تونس، ووضّح علاش هي الفئة ذات الأولوية."],
      official: false,
      sol: [
        P(["Model answer (illustrated with the RT5 project <b>Wasla</b> — adapt the 5 rows to your own project on exam day):", "Exemple de réponse complète (illustrée avec le projet RT5 <b>Wasla</b> — à adapter à votre propre projet le jour J) :", "جواب نموذجي كامل على مثال مشروع " + Bd("Wasla") + " (بدّلو بمعطيات مشروعك نهار الامتحان):"]),
        TB([["Field", "Champ", "الخانة"], ["Model answer (Wasla project)", "Réponse modèle (projet Wasla)", "الجواب النموذجي (مشروع وصلة)"]], [
          [["Persona", "Persona", "الشخصية"], ["Mabrouka, 48 years old (rural caregiver, basic phone, no home Internet)", "Mabrouka, 48 ans (aidante familiale, téléphone basique, sans Internet à domicile)", "مبروكة، 48 سنة (مرافقة عائلية، تليفون عادي بلا أنترنت)"]],
          [["Function / role", "Fonction / rôle", "الوظيفة / الدور"], ["Primary caregiver for her elderly diabetic father; triggers medical SOS alerts during outages", "Aidante familiale de son père diabétique ; déclenche l'alerte SOS médicale en cas de coupure", "مرافقة لبوها المريض بالسكري وتطلق إنذار الطوارئ وقت الانقطاع"]],
          [["Organisation", "Organisation", "المؤسّسة"], ["Rural mountain household (douar Ain Djnane, 18 isolated douars in the pilot zone)", "Foyer rural de montagne (douar Aïn Djnane, secteur pilote de 18 douars)", "عائلة ريفية جبلية بدوّار عين جنان (منطقة تجريبية فيها 18 دوّار)"]],
          [["Localisation", "Localisation", "المكان"], ["Ain Jnen - Bou Deryes sector, Foussana delegation, Kasserine governorate, Tunisia", "Secteur Aïn Jnen - Bou Deryes, délégation de Foussana, gouvernorat de Kasserine, Tunisie", "عين جنان وبودرياس، معتمدية فوسانة، ولاية القصرين، تونس"]],
          [["Priority target", "Cible prioritaire", "الفئة ذات الأولوية"], ["Isolated rural households with vulnerable/elderly members in white-zone areas (primary end user; municipality is the B2G payer)", "Foyers ruraux isolés avec personnes vulnérables en zones blanches (utilisateur final prioritaire ; la commune est payeur B2G)", "العائلات الريفية المعزولة في المناطق البيضاء اللي فيها مرضى وكبار سن (المستعمل النهائي الأوّل، والبلدية هي اللي تخلّص)"]]
        ], ["Model 4/4 answer for Exam 2026 Section 1", "Réponse modèle 4/4 pour la Section 1 de l'examen 2026", "جواب نموذجي 4/4 للقسم 1 من امتحان 2026"]),
      {
 "t": "p",
 "text": {
  "en": "<b>Source:</b> the marking grid of the exam (page 1) gives the five elements. Content: <i>Groupe1_ProjetDT_RT5.pdf, page 4, 19, 22 and 37</i>; persona method: <i>DESIGN THINKING_INSAT2026, slide 14</i>, <i>Etape_2_Definition_Classroom, slide 2</i>.",
  "fr": "<b>Source :</b> la grille de notation de l'examen (page 1) donne les cinq éléments. Contenu : <i>Groupe1_ProjetDT_RT5.pdf, page 4, 19, 22 et 37</i> ; méthode du persona : <i>DESIGN THINKING_INSAT2026, slide 14</i>, <i>Etape_2_Definition_Classroom, slide 2</i>."
 }
}
      ]
    })
  ]);
})();
