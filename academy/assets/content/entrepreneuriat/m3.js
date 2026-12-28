/* entrepreneuriat m3: Stage 3 - Ideate, 10 Types of Innovation, Feasibility Wheel & Scalability */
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
  var M = function (tex, cap) { return { t: "math", tex: tex, caption: cap ? X(cap) : undefined }; };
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
  var pg = function (id, sub, blocks) { SHContent.page("entrepreneuriat.m3." + id, { subtitle: X(sub), blocks: blocks }); };
  var EXR = function (o) { return { t: "exercise", title: X(o.title), source: o.source, points: o.points, scan: o.scan, scanCaption: o.scanCaption ? X(o.scanCaption) : undefined, statement: X(o.statement), hint: X(o.hint), solution: { blocks: o.sol }, official: o.official }; };

  /* ---------- p01 story ---------- */
  pg("p01", ["Generate wild ideas first, filter rigorously second", "Générer des idées folles d'abord, filtrer avec rigueur ensuite", "ولّد أفكار جريئة الأوّل وبعد صفّيهم بدقّة"], [
    { t: "hero", src: "assets/img/schem/entrepreneuriat/m3_hero.svg", title: X(["Stage 3: Ideate and Feasibility", "Étape 3 : Idéation et Faisabilité", "المرحلة 3: توليد الأفكار ودراسة الجدوى"]), text: X(["How to diverge widely with 6-3-5 and SCAMPER, innovate beyond the product, and test feasibility.", "Diverger largement avec 6-3-5 et SCAMPER, innover au-delà du produit et vérifier la faisabilité.", "كيفاش توسّع الأفكار بـ " + Bd("6-3-5") + " و " + Bd("SCAMPER") + "، تبتكر في نموذج العمل، وتثبّت في الجدوى."]) },
    { t: "comic", panels: [
      { who: "youssef", say: X(["Dr. Karim, during our brainstorm one loud teammate shot down every idea in 10 seconds, so we ended up with only one boring idea.", "Dr. Karim, pendant notre brainstorming un coéquipier a critiqué chaque idée en 10 secondes, et on s'est retrouvés avec une seule idée banale.", "دكتور كريم، في جلسة العصف الذهني <bdi dir=\"ltr\">(brainstorming)</bdi> واحد في الفريق طيّح كل فكرة في 10 ثواني، فبقينا بفكرة وحدة عادية برك."]) },
      { who: "karim", say: X(["You mixed Divergence and Convergence at the same time! Slide 22 says Stage 3 starts with 'all ideas worthy, yes-and thinking' — zero judgement while creating choices.", "Vous avez mélangé Divergence et Convergence ! La slide 22 rappelle qu'on commence sans jugement (« Oui, et... ») pour créer un maximum de choix.", "خلّطتو بين التشعّب <bdi dir=\"ltr\">(Divergence)</bdi> والتقارب <bdi dir=\"ltr\">(Convergence)</bdi>! السلايد 22 تقول المرحلة الثالثة تبدا بلا أحكام باش نولّدو أكبر عدد من الأفكار."]) },
      { who: "youssef", say: X(["How do we stop one person from dominating?", "Comment empêcher une seule personne de dominer ?", "كيفاش نمنعو شخص واحد يسيطر على الجلسة؟"]) },
      { who: "karim", say: X(["Use silent Brainwriting 6-3-5 (6 people, 3 ideas, 5 rounds = 108 ideas) plus SCAMPER and What If! Then switch hats to Converge with ICE scoring and MoSCoW.", "Utilisez le Brainwriting 6-3-5 silencieux (6 personnes, 3 idées, 5 tours) plus SCAMPER et What If ! Ensuite seulement, passez à la convergence avec ICE et MoSCoW.", "استعمل الكتابة الذهنية الصامتة " + Bd("6-3-5") + " مع " + Bd("SCAMPER") + " و " + Bd("What If") + "، وبعدها برك صفّي بـ " + Bd("ICE") + " و " + Bd("MoSCoW") + "."]) },
      { who: "youssef", say: X(["And once we pick the top idea, how do we know it will actually survive?", "Et une fois la meilleure idée choisie, comment savoir si elle tiendra la route ?", "وبعد ما نختارو أحسن فكرة، كيفاش نعرفو كانها تصمد في الواقع؟"]) },
      { who: "karim", say: X(["Pass it through the Feasibility Wheel: Desirability (People), Feasibility (Technology) and Viability (Business) — plus legal, adoption and sustainable scalability checks!", "Passez-la dans la Roue de la faisabilité : Désirabilité (Humain), Faisabilité (Technologie) et Viabilité (Business), sans oublier les risques légaux et d'adoption !", "عدّيها على عجلة الجدوى <bdi dir=\"ltr\">(Roue de la faisabilité)</bdi>: الرغبة عند الناس <bdi dir=\"ltr\">(Désirabilité)</bdi>، الإمكانية التقنية، والجدوى الاقتصادية <bdi dir=\"ltr\">(Viabilité)</bdi>، مع دراسة القوانين وقبول المستعملين!"]) }
    ] },
    C("exam", ["Core exam concepts!", "Concepts clés d'examen !", "مفاهيم أساسية في الامتحان!"], ["Six questions of Exam 2025 (Q9, Q17, Q18, Q29, Q31, Q32) test Innovation Types (especially Business Model Innovation) and Feasibility Analysis (technical, financial, legal and user-adoption risks).", "Six questions de l'examen 2025 (Q9, Q17, Q18, Q29, Q31, Q32) portent sur les types d'innovation (notamment l'innovation de modèle d'affaires) et l'analyse de faisabilité.", "ستّة أسئلة في امتحان 2025 تختبر أنواع الابتكار (خاصّة ابتكار نموذج العمل <bdi dir=\"ltr\">(innovation de modèle d'affaires)</bdi>) ودراسة الجدوى التقنية والمالية والقانونية <bdi dir=\"ltr\">(analyse de faisabilité)</bdi>."])
  ]);

  /* ---------- p02 divergent & convergent ideation ---------- */
  var svgDiv = '<svg viewBox="0 0 580 180" xmlns="http://www.w3.org/2000/svg"><g font-size="12" font-family="system-ui,sans-serif">'
    + '<polygon points="40,90 285,18 285,162" fill="#E69F0022" stroke="#E69F00" stroke-width="2"/>'
    + '<polygon points="540,90 295,18 295,162" fill="#0072B222" stroke="#0072B2" stroke-width="2"/>'
    + '<line x1="290" y1="12" x2="290" y2="168" stroke="currentColor" stroke-dasharray="5 4"/>'
    + '<text x="175" y="52" text-anchor="middle" font-weight="700" fill="#E69F00">DIVERGE (Create Choices)</text>'
    + '<text x="175" y="76" text-anchor="middle" fill="currentColor">Brainwriting 6-3-5</text>'
    + '<text x="175" y="96" text-anchor="middle" fill="currentColor">SCAMPER (7 lenses)</text>'
    + '<text x="175" y="116" text-anchor="middle" fill="currentColor">What If? / Yes-and</text>'
    + '<text x="405" y="52" text-anchor="middle" font-weight="700" fill="#0072B2">CONVERGE (Make Choices)</text>'
    + '<text x="405" y="76" text-anchor="middle" fill="currentColor">Affinity Map (group)</text>'
    + '<text x="405" y="96" text-anchor="middle" fill="currentColor">ICE = (I + C + E) / 3</text>'
    + '<text x="405" y="116" text-anchor="middle" fill="currentColor">MoSCoW (Must/Should/Could/Won\'t)</text>'
    + '</g></svg>';

  pg("p02", ["Divergent creativity tools and convergent prioritisation", "Outils de créativité divergente et priorisation convergente", "أدوات توليد الأفكار المتشعّبة <bdi dir=\"ltr\">(créativité divergente)</bdi> وترتيب الأولويات <bdi dir=\"ltr\">(priorisation convergente)</bdi>"], [
    H(["1. Diverge first, converge second", "1. Diverger d'abord, converger ensuite", "1. التشعّب الأوّل والتقارب الثاني"]),
    P(["Slide 24 shows the double-diamond logic of Stage 3. First, you <b>diverge</b> to create choices without judging: quantity breeds quality. Second, you <b>converge</b> to cluster, score and select the best solution objectively.", "La slide 24 illustre la logique de l'étape 3 : d'abord <b>diverger</b> pour créer des choix sans jugement, puis <b>converger</b> pour regrouper, scorer et sélectionner objectivement la meilleure piste.", "السلايد 24 تبيّن مرحلتي توليد الأفكار: الأوّل نتشعّبو <bdi dir=\"ltr\">(diverger)</bdi> ونخرّجو برشا أفكار بلا نقد، والثاني نتقاربو <bdi dir=\"ltr\">(converger)</bdi> باش نجمعو ونختارو أحسن حلّ بموضوعية."]),
    SL("assets/img/cours/entrepreneuriat/dt/p024_1.webp", "DESIGN THINKING_INSAT2026 · Slide 24", ["Slide 24: Ideation Methods — Divergent (Brainwriting, SCAMPER, What If?) vs Convergent (Prioritisation Map, Affinity Map, Idea Evaluation).", "Slide 24 : Méthodes d'idéation divergentes vs convergentes.", "السلايد 24: طرق التشعّب <bdi dir=\"ltr\">(Divergence)</bdi> ضد طرق التقارب <bdi dir=\"ltr\">(Convergence)</bdi>."]),
    SV(svgDiv, ["Never criticise during Divergence; never fall in love with an unvalidated idea during Convergence.", "Ne jamais critiquer en divergence ; sélectionner avec des critères clairs en convergence.", "ما تنتقدش في التشعّب <bdi dir=\"ltr\">(divergence)</bdi>، واختار بمعايير واضحة في التقارب <bdi dir=\"ltr\">(convergence)</bdi>."]),
    H(["2. Key Divergent Techniques: 6-3-5, SCAMPER and What If?", "2. Techniques divergentes clés : 6-3-5, SCAMPER et What If ?", "2. أهمّ تقنيات التشعّب"]),
    TB([["Method", "Méthode", "الطريقة"], ["How it works", "Fonctionnement", "كيفاش تخدم"], ["Concrete Wasla example", "Exemple Wasla", "مثال وصلة"]], [
      [["Brainwriting 6-3-5", "Brainwriting 6-3-5", "الكتابة الذهنية " + Bd("6-3-5")], ["6 people silently write 3 ideas in 5 minutes and rotate sheets 5 times -> up to 108 ideas", "6 personnes écrivent en silence 3 idées en 5 min et font tourner 5 fois", "6 أشخاص يكتبو 3 أفكار في 5 دقايق ويدوّرو الورقة 5 مرّات"], ["Generated 15+ rural alert concepts without group bias", "A produit plus de 15 pistes d'alerte rurale", "ولّدت 15 فكرة إنذار ريفي بلا هيمنة"]],
      [["SCAMPER", "SCAMPER", "تقنية " + Bd("SCAMPER")], ["Substitute, Combine, Adapt, Modify, Put to another use, Eliminate, Reverse", "Substituer, Combiner, Adapter, Modifier, Autre usage, Éliminer, Renverser", "بدّل <bdi dir=\"ltr\">(Substituer)</bdi>، ادمج <bdi dir=\"ltr\">(Combiner)</bdi>، كيّف <bdi dir=\"ltr\">(Adapter)</bdi>، عدّل <bdi dir=\"ltr\">(Modifier)</bdi>، استعمل لحاجة أخرى <bdi dir=\"ltr\">(Autre usage)</bdi>، احذف <bdi dir=\"ltr\">(Éliminer)</bdi>، اقلب <bdi dir=\"ltr\">(Renverser)</bdi>"], ["Eliminate the screen -> 3 big tactile SOS buttons; Reverse -> downward STEG/weather alerts", "Éliminer l'écran -> 3 gros boutons ; Renverser -> alertes descendantes météo", "حذف <bdi dir=\"ltr\">(Éliminer)</bdi> الشاشة -> 3 أزرار كبار؛ قلب الاتجاه <bdi dir=\"ltr\">(Renverser)</bdi> -> إنذارات طقس نازلة"]],
      [["What If?", "What If ? (Et si ?)", "سؤال ماذا لو؟ <bdi dir=\"ltr\">(What If ?)</bdi>"], ["Remove a hidden assumption to unlock breakthroughs", "Lever une hypothèse cachée pour débloquer l'imagination", "نحّي افتراض مخبّي باش تحلّ أفكار جديدة"], ["What if there is NEITHER grid power NOR mobile network? -> solar LoRa mesh", "Et s'il n'y a NI courant NI réseau ? -> relais solaires LoRa", "شنوّة يصير كان لا فمّا ضوّ ولا شبكة؟ -> مرحّلات شمسية"]]
    ], ["Divergent ideation toolkit", "Boîte à outils divergente", "أدوات التشعّب <bdi dir=\"ltr\">(divergence)</bdi>"]),
    H(["3. Convergent Selection: ICE Score and MoSCoW", "3. Sélection convergente : Score ICE et MoSCoW", "3. اختيار الأفكار: مقياس ICE و MoSCoW"]),
    P(["To rank ideas objectively, compute the <dfn data-g=\"ice_score\">ICE Score</dfn> (each criterion rated from 1 to 10): Impact (value for the user/ODD), Confidence (evidence it will work), and Ease (speed/cost to build). Then scope your first version with <dfn data-g=\"moscow\">MoSCoW</dfn>: <b>Must have</b> (essential for v0), <b>Should have</b>, <b>Could have</b>, and <b>Won't have</b> (deferred).", "Pour classer les idées objectivement, calculez le <dfn data-g=\"ice_score\">Score ICE</dfn> (Impact, Confiance, Facilité sur 10), puis cadrez la v0 avec <dfn data-g=\"moscow\">MoSCoW</dfn> (Must, Should, Could, Won't).", "باش ترتّب الأفكار بموضوعية احسب <dfn data-g=\"ice_score\">مقياس ICE</dfn> (الأثر، الثقة، السهولة على 10)، وبعد حدّد خصائص النسخة الأولى بـ <dfn data-g=\"moscow\">MoSCoW</dfn>."]),
    M("\\mathrm{ICE} = \\frac{\\mathrm{Impact} + \\mathrm{Confidence} + \\mathrm{Ease}}{3}", ["ICE score formula (higher = higher priority)", "Formule du score ICE (plus élevé = plus prioritaire)", "قانون مقياس " + Bd("ICE") + " لترتيب الأولويات"]),
    C("intuition", ["Why 'Eliminate' in SCAMPER is an engineer's superpower", "Pourquoi « Éliminer » dans SCAMPER est une super-arme d'ingénieur", "علاش الحذف في SCAMPER قوّة كبيرة للمهندس"], ["Engineers love adding features (screens, Bluetooth, GPS, cloud dashboards). Often the best innovation removes complexity: eliminating the touchscreen on Wasla's SOS beacon cut battery draw, lowered cost, and made it usable by an illiterate 75-year-old in the dark!", "Les ingénieurs adorent ajouter des écrans et du GPS. Souvent, la meilleure innovation consiste à ÉLIMINER : supprimer l'écran sur le bip Wasla a réduit la consommation, baissé le coût et rendu l'usage évident dans le noir !", "المهندسين يحبّو يزيدو ميزات، أمّا ساعات أحسن ابتكار هو الحذف <bdi dir=\"ltr\">(Éliminer)</bdi>: تنحية الشاشة من جهاز وصلة نقّصت الكلفة والاستهلاك وسهّلت الاستعمال للكبار في الظلام!"]),
    C("example", ["Worked example: ICE calculation from Wasla (Slide A10)", "Exemple chiffré : calcul ICE du projet Wasla (Slide A10)", "مثال حسابي: مقياس ICE في مشروع وصلة"], ["Solar LoRa relays: Impact = 9.0, Confidence = 8.0, Ease = 8.5 -> ICE = (9.0 + 8.0 + 8.5) / 3 = 8.5 (Rank #1, Must have). 3-button SOS terminal: (9.0 + 8.0 + 7.5) / 3 = 8.2 (Rank #2, Must have). FM Radio broadcast: (5.0 + 5.0 + 5.3) / 3 = 5.1 (Won't have for v0).", "Relais solaires LoRa : (9,0 + 8,0 + 8,5)/3 = 8,5 (Must). Borne 3 boutons : (9,0 + 8,0 + 7,5)/3 = 8,2 (Must). Radio FM : (5,0 + 5,0 + 5,3)/3 = 5,1 (Won't).", "المرحّلات الشمسية جابت 8.5 (لازم في النسخة الأولى)، وجهاز 3 أزرار جاب 8.2، أمّا راديو " + Bd("FM") + " جاب 5.1 فتأجّل."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["What is SCAMPER used for?", "À quoi sert la méthode SCAMPER ?", "في شنوّة نستعملو طريقة " + Bd("SCAMPER") + "؟"],
        o: [["Generating ideas by modifying, combining, eliminating or reversing existing concepts", "Générer des idées en modifiant, combinant, éliminant ou renversant des concepts existants", "توليد أفكار بتعديل ولا دمج ولا حذف ولا قلب أفكار موجودة"], ["Computing the carbon footprint", "Calculer l'empreinte carbone", "حساب البصمة الكربونية"], ["Signing supplier contracts", "Signer des contrats fournisseurs", "توقيع عقود المزوّدين"]], a: 0,
        w: [OK, ["Carbon footprint is LCA/ACV.", "L'empreinte carbone relève de l'ACV.", "هذا تحليل دورة الحياة."], ["Procurement is not ideation.", "Les achats ne sont pas l'idéation.", "الشراء موش توليد أفكار."]],
        e: ["SCAMPER is a classic divergent ideation checklist (Slide 24).", "SCAMPER est un outil d'idéation divergente (Slide 24).", "تقنية " + Bd("SCAMPER") + " أداة تشعّب لتوليد الأفكار."] },
      { q: ["An idea scores Impact = 9, Confidence = 6, Ease = 6. What is its ICE score?", "Une idée obtient Impact = 9, Confiance = 6, Facilité = 6. Quel est son score ICE ?", "فكرة خذات أثر 9، ثقة 6، وسهولة 6، قدّاش مقياس " + Bd("ICE") + " متاعها؟"],
        o: [["6.0", "6,0", "6.0"], ["7.0", "7,0", "7.0"], ["21.0", "21,0", "21.0"]], a: 1,
        w: [["(9+6+6)/3 = 21/3 = 7.0, not 6.0.", "(9+6+6)/3 = 7,0, pas 6,0.", "المعدّل 7.0 موش 6.0."], OK, ["21 is the sum; divide by 3!", "21 est la somme ; il faut diviser par 3 !", "21 المجموع، لازم تقسم على 3!"]],
        e: ["ICE = (9 + 6 + 6) / 3 = 7.0.", "ICE = (9 + 6 + 6) / 3 = 7,0.", "المعدّل يساوي 7.0."] }
    ])
  ]);

  /* ---------- p03 10 types of innovation ---------- */
  var svg10 = '<svg viewBox="0 0 600 185" xmlns="http://www.w3.org/2000/svg"><g font-size="11.5" font-family="system-ui,sans-serif">'
    + '<rect x="10" y="15" width="225" height="155" rx="8" fill="#0072B222" stroke="#0072B2" stroke-width="2"/>'
    + '<text x="122" y="36" text-anchor="middle" font-weight="700" fill="#0072B2">CONFIGURATION (4)</text>'
    + '<text x="22" y="60" fill="currentColor">1. Profit Model (how you make money)</text>'
    + '<text x="22" y="84" fill="currentColor">2. Network (partnerships &amp; alliances)</text>'
    + '<text x="22" y="108" fill="currentColor">3. Structure (talent &amp; organisation)</text>'
    + '<text x="22" y="132" fill="currentColor">4. Process (signature operations)</text>'
    + '<rect x="247" y="15" width="136" height="155" rx="8" fill="#E69F0022" stroke="#E69F00" stroke-width="2"/>'
    + '<text x="315" y="36" text-anchor="middle" font-weight="700" fill="#E69F00">OFFERING (2)</text>'
    + '<text x="257" y="74" fill="currentColor">5. Product</text><text x="257" y="90" fill="currentColor">Performance</text>'
    + '<text x="257" y="122" fill="currentColor">6. Product</text><text x="257" y="138" fill="currentColor">System</text>'
    + '<rect x="395" y="15" width="195" height="155" rx="8" fill="#D55E0022" stroke="#D55E00" stroke-width="2"/>'
    + '<text x="492" y="36" text-anchor="middle" font-weight="700" fill="#D55E00">EXPERIENCE (4)</text>'
    + '<text x="407" y="60" fill="currentColor">7. Service (support &amp; value)</text>'
    + '<text x="407" y="84" fill="currentColor">8. Channel (how it is delivered)</text>'
    + '<text x="407" y="108" fill="currentColor">9. Brand (identity &amp; trust)</text>'
    + '<text x="407" y="132" fill="currentColor">10. Customer Engagement</text>'
    + '</g></svg>';

  pg("p03", ["Innovating beyond the product: Configuration, Offering and Experience", "Innover au-delà du produit : Configuration, Offre et Expérience", "الابتكار خارج المنتوج: التكوين <bdi dir=\"ltr\">(Configuration)</bdi>، العرض <bdi dir=\"ltr\">(Offre)</bdi> وتجربة الحريف <bdi dir=\"ltr\">(Expérience)</bdi>"], [
    H(["1. Innovation is NOT only a new gadget", "1. L'innovation ne se limite PAS à un nouveau gadget", "1. الابتكار موش منتوج جديد برك"]),
    P(["Doblin's <dfn data-g=\"ten_types\">10 Types of Innovation</dfn> (Slide 23) proves that product-performance innovation is actually the easiest for competitors to copy! The strongest startups combine innovations across three zones: <b>Configuration</b> (how the business is organised and funded), <b>Offering</b> (product performance and ecosystem), and <b>Experience</b> (how users discover, use and trust it).", "Les <dfn data-g=\"ten_types\">10 types d'innovation</dfn> de Doblin (Slide 23) montrent que l'innovation purement produit est la plus facile à copier ! Les projets les plus solides combinent trois zones : <b>Configuration</b> (modèle de profit, réseau, structure, processus), <b>Offre</b> (performance, système) et <b>Expérience</b> (service, canal, marque, engagement).", "أنواع الابتكار العشرة متاع <dfn data-g=\"ten_types\">Doblin</dfn> تبيّن إلّي ابتكار المنتوج وحدو ساهل يتقلّد! المشاريع القويّة تجمع بين التكوين (التمويل والشراكات)، العرض (المنتوج)، وتجربة الحريف."]),
    SL("assets/img/cours/entrepreneuriat/dt/p023_1.webp", "DESIGN THINKING_INSAT2026 · Slide 23", ["Slide 23: Ten Types of Innovation (Doblin) — Configuration (blue), Offering (amber), Experience (red-orange).", "Slide 23 : Les 10 types d'innovation (Doblin).", "السلايد 23: كتاب وأنواع الابتكار العشرة متاع " + Bd("Doblin") + "."]),
    SV(svg10, ["The 10 Types of Innovation grouped into Configuration (4), Offering (2) and Experience (4).", "Les 10 types d'innovation regroupés en Configuration (4), Offre (2) et Expérience (4).", "تقسيم الأنواع العشرة: التكوين (4)، العرض (2)، والتجربة (4)."]),
    C("intuition", ["Exam favourite: spotting Business Model Innovation (Exam 2025 Q17 & Q31)", "Favori d'examen : repérer l'innovation de modèle d'affaires (Q17 et Q31)", "سؤال متكرّر في الامتحان: ابتكار نموذج العمل"], ["When a startup creates a digital platform that connects micro-borrowers to fast low-interest loans (Exam 2025 Q17) OR connects farmers directly to organic seed producers without middlemen (Exam 2025 Q31), the core breakthrough is NOT a new physical seed or coin — it is how value is created, exchanged and monetised: <b>Business Model Innovation</b> (Innovation de modèle d'affaires)!", "Quand une start-up lance une plateforme de micro-crédit rapide (Q17) ou relie directement agriculteurs et producteurs de semences bio (Q31), la rupture porte sur la manière de créer et d'échanger la valeur : c'est une <b>innovation de modèle d'affaires</b> !", "كي ستارتاب تعمل منصّة رقمية للقروض الصغيرة (" + Bd("Q17") + ") ولا تربط الفلاّح مباشرة بمنتج البذور البيولوجية (" + Bd("Q31") + ")، هذا اسمو ابتكار في نموذج العمل!"]),
    C("example", ["Worked example: how Wasla stacks 4 types of innovation", "Exemple : comment Wasla combine 4 types d'innovation", "مثال: كيفاش وصلة جمعت 4 أنواع ابتكار"], ["1. Profit Model (Configuration): B2G municipal contract so families pay 0 DT. 2. Network (Configuration): municipality + local clinic (CSB) + Civil Protection + INSAT. 3. Structure: local youth hired as maintenance relays. 4. Offering & Experience: 3-button off-grid beacon with 5-second 'RECU' confirmation.", "1. Modèle de profit : contrat B2G (0 DT/foyer). 2. Réseau : commune + CSB + Protection civile + INSAT. 3. Structure : jeunes relais locaux. 4. Offre/Expérience : 3 boutons + accusé « REÇU » en 5 s.", "وصلة جمعت ابتكار نموذج الربح (البلدية تخلّص)، الشبكة (شراكة البلدية والمستوصف)، الهيكل (تشغيل شباب محلّيين)، وتجربة <bdi dir=\"ltr\">(Expérience)</bdi> بسيطة بـ 3 أزرار."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["A digital platform lets farmers buy organic seeds directly from producers, cutting out intermediaries. Which type of innovation is this?", "Une plateforme numérique permet aux agriculteurs d'acheter des semences bio directement auprès des producteurs. De quel type d'innovation s'agit-il ?", "منصّة رقمية تخلّي الفلاّح يشري بذور بيو مباشرة من المنتج، أما نوع ابتكار هذا؟"],
        o: [["Business model innovation", "Innovation de modèle d'affaires", "ابتكار نموذج العمل"], ["Purely incremental hardware innovation", "Innovation matérielle incrémentale", "ابتكار عتاد تدريجي"], ["No innovation at all", "Aucune innovation", "ما فمّاش ابتكار"]], a: 0,
        w: [OK, ["No new hardware was invented; the exchange model changed.", "Aucun matériel nouveau ; c'est le modèle d'échange qui change.", "ما تصنعش عتاد جديد، تبدّل نموذج التبادل."], ["Disintermediation is a classic business model innovation.", "La désintermédiation est une innovation de modèle d'affaires.", "إلغاء الوسطاء ابتكار واضح في نموذج العمل."]],
        e: ["Exam 2025 Q31: direct-to-producer marketplace = Business Model Innovation.", "Examen 2025 Q31 : innovation de modèle d'affaires.", "امتحان 2025 " + Bd("Q31") + ": ابتكار نموذج العمل."] },
      { q: ["Under Doblin's 10 Types, Profit Model, Network, Structure and Process belong to:", "Dans les 10 types de Doblin, Modèle de profit, Réseau, Structure et Processus appartiennent à :", "في تصنيف " + Bd("Doblin") + "، نموذج الربح والشبكة والهيكل والمسار ينتميو لـ:"],
        o: [["Configuration", "Configuration", "التكوين " + Bd("Configuration")], ["Offering", "Offre", "العرض"], ["Brand only", "Marque uniquement", "العلامة التجارية برك"]], a: 0,
        w: [OK, ["Offering covers Product Performance and Product System.", "L'Offre couvre Performance et Système produit.", "العرض يغطّي المنتوج والنظام."], ["Brand is one of the 4 Experience types.", "La marque fait partie de l'Expérience.", "العلامة التجارية في التجربة."]],
        e: ["The first 4 types form the Configuration group.", "Les 4 premiers types forment la Configuration.", "الأربعة اللوالى يمثّلو مجموعة التكوين."] }
    ])
  ]);

  /* ---------- p04 feasibility wheel & scalability ---------- */
  var svgWheel = '<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg"><g font-size="12" font-family="system-ui,sans-serif">'
    + '<circle cx="280" cy="78" r="64" fill="#E69F0033" stroke="#E69F00" stroke-width="2.2"/>'
    + '<circle cx="222" cy="144" r="64" fill="#0072B233" stroke="#0072B2" stroke-width="2.2"/>'
    + '<circle cx="338" cy="144" r="64" fill="#009E7333" stroke="#009E73" stroke-width="2.2"/>'
    + '<text x="280" y="34" text-anchor="middle" font-weight="700" fill="currentColor">PEOPLE</text><text x="280" y="50" text-anchor="middle" fill="currentColor">(Desirability)</text>'
    + '<text x="165" y="168" text-anchor="middle" font-weight="700" fill="currentColor">TECHNOLOGY</text><text x="165" y="184" text-anchor="middle" fill="currentColor">(Feasibility)</text>'
    + '<text x="395" y="168" text-anchor="middle" font-weight="700" fill="currentColor">BUSINESS</text><text x="395" y="184" text-anchor="middle" fill="currentColor">(Viability)</text>'
    + '<text x="280" y="122" text-anchor="middle" font-weight="700" fill="currentColor">Experience</text><text x="280" y="137" text-anchor="middle" font-weight="700" fill="currentColor">Innovation</text>'
    + '</g></svg>';

  pg("p04", ["Desirability, Feasibility, Viability and Sustainable Scalability", "Désirabilité, Faisabilité, Viabilité et Scalabilité durable", "الرغبة <bdi dir=\"ltr\">(Désirabilité)</bdi>، الإمكانية التقنية <bdi dir=\"ltr\">(Faisabilité)</bdi>، الجدوى الاقتصادية <bdi dir=\"ltr\">(Viabilité)</bdi> وقابلية التوسّع <bdi dir=\"ltr\">(Scalabilité)</bdi>"], [
    {
 "t": "svg",
 "svg": {
  "en": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"What happens when one pillar is missing\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><g transform=\"rotate(0 107 74)\"><rect x=\"25\" y=\"62\" width=\"165\" height=\"20\" rx=\"4\" fill=\"#1B2430\"/></g><rect x=\"35\" y=\"84\" width=\"40\" height=\"136\" rx=\"4\" fill=\"#0072B2\"/><rect x=\"87\" y=\"84\" width=\"40\" height=\"136\" rx=\"4\" fill=\"#009E73\"/><rect x=\"139\" y=\"84\" width=\"40\" height=\"136\" rx=\"4\" fill=\"#E69F00\"/><text x=\"107\" y=\"250\" font-size=\"18\" text-anchor=\"middle\" fill=\"#009E73\" font-weight=\"700\">Solid</text><g transform=\"rotate(-9 302 74)\"><rect x=\"220\" y=\"62\" width=\"165\" height=\"20\" rx=\"4\" fill=\"#1B2430\"/></g><rect x=\"230\" y=\"90\" width=\"40\" height=\"130\" rx=\"4\" fill=\"#F7F9FC\" stroke=\"#D55E00\" stroke-width=\"2.5\" stroke-dasharray=\"6 6\"/><rect x=\"282\" y=\"88\" width=\"40\" height=\"132\" rx=\"4\" fill=\"#009E73\"/><rect x=\"334\" y=\"84\" width=\"40\" height=\"136\" rx=\"4\" fill=\"#E69F00\"/><text x=\"302\" y=\"250\" font-size=\"18\" text-anchor=\"middle\" fill=\"#D55E00\" font-weight=\"700\">Useless gadget</text><g transform=\"rotate(0 497 74)\"><rect x=\"415\" y=\"72\" width=\"165\" height=\"20\" rx=\"4\" fill=\"#1B2430\"/></g><rect x=\"425\" y=\"92\" width=\"40\" height=\"128\" rx=\"4\" fill=\"#0072B2\"/><rect x=\"477\" y=\"96\" width=\"40\" height=\"124\" rx=\"4\" fill=\"#F7F9FC\" stroke=\"#D55E00\" stroke-width=\"2.5\" stroke-dasharray=\"6 6\"/><rect x=\"529\" y=\"92\" width=\"40\" height=\"128\" rx=\"4\" fill=\"#E69F00\"/><path d=\"M480,72 l10,10 l-8,8 l12,4\" fill=\"none\" stroke=\"#D55E00\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"497\" y=\"250\" font-size=\"18\" text-anchor=\"middle\" fill=\"#D55E00\" font-weight=\"700\">Dream</text><g transform=\"rotate(9 692 74)\"><rect x=\"610\" y=\"62\" width=\"165\" height=\"20\" rx=\"4\" fill=\"#1B2430\"/></g><rect x=\"620\" y=\"84\" width=\"40\" height=\"136\" rx=\"4\" fill=\"#0072B2\"/><rect x=\"672\" y=\"88\" width=\"40\" height=\"132\" rx=\"4\" fill=\"#009E73\"/><rect x=\"724\" y=\"90\" width=\"40\" height=\"130\" rx=\"4\" fill=\"#F7F9FC\" stroke=\"#D55E00\" stroke-width=\"2.5\" stroke-dasharray=\"6 6\"/><text x=\"692\" y=\"250\" font-size=\"18\" text-anchor=\"middle\" fill=\"#D55E00\" font-weight=\"700\">Bankruptcy</text><rect x=\"60\" y=\"286\" width=\"22\" height=\"22\" rx=\"4\" fill=\"#0072B2\"/><text x=\"92\" y=\"303\" font-size=\"18\" text-anchor=\"start\" fill=\"#1B2430\">Desirable (people)</text><rect x=\"310\" y=\"286\" width=\"22\" height=\"22\" rx=\"4\" fill=\"#009E73\"/><text x=\"342\" y=\"303\" font-size=\"18\" text-anchor=\"start\" fill=\"#1B2430\">Feasible (technology)</text><rect x=\"570\" y=\"286\" width=\"22\" height=\"22\" rx=\"4\" fill=\"#E69F00\"/><text x=\"602\" y=\"303\" font-size=\"18\" text-anchor=\"start\" fill=\"#1B2430\">Viable (business)</text></svg>",
  "fr": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"Ce qui arrive quand un pilier manque\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><g transform=\"rotate(0 107 74)\"><rect x=\"25\" y=\"62\" width=\"165\" height=\"20\" rx=\"4\" fill=\"#1B2430\"/></g><rect x=\"35\" y=\"84\" width=\"40\" height=\"136\" rx=\"4\" fill=\"#0072B2\"/><rect x=\"87\" y=\"84\" width=\"40\" height=\"136\" rx=\"4\" fill=\"#009E73\"/><rect x=\"139\" y=\"84\" width=\"40\" height=\"136\" rx=\"4\" fill=\"#E69F00\"/><text x=\"107\" y=\"250\" font-size=\"18\" text-anchor=\"middle\" fill=\"#009E73\" font-weight=\"700\">Solide</text><g transform=\"rotate(-9 302 74)\"><rect x=\"220\" y=\"62\" width=\"165\" height=\"20\" rx=\"4\" fill=\"#1B2430\"/></g><rect x=\"230\" y=\"90\" width=\"40\" height=\"130\" rx=\"4\" fill=\"#F7F9FC\" stroke=\"#D55E00\" stroke-width=\"2.5\" stroke-dasharray=\"6 6\"/><rect x=\"282\" y=\"88\" width=\"40\" height=\"132\" rx=\"4\" fill=\"#009E73\"/><rect x=\"334\" y=\"84\" width=\"40\" height=\"136\" rx=\"4\" fill=\"#E69F00\"/><text x=\"302\" y=\"250\" font-size=\"18\" text-anchor=\"middle\" fill=\"#D55E00\" font-weight=\"700\">Gadget inutile</text><g transform=\"rotate(0 497 74)\"><rect x=\"415\" y=\"72\" width=\"165\" height=\"20\" rx=\"4\" fill=\"#1B2430\"/></g><rect x=\"425\" y=\"92\" width=\"40\" height=\"128\" rx=\"4\" fill=\"#0072B2\"/><rect x=\"477\" y=\"96\" width=\"40\" height=\"124\" rx=\"4\" fill=\"#F7F9FC\" stroke=\"#D55E00\" stroke-width=\"2.5\" stroke-dasharray=\"6 6\"/><rect x=\"529\" y=\"92\" width=\"40\" height=\"128\" rx=\"4\" fill=\"#E69F00\"/><path d=\"M480,72 l10,10 l-8,8 l12,4\" fill=\"none\" stroke=\"#D55E00\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"497\" y=\"250\" font-size=\"18\" text-anchor=\"middle\" fill=\"#D55E00\" font-weight=\"700\">Rêve</text><g transform=\"rotate(9 692 74)\"><rect x=\"610\" y=\"62\" width=\"165\" height=\"20\" rx=\"4\" fill=\"#1B2430\"/></g><rect x=\"620\" y=\"84\" width=\"40\" height=\"136\" rx=\"4\" fill=\"#0072B2\"/><rect x=\"672\" y=\"88\" width=\"40\" height=\"132\" rx=\"4\" fill=\"#009E73\"/><rect x=\"724\" y=\"90\" width=\"40\" height=\"130\" rx=\"4\" fill=\"#F7F9FC\" stroke=\"#D55E00\" stroke-width=\"2.5\" stroke-dasharray=\"6 6\"/><text x=\"692\" y=\"250\" font-size=\"18\" text-anchor=\"middle\" fill=\"#D55E00\" font-weight=\"700\">Faillite</text><rect x=\"60\" y=\"286\" width=\"22\" height=\"22\" rx=\"4\" fill=\"#0072B2\"/><text x=\"92\" y=\"303\" font-size=\"18\" text-anchor=\"start\" fill=\"#1B2430\">Désirable (humain)</text><rect x=\"310\" y=\"286\" width=\"22\" height=\"22\" rx=\"4\" fill=\"#009E73\"/><text x=\"342\" y=\"303\" font-size=\"18\" text-anchor=\"start\" fill=\"#1B2430\">Faisable (technologie)</text><rect x=\"570\" y=\"286\" width=\"22\" height=\"22\" rx=\"4\" fill=\"#E69F00\"/><text x=\"602\" y=\"303\" font-size=\"18\" text-anchor=\"start\" fill=\"#1B2430\">Viable (business)</text></svg>",
  "aeb": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"شنوّة يصير كي ينقص ركيزة\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><g transform=\"rotate(0 107 74)\"><rect x=\"25\" y=\"62\" width=\"165\" height=\"20\" rx=\"4\" fill=\"#1B2430\"/></g><rect x=\"35\" y=\"84\" width=\"40\" height=\"136\" rx=\"4\" fill=\"#0072B2\"/><rect x=\"87\" y=\"84\" width=\"40\" height=\"136\" rx=\"4\" fill=\"#009E73\"/><rect x=\"139\" y=\"84\" width=\"40\" height=\"136\" rx=\"4\" fill=\"#E69F00\"/><text x=\"107\" y=\"250\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#009E73\" font-weight=\"700\">صحيح</text><g transform=\"rotate(-9 302 74)\"><rect x=\"220\" y=\"62\" width=\"165\" height=\"20\" rx=\"4\" fill=\"#1B2430\"/></g><rect x=\"230\" y=\"90\" width=\"40\" height=\"130\" rx=\"4\" fill=\"#F7F9FC\" stroke=\"#D55E00\" stroke-width=\"2.5\" stroke-dasharray=\"6 6\"/><rect x=\"282\" y=\"88\" width=\"40\" height=\"132\" rx=\"4\" fill=\"#009E73\"/><rect x=\"334\" y=\"84\" width=\"40\" height=\"136\" rx=\"4\" fill=\"#E69F00\"/><text x=\"302\" y=\"250\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#D55E00\" font-weight=\"700\">حاجة بلا فايدة</text><g transform=\"rotate(0 497 74)\"><rect x=\"415\" y=\"72\" width=\"165\" height=\"20\" rx=\"4\" fill=\"#1B2430\"/></g><rect x=\"425\" y=\"92\" width=\"40\" height=\"128\" rx=\"4\" fill=\"#0072B2\"/><rect x=\"477\" y=\"96\" width=\"40\" height=\"124\" rx=\"4\" fill=\"#F7F9FC\" stroke=\"#D55E00\" stroke-width=\"2.5\" stroke-dasharray=\"6 6\"/><rect x=\"529\" y=\"92\" width=\"40\" height=\"128\" rx=\"4\" fill=\"#E69F00\"/><path d=\"M480,72 l10,10 l-8,8 l12,4\" fill=\"none\" stroke=\"#D55E00\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"497\" y=\"250\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#D55E00\" font-weight=\"700\">حلمة</text><g transform=\"rotate(9 692 74)\"><rect x=\"610\" y=\"62\" width=\"165\" height=\"20\" rx=\"4\" fill=\"#1B2430\"/></g><rect x=\"620\" y=\"84\" width=\"40\" height=\"136\" rx=\"4\" fill=\"#0072B2\"/><rect x=\"672\" y=\"88\" width=\"40\" height=\"132\" rx=\"4\" fill=\"#009E73\"/><rect x=\"724\" y=\"90\" width=\"40\" height=\"130\" rx=\"4\" fill=\"#F7F9FC\" stroke=\"#D55E00\" stroke-width=\"2.5\" stroke-dasharray=\"6 6\"/><text x=\"692\" y=\"250\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#D55E00\" font-weight=\"700\">إفلاس</text><rect x=\"60\" y=\"286\" width=\"22\" height=\"22\" rx=\"4\" fill=\"#0072B2\"/><text x=\"92\" y=\"303\" font-size=\"18\" text-anchor=\"end\" direction=\"rtl\" fill=\"#1B2430\">مرغوب (الناس)</text><rect x=\"310\" y=\"286\" width=\"22\" height=\"22\" rx=\"4\" fill=\"#009E73\"/><text x=\"342\" y=\"303\" font-size=\"18\" text-anchor=\"end\" direction=\"rtl\" fill=\"#1B2430\">ممكن (التقنية)</text><rect x=\"570\" y=\"286\" width=\"22\" height=\"22\" rx=\"4\" fill=\"#E69F00\"/><text x=\"602\" y=\"303\" font-size=\"18\" text-anchor=\"end\" direction=\"rtl\" fill=\"#1B2430\">مربح (التجارة)</text></svg>"
 },
 "caption": {
  "en": "Three filled pillars carry the project. Take one away and the result has a name: a useless gadget, a dream, or a bankruptcy.",
  "fr": "Trois piliers remplis portent le projet. Enlevez-en un et le résultat a un nom : gadget inutile, rêve, ou faillite.",
  "aeb": "ثلاثة ركايز معبّين يهزّوا المشروع. نحّي وحدة والنتيجة عندها اسم: حاجة بلا فايدة، حلمة، وإلّا إفلاس."
 }
},
    H(["1. The Feasibility Wheel (La Roue de la Faisabilité)", "1. La Roue de la faisabilité", "1. عجلة الجدوى"]),
    P(["Slide 26 presents IDEO's <dfn data-g=\"feasibility_wheel\">Feasibility Wheel</dfn>. A lasting innovation must satisfy three overlapping pillars simultaneously: (1) <b>Desirability (People)</b> — do real users actually want and adopt it? (2) <b>Feasibility (Technology)</b> — can we build and supply it reliably at reasonable cost? (3) <b>Viability (Business)</b> — can it fund itself and survive financially over time? Where all three meet lies <b>Experience Innovation</b>.", "La slide 26 présente la <dfn data-g=\"feasibility_wheel\">roue de la faisabilité</dfn> d'IDEO. Une innovation durable doit satisfaire trois piliers : <b>Désirabilité (Humain)</b>, <b>Faisabilité (Technologie)</b> et <b>Viabilité (Business)</b>. Leur intersection centrale est l'<b>Innovation d'expérience</b>.", "السلايد 26 تورّي <dfn data-g=\"feasibility_wheel\">عجلة الجدوى</dfn> <bdi dir=\"ltr\">(roue de la faisabilité)</bdi>: باش الابتكار ينجح لازم يجمع ثلاث ركائز: الرغبة <bdi dir=\"ltr\">(Désirabilité)</bdi> عند الناس، الإمكانية التقنية، والجدوى الاقتصادية <bdi dir=\"ltr\">(Viabilité)</bdi>، وتقاطعهم هو ابتكار التجربة <bdi dir=\"ltr\">(Innovation d'expérience)</bdi>."]),
    SL("assets/img/cours/entrepreneuriat/dt/p026_1.webp", "DESIGN THINKING_INSAT2026 · Slide 26", ["Slide 26: The Feasibility Wheel — People (Desirability), Technology (Feasibility), Business (Viability) -> Experience Innovation.", "Slide 26 : La roue de la faisabilité — Désirabilité, Faisabilité, Viabilité -> Innovation d'expérience.", "السلايد 26: عجلة الجدوى <bdi dir=\"ltr\">(roue de la faisabilité)</bdi> وتقاطع الدوائر الثلاثة."]),
    SV(svgWheel, ["Missing any single circle breaks the project: no Desirability = useless gadget; no Feasibility = sci-fi dream; no Viability = bankrupt hobby.", "Si un seul cercle manque, le projet échoue : sans désirabilité = gadget inutile ; sans faisabilité = rêve ; sans viabilité = faillite.", "كان تطيح دائرة وحدة، المشروع يفشل: بلا رغبة <bdi dir=\"ltr\">(désirabilité)</bdi> يصبح غادجيت زايد، وبلا جدوى مالية <bdi dir=\"ltr\">(viabilité)</bdi> يفلس."]),
    H(["2. Four dimensions of a real Feasibility Study", "2. Les quatre dimensions d'une étude de faisabilité complète", "2. الأبعاد الأربعة لدراسة الجدوى"]),
    TB([["Dimension", "Dimension", "البعد"], ["Key question to answer", "Question clé à vérifier", "السؤال الأساسي"], ["Exam 2025 reference", "Référence Examen 2025", "مرجع امتحان 2025"]], [
      [["Technical feasibility", "Faisabilité technique", "الجدوى التقنية <bdi dir=\"ltr\">(Faisabilité technique)</bdi>"], ["Are sensors/technologies and local sustainable materials available at reasonable cost?", "Les technologies et matériaux locaux durables existent-ils à un coût raisonnable ?", "هل التكنولوجيا والمواد المحلّية المستدامة متوفّرة بسوم معقول؟"], ["Q18 (air quality sensors), Q32 (local solar materials), Q29", "Q18 (capteurs air), Q32 (matériaux solaires locaux), Q29", "الأسئلة " + Bd("Q18, Q32, Q29")]],
      [["Financial feasibility", "Faisabilité financière", "الجدوى المالية <bdi dir=\"ltr\">(Faisabilité financière)</bdi>"], ["Do revenues/funding cover capex + opex over time?", "Les revenus/financements couvrent-ils les coûts d'investissement et d'exploitation ?", "هل المداخيل والتمويل يغطّيو المصاريف على المدى الطويل؟"], ["Q29 (technical AND financial analysis required)", "Q29 (analyse technique ET financière indispensable)", "السؤال " + Bd("Q29")]],
      [["Legal & regulatory", "Contraintes légales", "القيود القانونية <bdi dir=\"ltr\">(Contraintes légales)</bdi>"], ["Radio spectrum (ANF/ETSI), data privacy, safety and environmental standards?", "Normes radio (ANF/ETSI), données, sécurité et réglementation ?", "المعايير القانونية والتردّدات وحماية المعطيات؟"], ["Q9 (legal & technological constraints)", "Q9 (contraintes légales et technologiques)", "السؤال " + Bd("Q9")]],
      [["Social adoption", "Risques d'adoption", "قبول المستعملين <bdi dir=\"ltr\">(adoption)</bdi>"], ["Will target users actually trust and adopt the product in daily life?", "Les consommateurs vont-ils réellement adopter le produit ?", "هل المستعملين باش يقبلوه ويثيقو فيه في حياتهم اليومية؟"], ["Q9 (consumer adoption risks)", "Q9 (risques d'adoption par les consommateurs)", "السؤال " + Bd("Q9")]]
    ], ["Complete feasibility checklist", "Grille complète d'étude de faisabilité", "قائمة التحقّق من الجدوى <bdi dir=\"ltr\">(étude de faisabilité)</bdi>"]),
    C("intuition", ["Why 'cheap' does NOT equal 'feasible'", "Pourquoi « pas cher » ne suffit pas à prouver la faisabilité", "علاش الرخيص موش كافي وحده لإثبات الجدوى"], ["Exam 2025 Q9 asks what feasibility analysis matters most for an SDG product: NOT 'cutting production costs while ignoring the environment', but analysing consumer adoption risks together with legal and technological constraints!", "L'examen 2025 Q9 le rappelle : pour un produit ODD, il faut analyser les risques d'adoption par les consommateurs ET les contraintes légales et technologiques, jamais les coûts seuls.", "امتحان 2025 " + Bd("Q9") + " يؤكّد إلّي دراسة الجدوى لازم تشمل مخاطر قبول المستعملين والقيود القانونية والتقنية."]),
    C("example", ["Worked example: Wasla's technical + financial + legal feasibility", "Exemple : faisabilité de Wasla (technique, financière, légale)", "مثال: دراسة الجدوى لمشروع وصلة"], ["Technical: 868 MHz LoRa simulation on real Kasserine SRTM terrain gives 99 % household coverage with 6 solar relays and 19.7 days autonomy. Legal: ETSI EN 300 220 (25 mW, 1 % duty cycle) + ANF compliance. Financial: estimated pilot 17 461 DT, to be funded by municipalities and the Ministry of ICT.", "Technique : 99 % de couverture simulée sur relief SRTM, 19,7 jours d'autonomie. Légal : ETSI EN 300 220 (868 MHz, 25 mW). Financier : pilote estimé à 17 461 DT, à financer par les communes et le ministère des TIC.", "تقنيا: تغطية 99 % بـ 6 مرحّلات شمسية؛ قانونيا: مطابقة معيار " + Bd("ETSI 868 MHz") + "؛ ماليا: تمويل بلدي ووزاري."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["What sits at the very centre of the Feasibility Wheel (Slide 26)?", "Qu'est-ce qui se trouve au centre de la roue de la faisabilité (Slide 26) ?", "شنوّة اللي في وسط عجلة الجدوى حسب السلايد 26؟"],
        o: [["Experience Innovation", "Innovation d'expérience (Experience Innovation)", "ابتكار التجربة " + Bd("Experience Innovation")], ["Rigid Planning", "Planification rigide", "التخطيط الجامد"], ["Waterfall coding", "Codage waterfall", "البرمجة الخطّية"]], a: 0,
        w: [OK, ["Opposite of Design Thinking.", "Opposé du Design Thinking.", "عكس التفكير التصميمي."], ["Rigid approach from Slide 3.", "Approche rigide (Slide 3).", "منهجية جامدة."]],
        e: ["Slide 26: Desirability + Feasibility + Viability = Experience Innovation.", "Slide 26 : Désirabilité + Faisabilité + Viabilité = Innovation d'expérience.", "السلايد 26: تقاطع الثلاثة يعطي ابتكار التجربة."] },
      { tf: true, q: ["A proper feasibility study must include an in-depth analysis of BOTH technical and financial aspects.", "Une évaluation de faisabilité doit inclure une analyse approfondie des aspects techniques et financiers.", "دراسة الجدوى لازم تشمل تحليل معمّق للجوانب التقنية والمالية مع بعضهم."],
        e: ["True (Exam 2025 Q29): technical feasibility without financial viability cannot survive.", "Vrai (Examen 2025 Q29) : technique et finance sont indissociables.", "صحيح (امتحان 2025 " + Bd("Q29") + "): التقني والمالي ما ينفصلوش."] }
    ])
  ]);

  /* ---------- p05 lab ---------- */
  pg("p05", ["Interactive simulator: balance the Feasibility Wheel and ICE score", "Simulateur interactif : équilibrer la roue de faisabilité et le score ICE", "محاكي تفاعلي: وازن عجلة الجدوى ومقياس ICE"], [
    P(["Move the sliders below to see how one weak pillar (Desirability, Feasibility or Viability) shrinks the central Experience Innovation zone, and test the three presets (Normal, Edge, Failure).", "Déplacez les curseurs pour observer comment un seul pilier faible (Désirabilité, Faisabilité ou Viabilité) réduit la zone d'innovation d'expérience, et testez les trois préréglages.", "حرّك المؤشّرات لتحت باش تشوف كيفاش ركن واحد ضعيف يصغّر منطقة الابتكار <bdi dir=\"ltr\">(innovation d'expérience)</bdi> في الوسط، وجرّب الحالات الجاهزة الثلاثة."]),
    { t: "sim", id: "entrepreneuriat_feasibility", title: X(["Feasibility Wheel and ICE Prioritisation Simulator", "Simulateur Roue de faisabilité et Score ICE", "محاكي عجلة الجدوى ومقياس ICE"]) },
    C("tip", ["Try the Failure preset!", "Essayez le préréglage Défaillance !", "جرّب حالة الانهيار!"], ["Notice that an idea can have Desirability = 9.5 and Feasibility = 8.0, yet still fail completely if Viability = 2.0 (no payer!). That is why Module 4 introduces Business Model Canvas and Break-Even analysis.", "Remarquez qu'une idée peut avoir Désirabilité = 9,5 et Faisabilité = 8,0 et pourtant échouer si la Viabilité vaut 2,0 (aucun payeur !). C'est l'objet du module 4.", "لاحظ إلّي فكرة تنجّم تكون مرغوبة <bdi dir=\"ltr\">(Désirabilité)</bdi> برشا وممكنة تقنيا <bdi dir=\"ltr\">(Faisabilité)</bdi> أمّا تفشل كان الجدوى الاقتصادية <bdi dir=\"ltr\">(Viabilité)</bdi> ضعيفة."])
  ]);

  /* ---------- p06 quiz ---------- */
  pg("p06", ["Graded check on Ideation, 10 Types of Innovation and Feasibility", "Évaluation sur l'Idéation, les 10 types d'innovation et la Faisabilité", "اختبار مقيّم على توليد الأفكار <bdi dir=\"ltr\">(Idéation)</bdi> والابتكار والجدوى <bdi dir=\"ltr\">(Faisabilité)</bdi>"], [
    Q(["Module 3 QCM (10 questions)", "QCM du module 3 (10 questions)", "اختبار الموديل 3 (10 أسئلة)"], [
      { q: ["In Brainwriting 6-3-5, how many ideas are produced if 6 participants write 3 ideas per round for 5 rounds?", "En Brainwriting 6-3-5, combien d'idées obtiennent 6 personnes écrivant 3 idées sur 5 tours ?", "في " + Bd("Brainwriting 6-3-5") + "، قدّاش من فكرة يخرّجو 6 أشخاص يكتبو 3 أفكار على 5 دورات؟"],
        o: [["18 ideas", "18 idées", "18 فكرة"], ["90 ideas", "90 idées", "90 فكرة"], ["108 ideas (6 x 3 x 6 sheets, or 90 in 5 passes)", "90 à 108 idées (selon 5 ou 6 tours complets)", "من 90 لـ 108 فكرة حسب عدد الدورات"]], a: 1,
        w: [["18 is only one round (6 x 3).", "18 correspond à un seul tour.", "18 متاع دورة وحدة برك."], OK, ["6 x 3 x 5 = 90 ideas in 5 rounds (108 if 6 rounds).", "6 x 3 x 5 = 90 idées en 5 tours.", "6 ضرب 3 ضرب 5 يساوي 90 فكرة."]],
        e: ["6 participants x 3 ideas x 5 rounds = 90 ideas in 25 minutes.", "6 x 3 x 5 = 90 idées en 25 minutes.", "6 ضرب 3 ضرب 5 يعطي 90 فكرة في 25 دقيقة."] },
      { q: ["In SCAMPER, what does the letter E stand for?", "Dans SCAMPER, que signifie la lettre E ?", "في " + Bd("SCAMPER") + "، شنوّة معنى حرف " + Bd("E") + "؟"],
        o: [["Eliminate", "Éliminer", "حذف " + Bd("Eliminate")], ["Encrypt", "Chiffrer", "تشفير"], ["Export", "Exporter", "تصدير"]], a: 0,
        w: [OK, ["Not in SCAMPER.", "Absent de SCAMPER.", "موش في " + Bd("SCAMPER") + "."], ["Not in SCAMPER.", "Absent de SCAMPER.", "موش في " + Bd("SCAMPER") + "."]],
        e: ["Substitute, Combine, Adapt, Modify, Put to another use, Eliminate, Reverse.", "Substituer, Combiner, Adapter, Modifier, Autre usage, Éliminer, Renverser.", "الحرف " + Bd("E") + " معناه الحذف لتبسيط الحلّ."] },
      { q: ["Which method belongs to the CONVERGENT phase of ideation?", "Quelle méthode appartient à la phase CONVERGENTE de l'idéation ?", "أما طريقة تنتمي لمرحلة التقارب؟"],
        o: [["ICE scoring and MoSCoW prioritisation", "Score ICE et priorisation MoSCoW", "مقياس " + Bd("ICE") + " وأولويات " + Bd("MoSCoW")], ["SCAMPER", "SCAMPER", "تقنية " + Bd("SCAMPER")], ["Brainwriting 6-3-5", "Brainwriting 6-3-5", "الكتابة الذهنية " + Bd("6-3-5")]], a: 0,
        w: [OK, ["SCAMPER is divergent.", "SCAMPER est divergente.", "هاذي أداة تشعّب."], ["Brainwriting is divergent.", "Brainwriting est divergente.", "هاذي أداة تشعّب."]],
        e: ["Slide 24: Convergent = Affinity Map, Prioritisation Map, Idea Evaluation (ICE/MoSCoW).", "Slide 24 : méthodes convergentes de sélection.", "السلايد 24: التقارب للتصفية والاختيار."] },
      { q: ["In MoSCoW, what does 'M' stand for?", "Dans MoSCoW, que signifie « M » ?", "في " + Bd("MoSCoW") + "، شنوّة معنى حرف " + Bd("M") + "؟"],
        o: [["Must have (mandatory for v0)", "Must have (indispensable pour la v0)", "لازم يكون موجود في النسخة الأولى " + Bd("Must have")], ["Marketing", "Marketing", "التسويق"], ["Monthly cost", "Coût mensuel", "الكلفة الشهرية"]], a: 0,
        w: [OK, ["Not MoSCoW.", "Hors MoSCoW.", "موش من " + Bd("MoSCoW") + "."], ["Not MoSCoW.", "Hors MoSCoW.", "موش من " + Bd("MoSCoW") + "."]],
        e: ["Must have, Should have, Could have, Won't have.", "Must, Should, Could, Won't.", "لازم، مهمّ، اختياري، مؤجّل."] },
      { q: ["A micro-credit startup uses a digital platform to lend rapidly at low interest to small businesses in developing countries. Which innovation type is this?", "Une start-up de micro-crédit prête rapidement via une plateforme numérique à faible taux. Quel type d'innovation ?", "ستارتاب قروض صغيرة تستعمل منصّة رقمية بفائدة ضعيفة، أما نوع ابتكار هذا؟"],
        o: [["Business model innovation", "Innovation de modèle d'affaires", "ابتكار نموذج العمل"], ["Purely organisational innovation", "Innovation organisationnelle", "ابتكار تنظيمي"], ["Purely incremental product tweak", "Innovation incrémentale", "ابتكار تدريجي"]], a: 0,
        w: [OK, ["The breakthrough is the lending/value model itself.", "La rupture porte sur le modèle de valeur et de financement.", "التجديد في نموذج القيمة والتمويل."], ["It changes the entire business model, not a small feature.", "Cela transforme le modèle d'affaires entier.", "تبديل كامل لنموذج العمل."]],
        e: ["Exam 2025 Q17: digital micro-credit platform = Business Model Innovation.", "Examen 2025 Q17 : innovation de modèle d'affaires.", "امتحان 2025 " + Bd("Q17") + ": ابتكار نموذج العمل."] },
      { q: ["What are the three circles of the Feasibility Wheel?", "Quels sont les trois cercles de la roue de la faisabilité ?", "شنوّة الدوائر الثلاثة في عجلة الجدوى؟"],
        o: [["Desirability (People), Feasibility (Technology), Viability (Business)", "Désirabilité (Humain), Faisabilité (Technologie), Viabilité (Business)", "الرغبة (الإنسان)، الإمكانية (التكنولوجيا)، الجدوى (البيزنس)"], ["Speed, Weight, Colour", "Vitesse, Poids, Couleur", "السرعة والوزن واللون"], ["HTML, CSS, JS", "HTML, CSS, JS", "لغات الويب"]], a: 0,
        w: [OK, ["Physical attributes only.", "Attributs physiques uniquement.", "صفات فيزيائية برك."], ["Web technologies only.", "Technologies web uniquement.", "تقنيات ويب برك."]],
        e: ["Slide 26: People, Technology, Business.", "Slide 26 : Humain, Technologie, Business.", "السلايد 26: الإنسان والتكنولوجيا والبيزنس."] },
      { q: ["To check the technical feasibility of an urban air-quality monitor, what is the MOST relevant analysis?", "Pour vérifier la faisabilité d'un capteur urbain de qualité de l'air, quelle analyse est la PLUS pertinente ?", "باش تثبّت في الجدوى التقنية لجهاز قياس جودة الهواء، أما تحليل أهمّ؟"],
        o: [["Analysing available sensing technologies to measure air quality at a reasonable cost", "Analyser les technologies disponibles pour mesurer la qualité de l'air à un coût raisonnable", "تحليل التكنولوجيات المتوفّرة لقياس جودة الهواء بسوم معقول"], ["Checking advertising slogans", "Vérifier les slogans publicitaires", "التثبّت في الشعارات الإشهارية"], ["Counting Instagram followers", "Compter les abonnés Instagram", "حساب متابعي إنستغرام"]], a: 0,
        w: [OK, ["Marketing, not technical feasibility.", "Marketing, pas faisabilité technique.", "تسويق موش جدوى تقنية."], ["Social media metrics do not prove sensor feasibility.", "Ne prouve pas la faisabilité technique.", "ما يثبتش الجدوى التقنية."]],
        e: ["Exam 2025 Q18: available technologies at reasonable cost.", "Examen 2025 Q18 : technologies disponibles à coût raisonnable.", "امتحان 2025 " + Bd("Q18") + ": التكنولوجيات المتوفّرة بسوم معقول."] },
      { q: ["For a rural solar-panel electrification project, which question assesses technical feasibility of materials?", "Pour l'électrification rurale par panneaux solaires, quelle question évalue la faisabilité technique des matériaux ?", "لمشروع كهرباء ريفية بالطاقة الشمسية، أما سؤال يقيس الجدوى التقنية للمواد؟"],
        o: [["Is there a local, sustainable and economical source of materials to produce the panels?", "Existe-t-il une source locale de matériaux pour produire ces panneaux de manière durable et économique ?", "هل فمّا مصدر محلّي ومستدام واقتصادي للمواد باش نصنعو الألواح؟"], ["What colour do villagers prefer?", "Quelle couleur préfèrent les villageois ?", "أما لون يحبّوه السكّان؟"], ["How many influencers live nearby?", "Combien d'influenceurs vivent à proximité ?", "قدّاش من مؤثّر يسكن قريب؟"]], a: 0,
        w: [OK, ["Aesthetic preference, not material feasibility.", "Esthétique, pas faisabilité matière.", "ذوق جمالي موش جدوى تقنية."], ["Unrelated to materials.", "Sans lien avec les matériaux.", "ما عندهاش علاقة بالمواد."]],
        e: ["Exam 2025 Q32 exact answer.", "Réponse exacte de l'Examen 2025 Q32.", "نفس جواب السؤال 32 في امتحان 2025."] },
      { tf: false, q: ["Product performance innovation is the hardest type of innovation for competitors to imitate.", "L'innovation de performance produit est le type d'innovation le plus difficile à imiter.", "ابتكار أداء المنتوج هو أصعب نوع يقلّدوه المنافسين."],
        e: ["False: Doblin shows product features are the easiest to copy; business model and experience innovations are far harder to imitate.", "Faux : les caractéristiques produit sont les plus faciles à copier ; modèle d'affaires et expérience créent un avantage plus durable.", "غلط: ميزات المنتوج ساهلة تتقلّد، أمّا نموذج العمل والتجربة أصعب برشا للتقليد."] },
      { q: ["Which analysis is MOST relevant to evaluate the feasibility of an SDG-compliant product (Exam 2025 Q9)?", "Quelle analyse est la PLUS pertinente pour la faisabilité d'un produit respectueux des ODD (Q9) ?", "أما تحليل أهمّ لتقييم جدوى منتوج يحترم " + Bd("ODD") + "؟"],
        o: [["Analysing consumer adoption risks alongside legal and technological constraints", "Analyser les risques d'adoption par les consommateurs et les contraintes légales et technologiques", "تحليل مخاطر قبول المستعملين مع القيود القانونية والتكنولوجية"], ["Analysing production cost while ignoring the environment", "Analyser les coûts sans considérer l'environnement", "تحليل الكلفة وتجاهل البيئة"], ["Choosing the most expensive technology possible", "Choisir l'innovation la plus coûteuse possible", "اختيار أغلى تكنولوجيا ممكنة"]], a: 0,
        w: [OK, ["Ignores sustainability.", "Ignore l'environnement.", "يتجاهل البيئة."], ["High cost hurts viability.", "Un coût excessif détruit la viabilité.", "الكلفة العالية تقتل الجدوى الاقتصادية."]],
        e: ["Exam 2025 Q9: adoption risks + legal + technological constraints.", "Examen 2025 Q9 : adoption + contraintes légales et technologiques.", "امتحان 2025 " + Bd("Q9") + ": القبول والقيود القانونية والتقنية."] }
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
   "id": "entrepreneuriat-m3-f01",
   "q": {
    "en": "Diverge or converge: which comes first, and why?",
    "fr": "Diverger ou converger : lequel vient d'abord, et pourquoi ?"
   },
   "a": {
    "en": "Diverge first, to create choices without judging. Then converge, to choose with criteria.",
    "fr": "Diverger d'abord, pour créer des choix sans juger. Converger ensuite, pour choisir avec des critères."
   }
  },
  {
   "id": "entrepreneuriat-m3-f02",
   "q": {
    "en": "What does 6-3-5 mean?",
    "fr": "Que veut dire 6-3-5 ?"
   },
   "a": {
    "en": "6 people write 3 ideas in 5 minutes, then pass their sheet to the next person.",
    "fr": "6 personnes écrivent 3 idées en 5 minutes, puis passent leur feuille au voisin."
   }
  },
  {
   "id": "entrepreneuriat-m3-f03",
   "q": {
    "en": "What is SCAMPER used for?",
    "fr": "À quoi sert SCAMPER ?"
   },
   "a": {
    "en": "To transform an existing idea: substitute, combine, adapt, modify, put to another use, eliminate, reverse.",
    "fr": "À transformer une idée existante : substituer, combiner, adapter, modifier, autre usage, éliminer, renverser."
   }
  },
  {
   "id": "entrepreneuriat-m3-f04",
   "q": {
    "en": "ICE score of an idea with impact 9, confidence 8, ease 7?",
    "fr": "Score ICE d'une idée avec impact 9, confiance 8, facilité 7 ?"
   },
   "a": {
    "en": "(9 + 8 + 7) / 3 = 8, with the average used in this course.",
    "fr": "(9 + 8 + 7) / 3 = 8, avec la moyenne utilisée dans ce cours."
   }
  },
  {
   "id": "entrepreneuriat-m3-f05",
   "q": {
    "en": "What do the letters of MoSCoW mean?",
    "fr": "Que signifient les lettres de MoSCoW ?"
   },
   "a": {
    "en": "Must, Should, Could, Won't.",
    "fr": "Must, Should, Could, Won't (indispensable, important, possible, exclu)."
   }
  },
  {
   "id": "entrepreneuriat-m3-f06",
   "q": {
    "en": "What are the three groups of the ten types of innovation?",
    "fr": "Quels sont les trois groupes des dix types d'innovation ?"
   },
   "a": {
    "en": "Configuration (4 types), offering (2), experience (4).",
    "fr": "Configuration (4 types), offre (2), expérience (4)."
   }
  },
  {
   "id": "entrepreneuriat-m3-f07",
   "q": {
    "en": "A digital platform lends money to small businesses. Which type of innovation?",
    "fr": "Une plateforme numérique prête de l'argent aux petites entreprises. Quel type d'innovation ?"
   },
   "a": {
    "en": "Business model innovation: the way value is created and exchanged changes (Q17 of 2025).",
    "fr": "Innovation de modèle d'affaires : la façon de créer et d'échanger la valeur change (Q17 de 2025)."
   }
  },
  {
   "id": "entrepreneuriat-m3-f08",
   "q": {
    "en": "Name the three pillars of the feasibility wheel.",
    "fr": "Citez les trois piliers de la roue de la faisabilité."
   },
   "a": {
    "en": "Desirability (people), feasibility (technology), viability (business).",
    "fr": "Désirabilité (humain), faisabilité (technologie), viabilité (business)."
   }
  },
  {
   "id": "entrepreneuriat-m3-f09",
   "q": {
    "en": "Must a feasibility study cover both technical and financial aspects?",
    "fr": "Une étude de faisabilité couvre-t-elle les aspects techniques et financiers ?"
   },
   "a": {
    "en": "Yes, both (Q29 of 2025), plus the legal constraints and the adoption risks.",
    "fr": "Oui, les deux (Q29 de 2025), plus les contraintes légales et les risques d'adoption."
   }
  },
  {
   "id": "entrepreneuriat-m3-f10",
   "q": {
    "en": "A product is wanted and works, but nobody pays. Which pillar is missing?",
    "fr": "Un produit est désiré et fonctionne, mais personne ne paie. Quel pilier manque ?"
   },
   "a": {
    "en": "Viability.",
    "fr": "La viabilité."
   }
  }
 ]
}
  ]);

  /* ---------- p07 exam 2025 part 4 ---------- */
  pg("p07", ["Past exam QCM (2025) — Innovation Types and Feasibility", "Examen QCM 2025 — Types d'innovation et Faisabilité", "امتحان 2025 — أنواع الابتكار <bdi dir=\"ltr\">(Types d'innovation)</bdi> ودراسة الجدوى <bdi dir=\"ltr\">(Faisabilité)</bdi>"], [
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
      title: ["Exam 2025, Part 4: Questions 9, 17, 18, 29, 31, 32", "Examen 2025, Partie 4 : Questions 9, 17, 18, 29, 31, 32", "امتحان 2025، الجزء 4: الأسئلة 9، 17، 18، 29، 31، 32"],
      source: "Examen Création d'Entreprise 2025 (INSAT) · QCM Q9, Q17, Q18, Q29, Q31, Q32",
      points: "6 / 35 questions",
      scan: "assets/img/exams/entrepreneuriat/ent2025_p3.webp",
      scanCaption: ["Original scan of Exam 2025 (page 3, showing Q17 and Q18 alongside Q13-Q23).", "Scan original de l'examen 2025 (page 3, dont Q17 et Q18).", "نسخة من امتحان 2025 (الصفحة 3، فيها السؤالين 17 و 18)."],
      statement: {
 "en": "<b>Q9.</b> To assess the feasibility of a project linked to a product that respects the SDGs, which analysis is the most relevant?<br>a) The analysis of production costs without considering the environmental impact.<br>b) The analysis of consumer adoption risks and of legal and technological constraints.<br>c) The evaluation of consumer demand without taking social trends into account.<br>d) The search for the most expensive innovation possible.<br><br><b>Q17.</b> Your start-up develops a micro-credit solution to help small businesses in developing countries. This solution uses a digital platform to lend money quickly and at a low interest rate. Which type of innovation is best described by this product?<br>a) Product innovation.<br>b) Incremental innovation.<br>c) Business model innovation.<br>d) Organisational innovation.<br><br><b>Q18.</b> Imagine that you are developing a technological device to monitor air quality in urban areas. You must assess the feasibility of this project. Which analysis is the most relevant to check the feasibility of such a project?<br>a) The analysis of the technologies available to measure air quality at a reasonable cost.<br>b) The evaluation of the ability to attract a large public from the launch.<br>c) The search for partnerships with local government institutions to integrate the product.<br>d) The evaluation of the distribution channels.<br><br><b>Q29.</b> Must a feasibility assessment include an in-depth analysis of the technical and financial aspects of a project?<br>a) Yes<br>b) No<br><br><b>Q31.</b> If your company develops a new digital platform that allows farmers to buy organic seeds directly from producers, which type of innovation is it?<br>a) Product innovation.<br>b) Business model innovation.<br>c) Technological innovation.<br>d) Process innovation.<br><br><b>Q32.</b> Your start-up develops a solution for the electrification of rural areas with solar panels. During the feasibility analysis, you must evaluate the materials needed to produce the panels. Which question must you ask to assess the technical feasibility of the project?<br>a) What are the costs of solar panels in the target countries?<br>b) Is there a local source of materials to produce these panels in a sustainable and economical way?<br>c) What is the governments' policy on subsidies for this type of project?<br>d) What are the specific energy needs of each village?",
 "fr": "<b>Q9.</b> Pour évaluer la faisabilité d'un projet en lien avec un produit respectueux des ODD, quelle analyse est la plus pertinente à réaliser ?<br>a) L'analyse des coûts de production sans considérer l'impact environnemental.<br>b) L'analyse des risques d'adoption par les consommateurs et des contraintes légales et technologiques.<br>c) L'évaluation de la demande des consommateurs sans tenir compte des tendances sociales.<br>d) La recherche de l'innovation la plus coûteuse possible.<br><br><b>Q17.</b> Votre start-up développe une solution de micro-crédit pour aider les petites entreprises dans les pays en développement. Cette solution utilise une plateforme numérique pour prêter de l'argent rapidement et à faible taux d'intérêt. Quel type d'innovation est le mieux décrit par ce produit ?<br>a) Innovation de produit.<br>b) Innovation incrémentale.<br>c) Innovation de modèle d'affaires.<br>d) Innovation organisationnelle.<br><br><b>Q18.</b> Imaginons que vous développez un dispositif technologique pour surveiller la qualité de l'air dans les zones urbaines. Vous devez évaluer la faisabilité de ce projet. Quelle analyse est la plus pertinente à effectuer pour vérifier la faisabilité d'un tel projet ?<br>a) L'analyse des technologies disponibles pour mesurer la qualité de l'air à un coût raisonnable.<br>b) L'évaluation de la capacité à attirer un large public dès le lancement.<br>c) La recherche de partenariats avec des institutions gouvernementales locales pour l'intégration du produit.<br>d) L'évaluation des canaux de distribution.<br><br><b>Q29.</b> Une évaluation de faisabilité doit-elle inclure une analyse approfondie des aspects techniques et financiers d'un projet ?<br>a) Oui<br>b) Non<br><br><b>Q31.</b> Si votre entreprise développe une nouvelle plateforme numérique permettant à des agriculteurs d'acheter des semences bio directement auprès de producteurs, quel type d'innovation s'agit-il ?<br>a) Innovation de produit.<br>b) Innovation de modèle d'affaires.<br>c) Innovation technologique.<br>d) Innovation de processus.<br><br><b>Q32.</b> Votre start-up développe une solution pour l'électrification des zones rurales par des panneaux solaires. Lors de l'analyse de faisabilité, vous devez évaluer les matériaux nécessaires pour produire les panneaux. Quelle question devez-vous poser pour évaluer la faisabilité technique du projet ?<br>a) Quels sont les coûts des panneaux solaires dans les pays cibles ?<br>b) Existe-t-il une source locale de matériaux pour produire ces panneaux de manière durable et économique ?<br>c) Quelle est la politique des gouvernements concernant les subventions pour ce type de projet ?<br>d) Quels sont les besoins énergétiques spécifiques de chaque village ?"
},
      hint: ["Both platform questions (Q17 micro-credit, Q31 direct seed marketplace) transform how value is delivered/financed -> Business Model Innovation. Feasibility questions combine technology, cost, materials, law and adoption.", "Les deux plateformes (Q17 et Q31) transforment la façon de créer/financer la valeur -> Innovation de modèle d'affaires. La faisabilité couvre technique, finance, légal et adoption.", "سؤالي المنصّات (17 و 31) هما ابتكار نموذج عمل، وأسئلة الجدوى تجمع التقني والمالي والقانوني والقبول."],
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
     "en": "Q9",
     "fr": "Q9"
    },
    {
     "en": "b",
     "fr": "b"
    },
    {
     "en": "It covers the user (adoption) and the technical and legal limits. a and c exclude an essential factor on purpose.",
     "fr": "Elle couvre l'utilisateur (adoption) et les limites techniques et légales. a et c excluent volontairement un facteur essentiel."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 26</i> (desirability, feasibility, viability); <i>TemplatePitching_INSAT2025, slide 11</i> (legal constraints).",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 26</i> (désirabilité, faisabilité, viabilité) ; <i>TemplatePitching_INSAT2025, slide 11</i> (contraintes légales)."
    }
   ],
   [
    {
     "en": "Q17",
     "fr": "Q17"
    },
    {
     "en": "c",
     "fr": "c"
    },
    {
     "en": "What is new is the way of lending and earning: platform, speed, low rate.",
     "fr": "La nouveauté est la façon de prêter et de gagner de l'argent : plateforme, rapidité, taux faible."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 23</i> (\"Profit Model\" and \"Network\" among the ten types). <i>Internet source:</i> BCG, Business Model Innovation, https://www.bcg.com/en-hu/capabilities/innovation-strategy-delivery/business-model-innovation",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 23</i> (« Profit Model » et « Network » parmi les dix types). <i>Source internet :</i> BCG, Business Model Innovation, https://www.bcg.com/en-hu/capabilities/innovation-strategy-delivery/business-model-innovation"
    }
   ],
   [
    {
     "en": "Q18",
     "fr": "Q18"
    },
    {
     "en": "a",
     "fr": "a"
    },
    {
     "en": "Feasibility asks first whether the technology exists at an acceptable cost.",
     "fr": "La faisabilité demande d'abord si la technologie existe à un coût acceptable."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 26</i> (\"Technology (feasibility)\").",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 26</i> (« Technology (feasibility) »)."
    }
   ],
   [
    {
     "en": "Q29",
     "fr": "Q29"
    },
    {
     "en": "a (Oui)",
     "fr": "a (Oui)"
    },
    {
     "en": "A project that works technically but cannot be paid for is not feasible, and the reverse is true.",
     "fr": "Un projet qui marche techniquement mais qu'on ne peut pas payer n'est pas faisable, et inversement."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 26</i> (technology and business).",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 26</i> (technologie et business)."
    }
   ],
   [
    {
     "en": "Q31",
     "fr": "Q31"
    },
    {
     "en": "b",
     "fr": "b"
    },
    {
     "en": "Farmers buy directly from producers: the way value is delivered changes, not the seed.",
     "fr": "Les agriculteurs achètent directement aux producteurs : la façon de livrer la valeur change, pas la semence."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 23</i> (\"Channel\", \"Network\"). <i>Internet source:</i> BCG, Business Model Innovation, https://www.bcg.com/en-hu/capabilities/innovation-strategy-delivery/business-model-innovation",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 23</i> (« Channel », « Network »). <i>Source internet :</i> BCG, Business Model Innovation, https://www.bcg.com/en-hu/capabilities/innovation-strategy-delivery/business-model-innovation"
    }
   ],
   [
    {
     "en": "Q32",
     "fr": "Q32"
    },
    {
     "en": "b",
     "fr": "b"
    },
    {
     "en": "The question is about materials and technical feasibility; a is about price, c about policy, d about needs.",
     "fr": "La question porte sur les matériaux et la faisabilité technique ; a parle de prix, c de politique, d de besoins."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 26</i> (\"Technology (feasibility)\"); <i>Grille Scoring</i> (necessary resources and constraints).",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 26</i> (« Technology (feasibility) ») ; <i>Grille Scoring</i> (ressources nécessaires et contraintes)."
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
})();
