/* arch m2: Software Architecture Foundations, Quality Attributes and Tactics */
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
  var M = function (tex, cap) { return { t: "math", tex: tex, caption: cap ? X(cap) : undefined }; };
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
  var pg = function (id, sub, blocks) { SHContent.page("arch.m2." + id, { subtitle: X(sub), blocks: blocks }); };

  /* ---------- p01 story ---------- */
  pg("p01", ["Why software architecture is about the decisions that are hard to change", "Pourquoi l'architecture concerne les décisions difficiles à changer", "علاش الهندسة البرمجية <bdi dir=\"ltr\">(architecture)</bdi> تخصّ القرارات اللي صعيب نرجعو فيها"], [
    { t: "hero", src: "assets/img/schem/arch/m2_hero.svg", title: X(["Architecture Foundations & Tactics", "Fondations d'architecture et tactiques", "أساسيات الهندسة والتكتيكات"]), text: X(["Functional features tell you WHAT the system does; architecture and quality attributes decide WHETHER it survives production.", "Les besoins fonctionnels disent CE QUE fait le système ; l'architecture et les qualités décident s'il survit en production.", "المتطلّبات الوظيفية <bdi dir=\"ltr\">(besoins fonctionnels)</bdi> تقول شنوّة يعمل النظام، أمّا الهندسة <bdi dir=\"ltr\">(architecture)</bdi> وصفات الجودة تقرّر كان يصمد في الإنتاج <bdi dir=\"ltr\">(production)</bdi>."]) },
    { t: "comic", panels: [
      { who: "youssef", say: X(["Dr. Karim, our university course-registration app passed every functional test in lab, then crashed 3 minutes after registration opened!", "Dr. Karim, notre app d'inscription universitaire a passé tous les tests fonctionnels au labo, puis a planté 3 minutes après l'ouverture !", "دكتور كريم، تطبيق تسجيل المواد نجح في كل اختبارات المخبر <bdi dir=\"ltr\">(tests fonctionnels)</bdi>، وبعد طاح بعد 3 دقائق من فتح التسجيل!"]) },
      { who: "karim", say: X(["Because you verified Functional Requirements (FR) and ignored Non-Functional Requirements (NFR) -- scalability, latency, and availability.", "Parce que tu as vérifié les besoins fonctionnels (BF) et ignoré les besoins non fonctionnels (BNF) : scalabilité, latence et disponibilité.", "خاطر تثبّتّو في المتطلّبات الوظيفية <bdi dir=\"ltr\">(besoins fonctionnels)</bdi> برك ونسيتو غير الوظيفية <bdi dir=\"ltr\">(besoins non fonctionnels)</bdi>: التوسّع <bdi dir=\"ltr\">(scalabilité)</bdi>، سرعة الاستجابة <bdi dir=\"ltr\">(latence)</bdi>، والتوفّر <bdi dir=\"ltr\">(disponibilité)</bdi>."]) },
      { who: "youssef", say: X(["Wait: the spec just said 'the system must be fast and reliable'. How do you engineer 'fast'?", "Mais le cahier des charges disait juste « rapide et fiable ». Comment concevoir « rapide » ?", "أمّا دفتر الشروط <bdi dir=\"ltr\">(cahier des charges)</bdi> قال غير لازم يكون سريع وموثوق. كيفاش نصمّمو كلمة سريع؟"]) },
      { who: "karim", say: X(["You turn vague adjectives into a 6-element Quality Attribute Scenario: Source, Stimulus, Environment, Artifact, Response, and a numeric Response Measure -- like 'p95 under 300 ms at 1000 concurrent users'.", "Tu transformes les adjectifs flous en scénario de qualité à 6 éléments : Source, Stimulus, Environnement, Artefact, Réponse et Mesure chiffrée -- ex. p95 < 300 ms pour 1000 utilisateurs.", "تحوّل الصفات الغامضة لسيناريو جودة <bdi dir=\"ltr\">(scénario de qualité)</bdi> فيه 6 عناصر، آخرهم مقياس رقمي <bdi dir=\"ltr\">(mesure chiffrée)</bdi> واضح كيف زمن استجابة تحت 300 ميلي ثانية لـ 1000 مستعمل."]) },
      { who: "youssef", say: X(["And once we have the scenario, how do we actually achieve it?", "Et une fois le scénario défini, comment l'atteindre concrètement ?", "وكيف نكتبو السيناريو، كيفاش نحقّقوه في التطبيق؟"]) },
      { who: "karim", say: X(["With Architectural Tactics -- like caching, replication, heartbeats, or queues -- while managing the unavoidable tradeoffs between quality attributes!", "Avec des tactiques architecturales -- cache, réplication, heartbeat, files -- tout en gérant les compromis inévitables entre attributs !", "بالتكتيكات المعمارية <bdi dir=\"ltr\">(tactiques architecturales)</bdi> كيف التخزين المؤقّت <bdi dir=\"ltr\">(cache)</bdi> والنسخ الاحتياطي <bdi dir=\"ltr\">(réplication)</bdi>، مع إدارة المفاضلات <bdi dir=\"ltr\">(compromis)</bdi> بين صفات الجودة <bdi dir=\"ltr\">(attributs de qualité)</bdi>!"]) }
    ] },
    C("exam", ["Core DS exam material", "Cœur des DS d'architecture", "قلب فروض الهندسة"], ["DS 2020, DS 2021 and DS 2022 ALL test quality attributes, 6-element quality scenarios, architectural tradeoffs, and architectural tactics. All three past DS exams are solved at the end of this module.", "Les DS 2020, 2021 et 2022 évaluent tous les attributs de qualité, les scénarios à 6 éléments, les compromis et les tactiques. Les trois sont corrigés à la fin du module.", "فروض 2020 و 2021 و 2022 الكل يسألو على صفات الجودة <bdi dir=\"ltr\">(attributs de qualité)</bdi> وسيناريو الستّ عناصر والمفاضلات <bdi dir=\"ltr\">(compromis)</bdi> والتكتيكات <bdi dir=\"ltr\">(tactiques)</bdi>، ومحلولين في آخر الموديل."])
  ]);

  /* ---------- p02 lesson: Architecture vs Design, BF/BNF, MoSCoW ---------- */
  pg("p02", ["Distinguishing architecture from design (4 criteria), FR vs NFR and MoSCoW", "Distinguer architecture et design (4 critères), BF vs BNF et MoSCoW", "الفرق بين الهندسة والتصميم، المتطلّبات الوظيفية وغير الوظيفية و MoSCoW"], [
    H(["1. Software Architecture vs Detailed Design (4 criteria)", "1. Architecture logicielle vs Design détaillé (4 critères)", "1. الهندسة البرمجية مقابل التصميم (4 معايير)"]),
    P(["Martin Fowler famously summarizes architecture as 'the stuff that is hard to change'. The course distinguishes an architectural decision from a local design decision using 4 criteria:", "Martin Fowler résume l'architecture aux « choix difficiles à changer ». Le cours distingue une décision d'architecture d'une décision de design via 4 critères :", "مارتن فاولر يلخّص الهندسة <bdi dir=\"ltr\">(architecture)</bdi> بأنّها القرارات اللي صعيب تبدّلها. الدرس يفرّق بين الهندسة والتصميم <bdi dir=\"ltr\">(design)</bdi> بأربعة معايير:"]),
    TB([["Criterion", "Critère", "المعيار"], ["Architecture Decision", "Décision d'architecture", "قرار معماري <bdi dir=\"ltr\">(Décision d'architecture)</bdi>"], ["Detailed Design Decision", "Décision de design", "قرار تصميم محلي <bdi dir=\"ltr\">(Décision de design)</bdi>"]], [
      [["1. Scope", "1. Portée", "1. النطاق"], ["System-wide (cross-cutting across modules/services).", "Globale sur tout le système.", "يشمل النظام الكل."], ["Local to a class or single module.", "Locale à une classe ou un module.", "محصور في كلاس ولا وحدة وحدة <bdi dir=\"ltr\">(module)</bdi>."]],
      [["2. Cost of change", "2. Coût de changement", "2. كلفة التغيير"], ["Very high (months, data migrations, team impact).", "Très élevé (migrations, impact inter-équipes).", "عالية برشا وتطلب وقت كبير."], ["Low (refactor inside one file/class).", "Faible (refactoring local).", "بسيطة ومحدودة في ملف واحد."]],
      [["3. Impact on NFRs", "3. Impact sur les BNF", "3. التأثير على الجودة"], ["Directly shapes latency, availability, security, scale.", "Impact fort sur latence, disponibilité, sécurité.", "يأثّر مباشرة في الأداء <bdi dir=\"ltr\">(latence)</bdi> والتوفّر <bdi dir=\"ltr\">(disponibilité)</bdi> والأمان <bdi dir=\"ltr\">(sécurité)</bdi>."], ["Minimal global impact.", "Impact global limité.", "تأثيرو محدود."]],
      [["4. Stakeholders", "4. Parties prenantes", "4. الأطراف المعنية"], ["Architects, ops, security, business, compliance.", "Architectes, ops, sécurité, métier, juridique.", "الكل: المعماريين، الأمان، الإدارة والعمل."], ["Developer / immediate team.", "Développeur / équipe locale.", "المطوّر وفريقو المباشر."]]
    ], ["The 4-criteria grid to classify Architecture vs Design decisions.", "Grille des 4 critères pour distinguer Architecture et Design.", "جدول المعايير الأربعة للتفريق بين الهندسة <bdi dir=\"ltr\">(Architecture)</bdi> والتصميم <bdi dir=\"ltr\">(Design)</bdi>."]),
    {
      t: "slide",
      src: "assets/img/cours/arch/intro/p003_2.webp",
      ref: "Leçon 1-1 Intro Architecture · Slide 3",
      caption: { en: "The course definition: how the software is divided into subsystems, how they interact, and their interfaces.",
        fr: "La définition du cours : comment le logiciel est divisé en sous-systèmes, comment ils interagissent, et leurs interfaces.",
        aeb: "تعريف الدرس: كيفاش البرنامج يتقسم لأنظمة فرعية <bdi dir=\"ltr\">(sous-systèmes)</bdi>، كيفاش يتعاملوا مع بعضهم، والواجهات <bdi dir=\"ltr\">(interfaces)</bdi> متاعهم." }
    },
    {
      t: "slide",
      src: "assets/img/cours/arch/intro/p010_2.webp",
      ref: "Leçon 1-1 Intro Architecture · Slide 10",
      caption: { en: "Architecture is where requirements and quality meet, under the eye of many stakeholders.",
        fr: "L'architecture est l'endroit où se rencontrent exigences et qualité, sous l'oeil de nombreuses parties prenantes.",
        aeb: "الهندسة المعمارية <bdi dir=\"ltr\">(architecture)</bdi> هي البلاصة اللي تتلاقى فيها المتطلبات والجودة، قدّام برشا أطراف معنيّة <bdi dir=\"ltr\">(parties prenantes)</bdi>." }
    },
    H(["2. Functional (FR/BF) vs Non-Functional (NFR/BNF) & MoSCoW", "2. Besoins Fonctionnels (BF) vs Non Fonctionnels (BNF) et MoSCoW", "2. المتطلّبات الوظيفية وغير الوظيفية و MoSCoW"]),
    P(["Functional Requirements (BF) describe WHAT the system does (e.g., 'register for a course', 'process a payment'). Non-Functional Requirements (BNF) describe HOW WELL it does it (performance, availability, security, modifiability). Because budgets and time are finite, requirements are prioritized with MoSCoW: Must have, Should have, Could have, Won't have (for now).", "Les Besoins Fonctionnels (BF) décrivent CE QUE fait le système ; les Besoins Non Fonctionnels (BNF) décrivent COMMENT il le fait (performance, disponibilité, sécurité). On les priorise avec MoSCoW : Must, Should, Could, Won't have.", "المتطلّبات الوظيفية BF تقول شنوّة يعمل النظام، وغير الوظيفية BNF تقول كيفاش وقدّاش يخدم مليح. ونرتّبو أولوياتهم بطريقة MoSCoW: لازم، يستحسن، ينجّم، موش توّا."]),
    C("intuition", ["The motorcycle analogy (DS 2021)", "L'analogie de la moto (DS 2021)", "مثال الموتور (فرض 2021)"], ["A motorcycle's functional requirement is 'move a person from A to B'. Its non-functional requirements are 'reach 170 mph without vibrating apart (performance/reliability), attach a sidecar (extensibility), and have an anti-theft lock (security)'. Architecture is driven primarily by NFRs!", "Le besoin fonctionnel d'une moto est d'aller d'un point A à un point B. Ses BNF sont la vitesse sans casser, la possibilité d'attacher un sidecar et l'antivol. C'est surtout les BNF qui dictent l'architecture !", "الوظيفة متاع الموتور هي توصّلك من نقطة لأخرى. أمّا السرعة بلا عطب وإمكانية زيادة عربة والأمان فهاذم صفات غير وظيفية <bdi dir=\"ltr\">(BNF)</bdi> وهي اللي تقود الهندسة <bdi dir=\"ltr\">(architecture)</bdi>!"]),
    SV('<svg viewBox="0 0 540 140" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor"><rect x="15" y="20" width="115" height="90" rx="8" fill="#D55E0022" stroke="#D55E00"/><text x="48" y="48">M - Must</text><text x="26" y="72">Non-negotiable</text><text x="26" y="90">for release</text><rect x="148" y="20" width="115" height="90" rx="8" fill="#E69F0022" stroke="#E69F00"/><text x="175" y="48">S - Should</text><text x="158" y="72">Important, not</text><text x="158" y="90">fatal if delayed</text><rect x="281" y="20" width="115" height="90" rx="8" fill="#009E7322" stroke="#009E73"/><text x="308" y="48">C - Could</text><text x="292" y="72">Nice to have</text><text x="292" y="90">if time permits</text><rect x="414" y="20" width="115" height="90" rx="8" fill="#2F669022" stroke="#2F6690"/><text x="440" y="48">W - Won\'t</text><text x="424" y="72">Out of scope</text><text x="424" y="90">this release</text></g></svg>', ["MoSCoW prioritization keeps architectural effort focused on critical drivers.", "La priorisation MoSCoW concentre l'effort architectural sur les exigences critiques.", "طريقة MoSCoW تركّز الجهد المعماري على الأهم فالأهم."]),
    C("example", ["Worked example: classifying 2 decisions with the 4-criteria grid", "Exemple : classer 2 décisions avec les 4 critères", "مثال: تصنيف قرارين بالمعايير الأربعة"], ["(A) Choosing Event-Driven Kafka vs Synchronous REST between services: global scope, huge cost to change later, strong impact on resilience/latency, involves dev + ops -> ARCHITECTURE. (B) Choosing ArrayList vs LinkedList inside a private helper method: local scope, 5-minute change, negligible global impact -> DESIGN.", "(A) Choisir Kafka asynchrone vs REST synchrone : portée globale, coût élevé, fort impact BNF -> ARCHITECTURE. (B) Choisir ArrayList vs LinkedList dans une méthode privée : portée locale, changement trivial -> DESIGN.", "اختيار Kafka مقابل REST قرار معماري خاطر يمسّ النظام الكل وكلفة تبديلو غالية، أمّا اختيار ArrayList داخل دالّة خاصة فهذا تصميم محلي."]),
    Q(["Quick check: Architecture vs Design", "Vérification rapide : Architecture vs Design", "تثبّت بسرعة: الهندسة والتصميم"], [
      { q: ["Which of the following is NOT one of the 4 criteria distinguishing Architecture from Design?", "Lequel ne fait PAS partie des 4 critères distinguant Architecture et Design ?", "شنوّة اللي موش من المعايير الأربعة للتفريق بين الهندسة والتصميم؟"],
        o: [["Scope and Cost of change", "Portée et Coût de changement", "النطاق وكلفة التغيير"], ["Programming language syntax indentation", "Style d'indentation du langage", "تنسيق المسافات في الكود"], ["Impact on NFRs and Stakeholders", "Impact sur les BNF et Parties prenantes", "التأثير على الصفات والأطراف المعنية"]],
        a: 1, w: [["Both are core criteria.", "Les deux sont des critères clés.", "الزوز معايير أساسية."], OK, ["Both are core criteria.", "Les deux sont des critères clés.", "الزوز معايير أساسية."]],
        e: ["The 4 criteria are Scope, Cost of change, Impact on NFRs, and Stakeholders.", "Les 4 critères sont : Portée, Coût de changement, Impact BNF, Parties prenantes.", "المعايير الأربعة هي النطاق، كلفة التغيير، تأثير الصفات، والأطراف المعنية."] },
      { tf: true, q: ["Non-functional requirements (quality attributes) are the primary drivers shaping software architecture.", "Les besoins non fonctionnels (attributs de qualité) sont les moteurs principaux de l'architecture logicielle.", "المتطلّبات غير الوظيفية هي المحرّك الرئيسي اللي يشكّل الهندسة البرمجية."],
        e: ["Many different architectures can satisfy the same FRs; NFRs force the structural tradeoffs.", "Plusieurs architectures réalisent les mêmes BF ; ce sont les BNF qui imposent les choix.", "برشا هندسات ينجّمو ينفّذو نفس الوظائف، أمّا صفات الجودة هي اللي تفرض الاختيار."] }
    ])
  ]);

  /* ---------- p03 lesson: Quality Attributes & 6-Element Scenarios ---------- */
  pg("p03", ["Turning vague NFRs into testable 6-element scenarios and managing tradeoffs", "Transformer un BNF flou en scénario testable à 6 éléments et gérer les compromis", "تحويل صفات الجودة <bdi dir=\"ltr\">(BNF)</bdi> لسيناريو قابل للقيس وإدارة المفاضلات <bdi dir=\"ltr\">(compromis)</bdi>"], [
    H(["1. Key Quality Attributes and Availability Formula", "1. Principaux attributs de qualité et formule de disponibilité", "1. أهم صفات الجودة وقانون التوفّر"]),
    P(["Core quality attributes (ISO 25010 / Bass-Clements-Kazman) include Performance (latency, throughput), Scalability (handling growth), Availability (uptime), Reliability (correctness over time), Modifiability / Maintainability, Security (CIA: Confidentiality, Integrity, Availability), Interoperability, and Usability.", "Les principaux attributs de qualité sont : Performance (latence, débit), Scalabilité, Disponibilité, Fiabilité, Modifiabilité / Maintenabilité, Sécurité (Confidentialité, Intégrité, Disponibilité), Interopérabilité et Utilisabilité.", "أهم صفات الجودة هي: الأداء <bdi dir=\"ltr\">(Performance)</bdi>، القابلية للتوسّع <bdi dir=\"ltr\">(Scalabilité)</bdi>، التوفّر <bdi dir=\"ltr\">(Disponibilité)</bdi>، الموثوقية <bdi dir=\"ltr\">(Fiabilité)</bdi>، القابلية للتعديل <bdi dir=\"ltr\">(Modifiabilité)</bdi>، الأمان <bdi dir=\"ltr\">(Sécurité)</bdi>، التوافقية <bdi dir=\"ltr\">(Interopérabilité)</bdi>، وسهولة الاستعمال <bdi dir=\"ltr\">(Utilisabilité)</bdi>."]),
    M("\\text{Availability} = \\frac{\\text{MTBF}}{\\text{MTBF} + \\text{MTTR}}", ["MTBF = Mean Time Between Failures; MTTR = Mean Time To Repair. Five nines (99.999%) allows only ~5.26 min downtime/year.", "MTBF = temps moyen entre pannes ; MTTR = temps moyen de réparation. 99,999 % tolère seulement ~5,26 min d'arrêt par an.", "التوفّر <bdi dir=\"ltr\">(Disponibilité)</bdi> يتحسب من معدّل الوقت بين الأعطال <bdi dir=\"ltr\">(MTBF)</bdi> ومعدّل وقت التصليح <bdi dir=\"ltr\">(MTTR)</bdi>."]),
    {
      t: "slide",
      src: "assets/img/cours/arch/qa/p010_1.webp",
      ref: "Leçon 1-2 Attributs Qualité · Slide 10",
      caption: { en: "A requirement is either functional (it specifies a function) or a quality requirement (it specifies a constraint, checked by a metric).",
        fr: "Une exigence est soit fonctionnelle (elle spécifie une fonction), soit de qualité (elle spécifie une contrainte, vérifiée par une métrique).",
        aeb: "المتطلّب <bdi dir=\"ltr\">(exigence)</bdi> يا إمّا وظيفي (يحدّد وظيفة) يا إمّا متاع جودة (يحدّد قيد <bdi dir=\"ltr\">(contrainte)</bdi> يتقاس بمقياس <bdi dir=\"ltr\">(métrique)</bdi>)." }
    },
    H(["2. The 6-Element Quality Attribute Scenario", "2. Le scénario de qualité à 6 éléments", "2. سيناريو صفة الجودة بستّ عناصر"]),
    P(["To make any NFR unambiguous and testable, write a <dfn data-g=\"quality_scenario\">Quality Attribute Scenario</dfn> with 6 mandatory parts:", "Pour rendre un BNF mesurable et testable, on rédige un <dfn data-g=\"quality_scenario\">scénario d'attribut de qualité</dfn> en 6 éléments :", "باش نردّو أي صفة جودة <bdi dir=\"ltr\">(attribut de qualité)</bdi> واضحة وقابلة للاختبار، نكتبوها في سيناريو بستّ عناصر:"]),
    SV('<svg viewBox="0 0 560 130" xmlns="http://www.w3.org/2000/svg"><g font-size="11" fill="currentColor"><rect x="6" y="30" width="82" height="65" rx="6" fill="#2F669022" stroke="#2F6690"/><text x="14" y="52">1. Source</text><text x="12" y="72">1000 users</text><rect x="98" y="30" width="84" height="65" rx="6" fill="#56B4E922" stroke="#2F6690"/><text x="104" y="52">2. Stimulus</text><text x="104" y="72">burst reqs</text><rect x="192" y="30" width="84" height="65" rx="6" fill="#E69F0022" stroke="#E69F00"/><text x="198" y="52">3. Environ.</text><text x="198" y="72">peak load</text><rect x="286" y="30" width="84" height="65" rx="6" fill="#CC79A722" stroke="#CC79A7"/><text x="292" y="52">4. Artifact</text><text x="292" y="72">Order API</text><rect x="380" y="30" width="82" height="65" rx="6" fill="#009E7322" stroke="#009E73"/><text x="386" y="52">5. Response</text><text x="386" y="72">all served</text><rect x="472" y="30" width="82" height="65" rx="6" fill="#D55E0022" stroke="#D55E00"/><text x="478" y="52">6. Measure</text><text x="478" y="72">p95 &lt; 300ms</text></g><g stroke="currentColor" stroke-width="1.5" fill="none"><path class="flow" d="M88 62 L98 62"/><path class="flow" d="M182 62 L192 62"/><path class="flow" d="M276 62 L286 62"/><path class="flow" d="M370 62 L380 62"/><path class="flow" d="M462 62 L472 62"/></g></svg>', ["The 6-element Quality Attribute Scenario chain: always end with a numeric Response Measure.", "La chaîne du scénario de qualité à 6 éléments : toujours finir par une mesure chiffrée.", "سلسلة سيناريو الجودة <bdi dir=\"ltr\">(scénario de qualité)</bdi> بستّ عناصر: ديما تنتهي بمقياس رقمي <bdi dir=\"ltr\">(mesure chiffrée)</bdi>."]),
    {
      t: "slide",
      src: "assets/img/cours/arch/qa/p044_2.webp",
      ref: "Leçon 1-2 Attributs Qualité · Slide 44",
      caption: { en: "The artifact of a security scenario: a service, data inside the system, a component, or data produced and consumed.",
        fr: "L'artefact d'un scénario de sécurité : un service, des données du système, un composant, ou des données produites et consommées.",
        aeb: "الـ <bdi dir=\"ltr\">artifact</bdi> في سيناريو الأمان: خدمة، معطيات داخل النظام، مكوّن <bdi dir=\"ltr\">(composant)</bdi>، وإلا معطيات منتَجة ومستهلَكة." }
    },
    C("intuition", ["There is no free lunch: architectural tradeoffs", "Pas de repas gratuit : les compromis architecturaux", "ما فمّاش حاجة ببلاش: المفاضلات المعمارية"], ["Improving one quality attribute often hurts another! Strong encryption & authentication boost Security but add latency (Performance). Adding abstraction layers improves Modifiability but increases call overhead (Performance). Replicating data boosts Availability but complicates Consistency. Always discuss tradeoffs explicitly on exams!", "Améliorer un attribut en dégrade souvent un autre : chiffrement fort -> +Sécurité, -Performance ; couches d'abstraction -> +Modifiabilité, -Performance ; réplication -> +Disponibilité, -Cohérence immédiate.", "تحسين صفة غالبا يضرّ صفة أخرى: التشفير <bdi dir=\"ltr\">(chiffrement)</bdi> القوي يزيد الأمان <bdi dir=\"ltr\">(Sécurité)</bdi> أمّا ينقّص شويّة من السرعة <bdi dir=\"ltr\">(Performance)</bdi>، والنسخ الاحتياطي <bdi dir=\"ltr\">(réplication)</bdi> يزيد التوفّر <bdi dir=\"ltr\">(Disponibilité)</bdi> أمّا يصعّب التناسق الفوري <bdi dir=\"ltr\">(Cohérence immédiate)</bdi>."]),
    C("example", ["Worked example: Availability calculation", "Exemple numérique : calcul de disponibilité", "مثال حسابي: التوفّر"], ["A payment server runs for MTBF = 990 hours between failures and takes MTTR = 10 hours to recover. Availability = 990 / (990 + 10) = 990 / 1000 = 99.0% (about 3.65 days downtime/year). Cutting MTTR from 10 h to 0.5 h via automated failover raises Availability to 990 / 990.5 = 99.95%!", "Un serveur a MTBF = 990 h et MTTR = 10 h -> Disponibilité = 990/1000 = 99,0 %. Réduire MTTR à 0,5 h par basculement automatique monte la disponibilité à 99,95 % !", "خادم يخدم 990 ساعة بين الأعطال ويستحق 10 ساعات تصليح: توفّرو <bdi dir=\"ltr\">(Disponibilité)</bdi> 99%. كان نقصو وقت التصليح لنصّ ساعة بالتحويل الأوتوماتيكي <bdi dir=\"ltr\">(basculement automatique)</bdi>، يطلع التوفّر لـ 99.95%!"]),
    Q(["Quick check: Quality Scenarios & Tradeoffs", "Vérification rapide : Scénarios et compromis", "تثبّت بسرعة: السيناريوهات والمفاضلات"], [
      { q: ["In the scenario 'When 500 students submit registrations during peak enrollment, the Registration API processes all requests with p95 < 400 ms', what is 'during peak enrollment'?", "Dans le scénario « Quand 500 étudiants s'inscrivent en période de pic, l'API traite tout avec p95 < 400 ms », qu'est-ce que « en période de pic » ?", "في السيناريو هذا، عبارة «وقت الذروة» تمثّل أنو عنصر؟"],
        o: [["Environment", "Environnement", "البيئة"], ["Artifact", "Artefact", "العنصر"], ["Response Measure", "Mesure de réponse", "المقياس"]],
        a: 0, w: [OK, ["The Artifact is 'Registration API'.", "L'artefact est l'API d'inscription.", "العنصر هو واجهة التسجيل."], ["The Measure is 'p95 < 400 ms'.", "La mesure est p95 < 400 ms.", "المقياس هو أقل من 400 ميلي ثانية."]],
        e: ["Environment describes the operating conditions (normal load, peak load, degraded mode).", "L'environnement décrit les conditions de fonctionnement (normal, pic, dégradé).", "البيئة توصف ظروف التشغيل وقت اللي يصير المحفّز."] },
      { q: ["Adding heavy end-to-end TLS encryption and multi-factor token validation on every hop illustrates a tradeoff between:", "Ajouter chiffrement fort et validation de jeton à chaque saut illustre un compromis entre :", "زيادة التشفير القوي والتحقّق في كل مرحلة تمثّل مفاضلة بين:"],
        o: [["Security (+) and Performance (-)", "Sécurité (+) et Performance (-)", "الأمان (+) والأداء (-)"], ["Usability (+) and Portability (+)", "Utilisabilité (+) et Portabilité (+)", "سهولة الاستعمال والتوافقية"], ["No tradeoff at all", "Aucun compromis", "ما فمّا حتّى مفاضلة"]],
        a: 0, w: [OK, ["Neither usability nor portability is the primary tension here.", "Ce n'est pas la tension principale ici.", "موش هاذي المفاضلة الرئيسية."], ["Crypto and validation always cost CPU and milliseconds.", "Le chiffrement consomme toujours du CPU et de la latence.", "التشفير والتحقّق ديما يستهلكو وقت ومعالج."]],
        e: ["Security checks improve protection at the cost of extra processing latency.", "Les contrôles de sécurité renforcent la protection au prix d'une latence supplémentaire.", "الحماية الأقوى تزيد شويّة في وقت الاستجابة."] }
    ])
  ]);

  /* ---------- p04 lesson: Architectural Tactics ---------- */
  pg("p04", ["Concrete mechanisms to satisfy quality scenarios: Availability, Performance, Modifiability, Security", "Mécanismes concrets pour satisfaire les scénarios : Disponibilité, Performance, Modifiabilité, Sécurité", "الآليات العملية لتحقيق صفات الجودة <bdi dir=\"ltr\">(attributs de qualité)</bdi>"], [
    {
      t: "slide",
      src: "assets/img/cours/arch/tac/p004_1.webp",
      ref: "Leçon 3-1 Architectural Tactics · Slide 4",
      caption: { en: "An availability tactic at work: a health check watches the active load balancer, and the floating IP moves to the passive one if it fails.",
        fr: "Une tactique de disponibilité à l'oeuvre : un contrôle de santé surveille le répartiteur actif, et l'IP flottante passe au passif s'il tombe.",
        aeb: "تكتيك توفّر <bdi dir=\"ltr\">(tactique de disponibilité)</bdi> على الواقع: <bdi dir=\"ltr\">health check</bdi> يراقب الموزّع النشيط <bdi dir=\"ltr\">(répartiteur actif)</bdi>، والـ <bdi dir=\"ltr\">IP</bdi> تتحوّل للاحتياطي <bdi dir=\"ltr\">(passif)</bdi> كي يطيح." }
    },
    H(["1. What is an Architectural Tactic?", "1. Qu'est-ce qu'une tactique architecturale ?", "1. شنوّة التكتيك المعماري؟"]),
    P(["An <dfn data-g=\"tactic\">Architectural Tactic</dfn> is a design decision that directly controls the response to a stimulus for ONE quality attribute. Patterns (like Microservices, Master-Worker, or Service Mesh) package multiple tactics together.", "Une <dfn data-g=\"tactic\">tactique architecturale</dfn> est une décision ciblée qui contrôle la réponse d'UN attribut de qualité. Les patrons combinent plusieurs tactiques.", "التكتيك المعماري <bdi dir=\"ltr\">(tactique architecturale)</bdi> هو قرار محدّد يتحكّم في صفة جودة <bdi dir=\"ltr\">(attribut de qualité)</bdi> وحدة، والأنماط المعمارية <bdi dir=\"ltr\">(patrons)</bdi> الكبيرة تجمع عدّة تكتيكات مع بعضها."]),
    TB([["Quality Attribute", "Attribut de qualité", "صفة الجودة <bdi dir=\"ltr\">(Attribut de qualité)</bdi>"], ["Categories", "Catégories", "الفئات"], ["Concrete Tactics", "Tactiques concrètes", "أمثلة عملية"]], [
      [["Availability", "Disponibilité", "التوفّر <bdi dir=\"ltr\">(Disponibilité)</bdi>"], ["Detect, Recover, Prevent", "Détecter, Réparer, Prévenir", "الكشف <bdi dir=\"ltr\">(Détecter)</bdi>، التعافي <bdi dir=\"ltr\">(Réparer)</bdi>، والوقاية <bdi dir=\"ltr\">(Prévenir)</bdi>"], ["Ping/Echo, Heartbeat, Active/Passive Redundancy, Rollback, Transactions, Circuit Breaker.", "Ping/Echo, Heartbeat, Redondance active/passive, Rollback, Circuit Breaker.", "مراقبة النبض <bdi dir=\"ltr\">(Heartbeat)</bdi>، التكرار الاحتياطي <bdi dir=\"ltr\">(Redondance active/passive)</bdi>، التراجع <bdi dir=\"ltr\">(Rollback)</bdi> وقاطع الدارة <bdi dir=\"ltr\">(Circuit Breaker)</bdi>."]],
      [["Performance", "Performance", "الأداء <bdi dir=\"ltr\">(Performance)</bdi>"], ["Control Demand, Manage Resources", "Contrôler la demande, Gérer les ressources", "التحكّم في الطلب <bdi dir=\"ltr\">(Contrôler la demande)</bdi> وإدارة الموارد <bdi dir=\"ltr\">(Gérer les ressources)</bdi>"], ["Caching, Load Balancing, Concurrency/Threads, Asynchronous Queues, Priority Scheduling.", "Cache, Équilibrage de charge, Concurrence, Files asynchrones, Ordonnancement.", "التخزين المؤقّت <bdi dir=\"ltr\">(Cache)</bdi>، توزيع الحمل <bdi dir=\"ltr\">(Load Balancing)</bdi>، التوازي <bdi dir=\"ltr\">(Concurrence)</bdi> والطوابير <bdi dir=\"ltr\">(Files asynchrones)</bdi>."]],
      [["Modifiability", "Modifiabilité", "القابلية للتعديل <bdi dir=\"ltr\">(Modifiabilité)</bdi>"], ["Reduce Size, Increase Cohesion, Reduce Coupling", "Réduire taille, Augmenter cohésion, Réduire couplage", "تقليص الحجم <bdi dir=\"ltr\">(Réduire taille)</bdi> وزيادة التماسك <bdi dir=\"ltr\">(Augmenter cohésion)</bdi> وتقليل الترابط <bdi dir=\"ltr\">(Réduire couplage)</bdi>"], ["Split Module, Encapsulate, Use Intermediary (Adapter/Facade/Broker), Defer Binding.", "Découper module, Encapsuler, Intermédiaire (Adapter/Broker), Liaison tardive.", "تقسيم الوحدات <bdi dir=\"ltr\">(Découper module)</bdi>، التغليف <bdi dir=\"ltr\">(Encapsuler)</bdi>، والوسيط <bdi dir=\"ltr\">(Intermédiaire)</bdi>."]],
      [["Security", "Sécurité", "الأمان <bdi dir=\"ltr\">(Sécurité)</bdi>"], ["Detect, Resist, React, Recover", "Détecter, Résister, Réagir, Récupérer", "الكشف <bdi dir=\"ltr\">(Détecter)</bdi>، المقاومة <bdi dir=\"ltr\">(Résister)</bdi>، الردّ <bdi dir=\"ltr\">(Réagir)</bdi>، والتعافي <bdi dir=\"ltr\">(Récupérer)</bdi>"], ["Authentication (MFA), Authorization (RBAC), Encryption (TLS), Audit Trail, Input Validation.", "Authentification (MFA), Autorisation (RBAC), Chiffrement (TLS), Journal d'audit.", "المصادقة <bdi dir=\"ltr\">(Authentification)</bdi>، الصلاحيات <bdi dir=\"ltr\">(Autorisation)</bdi>، التشفير <bdi dir=\"ltr\">(Chiffrement)</bdi> وسجلّ المراجعة <bdi dir=\"ltr\">(Journal d'audit)</bdi>."]]
    ], ["Taxonomy of architectural tactics from Leçon 3-1.", "Taxonomie des tactiques architecturales (Leçon 3-1).", "تصنيف التكتيكات المعمارية <bdi dir=\"ltr\">(tactiques architecturales)</bdi> من الدرس."]),
    {
      t: "slide",
      src: "assets/img/cours/arch/tac/p009_1.webp",
      ref: "Leçon 3-1 Architectural Tactics · Slide 9",
      caption: { en: "Tactic or pattern? A tactic serves one quality attribute; a pattern is built from tactics and accepts trade-offs.",
        fr: "Tactique ou patron ? Une tactique sert un seul attribut de qualité ; un patron est construit à partir de tactiques et accepte des compromis.",
        aeb: "تكتيك <bdi dir=\"ltr\">(Tactique)</bdi> وإلا نمط <bdi dir=\"ltr\">(patron)</bdi>؟ التكتيك يخدم صفة جودة <bdi dir=\"ltr\">(attribut de qualité)</bdi> وحدة، والنمط مبني من تكتيكات ويقبل التنازلات <bdi dir=\"ltr\">(compromis)</bdi>." }
    },
    {
      t: "slide",
      src: "assets/img/cours/arch/tac/p007_1.webp",
      ref: "Leçon 3-1 Architectural Tactics · Slide 7",
      caption: { en: "The four families of modifiability tactics.",
        fr: "Les quatre familles de tactiques de modifiabilité.",
        aeb: "العائلات الأربعة متاع تكتيكات قابلية التعديل <bdi dir=\"ltr\">(modifiabilité)</bdi>." }
    },
    C("intuition", ["Ping/Echo vs Heartbeat", "Ping/Echo vs Heartbeat", "الفرق بين Ping/Echo و Heartbeat"], ["In Ping/Echo, the monitor asks 'Are you alive?' and waits for an answer within a timeout. In Heartbeat, the worker periodically sends 'I am alive!' without being asked; if a beat is missed, the monitor triggers failover.", "Dans Ping/Echo, le superviseur demande « Es-tu vivant ? ». Dans Heartbeat, le composant envoie périodiquement « Je suis vivant ! » ; un battement manqué déclenche la reprise.", "في Ping/Echo المراقب هو اللي يسأل، وفي Heartbeat الخادم يبعث نبضة وحدو كل ثانية باش يثبت إنّو حيّ."]),
    SV('<svg viewBox="0 0 560 150" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor"><rect x="15" y="45" width="110" height="54" rx="8" fill="#2F669022" stroke="#2F6690"/><text x="35" y="75">Monitor</text><rect x="200" y="18" width="130" height="44" rx="8" fill="#009E7322" stroke="#009E73"/><text x="215" y="44">Active Node</text><rect x="200" y="88" width="130" height="44" rx="8" fill="#E69F0022" stroke="#E69F00"/><text x="212" y="114">Standby Node</text><rect x="400" y="45" width="140" height="54" rx="8" fill="#56B4E922" stroke="#2F6690"/><text x="415" y="68">Load Balancer</text><text x="422" y="86">+ Cache</text></g><g stroke="#2F6690" stroke-width="1.8" fill="none"><path class="flow" d="M200 40 L125 62"/><path stroke-dasharray="4 3" d="M125 82 L200 110"/><path class="flow" d="M400 65 L330 40"/><path stroke-dasharray="4 3" d="M400 82 L330 110"/></g></svg>', ["Combining Availability tactics (Heartbeat + Active/Passive Failover) with Performance tactics (Load Balancer + Cache).", "Combinaison de tactiques Disponibilité (Heartbeat + Redondance) et Performance (Load Balancer + Cache).", "تركيب تكتيكات التوفّر <bdi dir=\"ltr\">(Disponibilité)</bdi> مع تكتيكات الأداء <bdi dir=\"ltr\">(Performance)</bdi>."]),
    C("example", ["Worked example: picking tactics for C-Registration (DS 2022)", "Exemple : choisir des tactiques pour C-Registration (DS 2022)", "مثال: اختيار تكتيكات لنظام التسجيل الجامعي"], ["1) Peak registration traffic -> Performance tactics: Read Cache for the legacy Course Catalog + Load Balancer + Connection Pool. 2) Legacy Billing/Catalog compatibility -> Modifiability tactic: Intermediary (Adapter/Gateway) so legacy formats stay isolated. 3) Remote dial-up unauthorized access -> Security tactics: Authentication + RBAC + TLS encryption.", "1) Pic d'inscriptions -> Performance : Cache du catalogue + Load Balancer. 2) Systèmes legacy -> Modifiabilité : Intermédiaire (Adapter). 3) Accès distants -> Sécurité : Authentification + RBAC + TLS.", "لذروة التسجيل نستعملو التخزين المؤقّت وتوزيع الحمل، وللنظام القديم نستعملو وسيط Adapter، وللدخول عن بعد نستعملو المصادقة والتشفير."]),
    Q(["Quick check: Architectural Tactics", "Vérification rapide : Tactiques", "تثبّت بسرعة: التكتيكات"], [
      { q: ["Which tactic belongs to Availability fault DETECTION?", "Quelle tactique appartient à la DÉTECTION de fautes (Disponibilité) ?", "أنو تكتيك يخصّ كشف الأعطال للتوفّر؟"],
        o: [["Heartbeat / Ping-Echo", "Heartbeat / Ping-Echo", "نبض القلب Heartbeat و Ping-Echo"], ["Caching", "Mise en cache", "التخزين المؤقّت"], ["RBAC Authorization", "Autorisation RBAC", "صلاحيات RBAC"]],
        a: 0, w: [OK, ["Caching is a Performance tactic.", "Le cache est une tactique de performance.", "هذا تكتيك أداء."], ["RBAC is a Security tactic.", "RBAC est une tactique de sécurité.", "هذا تكتيك أمان."]],
        e: ["Ping/Echo and Heartbeat detect unresponsive nodes before triggering recovery.", "Ping/Echo et Heartbeat détectent les pannes avant de lancer la reprise.", "الزوز يكشفو العطل قبل ما نبداو التعافي."] },
      { q: ["Inserting an Adapter/Intermediary between your new app and a legacy database mainly improves:", "Insérer un intermédiaire (Adapter) entre l'application et une base legacy améliore surtout :", "حطّان وسيط Adapter بين التطبيق وقاعدة قديمة يحسّن أساسا:"],
        o: [["Modifiability / Interoperability (reduces coupling)", "Modifiabilité / Interopérabilité (réduit le couplage)", "القابلية للتعديل والتوافقية"], ["Raw network speed", "La vitesse brute du réseau", "سرعة الشبكة القصوى"], ["Hardware cooling", "Le refroidissement matériel", "تبريد العتاد"]],
        a: 0, w: [OK, ["An extra hop slightly adds overhead rather than speeding up raw I/O.", "Une couche intermédiaire ajoute un léger surcoût.", "الوسيط يزيد خطوة صغيرة، ما يسرّعش الشبكة."], ["Unrelated to software tactics.", "Sans rapport.", "ما عندوش علاقة."]],
        e: ["Using an intermediary is a classic Modifiability tactic that isolates changes.", "L'intermédiaire est une tactique classique de modifiabilité qui isole les changements.", "الوسيط تكتيك معروف لعزل التغييرات وتقليل الترابط."] }
    ])
  ]);

  /* ---------- p05 graded quiz ---------- */
  pg("p05", ["Graded QCM on Architecture Foundations, Quality Attributes and Tactics", "QCM noté sur les fondations, attributs de qualité et tactiques", "اختبار مقيّم في الأساسيات وصفات الجودة <bdi dir=\"ltr\">(attributs de qualité)</bdi> والتكتيكات <bdi dir=\"ltr\">(tactiques)</bdi>"], [
    Q(["QCM: Architecture Foundations & Tactics (10 questions)", "QCM : Fondations, qualité et tactiques (10 questions)", "أسئلة اختيار: الأساسيات والتكتيكات (10 أسئلة)"], [
      { q: ["Which requirement is a Non-Functional Requirement (NFR/BNF)?", "Quelle exigence est un Besoin Non Fonctionnel (BNF) ?", "أنو متطلّب يعتبر غير وظيفي BNF؟"],
        o: [["The user can download a PDF invoice", "L'utilisateur peut télécharger une facture PDF", "المستعمل يجم يحمّل فاتورة PDF"], ["95% of checkout requests must complete in under 250 ms", "95 % des requêtes de paiement doivent répondre en moins de 250 ms", "95% من طلبات الخلاص تجاوب تحت 250 ميلي ثانية"], ["An admin can delete a product", "Un admin peut supprimer un produit", "المدير ينجّم يفسخ منتج"]],
        a: 1, w: [["That is a Functional Requirement.", "C'est un besoin fonctionnel.", "هذا متطلّب وظيفي."], OK, ["That is a Functional Requirement.", "C'est un besoin fonctionnel.", "هذا متطلّب وظيفي."]],
        e: ["Latency bounds describe HOW WELL the system performs (Performance NFR).", "La borne de latence décrit COMMENT le système répond (BNF Performance).", "زمن الاستجابة يصف جودة الأداء موش الوظيفة."] },
      { q: ["How many elements make up a complete Quality Attribute Scenario?", "Combien d'éléments composent un scénario d'attribut de qualité ?", "قدّاش من عنصر في سيناريو صفة الجودة؟"],
        o: [["4", "4", "4 عناصر"], ["6", "6", "6 عناصر"], ["8", "8", "8 عناصر"]],
        a: 1, w: [["4 is the number of Architecture vs Design criteria.", "4 est le nombre de critères Architecture vs Design.", "4 هو عدد معايير الهندسة مقابل التصميم."], OK, ["Too many.", "Trop nombreux.", "برشا."]],
        e: ["Source, Stimulus, Environment, Artifact, Response, Response Measure.", "Source, Stimulus, Environnement, Artefact, Réponse, Mesure.", "المصدر، المحفّز، البيئة، العنصر، الاستجابة والمقياس."] },
      { q: ["If MTBF = 199 h and MTTR = 1 h, what is Availability?", "Si MTBF = 199 h et MTTR = 1 h, quelle est la disponibilité ?", "كان MTBF = 199 ساعة و MTTR = 1 ساعة، قدّاش التوفّر؟"],
        o: [["99.5%", "99,5 %", "نسبة 99.5%"], ["99.0%", "99,0 %", "نسبة 99.0%"], ["50.0%", "50,0 %", "نسبة 50.0%"]],
        a: 0, w: [OK, ["199 / (199 + 1) = 199/200 = 0.995 = 99.5%.", "199/200 = 99,5 %.", "القسمة تعطي 199 على 200 يعني 99.5%."], ["MTBF is much larger than MTTR.", "MTBF est bien plus grand que MTTR.", "الوقت بين الأعطال أكبر برشا من وقت التصليح."]],
        e: ["Availability = MTBF / (MTBF + MTTR) = 199 / 200 = 99.5%.", "Disponibilité = 199 / 200 = 99,5 %.", "القانون يعطي 99.5%."] },
      { q: ["Which letter in MoSCoW denotes requirements that are essential and non-negotiable for launch?", "Quelle lettre de MoSCoW désigne les exigences indispensables au lancement ?", "أنو حرف في MoSCoW يعني لازم يكون موجود بلا نقاش؟"],
        o: [["M (Must have)", "M (Must have)", "حرف M"], ["S (Should have)", "S (Should have)", "حرف S"], ["C (Could have)", "C (Could have)", "حرف C"]],
        a: 0, w: [OK, ["Should have is important but not launch-blocking.", "Should est important mais non bloquant.", "هذا يستحسن أمّا موش إجباري."], ["Could have is optional.", "Could est optionnel.", "هذا اختياري."]],
        e: ["Must have = mandatory for the release to be viable.", "Must have = obligatoire pour livrer.", "المتطلّب الإجباري باش يخرج المشروع."] },
      { q: ["Active/Passive Redundancy is primarily a tactic for:", "La redondance active/passive est avant tout une tactique de :", "التكرار الاحتياطي النشط والسلبي هو أساسا تكتيك متاع:"],
        o: [["Availability (fault recovery)", "Disponibilité (reprise après panne)", "التوفّر والتعافي بعد العطل"], ["Usability", "Utilisabilité", "سهولة الاستعمال"], ["Code formatting", "Formatage du code", "تنسيق الكود"]],
        a: 0, w: [OK, ["Usability concerns user interaction.", "L'utilisabilité concerne l'utilisateur.", "سهولة الاستعمال تخصّ الواجهة."], ["Not an architectural tactic.", "Pas une tactique architecturale.", "موش تكتيك معماري."]],
        e: ["Redundant standby/active replicas take over quickly when a node fails, slashing MTTR.", "Les réplicas prennent le relais rapidement en cas de panne, réduisant le MTTR.", "النسخة الاحتياطية تاخذ البلاصة بسرعة وتنقّص وقت التوقّف."] },
      { q: ["Caching frequently read catalog entries is a tactic for:", "Mettre en cache le catalogue lu fréquemment est une tactique de :", "تخزين بيانات الكتالوج في Cache هو تكتيك متاع:"],
        o: [["Performance (manage resources / reduce latency)", "Performance (gérer les ressources / réduire latence)", "الأداء وتقليص زمن الاستجابة"], ["Security (authentication)", "Sécurité (authentification)", "الأمان <bdi dir=\"ltr\">(Sécurité)</bdi>"], ["Modifiability", "Modifiabilité", "القابلية للتعديل <bdi dir=\"ltr\">(Modifiabilité)</bdi>"]],
        a: 0, w: [OK, ["Caching does not authenticate users.", "Le cache n'authentifie pas.", "الـ Cache ما يتحقّقش من الهوية."], ["Caching actually adds invalidation complexity.", "Le cache ajoute de la complexité d'invalidation.", "بالعكس، يزيد تعقيد تحديث البيانات."]],
        e: ["Caching avoids repeated expensive database queries, lowering latency and load.", "Le cache évite les requêtes BDD répétitives et réduit la latence.", "الـ Cache ينقّص الضغط على القاعدة ويسرّع الجواب."] },
      { q: ["Why is it dangerous to design a 'complete, frozen architecture' before writing any code (DS 2020 Q10)?", "Pourquoi est-il risqué de figer une architecture « complète » avant toute implémentation (DS 2020 Q10) ?", "علاش خطير نجمدو الهندسة الكل قبل ما نكتبو سطر كود؟"],
        o: [["Requirements and real-world constraints evolve; architecture must stay iterative and adaptable", "Les besoins et contraintes réelles évoluent ; l'architecture doit rester évolutive", "خاطر المتطلّبات والواقع يتبدّلو، والهندسة لازم تكون مرنة وتدريجية"], ["Because architecture diagrams are illegal", "Parce que les diagrammes sont interdits", "خاطر الرسوم ممنوعة"], ["Because code never needs architecture", "Parce que le code n'a jamais besoin d'architecture", "خاطر الكود ما يستحقّش هندسة"]],
        a: 0, w: [OK, ["Diagrams are essential communication tools.", "Les diagrammes sont essentiels.", "الرسوم ضرورية."], ["Architecture is vital, just evolutionary rather than frozen.", "L'architecture est vitale mais évolutive.", "الهندسة لازمة أمّا تتطوّر مع المشروع."]],
        e: ["Big Design Up Front fails when feedback arrives; define key risky decisions early and evolve iteratively.", "On pose les décisions structurantes tôt tout en laissant l'architecture évoluer.", "نحدّدو القرارات الكبيرة الأوّل ونخلّيو الهندسة تتعدّل حسب التجربة."] },
      { q: ["Can a single application combine multiple architectural styles (e.g., Client-Server + Event-Driven + Layered) (DS 2020 Q11)?", "Une même application peut-elle combiner plusieurs styles d'architecture (DS 2020 Q11) ?", "ينجّم تطبيق واحد يجمع عدّة أساليب هندسية مع بعضهم؟"],
        o: [["Yes, real-world systems are almost always hybrid", "Oui, les systèmes réels sont presque toujours hybrides", "إيه، الأنظمة الحقيقية ديما هجينة وتجمع عدّة أساليب"], ["No, mixing styles is strictly forbidden", "Non, mélanger des styles est strictement interdit", "لا، ممنوع بالكل"], ["Only in Python", "Seulement en Python", "كان في Python برك"]],
        a: 0, w: [OK, ["Real architectures mix styles to satisfy different quality drivers per subsystem.", "Les architectures réelles combinent des styles selon les besoins.", "الواقع يفرض الجمع بين أساليب مختلفة لكل جزء."], ["Architectural styles are language-agnostic.", "Les styles sont indépendants du langage.", "الهندسة ما تتعلّقش بلغة البرمجة."]],
        e: ["Hybrid architectures are the norm (e.g., Modular Monolith + EDA + CQRS + Serverless).", "Les architectures hybrides sont la norme.", "الهندسات الهجينة هي القاعدة في المشاريع الحقيقية."] },
      { tf: true, q: ["Usability overlaps with Performance (fast feedback) and Availability (system reachable when needed).", "L'utilisabilité chevauche la Performance (retour rapide) et la Disponibilité (système accessible).", "سهولة الاستعمال تتقاطع مع الأداء (ردّ سريع) والتوفّر (النظام يخدم وقت الحاجة)."],
        e: ["A slow or crashing UI is unusable; tactics like async feedback, caching, and undo help multiple attributes.", "Une interface lente ou en panne est inutilisable ; les tactiques se recoupent.", "واجهة بطيئة ولا طايحة ما تتحمّلش، فتكتيكات السرعة والـ Undo يعاونو الزوز."] },
      { tf: false, q: ["An architectural tactic and an architectural pattern are identical concepts.", "Une tactique architecturale et un patron architectural sont identiques.", "التكتيك المعماري والنمط المعماري هما نفس الشي بالضبط."],
        e: ["A tactic targets ONE quality attribute; a pattern is a broader structural template combining multiple tactics and tradeoffs.", "Une tactique cible UN attribut ; un patron combine plusieurs tactiques et compromis.", "التكتيك يستهدف صفة وحدة، والنمط يجمع برشا تكتيكات مع بعضها."] }
    ], true),
    { t: "h2", text: { en: "Flashcards", fr: "Cartes de révision", aeb: "بطاقات المراجعة" } },
    {
      t: "flash",
      cards: [
        {
          id: "m2f1",
          q: { en: "What four criteria separate architecture from detailed design?",
            fr: "Quels sont les quatre critères qui séparent l'architecture de la conception détaillée ?" },
          a: { en: "Scope, cost of change, impact on the non-functional requirements, stakeholders.",
            fr: "Portée, coût du changement, impact sur les besoins non fonctionnels, parties prenantes." }
        },
        {
          id: "m2f2",
          q: { en: "Functional or non-functional: how do you tell?", fr: "Fonctionnel ou non fonctionnel : comment savoir ?" },
          a: { en: "Functional says what the system does. Non-functional says how well it does it, with a measure.",
            fr: "Fonctionnel dit ce que fait le système. Non fonctionnel dit à quel point il le fait bien, avec une mesure." }
        },
        {
          id: "m2f3",
          q: { en: "What are the six parts of a quality scenario?", fr: "Quelles sont les six parties d'un scénario de qualité ?" },
          a: { en: "Source, stimulus, artifact, environment, response, response measure.",
            fr: "Source, stimulus, artefact, environnement, réponse, mesure de la réponse." }
        },
        {
          id: "m2f4",
          q: { en: "What makes a quality scenario testable?", fr: "Qu'est-ce qui rend un scénario de qualité testable ?" },
          a: { en: "The response measure: a number, for example \"95 % of requests under 400 ms\".",
            fr: "La mesure de la réponse : un nombre, par exemple « 95 % des requêtes en moins de 400 ms »." }
        },
        {
          id: "m2f5",
          q: { en: "How is availability computed?", fr: "Comment calcule-t-on la disponibilité ?" },
          a: { en: "$\\frac{MTBF}{MTBF + MTTR}$. With 990 h and 10 h: 99 %.", fr: "$\\frac{MTBF}{MTBF + MTTR}$. Avec 990 h et 10 h : 99 %." }
        },
        {
          id: "m2f6",
          q: { en: "Tactic or pattern?", fr: "Tactique ou patron ?" },
          a: { en: "A tactic acts on one quality attribute. A pattern is a set of tactics and accepts trade-offs.",
            fr: "Une tactique agit sur un seul attribut de qualité. Un patron réunit plusieurs tactiques et accepte des compromis." }
        },
        {
          id: "m2f7",
          q: { en: "Ping/echo or heartbeat?", fr: "Ping/echo ou heartbeat ?" },
          a: { en: "Ping/echo: the monitor asks and waits. Heartbeat: the component announces by itself that it is alive.",
            fr: "Ping/echo : le moniteur demande et attend. Heartbeat : le composant annonce de lui-même qu'il est vivant." }
        },
        {
          id: "m2f8",
          q: { en: "Name three performance tactics.", fr: "Cite trois tactiques de performance." },
          a: { en: "Cache, load balancing, concurrency (also: queues, priorities).", fr: "Cache, équilibrage de charge, concurrence (aussi : files, priorités)." }
        },
        {
          id: "m2f9",
          q: { en: "Which tactic isolates a legacy system?", fr: "Quelle tactique isole un système existant ?" },
          a: { en: "An intermediary (adapter, gateway, broker): a modifiability tactic that reduces coupling.",
            fr: "Un intermédiaire (adaptateur, passerelle, broker) : une tactique de modifiabilité qui réduit le couplage." }
        },
        {
          id: "m2f10",
          q: { en: "Give one classic trade-off.", fr: "Donne un compromis classique." },
          a: { en: "Security against performance: encryption and checks add delay. Or modifiability against performance: more layers, more calls.",
            fr: "Sécurité contre performance : chiffrer et vérifier ajoute du délai. Ou modifiabilité contre performance : plus de couches, plus d'appels." }
        }
      ]
    }
  ]);

  /* ---------- practice DS (GL4 course, RT5 archive) helpers ---------- */
  var DSNOTE = function (when) {
    return C("tip", ["Where this practice DS comes from", "D'où vient ce DS d'entraînement", "منين جاي هذا الفرض متاع التمرين"], [
      "This DS (" + when[0] + ") is <b>not</b> an exam of this RT5 course. It comes from the related GL4 course <b>Architecture Logicielle</b> taught by Dr. Lilia Sfaxi at INSAT, and it was found in the RT5 archive folder. It covers the same foundations (quality attributes, scenarios, tactics, patterns), so it is kept here as extra practice. The statement below is the exact original text; the correction is a proposed one, not official.",
      "Ce DS (" + when[1] + ") n'est <b>pas</b> un examen de ce cours RT5. Il provient du cours voisin GL4 <b>Architecture Logicielle</b> de Dr. Lilia Sfaxi (INSAT), retrouvé dans le dossier d'archives RT5. Il porte sur les mêmes fondations (attributs de qualité, scénarios, tactiques, patrons) : on le garde donc comme entraînement supplémentaire. L'énoncé ci-dessous est le texte original exact ; la correction est proposée, non officielle.",
      "الفرض هذا (" + when[2] + ") <b>موش</b> امتحان متاع الكورس هذا متاع RT5. جاي من كورس قريب متاع GL4 اسمو Architecture Logicielle تقرّيه Dr. Lilia Sfaxi في INSAT، ولقيناه في دوسي الأرشيف متاع RT5. يحكي على نفس الأساسيات (صفات الجودة، السيناريوهات، التكتيكات، الأنماط)، داكا علاش خلّيناه هوني باش تتمرّن زيادة. النصّ اللي لوطة هو النصّ الأصلي بالضبط، والتصحيح مقترح موش رسمي."
    ]);
  };

  /* ---------- p06 practice DS: June 2020 ---------- */
  pg("p06", ["Practice DS (GL4 Architecture Logicielle, Dr. Lilia Sfaxi, June 2020)", "DS d'entraînement (GL4 Architecture Logicielle, Dr. Lilia Sfaxi, juin 2020)", "فرض للتمرين (GL4 Architecture Logicielle، Dr. Lilia Sfaxi، جوان 2020)"], [
    DSNOTE(["GL4, June 2020", "GL4, juin 2020", "GL4، جوان 2020"]),
    {
      t: "exercise",
      title: X(["Practice DS (GL4 Architecture Logicielle, Dr. Lilia Sfaxi, June 2020)", "DS d'entraînement (GL4 Architecture Logicielle, Dr. Lilia Sfaxi, juin 2020)", "فرض للتمرين (GL4 Architecture Logicielle، Dr. Lilia Sfaxi، جوان 2020)"]),
      source: "DS Architecture Logicielle · GL4 INSAT, Juin 2020 (Dr. Lilia Sfaxi) · entraînement, archive RT5",
      points: "20 pts",
      scan: "assets/img/exams/arch/ds2020_p1.webp",
      scanCaption: X(["Original statement, page 1 (questions 1 to 8).", "Énoncé original, page 1 (questions 1 à 8).", "النصّ الأصلي، الصفحة 1 (الأسئلة من 1 لـ 8)."]),
      official: false,
      statement: XO([
        "<p><i>Translation (the original is in French):</i></p>" +
        "<p><b>AY: 2019-2020 · Section: GL4 · DS - Software Architecture · Date: June 2020 · Duration: 1h · Number of pages: 2 · Course leader: Dr. Lilia Sfaxi · Documents ALLOWED</b></p>" +
        "<p>You have been assigned to a new team in charge of refactoring the architecture of a legacy<sup>1</sup> application. The application is developed following the client-server architecture, and suffers from several problems, notably heaviness, scaling, and the difficulty of adding new features.</p>" +
        "<p>1. What are the three quality attributes to take into consideration first for this application? (1pt)<br>2. For each of these quality attributes, present two possible quality scenarios. (3pts)<br>3. Looking at these three quality attributes, do you have trade-offs to make in terms of architectural decisions? Discuss. (2pts)</p>" +
        "<p>While thinking about the new architecture, all the members of your team immediately thought of modularity.. You are therefore going to try to divide your application into several modules.</p>" +
        "<p>4. What strategy will you use to define the different modules? (2pts)<br>5. Give the advantages and the disadvantages of each of the following architectural decisions: (3pts)<br>(a) Use a very fine granularity to divide the modules.<br>(b) Opt for a small number of modules.<br>(c) Set up a sophisticated middleware to ensure the communication between the different modules.</p>" +
        "<p>You have also been put in charge of redesigning the graphical part so as to obtain a \"usable\" interface.</p>" +
        "<p>6. What is usability? (1pt)</p>" +
        "<p>While trying to respect the (very vague, by the way) principle of usability, you noticed that this property often overlaps with other quality attributes, that is to say that several solutions applied to ensure usability are also used to improve other attributes.</p>" +
        "<p>7. Name at least two quality attributes close to usability, as well as some common solutions (architectural decisions) that are applied to them. (3pts)</p>" +
        "<p>Having a coffee after a hard day with your colleagues, you discussed at length the difficulty of being a software architect. Give your opinion on the following points:</p>" +
        "<p>8. A software architect must be able to get their hands dirty if the developers have difficulties. (1pt)<br>9. Becoming a good architect is just a matter of time and experience. (1pt)<br>10. A software architecture must be complete and well defined before starting the implementation of the application. (1pt)<br>11. It is not recommended to use different architectural styles in the same application. (1pt)<br>12. It is more important to have an application that works rather than a well-designed application. (1pt)</p>" +
        "<p>Good work</p><p><small>1. A legacy application is old or obsolete software.</small></p>",

        "<p><b>AU : 2019-2020 · Section : GL4 · DS - Architecture Logicielle · Date : Juin 2020 · Durée : 1h · Nombre de pages : 2 · Responsable du cours : Dr. Lilia Sfaxi · Documents AUTORISÉS</b></p>" +
        "<p>Vous avez été affecté à une nouvelle équipe chargée du refactoring de l'architecture d'une application legacy<sup>1</sup>. L'application est développée en suivant l'architecture client-serveur, et souffre de plusieurs problèmes, notamment la lourdeur, la mise à l'échelle et la difficulté à rajouter de nouvelles fonctionnalités.</p>" +
        "<p>1. Quels sont les trois attributs de qualité à prendre en considération en priorité pour cette application? (1pt)<br>2. Pour chacun de ces attributs de qualité, présentez deux scénarios de qualité possibles. (3pts)<br>3. En regardant ces trois attributs de qualités, avez-vous des compromis à faire en termes de décisions architecturales? Discuter. (2pts)</p>" +
        "<p>En réfléchissant à la nouvelle architecture, tous les membres de votre équipe ont directement pensé à la modularité.. Vous allez donc essayer de diviser votre application en plusieurs modules.</p>" +
        "<p>4. Quelle est la stratégie que vous allez utiliser pour définir les différents modules? (2pts)<br>5. Donner les avantages et les inconvénients de chacune des décisions architecturales suivantes : (3pts)<br>(a) Utiliser une granularité très fine pour diviser les modules.<br>(b) Opter pour un petit nombre de modules.<br>(c) Mettre en place un middleware sophistiqué pour assurer la commuication entre les différents modules.</p>" +
        "<p>On vous a également chargé de faire la refonte de la partie graphique de façon à obtenir une interface \"utilisable\".</p>" +
        "<p>6. Qu'est-ce que l'utilisabilité? (1pt)</p>" +
        "<p>En voulant respecter le principe (très flou d'ailleurs) d'utilisabilité, vous avez remarqué que cette propriété se chevauche souvent avec d'autres attributs de qualité, c'est à dire que plusieurs solutions qui s'appliquent pour assurer l'utilisabilité sont également utilisées pour améliorer d'autres attributs.</p>" +
        "<p>7. Citer au moins deux attributs de qualité proches de l'utilisabilité, ainsi que quelques solutions (décisions architecturales) en commun qui leur sont appliquées. (3pts)</p>" +
        "<p>En prenant un café après une dure journée avec vos collègues, vous avez discuté longuement de la difficulté d'être un architecte logiciel. Donner votre avis sur les points suivants :</p>" +
        "<p>8. Un architecte logiciel doit pouvoir mettre la main à la pâte si les développeurs ont des difficultés. (1pt)<br>9. Devenir un bon architecte est juste une question de temps et d'expérience. (1pt)<br>10. Une architecture logicielle doit être complète et bien définie avant de commencer l'implémentation de l'application. (1pt)<br>11. Il n'est pas recommandé d'utiliser des styles d'architecture différents dans une même application. (1pt)<br>12. Il est plus important d'avoir une application qui fonctionne plutôt qu'une application bien conçue. (1pt)</p>" +
        "<p>Bon travail</p><p><small>1. Une application héritée (legacy) est un logiciel ancien ou obsolète.</small></p>",

        "<p><i>ترجمة بالتونسي (النصّ الأصلي بالفرنساوي):</i></p>" +
        "<p><b>السنة الجامعية 2019-2020 · القسم GL4 · فرض Architecture Logicielle · التاريخ جوان 2020 · المدّة ساعة · عدد الصفحات 2 · مسؤولة الكورس Dr. Lilia Sfaxi · الوثائق مسموحة</b></p>" +
        "<p>تعيّنت في فريق جديد مكلّف بإعادة هيكلة (refactoring) الهندسة متاع تطبيق قديم (legacy)<sup>1</sup>. التطبيق مبني على هندسة client-serveur، وعندو برشا مشاكل، خاصّة الثقل، التوسّع (scaling)، والصعوبة باش نزيدو وظائف جديدة.</p>" +
        "<p>1. شنوّة هوما الثلاث صفات جودة اللي لازم ناخذوهم بعين الاعتبار بالأولوية في التطبيق هذا؟ (نقطة 1)<br>2. لكل صفة من الصفات هاذي، اعطي زوز سيناريوهات جودة ممكنة. (3 نقاط)<br>3. كي تشوف الثلاث صفات هاذوما، عندك تنازلات (compromis) لازم تعملهم في القرارات المعمارية؟ ناقش. (2 نقاط)</p>" +
        "<p>وانتوما تخمّمو في الهندسة الجديدة، الفريق الكل خمّم طول في الـ modularity.. داكا علاش باش تحاول تقسّم التطبيق متاعك لبرشا modules.</p>" +
        "<p>4. شنوّة هي الاستراتيجية اللي باش تستعملها باش تحدّد الـ modules المختلفة؟ (2 نقاط)<br>5. اعطي الإيجابيات والسلبيات متاع كل قرار معماري من القرارات هاذي: (3 نقاط)<br><bdi dir=\"ltr\">(a)</bdi> نستعملو granularity رقيقة برشا باش نقسّمو الـ modules.<br><bdi dir=\"ltr\">(b)</bdi> نختارو عدد صغير من الـ modules.<br><bdi dir=\"ltr\">(c)</bdi> نحطّو middleware متطوّر باش يضمن التواصل بين الـ modules المختلفة.</p>" +
        "<p>كلّفوك زادة باش تعاود تصميم الجزء الغرافيكي بطريقة نوصلو بيها لواجهة \"قابلة للاستعمال\".</p>" +
        "<p>6. شنوّة هي سهولة الاستعمال (usability)؟ (نقطة 1)</p>" +
        "<p>وانت تحاول تحترم مبدأ سهولة الاستعمال (اللي هو غامض برشا بالمناسبة)، لاحظت اللي الخاصيّة هاذي ياسر مرّات تتقاطع مع صفات جودة أخرى، يعني برشا حلول نستعملوها باش نضمنو سهولة الاستعمال نستعملوها زادة باش نحسّنو صفات أخرى.</p>" +
        "<p>7. اذكر على الأقل زوز صفات جودة قريبة من سهولة الاستعمال، ومعاهم شويّة حلول (قرارات معمارية) مشتركة تتطبّق عليهم. (3 نقاط)</p>" +
        "<p>وانتوما تشربو قهوة بعد نهار صعيب مع زملاءك، حكيتو برشا على صعوبة إنّك تكون معماري برمجيات. اعطي رأيك في النقاط هاذي:</p>" +
        "<p>8. المعماري البرمجي لازم ينجّم يحطّ يدّو في الخدمة كان المطوّرين عندهم صعوبات. (نقطة 1)<br>9. باش تولّي معماري باهي هي برك مسألة وقت وتجربة. (نقطة 1)<br>10. الهندسة البرمجية لازم تكون كاملة ومحدّدة مليح قبل ما نبداو في تنفيذ التطبيق. (نقطة 1)<br>11. موش منصوح بيه نستعملو أساليب هندسة مختلفة في نفس التطبيق. (نقطة 1)<br>12. الأهمّ إنّو يكون عندك تطبيق يخدم أكثر من تطبيق مصمّم مليح. (نقطة 1)</p>" +
        "<p>بالتوفيق</p><p><small>1. التطبيق الموروث (legacy) هو برمجية قديمة ولا فاتها الزمن.</small></p>"
      ]),
      blocks: [
        { t: "figure", src: "assets/img/exams/arch/ds2020_p2.webp", caption: X(["Original statement, page 2 (questions 9 to 12).", "Énoncé original, page 2 (questions 9 à 12).", "النصّ الأصلي، الصفحة 2 (الأسئلة من 9 لـ 12)."]) }
      ],
      hint: X(["Map the 3 symptoms directly: heaviness -> Performance, scaling -> Scalability, adding features -> Modifiability.", "Fais correspondre les 3 symptômes : lourdeur -> Performance, mise à l'échelle -> Scalabilité, ajout de fonctions -> Modifiabilité.", "اربط الأعراض الثلاثة مباشرة: الثقل للأداء، التوسّع للسكالابيليتي، وإضافة الوظائف للقابلية للتعديل."]),
      solution: {
      blocks: [
        {
          t: "p",
          text: { en: "<b>Q1 (1 pt).</b> The statement names three problems; each one gives an attribute:<ul><li>heaviness -> <b>performance</b> (respect of time constraints);</li><li>scaling -> <b>scalability</b> (keep working when the number of users or the data grows);</li><li>difficulty of adding features -> <b>modifiability</b> (maintainability, extensibility).</li></ul>",
            fr: "<b>Q1 (1 pt).</b> L'énoncé cite trois problèmes ; chacun donne un attribut :<ul><li>lourdeur -> <b>performance</b> (respect des contraintes de temps) ;</li><li>mise à l'échelle -> <b>scalabilité</b> (continuer à fonctionner quand le nombre d'utilisateurs ou les données augmentent) ;</li><li>difficulté à rajouter des fonctionnalités -> <b>modifiabilité</b> (maintenabilité, extensibilité).</li></ul>" }
        },
        {
          t: "p",
          text: { en: "<b>Q2 (3 pts).</b> Two scenarios per attribute, each with the 6 elements of the course. The figures are our choices: any realistic measurable figure is accepted.",
            fr: "<b>Q2 (3 pts).</b> Deux scénarios par attribut, chacun avec les 6 éléments du cours. Les chiffres sont nos choix : toute valeur réaliste et mesurable convient." }
        },
        {
          t: "table",
          head: [
            { en: "Attribute", fr: "Attribut" },
            "1. Source",
            "2. Stimulus",
            { en: "3. Artifact", fr: "3. Artefact" },
            { en: "4. Environment", fr: "4. Environnement" },
            { en: "5. Response", fr: "5. Réponse" },
            { en: "6. Measure", fr: "6. Mesure" }
          ],
          rows: [
            [
              "Performance 1",
              { en: "Connected user", fr: "Utilisateur connecté" },
              { en: "Opens the customer list", fr: "Ouvre la liste des clients" },
              { en: "Server and database", fr: "Serveur et base de données" },
              { en: "Normal operation", fr: "Fonctionnement normal" },
              { en: "The page is displayed", fr: "La page est affichée" },
              { en: "95% of requests in less than 2 s", fr: "95 % des requêtes en moins de 2 s" }
            ],
            [
              "Performance 2",
              { en: "Accounting department", fr: "Service comptable" },
              { en: "Starts the monthly report", fr: "Lance le rapport mensuel" },
              { en: "Reporting module", fr: "Module de rapports" },
              { en: "Peak hours", fr: "Heures de pointe" },
              { en: "The report is calculated in the background, the users keep working",
                fr: "Le rapport est calculé en arrière-plan, les utilisateurs continuent à travailler" },
              { en: "Report in less than 5 min; other requests slowed by less than 10%",
                fr: "Rapport en moins de 5 min ; autres requêtes ralenties de moins de 10 %" }
            ],
            [
              { en: "Scalability 1", fr: "Scalabilité 1" },
              { en: "Users", fr: "Utilisateurs" },
              { en: "Go from 200 to 2,000 simultaneous connections", fr: "Passent de 200 à 2 000 connexions simultanées" },
              { en: "Application server", fr: "Serveur d'application" },
              { en: "Overload", fr: "Surcharge" },
              { en: "New instances are added behind a load balancer", fr: "De nouvelles instances sont ajoutées derrière un répartiteur de charge" },
              { en: "Ready in less than 2 min, no request lost", fr: "Prêtes en moins de 2 min, aucune requête perdue" }
            ],
            [
              { en: "Scalability 2", fr: "Scalabilité 2" },
              { en: "Company activity", fr: "Activité de l'entreprise" },
              { en: "The volume of data is multiplied by 10", fr: "Le volume de données est multiplié par 10" },
              { en: "Database", fr: "Base de données" },
              { en: "Normal operation", fr: "Fonctionnement normal" },
              { en: "Data is partitioned, old data archived", fr: "Les données sont partitionnées, les anciennes archivées" },
              { en: "Response time increases by less than 20%", fr: "Le temps de réponse augmente de moins de 20 %" }
            ],
            [
              { en: "Modifiability 1", fr: "Modifiabilité 1" },
              { en: "Developer", fr: "Développeur" },
              { en: "Must add an online payment feature", fr: "Doit ajouter le paiement en ligne" },
              { en: "Source code", fr: "Code source" },
              { en: "Development", fr: "Développement" },
              { en: "The feature is added in a new module, tested and deployed", fr: "La fonctionnalité est ajoutée dans un nouveau module, testée et déployée" },
              { en: "Less than 5 days, no other module modified", fr: "Moins de 5 jours, aucun autre module modifié" }
            ],
            [
              { en: "Modifiability 2", fr: "Modifiabilité 2" },
              { en: "Operations team", fr: "Équipe d'exploitation" },
              { en: "Changes the database system", fr: "Change de SGBD" },
              { en: "Data access module", fr: "Module d'accès aux données" },
              { en: "Maintenance", fr: "Maintenance" },
              { en: "Only the data access module is rewritten", fr: "Seul le module d'accès aux données est réécrit" },
              { en: "1 module modified, less than 10 days, no functional regression", fr: "1 module modifié, moins de 10 jours, aucune régression fonctionnelle" }
            ]
          ]
        },
        {
          t: "p",
          text: { en: "<b>Q3 (2 pts).</b> Yes: these attributes conflict.<ul><li><b>Modifiability against performance:</b> modules, interfaces and intermediaries make changes local, but each crossed layer or network call adds time.</li><li><b>Scalability against performance of one request:</b> several servers absorb more users, but a request crosses a load balancer and distributed data; a single machine with everything in memory is faster for one user.</li><li><b>Scalability against modifiability:</b> replicating and partitioning data makes consistency and changes harder; on the other hand, independent modules can be scaled separately, so the two also help each other.</li></ul>There is no architecture that is best for everything: we give priorities (here modifiability and scalability first, because the application no longer evolves), then measure performance and add a cache or a direct call only on the paths that are too slow.",
            fr: "<b>Q3 (2 pts).</b> Oui, ces attributs sont en conflit.<ul><li><b>Modifiabilité contre performance :</b> modules, interfaces et intermédiaires rendent les changements locaux, mais chaque couche ou appel réseau traversé ajoute du temps.</li><li><b>Scalabilité contre performance d'une requête :</b> plusieurs serveurs absorbent plus d'utilisateurs, mais une requête traverse un répartiteur et des données distribuées ; une seule machine avec tout en mémoire est plus rapide pour un seul utilisateur.</li><li><b>Scalabilité contre modifiabilité :</b> répliquer et partitionner les données complique la cohérence et les changements ; en revanche des modules indépendants se mettent à l'échelle séparément, donc les deux s'aident aussi.</li></ul>Aucune architecture n'est la meilleure en tout : on fixe des priorités (ici modifiabilité et scalabilité d'abord, car l'application n'évolue plus), puis on mesure la performance et on ajoute un cache ou un appel direct seulement sur les chemins trop lents." }
        },
        {
          t: "p",
          text: { en: "<b>Q4 (2 pts).</b> Divide <b>by business capability</b> (customers, orders, invoicing, stock), not by technical layer: a request for change usually concerns one business capability, so it touches one module. Rules: group what changes together (strong cohesion), publish an interface and hide the inside (weak coupling), let each module own its data, forbid cycles. As the application is a legacy one, extract the modules one by one, starting with the one that changes most, and keep the old application running.",
            fr: "<b>Q4 (2 pts).</b> Découper <b>par capacité métier</b> (clients, commandes, facturation, stock), et non par couche technique : une demande d'évolution porte en général sur une capacité métier et ne touche donc qu'un module. Règles : regrouper ce qui change ensemble (forte cohésion), publier une interface et cacher l'intérieur (faible couplage), donner à chaque module ses propres données, interdire les cycles. Comme l'application est héritée, extraire les modules un par un, en commençant par celui qui change le plus, et garder l'ancienne application en service." }
        },
        { t: "p", text: { en: "<b>Q5 (3 pts).</b>", fr: "<b>Q5 (3 pts).</b>" } },
        {
          t: "table",
          head: [
            { en: "Decision", fr: "Décision" },
            { en: "Advantages", fr: "Avantages" },
            { en: "Disadvantages", fr: "Inconvénients" }
          ],
          rows: [
            [
              { en: "(a) Very fine granularity", fr: "(a) Granularité très fine" },
              { en: "Small modules that are easy to understand; one can be changed, deployed or scaled alone; reuse",
                fr: "Petits modules faciles à comprendre ; on modifie, déploie ou met à l'échelle un seul module ; réutilisation" },
              { en: "Many exchanges (slower), many dependencies, testing and debugging of the whole are difficult, high operating cost",
                fr: "Beaucoup d'échanges (plus lent), beaucoup de dépendances, test et débogage de l'ensemble difficiles, exploitation coûteuse" }
            ],
            [
              { en: "(b) Small number of modules", fr: "(b) Petit nombre de modules" },
              { en: "Simple to deploy and test, fast internal calls, simple transactions",
                fr: "Déploiement et tests simples, appels internes rapides, transactions simples" },
              { en: "Large modules with several responsibilities; a change makes us retest everything; the whole block must be scaled",
                fr: "Gros modules à plusieurs responsabilités ; un changement oblige à tout retester ; il faut mettre à l'échelle tout le bloc" }
            ],
            [
              { en: "(c) Sophisticated middleware", fr: "(c) Middleware sophistiqué" },
              { en: "Modules do not know each other; routing, format conversion, security and logs in one place",
                fr: "Les modules ne se connaissent pas ; routage, conversion de formats, sécurité et journaux au même endroit" },
              { en: "Single point of failure and bottleneck; added latency; business logic hides in it (the ESB case); dependence on the vendor and rare skills",
                fr: "Point de défaillance unique et goulot ; latence ajoutée ; la logique métier s'y cache (cas de l'ESB) ; dépendance à l'éditeur et compétences rares" }
            ]
          ]
        },
        {
          t: "p",
          text: { en: "<b>Q6 (1 pt).</b> Usability is the efficiency of the users with the system and the ease of learning it: a user reaches the goal quickly, with few errors, and can correct them.",
            fr: "<b>Q6 (1 pt).</b> L'utilisabilité est l'efficacité des utilisateurs avec le système et sa facilité d'apprentissage : l'utilisateur atteint son but vite, avec peu d'erreurs, et peut les corriger." }
        },
        {
          t: "p",
          text: { en: "<b>Q7 (3 pts).</b><ul><li><b>Performance:</b> a slow interface is not usable. Common solutions: cache, asynchronous processing with a progress bar, loading in pages.</li><li><b>Modifiability:</b> interfaces change often after user tests. Common solution: separate the interface from the business logic (MVC family).</li><li><b>Reliability / availability:</b> the user must not lose work. Common solutions: undo, automatic saving, clear error messages, retry.</li><li><b>Security</b> is close too, but often in conflict: a single sign-on helps both, while a password at each step reduces usability.</li></ul>",
            fr: "<b>Q7 (3 pts).</b><ul><li><b>Performance :</b> une interface lente n'est pas utilisable. Solutions communes : cache, traitement asynchrone avec barre de progression, chargement par pages.</li><li><b>Modifiabilité :</b> l'interface change souvent après les tests utilisateurs. Solution commune : séparer l'interface de la logique métier (famille MVC).</li><li><b>Fiabilité / disponibilité :</b> l'utilisateur ne doit pas perdre son travail. Solutions communes : annuler (undo), sauvegarde automatique, messages d'erreur clairs, nouvelle tentative.</li><li><b>Sécurité :</b> proche aussi, mais souvent en conflit : l'authentification unique aide les deux, alors qu'un mot de passe à chaque étape réduit l'utilisabilité.</li></ul>" }
        },
        {
          t: "p",
          text: { en: "<b>Q8 to Q12 (1 pt each).</b> These are opinions: the marks go to the argument.<ul><li><b>Q8. Rather agree.</b> The architect validates choices with proofs of concept and supervises the teams, so must be able to code and unblock them. But it must not become the main job: the architect keeps the overall view.</li><li><b>Q9. Disagree.</b> Experience is necessary but not sufficient: the role also needs method (quality scenarios, comparison of alternatives), communication and negotiation between business and technique, and continuous learning.</li><li><b>Q10. Disagree.</b> The structuring decisions, expensive to change, must be taken early; the rest is refined with the implementation. A complete definition before any code is long and is wrong as soon as the needs change.</li><li><b>Q11. Disagree.</b> Each style favours some attributes, so different parts can need different styles: for example a client-server application whose server is layered, with events for notifications. The condition is to keep the mix limited and documented.</li><li><b>Q12. Both, with a nuance.</b> An application that does not work has no value; but a badly designed one works today and becomes rigid and costly tomorrow, which is exactly the case of the legacy application here. For a prototype, working first is reasonable; for a product that lasts, design is part of working.</li></ul>",
            fr: "<b>Q8 à Q12 (1 pt chacune).</b> Ce sont des avis : c'est l'argument qui est noté.<ul><li><b>Q8. Plutôt d'accord.</b> L'architecte valide ses choix par des preuves de concept et encadre les équipes ; il doit donc savoir coder et les débloquer. Mais cela ne doit pas devenir son activité principale : il garde la vision globale.</li><li><b>Q9. Pas d'accord.</b> L'expérience est nécessaire mais pas suffisante : il faut aussi de la méthode (scénarios de qualité, comparaison d'alternatives), de la communication et de la négociation entre métier et technique, et un apprentissage continu.</li><li><b>Q10. Pas d'accord.</b> Les décisions structurantes, coûteuses à changer, se prennent tôt ; le reste s'affine avec l'implémentation. Une définition complète avant tout code est longue et devient fausse dès que les besoins changent.</li><li><b>Q11. Pas d'accord.</b> Chaque style favorise certains attributs ; des parties différentes peuvent demander des styles différents : par exemple une application client-serveur dont le serveur est en couches, avec des événements pour les notifications. Condition : garder un mélange limité et documenté.</li><li><b>Q12. Les deux, avec nuance.</b> Une application qui ne fonctionne pas n'a pas de valeur ; mais une application mal conçue fonctionne aujourd'hui et devient rigide et coûteuse demain, ce qui est exactement le cas de l'application héritée ici. Pour un prototype, faire fonctionner d'abord est raisonnable ; pour un produit durable, la conception fait partie du fonctionnement.</li></ul>" }
        },
        {
          t: "p",
          text: { en: "<i><b>Source:</b> Leçon 1-2 Attributs Qualité, slides 18 (maintainability), 21 (scalability), 25 (performance), 27 (usability), 40-41 (6-element scenario), 47-49 (no best architecture, conflicts); Leçon 3-1 Tactics, slides 7, 16 and 24; cours-Microservices, slides 8, 9 and 12 (cost of remote calls, smart endpoints and ESB); Résumé_DS.pdf, page 29 (tasks of the architect). Q8 to Q12 are personal arguments built on these pages.</i>",
            fr: "<i><b>Source :</b> Leçon 1-2 Attributs Qualité, diapositives 18 (maintenabilité), 21 (scalabilité), 25 (performance), 27 (utilisabilité), 40-41 (scénario à 6 éléments), 47-49 (pas d'architecture idéale, conflits) ; Leçon 3-1 Tactics, diapositives 7, 16 et 24 ; cours-Microservices, diapositives 8, 9 et 12 (coût des appels distants, smart endpoints et ESB) ; Résumé_DS.pdf, page 29 (tâches de l'architecte). Q8 à Q12 sont des arguments personnels appuyés sur ces pages.</i>" }
        }
      ]
    }
    }
  ]);

  /* ---------- p07 practice DS: March 2021 ---------- */
  pg("p07", ["Practice DS (GL4 Architecture Logicielle, Dr. Lilia Sfaxi, March 2021)", "DS d'entraînement (GL4 Architecture Logicielle, Dr. Lilia Sfaxi, mars 2021)", "فرض للتمرين (GL4 Architecture Logicielle، Dr. Lilia Sfaxi، مارس 2021)"], [
    DSNOTE(["GL4, March 2021", "GL4, mars 2021", "GL4، مارس 2021"]),
    {
      t: "exercise",
      title: X(["Practice DS (GL4 Architecture Logicielle, Dr. Lilia Sfaxi, March 2021)", "DS d'entraînement (GL4 Architecture Logicielle, Dr. Lilia Sfaxi, mars 2021)", "فرض للتمرين (GL4 Architecture Logicielle، Dr. Lilia Sfaxi، مارس 2021)"]),
      source: "DS Architecture Logicielle · GL4 INSAT, Mars 2021 (Dr. Lilia Sfaxi) · entraînement, archive RT5",
      points: "20 pts",
      scan: "assets/img/exams/arch/ds2021_ex1.webp",
      scanCaption: X(["Original statement, page 1 (Exercise I).", "Énoncé original, page 1 (Exercice I).", "النصّ الأصلي، الصفحة 1 (التمرين الأوّل)."]),
      official: false,
      statement: XO([
        "<p><i>Translation (the original is in French; the quoted passages are in English in the original and are kept exactly):</i></p>" +
        "<p><b>AY: 2020-2021 · Section: GL4 · DS - Software Architecture · Date: March 2021 · Duration: 1h30 · Number of pages: 3 · Course leader: Dr. Lilia Sfaxi · Documents ALLOWED</b></p>" +
        "<h4>1 Exercise I: Non-functional attributes [10 pts]</h4>" +
        "<p>In its article <i>Non-functional Requirements: Examples, Types, How to Approach</i><sup>1</sup>, the company Alexsoft advocates the importance of taking non-functional requirements into consideration to define the architecture of an application. They begin their article as follows:</p>" +
        "<blockquote>Imagine you're buying a motorcycle. What features do you have in mind? Do you expect it to travel at high speed of 170 miles per hour and not to fall apart? Can you attach a sidecar to it or expand luggage space by attaching a pull-behind trailer? And let's not forget about security systems. While these requirements don't directly describe the vehicle's primary function – delivering a person from point A to point B – they are still important to satisfy your needs as the driver.<br><i>Non-functional Requirements: Examples, Types, How to Approach</i></blockquote>" +
        "<p>1. Why is it difficult for developers to take non-functional requirements into consideration in an application?</p>" +
        "<p>In the article, several non-functional requirements are considered as groups because, I quote: <i>the approaches to documenting these requirements overlap and some can't be estimated without the other ones.</i></p>" +
        "<p>The groups considered are the following:<br>G1. Performance and scalability<br>G2. Portability and compatibility<br>G3. Reliability, Availability and Maintainability</p>" +
        "<p>2. Choose one of these groups, and define:<br>- The definition of each of these terms.<br>- The points in common and the points of conflict between them.<br>- Advice on how to approach them.<br>- A scenario for each of them.</p>" +
        "<p><small>1. https://www.altexsoft.com/blog/non-functional-requirements/</small></p>" +
        "<h4>2 Exercise II: Big Data principles [10 pts]</h4>" +
        "<p>An architecture pattern is a description of a set of predefined subsystems and their responsibilities. A model also describes rules and guidelines to organize the relationships between the subsystems.</p>" +
        "<p>Below is the presentation of the Master-Worker pattern, a widely used design pattern.<br>The objective in this part is to:<br>1. Find the non-functional requirements ensured by this pattern.<br>2. List the non-functional requirements that will be degraded by using this pattern.<br>3. Think of an execution scenario to test one of the properties defined in (2).<br>4. Propose architectural tactics that are implemented thanks to this pattern.</p>" +
        "<p>Figure 1 – Master-Worker Architecture (see the scan below)</p>" +
        "<blockquote><b>Master-Worker Pattern</b> The Master-Worker pattern (figure 1) supports fault tolerance and parallel computation. The master component distributes the work among identical worker components and computes a final result from the results the workers return. Figure 2 shows a sequence diagram of a master distributing work between workers. The Master-Worker pattern is applied, for instance, in process control, in embedded systems, in large-scale parallel computations and in fault-tolerant systems<br><i>Architectural patterns - Open Universiteit</i></blockquote>" +
        "<p>Figure 2 – Sequence Diagram (see the scan below)</p>" +
        "<blockquote><b>Examples</b> One application area for the Master-Worker pattern is fault tolerance: the master delegates the job to be done to several workers, receives their results and applies a strategy to decide which result to return to the client. One possible strategy is to choose the result from the first worker that terminates. Another strategy is to choose the result that the majority of workers have computed. This is fail-proof as far as the workers are concerned (the master can provide a valid result as long as not all workers fail), but not with respect to the master. Failure of workers may be detected by the master using timeouts. Failure of the master means the system as a whole fails. Another application area is parallel computing: the master divides a complex task into a number of identical subtasks. Matrix computation is an example of this: each row in the product matrix can be computed by a separate slave. A third application area is that of computational accuracy. The execution of a service is delegated to different workers, with at least three different implementations. The master waits for the results and then applies a strategy for choosing the best result (the average, for instance, or the majority).<br><i>Architectural patterns - Open Universiteit</i></blockquote>" +
        "<blockquote><b>Issues in the Master-Worker pattern</b> The Master-Worker pattern is an example of the divide-and-conquer principle. In this pattern, the aspect of coordination is separated from the actual work: concerns are separated. The workers are isolated: there is no shared state. They operate in parallel. The latency in the master-worker communication can be an issue, for instance in real-time systems: master and workers live in different processes. The pattern can only be applied to a problem that is decomposable.<br><i>Architectural patterns - Open Universiteit</i></blockquote>" +
        "<p>Good work</p>",

        "<p><b>AU : 2020-2021 · Section : GL4 · DS - Architecture Logicielle · Date : Mars 2021 · Durée : 1h30 · Nombre de pages : 3 · Responsable du cours : Dr. Lilia Sfaxi · Documents AUTORISÉS</b></p>" +
        "<h4>1 Exercice I : Attributs non fonctionnels [10 pts]</h4>" +
        "<p>Dans son article <i>Non-functional Requirements : Examples, Types, How to Approach</i><sup>1</sup>, l'entreprise Alexsoft prône l'importance de prendre en considération les besoins non fonctionnels pour définir l'architecture d'une application. Ils commencent leur article comme suit :</p>" +
        "<blockquote>Imagine you're buying a motorcycle. What features do you have in mind? Do you expect it to travel at high speed of 170 miles per hour and not to fall apart? Can you attach a sidecar to it or expand luggage space by attaching a pull-behind trailer? And let's not forget about security systems. While these requirements don't directly describe the vehicle's primary function – delivering a person from point A to point B – they are still important to satisfy your needs as the driver.<br><i>Non-functional Requirements : Examples, Types, How to Approach</i></blockquote>" +
        "<p>1. Pourquoi est-ce difficile pour les développeurs de prendre en considération les besoins non fonctionnels dans une application?</p>" +
        "<p>Dans l'article, plusieurs besoins non fonctionnels sont considérés de façon groupée, car, je cite : <i>the approaches to documenting these requirements overlap and some can't be estimated without the other ones.</i></p>" +
        "<p>Les groupes considérés sont les suivants :<br>G1. Performance et scalabilité<br>G2. Portabilité et compatibilité<br>G3. Fiabilité, Disponibilité et Maintenabilité</p>" +
        "<p>2. Choisir l'un de ces groupes, et définir :<br>- La définition de chacun de ces termes.<br>- Les points en commun et les points de conflit entre eux.<br>- Des conseils sur comment les approcher.<br>- Un scénario pour chacun d'entre eux.</p>" +
        "<p><small>1. https://www.altexsoft.com/blog/non-functional-requirements/</small></p>" +
        "<h4>2 Exercice II : Principes du Big Data [10 pts]</h4>" +
        "<p>Un patron d'architecture est une description d'un ensemble de sous-systèmes prédéfinis et de leurs responsabilités. Un modèle décrit également des règles et des directives pour organiser les relations entre les sous-systèmes.</p>" +
        "<p>Voici ci-après la présentation du patron Master-Worker, un patron de conception très utilisé.<br>L'objectif dans cette partie est de :<br>1. Trouver les besoins non fonctionnels assurés par ce patron.<br>2. Lister les besoins non fonctionnels qui seront dégradés en utilisant ce patron.<br>3. Réfléchir à un scénario d'exécution pour tester l'une des propriétés définies dans (2).<br>4. Proposer des tactiques architecturales qui sont implémentées grâce à ce patron.</p>" +
        "<p>Figure 1 – Master-Worker Architecture (voir le scan ci-dessous)</p>" +
        "<blockquote><b>Master-Worker Pattern</b> The Master-Worker pattern (figure 1) supports fault tolerance and parallel computation. The master component distributes the work among identical worker components and computes a final result from the results the workers return. Figure 2 shows a sequence diagram of a master distributing work between workers. The Master-Worker pattern is applied, for instance, in process control, in embedded systems, in large-scale parallel computations and in fault-tolerant systems<br><i>Architectural patterns - Open Universiteit</i></blockquote>" +
        "<p>Figure 2 – Sequence Diagram (voir le scan ci-dessous)</p>" +
        "<blockquote><b>Examples</b> One application area for the Master-Worker pattern is fault tolerance : the master delegates the job to be done to several workers, receives their results and applies a strategy to decide which result to return to the client. One possible strategy is to choose the result from the first worker that terminates. Another strategy is to choose the result that the majority of workers have computed. This is fail-proof as far as the workers are concerned (the master can provide a valid result as long as not all workers fail), but not with respect to the master. Failure of workers may be detected by the master using timeouts. Failure of the master means the system as a whole fails. Another application area is parallel computing : the master divides a complex task into a number of identical subtasks. Matrix computation is an example of this : each row in the product matrix can be computed by a separate slave. A third application area is that of computational accuracy. The execution of a service is delegated to different workers, with at least three different implementations. The master waits for the results and then applies a strategy for choosing the best result (the average, for instance, or the majority).<br><i>Architectural patterns - Open Universiteit</i></blockquote>" +
        "<blockquote><b>Issues in the Master-Worker pattern</b> The Master-Worker pattern is an example of the divide-and-conquer principle. In this pattern, the aspect of coordination is separated from the actual work : concerns are separated. The workers are isolated : there is no shared state. They operate in parallel. The latency in the master-worker communication can be an issue, for instance in real-time systems : master and workers live in different processes. The pattern can only be applied to a problem that is decomposable.<br><i>Architectural patterns - Open Universiteit</i></blockquote>" +
        "<p>Bon travail</p>",

        "<p><i>ترجمة بالتونسي (النصّ الأصلي بالفرنساوي، والمقاطع المقتبسة بالأنڨليزي في الأصل):</i></p>" +
        "<p><b>السنة الجامعية 2020-2021 · القسم GL4 · فرض Architecture Logicielle · التاريخ مارس 2021 · المدّة ساعة ونصف · عدد الصفحات 3 · مسؤولة الكورس Dr. Lilia Sfaxi · الوثائق مسموحة</b></p>" +
        "<h4>التمرين الأوّل: الصفات غير الوظيفية (10 نقاط)</h4>" +
        "<p>في المقال متاعها Non-functional Requirements: Examples, Types, How to Approach<sup>1</sup>، الشركة Alexsoft تدافع على أهميّة إنّنا ناخذو بعين الاعتبار المتطلّبات غير الوظيفية باش نحدّدو الهندسة متاع تطبيق. يبداو المقال متاعهم هكّا:</p>" +
        "<blockquote>تخيّل روحك شاري موتور. شنوّة الخاصيّات اللي في بالك؟ تستنّاه يمشي بسرعة كبيرة 170 ميل في الساعة وما يتفكّكش؟ تنجّم تركّبلو sidecar ولا تكبّر بلاصة الدبش بكرّوسة تتجرّ من التالي؟ وما ننساوش أنظمة الأمان. حتّى كان المتطلّبات هاذي ما توصفش مباشرة الوظيفة الأساسية متاع العربة (توصيل شخص من نقطة A لنقطة B)، تبقى مهمّة باش ترضي حاجياتك كسائق.</blockquote>" +
        "<p>1. علاش صعيب على المطوّرين باش ياخذو بعين الاعتبار المتطلّبات غير الوظيفية في تطبيق؟</p>" +
        "<p>في المقال، برشا متطلّبات غير وظيفية يتحسبو في مجموعات، خاطر، ونقتبس: الطرق متاع توثيق المتطلّبات هاذي تتداخل، وفيهم اللي ما ينجّموش يتقدّرو من غير الأخرين.</p>" +
        "<p>المجموعات المعنية هوما:<br>G1. الأداء والقابلية للتوسّع (Performance and Scalability)<br>G2. قابلية النقل والتوافق (Portability and Compatibility)<br>G3. الموثوقية، التوفّر وقابلية الصيانة (Reliability, Availability, Maintainability)</p>" +
        "<p>2. اختار مجموعة وحدة من المجموعات هاذي، وحدّد:<br>- التعريف متاع كل مصطلح.<br>- النقاط المشتركة ونقاط التعارض بيناتهم.<br>- نصائح على كيفاش نتعاملو معاهم.<br>- سيناريو لكل واحد فيهم.</p>" +
        "<p><small>1. <bdi dir=\"ltr\">https://www.altexsoft.com/blog/non-functional-requirements/</bdi></small></p>" +
        "<h4>التمرين الثاني: مبادئ الـ Big Data (10 نقاط)</h4>" +
        "<p>النمط المعماري هو وصف لمجموعة أنظمة فرعية محدّدة مسبقا ومسؤولياتها. النموذج يوصف زادة قواعد وتوجيهات باش ننظّمو العلاقات بين الأنظمة الفرعية.</p>" +
        "<p>هوني تلقى تقديم النمط Master-Worker، نمط تصميم مستعمل برشا.<br>الهدف في الجزء هذا هو:<br>1. نلقاو المتطلّبات غير الوظيفية اللي يضمنها النمط هذا.<br>2. نعدّدو المتطلّبات غير الوظيفية اللي باش تتدهور كي نستعملو النمط هذا.<br>3. نخمّمو في سيناريو تنفيذ باش نختبرو وحدة من الخاصيّات المذكورة في (2).<br>4. نقترحو تكتيكات معمارية تتطبّق بفضل النمط هذا.</p>" +
        "<p>الشكل 1: Master-Worker Architecture (شوف الصورة لوطة)</p>" +
        "<blockquote>نمط Master-Worker: النمط هذا (الشكل 1) يدعم التسامح مع الأعطال (fault tolerance) والحساب المتوازي. المكوّن master يوزّع الخدمة على مكوّنات worker متشابهة ويحسب نتيجة نهائية من النتائج اللي يرجّعوها الـ workers. الشكل 2 يورّي sequence diagram متاع master يوزّع الخدمة بين الـ workers. النمط هذا يتطبّق مثلا في التحكّم في العمليات، في الأنظمة المدمجة، في الحسابات المتوازية الكبيرة وفي الأنظمة المتسامحة مع الأعطال. (المصدر: Architectural patterns - Open Universiteit)</blockquote>" +
        "<p>الشكل 2: Sequence Diagram (شوف الصورة لوطة)</p>" +
        "<blockquote>أمثلة: مجال تطبيق أوّل هو التسامح مع الأعطال: الـ master يعطي الخدمة لبرشا workers، يستقبل النتائج متاعهم ويطبّق استراتيجية باش يقرّر شنوّة النتيجة اللي يرجّعها للـ client. استراتيجية ممكنة: ناخذو نتيجة أوّل worker يكمّل. استراتيجية أخرى: ناخذو النتيجة اللي حسبتها أغلبية الـ workers. هذا يصمد قدّام أعطال الـ workers (الـ master ينجّم يعطي نتيجة صحيحة ما دام موش الـ workers الكل طاحو)، أمّا موش قدّام عطل الـ master. الـ master ينجّم يكشف عطل الـ workers بالـ timeouts. عطل الـ master معناه النظام الكل يطيح. مجال ثاني هو الحساب المتوازي: الـ master يقسّم مهمّة معقّدة لعدد من المهام الفرعية المتشابهة. حساب المصفوفات مثال على هذا: كل سطر في مصفوفة الجداء ينجّم يحسبو slave وحدو. مجال ثالث هو دقّة الحساب: تنفيذ خدمة يتعطى لـ workers مختلفين، بثلاث implementations مختلفة على الأقل. الـ master يستنّى النتائج وبعد يطبّق استراتيجية باش يختار أحسن نتيجة (المعدّل مثلا، ولا الأغلبية). (المصدر: Architectural patterns - Open Universiteit)</blockquote>" +
        "<blockquote>مشاكل نمط Master-Worker: النمط هذا مثال على مبدأ divide-and-conquer. في النمط هذا، جانب التنسيق مفصول على الخدمة الحقيقية: الاهتمامات مفصولة. الـ workers معزولين: ما فمّاش حالة مشتركة. يخدمو بالتوازي. التأخير في التواصل بين الـ master والـ workers ينجّم يكون مشكلة، مثلا في الأنظمة متاع الزمن الحقيقي: الـ master والـ workers عايشين في processus مختلفة. النمط ما يتطبّقش كان على مشكلة قابلة للتقسيم. (المصدر: Architectural patterns - Open Universiteit)</blockquote>" +
        "<p>بالتوفيق</p>"
      ]),
      blocks: [
        { t: "figure", src: "assets/img/exams/arch/ds2021_ex2a.webp", caption: X(["Original statement, page 2 (Exercise II, Figure 1 and Figure 2).", "Énoncé original, page 2 (Exercice II, Figure 1 et Figure 2).", "النصّ الأصلي، الصفحة 2 (التمرين الثاني، الشكل 1 والشكل 2)."]) },
        { t: "figure", src: "assets/img/exams/arch/ds2021_ex2b.webp", caption: X(["Original statement, page 3 (Examples and Issues of the Master-Worker pattern).", "Énoncé original, page 3 (Examples et Issues du patron Master-Worker).", "النصّ الأصلي، الصفحة 3 (أمثلة ومشاكل نمط Master-Worker)."]) }
      ],
      hint: X(["For G1: Performance = speed for a given load; Scalability = keeping that speed as load grows. For Master-Worker: check the Master SPOF and communication latency!", "Pour G1 : Performance = vitesse à charge donnée ; Scalabilité = maintenir cette vitesse quand la charge augmente. Pour Master-Worker : attention au Master SPOF et à la latence !", "في المجموعة الأولى: الأداء هو السرعة لحمل معيّن، والتوسّع هو الحفاظ عليها كي يكبر الحمل. وفي Master-Worker ردّ بالك من نقطة الفشل الوحيدة في الـ Master."]),
      solution: {
      blocks: [
        {
          t: "p",
          text: { en: "<b>Exercise I, question 1.</b> Because they are:<ul><li><b>less visible:</b> the customer describes functions, and non-functional needs seem less important and cannot be \"seen\" in a demonstration, so they are the first abandoned when time is short;</li><li><b>vague:</b> \"fast\" or \"secure\" cannot be tested until a measure is given;</li><li><b>spread over the whole system:</b> no single class owns performance or security;</li><li><b>contradictory:</b> improving one degrades another, so a choice must be made;</li><li><b>verified late:</b> real load and real failures only appear near production, when changing the architecture is expensive.</li></ul>",
            fr: "<b>Exercice I, question 1.</b> Parce qu'ils sont :<ul><li><b>peu visibles :</b> le client décrit des fonctions ; les besoins non fonctionnels semblent moins importants et ne se « voient » pas en démonstration, donc ce sont les premiers abandonnés quand le temps manque ;</li><li><b>vagues :</b> « rapide » ou « sécurisé » ne se teste pas tant qu'aucune mesure n'est donnée ;</li><li><b>répartis dans tout le système :</b> aucune classe ne porte seule la performance ou la sécurité ;</li><li><b>contradictoires :</b> améliorer l'un dégrade l'autre, il faut donc arbitrer ;</li><li><b>vérifiés tard :</b> la vraie charge et les vraies pannes n'apparaissent que près de la production, quand changer l'architecture coûte cher.</li></ul>" }
        },
        {
          t: "p",
          text: { en: "<b>Question 2, group G1 (performance and scalability).</b><br><b>Definitions.</b> Performance: respect of the time constraints of the software (response time, throughput) for a given load. Scalability: ability to manage a wide variety of sizes of the system, for example 5 or 5,000 users, while keeping the required performance.<br><b>In common.</b> Both concern the use of resources, are measured with load tests, and depend on each other: scalability is measured by the load up to which performance stays acceptable.<br><b>In conflict.</b> Distributing the work over several machines raises the total capacity but adds network calls and synchronisation to each request; optimising one machine (session and data in local memory) makes requests fast but prevents adding a second machine.",
            fr: "<b>Question 2, groupe G1 (performance et scalabilité).</b><br><b>Définitions.</b> Performance : respect des contraintes temporelles du logiciel (temps de réponse, débit) pour une charge donnée. Scalabilité : capacité à gérer une large variété de tailles de système, par exemple 5 ou 5 000 utilisateurs, en gardant la performance demandée.<br><b>En commun.</b> Les deux portent sur l'usage des ressources, se mesurent par des tests de charge et dépendent l'une de l'autre : la scalabilité se mesure par la charge jusqu'à laquelle la performance reste acceptable.<br><b>En conflit.</b> Répartir le travail sur plusieurs machines augmente la capacité totale mais ajoute des appels réseau et de la synchronisation à chaque requête ; optimiser une seule machine (session et données en mémoire locale) rend les requêtes rapides mais empêche d'en ajouter une deuxième." }
        },
        {
          t: "p",
          text: { en: "<b>Advice.</b> Give figures from the start (users today, expected growth, target response time), and state how they are measured; identify the tasks that are really time-sensitive; keep the servers stateless; put a cache on frequent reads and process long work asynchronously; test under load regularly.<br><b>Scenarios.</b>",
            fr: "<b>Conseils.</b> Donner des chiffres dès le départ (utilisateurs actuels, croissance prévue, temps de réponse visé) et dire comment on les mesure ; repérer les tâches vraiment sensibles au temps ; garder des serveurs sans état ; mettre un cache sur les lectures fréquentes et traiter les travaux longs en asynchrone ; tester régulièrement en charge.<br><b>Scénarios.</b>" }
        },
        {
          t: "table",
          head: [
            { en: "Attribute", fr: "Attribut" },
            "1. Source",
            "2. Stimulus",
            { en: "3. Artifact", fr: "3. Artefact" },
            { en: "4. Environment", fr: "4. Environnement" },
            { en: "5. Response", fr: "5. Réponse" },
            { en: "6. Measure", fr: "6. Mesure" }
          ],
          rows: [
            [
              "Performance",
              { en: "500 users", fr: "500 utilisateurs" },
              { en: "Send a search", fr: "Envoient une recherche" },
              { en: "Search API", fr: "API de recherche" },
              { en: "Normal operation", fr: "Fonctionnement normal" },
              { en: "The results are returned", fr: "Les résultats sont renvoyés" },
              { en: "95% in less than 300 ms", fr: "95 % en moins de 300 ms" }
            ],
            [
              { en: "Scalability", fr: "Scalabilité" },
              { en: "Marketing campaign", fr: "Campagne marketing" },
              { en: "Users go from 1,000 to 10,000 in 10 min", fr: "Les utilisateurs passent de 1 000 à 10 000 en 10 min" },
              { en: "Application servers", fr: "Serveurs d'application" },
              { en: "Overload", fr: "Surcharge" },
              { en: "Instances are added automatically", fr: "Des instances sont ajoutées automatiquement" },
              { en: "95% in less than 500 ms, less than 0.1% errors", fr: "95 % en moins de 500 ms, moins de 0,1 % d'erreurs" }
            ]
          ]
        },
        {
          t: "p",
          text: { en: "<b>If G3 is chosen.</b> Reliability: probability of working without failure during a period. Availability: probability that the system can be used at a given time. Maintainability: ease (and time) of repairing or changing it. In common: a system repaired quickly is more available. In conflict: redundancy improves availability but adds parts to maintain, and a stop for maintenance reduces availability.<br><b>If G2 is chosen.</b> Portability: the software works in several environments. Compatibility: it coexists and exchanges with other systems in the same environment. In conflict: being compatible with one specific system can tie us to its environment.",
            fr: "<b>Si l'on choisit G3.</b> Fiabilité : probabilité de fonctionner sans panne pendant une période. Disponibilité : probabilité que le système soit utilisable à un instant donné. Maintenabilité : facilité (et temps) de réparation ou de modification. En commun : un système réparé vite est plus disponible. En conflit : la redondance améliore la disponibilité mais ajoute des éléments à maintenir, et un arrêt de maintenance réduit la disponibilité.<br><b>Si l'on choisit G2.</b> Portabilité : le logiciel fonctionne dans plusieurs environnements. Compatibilité : il coexiste et échange avec d'autres systèmes dans le même environnement. En conflit : être compatible avec un système précis peut nous lier à son environnement." }
        },
        {
          t: "p",
          text: { en: "<i><b>Source:</b> Leçon 1-2 Attributs Qualité, slides 20, 21, 25 (definitions), 28 (why non-functional needs are neglected), 40-41 (scenario), 49 (conflicts). Internet source for availability, compatibility and the advice on figures: Nonfunctional Requirements in Software Engineering, AltexSoft, www.altexsoft.com/blog/non-functional-requirements/ (the article quoted by the exam, opened in December 2026).</i>",
            fr: "<i><b>Source :</b> Leçon 1-2 Attributs Qualité, diapositives 20, 21, 25 (définitions), 28 (pourquoi les besoins non fonctionnels sont négligés), 40-41 (scénario), 49 (conflits). Source Internet pour la disponibilité, la compatibilité et les conseils de chiffrage : Nonfunctional Requirements in Software Engineering, AltexSoft, www.altexsoft.com/blog/non-functional-requirements/ (l'article cité par le sujet, ouvert en décembre 2026).</i>" }
        },
        {
          t: "p",
          text: { en: "<b>Exercise II, 1. Requirements ensured.</b><ul><li><b>Performance and scalability:</b> identical subtasks run in parallel; we add workers for more work.</li><li><b>Fault tolerance of the workers (availability, reliability):</b> the master still gives a valid result as long as not all workers fail.</li><li><b>Accuracy:</b> three different implementations and a majority or an average.</li><li><b>Modifiability:</b> coordination is separated from the work and workers are isolated, without shared state.</li></ul>",
            fr: "<b>Exercice II, 1. Besoins assurés.</b><ul><li><b>Performance et scalabilité :</b> des sous-tâches identiques s'exécutent en parallèle ; on ajoute des workers pour plus de travail.</li><li><b>Tolérance aux pannes des workers (disponibilité, fiabilité) :</b> le master donne un résultat valide tant que tous les workers ne tombent pas.</li><li><b>Exactitude :</b> trois implémentations différentes et une majorité ou une moyenne.</li><li><b>Modifiabilité :</b> la coordination est séparée du travail et les workers sont isolés, sans état partagé.</li></ul>" }
        },
        {
          t: "p",
          text: { en: "<b>2. Requirements degraded.</b><ul><li><b>Availability with respect to the master:</b> its failure stops the whole system (single point of failure).</li><li><b>Latency, real time:</b> master and workers are in different processes, each exchange costs time.</li><li><b>Cost:</b> for fault tolerance, several workers do the same job.</li><li><b>Generality:</b> only decomposable problems can use it.</li></ul>",
            fr: "<b>2. Besoins dégradés.</b><ul><li><b>Disponibilité du côté du master :</b> sa panne arrête tout le système (point de défaillance unique).</li><li><b>Latence, temps réel :</b> master et workers sont dans des processus différents, chaque échange coûte du temps.</li><li><b>Coût :</b> pour la tolérance aux pannes, plusieurs workers font le même travail.</li><li><b>Généralité :</b> seuls les problèmes décomposables peuvent l'utiliser.</li></ul>" }
        },
        {
          t: "p",
          text: { en: "<b>3. Test scenario</b> for one property of (2), the availability of the master:",
            fr: "<b>3. Scénario de test</b> pour une propriété de (2), la disponibilité du master :" }
        },
        {
          t: "table",
          head: [
            "1. Source",
            "2. Stimulus",
            { en: "3. Artifact", fr: "3. Artefact" },
            { en: "4. Environment", fr: "4. Environnement" },
            { en: "5. Response", fr: "5. Réponse" },
            { en: "6. Measure", fr: "6. Mesure" }
          ],
          rows: [
            [
              { en: "Test team (fault injection)", fr: "Équipe de test (injection de panne)" },
              { en: "Kills the master process", fr: "Tue le processus master" },
              "Master",
              { en: "Matrix computation in progress, normal load", fr: "Calcul matriciel en cours, charge normale" },
              { en: "A standby master takes over and resumes the job", fr: "Un master de secours prend le relais et reprend le calcul" },
              { en: "Resumed in less than 10 s, no result lost", fr: "Reprise en moins de 10 s, aucun résultat perdu" }
            ]
          ]
        },
        {
          t: "p",
          text: { en: "With the basic pattern this test fails (nothing restarts): it proves the weakness and justifies a redundant master.",
            fr: "Avec le patron de base, ce test échoue (rien ne redémarre) : il prouve la faiblesse et justifie un master redondant." }
        },
        {
          t: "p",
          text: { en: "<b>4. Tactics implemented.</b> Performance: concurrency, and multiple copies of the computation. Availability: redundancy of the workers, voting (majority), failure detection by timeout. Modifiability: separate responsibilities, reduce coupling (no shared state).",
            fr: "<b>4. Tactiques implémentées.</b> Performance : concurrence, et copies multiples des calculs. Disponibilité : redondance des workers, vote (majorité), détection de panne par délai (timeout). Modifiabilité : séparer les responsabilités, réduire le couplage (pas d'état partagé)." }
        },
        {
          t: "p",
          text: { en: "<i><b>Source:</b> the text of the exam itself (Open Universiteit extracts); Leçon 3-1 Tactics, slides 7 (modifiability), 17 (failure detection, voting) and 24 (performance, multiple copies of computations).</i>",
            fr: "<i><b>Source :</b> le texte du sujet lui-même (extraits de l'Open Universiteit) ; Leçon 3-1 Tactics, diapositives 7 (modifiabilité), 17 (détection de panne, vote) et 24 (performance, copies multiples des calculs).</i>" }
        }
      ]
    }
    }
  ]);

  /* ---------- p08 practice DS: March 2022 ---------- */
  var DS22ANNEX =
        "<p><b>Software Application Specification<sup>1</sup></b></p>" +
        "<p><b>Purpose</b><br>This document provides an overview of the system. It is intended to capture and convey the significant architectural needs which have been defined for the system.</p>" +
        "<p><b>Scope</b><br>This document provides an overview of the C-Registration System. The C-Registration System is being developed by Wylie College to support online course registration.</p>" +
        "<p><b>Architectural Goals and Constraints</b><br>There are some key requirements and system constraints that have a significant bearing on the architecture. They are:<br>1. The existing legacy Course Catalog System at Wylie College must be accessed to retrieve all course information for the current semester. The C-Registration System must support the data formats and DBMS of the legacy Course Catalog System.<br>2. The existing legacy Billing System at Wylie College must be interfaced with to support billing of students.<br>3. All student, professor, and Registrar functionality must be available from both local campus PCs and remote PCs with internet dial up connections.<br>4. The C-Registration System must ensure complete protection of data from unauthorised access. All remote accesses are subject to user identification and password control.<br>5. The C-Registration System will be implemented as a client-server system. The client portion resides on PCs and the server portion must operate on the Wylie College UNIX Server.<br>6. All performance and loading requirements, defined below, must be taken into consideration as the architecture is being developed.</p>" +
        "<p><b>Use Case View</b><br>A description of the use-case view of the software architecture. The Use Case View is an important input to the selection of the set of scenarios and/or use cases that are the focus of an iteration. It describes the set of scenarios and/or use cases that represent some significant, central functionality. It also describes the set of scenarios and/or use cases that have a substantial architectural coverage (that exercise many architectural elements) or that stress or illustrate a specific, delicate point of the architecture.</p>" +
        "<p>The C-Registration use cases are:<br>- Login<br>- Register for Courses<br>- Maintain Student Information<br>- Maintain Professor Information<br>- Select Courses to Teach<br>- Submit Grades<br>- View Report Card<br>- Close Registration.<br>These use cases are initiated by the student, professor, or the registrar actors. In addition, interaction with external actors; Course Catalog and Billing System occur.</p>" +
        "<p><small>1. Inspired from: https://www.ecs.csun.edu/~rlingard/COMP684/Example2SoftArch.htm</small></p>" +
        "<p>[Use case diagram / diagramme de cas d'utilisation : see the figure below / voir la figure ci-dessous]</p>" +
        "<p><b>Close Registration</b><br>Brief Description:This use case allows a Registrar to close the registration process. Course offerings that do not have enough students are cancelled. Course offerings must have a minimum of three students in them. The billing system is notified for each student in each course offering that is not cancelled, so the student can be billed for the course offering. The main actor of this use case is the Registrar. The Billing System is an actor involved within this use case.</p>" +
        "<p><b>Login</b><br>Brief Description:This use case describes how a user logs into the Course Registration System. The actors starting this use case are Student, Professor, and Registrar.</p>" +
        "<p><b>Maintain Professor Information</b><br>Brief Description:This use case allows the registrar to maintain professor information in the registration system. This includes adding, modifying, and deleting professors from the system. The actor of this use case is the Registrar.</p>" +
        "<p><b>Select Courses to Teach</b><br>Brief Description:This use case allows a professor to select the course offerings (date- and time- specific courses will be given) from the course catalog for the courses that he/she is eligible for and wishes to teach in the upcoming semester. The actor starting this use case is the Professor. The Course Catalog System is an actor within the use case.</p>" +
        "<p><b>Register for Courses</b><br>Brief Description:This use case allows a student to register for courses in the current semester. The student can also modify or delete course selections if changes are made within the add/drop period at the beginning of the semester. The Billing System is notified of all registration updates. The Course Catalog provides a list of all the course offerings for the current semester. The main actor of this use case is the student. The Course Catalog System is an actor within the use case.</p>" +
        "<p><b>View Report Card</b><br>Brief Description:This use case allows a student to view his/her report card for the previously completed semester. The student is the actor of this use case.</p>" +
        "<p><b>Submit Grades</b><br>Brief Description:This use case allows a professor to submit student grades for one or more classes completed in the previous semester. The actor in this use case is the Professor.</p>" +
        "<p><b>Maintain Student Information</b><br>Brief Description:This use case allows the registrar to maintain student information in the registration system. This includes adding, modifying, and deleting students from the system. The actor for this use case is the Registrar.</p>" +
        "<p><b>Size and Performance</b><br>The chosen software architecture should support the key sizing and timing requirements, as stipulated in the Supplementary Specification:<br>- The system shall support up to 2000 simultaneous users against the central database at any given time, and up to 500 simultaneous users against the local servers at any one time.<br>- The system shall provide access to the legacy course catalog database with no more than a 10 second latency.<br>- The system must be able to complete 80% of all transactions within 2 minutes.<br>- The client portion shall require less than 20 MB disk space and 32 MB RAM.</p>" +
        "<p><b>Quality</b><br>The software architecture should support the following quality requirements, as stipulated in the Supplementary Specification:<br>- The desktop user-interface shall be Windows compliant.<br>- The user interface of the C-Registration System shall be designed for ease-of-use and shall be appropriate for a computer-literate user community with no additional training on the System.<br>- Each feature of the C-Registration System shall have built-in online help for the user. Online Help shall include step by step instructions on using the System. Online Help shall include definitions for terms and acronymns.<br>- The C-Registration System shall be available 24 hours a day, 7 days a week. There shall be no more than 4% down time.<br>- Mean Time Between Failures shall exceed 300 hours.<br>- Upgrades to the PC client portion of C-Registration shall be downloadable from the UNIX Server over the internet. This feature enables students to have easy access to system upgrades.</p>";


  pg("p08", ["Practice DS (GL4 Architecture Logicielle, Dr. Lilia Sfaxi, March 2022)", "DS d'entraînement (GL4 Architecture Logicielle, Dr. Lilia Sfaxi, mars 2022)", "فرض للتمرين (GL4 Architecture Logicielle، Dr. Lilia Sfaxi، مارس 2022)"], [
    DSNOTE(["GL4, March 2022", "GL4, mars 2022", "GL4، مارس 2022"]),
    {
      t: "exercise",
      title: X(["Practice DS (GL4 Architecture Logicielle, Dr. Lilia Sfaxi, March 2022)", "DS d'entraînement (GL4 Architecture Logicielle, Dr. Lilia Sfaxi, mars 2022)", "فرض للتمرين (GL4 Architecture Logicielle، Dr. Lilia Sfaxi، مارس 2022)"]),
      source: "DS Architecture Logicielle · GL4 INSAT, Mars 2022 (Dr. Lilia Sfaxi) · entraînement, archive RT5",
      points: "20 pts",
      scan: "assets/img/exams/arch/ds2022_enonce.webp",
      scanCaption: X(["Original statement (page 1); the annex is typed below.", "Énoncé original (page 1) ; l'annexe est retranscrite ci-dessous.", "النصّ الأصلي (الصفحة 1)؛ الملحق مكتوب لوطة."]),
      official: false,
      statement: XO([
        "<p><i>Translation (the statement is in French; the annex is in English in the original and is kept exactly):</i></p>" +
        "<p><b>AY: 2021-2022 · Section: GL4 · DS - Software Architecture · Date: March 2022 · Duration: 1h30 · Number of pages: 1+3 · Course leader: Dr. Lilia Sfaxi · Documents ALLOWED</b></p>" +
        "<h4>Statement</h4>" +
        "<p>In the annex, you will find the description of an application, provided with a use case diagram and the required non-functional constraints.<br>You are asked to:</p>" +
        "<p>1. List the required quality attributes, explaining them and assigning them priorities (which you can determine from the text, but also from your personal knowledge of this domain). [4 pts]<br>2. For each quality attribute, determine at least two quality scenarios, explaining them. [6 pts]<br>3. Determine the architectural tactics you are going to apply to satisfy these scenarios. Each tactic must be named, explained and applied to the use case. [5 pts]<br>4. The required architecture is a client-server architecture. Show how you are going to apply the chosen tactics on this architecture, by drawing the resulting building blocks, and by showing which trade-offs will be made between the tactics, and the workarounds you propose to the base pattern. [5 pts]</p><p>Good work</p>" +
        "<h4>Annex (original English text)</h4>" +
        DS22ANNEX,
        "<p><b>AU : 2021-2022 · Section : GL4 · DS - Architecture Logicielle · Date : Mars 2022 · Durée : 1h30 · Nombre de pages : 1+3 · Responsable du cours : Dr. Lilia Sfaxi · Documents AUTORISÉS</b></p>" +
        "<h4>Énoncé</h4>" +
        "<p>En annexe, vous trouvez la description d'une application, munie d'un diagramme de cas d'utilisation et des contraintes non fonctionnelles requises.<br>Il vous est demandé de :</p>" +
        "<p>1. Lister les attributs de qualité requis, en les expliquant et en leur attribuant des priorités (que vous pourrez déterminer grâce au texte, mais aussi à vos connaissances personnelles de ce domaine). [4 pts]<br>2. Pour chaque attribut de qualité, déterminer au moins deux scénarios de qualité, en expliquant. [6 pts]<br>3. Déterminer les tactiques architecturales que vous allez appliquer pour satisfaire ces scénarios. Chaque tactique doit être citée, expliquée et appliquée au use case. [5 pts]<br>4. L'architecture demandée est une architecture client-serveur. Montrer comment allez-vous appliquer les tactiques choisies sur cette architecture, en dessinant les briques obtenues, et en montrant quels sont les compromis qui seront faits entre les tactiques, et les contournements que vous proposez au patron de base. [5 pts]</p><p>Bon travail</p>" +
        "<h4>Annexe (texte original en anglais)</h4>" +
        DS22ANNEX,
        "<p><i>ترجمة بالتونسي (النصّ الأصلي: المطلوب بالفرنساوي والملحق بالأنڨليزي):</i></p>" +
        "<p><b>السنة الجامعية 2021-2022 · القسم GL4 · فرض Architecture Logicielle · التاريخ مارس 2022 · المدّة ساعة ونصف · عدد الصفحات 1+3 · مسؤولة الكورس Dr. Lilia Sfaxi · الوثائق مسموحة</b></p>" +
        "<h4>المطلوب</h4>" +
        "<p>في الملحق تلقى وصف متاع تطبيق، معاه use case diagram والقيود غير الوظيفية المطلوبة.<br>المطلوب منك:</p>" +
        "<p>1. عدّد صفات الجودة المطلوبة، اشرحهم واعطيهم أولويات (تنجّم تحدّدها من النصّ، وزادة من معارفك الشخصية في المجال هذا). (4 نقاط)<br>2. لكل صفة جودة، حدّد على الأقل زوز سيناريوهات جودة، مع الشرح. (6 نقاط)<br>3. حدّد التكتيكات المعمارية اللي باش تطبّقها باش ترضي السيناريوهات هاذي. كل تكتيك لازم يتذكر، يتشرح ويتطبّق على الـ use case. (5 نقاط)<br>4. الهندسة المطلوبة هي هندسة client-serveur. ورّي كيفاش باش تطبّق التكتيكات اللي اخترتها على الهندسة هاذي، وانت ترسم القطع اللي تتحصّل عليها، وتورّي شنوّة التنازلات اللي باش تصير بين التكتيكات، والتعديلات اللي تقترحها على النمط الأساسي. (5 نقاط)</p><p>بالتوفيق</p>" +
        "<h4>الملحق (ترجمة)</h4>" +
        "<p><b>مواصفات التطبيق البرمجي</b></p>" +
        "<p><b>1 الهدف:</b> الوثيقة هاذي تعطي نظرة عامّة على النظام. الهدف منها تجمع وتوصّل الحاجيات المعمارية المهمّة اللي تحدّدت للنظام.</p>" +
        "<p><b>المجال:</b> الوثيقة هاذي تعطي نظرة عامّة على نظام C-Registration. النظام هذا قاعد يتطوّر من Wylie College باش يدعم التسجيل في المواد على الإنترنت.</p>" +
        "<p><b>الأهداف والقيود المعمارية:</b> فمّا شويّة متطلّبات أساسية وقيود عندها تأثير كبير على الهندسة:<br>1. لازم نوصلو للنظام القديم Course Catalog متاع Wylie College باش نجيبو معلومات المواد الكل متاع السداسي الحالي. النظام لازم يدعم صيغ البيانات والـ DBMS متاع النظام القديم.<br>2. لازم نربطو مع نظام الفوترة القديم Billing System باش ندعمو فوترة الطلبة.<br>3. وظائف الطالب والأستاذ والـ Registrar الكل لازم تكون متاحة من PCs الكامپوس ومن PCs بعيدة مربوطة بالإنترنت عبر dial up.<br>4. النظام لازم يضمن حماية كاملة للبيانات من أي دخول موش مسموح. كل دخول عن بعد يخضع لتعريف المستعمل والتحكّم بكلمة السرّ.<br>5. النظام باش يتنفّذ كنظام client-server: جزء الـ client على الـ PCs وجزء الـ server لازم يخدم على UNIX Server متاع Wylie College.<br>6. متطلّبات الأداء والحمل الكل، المذكورة لوطة، لازم تتاخذ بعين الاعتبار وقت تطوير الهندسة.</p>" +
        "<p><b>نظرة حالات الاستعمال (Use Case View):</b> وصف لنظرة حالات الاستعمال متاع الهندسة. هي مدخل مهمّ باش نختارو السيناريوهات وحالات الاستعمال اللي نركّزو عليها في كل iteration. توصف السيناريوهات اللي تمثّل وظائف مهمّة ومركزية، وزادة اللي تغطّي برشا عناصر معمارية ولا اللي تضغط ولا توضّح نقطة حسّاسة في الهندسة.</p>" +
        "<p>حالات الاستعمال هوما: Login، Register for Courses، Maintain Student Information، Maintain Professor Information، Select Courses to Teach، Submit Grades، View Report Card، Close Registration. يبداوهم الطالب، الأستاذ ولا الـ registrar، ومعاهم تفاعل مع فاعلين خارجيين: Course Catalog و Billing System.</p>" +
        "<p><small>مستوحى من: <bdi dir=\"ltr\">https://www.ecs.csun.edu/~rlingard/COMP684/Example2SoftArch.htm</bdi></small></p>" +
        "<p>[الـ use case diagram: شوف الصورة لوطة]</p>" +
        "<p><b>Close Registration:</b> الـ Registrar يسكّر عملية التسجيل. المواد اللي ما فيهاش طلبة كفاية تتلغى؛ لازم على الأقل ثلاثة طلبة في كل مادّة. نظام الفوترة يتنبّه لكل طالب في كل مادّة ما تلغاتش باش يتفوتر. الفاعل الأساسي الـ Registrar، والـ Billing System فاعل مشارك.</p>" +
        "<p><b>Login:</b> يوصف كيفاش المستعمل يدخل للنظام. يبداوه الطالب، الأستاذ والـ Registrar.</p>" +
        "<p><b>Maintain Professor Information:</b> الـ registrar يتصرّف في معلومات الأساتذة: يزيد، يبدّل ويفسخ. الفاعل الـ Registrar.</p>" +
        "<p><b>Select Courses to Teach:</b> الأستاذ يختار من الكتالوج المواد (بتاريخ ووقت محدّدين) اللي عندو الحقّ ويحبّ يقرّيها في السداسي الجاي. يبداه الأستاذ، والـ Course Catalog System فاعل في الحالة هاذي.</p>" +
        "<p><b>Register for Courses:</b> الطالب يتسجّل في مواد السداسي الحالي، وينجّم يبدّل ولا يفسخ اختياراتو في فترة add/drop في أوّل السداسي. الـ Billing System يتنبّه بكل تحديث، والـ Course Catalog يعطي قائمة المواد. الفاعل الأساسي الطالب، والـ Course Catalog System فاعل زادة.</p>" +
        "<p><b>View Report Card:</b> الطالب يشوف كشف النتائج متاع السداسي اللي فات. الفاعل الطالب.</p>" +
        "<p><b>Submit Grades:</b> الأستاذ يبعث أعداد الطلبة لمادّة ولا أكثر تكمّلت في السداسي اللي فات. الفاعل الأستاذ.</p>" +
        "<p><b>Maintain Student Information:</b> الـ registrar يتصرّف في معلومات الطلبة: يزيد، يبدّل ويفسخ. الفاعل الـ Registrar.</p>" +
        "<p><b>الحجم والأداء:</b> الهندسة لازم تدعم متطلّبات الحجم والوقت المذكورة في Supplementary Specification:<br>- النظام يدعم حتّى 2000 مستعمل في نفس الوقت على القاعدة المركزية، وحتّى 500 مستعمل في نفس الوقت على الـ serveurs المحلّية.<br>- النظام يعطي الوصول لقاعدة الكتالوج القديمة بتأخير ما يفوتش 10 ثواني.<br>- النظام لازم يكمّل 80% من المعاملات الكل في ظرف 2 دقائق.<br>- جزء الـ client لازمو أقل من 20 MB في الديسك و 32 MB RAM.</p>" +
        "<p><b>الجودة:</b> الهندسة لازم تدعم متطلّبات الجودة هاذي:<br>- واجهة الـ desktop لازم تكون متوافقة مع Windows.<br>- الواجهة لازم تكون سهلة الاستعمال ومناسبة لمستعملين يعرفو الإعلامية من غير تكوين إضافي على النظام.<br>- كل وظيفة فيها مساعدة online مدمجة، فيها تعليمات خطوة بخطوة وتعريفات للمصطلحات والاختصارات.<br>- النظام لازم يكون متاح 24 ساعة على 24، 7 أيّام على 7، والتوقّف ما يفوتش 4%.<br>- الـ Mean Time Between Failures لازم يفوت 300 ساعة.<br>- تحديثات جزء الـ client لازم تتنزّل من الـ UNIX Server عبر الإنترنت، باش الطلبة يوصلو بسهولة للتحديثات.</p>"
      ]),
      blocks: [
        { t: "figure", src: "assets/img/exams/arch/ds2022_usecase.webp", caption: X(["Annex: C-Registration use case diagram (original scan).", "Annexe : diagramme de cas d'utilisation C-Registration (scan original).", "الملحق: use case diagram متاع C-Registration (الصورة الأصلية)."]) }
      ],
      hint: X(["Extract the drivers straight from the annex: Security (Constraint 4), Interoperability (Constraints 1-2), Performance/Scalability (Constraint 6 + Size and Performance), Availability/Reliability (24/7, 4% downtime, MTBF), Usability and Deployability (Quality section).", "Extrais les moteurs de l'annexe : Sécurité (contrainte 4), Interopérabilité (1-2), Performance/Scalabilité (6 + Size and Performance), Disponibilité/Fiabilité (24/7, 4 %, MTBF), Utilisabilité et Déployabilité (section Quality).", "استخرج الصفات من الملحق: الأمان، التوافقية مع الأنظمة القديمة، الأداء والتوسّع، التوفّر والموثوقية، سهولة الاستعمال وسهولة النشر."]),
      solution: {
      blocks: [
        { t: "p", text: { en: "<b>Q1 (4 pts). Attributes, explanation, priority.</b>", fr: "<b>Q1 (4 pts). Attributs, explication, priorité.</b>" } },
        {
          t: "table",
          head: [
            { en: "Priority", fr: "Priorité" },
            { en: "Attribute", fr: "Attribut" },
            { en: "Explanation", fr: "Explication" },
            { en: "Where the text asks for it", fr: "Où le texte le demande" }
          ],
          rows: [
            [
              "1 (Must)",
              { en: "Security", fr: "Sécurité" },
              { en: "Only the right person reads or changes data; grades and personal data are sensitive",
                fr: "Seule la bonne personne lit ou modifie les données ; notes et données personnelles sont sensibles" },
              { en: "Goal 4: complete protection from unauthorised access, identification and password",
                fr: "Objectif 4 : protection complète contre l'accès non autorisé, identification et mot de passe" }
            ],
            [
              "1 (Must)",
              { en: "Interoperability", fr: "Interopérabilité" },
              { en: "Work with systems we do not control", fr: "Travailler avec des systèmes qu'on ne maîtrise pas" },
              { en: "Goals 1 and 2: legacy Course Catalog (its formats, its DBMS) and Billing System",
                fr: "Objectifs 1 et 2 : Course Catalog hérité (ses formats, son SGBD) et Billing System" }
            ],
            [
              "2 (Must)",
              { en: "Performance and scalability", fr: "Performance et scalabilité" },
              { en: "Answer in time, even at the registration peak", fr: "Répondre à temps, même au pic des inscriptions" },
              { en: "2000 users on the central database, 500 on the local servers, catalogue in 10 s at most, 80% of transactions within 2 min",
                fr: "2000 utilisateurs sur la base centrale, 500 sur les serveurs locaux, catalogue en 10 s au plus, 80 % des transactions en 2 min" }
            ],
            [
              "3 (Should)",
              { en: "Availability and reliability", fr: "Disponibilité et fiabilité" },
              { en: "Be usable at any time, fail rarely", fr: "Être utilisable à tout moment, tomber rarement en panne" },
              { en: "24 hours a day, 7 days a week, at most 4% down time; MTBF above 300 h", fr: "24 h/24, 7 j/7, au plus 4 % d'arrêt ; MTBF supérieur à 300 h" }
            ],
            [
              "3 (Should)",
              { en: "Usability", fr: "Utilisabilité" },
              { en: "Easy to learn and efficient", fr: "Facile à apprendre et efficace" },
              { en: "Windows compliant, no training, online help step by step", fr: "Conforme à Windows, sans formation, aide en ligne pas à pas" }
            ],
            [
              "4 (Could)",
              { en: "Deployability, portability of the client", fr: "Déployabilité, portabilité du client" },
              { en: "Install and update easily on small PCs", fr: "Installer et mettre à jour facilement sur de petits PC" },
              { en: "Upgrades downloadable from the UNIX server; less than 20 MB of disk and 32 MB of RAM",
                fr: "Mises à jour téléchargeables depuis le serveur UNIX ; moins de 20 Mo de disque et 32 Mo de RAM" }
            ]
          ]
        },
        {
          t: "p",
          text: { en: "The priorities are a reasoned proposal: a security hole or a missing link with the catalogue makes the system unusable, whereas 4% of down time (about 29 hours in a 30-day month) is a tolerant target.",
            fr: "Les priorités sont une proposition argumentée : une faille de sécurité ou l'absence de lien avec le catalogue rend le système inutilisable, alors que 4 % d'arrêt (environ 29 heures par mois de 30 jours) est un objectif tolérant." }
        },
        {
          t: "p",
          text: { en: "<b>Q2 (6 pts). Two scenarios per attribute.</b> Measures in bold come from the annex; the others are proposed.",
            fr: "<b>Q2 (6 pts). Deux scénarios par attribut.</b> Les mesures en gras viennent de l'annexe ; les autres sont proposées." }
        },
        {
          t: "table",
          head: [
            { en: "Attribute", fr: "Attribut" },
            "1. Source",
            "2. Stimulus",
            { en: "3. Artifact", fr: "3. Artefact" },
            { en: "4. Environment", fr: "4. Environnement" },
            { en: "5. Response", fr: "5. Réponse" },
            { en: "6. Measure", fr: "6. Mesure" }
          ],
          rows: [
            [
              { en: "Security 1", fr: "Sécurité 1" },
              { en: "Remote unknown person", fr: "Personne inconnue à distance" },
              { en: "Tries 5 passwords", fr: "Essaie 5 mots de passe" },
              "Login",
              { en: "Normal", fr: "Normal" },
              { en: "Account locked, attempt recorded", fr: "Compte bloqué, tentative enregistrée" },
              { en: "Blocked at the 5th try, alert in less than 1 min", fr: "Bloqué au 5e essai, alerte en moins de 1 min" }
            ],
            [
              { en: "Security 2", fr: "Sécurité 2" },
              { en: "Connected student", fr: "Étudiant connecté" },
              { en: "Calls Submit Grades", fr: "Appelle Submit Grades" },
              { en: "Grades module", fr: "Module notes" },
              { en: "Normal", fr: "Normal" },
              { en: "Access refused, trace in the audit log", fr: "Accès refusé, trace dans le journal d'audit" },
              { en: "100% of attempts refused and recorded", fr: "100 % des tentatives refusées et tracées" }
            ],
            [
              { en: "Interoperability 1", fr: "Interopérabilité 1" },
              { en: "Student", fr: "Étudiant" },
              { en: "Opens the list of courses", fr: "Ouvre la liste des cours" },
              "Course Catalog",
              { en: "Registration period", fr: "Période d'inscription" },
              { en: "Data read in the legacy format and converted", fr: "Données lues au format hérité et converties" },
              { en: "<b>At most 10 s</b>", fr: "<b>10 s au plus</b>" }
            ],
            [
              { en: "Interoperability 2", fr: "Interopérabilité 2" },
              "Registrar",
              "Close Registration",
              "Billing System",
              { en: "Billing temporarily stopped", fr: "Billing momentanément arrêté" },
              { en: "Messages kept, sent again when it restarts", fr: "Messages conservés, renvoyés au redémarrage" },
              { en: "Every non-cancelled registration billed exactly once", fr: "Chaque inscription non annulée facturée une seule fois" }
            ],
            [
              "Performance 1",
              { en: "Students", fr: "Étudiants" },
              { en: "Register", fr: "S'inscrivent" },
              { en: "Server and central database", fr: "Serveur et base centrale" },
              { en: "Peak, <b>2000 simultaneous users</b>", fr: "Pic, <b>2000 utilisateurs simultanés</b>" },
              { en: "Registrations processed", fr: "Inscriptions traitées" },
              { en: "<b>80% within 2 min</b>", fr: "<b>80 % en 2 min</b>" }
            ],
            [
              { en: "Scalability 2", fr: "Scalabilité 2" },
              { en: "Users of a campus", fr: "Utilisateurs d'un campus" },
              { en: "Go from 100 to <b>500</b>", fr: "Passent de 100 à <b>500</b>" },
              { en: "Local server", fr: "Serveur local" },
              { en: "Overload", fr: "Surcharge" },
              { en: "Requests spread, catalogue served by the cache", fr: "Requêtes réparties, catalogue servi par le cache" },
              { en: "Same response time, no refusal", fr: "Même temps de réponse, aucun refus" }
            ],
            [
              { en: "Availability 1", fr: "Disponibilité 1" },
              { en: "Hardware fault", fr: "Panne matérielle" },
              { en: "The main server stops", fr: "Le serveur principal s'arrête" },
              { en: "UNIX server", fr: "Serveur UNIX" },
              { en: "Registration period", fr: "Période d'inscription" },
              { en: "The standby takes over", fr: "Le serveur de secours prend le relais" },
              { en: "Less than 5 min; <b>down time at most 4%</b>", fr: "Moins de 5 min ; <b>arrêt de 4 % au plus</b>" }
            ],
            [
              { en: "Reliability 2", fr: "Fiabilité 2" },
              { en: "Normal use", fr: "Usage normal" },
              { en: "Continuous operation over a semester", fr: "Fonctionnement continu sur un semestre" },
              { en: "Whole system", fr: "Tout le système" },
              { en: "Normal", fr: "Normal" },
              { en: "Failures recorded and corrected", fr: "Pannes enregistrées et corrigées" },
              "<b>MTBF &gt; 300 h</b>"
            ],
            [
              { en: "Usability 1", fr: "Utilisabilité 1" },
              { en: "New student", fr: "Nouvel étudiant" },
              { en: "Registers for the first time", fr: "S'inscrit pour la première fois" },
              { en: "Client interface", fr: "Interface cliente" },
              { en: "No training", fr: "Sans formation" },
              { en: "Registration completed alone", fr: "Inscription terminée seul" },
              { en: "90% in less than 10 min", fr: "90 % en moins de 10 min" }
            ],
            [
              { en: "Usability 2", fr: "Utilisabilité 2" },
              { en: "Professor", fr: "Professeur" },
              { en: "Asks for help on Submit Grades", fr: "Demande de l'aide sur Submit Grades" },
              { en: "Online help", fr: "Aide en ligne" },
              { en: "Normal", fr: "Normal" },
              { en: "Step-by-step instructions of this screen", fr: "Instructions pas à pas de cet écran" },
              { en: "Reached in 2 clicks at most", fr: "Atteinte en 2 clics au plus" }
            ],
            [
              { en: "Deployability 1", fr: "Déployabilité 1" },
              { en: "Development team", fr: "Équipe de développement" },
              { en: "Publishes a version", fr: "Publie une version" },
              { en: "PC client", fr: "Client PC" },
              { en: "In service", fr: "En service" },
              { en: "Proposed and downloaded at login", fr: "Proposée et téléchargée à la connexion" },
              { en: "95% of clients up to date in 7 days", fr: "95 % des clients à jour en 7 jours" }
            ],
            [
              { en: "Deployability 2", fr: "Déployabilité 2" },
              { en: "Student", fr: "Étudiant" },
              { en: "Installs the client on an old PC", fr: "Installe le client sur un vieux PC" },
              { en: "PC client", fr: "Client PC" },
              { en: "Remote connection", fr: "Connexion à distance" },
              { en: "Client installed and usable", fr: "Client installé et utilisable" },
              { en: "<b>&lt; 20 MB of disk, 32 MB of RAM</b>", fr: "<b>&lt; 20 Mo de disque, 32 Mo de RAM</b>" }
            ]
          ]
        },
        {
          t: "p",
          text: { en: "<b>Q3 (5 pts). Tactics: name, explanation, application.</b>", fr: "<b>Q3 (5 pts). Tactiques : nom, explication, application.</b>" }
        },
        {
          t: "table",
          head: [
            { en: "Tactic", fr: "Tactique" },
            { en: "Principle", fr: "Principe" },
            { en: "Application to C-Registration", fr: "Application à C-Registration" }
          ],
          rows: [
            [
              { en: "Authenticate and authorise users", fr: "Authentifier et autoriser les utilisateurs" },
              { en: "Know who asks and what this role may do", fr: "Savoir qui demande et ce que son rôle permet" },
              { en: "Login; roles Student, Professor, Registrar checked on the server", fr: "Login ; rôles Student, Professor, Registrar vérifiés côté serveur" }
            ],
            [
              { en: "Encrypt, keep an audit trail", fr: "Chiffrer, garder une trace" },
              { en: "Data unreadable on the network; causes can be found", fr: "Données illisibles sur le réseau ; on retrouve les causes" },
              { en: "TLS for remote PCs; log of each Submit Grades", fr: "TLS pour les PC distants ; journal de chaque Submit Grades" }
            ],
            [
              { en: "Intermediary (adapter)", fr: "Intermédiaire (adaptateur)" },
              { en: "Hide the format of another system behind our interface", fr: "Cacher le format d'un autre système derrière notre interface" },
              { en: "One adapter for Course Catalog, one for Billing", fr: "Un adaptateur pour Course Catalog, un pour Billing" }
            ],
            [
              { en: "Multiple copies of data (cache)", fr: "Copies multiples des données (cache)" },
              { en: "Read close to the user", fr: "Lire près de l'utilisateur" },
              { en: "The catalogue of the semester changes little: cached on the server", fr: "Le catalogue du semestre change peu : mis en cache sur le serveur" }
            ],
            [
              { en: "Prioritise and defer events", fr: "Prioriser et différer les événements" },
              { en: "Do the urgent work first", fr: "Faire d'abord l'urgent" },
              { en: "Registration immediately; billing sent through a queue", fr: "Inscription tout de suite ; facturation envoyée par une file" }
            ],
            [
              { en: "Redundancy and heartbeat", fr: "Redondance et heartbeat" },
              { en: "Detect the failure, replace the component", fr: "Détecter la panne, remplacer le composant" },
              { en: "Standby UNIX server that listens to the heartbeat of the main one", fr: "Serveur UNIX de secours qui écoute le heartbeat du principal" }
            ],
            [
              { en: "Separate the interface", fr: "Séparer l'interface" },
              { en: "Change the screens without touching the rules", fr: "Changer les écrans sans toucher aux règles" },
              { en: "Windows client and online help separated from the rules on the server",
                fr: "Client Windows et aide en ligne séparés des règles sur le serveur" }
            ]
          ]
        },
        { t: "p", text: { en: "<b>Q4 (5 pts). Resulting building blocks.</b>", fr: "<b>Q4 (5 pts). Briques obtenues.</b>" } },
        {
          t: "svg",
          svg: { en: "<svg viewBox=\"0 0 780 400\" width=\"780\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><rect x=\"10\" y=\"20\" width=\"150\" height=\"60\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"85\" y=\"46\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\">PC Student</text><text x=\"85\" y=\"64\" text-anchor=\"middle\" font-size=\"12\">&lt; 20 MB, 32 MB RAM</text><rect x=\"10\" y=\"110\" width=\"150\" height=\"50\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"85\" y=\"140\" text-anchor=\"middle\">PC Professor</text><rect x=\"10\" y=\"190\" width=\"150\" height=\"50\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"85\" y=\"220\" text-anchor=\"middle\">PC Registrar</text><text x=\"85\" y=\"280\" text-anchor=\"middle\" font-size=\"12\">Windows client,</text><text x=\"85\" y=\"297\" text-anchor=\"middle\" font-size=\"12\">online help</text><line x1=\"160\" y1=\"50\" x2=\"221.8\" y2=\"127.2\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"228,135 225.7,124.1 217.8,130.3\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"160\" y1=\"135\" x2=\"218\" y2=\"135\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"228,135 218,130 218,140\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"160\" y1=\"215\" x2=\"221.5\" y2=\"142.6\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"228,135 217.7,139.4 225.3,145.9\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"195\" y=\"60\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\">TLS</text><rect x=\"230\" y=\"85\" width=\"110\" height=\"100\" rx=\"8\" fill=\"#D55E0022\" stroke=\"#D55E00\" stroke-width=\"1.6\"/><text x=\"285\" y=\"122\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\">Access point</text><text x=\"285\" y=\"140\" text-anchor=\"middle\" font-size=\"12\">login, roles</text><text x=\"285\" y=\"158\" text-anchor=\"middle\" font-size=\"12\">load balancing</text><rect x=\"385\" y=\"15\" width=\"210\" height=\"240\" rx=\"12\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"490\" y=\"140\" text-anchor=\"middle\"></text><text x=\"490\" y=\"35\" text-anchor=\"middle\" font-weight=\"700\">Server (UNIX)</text><rect x=\"400\" y=\"50\" width=\"180\" height=\"42\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"490\" y=\"76\" text-anchor=\"middle\">Registration</text><rect x=\"400\" y=\"102\" width=\"180\" height=\"42\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"490\" y=\"128\" text-anchor=\"middle\">Grades + audit log</text><rect x=\"400\" y=\"154\" width=\"180\" height=\"42\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"490\" y=\"180\" text-anchor=\"middle\">Course catalogue cache</text><rect x=\"400\" y=\"206\" width=\"180\" height=\"38\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"490\" y=\"230\" text-anchor=\"middle\">Client updates</text><line x1=\"340\" y1=\"135\" x2=\"375\" y2=\"135\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"385,135 375,130 375,140\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"385\" y=\"280\" width=\"210\" height=\"50\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><text x=\"490\" y=\"310\" text-anchor=\"middle\">Standby server</text><line x1=\"490\" y1=\"255\" x2=\"490\" y2=\"270\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"490,280 495,270 485,270\" fill=\"#7a869a\" stroke=\"#7a869a\"/><polygon points=\"490,255 485,265 495,265\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"530\" y=\"272\" text-anchor=\"middle\" font-size=\"12\">heartbeat</text><path d=\"M640,28 a65,8 0 0 1 130,0 v44 a65,8 0 0 1 -130,0 z M640,28 a65,8 0 0 0 130,0\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"705\" y=\"59\" text-anchor=\"middle\">Central DB</text><line x1=\"595\" y1=\"60\" x2=\"630.2\" y2=\"52.2\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"640,50 629.2,47.3 631.3,57.1\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"625\" y=\"120\" width=\"60\" height=\"44\" rx=\"8\" fill=\"#CC79A722\" stroke=\"#CC79A7\" stroke-width=\"1.6\"/><text x=\"655\" y=\"147\" text-anchor=\"middle\" font-size=\"12\">Adapter</text><line x1=\"595\" y1=\"175\" x2=\"617.3\" y2=\"156.4\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"625,150 614.1,152.6 620.5,160.2\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"685\" y1=\"142\" x2=\"695\" y2=\"142\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"705,142 695,137 695,147\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"705\" y=\"112\" width=\"70\" height=\"60\" rx=\"8\" fill=\"#7a869a22\" stroke=\"#7a869a\" stroke-width=\"1.6\"/><text x=\"740\" y=\"138\" text-anchor=\"middle\" font-size=\"12\">Course</text><text x=\"740\" y=\"156\" text-anchor=\"middle\" font-size=\"12\">Catalog</text><rect x=\"625\" y=\"205\" width=\"60\" height=\"36\" rx=\"8\" fill=\"#CC79A722\" stroke=\"#CC79A7\" stroke-width=\"1.6\"/><text x=\"655\" y=\"228\" text-anchor=\"middle\" font-size=\"12\">Queue</text><line x1=\"595\" y1=\"223\" x2=\"615\" y2=\"223\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"625,223 615,218 615,228\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"655\" y1=\"241\" x2=\"655\" y2=\"275\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"655,285 660,275 650,275\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"625\" y=\"285\" width=\"60\" height=\"44\" rx=\"8\" fill=\"#CC79A722\" stroke=\"#CC79A7\" stroke-width=\"1.6\"/><text x=\"655\" y=\"312\" text-anchor=\"middle\" font-size=\"12\">Adapter</text><line x1=\"685\" y1=\"307\" x2=\"695\" y2=\"307\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"705,307 695,302 695,312\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"705\" y=\"277\" width=\"70\" height=\"60\" rx=\"8\" fill=\"#7a869a22\" stroke=\"#7a869a\" stroke-width=\"1.6\"/><text x=\"740\" y=\"303\" text-anchor=\"middle\" font-size=\"12\">Billing</text><text x=\"740\" y=\"321\" text-anchor=\"middle\" font-size=\"12\">System</text><text x=\"400\" y=\"375\" text-anchor=\"middle\" font-size=\"12\">Violet: adapters and queue that isolate the two legacy systems. Orange: cache. Dashed: redundancy.</text></g></svg>",
            fr: "<svg viewBox=\"0 0 780 400\" width=\"780\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><rect x=\"10\" y=\"20\" width=\"150\" height=\"60\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"85\" y=\"46\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\">PC Student</text><text x=\"85\" y=\"64\" text-anchor=\"middle\" font-size=\"12\">&lt; 20 MB, 32 MB RAM</text><rect x=\"10\" y=\"110\" width=\"150\" height=\"50\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"85\" y=\"140\" text-anchor=\"middle\">PC Professor</text><rect x=\"10\" y=\"190\" width=\"150\" height=\"50\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"85\" y=\"220\" text-anchor=\"middle\">PC Registrar</text><text x=\"85\" y=\"280\" text-anchor=\"middle\" font-size=\"12\">Client Windows,</text><text x=\"85\" y=\"297\" text-anchor=\"middle\" font-size=\"12\">aide en ligne</text><line x1=\"160\" y1=\"50\" x2=\"221.8\" y2=\"127.2\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"228,135 225.7,124.1 217.8,130.3\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"160\" y1=\"135\" x2=\"218\" y2=\"135\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"228,135 218,130 218,140\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"160\" y1=\"215\" x2=\"221.5\" y2=\"142.6\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"228,135 217.7,139.4 225.3,145.9\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"195\" y=\"60\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\">TLS</text><rect x=\"230\" y=\"85\" width=\"110\" height=\"100\" rx=\"8\" fill=\"#D55E0022\" stroke=\"#D55E00\" stroke-width=\"1.6\"/><text x=\"285\" y=\"122\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\">Point d'accès</text><text x=\"285\" y=\"140\" text-anchor=\"middle\" font-size=\"12\">login, rôles</text><text x=\"285\" y=\"158\" text-anchor=\"middle\" font-size=\"12\">répartition</text><rect x=\"385\" y=\"15\" width=\"210\" height=\"240\" rx=\"12\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"490\" y=\"140\" text-anchor=\"middle\"></text><text x=\"490\" y=\"35\" text-anchor=\"middle\" font-weight=\"700\">Serveur (UNIX)</text><rect x=\"400\" y=\"50\" width=\"180\" height=\"42\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"490\" y=\"76\" text-anchor=\"middle\">Inscription</text><rect x=\"400\" y=\"102\" width=\"180\" height=\"42\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"490\" y=\"128\" text-anchor=\"middle\">Notes + journal d'audit</text><rect x=\"400\" y=\"154\" width=\"180\" height=\"42\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"490\" y=\"180\" text-anchor=\"middle\">Cache du catalogue</text><rect x=\"400\" y=\"206\" width=\"180\" height=\"38\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"490\" y=\"230\" text-anchor=\"middle\">Mises à jour client</text><line x1=\"340\" y1=\"135\" x2=\"375\" y2=\"135\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"385,135 375,130 375,140\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"385\" y=\"280\" width=\"210\" height=\"50\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><text x=\"490\" y=\"310\" text-anchor=\"middle\">Serveur de secours</text><line x1=\"490\" y1=\"255\" x2=\"490\" y2=\"270\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"490,280 495,270 485,270\" fill=\"#7a869a\" stroke=\"#7a869a\"/><polygon points=\"490,255 485,265 495,265\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"530\" y=\"272\" text-anchor=\"middle\" font-size=\"12\">heartbeat</text><path d=\"M640,28 a65,8 0 0 1 130,0 v44 a65,8 0 0 1 -130,0 z M640,28 a65,8 0 0 0 130,0\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"705\" y=\"59\" text-anchor=\"middle\">BDD centrale</text><line x1=\"595\" y1=\"60\" x2=\"630.2\" y2=\"52.2\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"640,50 629.2,47.3 631.3,57.1\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"625\" y=\"120\" width=\"60\" height=\"44\" rx=\"8\" fill=\"#CC79A722\" stroke=\"#CC79A7\" stroke-width=\"1.6\"/><text x=\"655\" y=\"147\" text-anchor=\"middle\" font-size=\"12\">Adapter</text><line x1=\"595\" y1=\"175\" x2=\"617.3\" y2=\"156.4\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"625,150 614.1,152.6 620.5,160.2\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"685\" y1=\"142\" x2=\"695\" y2=\"142\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"705,142 695,137 695,147\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"705\" y=\"112\" width=\"70\" height=\"60\" rx=\"8\" fill=\"#7a869a22\" stroke=\"#7a869a\" stroke-width=\"1.6\"/><text x=\"740\" y=\"138\" text-anchor=\"middle\" font-size=\"12\">Course</text><text x=\"740\" y=\"156\" text-anchor=\"middle\" font-size=\"12\">Catalog</text><rect x=\"625\" y=\"205\" width=\"60\" height=\"36\" rx=\"8\" fill=\"#CC79A722\" stroke=\"#CC79A7\" stroke-width=\"1.6\"/><text x=\"655\" y=\"228\" text-anchor=\"middle\" font-size=\"12\">File</text><line x1=\"595\" y1=\"223\" x2=\"615\" y2=\"223\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"625,223 615,218 615,228\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"655\" y1=\"241\" x2=\"655\" y2=\"275\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"655,285 660,275 650,275\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"625\" y=\"285\" width=\"60\" height=\"44\" rx=\"8\" fill=\"#CC79A722\" stroke=\"#CC79A7\" stroke-width=\"1.6\"/><text x=\"655\" y=\"312\" text-anchor=\"middle\" font-size=\"12\">Adapter</text><line x1=\"685\" y1=\"307\" x2=\"695\" y2=\"307\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"705,307 695,302 695,312\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"705\" y=\"277\" width=\"70\" height=\"60\" rx=\"8\" fill=\"#7a869a22\" stroke=\"#7a869a\" stroke-width=\"1.6\"/><text x=\"740\" y=\"303\" text-anchor=\"middle\" font-size=\"12\">Billing</text><text x=\"740\" y=\"321\" text-anchor=\"middle\" font-size=\"12\">System</text><text x=\"400\" y=\"375\" text-anchor=\"middle\" font-size=\"12\">Violet : adaptateurs et file qui isolent les deux systèmes hérités. Orange : cache. Pointillé : redondance.</text></g></svg>" },
          caption: { en: "Client-server architecture after applying the tactics.", fr: "Architecture client-serveur après application des tactiques." }
        },
        {
          t: "p",
          text: { en: "<b>Trade-offs.</b><ul><li><b>Security against performance and usability:</b> encryption, role checks and logging take time on slow connections and ask one more step of the user. We encrypt everything but authenticate once per session.</li><li><b>Performance against consistency:</b> the cache can show an old number of seats. We accept it for display and check the seat in the central database at the moment of registration.</li><li><b>Availability against cost and simplicity:</b> a second server must be bought and synchronised; accepted because the registration peak is critical.</li><li><b>Interoperability against performance:</b> adapters add a conversion; the cache compensates.</li></ul>",
            fr: "<b>Compromis.</b><ul><li><b>Sécurité contre performance et utilisabilité :</b> chiffrement, contrôle des rôles et journalisation prennent du temps sur une connexion lente et demandent une étape de plus. On chiffre tout, mais on n'authentifie qu'une fois par session.</li><li><b>Performance contre cohérence :</b> le cache peut afficher un ancien nombre de places. On l'accepte pour l'affichage et on vérifie la place dans la base centrale au moment de l'inscription.</li><li><b>Disponibilité contre coût et simplicité :</b> un second serveur doit être acheté et synchronisé ; accepté car le pic d'inscription est critique.</li><li><b>Interopérabilité contre performance :</b> les adaptateurs ajoutent une conversion ; le cache compense.</li></ul>" }
        },
        {
          t: "p",
          text: { en: "<b>Workarounds to the basic pattern.</b> In plain client-server, clients talk to one server that does everything: bottleneck and single point of failure. We (1) put an access point in front, (2) duplicate the server, (3) add a cache, (4) reach the legacy systems only through adapters, (5) make billing asynchronous. It remains client-server, but the server side becomes several tiers.",
            fr: "<b>Contournements du patron de base.</b> En client-serveur simple, les clients parlent à un serveur qui fait tout : goulot et point de défaillance unique. On (1) place un point d'accès devant, (2) double le serveur, (3) ajoute un cache, (4) ne joint les systèmes hérités que par des adaptateurs, (5) rend la facturation asynchrone. Cela reste du client-serveur, mais le côté serveur devient multi-niveaux." }
        },
        {
          t: "p",
          text: { en: "<i><b>Source:</b> annex of the exam (Goals, Size and Performance, Quality); Leçon 1-2 Attributs Qualité, slides 3 (MoSCoW), 18 to 27 (attributes), 40-44 (scenarios), 48-49 (trade-offs); Leçon 3-1 Tactics, slides 7, 17, 20-25 (modifiability, failure detection, intermediaries, performance, security, usability).</i>",
            fr: "<i><b>Source :</b> annexe du sujet (Goals, Size and Performance, Quality) ; Leçon 1-2 Attributs Qualité, diapositives 3 (MoSCoW), 18 à 27 (attributs), 40-44 (scénarios), 48-49 (compromis) ; Leçon 3-1 Tactics, diapositives 7, 17, 20-25 (modifiabilité, détection de panne, intermédiaires, performance, sécurité, utilisabilité).</i>" }
        }
      ]
    }
    }
  ]);
})();
