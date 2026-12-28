/* entrepreneuriat m5: Prototype, Test, LCA (ACV), Compliance and 10-Minute Pitch */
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
  var pg = function (id, sub, blocks) { SHContent.page("entrepreneuriat.m5." + id, { subtitle: X(sub), blocks: blocks }); };
  var EXR = function (o) { return { t: "exercise", title: X(o.title), source: o.source, points: o.points, scan: o.scan, scanCaption: o.scanCaption ? X(o.scanCaption) : undefined, statement: X(o.statement), hint: X(o.hint), solution: { blocks: o.sol }, official: o.official }; };

  /* ---------- p01 story ---------- */
  pg("p01", ["Fail fast on paper, measure your carbon, nail the 10-minute pitch", "Échouer vite sur papier, mesurer son carbone, réussir le pitch de 10 min", "جرّب بسرعة، احسب البصمة الكربونية، واضبط عرضك في 10 دقايق"], [
    { t: "hero", src: "assets/img/gen/entrepreneuriat/m5_hero.webp", title: X(["Prototype, Test, LCA and Pitching", "Prototype, Test, ACV et Pitching", "النمذجة، الاختبار، دورة الحياة والعرض"]), text: X(["Turning ideas into testable prototypes, checking lifecycle emissions and standards, and defending your project in 10 minutes.", "Passer de l'idée au prototype testable, évaluer l'ACV et les normes, et convaincre le jury en 10 minutes.", "تحويل الفكرة لنموذج قابل للاختبار، حساب البصمة الكربونية والمعايير، وإقناع اللجنة في 10 دقايق."]) },
    { t: "comic", panels: [
      { who: "youssef", say: X(["Dr. Karim, our pitch is next week! Should we order a custom aluminium casing from abroad so our prototype looks like a finished commercial product?", "Dr. Karim, le pitch est la semaine prochaine ! Doit-on commander un boîtier aluminium sur mesure pour que le prototype ressemble à un produit commercial ?", "دكتور كريم، العرض الجمعة الجاية! نشريو علبة ألومنيوم غالية باش النموذج الأوّلي يبان كيف منتوج في السوق؟"]) },
      { who: "karim", say: X(["No! A prototype is NOT a commercial version! Its job is to test ideas quickly and cheaply with users so you can spot flaws and iterate.", "Non ! Un prototype n'est PAS une version commerciale ! Son but est de tester vite des idées et recueillir des retours utilisateurs pour affiner le produit.", "لا! النموذج الأوّلي موش نسخة تجارية! هدفو تجرّب بسرعة وبرخيص مع المستعملين باش تلقى الأغلاط وتصلّحهم."]) },
      { who: "youssef", say: X(["Okay, so we distinguish PoC, Prototype and MVP — what about the environmental and legal slides in the pitch template?", "D'accord pour PoC, Prototype et MVP — et pour les slides ACV et conformité du template ?", "مريقل، والـ " + Bd("ACV") + " وسلايد المطابقة والقوانين في العرض؟"]) },
      { who: "karim", say: X(["Never skip them! Simplified LCA (ACV) covers 5 phases from raw materials to end-of-life (worth 10 % of the scoring grid), and Compliance lists real standards like ETSI, IEC, ISO or data privacy.", "Ne les sautez jamais ! L'ACV simplifiée couvre les 5 étapes de la matière à la fin de vie (10 % de la grille), et la Conformité cite de vraies normes (ISO, IEC, ETSI, données).", "عمرك ما تنساهم! تحليل دورة الحياة يغطّي 5 مراحل وعليه 10 % من التقييم، والمطابقة تذكر المعايير الحقيقية."]) },
      { who: "youssef", say: X(["And any strict rules on pitch day?", "Et des règles strictes le jour du pitch ?", "وفمّا قوانين صارمة نهار العرض؟"]) },
      { who: "karim", say: X(["Three iron rules on Pitch Slide 2: 10 minutes MAXIMUM (overtime strictly forbidden), EVERY team member must participate in speech or Q&A, and follow the exact template slide order!", "Trois règles d'or (Pitch Slide 2) : 10 minutes MAX (dépassement interdit), TOUS les membres participent au pitch ou aux QA, et respect strict de l'ordre des slides !", "ثلاث قواعد ما فيهاش نقاش: 10 دقايق كحدّ أقصى، كل أعضاء الفريق يشاركو، واحترام ترتيب سلايدات القالب!"]) }
    ] },
    C("exam", ["Final exam points secured!", "Derniers points d'examen assurés !", "آخر نقاط الامتحان مضمونة!"], ["This module solves Exam 2025 Q5 & Q28 (Prototype & User Test) AND Exam 2026 Section 5 (2 points: drawing a complete prototype schematic with legend, user interactions, 3 steps 1 -> 2 -> 3, and at least 3 visible components).", "Ce module couvre Examen 2025 Q5 et Q28 ainsi que la Section 5 de l'examen 2026 (2 points : schéma clair du prototype avec légende, flux, 3 étapes et 3 composants).", "الموديل هذا يغطّي سؤالي امتحان 2025 (5 و 28) والقسم 5 من امتحان 2026 (رسم مخطّط النموذج الأوّلي بـ 4 شروط إجبارية)."])
  ]);

  /* ---------- p02 PoC, Prototype, MVP & tools ---------- */
  var svgProto = '<svg viewBox="0 0 600 185" xmlns="http://www.w3.org/2000/svg"><g font-size="11.5" font-family="system-ui,sans-serif">'
    + '<rect x="10" y="20" width="175" height="145" rx="10" fill="#0072B222" stroke="#0072B2" stroke-width="2"/>'
    + '<text x="97" y="44" text-anchor="middle" font-weight="700" fill="#0072B2">1. PoC</text>'
    + '<text x="97" y="64" text-anchor="middle" font-weight="600" fill="currentColor">Is it technically feasible?</text>'
    + '<text x="22" y="92" fill="currentColor">- Internal lab test</text>'
    + '<text x="22" y="112" fill="currentColor">- Proves core tech works</text>'
    + '<text x="22" y="132" fill="currentColor">- E.g. 2 LoRa boards talk</text>'
    + '<rect x="212" y="20" width="175" height="145" rx="10" fill="#E69F0022" stroke="#E69F00" stroke-width="2"/>'
    + '<text x="299" y="44" text-anchor="middle" font-weight="700" fill="#D55E00">2. Prototype</text>'
    + '<text x="299" y="64" text-anchor="middle" font-weight="600" fill="currentColor">How will it be used?</text>'
    + '<text x="224" y="92" fill="currentColor">- Visual &amp; interactive</text>'
    + '<text x="224" y="112" fill="currentColor">- Fail fast with users</text>'
    + '<text x="224" y="132" fill="currentColor">- E.g. 3-btn box + LED</text>'
    + '<rect x="414" y="20" width="176" height="145" rx="10" fill="#009E7322" stroke="#009E73" stroke-width="2"/>'
    + '<text x="502" y="44" text-anchor="middle" font-weight="700" fill="#009E73">3. MVP</text>'
    + '<text x="502" y="64" text-anchor="middle" font-weight="600" fill="currentColor">Is it viable on market?</text>'
    + '<text x="426" y="92" fill="currentColor">- Minimum real release</text>'
    + '<text x="426" y="112" fill="currentColor">- Real users &amp; payers</text>'
    + '<text x="426" y="132" fill="currentColor">- E.g. 3 relays, 10 bips</text>'
    + '</g><g stroke="#E69F00" stroke-width="2" fill="none">'
    + '<path class="flow" d="M185 92 L212 92"/><path class="flow" d="M387 92 L414 92"/>'
    + '</g></svg>';

  pg("p02", ["PoC vs Prototype vs MVP, prototyping tools and user testing", "PoC vs Prototype vs MVP, outils de prototypage et test utilisateur", "الفرق بين PoC و Prototype و MVP وأدوات النمذجة"], [
    { t: "figure", src: "assets/img/gen/entrepreneuriat/m5_prototype.webp", caption: X(["Build to think and test cheaply: a tactile 3-button prototype reveals UX flaws in 5 minutes.", "Construire pour tester vite : un prototype tactile révèle les défauts d'usage en 5 minutes.", "اصنع باش تجرّب بسرعة: نموذج بسيط بـ 3 أزرار يكشف مشاكل الاستعمال في 5 دقايق."]) },
    H(["1. The three steps to Product-Market Fit: PoC, Prototype, MVP", "1. Les trois étapes : PoC, Prototype, MVP", "1. الثلاثة مراحل: PoC و Prototype و MVP"]),
    P(["Slide 33 cleanly separates three terms students often mix up: (1) <dfn data-g=\"poc\">PoC (Proof of Concept)</dfn> checks <b>technical feasibility</b> ('can our idea work technically?'); (2) <dfn data-g=\"prototype\">Prototype</dfn> shows <b>how the product looks and is used</b> so you can test rapidly with users and refine it (Exam 2025 Q5); (3) <dfn data-g=\"mvp\">MVP (Minimum Viable Product)</dfn> is the smallest functional version launched in the real market to test <b>business viability</b>.", "La slide 33 distingue clairement trois notions : (1) le <dfn data-g=\"poc\">PoC</dfn> vérifie la <b>faisabilité technique</b> ; (2) le <dfn data-g=\"prototype\">Prototype</dfn> permet de visualiser et <b>tester vite auprès des utilisateurs</b> pour affiner le produit (Q5) ; (3) le <dfn data-g=\"mvp\">MVP</dfn> est la version minimale fonctionnelle lancée sur le terrain pour valider la <b>viabilité</b>.", "السلايد 33 تفرّق بوضوح بين الثلاثة: <dfn data-g=\"poc\">PoC</dfn> يثبت الإمكانية التقنية، <dfn data-g=\"prototype\">Prototype</dfn> يجرّب الاستعمال بسرعة مع الناس، و <dfn data-g=\"mvp\">MVP</dfn> أصغر نسخة خدّامة للسوق باش تثبت الجدوى."]),
    SL("assets/img/cours/entrepreneuriat/dt/p033_1.webp", "DESIGN THINKING_INSAT2026 · Slide 33", ["Slide 33: PoC (technically feasible?) -> Prototype (how will it look and be used?) -> MVP (will it be viable?).", "Slide 33 : Les trois étapes PoC, Prototype et MVP.", "السلايد 33: الفرق بين " + Bd("PoC") + " و " + Bd("Prototype") + " و " + Bd("MVP") + "."]),
    SV(svgProto, ["Never jump straight to an expensive final product: validate technology (PoC), usability (Prototype), then market viability (MVP).", "Ne sautez jamais directement au produit final : validez technique (PoC), usage (Prototype), puis marché (MVP).", "ما تنقّزش مباشرة للمنتوج النهائي: ثبّت التقنية، وبعد الاستعمال، وبعد السوق."]),
    H(["2. Prototyping tools (Slide 35) and User Testing", "2. Les outils de prototypage (Slide 35) et le test utilisateur", "2. أدوات النمذجة واختبار المستعمل"]),
    P(["Slide 35 lists four fast prototyping tools: <b>Storyboard</b> (comic-like sequence showing the user scenario step by step), <b>Quick & Dirty</b> (cardboard, paper wireframes, foam built in 30 minutes), <b>Lego</b> (physical spatial models), and <b>Service Blueprint</b> (mapping front-stage user actions alongside back-stage operations). When you run a <b>User Test</b> (Stage 5, Exam 2025 Q28), your main goal is to confirm that users actually find the solution <b>useful and easy to use</b> — and record every failure to build v1!", "La slide 35 cite quatre outils : <b>Storyboard</b>, <b>Quick & Dirty</b> (carton, papier), <b>Lego</b> et <b>Service Blueprint</b>. Lors du <b>Test utilisateur</b> (Étape 5, Q28), le but principal est de confirmer que les utilisateurs trouvent la solution <b>utile et facile à utiliser</b>.", "السلايد 35 تذكر 4 أدوات: " + Bd("Storyboard") + "، " + Bd("Quick & Dirty") + "، " + Bd("Lego") + " و " + Bd("Service Blueprint") + ". والهدف الأساسي من اختبار المستعمل (" + Bd("Q28") + ") هو التأكّد إلّي الحلّ نافع وساهل للاستعمال."]),
    SL("assets/img/cours/entrepreneuriat/dt/p035_1.webp", "DESIGN THINKING_INSAT2026 · Slide 35", ["Slide 35: Prototyping tools — Storyboard, Quick & Dirty, Lego, Service Blueprint.", "Slide 35 : Outils de prototypage — Storyboard, Quick & Dirty, Lego, Service Blueprint.", "السلايد 35: أدوات النمذجة السريعة."]),
    C("intuition", ["Fail fast, fail cheap!", "Échouer vite, échouer à bas coût !", "اغلط بسرعة وبرخيص!"], ["A flaw discovered on a 2 DT cardboard mockup takes 5 minutes to fix. The same flaw discovered after manufacturing 500 circuit boards costs 100 000 DT. That is why Stanford d.school says: 'Keep it simple, fail fast, iterate quickly.'", "Un défaut trouvé sur une maquette en carton coûte 5 minutes. Trouvé après fabrication de 500 cartes, il coûte une fortune. D'où la devise : « Keep it simple, fail fast, iterate quickly. »", "غلطة تلقاها على نموذج كرطون تتصلّح في 5 دقايق، أمّا كان تلقاها بعد التصنيع تكلّفك الملايين."]),
    C("example", ["Worked example: Wasla user test v0 -> v1 (Slide A23)", "Exemple : test utilisateur Wasla v0 -> v1 (Slide A23)", "مثال: نتائج اختبار المستعمل في وصلة"], ["6 test users tried 3 tasks: T1 Send medical SOS (v0: 6/6, v1: 6/6 in 5 s); T2 Cancel a false alert (v0: 2/6 -> added 3 s long press -> v1: 5/6); T3 Understand alert was received (v0: 3/6 -> added bright 'RECU' LED + beep -> v1: 6/6). Concrete test data proves real iteration!", "6 profils testés : T1 Envoyer SOS (6/6) ; T2 Annuler fausse alerte (2/6 en v0 -> appui long 3 s -> 5/6 en v1) ; T3 Comprendre la réception (3/6 -> LED « REÇU » -> 6/6).", "تجربة 6 مستعملين: إلغاء الإنذار الغالط طلع من 2/6 لـ 5/6، وفهم وصول الإنذار طلع من 3/6 لـ 6/6 بعد ما زادو ضوء تأكيد."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["What is the main objective of a prototype in Design Thinking (Exam 2025 Q5)?", "Quel est le principal objectif d'un prototype en Design Thinking (Q5) ?", "شنوّة الهدف الأساسي من النموذج الأوّلي في التفكير التصميمي؟"],
        o: [["To rapidly test solution ideas and gather user feedback to refine the product", "Tester rapidement des idées de solutions et obtenir des retours utilisateurs pour affiner le produit", "تجربة الأفكار بسرعة وأخذ آراء المستعملين باش نحسّنو المنتوج"], ["To manufacture the final commercial product immediately", "Réaliser directement une version commerciale", "تصنيع النسخة التجارية النهائية مباشرة"], ["To audit annual taxes", "Vérifier les impôts annuels", "مراجعة الأداءات السنوية"]], a: 0,
        w: [OK, ["A prototype is NOT a commercial release.", "Un prototype n'est pas une version commerciale.", "النموذج الأوّلي موش نسخة تجارية."], ["Unrelated to prototyping.", "Sans rapport.", "خارج الموضوع."]],
        e: ["Exam 2025 Q5: rapid testing + user feedback to refine.", "Examen 2025 Q5 : tester vite et affiner grâce aux retours.", "امتحان 2025 " + Bd("Q5") + ": تجربة سريعة وتحسين بآراء المستعملين."] },
      { q: ["Which artefact answers 'Will my product be viable on the market?'", "Quel livrable répond à « Mon produit sera-t-il viable sur le marché ? »", "أما مرحلة تجاوب على سؤال: هل المنتوج قابل للحياة في السوق؟"],
        o: [["PoC", "PoC", "إثبات المفهوم " + Bd("PoC")], ["MVP", "MVP", "المنتج الأدنى القابل للحياة " + Bd("MVP")], ["Empathy Map", "Carte d'empathie", "خريطة التعاطف"]], a: 1,
        w: [["PoC checks technical feasibility.", "Le PoC teste la faisabilité technique.", "الـ " + Bd("PoC") + " للتقنية برك."], OK, ["Empathy Map is Stage 1.", "La carte d'empathie est l'étape 1.", "خريطة التعاطف في المرحلة 1."]],
        e: ["Slide 33: PoC = technical feasibility, Prototype = usage, MVP = market viability.", "Slide 33 : MVP = viabilité marché.", "السلايد 33: " + Bd("MVP") + " لثبات الجدوى في السوق."] }
    ])
  ]);

  /* ---------- p03 LCA & Compliance ---------- */
  var svgLca = '<svg viewBox="0 0 600 175" xmlns="http://www.w3.org/2000/svg"><g font-size="11.5" font-family="system-ui,sans-serif" text-anchor="middle">'
    + '<rect x="8" y="38" width="106" height="72" rx="8" fill="#D55E0022" stroke="#D55E00" stroke-width="2"/><text x="61" y="64" font-weight="700" fill="currentColor">1. Materials</text><text x="61" y="82" fill="currentColor">&amp; Mfg</text><text x="61" y="100" font-size="10" fill="#D55E00">Often highest CO2!</text>'
    + '<rect x="128" y="38" width="106" height="72" rx="8" fill="#E69F0022" stroke="#E69F00" stroke-width="2"/><text x="181" y="64" font-weight="700" fill="currentColor">2. Transport</text><text x="181" y="82" fill="currentColor">Sea / road</text><text x="181" y="100" font-size="10" fill="currentColor">Group shipping</text>'
    + '<rect x="248" y="38" width="106" height="72" rx="8" fill="#0072B222" stroke="#0072B2" stroke-width="2"/><text x="301" y="64" font-weight="700" fill="currentColor">3. Install</text><text x="301" y="82" fill="currentColor">Site setup</text><text x="301" y="100" font-size="10" fill="currentColor">Local teams</text>'
    + '<rect x="368" y="38" width="106" height="72" rx="8" fill="#009E7322" stroke="#009E73" stroke-width="2"/><text x="421" y="64" font-weight="700" fill="currentColor">4. Use Phase</text><text x="421" y="82" fill="currentColor">Energy / 10 yr</text><text x="421" y="100" font-size="10" fill="#009E73">Solar = 0 kWh grid</text>'
    + '<rect x="488" y="38" width="104" height="72" rx="8" fill="#CC79A722" stroke="#CC79A7" stroke-width="2"/><text x="540" y="64" font-weight="700" fill="currentColor">5. End of Life</text><text x="540" y="82" fill="currentColor">Repair / recycle</text><text x="540" y="100" font-size="10" fill="currentColor">Battery take-back</text>'
    + '</g><g stroke="#E69F00" stroke-width="2" fill="none">'
    + '<path class="flow" d="M114 74 L128 74"/><path class="flow" d="M234 74 L248 74"/><path class="flow" d="M354 74 L368 74"/><path class="flow" d="M474 74 L488 74"/>'
    + '<path class="flow" stroke="#009E73" d="M540 110 C540 158 61 158 61 110"/>'
    + '</g><text x="300" y="165" text-anchor="middle" font-size="11" fill="#009E73" font-weight="700">Circular loop: repairability &amp; battery recycling shrink total kg CO2e</text></svg>';

  pg("p03", ["Measuring lifecycle carbon footprint (ACV) and legal standards", "Mesurer l'empreinte carbone (ACV) et les normes réglementaires", "حساب البصمة الكربونية في دورة الحياة والمطابقة للقوانين"], [
    { t: "figure", src: "assets/img/gen/entrepreneuriat/m5_lca.webp", caption: X(["A circular LCA evaluates impact from raw extraction all the way to repair and recycling.", "Une ACV circulaire évalue l'impact de l'extraction jusqu'à la réparation et au recyclage.", "تحليل دورة الحياة يقيس الأثر من المواد الخام حتّى الإصلاح والرسكلة."]) },
    H(["1. Simplified LCA (ACV) and Carbon Footprint", "1. ACV simplifiée et empreinte carbone", "1. تحليل دورة الحياة المبسّط ACV"]),
    P(["Worth 10 % of the INSAT scoring grid (Pitch Slide 10), a simplified <dfn data-g=\"lca\">LCA (ACV)</dfn> measures the environmental footprint (in kg CO2e) of your solution across its whole life, anchored on one explicit <b>Functional Unit</b> (e.g., 'providing 10 years of emergency alerts for 418 households'). Always cover all 5 phases — raw materials & manufacturing, transport, installation, use phase, and end-of-life — and state your sources, assumptions and mitigation actions transparently.", "Valant 10 % de la grille INSAT (Pitch Slide 10), l'<dfn data-g=\"lca\">ACV simplifiée</dfn> estime l'empreinte carbone (kg CO2e) sur une <b>unité fonctionnelle</b> explicite et 5 étapes : matières/fabrication, transport, installation, usage et fin de vie, avec transparence des hypothèses et solutions de réduction.", "تحليل دورة الحياة <dfn data-g=\"lca\">ACV</dfn> عليه 10 % من التقييم، ويحسب البصمة الكربونية لوحدة وظيفية واضحة عبر 5 مراحل: المواد والتصنيع، النقل، التركيب، الاستعمال، ونهاية الحياة."]),
    SL("assets/img/cours/entrepreneuriat/pitch/p010_1.webp", "TemplatePitching_INSAT2025 · Slide 10", ["Pitch Template Slide 10: LCA / Carbon footprint — lifecycle phases, qualitative low-energy/recyclable analysis, environmental risks + mitigations.", "Template Pitch Slide 10 : ACV / Empreinte carbone et risques environnementaux.", "سلايد 10 من قالب العرض: تحليل دورة الحياة والبصمة الكربونية."]),
    SV(svgLca, ["The 5 phases of a simplified LCA: for solar electronics, manufacturing dominates CO2 while the use phase is near zero.", "Les 5 phases d'une ACV simplifiée : pour l'électronique solaire, la fabrication domine le CO2 tandis que l'usage est quasi nul.", "المراحل الخمسة لـ " + Bd("ACV") + ": في الإلكترونيك الشمسي التصنيع يمثّل أكبر نسبة كربون والاستعمال قريب للصفر."]),
    H(["2. Regulatory Compliance and Standards (Slide 11)", "2. Conformité et normes (Slide 11)", "2. المطابقة والمعايير القانونية"]),
    P(["Pitch Slide 11 asks every engineering team to identify real national and international standards relevant to their domain: electrical/hardware safety (<b>IEC 62368-1</b>, <b>IP65</b> weatherproofing, <b>IEC 62133-2</b> lithium batteries), radio spectrum (<b>ETSI EN 300 220</b> for 868 MHz LoRa, <b>ANF</b> in Tunisia), quality/environment (<b>ISO 9001</b>, <b>ISO 14001</b>), and data/AI privacy (Tunisian <b>INPDP</b> Law 2004-63 / <b>GDPR</b>).", "La slide 11 exige d'identifier les normes réelles applicables : sécurité électrique (<b>IEC 62368-1</b>, <b>IP65</b>, batteries <b>IEC 62133-2</b>), radio (<b>ETSI EN 300 220</b>, <b>ANF</b> Tunisie), qualité/environnement (<b>ISO 14001</b>) et protection des données (<b>INPDP</b> / RGPD).", "السلايد 11 تطلب ذكر المعايير الحقيقية في مجالك: السلامة الكهربائية، التردّدات اللاسلكية (" + Bd("ETSI / ANF") + ")، البيئة (" + Bd("ISO 14001") + ") وحماية المعطيات الشخصية (" + Bd("INPDP") + ")."]),
    SL("assets/img/cours/entrepreneuriat/pitch/p011_1.webp", "TemplatePitching_INSAT2025 · Slide 11", ["Pitch Template Slide 11: Compliance & Standards — national/international standards (ISO, safety, data, AI), legal constraints, regulatory risks.", "Template Pitch Slide 11 : Conformité et normes.", "سلايد 11 من قالب العرض: المطابقة والمعايير."]),
    C("intuition", ["Why '100 % solar' does NOT mean 'zero carbon'", "Pourquoi « 100 % solaire » ne veut pas dire « zéro carbone »", "علاش 100 % شمسي ما يعنيش صفر كربون"], ["A common trap in pitches is claiming 'our product has 0 CO2 because it uses solar energy'. The jury immediately asks about embodied carbon in manufacturing circuit boards, lithium batteries and panels! Admitting that manufacturing accounts for the bulk of CO2 (and proposing modular repair + battery take-back) earns top marks for transparency.", "Dire « zéro CO2 car c'est solaire » est un piège classique ! Le jury vérifie l'empreinte de fabrication des cartes, batteries et panneaux. Montrer que la fabrication domine et prévoir réparation + reprise des batteries prouve votre rigueur.", "غلطة مشهورة تقول صفر كربون خاطر بالشمسي! اللجنة تسألك على تصنيع البطاقات والبطّاريات. الشفافية واقتراح الإصلاح ورسكلة البطّاريات يعطيوك أحسن تقييم."]),
    C("example", ["Worked example: Wasla's LCA & Compliance (Slides 13-14)", "Exemple : ACV et Conformité de Wasla (Slides 13-14)", "مثال: دورة الحياة والمطابقة في وصلة"], ["Functional unit: 10 years of alerts for 418 households. Embodied carbon: ~496 kg CO2e total (relays, gateways, terminals, batteries), 0 kWh grid energy in use, grouped sea transport, modular spare parts and battery take-back. Compliance: ETSI EN 300 220 (868 MHz, 25 mW, 1 % duty cycle), IP65, AES encryption with household ID (no personal GPS tracking -> INPDP privacy friendly).", "Unité fonctionnelle : 10 ans d'alertes pour 418 foyers. Fabrication : ~496 kg CO2e, usage 100 % solaire (0 kWh réseau), reprise batteries. Normes : ETSI EN 300 220, IP65, chiffrement AES sans traçage GPS.", "الوحدة الوظيفية: 10 سنين إنذار لـ 418 عائلة. البصمة الكربونية قريب 496 كغ، استعمال شمسي كامل، وتشفير " + Bd("AES") + " بلا تتبّع " + Bd("GPS") + " لحماية الخصوصية."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["In a simplified LCA (ACV), what defines the exact reference scope for comparing impacts?", "Dans une ACV simplifiée, qu'est-ce qui définit le périmètre de référence pour comparer les impacts ?", "في تحليل دورة الحياة " + Bd("ACV") + "، شنوّة اللي يحدّد نطاق المقارنة؟"],
        o: [["The Functional Unit (e.g., 10 years of service for 418 households)", "L'unité fonctionnelle (ex. 10 ans de service pour 418 foyers)", "الوحدة الوظيفية (مثلا 10 سنين خدمة لـ 418 عائلة)"], ["The startup logo size", "La taille du logo", "حجم الشعار"], ["Only the electricity bill of one day", "Uniquement la facture d'un seul jour", "فاتورة نهار واحد برك"]], a: 0,
        w: [OK, ["Unrelated to LCA.", "Sans rapport.", "خارج الموضوع."], ["Too narrow; misses manufacturing and end-of-life.", "Ignore fabrication et fin de vie.", "ينسى التصنيع ونهاية الحياة."]],
        e: ["Every LCA starts by declaring its functional unit and system boundaries.", "Toute ACV commence par l'unité fonctionnelle et le périmètre.", "كل تحليل دورة حياة يبدا بتحديد الوحدة الوظيفية."] },
      { q: ["Which standard governs licence-free 868 MHz LoRa transmissions in Europe/Tunisia (25 mW, 1 % duty cycle)?", "Quelle norme encadre les émissions LoRa 868 MHz (25 mW, 1 % de temps d'émission) ?", "أما معيار ينظّم بثّ " + Bd("LoRa 868 MHz") + "؟"],
        o: [["ETSI EN 300 220", "ETSI EN 300 220", "معيار " + Bd("ETSI EN 300 220")], ["HTTP/3", "HTTP/3", "بروتوكول " + Bd("HTTP/3")], ["SQL-99", "SQL-99", "لغة " + Bd("SQL-99")]], a: 0,
        w: [OK, ["Web protocol, not radio regulation.", "Protocole web.", "بروتوكول ويب."], ["Database standard.", "Norme base de données.", "معيار قواعد بيانات."]],
        e: ["ETSI EN 300 220 sets ISM 868 MHz power and duty-cycle limits.", "ETSI EN 300 220 fixe les limites radio 868 MHz.", "معيار " + Bd("ETSI EN 300 220") + " ينظّم تردّد 868 ميغاهرتز."] }
    ])
  ]);

  /* ---------- p04 10-Minute Pitch & Scoring Grid ---------- */
  var svgGrid = '<svg viewBox="0 0 580 185" xmlns="http://www.w3.org/2000/svg"><g font-size="11.5" font-family="system-ui,sans-serif">'
    + '<text x="10" y="24" font-weight="700" fill="currentColor">INSAT Scoring Grid Weights (Total = 100 %)</text>'
    + '<rect x="10" y="38" width="224" height="36" rx="5" fill="#E69F00"/><text x="122" y="61" text-anchor="middle" font-weight="700" fill="#111">DDRSE &amp; Need: 40 %</text>'
    + '<rect x="238" y="38" width="112" height="36" rx="5" fill="#0072B2"/><text x="294" y="61" text-anchor="middle" font-weight="700" fill="#fff">Innov/Feas: 20 %</text>'
    + '<rect x="354" y="38" width="112" height="36" rx="5" fill="#009E73"/><text x="410" y="61" text-anchor="middle" font-weight="700" fill="#fff">BMC/VP: 20 %</text>'
    + '<rect x="470" y="38" width="52" height="36" rx="5" fill="#CC79A7"/><text x="496" y="61" text-anchor="middle" font-weight="700" fill="#fff">10%</text>'
    + '<rect x="526" y="38" width="46" height="36" rx="5" fill="#D55E00"/><text x="549" y="61" text-anchor="middle" font-weight="700" fill="#fff">10%</text>'
    + '<text x="122" y="96" text-anchor="middle" fill="currentColor">Empathy, Persona, POV,</text><text x="122" y="112" text-anchor="middle" fill="currentColor">HMW, Journey, USP, ODD</text>'
    + '<text x="294" y="96" text-anchor="middle" fill="currentColor">Ideation, tech/op</text><text x="294" y="112" text-anchor="middle" fill="currentColor">feasibility, scale</text>'
    + '<text x="410" y="96" text-anchor="middle" fill="currentColor">BMC/Lean, VPC,</text><text x="410" y="112" text-anchor="middle" fill="currentColor">costs, viability</text>'
    + '<text x="496" y="96" text-anchor="middle" fill="currentColor">ACV/</text><text x="496" y="112" text-anchor="middle" fill="currentColor">CO2</text>'
    + '<text x="549" y="96" text-anchor="middle" fill="currentColor">Pitch</text><text x="549" y="112" text-anchor="middle" fill="currentColor">&amp; Team</text>'
    + '<rect x="10" y="132" width="562" height="38" rx="8" fill="#E69F0022" stroke="#E69F00"/>'
    + '<text x="291" y="155" text-anchor="middle" font-weight="700" fill="currentColor">Pitch rules: 10 min MAX (strict!) | All members speak or answer QA | FR / EN / Tunisian allowed</text>'
    + '</g></svg>';

  pg("p04", ["How the INSAT jury grades your 10-minute pitch", "Comment le jury INSAT note votre pitch de 10 minutes", "كيفاش لجنة INSAT تقيّم عرض الـ 10 دقايق"], [
    H(["1. The 10-minute pitch rules and slide order", "1. Règles du pitch de 10 minutes et ordre des slides", "1. قوانين عرض الـ 10 دقايق وترتيب السلايدات"]),
    P(["Slide 2 of the official <dfn data-g=\"pitch\">Pitch</dfn> template sets non-negotiable rules: <b>10 minutes maximum</b> (overtime is strictly forbidden), <b>participation of every team member</b> during the pitch or Q&A (non-participation is not tolerated), language free among <b>French, English or Tunisian</b>, and strict respect of the template's slide order.", "La slide 2 du template officiel fixe des règles strictes : <b>10 minutes maximum</b> (dépassement interdit), <b>participation de tous les membres</b> au pitch ou aux QA, langue libre (Français, Anglais ou Tunisien) et respect de l'ordre des slides.", "السلايد 2 من قالب العرض تفرض قوانين صارمة: 10 دقايق أقصى وقت، مشاركة كل أعضاء الفريق، اللغة حرّة (فرنسي، أنقليزي ولا تونسي)، واحترام ترتيب السلايدات."]),
    SL("assets/img/cours/entrepreneuriat/pitch/p002_1.webp", "TemplatePitching_INSAT2025 · Slide 2", ["Pitch Template Slide 2: Official rules — 10 min max, full team participation, FR/EN/Tunisian, template order.", "Template Pitch Slide 2 : Règles officielles du pitching INSAT.", "سلايد 2 من قالب العرض: القوانين الرسمية."]),
    SV(svgGrid, ["The INSAT Scoring Grid allocates 40 % to DDRSE & User Need, 20 % to Innovation/Feasibility, 20 % to Business Model, 10 % to LCA and 10 % to Pitch/Team.", "La grille INSAT attribue 40 % au DDRSE/Besoin, 20 % à Innovation/Faisabilité, 20 % au Business Plan, 10 % à l'ACV et 10 % au Pitch.", "توزيع النقاط في شبكة " + Bd("INSAT") + ": 40 % للحاجة و " + Bd("DDRSE") + "، 20 % للابتكار والجدوى، 20 % لنموذج العمل، 10 % لـ " + Bd("ACV") + " و 10 % للعرض."]),
    H(["2. The 10-slide pitch flow", "2. L'enchaînement des 10 slides de contenu", "2. تسلسل السلايدات العشرة في العرض"]),
    LI([
      ["Slide 3 — Problem & DDRSE: local/national figures, target SDGs (ODD), affected population.", "Slide 3 — Problématique et DDRSE : chiffres locaux/nationaux, ODD, population affectée.", "سلايد 3 — الإشكالية و " + Bd("DDRSE") + ": أرقام حقيقية، أهداف " + Bd("ODD") + "، والفئة المتضرّرة."],
      ["Slide 4 — Solution: how it works in 3 points max, key low/hi-tech bricks, why it is sustainable/regenerative.", "Slide 4 — Solution : fonctionnement en 3 points max, briques tech, durabilité.", "سلايد 4 — الحلّ: كيفاش يخدم في 3 نقاط، التكنولوجيا، وعلاش مستدام."],
      ["Slide 5 — Market discovery: 3 field insights, top 3 priority needs, pain/gain curve.", "Slide 5 — Découverte marché : 3 insights terrain, besoins classés 1-2-3, courbe douleur/gain.", "سلايد 5 — السوق: 3 استنتاجات ميدانية وأولويات الحاجة."],
      ["Slide 6 — Business Model: monetary VP, revenue mechanism, main costs, key stakeholders.", "Slide 6 — Business Model : proposition monétaire, revenus, coûts, parties prenantes.", "سلايد 6 — نموذج العمل: المداخيل، التكاليف والأطراف المعنية."],
      ["Slide 7 — Offer & USP: one-sentence formula + 3 key benefits + 1 differentiating USP.", "Slide 7 — Offre et USP : phrase unique + 3 bénéfices + 1 USP.", "سلايد 7 — العرض و " + Bd("USP") + ": جملة وحدة + 3 فوائد + ميزة فريدة."],
      ["Slide 8 — Customer Ecosystem: end user, beneficiary, payer, partners.", "Slide 8 — Écosystème client : utilisateur, bénéficiaire, payeur, partenaires.", "سلايد 8 — منظومة الحريف."],
      ["Slide 9 — Prototype / POC: clear schematic, mockup, v0 features.", "Slide 9 — Prototype / POC : schéma, maquette, features v0.", "سلايد 9 — النموذج الأوّلي والخصائص الأولى."],
      ["Slide 10 & 11 — LCA / Carbon footprint + Compliance & Standards, followed by Slide 12 (Team).", "Slides 10 et 11 — ACV / Carbone + Conformité et normes, puis Slide 12 (Équipe).", "سلايدات 10 و 11 و 12 — دورة الحياة، المطابقة، والفريق."]
    ]),
    SL("assets/img/cours/entrepreneuriat/grille/p001_1.webp", "Grille Scoring · Page 1", ["Official INSAT Scoring Grid showing criteria descriptions and weights (40 / 20 / 20 / 10 % + Pitch).", "Grille de Scoring officielle INSAT avec pondérations.", "شبكة التقييم الرسمية لمعهد " + Bd("INSAT") + "."]),
    C("intuition", ["Spend 40 % of your preparation where 40 % of the grade lives!", "Investissez 40 % de votre effort là où se trouvent 40 % des points !", "حطّ 40 % من مجهودك وين موجودة 40 % من النوتة!"], ["Many engineering teams spend 90 % of their time tweaking hardware and 10 % on field evidence, Empathy, Persona, POV, Benchmark and USP — even though DDRSE & Need Understanding is worth 40 % of the entire grade!", "Beaucoup d'équipes passent 90 % du temps sur le code et 10 % sur le terrain, alors que l'impact DDRS et la compréhension du besoin valent 40 % de la note !", "برشا فرق يضيّعو 90 % من الوقت في الكود وينساو الميدان و " + Bd("DDRSE") + " اللي عليهم وحدهم 40 % من النوتة!"]),
    C("example", ["Worked example: pacing a 10-minute pitch", "Exemple : minutage d'un pitch de 10 minutes", "مثال: تقسيم الوقت لعرض 10 دقايق"], ["Min 0-2: Hook + Problem/DDRSE + Persona insights (Slides 3 & 5). Min 2-5: Solution + USP + Prototype demo (Slides 4, 7, 9). Min 5-8: Business Model + Ecosystem + LCA & Compliance (Slides 6, 8, 10, 11). Min 8-9.5: KPIs, roadmap & team (Slide 12). Leave 30 s buffer so you NEVER exceed 10:00!", "0-2 min : Problème/DDRSE et terrain. 2-5 min : Solution, USP et Prototype. 5-8 min : BMC, Écosystème, ACV et Normes. 8-9,5 min : KPIs et équipe. Gardez 30 s de marge !", "من 0 لـ 2 دق: المشكل والميدان؛ من 2 لـ 5: الحلّ والنموذج؛ من 5 لـ 8: نموذج العمل و " + Bd("ACV") + " والمطابقة؛ وخلّي 30 ثانية أمان باش ما تفوتش 10 دقايق."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["What is the strict maximum duration of the INSAT Design Thinking pitch?", "Quelle est la durée maximale stricte du pitch INSAT ?", "قدّاش أقصى مدّة مسموحة في عرض " + Bd("INSAT") + "؟"],
        o: [["10 minutes maximum (overtime strictly forbidden)", "10 minutes maximum (dépassement strictement interdit)", "10 دقايق كحدّ أقصى (التجاوز ممنوع)"], ["30 minutes", "30 minutes", "30 دقيقة"], ["No time limit", "Aucune limite de temps", "بلا حدّ وقت"]], a: 0,
        w: [OK, ["Far too long.", "Beaucoup trop long.", "طويل برشا."], ["Slide 2 explicitly forbids exceeding 10 min.", "La slide 2 interdit strictement le dépassement.", "السلايد 2 تمنع التجاوز بصراحة."]],
        e: ["Pitch Slide 2: 10 minutes max.", "Pitch Slide 2 : 10 min max.", "سلايد 2: أقصى وقت 10 دقايق."] },
      { tf: true, q: ["All team members are expected to participate either during the pitch or during the Q&A session.", "Tous les membres de l'équipe doivent participer lors du pitch ou de la séance de questions-réponses.", "كل أعضاء الفريق لازم يشاركو في العرض ولا في فقرة الأسئلة."],
        e: ["True: Pitch Slide 2 states non-participation of team members is not tolerated.", "Vrai : la non-participation de certains membres n'est pas tolérée.", "صحيح: غياب مشاركة أي عضو غير مقبول."] }
    ])
  ]);

  /* ---------- p05 quiz ---------- */
  pg("p05", ["Graded check on Prototype, Test, LCA, Compliance and Pitch", "Évaluation sur Prototype, Test, ACV, Conformité et Pitch", "اختبار مقيّم على النمذجة، دورة الحياة، المطابقة والعرض"], [
    Q(["Module 5 QCM (10 questions)", "QCM du module 5 (10 questions)", "اختبار الموديل 5 (10 أسئلة)"], [
      { q: ["Which statement accurately matches PoC, Prototype and MVP?", "Quelle correspondance entre PoC, Prototype et MVP est exacte ?", "أما مطابقة صحيحة بين " + Bd("PoC") + " و " + Bd("Prototype") + " و " + Bd("MVP") + "؟"],
        o: [["PoC = technical feasibility; Prototype = usage & visual test; MVP = market viability", "PoC = faisabilité technique ; Prototype = usage et test ; MVP = viabilité marché", "الـ " + Bd("PoC") + " للتقنية، " + Bd("Prototype") + " للاستعمال، و " + Bd("MVP") + " للسوق"], ["PoC = final commercial launch", "PoC = lancement commercial final", "الـ " + Bd("PoC") + " هو الإطلاق التجاري"], ["MVP = paper sketch only", "MVP = croquis papier uniquement", "الـ " + Bd("MVP") + " رسم على ورقة برك"]], a: 0,
        w: [OK, ["PoC is the earliest technical check.", "Le PoC est le tout premier test technique.", "هذا أوّل اختبار تقني برك."], ["Paper sketch is a Quick & Dirty prototype, not an MVP.", "Un croquis papier est un prototype, pas un MVP.", "الرسم على ورقة نموذج أوّلي موش " + Bd("MVP") + "."]],
        e: ["Slide 33 exact three-step progression.", "Progression exacte de la slide 33.", "نفس التدرّج في السلايد 33."] },
      { q: ["What is the main goal of a user test on a personal-finance/energy-saving app prototype (Exam 2025 Q28)?", "Quel est le but principal d'un test utilisateur sur un prototype d'application (Q28) ?", "شنوّة الهدف الرئيسي من اختبار المستعمل على نموذج تطبيق؟"],
        o: [["Confirming that users find the app useful and easy to use", "Confirmer que les utilisateurs trouvent l'application utile et facile à utiliser", "التأكّد إلّي المستعملين يلقاو التطبيق نافع وساهل للاستعمال"], ["Calculating corporate income tax", "Calculer l'impôt sur les sociétés", "حساب الضرائب"], ["Checking server rack temperature only", "Vérifier la température du serveur", "التثبّت في حرارة الخادم برك"]], a: 0,
        w: [OK, ["Accounting, not user testing.", "Comptabilité, pas test utilisateur.", "محاسبة موش اختبار مستعمل."], ["Infrastructure check, not UX testing.", "Test infra, pas test utilisateur.", "اختبار عتاد موش تجربة مستعمل."]],
        e: ["Exam 2025 Q28: usefulness + ease of use.", "Examen 2025 Q28 : utilité et facilité d'usage.", "امتحان 2025 " + Bd("Q28") + ": النفع وسهولة الاستعمال."] },
      { q: ["Which prototyping tool maps both front-stage user interactions and back-stage service operations?", "Quel outil de prototypage cartographie les interactions utilisateur et les opérations en coulisses ?", "أما أداة نمذجة ترسم تفاعل الحريف والعمليات الخلفية مع بعضهم؟"],
        o: [["Service Blueprint", "Service Blueprint", "مخطّط الخدمة " + Bd("Service Blueprint")], ["Lego brick only", "Briques Lego uniquement", "الـ " + Bd("Lego") + " برك"], ["Balance sheet", "Bilan comptable", "الميزانية المحاسبية"]], a: 0,
        w: [OK, ["Lego builds physical models.", "Lego sert aux maquettes physiques.", "الـ " + Bd("Lego") + " للنماذج الفيزيائية."], ["Accounting document.", "Document comptable.", "وثيقة محاسبية."]],
        e: ["Slide 35 lists Storyboard, Quick & Dirty, Lego, and Service Blueprint.", "Slide 35 : Service Blueprint.", "السلايد 35 تذكر " + Bd("Service Blueprint") + "."] },
      { q: ["Which 4 mandatory elements are required on the prototype schematic in Exam 2026 Section 5 (2 pts)?", "Quels 4 éléments sont obligatoires sur le schéma du prototype (Examen 2026 Section 5) ?", "شنوّة الأربعة عناصر الإجبارية في رسم النموذج الأوّلي في امتحان 2026؟"],
        o: [["Legend, user interactions/flow, 3 operating steps (1 -> 2 -> 3), at least 3 visible components", "Légende, interactions/flux utilisateur, 3 étapes (1 -> 2 -> 3), au moins 3 composants visibles", "مفتاح الرسم، التفاعلات، 3 مراحل تشغيل، و 3 مكوّنات واضحة على الأقل"], ["Only a 3D CAD file", "Uniquement un fichier CAO 3D", "ملفّ ثلاثي الأبعاد برك"], ["Only source code", "Uniquement du code source", "كود برمجي برك"]], a: 0,
        w: [OK, ["Paper exam requires a clear hand schematic with all 4 elements.", "L'examen papier exige un schéma clair avec ces 4 éléments.", "الامتحان الورقي يطلب رسم واضح بالأربعة عناصر."], ["Code is not a schematic.", "Le code n'est pas un schéma.", "الكود موش مخطّط."]],
        e: ["Exact 4 bullet points of Exam 2026 Q5.", "Les 4 exigences exactes de Q5 (2026).", "نفس الشروط الأربعة في السؤال 5 من امتحان 2026."] },
      { q: ["Which lifecycle phase often represents the largest share of carbon emissions for a 100 % solar IoT device?", "Quelle étape de l'ACV représente souvent la plus grande part de CO2 pour un objet IoT 100 % solaire ?", "أما مرحلة في " + Bd("ACV") + " تمثّل عادة أكبر نسبة كربون لجهاز شمسي 100 %؟"],
        o: [["Raw materials and manufacturing (electronics, battery, solar panel)", "Matières premières et fabrication (électronique, batterie, panneau)", "المواد الخام والتصنيع (الإلكترونيك والبطّارية واللوح)"], ["Grid electricity during use", "Électricité réseau en phase d'usage", "كهرباء الشبكة وقت الاستعمال"], ["Software font choice", "Choix de police logicielle", "اختيار نوع الخطّ"]], a: 0,
        w: [OK, ["A 100 % solar device uses 0 kWh from the grid.", "Un appareil solaire consomme 0 kWh réseau.", "الجهاز الشمسي ما يستهلكش كهرباء من الشبكة."], ["Negligible.", "Négligeable.", "لا يذكر."]],
        e: ["Embodied carbon in manufacturing dominates solar electronics.", "Le carbone gris de fabrication domine l'électronique solaire.", "كربون التصنيع هو الأكبر في الأجهزة الشمسية."] },
      { q: ["What weight does 'LCA and carbon footprint' carry in the INSAT scoring grid?", "Quelle pondération porte « ACV et empreinte carbone » dans la grille INSAT ?", "قدّاش وزن تحليل دورة الحياة في شبكة تقييم " + Bd("INSAT") + "؟"],
        o: [["10 %", "10 %", "10 %"], ["40 %", "40 %", "40 %"], ["0 %", "0 %", "0 %"]], a: 0,
        w: [OK, ["40 % is DDRSE & user need.", "40 % est DDRSE et besoin.", "40 % متاع الحاجة و " + Bd("DDRSE") + "."], ["It is explicitly graded at 10 %.", "Noté explicitement sur 10 %.", "عليه 10 % بالضبط."]],
        e: ["Grille Scoring.pdf: 40 / 20 / 20 / 10 % (+ 10 % Pitch).", "Grille Scoring.pdf : 10 % pour ACV et empreinte carbone.", "شبكة التقييم تعطي 10 % لـ " + Bd("ACV") + "."] },
      { q: ["Which languages are permitted for the INSAT pitch speech (Pitch Slide 2)?", "Quelles langues sont autorisées pour le pitch INSAT (Slide 2) ?", "أما لغات مسموح بيها في العرض حسب السلايد 2؟"],
        o: [["French, English or Tunisian", "Français, Anglais ou Tunisien", "الفرنسية، الأنقليزية، ولا التونسية"], ["Latin only", "Latin uniquement", "اللاتينية برك"], ["Silent slides only", "Slides muettes uniquement", "عرض صامت برك"]], a: 0,
        w: [OK, ["Incorrect.", "Incorrect.", "غلط."], ["All team members must speak or answer Q&A.", "L'équipe doit présenter à l'oral.", "لازم عرض شفوي ومشاركة الكل."]],
        e: ["Pitch Slide 2: 'Langue de speech : Français, Anglais, Tunisien.'", "Pitch Slide 2 : Français, Anglais, Tunisien.", "سلايد 2: فرنسي، أنقليزي، ولا تونسي."] },
      { tf: false, q: ["A team is allowed to run 3 minutes over the 10-minute pitch limit if their prototype is very impressive.", "Une équipe peut dépasser les 10 minutes de pitch de 3 minutes si son prototype est impressionnant.", "الفريق مسموحلو يفوت 10 دقايق بـ 3 دقايق كان النموذج متاعو هايل."],
        e: ["False: Pitch Slide 2 states overtime is strictly not authorised.", "Faux : le dépassement est strictement non autorisé.", "غلط: التجاوز ممنوع تماما."] },
      { q: ["What does Slide 11 (Conformité & Normes) require you to list?", "Que demande la slide 11 (Conformité et Normes) ?", "شنوّة تطلب السلايد 11 متاع المطابقة والمعايير؟"],
        o: [["Relevant national/international standards (ISO, safety, data, AI), legal constraints and regulatory risks", "Normes nationales/internationales pertinentes (ISO, sécurité, données, IA), contraintes légales et risques réglementaires", "المعايير الوطنية والدولية (سلامة، معطيات، ذكاء اصطناعي)، القيود القانونية والمخاطر التنظيمية"], ["Only the team's favourite books", "Uniquement les livres préférés de l'équipe", "كتب الفريق المفضّلة برك"], ["Only social media hashtags", "Uniquement des hashtags", "هاشتاغات برك"]], a: 0,
        w: [OK, ["Irrelevant.", "Hors sujet.", "خارج الموضوع."], ["Irrelevant.", "Hors sujet.", "خارج الموضوع."]],
        e: ["Exact 3 bullets of Pitch Template Slide 11.", "Les 3 points exacts de la slide 11.", "النقاط الثلاثة متاع السلايد 11."] },
      { q: ["Why is repairability and battery take-back highlighted in end-of-life LCA?", "Pourquoi la réparabilité et la reprise des batteries sont-elles clés en fin de vie ?", "علاش قابلية الإصلاح واسترجاع البطّاريات مهمّين في نهاية الحياة؟"],
        o: [["They extend product lifetime and prevent toxic e-waste / lithium pollution", "Elles prolongent la durée de vie et évitent la pollution toxique des déchets électroniques", "يطوّلو عمر المنتوج ويمنعو تلوّث النفايات الإلكترونية السامّة"], ["They increase manufacturing CO2", "Elles augmentent le CO2 de fabrication", "يزيدو كربون التصنيع"], ["They forbid using solar panels", "Elles interdisent le solaire", "يمنعو الطاقة الشمسية"]], a: 0,
        w: [OK, ["They reduce lifetime emissions per year of use.", "Elles réduisent les émissions amorties sur la durée de vie.", "بالعكس ينقّصو الانبعاثات."], ["Solar panels pair well with modular repair.", "Le solaire s'allie très bien à la réparabilité.", "ما يمنعوش الطاقة الشمسية."]],
        e: ["End-of-life circularity lowers environmental risk and total carbon footprint.", "La circularité en fin de vie réduit risques et empreinte carbone.", "نهاية الحياة الدائرية تنقّص التلوّث والبصمة الكربونية."] }
    ], true)
  ]);

  /* ---------- p06 exam 2025 part 6 ---------- */
  pg("p06", ["Past exam QCM (2025) — Prototype and User Testing", "Examen QCM 2025 — Prototype et Test utilisateur", "امتحان 2025 — النموذج الأوّلي واختبار المستعمل"], [
    EXR({
      title: ["Exam 2025, Part 6: Questions 5 and 28", "Examen 2025, Partie 6 : Questions 5 et 28", "امتحان 2025، الجزء 6: السؤالين 5 و 28"],
      source: "Examen Création d'Entreprise 2025 (INSAT) · QCM Q5, Q28",
      points: "2 / 35 QCM",
      scan: "assets/img/exams/entrepreneuriat/ent2025_p2.webp",
      scanCaption: ["Original scan of Exam 2025 (page 2, showing Q5; see page 4 scan in Module 4 for Q28).", "Scan original de l'examen 2025 (page 2 avec Q5 ; Q28 figure sur le scan de la page 4).", "نسخة من امتحان 2025 (الصفحة 2 فيها السؤال 5)."],
      statement: [
        "<b>Q5.</b> Quel est le principal objectif d'un prototype dans le processus de Design Thinking ?<br>a) Réaliser une version commerciale d'un produit.<br>b) Tester rapidement des idées de solutions et obtenir des retours utilisateurs pour affiner le produit.<br>c) Réduire les coûts de production.<br>d) Analyser les résultats financiers d'un produit avant son lancement.<br><br><b>Q28.</b> Vous avez conçu un prototype d'une application pour aider les utilisateurs à mieux gérer leurs finances personnelles tout en réduisant leur consommation d'énergie. Vous réalisez un test utilisateur. Le but principal de ce test est de :<br>a) Vérifier la faisabilité technique de l'application.<br>b) Analyser la rentabilité de l'application.<br>c) Comparer la performance de l'application avec celle des produits concurrents.<br>d) Confirmer que les utilisateurs trouvent l'application utile et facile à utiliser.",
        "<b>Q5</b> et <b>Q28</b> de l'examen 2025 (texte intégral ci-dessus en français et scans originaux).",
        "السؤالين " + Bd("Q5") + " و " + Bd("Q28") + " من امتحان 2025: هدف النموذج الأوّلي وهدف اختبار المستعمل."
      ],
      hint: ["Prototype = test fast + get user feedback to refine. User test = confirm usefulness and ease of use (NOT technical feasibility = PoC, NOT profitability = BMC).", "Prototype = tester vite et affiner. Test utilisateur = confirmer utilité et facilité d'usage (technique = PoC, rentabilité = BMC).", "النموذج للتجربة السريعة والتحسين، واختبار المستعمل للتأكّد من النفع وسهولة الاستعمال."],
      official: false,
      sol: [
        TB([["Question", "Question", "السؤال"], ["Answer", "Réponse", "الإجابة"], ["Why", "Justification", "التعليل"]], [
          [["Q5", "Q5", "السؤال 5"], ["b", "b", "ب"], ["A prototype tests solution ideas rapidly and collects user feedback to refine the product (not a commercial release).", "Un prototype teste vite des idées et recueille les retours utilisateurs pour affiner le produit.", "النموذج يجرّب الأفكار بسرعة وياخذ آراء المستعملين باش يحسّن المنتوج."]],
          [["Q28", "Q28", "السؤال 28"], ["d", "d", "د"], ["User testing validates real usability: confirming users find the app useful and easy to use (a is PoC, b is financial plan, c is benchmark).", "Le test utilisateur confirme que l'application est utile et facile à utiliser (a = PoC, b = finance, c = benchmark).", "اختبار المستعمل يثبت إلّي التطبيق نافع وساهل للاستعمال."]]
        ], ["Proposed correction for Exam 2025 Part 6", "Corrigé proposé de la Partie 6 de l'examen 2025", "الإصلاح المقترح للجزء 6 من امتحان 2025"])
      ]
    })
  ]);

  /* ---------- p07 exam 2026 section 5 ---------- */
  var svgSol5 = '<svg viewBox="0 0 600 235" xmlns="http://www.w3.org/2000/svg"><g font-size="11" font-family="system-ui,sans-serif">'
    + '<rect x="10" y="12" width="170" height="135" rx="8" fill="#E69F0022" stroke="#E69F00" stroke-width="2"/>'
    + '<text x="95" y="32" text-anchor="middle" font-weight="700" fill="#D55E00">STEP 1: User Action</text>'
    + '<text x="20" y="54" fill="currentColor">[C1] 3-Button SOS Box</text>'
    + '<text x="20" y="72" fill="currentColor">- Long press 3 s</text>'
    + '<text x="20" y="90" fill="currentColor">- Health / Fire / Help</text>'
    + '<text x="20" y="112" fill="#009E73" font-weight="700">[C2] LED + Buzzer RECU</text>'
    + '<text x="20" y="130" fill="currentColor">(User hears proof in 5 s)</text>'
    + '<rect x="215" y="12" width="170" height="135" rx="8" fill="#0072B222" stroke="#0072B2" stroke-width="2"/>'
    + '<text x="300" y="32" text-anchor="middle" font-weight="700" fill="#0072B2">STEP 2: Solar Relay</text>'
    + '<text x="225" y="54" fill="currentColor">[C3] 2 W Solar + LiFePO4</text>'
    + '<text x="225" y="72" fill="currentColor">[C4] nRF52840 + SX1262</text>'
    + '<text x="225" y="90" fill="currentColor">- AES-encrypted LoRa</text>'
    + '<text x="225" y="108" fill="currentColor">- 868 MHz hilltop mesh</text>'
    + '<text x="225" y="128" fill="currentColor">- Works with 0 STEG / 4G</text>'
    + '<rect x="420" y="12" width="170" height="135" rx="8" fill="#009E7322" stroke="#009E73" stroke-width="2"/>'
    + '<text x="505" y="32" text-anchor="middle" font-weight="700" fill="#009E73">STEP 3: Gateway</text>'
    + '<text x="430" y="54" fill="currentColor">[C5] Clinic/Town Gateway</text>'
    + '<text x="430" y="72" fill="currentColor">- Alarm + Household ID</text>'
    + '<text x="430" y="90" fill="currentColor">- Auto-sends ACK back</text>'
    + '<text x="430" y="108" fill="currentColor">- Alerts Nurse / Civil Prot.</text>'
    + '<rect x="10" y="168" width="580" height="54" rx="6" fill="rgba(128,128,128,.12)" stroke="currentColor" stroke-width="1"/>'
    + '<text x="20" y="187" font-weight="700" fill="currentColor">LEGEND:  Blue flow = SOS alert (1 -> 2 -> 3)   |   Green return flow = RECU confirmation (3 -> 2 -> 1)</text>'
    + '<text x="20" y="208" fill="currentColor">Visible components (5 >= 3 required): [C1] 3-Button SOS, [C2] ACK LED/Buzzer, [C3] Solar+LiFePO4, [C4] LoRa board, [C5] Gateway</text>'
    + '</g><g stroke-width="2.2" fill="none">'
    + '<path class="flow" stroke="#0072B2" d="M180 65 L215 65"/><path class="flow" stroke="#0072B2" d="M385 65 L420 65"/>'
    + '<path class="flow" stroke="#009E73" d="M420 115 L385 115"/><path class="flow" stroke="#009E73" d="M215 115 L180 115"/>'
    + '</g></svg>';

  pg("p07", ["Past exam (Jan 2026) — Section 5: Prototype Schematic (2 pts)", "Examen janvier 2026 — Section 5 : Schématisation du prototype (2 pts)", "امتحان جانفي 2026 — القسم 5: مخطّط النموذج الأوّلي (2 نقاط)"], [
    EXR({
      title: ["Exam 2026, Section 5: Prototype Schematic (2 pts)", "Examen 2026, Section 5 : Schématisation du prototype (2 pts)", "امتحان 2026، القسم 5: رسم مخطّط النموذج الأوّلي (2 نقاط)"],
      source: "Examen Création d'Entreprise 07/01/2026 (Dr. Naouel Abdelmoula, INSAT) · Section 5",
      points: "2 pts",
      scan: "assets/img/exams/entrepreneuriat/ent2026_s5.webp",
      scanCaption: ["Original scan of Exam 2026 Section 5 (Q5: clear prototype schematic with 4 mandatory items).", "Scan original de la Section 5 de l'examen 2026 (Q5 : schéma du prototype).", "نسخة من القسم 5 من امتحان 2026."],
      statement: [
        "<b>Section 5. Schématisation du prototype (2 pts)</b><br><b>Q5.</b> Faites un <b>schéma clair</b> de votre prototype (vue / plan / storyboard d'usage).<br>Le schéma doit obligatoirement inclure :<br>1. Légende<br>2. Interactions / flux utilisateur<br>3. 3 étapes de fonctionnement (1 -> 2 -> 3)<br>4. Composants visibles (au moins 3)",
        "<b>Section 5. Schématisation du prototype (2 pts)</b><br><b>Q5.</b> Faites un <b>schéma clair</b> de votre prototype (vue / plan / storyboard d'usage).<br>Le schéma doit obligatoirement inclure :<br>1. Légende<br>2. Interactions / flux utilisateur<br>3. 3 étapes de fonctionnement (1 -> 2 -> 3)<br>4. Composants visibles (au moins 3)",
        "القسم 5 (2 نقاط) — رسم مخطّط النموذج الأوّلي: اعمل رسم واضح للنموذج متاعك لازم يكون فيه بالضرورة: 1. مفتاح الرسم (Légende)، 2. التفاعلات وتدفّق المستعمل، 3. ثلاث مراحل تشغيل (1 -> 2 -> 3)، 4. ثلاث مكوّنات واضحة على الأقل."
      ],
      hint: ["Every single one of the 4 checklist items costs 0.5 pt! Draw a Legend box explicitly labelled 'Légende', number Steps 1, 2, 3 clearly, draw arrows for user interactions/flows, and label at least 3 concrete hardware/software components.", "Chaque exigence compte pour 0,5 pt ! Encadrez explicitement la Légende, numérotez 1 -> 2 -> 3, tracez les flux utilisateur et nommez au moins 3 composants concrets.", "كل شرط من الأربعة عليه نصّ نقطة! اكتب مفتاح الرسم بوضوح، رقّم المراحل 1 و 2 و 3، ارسم التدفقات، وسمّي 3 مكوّنات على الأقل."],
      official: false,
      sol: [
        P(["Model 2/2 schematic illustrated with the RT5 project <b>Wasla</b>, verifying all 4 mandatory exam criteria:", "Schéma modèle 2/2 illustré avec le projet RT5 <b>Wasla</b>, validant les 4 exigences obligatoires :", "مخطّط نموذجي 2/2 على مثال مشروع " + Bd("Wasla") + " يحقّق الشروط الأربعة الكل:"]),
        SV(svgSol5, ["Model 2/2 answer for Exam 2026 Q5: includes Legend, bidirectional user/data flows, Steps 1 -> 2 -> 3, and 5 labelled components.", "Réponse modèle 2/2 pour Q5 (2026) : Légende, flux bidirectionnels, Étapes 1 -> 2 -> 3 et 5 composants nommés.", "جواب نموذجي 2/2 للسؤال 5 من امتحان 2026."])
      ]
    })
  ]);
})();
