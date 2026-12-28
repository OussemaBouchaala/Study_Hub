/* arch m5: Modern Architecture Trends (Ch. 4) and SmartHealth 2026 Capstone */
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
  var pg = function (id, sub, blocks) { SHContent.page("arch.m5." + id, { subtitle: X(sub), blocks: blocks }); };

  /* ---------- p01 story ---------- */
  pg("p01", ["Choosing the right modern architecture for a real project instead of hype-driven design", "Choisir la bonne architecture moderne plutôt que suivre les effets de mode", "اختيار الهندسة المناسبة للمشروع بلا تقليد أعمى"], [
    { t: "hero", src: "assets/img/schem/arch/m5_hero.svg", title: X(["Modern Architecture & SmartHealth", "Architecture moderne et SmartHealth", "الهندسة الحديثة ومشروع SmartHealth"]), text: X(["Modular first, targeted distribution, agentic AI with MCP, sovereign cloud, FinOps, and Zero-Trust.", "Modulaire d'abord, distribution ciblée, IA agentique avec MCP, cloud souverain, FinOps et Zero-Trust.", "المعياري الأوّل، التوزيع الموجّه، الذكاء الوكيل مع MCP، السحابة السيادية، FinOps وعدم الثقة."]) },
    { t: "comic", panels: [
      { who: "youssef", say: X(["Dr. Karim, for our SmartHealth telemedicine PFE, should we start with 18 Kubernetes microservices just like Netflix?", "Dr. Karim, pour notre projet de télémédecine SmartHealth, on démarre avec 18 microservices Kubernetes comme Netflix ?", "دكتور كريم، في مشروع التخرّج SmartHealth متاع الطب عن بعد، نبداو بـ 18 خدمة مصغّرة كيف Netflix؟"]) },
      { who: "karim", say: X(["Stop right there, Youssef! Netflix has hundreds of teams and massive uneven traffic. A 4-student team with an evolving domain would drown in network latency, distributed tracing, and eventual consistency.", "Halte-là, Youssef ! Netflix a des centaines d'équipes. Une petite équipe sur un domaine encore mouvant se noierait dans la latence, l'observabilité et la cohérence distribuée.", "أقف عندك يا يوسف! Netflix عندها مئات الفرق. فريق صغير في مجال مازال يتحرّك يغرق في مشاكل الشبكة والتناسق."]) },
      { who: "youssef", say: X(["So we build a messy layered monolith instead?", "On fait donc un vieux monolithe en couches tout couplé ?", "يعني نرجعو لمونوليث <bdi dir=\"ltr\">(monolithe)</bdi> قديم مخلوط؟"]) },
      { who: "karim", say: X(["No! Start with a Modular Monolith where each module uses Hexagonal / Clean Architecture inside -- clean boundaries, one schema per module, zero network tax -- and extract ONLY what truly needs it, like heavy medical image analysis!", "Non ! On démarre en Monolithe Modulaire avec des modules en Hexagonale / Clean (un schéma par module, zéro coût réseau), et on extrait UNIQUEMENT ce qui le justifie, comme l'analyse d'images médicales !", "لا! نبداو بمونوليث معياري نظيف بهندسة سداسية، ونستخرجو في خدمة مصغّرة ولا Serverless كان الحاجة اللي تستاهل كيف تحليل الصور الطبية!"]) },
      { who: "youssef", say: X(["And for our AI pre-diagnosis assistant and patient health data?", "Et pour notre assistant IA de pré-diagnostic et les données de santé ?", "ولمساعد الذكاء الاصطناعي وبيانات المرضى الحساسة؟"]) },
      { who: "karim", say: X(["RAG + MCP so the agent connects to medical records cleanly with human doctor validation, hosted on a Sovereign Cloud (GDPR/NIS2/HDS), protected by Zero-Trust, and governed by FinOps!", "RAG + MCP avec validation humaine par un praticien, hébergé sur un Cloud Souverain (RGPD/NIS2/HDS), protégé par Zero-Trust et piloté par FinOps !", "نستعملو RAG مع MCP وتثبّت من الطبيب، فوق سحابة سيادية محمية بـ Zero-Trust ومراقبة الكلفة بـ FinOps!"]) }
    ] },
    C("exam", ["Final exam capstone synthesis", "Synthèse complète de l'examen final", "ملخّص شامل للامتحان النهائي"], ["Dr. Asma Ben Hassouna's Chapter 4 compares 5 paradigms (Classic vs 2026-2027 Trend) and integrates them in the SmartHealth 2026 case study. Master all 5 paradigms and their exact justification criteria!", "Le Chapitre 4 du Dr. Asma Ben Hassouna compare 5 paradigmes (Classique vs Tendance 2026-2027) et les applique au projet SmartHealth 2026.", "الفصل الرابع يقارن 5 أنماط بين الكلاسيكي والحديث ويطبّقهم الكل في مشروع SmartHealth 2026."])
  ]);

  /* ---------- p02 lesson: Code Structure ---------- */
  pg("p02", ["From Layered/MVC and MV* to Modular Monolith, Hexagonal, Onion and Clean Architecture", "Des couches/MVC et MV* au Monolithe Modulaire, Hexagonale, Onion et Clean", "من الطبقات و MV* للمونوليث المعياري والسداسية و Onion و Clean"], [
    {
      t: "svg",
      svg: { en: "<svg viewBox=\"0 0 760 340\" width=\"760\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><circle cx=\"200\" cy=\"170\" r=\"158\" fill=\"#7a869a22\" stroke=\"#7a869a\" stroke-width=\"1.6\"/><text x=\"200\" y=\"36\" text-anchor=\"middle\" font-size=\"12\">web, database</text><circle cx=\"200\" cy=\"170\" r=\"118\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"200\" y=\"76\" text-anchor=\"middle\" font-size=\"12\">controllers, repositories</text><circle cx=\"200\" cy=\"170\" r=\"76\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"200\" y=\"122\" text-anchor=\"middle\" font-size=\"12\">use cases</text><circle cx=\"200\" cy=\"170\" r=\"34\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"200\" y=\"175\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\">entities</text><line x1=\"52\" y1=\"240\" x2=\"130.9\" y2=\"204.1\" stroke=\"#D55E00\" stroke-width=\"2.6\"/><polygon points=\"140,200 128.8,199.6 133,208.7\" fill=\"#D55E00\" stroke=\"#D55E00\"/><line x1=\"348\" y1=\"240\" x2=\"269.1\" y2=\"204.1\" stroke=\"#D55E00\" stroke-width=\"2.6\"/><polygon points=\"260,200 267,208.7 271.2,199.6\" fill=\"#D55E00\" stroke=\"#D55E00\"/><line x1=\"200\" y1=\"322\" x2=\"200\" y2=\"262\" stroke=\"#D55E00\" stroke-width=\"2.6\"/><polygon points=\"200,252 195,262 205,262\" fill=\"#D55E00\" stroke=\"#D55E00\"/><text x=\"400\" y=\"60\" text-anchor=\"start\" font-weight=\"700\" fill=\"#D55E00\">Dependencies point inwards only.</text><rect x=\"400\" y=\"90\" width=\"340\" height=\"46\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"570\" y=\"118\" text-anchor=\"middle\">OrderController (outer)</text><line x1=\"570\" y1=\"136\" x2=\"570\" y2=\"148\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"570,158 575,148 565,148\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"400\" y=\"160\" width=\"340\" height=\"46\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"570\" y=\"180\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\">PlaceOrder</text><text x=\"570\" y=\"196\" text-anchor=\"middle\" font-size=\"12\">owns the interface OrderRepository</text><line x1=\"570\" y1=\"248\" x2=\"570\" y2=\"220\" stroke=\"#7a869a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polygon points=\"570,210 565,220 575,220\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"582\" y=\"234\" text-anchor=\"start\" font-size=\"12\" font-style=\"italic\">implements</text><rect x=\"400\" y=\"250\" width=\"340\" height=\"46\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"570\" y=\"278\" text-anchor=\"middle\">SqlOrderRepository (outer)</text></g></svg>",
        fr: "<svg viewBox=\"0 0 760 340\" width=\"760\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><circle cx=\"200\" cy=\"170\" r=\"158\" fill=\"#7a869a22\" stroke=\"#7a869a\" stroke-width=\"1.6\"/><text x=\"200\" y=\"36\" text-anchor=\"middle\" font-size=\"12\">web, base de données</text><circle cx=\"200\" cy=\"170\" r=\"118\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"200\" y=\"76\" text-anchor=\"middle\" font-size=\"12\">contrôleurs, repositories</text><circle cx=\"200\" cy=\"170\" r=\"76\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"200\" y=\"122\" text-anchor=\"middle\" font-size=\"12\">cas d'usage</text><circle cx=\"200\" cy=\"170\" r=\"34\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"200\" y=\"175\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\">entités</text><line x1=\"52\" y1=\"240\" x2=\"130.9\" y2=\"204.1\" stroke=\"#D55E00\" stroke-width=\"2.6\"/><polygon points=\"140,200 128.8,199.6 133,208.7\" fill=\"#D55E00\" stroke=\"#D55E00\"/><line x1=\"348\" y1=\"240\" x2=\"269.1\" y2=\"204.1\" stroke=\"#D55E00\" stroke-width=\"2.6\"/><polygon points=\"260,200 267,208.7 271.2,199.6\" fill=\"#D55E00\" stroke=\"#D55E00\"/><line x1=\"200\" y1=\"322\" x2=\"200\" y2=\"262\" stroke=\"#D55E00\" stroke-width=\"2.6\"/><polygon points=\"200,252 195,262 205,262\" fill=\"#D55E00\" stroke=\"#D55E00\"/><text x=\"400\" y=\"60\" text-anchor=\"start\" font-weight=\"700\" fill=\"#D55E00\">Les dépendances vont vers l'intérieur.</text><rect x=\"400\" y=\"90\" width=\"340\" height=\"46\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"570\" y=\"118\" text-anchor=\"middle\">OrderController (extérieur)</text><line x1=\"570\" y1=\"136\" x2=\"570\" y2=\"148\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"570,158 575,148 565,148\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"400\" y=\"160\" width=\"340\" height=\"46\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"570\" y=\"180\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\">PlaceOrder</text><text x=\"570\" y=\"196\" text-anchor=\"middle\" font-size=\"12\">possède l'interface OrderRepository</text><line x1=\"570\" y1=\"248\" x2=\"570\" y2=\"220\" stroke=\"#7a869a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polygon points=\"570,210 565,220 575,220\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"582\" y=\"234\" text-anchor=\"start\" font-size=\"12\" font-style=\"italic\">implémente</text><rect x=\"400\" y=\"250\" width=\"340\" height=\"46\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"570\" y=\"278\" text-anchor=\"middle\">SqlOrderRepository (extérieur)</text></g></svg>",
        aeb: "<svg viewBox=\"0 0 760 340\" width=\"760\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><circle cx=\"200\" cy=\"170\" r=\"158\" fill=\"#7a869a22\" stroke=\"#7a869a\" stroke-width=\"1.6\"/><text x=\"200\" y=\"36\" text-anchor=\"middle\" font-size=\"12\" direction=\"rtl\">واب، قاعدة بيانات</text><circle cx=\"200\" cy=\"170\" r=\"118\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"200\" y=\"76\" text-anchor=\"middle\" font-size=\"12\">متحكّمات ومستودعات</text><circle cx=\"200\" cy=\"170\" r=\"76\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"200\" y=\"122\" text-anchor=\"middle\" font-size=\"12\" direction=\"rtl\">حالات الاستعمال</text><circle cx=\"200\" cy=\"170\" r=\"34\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"200\" y=\"175\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\" direction=\"rtl\">الكيانات</text><line x1=\"52\" y1=\"240\" x2=\"130.9\" y2=\"204.1\" stroke=\"#D55E00\" stroke-width=\"2.6\"/><polygon points=\"140,200 128.8,199.6 133,208.7\" fill=\"#D55E00\" stroke=\"#D55E00\"/><line x1=\"348\" y1=\"240\" x2=\"269.1\" y2=\"204.1\" stroke=\"#D55E00\" stroke-width=\"2.6\"/><polygon points=\"260,200 267,208.7 271.2,199.6\" fill=\"#D55E00\" stroke=\"#D55E00\"/><line x1=\"200\" y1=\"322\" x2=\"200\" y2=\"262\" stroke=\"#D55E00\" stroke-width=\"2.6\"/><polygon points=\"200,252 195,262 205,262\" fill=\"#D55E00\" stroke=\"#D55E00\"/><text x=\"400\" y=\"60\" text-anchor=\"end\" font-weight=\"700\" fill=\"#D55E00\" direction=\"rtl\">التبعيات تمشي للداخل برك.</text><rect x=\"400\" y=\"90\" width=\"340\" height=\"46\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"570\" y=\"118\" text-anchor=\"middle\" direction=\"rtl\">المتحكّم (برّه)</text><line x1=\"570\" y1=\"136\" x2=\"570\" y2=\"148\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"570,158 575,148 565,148\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"400\" y=\"160\" width=\"340\" height=\"46\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"570\" y=\"180\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\">حالة استعمال: طلب جديد</text><text x=\"570\" y=\"196\" text-anchor=\"middle\" font-size=\"12\" direction=\"rtl\">تملك واجهة المستودع</text><line x1=\"570\" y1=\"248\" x2=\"570\" y2=\"220\" stroke=\"#7a869a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polygon points=\"570,210 565,220 575,220\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"582\" y=\"234\" text-anchor=\"end\" font-size=\"12\" font-style=\"italic\" direction=\"rtl\">ينفّذ</text><rect x=\"400\" y=\"250\" width=\"340\" height=\"46\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"570\" y=\"278\" text-anchor=\"middle\" direction=\"rtl\">مستودع قاعدة البيانات (برّه)</text></g></svg>" },
      caption: { en: "Clean Architecture: the business rules are in the centre. SQL is outside and implements an interface that the use case owns.",
        fr: "Clean Architecture : les règles métier sont au centre. SQL est à l'extérieur et implémente une interface que possède le cas d'usage.",
        aeb: "في <bdi dir=\"ltr\">Clean Architecture</bdi>، قواعد العمل <bdi dir=\"ltr\">(règles métier)</bdi> في الوسط. <bdi dir=\"ltr\">SQL</bdi> على برّه وينفّذ واجهة <bdi dir=\"ltr\">(interface)</bdi> يملكها الـ <bdi dir=\"ltr\">use case.</bdi>" }
    },
    H(["1. Classic Layered / MV* (MVC, MVP, MVVM) vs Modular Monolith", "1. Couches / MV* (MVC, MVP, MVVM) vs Monolithe Modulaire", "1. الطبقات و MV* مقابل المونوليث المعياري"]),
    P(["Classic layered architectures split code technically (Presentation -> Business -> Data Access -> DB) and UI patterns separate concerns via MVC (View observes Model, Controller handles input), MVP (Presenter mediates View and Model), or MVVM (View binds declaratively to ViewModel without ViewModel referencing View). While simple to start with ACID transactions, classic monoliths suffer from growing coupling and slow builds. A Modular Monolith keeps ONE deployment but enforces explicit business module boundaries, public interfaces only, and one DB schema per module -- ready to extract later.", "Les couches classiques (Présentation -> Métier -> Données) et MV* (MVC, MVP, MVVM) sont simples au démarrage mais souffrent d'un couplage croissant. Le Monolithe Modulaire garde UN seul déploiement avec des modules métier aux frontières nettes, API publiques et un schéma de données par module.", "الطبقات الكلاسيكية و MV* ساهلين في البداية أمّا الترابط يكبر مع الوقت. المونوليث المعياري يحافظ على نشر واحد أمّا يقسّم التطبيق لوحدات مهنية بحدود واضحة ومخطّط بيانات لكل وحدة."]),
    SL("assets/img/cours/arch/mv25/p004_1.webp", "Patrons MV* · Slide 4", ["MVC layers: Model, View, and Controller responsibilities.", "Couches MVC : responsabilités du Modèle, de la Vue et du Contrôleur.", "طبقات MVC وأدوارها من الدرس."]),
    SL("assets/img/cours/arch/mv25/p008_1.webp", "Patrons MV* · Slide 8", ["MVVM data-binding flow: ViewModel has no direct reference to View.", "Flux MVVM : le ViewModel ne référence pas directement la Vue.", "تدفق MVVM من الدرس."]),
    H(["2. Domain-Centric Architectures: Hexagonal, Onion and Clean", "2. Architectures centrées domaine : Hexagonale, Onion et Clean", "2. الهندسات المركّزة على المجال: السداسية و Onion و Clean"]),
    P(["Three famous domain-centric styles all enforce the exact same Dependency Rule: source-code dependencies point ONLY INWARD toward the domain; outer technical tools (SQL, REST, Kafka, UI) implement interfaces owned by the inner core (DIP).", "Trois styles célèbres imposent la même Règle de Dépendance : le code source pointe uniquement VERS L'INTÉRIEUR ; l'infrastructure implémente les interfaces définies par le cœur métier (DIP).", "ثلاث هندسات مشهورة تشترك في نفس القاعدة: كل التبعيات <bdi dir=\"ltr\">(dépendances)</bdi> تشير للداخل نحو المجال <bdi dir=\"ltr\">(domaine)</bdi>، والأدوات الخارجية تطبّق واجهات <bdi dir=\"ltr\">(interfaces)</bdi> النواة <bdi dir=\"ltr\">(cœur métier)</bdi>."]),
    TB([["Dimension", "Critère", "المعيار"], ["<dfn data-g=\"hexagonal\">Hexagonal</dfn>", "Hexagonale", "السداسية <bdi dir=\"ltr\">(Hexagonale)</bdi>"], ["Onion", "Onion", "البصلة Onion"], ["Clean", "Clean", "النظيفة Clean"]], [
      [["Author & Year", "Auteur et année", "المؤلّف والسنة"], ["A. Cockburn, 2005", "A. Cockburn, 2005", "كوكبورن 2005"], ["J. Palermo, 2008", "J. Palermo, 2008", "باليرمو 2008"], ["R. C. Martin, 2012", "R. C. Martin, 2012", "مارتن 2012"]],
      [["Core", "Noyau", "النواة <bdi dir=\"ltr\">(Noyau)</bdi>"], ["Business Domain", "Domaine métier", "المجال المهني <bdi dir=\"ltr\">(Domaine métier)</bdi>"], ["Domain Model + Domain Services", "Modèle + Services du domaine", "نموذج <bdi dir=\"ltr\">(Modèle)</bdi> وخدمات المجال <bdi dir=\"ltr\">(Services du domaine)</bdi>"], ["Entities", "Entités", "الكيانات <bdi dir=\"ltr\">(Entités)</bdi>"]],
      [["App Logic", "Logique applicative", "منطق التطبيق <bdi dir=\"ltr\">(Logique applicative)</bdi>"], ["Behind Inbound Ports", "Derrière les ports entrants", "وراء المنافذ الداخلة <bdi dir=\"ltr\">(ports entrants)</bdi>"], ["Application Services", "Services applicatifs", "خدمات التطبيق <bdi dir=\"ltr\">(Services applicatifs)</bdi>"], ["Use Cases", "Cas d'usage", "حالات الاستعمال <bdi dir=\"ltr\">(Cas d'usage)</bdi>"]],
      [["Isolation", "Isolation", "العزل <bdi dir=\"ltr\">(Isolation)</bdi>"], ["Inbound/Outbound Ports & Adapters", "Ports entrants/sortants et Adaptateurs", "منافذ <bdi dir=\"ltr\">(Ports)</bdi> ومحوّلات <bdi dir=\"ltr\">(Adaptateurs)</bdi>"], ["Interfaces inside, impl outside", "Interfaces au centre, impl. à l'extérieur", "واجهات <bdi dir=\"ltr\">(Interfaces)</bdi> في الداخل"], ["Dependency Rule + DIP at boundaries", "Règle de dépendance + DIP", "قاعدة التبعية و DIP"]]
    ], ["Mnemonic: H-5, O-8, C-12 (2005, 2008, 2012).", "Moyen mnémotechnique : H-5, O-8, C-12 (2005, 2008, 2012).", "للذكرى: 2005 السداسية، 2008 Onion، 2012 Clean."]),
    SV('<svg viewBox="0 0 560 165" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor"><rect x="10" y="20" width="120" height="44" rx="6" fill="#56B4E922" stroke="#2F6690"/><text x="22" y="46">REST / Web UI</text><rect x="10" y="96" width="120" height="44" rx="6" fill="#56B4E922" stroke="#2F6690"/><text x="35" y="122">Unit Tests</text><polygon points="215,15 345,15 385,82 345,150 215,150 175,82" fill="#009E7322" stroke="#009E73" stroke-width="2"/><text x="235" y="74">DOMAIN CORE</text><text x="222" y="94">(Entities + Rules)</text><text x="180" y="55" font-size="10">In Ports</text><text x="328" y="55" font-size="10">Out Ports</text><rect x="430" y="20" width="120" height="44" rx="6" fill="#E69F0022" stroke="#E69F00"/><text x="448" y="46">SQL Adapter</text><rect x="430" y="96" width="120" height="44" rx="6" fill="#E69F0022" stroke="#E69F00"/><text x="442" y="122">Broker Adapter</text></g><g stroke="#2F6690" stroke-width="1.8" fill="none"><path class="flow" d="M130 42 L195 62"/><path class="flow" d="M130 118 L195 102"/><path class="flow" stroke="#E69F00" stroke-dasharray="4 3" d="M430 42 L365 62"/><path class="flow" stroke="#E69F00" stroke-dasharray="4 3" d="M430 118 L365 102"/></g></svg>', ["Hexagonal Architecture: inbound adapters call Inbound Ports; outbound adapters IMPLEMENT Outbound Ports (all dependencies point into the hexagon!).", "Architecture Hexagonale : toutes les dépendances pointent vers le cœur du domaine.", "في الهندسة السداسية <bdi dir=\"ltr\">(Architecture Hexagonale)</bdi> التبعيات <bdi dir=\"ltr\">(dépendances)</bdi> الكل تتّجه لقلب المجال <bdi dir=\"ltr\">(cœur du domaine)</bdi>."]),
    C("intuition", ["Inbound Port vs Outbound Port", "Port entrant vs Port sortant", "المنفذ الداخل مقابل المنفذ الخارج"], ["An Inbound Port is what the application OFFERS to the outside world (e.g., `PlaceOrderUseCase`). An Outbound Port is what the application NEEDS from infrastructure (e.g., `OrderRepository`, `PaymentGateway`). Because both ports live inside the hexagon, you can test the entire domain in milliseconds with in-memory fakes!", "Port entrant = ce que l'application OFFRE ; Port sortant = ce dont elle a BESOIN. Comme le domaine ne dépend d'aucun outil concret, il est testable seul sans base de données.", "المنفذ الداخل <bdi dir=\"ltr\">(Port entrant)</bdi> هو اللي يقدّمو التطبيق للخارج، والمنفذ الخارج <bdi dir=\"ltr\">(Port sortant)</bdi> هو اللي يستحقّو من البنية التحتية <bdi dir=\"ltr\">(infrastructure)</bdi>، وهكّا نختبرو المجال <bdi dir=\"ltr\">(domaine)</bdi> وحدو من غير قاعدة بيانات <bdi dir=\"ltr\">(base de données)</bdi>."]),
    C("example", ["Worked example: 'Place an Order' in Clean Architecture", "Exemple : « Passer une commande » en Clean Architecture", "مثال: تمرير طلب في Clean Architecture"], ["HTTP `POST /orders` -> `OrderController` (Interface Adapter) calls `PlaceOrder` (Use Case) -> uses `Order` (Entity) and `interface OrderRepository` (owned by Use Case) -> `SqlOrderRepository` (Adapter) implements `OrderRepository` and writes to Postgres. Control flows outward to SQL, while source-code dependency points inward!", "HTTP -> `OrderController` -> `PlaceOrder` (Use Case) -> `Order` (Entity) + `interface OrderRepository` <- `SqlOrderRepository` (Adapter). Le flux d'exécution sort vers SQL mais la dépendance de code pointe vers l'intérieur !", "التحكّم يخرج نحو SQL وقت التشغيل، أمّا تبعية الكود ترجع للداخل عبر واجهة `OrderRepository`."]),
    Q(["Quick check: Code Structure", "Vérification rapide : Structure du code", "تثبّت بسرعة: هيكلة الكود"], [
      { q: ["In Clean Architecture, who owns the `OrderRepository` interface?", "En Clean Architecture, quelle couche possède l'interface `OrderRepository` ?", "في Clean Architecture، أني طبقة تملك واجهة `OrderRepository`؟"],
        o: [["The inner Use Case / Domain layer (implemented by the outer SQL adapter)", "La couche interne Cas d'usage / Domaine (implémentée par l'adaptateur SQL externe)", "الطبقة الداخلية للمجال ويطبّقها المحوّل الخارجي"], ["The PostgreSQL driver", "Le driver PostgreSQL", "مشغّل PostgreSQL"], ["The HTML view", "La vue HTML", "واجهة HTML"]],
        a: 0, w: [OK, ["Putting the interface in the driver reverses DIP and couples the domain to SQL.", "Mettre l'interface dans le driver couple le domaine à SQL.", "هذاك يكسر DIP ويربط المجال بـ SQL."], ["UI does not own persistence ports.", "L'UI ne possède pas les ports de persistance.", "الواجهة ما تملكش منافذ التخزين."]],
        e: ["Owning the interface inside the core enforces the Dependency Rule (DIP).", "Posséder l'interface au centre garantit la règle de dépendance.", "امتلاك الواجهة في الداخل يحقّق قاعدة التبعية."] },
      { tf: false, q: ["A Modular Monolith requires deploying each module as a separate network microservice.", "Un monolithe modulaire implique de déployer chaque module comme un microservice réseau séparé.", "المونوليث المعياري يفرض نشر كل وحدة كخدمة مصغّرة منفصلة عبر الشبكة."],
        e: ["A Modular Monolith is ONE single deployment unit with strict internal module boundaries and schemas.", "Un monolithe modulaire reste un seul déploiement avec des frontières internes nettes.", "المونوليث المعياري يبقى نشر واحد أمّا بحدود داخلية نظيفة."] }
    ])
  ]);

  /* ---------- p03 lesson: Distribution Paradigms ---------- */
  pg("p03", ["Targeted Microservices, Serverless (FaaS), Edge-First and the Course Decision Tree", "Microservices ciblés, Serverless et Edge-First : l'arbre de décision du cours", "نماذج التوزيع الحديثة وشجرة القرار <bdi dir=\"ltr\">(arbre de décision)</bdi>"], [
    H(["1. From Microservices Everywhere to Targeted Microservices", "1. Des microservices généralisés aux microservices ciblés", "1. من الخدمات المصغّرة في كل شي إلى الخدمات الموجّهة"]),
    P(["Instead of splitting every table into a microservice on day one, the 2026-2027 trend keeps a Modular Monolith core and extracts a Targeted Microservice ONLY when one of three real criteria holds: (1) vastly different load/scaling profile (e.g., Search or Medical Image Analysis), (2) a dedicated autonomous team, or (3) strict regulatory isolation (e.g., PCI-DSS Payment).", "Plutôt que tout découper dès le jour 1, on garde un noyau modulaire et on n'extrait un microservice ciblé que pour 3 raisons réelles : charge très différente (ex. recherche, analyse d'images), équipe dédiée, ou contrainte réglementaire (ex. paiement PCI-DSS).", "عوض ما نقسّمو كل شي من أوّل نهار، نخلّيو نواة معيارية <bdi dir=\"ltr\">(noyau modulaire)</bdi> ونستخرجو خدمة مصغّرة <bdi dir=\"ltr\">(microservice ciblé)</bdi> كان لثلاث أسباب: ضغط مختلف <bdi dir=\"ltr\">(charge très différente)</bdi> برشا، فريق مخصّص، ولا قيد قانوني <bdi dir=\"ltr\">(contrainte réglementaire)</bdi> كيف الخلاص."]),
    SL("assets/img/cours/arch/msc/p017_1.webp", "cours-Microservices · Slide 17", ["Evolutionary design: extracting services when justified.", "Conception évolutive : extraire des services quand c'est justifié.", "التصميم التطوّري <bdi dir=\"ltr\">(Conception évolutive)</bdi>: استخراج الخدمات وقت الحاجة الحقيقية."]),
    H(["2. Serverless (FaaS) and Edge-First", "2. Serverless (FaaS) et Edge-First", "2. الحوسبة بلا خادم Serverless والحافة Edge-First"]),
    TB([["Model", "Modèle", "النموذج"], ["Strengths", "Forces", "نقاط القوّة"], ["Limits / Tradeoffs", "Limites / Compromis", "الحدود"]], [
      [["Serverless (e.g., AWS Lambda)", "Serverless (ex. AWS Lambda)", "نموذج Serverless"], ["No server management; pay-per-execution (0 cost at idle); auto-scales from 0 to N on events.", "Aucun serveur à gérer ; paiement à l'exécution (0 au repos) ; scaling auto 0 -> N.", "بلا إدارة خوادم، تخلّص قدّ الاستعمال <bdi dir=\"ltr\">(paiement à l'exécution)</bdi> برك وتوسّع أوتوماتيكي <bdi dir=\"ltr\">(scaling auto)</bdi>."], ["Cold start latency; execution duration limit (e.g., 15 min max on AWS Lambda); vendor lock-in.", "Cold start (démarrage à froid) ; durée limitée (15 min AWS) ; vendor lock-in.", "تأخير البدء البارد <bdi dir=\"ltr\">(Cold start)</bdi>، مدّة محدودة (15 دق)، والارتباط بالمزوّد <bdi dir=\"ltr\">(vendor lock-in)</bdi>."]],
      [["Edge-First", "Edge-First", "نموذج Edge-First"], ["Runs cache, auth, and personalization on nodes close to users -> ultra-low latency, less core traffic, local data processing.", "Cache, auth et perso près de l'utilisateur -> faible latence, moins de trafic vers le cœur.", "معالجة قريبة من المستعمل: تأخير صغير <bdi dir=\"ltr\">(faible latence)</bdi> برشا وضغط أقل على المركز."], ["Limited compute/storage at edge nodes; heavy state stays in cloud region.", "Calcul/stockage limités en périphérie ; le lourd reste dans le cloud.", "القدرة محدودة في الحافة <bdi dir=\"ltr\">(périphérie)</bdi> والمعالجة الثقيلة تبقى في السحابة <bdi dir=\"ltr\">(cloud)</bdi>."]]
    ], ["Serverless vs Edge-First comparison.", "Comparaison Serverless vs Edge-First.", "مقارنة Serverless و Edge-First."]),
    SV('<svg viewBox="0 0 560 175" xmlns="http://www.w3.org/2000/svg"><g font-size="11.5" fill="currentColor"><rect x="180" y="8" width="200" height="36" rx="8" fill="#2F669022" stroke="#2F6690"/><text x="200" y="30">What is your main need?</text><rect x="8" y="102" width="124" height="62" rx="8" fill="#009E7322" stroke="#009E73"/><text x="20" y="122">Modular Monolith</text><text x="16" y="140">Unclear domain,</text><text x="16" y="155">small team</text><rect x="148" y="102" width="124" height="62" rx="8" fill="#E69F0022" stroke="#E69F00"/><text x="158" y="122">Targeted MS</text><text x="156" y="140">Heavy load / team /</text><text x="156" y="155">regulation</text><rect x="288" y="102" width="124" height="62" rx="8" fill="#CC79A722" stroke="#CC79A7"/><text x="315" y="122">Serverless</text><text x="296" y="140">Sporadic, event-</text><text x="296" y="155">driven bursts</text><rect x="428" y="102" width="124" height="62" rx="8" fill="#56B4E922" stroke="#2F6690"/><text x="455" y="122">Edge-First</text><text x="436" y="140">Global users,</text><text x="436" y="155">critical latency</text></g><g stroke="#2F6690" stroke-width="1.5" fill="none"><path class="flow" d="M220 44 L70 102"/><path class="flow" d="M260 44 L210 102"/><path class="flow" d="M300 44 L350 102"/><path class="flow" d="M340 44 L490 102"/></g></svg>', ["The course distribution decision tree: match the paradigm to your dominant constraint.", "L'arbre de décision de distribution du cours.", "شجرة قرار التوزيع <bdi dir=\"ltr\">(arbre de décision)</bdi> من الدرس."]),
    C("intuition", ["Fowler's 'MonolithFirst' rule", "La règle « MonolithFirst » de Martin Fowler", "قاعدة المونوليث أوّلا عند Fowler"], ["Almost every successful microservice architecture started as a well-structured monolith that was split once boundaries were clear. Starting distributed while the domain is still blurry locks wrong boundaries across network calls!", "Presque tous les succès microservices ont commencé par un monolithe bien structuré avant d'extraire des services quand les frontières étaient stables.", "تقريبا كل المشاريع الناجحة بدات بمونوليث منظّم <bdi dir=\"ltr\">(monolithe bien structuré)</bdi> واستخرجت الخدمات وقت اللي وضحت الحدود."]),
    C("example", ["Worked example: picking models for 3 workloads", "Exemple : choisir le bon modèle pour 3 charges", "مثال: اختيار النموذج لثلاث حالات"], ["1) Generating a monthly PDF invoice when an upload event fires -> Serverless (sporadic, 0 idle cost). 2) Authenticating JWT tokens and serving cached product pages to users in Tunis, Paris, and Tokyo -> Edge-First. 3) Core e-commerce orders + catalog for a 6-person startup -> Modular Monolith.", "1) Facture PDF sur événement -> Serverless. 2) Auth JWT + cache mondial -> Edge-First. 3) Cœur e-commerce petite équipe -> Monolithe modulaire.", "توليد فاتورة عند حدث يمشي بـ Serverless، والمصادقة القريبة للمستعمل بـ Edge-First، ونواة المشروع لفريق صغير بمونوليث معياري."]),
    Q(["Quick check: Distribution Paradigms", "Vérification rapide : Distribution", "تثبّت بسرعة: نماذج التوزيع"], [
      { q: ["Which workload is the BEST fit for Serverless (FaaS)?", "Quelle charge convient le MIEUX au Serverless (FaaS) ?", "أني حالة تصلح أكثر للـ Serverless؟"],
        o: [["Sporadic, event-triggered image thumbnail generation (pay-per-run, 0 at idle)", "Génération sporadique de miniatures déclenchée par upload (0 au repos)", "معالجة صور متقطّعة عند حدث (تخلّص عند التشغيل برك)"], ["A 4-hour continuous video rendering job", "Un calcul continu de 4 heures", "معالجة مستمرّة 4 ساعات"], ["Ultra-low-latency trading that cannot tolerate cold starts", "Trading haute fréquence sans tolérance au cold start", "تداول ما يتحمّلش تأخير البدء البارد"]],
        a: 0, w: [OK, ["Exceeds Serverless duration limits (e.g., 15 min on AWS Lambda).", "Dépasse la limite de durée (15 min AWS).", "يفوت الحدّ الأقصى للمدّة (15 دقيقة)."], ["Cold starts hurt strict sub-millisecond latency.", "Le cold start pénalise la latence stricte.", "البدء البارد يضرّ السرعة الفائقة."]],
        e: ["Serverless shines on bursty, short, event-driven tasks.", "Serverless excelle pour les tâches courtes, sporadiques et événementielles.", "يلمع في المهام القصيرة والمتقطّعة."] },
      { q: ["Which is NOT one of the 3 reasons to extract a Targeted Microservice?", "Lequel n'est PAS une des 3 raisons d'extraire un microservice ciblé ?", "شنوّة اللي موش من الأسباب الثلاثة لاستخراج خدمة مصغّرة؟"],
        o: [["Vastly different scaling/load profile", "Charge très différente", "ضغط وحمل مختلف برشا"], ["Because Netflix uses microservices", "Parce que Netflix utilise des microservices", "خاطر Netflix تستعملهم"], ["Strict regulatory constraint (e.g., PCI-DSS) or dedicated team", "Contrainte réglementaire ou équipe dédiée", "قيد قانوني ولا فريق مخصّص"]],
        a: 1, w: [["Valid reason.", "Raison valide.", "سبب صحيح."], OK, ["Valid reason.", "Raison valide.", "سبب صحيح."]],
        e: ["Never copy another company's scale without having their constraints.", "On ne copie jamais l'architecture d'un géant sans ses contraintes.", "ما نقلّدوش الشركات الكبرى بلا نفس القيود."] }
    ]),
    {
      t: "h2",
      text: { en: "3. The classic styles to recognise (exam January 2024)",
        fr: "3. Les styles classiques à reconnaître (examen janvier 2024)",
        aeb: "3. الأنواع الكلاسيكية اللي لازم تعرفها (امتحان جانفي 2024)" }
    },
    {
      t: "table",
      head: [
        { en: "Style", fr: "Style", aeb: "النوع" },
        { en: "Who decides, where is the data?", fr: "Qui décide, où sont les données ?", aeb: "شكون يقرّر ووين المعطيات؟" },
        { en: "Remember", fr: "À retenir", aeb: "احفظ" }
      ],
      rows: [
        [
          { en: "Client-server", fr: "Client-serveur", aeb: "حريف وخادم <bdi dir=\"ltr\">(Client-serveur)</bdi>" },
          { en: "The server processes and stores, the client asks.",
            fr: "Le serveur traite et stocke, le client demande.",
            aeb: "الخادم <bdi dir=\"ltr\">(serveur)</bdi> يخدم ويخزّن، والحريف <bdi dir=\"ltr\">(client)</bdi> يطلب." },
          { en: "Easy to maintain, but a central point.", fr: "Facile à maintenir, mais point central.", aeb: "ساهل في الصيانة، أمّا نقطة مركزية." }
        ],
        [
          { en: "3-tier", fr: "3-tiers", aeb: "ثلاثة مستويات <bdi dir=\"ltr\">(3-tiers)</bdi>" },
          { en: "Presentation, processing and database on separate machines.",
            fr: "Présentation, traitement et base sur des machines séparées.",
            aeb: "العرض <bdi dir=\"ltr\">(Présentation)</bdi> والمعالجة <bdi dir=\"ltr\">(traitement)</bdi> وقاعدة البيانات <bdi dir=\"ltr\">(base de données)</bdi> في مكينات مفرّقة." },
          { en: "One database, so atomic transactions and strong consistency.",
            fr: "Une seule base, donc transactions atomiques et cohérence forte.",
            aeb: "قاعدة وحدة، يعني معاملات ذرّية <bdi dir=\"ltr\">(transactions atomiques)</bdi> وتناسق قوي <bdi dir=\"ltr\">(cohérence forte)</bdi>." }
        ],
        [
          { en: "Pipe-and-filter", fr: "Pipe-and-filter", aeb: "أنابيب وفلاتر <bdi dir=\"ltr\">(Pipe-and-filter)</bdi>" },
          { en: "Each filter transforms the data and passes it on.",
            fr: "Chaque filtre transforme les données et les passe au suivant.",
            aeb: "كل فلتر <bdi dir=\"ltr\">(filtre)</bdi> يبدّل المعطيات ويعدّيهم للي بعدو." },
          { en: "Linear and sequential, like a compiler.",
            fr: "Linéaire et séquentiel, comme un compilateur.",
            aeb: "بالتتابع، كيما المترجم (<bdi dir=\"ltr\">compilateur).</bdi>" }
        ],
        [
          { en: "Master-worker", fr: "Master-worker", aeb: "رئيس وعمّال <bdi dir=\"ltr\">(Master-worker)</bdi>" },
          { en: "One master distributes the work to the workers.",
            fr: "Un maître distribue le travail aux ouvriers.",
            aeb: "رئيس واحد يفرّق الخدمة على العمّال." },
          { en: "Examples of the correction: Hadoop, MongoDB.",
            fr: "Exemples de la correction : Hadoop, MongoDB.",
            aeb: "أمثلة الإصلاح: <bdi dir=\"ltr\">Hadoop</bdi> و <bdi dir=\"ltr\">MongoDB.</bdi>" }
        ],
        [
          { en: "Peer-to-peer", fr: "Pair-à-pair", aeb: "ندّ للندّ <bdi dir=\"ltr\">(Pair-à-pair)</bdi>" },
          { en: "All the nodes are equal, nobody commands.",
            fr: "Tous les nœuds sont égaux, personne ne commande.",
            aeb: "العقد <bdi dir=\"ltr\">(nœuds)</bdi> الكل كيف كيف، وما فمّاش رئيس." },
          { en: "Example of the correction: blockchain.",
            fr: "Exemple de la correction : blockchain.",
            aeb: "مثال الإصلاح: <bdi dir=\"ltr\">blockchain.</bdi>" }
        ],
        [
          { en: "Ring", fr: "Anneau", aeb: "حلقة <bdi dir=\"ltr\">(Anneau)</bdi>" },
          { en: "Equal nodes placed on a ring, each one responsible for a part of the data.",
            fr: "Nœuds égaux placés sur un anneau, chacun responsable d'une partie des données.",
            aeb: "عقد <bdi dir=\"ltr\">(Nœuds)</bdi> متساوية على حلقة <bdi dir=\"ltr\">(anneau)</bdi>، وكل وحدة مسؤولة على جزء من المعطيات." },
          { en: "Example: Cassandra; the nodes exchange directly.",
            fr: "Exemple : Cassandra ; les nœuds échangent directement.",
            aeb: "مثال: <bdi dir=\"ltr\">Cassandra</bdi>، والعقد <bdi dir=\"ltr\">(nœuds)</bdi> يحكيو مع بعضهم ديراكت." }
        ]
      ],
      caption: { en: "The styles named in the exams of 2024 and 2026. The lesson that presents them is not in our files; the examples come from the official correction and from the Cassandra documentation.",
        fr: "Les styles cités dans les examens 2024 et 2026. La leçon qui les présente n'est pas dans nos fichiers ; les exemples viennent de la correction officielle et de la documentation de Cassandra.",
        aeb: "الأنواع اللي جاو في امتحانات 2024 و 2026. الدرس اللي يقدّمهم موش في ملفّاتنا، والأمثلة من الإصلاح الرسمي ومن وثائق <bdi dir=\"ltr\">Cassandra.</bdi>" }
    },
    {
      t: "callout",
      kind: "info",
      title: { en: "Layer or tier?", fr: "Couche ou tiers ?", aeb: "طبقة ولا مستوى؟" },
      text: { en: "A layer is a logical part of the code. A tier is a physical part: another process or another machine. A 3-layer application can run on a single tier.",
        fr: "Une couche est une partie logique du code. Un tiers est une partie physique : un autre processus ou une autre machine. Une application à 3 couches peut tourner sur un seul tiers.",
        aeb: "الطبقة <bdi dir=\"ltr\">(couche)</bdi> جزء منطقي من الكود. والمستوى <bdi dir=\"ltr\">(tiers)</bdi> جزء فيزيائي: <bdi dir=\"ltr\">processus</bdi> آخر ولا مكينة أخرى. تطبيق فيه 3 طبقات ينجّم يخدم على مكينة وحدة." }
    }
  ]);

  /* ---------- p04 lesson: Agentic AI & MCP, Sovereign Cloud, FinOps & Zero-Trust ---------- */
  pg("p04", ["From chatbots to MCP agents, plus Sovereign Cloud, FinOps and Zero-Trust security", "Des chatbots aux agents MCP, plus Cloud souverain, FinOps et sécurité Zero-Trust", "الذكاء الوكيل مع MCP، السحابة السيادية، FinOps وعدم الثقة"], [
    H(["1. Agentic AI, Context Engineering & MCP", "1. IA Agentique, Context Engineering et MCP", "1. الذكاء الوكيل وهندسة السياق وبروتوكول MCP"]),
    P(["Classic AI integration calls an LLM API with a single prompt and returns text. Agentic AI gives the system a goal: the agent runs an Agentic Loop -- Perceive -> Reason -> Act (via tools) -> Observe -- governed by Context Engineering (deciding what instructions, short/long memory, tools, and RAG documents enter the context window). <dfn data-g=\"mcp\">Model Context Protocol (MCP)</dfn> standardizes how AI apps (MCP Clients) connect to tools and data sources (MCP Servers: files, databases, business APIs) so integrations are reusable rather than custom point-to-point glue.", "L'IA agentique passe de « répondre » à « agir » via la boucle Percevoir -> Raisonner -> Agir (outil) -> Observer, guidée par le Context Engineering (instructions, mémoire, outils, RAG). Le protocole <dfn data-g=\"mcp\">MCP</dfn> standardise la connexion entre clients IA et serveurs d'outils/données.", "الذكاء الوكيل يتحوّل من مجرد جواب لفعل عبر دورة: إدراك، تفكير، تنفيذ بأداة، وملاحظة. وبروتوكول MCP يوحّد ربط تطبيقات الذكاء بالأدوات وقواعد البيانات باش نعاودو نستعملو نفس الربط."]),
    H(["2. Sovereign Cloud, FinOps and Zero-Trust", "2. Cloud souverain, FinOps et Zero-Trust", "2. السحابة السيادية و FinOps و Zero-Trust"]),
    TB([["Pillar", "Pilier", "الركيزة"], ["Core Definition", "Définition clé", "التعريف الأساسي"], ["Key Mechanisms", "Mécanismes clés", "الآليات الرئيسية"]], [
      [["Sovereign Cloud", "Cloud souverain", "السحابة السيادية <bdi dir=\"ltr\">(Cloud souverain)</bdi>"], ["Legal jurisdiction control & data residency (GDPR, NIS2, HDS).", "Contrôle juridique et localisation maîtrisée des données (RGPD, NIS2, HDS).", "سيادة قانونية ومكان معروف للبيانات."], ["Local hosting, encryption keys ownership, reversibility/portability.", "Hébergement local, maîtrise des clés, réversibilité.", "استضافة محليّة <bdi dir=\"ltr\">(Hébergement local)</bdi>، مفاتيح تشفير <bdi dir=\"ltr\">(maîtrise des clés)</bdi> وقابلية النقل <bdi dir=\"ltr\">(réversibilité)</bdi>."]],
      [["<dfn data-g=\"finops\">FinOps</dfn>", "<dfn data-g=\"finops\">FinOps</dfn>", "منهجية FinOps"], ["Cloud Financial Management for variable cloud spend.", "Maîtrise et optimisation des coûts variables du cloud.", "التحكّم في كلفة السحابة المتغيّرة <bdi dir=\"ltr\">(coûts variables du cloud)</bdi>."], ["3 steps (M-O-P): Measure (cost/team), Optimize (right-sizing, auto-shutdown), Operate (budgets, alerts).", "3 étapes : Mesurer, Optimiser, Piloter (budgets, alertes).", "قيس <bdi dir=\"ltr\">(Mesurer)</bdi>، تحسين <bdi dir=\"ltr\">(Optimiser)</bdi>، وقيادة مستمرّة <bdi dir=\"ltr\">(Piloter)</bdi>."]],
      [["<dfn data-g=\"zero_trust\">Zero-Trust</dfn>", "<dfn data-g=\"zero_trust\">Zero-Trust</dfn>", "عدم الثقة Zero-Trust"], ["'Never trust, always verify' (NIST SP 800-207), replacing perimeter firewalls that allow lateral movement.", "« Ne jamais faire confiance, toujours vérifier », remplaçant le périmétrique vulnérable au mouvement latéral.", "ما تثقش في حتّى طلب حتّى من الداخل، عكس الجدار المحيطي <bdi dir=\"ltr\">(pare-feu périmétrique)</bdi>."], ["Policy Engine checking identity (MFA), device & context on EVERY request; least privilege; micro-segmentation.", "Moteur de politiques vérifiant identité, appareil et contexte à chaque requête ; moindre privilège.", "تثبّت من الهوية والجهاز والسياق في كل طلب مع أقل صلاحية <bdi dir=\"ltr\">(moindre privilège)</bdi>."]]
    ], ["Infrastructure and security pillars of modern architecture.", "Piliers infrastructure et sécurité de l'architecture moderne.", "ركائز البنية التحتية والأمان الحديثة."]),
    {
      t: "slide",
      src: "assets/img/cours/arch/tac/p025_1.webp",
      ref: "Leçon 3-1 Architectural Tactics · Slide 25",
      caption: { en: "Security against usability: the course asks you to discuss this trade-off. Zero-Trust must verify without exhausting the user.",
        fr: "Sécurité contre utilisabilité : le cours demande de discuter ce compromis. Le Zero-Trust doit vérifier sans épuiser l'utilisateur.",
        aeb: "الأمان ضدّ سهولة الاستعمال <bdi dir=\"ltr\">(utilisabilité)</bdi>: الدرس يطلب باش تناقش التوازن هذا. <bdi dir=\"ltr\">Zero-Trust</bdi> لازم يتثبّت بلا ما يتعّب المستعمل." }
    },
    SV('<svg viewBox="0 0 560 155" xmlns="http://www.w3.org/2000/svg"><g font-size="11.5" fill="currentColor"><rect x="10" y="48" width="110" height="56" rx="8" fill="#2F669022" stroke="#2F6690"/><text x="22" y="72">AI Agent App</text><text x="22" y="90">(MCP Client)</text><rect x="175" y="48" width="145" height="56" rx="8" fill="#D55E0022" stroke="#D55E00"/><text x="190" y="70">Zero-Trust Policy</text><text x="186" y="88">ID + Least Priv</text><rect x="380" y="12" width="165" height="36" rx="6" fill="#009E7322" stroke="#009E73"/><text x="395" y="34">MCP Server: Records</text><rect x="380" y="60" width="165" height="36" rx="6" fill="#009E7322" stroke="#009E73"/><text x="395" y="82">MCP Server: Vector RAG</text><rect x="380" y="108" width="165" height="36" rx="6" fill="#E69F0022" stroke="#E69F00"/><text x="395" y="130">Human Guardrail</text></g><g stroke="#2F6690" stroke-width="1.8" fill="none"><path class="flow" d="M120 76 L175 76"/><path class="flow" d="M320 65 L380 30"/><path class="flow" d="M320 76 L380 78"/><path class="flow" stroke="#E69F00" d="M320 90 L380 126"/></g></svg>', ["Combining Agentic AI + MCP + Zero-Trust verification + Human-in-the-loop guardrails.", "Combinaison IA agentique + MCP + Zero-Trust + garde-fou humain.", "ربط الذكاء الوكيل عبر MCP مع حماية Zero-Trust وتثبّت بشري."]),
    C("intuition", ["Why perimeter security fails in modern cloud apps", "Pourquoi la sécurité périmétrique échoue aujourd'hui", "علاش الأمان المحيطي وحده ما عادش يكفي"], ["A castle moat (perimeter firewall) assumes everyone inside the walls is trustworthy. Once a single phishing attack gets inside, the attacker moves laterally from app -> DB -> API freely. Zero-Trust checks passports at EVERY room door!", "Un pare-feu périmétrique suppose le réseau interne fiable : un attaquant entré se déplace librement (mouvement latéral). Zero-Trust vérifie chaque porte.", "السور الخارجي يفترض إلّي الداخل الكل ثقة، فلو يدخل مهاجم يتنقّل بحرّية. الـ Zero-Trust يثبّت الهوية على كل باب وفي كل طلب."]),
    C("example", ["Worked example: the 5-paradigm synthesis table (Exam favorite!)", "Exemple : tableau de synthèse des 5 paradigmes", "مثال: جدول تلخيص الأنماط الخمسة"], ["1) Code: Layered -> Modular Monolith / Hexagonal / Onion / Clean. 2) Distribution: Microservices everywhere -> Targeted MS / Serverless / Edge. 3) Data flow: Sync REST -> EDA / CQRS / Data Mesh. 4) AI: API Chatbot -> Agentic + Context Eng + MCP. 5) Infra/Sec: Generic Cloud + Perimeter -> Sovereign Cloud + FinOps + Zero-Trust.", "1) Code : Couches -> Modulaire/Clean. 2) Distribution : MS partout -> MS ciblés/Serverless/Edge. 3) Flux : REST -> EDA/CQRS/Data Mesh. 4) IA : Chatbot -> Agentique/MCP. 5) Infra : Périmètre -> Souverain/FinOps/Zero-Trust.", "الأنماط الخمسة: هيكلة الكود، التوزيع، تدفق البيانات <bdi dir=\"ltr\">(Flux)</bdi>، الذكاء الوكيل <bdi dir=\"ltr\">(IA agentique)</bdi>، والبنية والأمان."]),
    Q(["Quick check: AI, FinOps & Zero-Trust", "Vérification rapide : IA, FinOps et Zero-Trust", "تثبّت بسرعة: الذكاء و FinOps و Zero-Trust"], [
      { q: ["What problem does Model Context Protocol (MCP) solve?", "Quel problème le protocole MCP résout-il ?", "شنوّة المشكل اللي يحلّو بروتوكول MCP؟"],
        o: [["Standardizing how AI applications connect to external tools and data sources so integrations are reusable", "Standardiser la connexion entre applications IA et outils/données pour éviter de refaire chaque intégration", "توحيد ربط تطبيقات الذكاء بالأدوات والبيانات باش نعاودو نستعملو نفس الربط"], ["Compressing JPEG images", "Compresser des images JPEG", "ضغط الصور"], ["Replacing HTTPS encryption", "Remplacer HTTPS", "تعويض HTTPS"]],
        a: 0, w: [OK, ["Unrelated.", "Sans rapport.", "ما عندوش علاقة."], ["MCP runs over secure transports, it does not replace TLS.", "MCP ne remplace pas TLS.", "ما يعوّضش التشفير."]],
        e: ["MCP defines a common client-server contract between AI apps and tools/data.", "MCP définit un contrat standard client IA <-> serveurs d'outils.", "يوحّد العلاقة بين التطبيق والأدوات."] },
      { q: ["What are the 3 continuous phases of FinOps?", "Quelles sont les 3 étapes continues du FinOps ?", "شنوّة المراحل الثلاثة متاع FinOps؟"],
        o: [["Measure, Optimize, Operate (Pilot)", "Mesurer, Optimiser, Piloter", "القيس، التحسين، والقيادة"], ["Code, Compile, Zip", "Coder, Compiler, Zipper", "كتابة وتجميع وضغط"], ["Trust, Ignore, Pay", "Faire confiance, Ignorer, Payer", "الثقة والتجاهل والدفع"]],
        a: 0, w: [OK, ["Build steps, not cloud financial management.", "Étapes de build.", "مراحل بناء كود."], ["Opposite of FinOps.", "L'opposé du FinOps.", "عكس FinOps تماما."]],
        e: ["FinOps = Measure costs per team/service, Optimize sizing/shutdowns, Operate budgets & alerts.", "FinOps : Mesurer -> Optimiser -> Piloter.", "قيس المصاريف، تحسين الموارد، وقيادة الميزانية."] }
    ])
  ]);

  /* ---------- p05 graded quiz ---------- */
  pg("p05", ["Graded QCM on Modern Architecture Trends (Chapter 4)", "QCM noté sur les tendances d'architecture moderne (Chapitre 4)", "اختبار مقيّم في اتّجاهات الهندسة الحديثة"], [
    Q(["QCM: Modern Architecture Trends (10 questions)", "QCM : Tendances modernes (10 questions)", "أسئلة اختيار: الاتّجاهات الحديثة (10 أسئلة)"], [
      { q: ["Which author proposed Hexagonal Architecture (Ports & Adapters) in 2005?", "Quel auteur a proposé l'architecture hexagonale en 2005 ?", "شكون اقترح الهندسة السداسية في 2005؟"],
        o: [["Alistair Cockburn", "Alistair Cockburn", "أليستر كوكبورن"], ["Jeffrey Palermo", "Jeffrey Palermo", "جيفري باليرمو"], ["Robert C. Martin", "Robert C. Martin", "روبرت مارتن"]],
        a: 0, w: [OK, ["Palermo proposed Onion (2008).", "Palermo a proposé Onion (2008).", "باليرمو متاع Onion في 2008."], ["Martin proposed Clean (2012).", "Martin a proposé Clean (2012).", "مارتن متاع Clean في 2012."]],
        e: ["H-5 (Cockburn 2005), O-8 (Palermo 2008), C-12 (Martin 2012).", "H-5, O-8, C-12.", "السداسية 2005، Onion 2008، Clean 2012."] },
      { q: ["In Hexagonal, Onion, and Clean architectures, all source-code dependencies point:", "Dans Hexagonale, Onion et Clean, toutes les dépendances de code pointent :", "في السداسية و Onion و Clean، تبعيات الكود تتّجه ديما:"],
        o: [["Inward toward the business domain", "Vers l'intérieur (le domaine métier)", "للداخل نحو المجال المهني"], ["Outward toward SQL and frameworks", "Vers l'extérieur (SQL et frameworks)", "للخارج نحو SQL"], ["In cycles", "En cycles", "في دوائر"]],
        a: 0, w: [OK, ["That couples domain logic to volatile frameworks.", "Cela couple le domaine aux frameworks.", "هذاك يربط المجال بالأدوات."], ["Cycles violate ADP.", "Les cycles violent ADP.", "الدوائر ممنوعة."]],
        e: ["The domain depends on nothing external, keeping it pure and testable.", "Le domaine ne dépend d'aucun outil externe.", "المجال يبقى صافي وساهل للاختبار."] },
      { q: ["In MVVM, does the ViewModel hold a direct reference to the View?", "Dans MVVM, le ViewModel détient-il une référence directe vers la Vue ?", "في MVVM، هل الـ ViewModel عندو مرجع مباشر للواجهة View؟"],
        o: [["No, the View binds to ViewModel properties via data binding", "Non, la Vue est reliée aux propriétés du ViewModel (data binding)", "لا، الواجهة هي اللي تتربط بخصائص ViewModel"], ["Yes, tightly coupled", "Oui, couplage fort", "إيه مربوطين بقوّة"], ["MVVM has no ViewModel", "MVVM n'a pas de ViewModel", "ما فمّاش ViewModel"]],
        a: 0, w: [OK, ["In MVP Presenter references View, whereas in MVVM ViewModel does not.", "C'est en MVP que le Presenter référence la Vue.", "هذاك في MVP موش MVVM."], ["VM stands for ViewModel.", "VM signifie ViewModel.", "الاختصار هو ViewModel."]],
        e: ["MVVM decouples ViewModel from View, simplifying unit testing.", "MVVM découple le ViewModel de la Vue.", "فصل ViewModel على View يسهّل الاختبار."] },
      { q: ["What are the 4 steps of the Agentic Loop?", "Quelles sont les 4 étapes de la boucle agentique ?", "شنوّة خطوات الدورة الوكيلة الأربعة؟"],
        o: [["Perceive -> Reason -> Act (tool) -> Observe", "Percevoir -> Raisonner -> Agir (outil) -> Observer", "إدراك، تفكير، فعل بأداة، وملاحظة"], ["Login -> Logout -> Sleep -> Repeat", "Login -> Logout -> Dormir", "دخول وخروج"], ["Write -> Delete -> Drop -> Crash", "Écrire -> Supprimer -> Planter", "كتابة ومسح"]],
        a: 0, w: [OK, ["Not the agentic loop.", "Pas la boucle agentique.", "موش هاذي."], ["Not the agentic loop.", "Pas la boucle agentique.", "موش هاذي."]],
        e: ["Mnemonic P-R-A-O: Perceive, Reason, Act, Observe.", "P-R-A-O : Percevoir, Raisonner, Agir, Observer.", "الأربعة خطوات بالترتيب."] },
      { q: ["What is the main driver behind Sovereign Cloud adoption?", "Quel est le moteur principal du Cloud souverain ?", "شنوّة الدافع الأساسي لاعتماد السحابة السيادية؟"],
        o: [["Regulatory compliance and legal control over data residency (GDPR, NIS2, HDS)", "Conformité réglementaire et contrôle juridique des données (RGPD, NIS2, HDS)", "الامتثال القانوني والسيادة على مكان البيانات"], ["Eliminating all security checks", "Supprimer la sécurité", "إلغاء الأمان"], ["Paying more for cold starts", "Payer plus pour le cold start", "دفع أكثر للبدء البارد"]],
        a: 0, w: [OK, ["Sovereign cloud strengthens compliance and security.", "Il renforce la sécurité et la conformité.", "بالعكس يقوّي الامتثال والأمان."], ["Unrelated.", "Sans rapport.", "ما عندوش علاقة."]],
        e: ["Health, banking, and public sectors require strict jurisdictional sovereignty and reversibility.", "Santé et secteur public exigent souveraineté juridique et réversibilité.", "الصحّة والبنوك يطلبو سيادة قانونية واضحة."] },
      { q: ["What security flaw makes traditional perimeter firewalls insufficient?", "Quelle faille rend la sécurité périmétrique traditionnelle insuffisante ?", "شنوّة الثغرة اللي تخلي الأمان المحيطي القديم غير كافي؟"],
        o: [["Once an attacker breaches the perimeter, implicit internal trust allows free lateral movement", "Une fois le pare-feu franchi, la zone interne de confiance permet le mouvement latéral libre", "بمجرّد ما يدخل المهاجم يلقى الداخل الكل ثقة ويتنقّل بحرّية"], ["Firewalls cannot filter IP addresses", "Les pare-feux ne filtrent pas les IP", "ما يفلترش العناوين"], ["Zero-Trust disables encryption", "Zero-Trust désactive le chiffrement", "نموذج Zero-Trust يلغي التشفير"]],
        a: 0, w: [OK, ["Firewalls do filter IPs, but cannot stop insider or post-breach lateral movement alone.", "Ils filtrent les IP mais pas le mouvement latéral interne.", "المشكل في الحركة الداخلية بعد الاختراق."], ["Zero-Trust relies heavily on end-to-end encryption.", "Zero-Trust repose sur le chiffrement.", "بالعكس يفرض التشفير الكامل."]],
        e: ["Zero-Trust eliminates implicit network trust via per-request verification and micro-segmentation.", "Zero-Trust supprime la confiance implicite par vérification à chaque requête.", "عدم الثقة يتحقّق في كل طلب ويمنع التنقّل الجانبي."] },
      { q: ["What are the 3 pillars of OpenTelemetry observability?", "Quels sont les 3 piliers d'observabilité d'OpenTelemetry ?", "شنوّة الركائز الثلاثة للمراقبة في OpenTelemetry؟"],
        o: [["Traces, Metrics, Logs", "Traces, Métriques, Logs", "التتبّع، المقاييس، والسجلّات"], ["HTML, CSS, JS", "HTML, CSS, JS", "لغات الواب"], ["CPU, RAM, GPU", "CPU, RAM, GPU", "قطع الحاسوب"]],
        a: 0, w: [OK, ["Frontend languages.", "Langages front-end.", "لغات واجهة."], ["Hardware components.", "Composants matériels.", "عتاد."]],
        e: ["Distributed traces, numeric metrics, and structured logs give full visibility across services.", "Traces distribuées, métriques et logs structurés.", "التتبّع والمقاييس والسجلّات يعطيو رؤية كاملة."] },
      { q: ["Which distribution model places caching and auth closest to globally dispersed users?", "Quel modèle place cache et authentification au plus près d'utilisateurs dispersés ?", "أنو نموذج يحطّ الـ Cache والمصادقة أقرب ما يكون للمستعملين الموزّعين عالميا؟"],
        o: [["Edge-First", "Edge-First", "نموذج Edge-First"], ["Single on-premise monolith", "Monolithe unique sur site", "مونوليث واحد محلي"], ["Batch nightly cron", "Batch nocturne", "معالجة ليلية"]],
        a: 0, w: [OK, ["High round-trip latency for distant users.", "Forte latence pour les utilisateurs éloignés.", "بطيء للمستعملين البعاد."], ["Not interactive low-latency.", "Pas temps réel.", "موش فوري."]],
        e: ["Edge nodes slash round-trip latency and offload traffic from central cloud regions.", "Les nœuds Edge réduisent la latence et soulagent le cœur cloud.", "نقاط الحافة تنقّص التأخير وتخفّف الضغط على المركز."] },
      { tf: true, q: ["In SmartHealth 2026, the AI pre-diagnosis assistant must remain a decision-support tool validated by a human clinician (guardrail).", "Dans SmartHealth 2026, l'assistant IA de pré-diagnostic doit rester validé par un praticien humain (garde-fou).", "في مشروع SmartHealth، مساعد الذكاء الاصطناعي يبقى للمساعدة ولازم الطبيب يصادق على التشخيص."],
        e: ["Autonomous medical actions carry huge liability; human-in-the-loop guardrails are mandatory.", "La responsabilité médicale impose une validation humaine.", "المسؤولية الطبية تفرض وجود تثبّت بشري إجباري."] },
      { tf: false, q: ["There exists one universal architecture that fits every software project regardless of team size, load, or regulations.", "Il existe une architecture universelle valable pour tout projet quels que soient l'équipe, la charge ou les lois.", "فمّا هندسة وحدة مثالية تصلح لكل المشاريع مهما كان حجم الفريق والضغط."],
        e: ["Golden rule of Chapter 4: there is NO universal architecture -- only explicit tradeoffs matched to real context.", "Règle d'or du Chapitre 4 : aucune architecture universelle, uniquement des compromis contextualisés.", "ما فمّاش هندسة سحرية واحدة؛ كل اختيار هو مفاضلة حسب السياق."] }
    ], true),
    { t: "h2", text: { en: "Flashcards", fr: "Cartes de révision", aeb: "بطاقات المراجعة" } },
    {
      t: "flash",
      cards: [
        {
          id: "m5f1",
          q: { en: "What is a modular monolith?", fr: "Qu'est-ce qu'un monolithe modulaire ?" },
          a: { en: "One single deployment, but modules with strict borders: public interfaces and one schema per module.",
            fr: "Un seul déploiement, mais des modules aux frontières strictes : interfaces publiques et un schéma par module." }
        },
        {
          id: "m5f2",
          q: { en: "What rule do hexagonal, onion and clean architectures share?", fr: "Quelle règle partagent les architectures hexagonale, onion et clean ?" },
          a: { en: "Code dependencies point only inwards, to the business domain.",
            fr: "Les dépendances du code pointent seulement vers l'intérieur, vers le domaine métier." }
        },
        {
          id: "m5f3",
          q: { en: "Inbound port or outbound port?", fr: "Port entrant ou port sortant ?" },
          a: { en: "Inbound: what the application offers. Outbound: what it needs (database, payment). An adapter implements the outbound port.",
            fr: "Entrant : ce que l'application offre. Sortant : ce dont elle a besoin (base, paiement). Un adaptateur implémente le port sortant." }
        },
        {
          id: "m5f4",
          q: { en: "Hexagonal, onion, clean: authors and years?", fr: "Hexagonale, onion, clean : auteurs et années ?" },
          a: { en: "Cockburn 2005, Palermo 2008, Robert C. Martin 2012.", fr: "Cockburn 2005, Palermo 2008, Robert C. Martin 2012." }
        },
        {
          id: "m5f5",
          q: { en: "MVC, MVP, MVVM: who links the view?", fr: "MVC, MVP, MVVM : qui relie la vue ?" },
          a: { en: "MVC: a controller handles the input. MVP: a presenter is in the middle. MVVM: data binding, and the ViewModel does not know the view.",
            fr: "MVC : un contrôleur traite l'entrée. MVP : un présentateur est au milieu. MVVM : liaison de données, et le ViewModel ne connaît pas la vue." }
        },
        {
          id: "m5f6",
          q: { en: "Three good reasons to extract a microservice?", fr: "Trois bonnes raisons d'extraire un microservice ?" },
          a: { en: "A very different load, an autonomous team, a strict legal constraint.",
            fr: "Une charge très différente, une équipe autonome, une contrainte réglementaire stricte." }
        },
        {
          id: "m5f7",
          q: { en: "When is serverless a good choice, and what is its limit?", fr: "Quand choisir le serverless, et quelle est sa limite ?" },
          a: { en: "Short and rare tasks triggered by an event: zero cost at rest. Limits: cold start, maximum duration, dependence on the provider.",
            fr: "Tâches courtes et rares déclenchées par un événement : coût nul au repos. Limites : démarrage à froid, durée maximale, dépendance au fournisseur." }
        },
        {
          id: "m5f8",
          q: { en: "What does MCP standardise?", fr: "Que standardise MCP ?" },
          a: { en: "The way an AI application connects to tools and data sources, so that a connector can be reused.",
            fr: "La façon dont une application d'IA se connecte aux outils et aux données, pour qu'un connecteur soit réutilisable." }
        },
        {
          id: "m5f9",
          q: { en: "What is the loop of an agent?", fr: "Quelle est la boucle d'un agent ?" },
          a: { en: "Perceive, reason, act with a tool, observe the result, and start again.",
            fr: "Percevoir, raisonner, agir avec un outil, observer le résultat, puis recommencer." }
        },
        {
          id: "m5f10",
          q: { en: "What does Zero-Trust change?", fr: "Que change le Zero-Trust ?" },
          a: { en: "Being inside the network gives no right. Each request is checked: identity, device, context, with the least privilege.",
            fr: "Être dans le réseau ne donne aucun droit. Chaque requête est vérifiée : identité, appareil, contexte, avec le moindre privilège." }
        },
        {
          id: "m5f11",
          q: { en: "What are the three phases of FinOps?", fr: "Quelles sont les trois phases de FinOps ?" },
          a: { en: "Measure, optimise, operate.", fr: "Mesurer, optimiser, piloter." }
        }
      ]
    }
  ]);

  /* ---------- p06 TD: SmartHealth 2026 Capstone ---------- */
  pg("p06", ["Full 3-phase architectural design of SmartHealth 2026 (Capstone Case Study)", "Étude de cas complète en 3 phases : Projet SmartHealth 2026", "دراسة حالة كاملة لمشروع SmartHealth 2026"], [
    {
      t: "callout",
      kind: "warning",
      title: { en: "A project, not an exam; no official correction",
        fr: "Un projet, pas un examen ; pas de correction officielle",
        aeb: "مشروع موش امتحان، وما فمّاش إصلاح رسمي" },
      text: { en: "This is the full statement of the course project (2 pages). The answers are a proposed solution, not an official correction. They follow the course and a student project report found in the course files; the figures (response times, volumes) are design hypotheses and were not measured.",
        fr: "Voici l'énoncé complet du projet du cours (2 pages). Les réponses sont une solution proposée, pas une correction officielle. Elles suivent le cours et un rapport de projet d'étudiants présent dans les fichiers ; les chiffres (temps de réponse, volumes) sont des hypothèses de conception et n'ont pas été mesurés.",
        aeb: "هذا النصّ الكامل متاع مشروع الكورس (زوز صفحات). الحلّ مقترح، موش إصلاح رسمي. تبّعنا الدرس وتقرير متاع مشروع طلبة موجود في الملفّات. الأرقام (الوقت، الحجم) فرضيّات متاع تصميم، ما تقاسوش." }
    },
    {
      t: "exercise",
      title: { en: "SmartHealth 2026 project, Phase 1: requirements and architecture", fr: "Projet SmartHealth 2026, phase 1 : exigences et architecture" },
      source: "Projet_Architecture_Logicielle.pdf · INSAT, Architectures Modernes",
      official: false,
      statement: { en: "<p><i>Translation (the original is in French).</i></p><p><b>TECHNICAL FILE: PROJECT. Software architecture design and modern patterns.</b> Module: Modern Architectures, from foundations to trends.</p><p><b>Presentation of the work module</b></p><ul><li>Integrated application combining the foundations of architecture, quality attributes, trade-offs and architectural concepts (Hexagonal, EDA, CQRS, AI/MCP, Zero-Trust, FinOps).</li><li>Teaching objective: master architectural compromises and move from theoretical rules to a clean software implementation.</li></ul><p><b>Project: \"SmartHealth 2026\" platform. 1. Context and business stakes</b></p><p>The e-health company SmartHealth is deploying its new global platform of connected telemedicine. The system must interconnect patients, practitioners and medical IoT equipment (cardiac and glucose sensors in real time), while providing an AI assistant for pre-diagnosis based on the automated analysis of records and medical rules.</p><p>The platform expects a rapid move from 1,000 to more than 1,000,000 active users. It is subject to the strict regulations on the protection of health data (GDPR, NIS2, HDS). The students must design the global architecture and justify their choices according to the principles studied in the course.</p><p><b>2. Deliverables. Phase 1: requirements analysis and architecture</b></p><ul><li>Identification of the requirements: list 3 priority functional requirements (FR) and 5 non-functional requirements (NFR / quality attributes). Write a measurable quality scenario with 6 elements (Source, Stimulus, Environment, Artifact, Response, Measure) for performance under load.</li><li>Architectural trade-off grid: distinguish global architecture decisions from simple local design. Select 3 major technical choices and evaluate them with the grid of 4 criteria: scope, cost of change, impact on the NFR, and stakeholders.</li><li>Hexagonal design (Clean Architecture): draw the hexagonal diagram of the subsystem \"Consultation Management\". Clearly identify the business domain (entities, value objects, business rules), the inbound/outbound ports and the adapters (REST API, database, SMTP/SMS client).</li></ul>",
        fr: "<p><b>DOSSIER TECHNIQUE : PROJET. Conception Architecture Logicielle et Patterns Modernes.</b> Module: Architectures Modernes — Des Fondations aux Tendances</p><p><b>PRÉSENTATION DU MODULE DE TRAVAIL</b></p><ul><li>Application intégrée combinant les fondations d'architecture, attributs de qualité, arbitrages et les concepts architecturale (Hexagonale, EDA, CQRS, IA/MCP, Zero-Trust, FinOps).</li><li>Objectif pédagogique: Maîtriser les compromis architecturaux et passer des règles théoriques à l'implémentation logicielle propre.</li></ul><p><b>Projet : Plateforme « SmartHealth 2026 ». 1. Contexte &amp; Enjeux Métier</b></p><p>L'entreprise e-Santé SmartHealth déploie sa nouvelle plateforme globale de télé-médecine connectée. Le système doit interconnecter les patients, les praticiens et les équipements IoT médicaux (capteurs cardiaques, glycémiques temps réel) tout en fournissant un assistant IA d'aide au pré-diagnostic basé sur l'analyse automatisée de dossiers et de règles médicales.</p><p>La plateforme anticipe un passage rapide de 1 000 à plus de 1 000 000 d'utilisateurs actifs. Elle est soumise aux réglementations strictes relatives à la protection des données de santé (RGPD, NIS2, HDS). Les étudiants doivent concevoir l'architecture globale et justifier leurs choix selon les principes étudiés dans le cours.</p><p><b>2. Livrables et Travail Exigé de l'Étudiant. Phase 1 : Analyse des Exigences &amp; Architecture</b></p><ul><li>Identification des Exigences : Lister 3 Besoins Fonctionnels (BF) prioritaires et 5 Besoins Non-Fonctionnels (BNF / attributs de qualité). Rédiger un scénario de qualité mesurable à 6 éléments (Source, Stimulus, Environnement, Artefact, Réponse, Mesure) pour la performance sous charge.</li><li>Grille d'Arbitrage Architectural : Différencier les décisions d'architecture globale du simple design local. Sélectionner 3 choix techniques majeurs et les évaluer selon la grille des 4 critères : portée, coût de changement, impact sur les BNF, et parties prenantes.</li><li>Conception Hexagonale (Clean Architecture) : Représenter le schéma hexagonal du sous-système de « Gestion des Consultations ». Identifier clairement le Domaine Métier (entités, objets valeurs, règles métier), les Ports Entrants/Sortants et les Adaptateurs (API REST, base de données, client SMTP/SMS).</li></ul>" },
      solution: {
        blocks: [
          { t: "p", text: { en: "<b>1. Requirements.</b>", fr: "<b>1. Exigences.</b>" } },
          {
            t: "table",
            head: ["N", { en: "Requirement", fr: "Besoin" }, { en: "Verifiable content", fr: "Contenu vérifiable" }, "MoSCoW"],
            rows: [
              [
                { en: "FR1", fr: "BF1" },
                { en: "Manage a teleconsultation", fr: "Gérer une téléconsultation" },
                { en: "Schedule, start, validate with a report, cancel, find the history",
                  fr: "Planifier, démarrer, valider avec compte rendu, annuler, retrouver l'historique" },
                "Must"
              ],
              [
                { en: "FR2", fr: "BF2" },
                { en: "Monitor remotely", fr: "Surveiller à distance" },
                { en: "Receive cardiac and glucose measurements, alert the practitioner by medical rules",
                  fr: "Recevoir les mesures cardiaques et glycémiques, alerter le praticien selon des règles médicales" },
                "Must"
              ],
              [
                { en: "FR3", fr: "BF3" },
                { en: "Help the pre-diagnosis", fr: "Aider au pré-diagnostic" },
                { en: "Propose a draft with its sources; the practitioner decides", fr: "Proposer un brouillon avec ses sources ; le praticien décide" },
                "Should"
              ],
              [
                { en: "NFR1", fr: "BNF1" },
                "Performance",
                { en: "At peak: reads in 300 ms at most and commands in 500 ms at most for 95% of requests",
                  fr: "En pointe : lectures en 300 ms au plus et commandes en 500 ms au plus pour 95 % des requêtes" },
                "Must"
              ],
              [
                { en: "NFR2", fr: "BNF2" },
                { en: "Scalability", fr: "Scalabilité" },
                { en: "From 1,000 to 1,000,000 users by adding instances", fr: "De 1 000 à 1 000 000 d'utilisateurs en ajoutant des instances" },
                "Must"
              ],
              [
                { en: "NFR3", fr: "BNF3" },
                { en: "Availability", fr: "Disponibilité" },
                { en: "99.9% per month, i.e. about 43 min of stop at most in 30 days", fr: "99,9 % par mois, soit environ 43 min d'arrêt au plus sur 30 jours" },
                "Must"
              ],
              [
                { en: "NFR4", fr: "BNF4" },
                { en: "Security, auditability", fr: "Sécurité, auditabilité" },
                { en: "100% of accesses to a record authorised and recorded; data encrypted",
                  fr: "100 % des accès au dossier autorisés et tracés ; données chiffrées" },
                "Must"
              ],
              [
                { en: "NFR5", fr: "BNF5" },
                { en: "Maintainability", fr: "Maintenabilité" },
                { en: "No forbidden dependency between modules, checked at each delivery",
                  fr: "Aucune dépendance interdite entre modules, vérifiée à chaque livraison" },
                "Must"
              ]
            ]
          },
          {
            t: "p",
            text: { en: "GDPR, NIS2 and HDS are <b>constraints</b>: imposed, not negotiable, unlike a quality level.<br><b>Scenario, performance under load:</b>",
              fr: "RGPD, NIS2 et HDS sont des <b>contraintes</b> : imposées, non négociables, contrairement à un niveau de qualité.<br><b>Scénario, performance sous charge :</b>" }
          },
          {
            t: "table",
            head: [{ en: "Element", fr: "Élément" }, { en: "Content", fr: "Contenu" }],
            rows: [
              [
                "Source",
                { en: "100,000 connected patients and practitioners", fr: "100 000 patients et praticiens connectés" }
              ],
              [
                "Stimulus",
                { en: "Requests go from 1,000 to 5,000 per second in 5 min", fr: "Les requêtes passent de 1 000 à 5 000 par seconde en 5 min" }
              ],
              [
                { en: "Environment", fr: "Environnement" },
                { en: "Overload (epidemic peak), in production", fr: "Surcharge (pic épidémique), en production" }
              ],
              [
                { en: "Artifact", fr: "Artefact" },
                { en: "API Gateway, module Consultations, read database", fr: "API Gateway, module Consultations, base de lecture" }
              ],
              [
                { en: "Response", fr: "Réponse" },
                { en: "Instances are added; histories come from the read database; deferrable work waits in the queue",
                  fr: "Des instances sont ajoutées ; les historiques viennent de la base de lecture ; les tâches différables attendent dans la file" }
              ],
              [
                { en: "Measure", fr: "Mesure" },
                { en: "95% of reads in 300 ms, errors under 0.1%, no confirmed validation lost",
                  fr: "95 % des lectures en 300 ms, moins de 0,1 % d'erreurs, aucune validation confirmée perdue" }
              ]
            ]
          },
          {
            t: "p",
            text: { en: "<b>2. Trade-off grid.</b> A decision is architectural as soon as one of the four criteria is \"yes\". Local design, for contrast: choosing the JSON library of an adapter, or extracting a private method.",
              fr: "<b>2. Grille d'arbitrage.</b> Une décision est architecturale dès qu'un des quatre critères est « oui ». Design local, par contraste : choisir la bibliothèque JSON d'un adaptateur, ou extraire une méthode privée." }
          },
          {
            t: "table",
            head: [
              { en: "Criterion", fr: "Critère" },
              { en: "A. Modular monolith, imaging apart", fr: "A. Monolithe modulaire, imagerie à part" },
              { en: "B. Events between modules", fr: "B. Événements entre modules" },
              { en: "C. CQRS for the histories", fr: "C. CQRS pour les historiques" }
            ],
            rows: [
              [
                { en: "Scope", fr: "Portée" },
                { en: "Whole system", fr: "Tout le système" },
                { en: "All modules that produce or consume", fr: "Tous les modules producteurs ou consommateurs" },
                { en: "One module and one more database", fr: "Un module et une base de plus" }
              ],
              [
                { en: "Cost of change", fr: "Coût de changement" },
                { en: "Medium if the borders hold, very high otherwise", fr: "Moyen si les frontières tiennent, très élevé sinon" },
                { en: "High: contracts, error recovery", fr: "Élevé : contrats, reprise sur erreur" },
                { en: "Medium: the read database can be rebuilt", fr: "Moyen : la base de lecture se reconstruit" }
              ],
              [
                { en: "Impact on NFR", fr: "Impact sur les BNF" },
                { en: "+ maintainability, performance; - scaling module by module", fr: "+ maintenabilité, performance ; - mise à l'échelle par module" },
                { en: "+ availability, scalability; - immediate consistency, debugging", fr: "+ disponibilité, scalabilité ; - cohérence immédiate, débogage" },
                { en: "+ speed of reads; - freshness, duplicated data to protect", fr: "+ rapidité des lectures ; - fraîcheur, données dupliquées à protéger" }
              ],
              [
                { en: "Stakeholders", fr: "Parties prenantes" },
                { en: "Management, developers, operations", fr: "Direction, développeurs, exploitation" },
                { en: "Practitioners, billing, operations", fr: "Praticiens, facturation, exploitation" },
                { en: "Practitioners, patients, data protection officer", fr: "Praticiens, patients, délégué à la protection des données" }
              ],
              ["Verdict", "Architecture", "Architecture", "Architecture"]
            ]
          },
          { t: "p", text: { en: "<b>3. Hexagon of \"Consultation Management\".</b>", fr: "<b>3. Hexagone de la « Gestion des Consultations ».</b>" } },
          {
            t: "svg",
            svg: { en: "<svg viewBox=\"0 0 780 370\" width=\"780\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><polygon points=\"230,40 550,40 640,180 550,320 230,320 140,180\" fill=\"#2F669014\" stroke=\"#2F6690\" stroke-width=\"2\"/><text x=\"390\" y=\"32\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"13\">Application: ports</text><rect x=\"290\" y=\"85\" width=\"200\" height=\"190\" rx=\"14\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"2.2\"/><text x=\"390\" y=\"185\" text-anchor=\"middle\"></text><text x=\"390\" y=\"108\" text-anchor=\"middle\" font-weight=\"700\">DOMAIN</text><text x=\"390\" y=\"138\" text-anchor=\"middle\" font-size=\"12\">Entity: Consultation</text><text x=\"390\" y=\"164\" text-anchor=\"middle\" font-size=\"12\">Value objects: TimeSlot,</text><text x=\"390\" y=\"190\" text-anchor=\"middle\" font-size=\"12\">Report, PatientId</text><text x=\"390\" y=\"216\" text-anchor=\"middle\" font-size=\"12\">Rules: no overlap,</text><text x=\"390\" y=\"242\" text-anchor=\"middle\" font-size=\"12\">report required to validate</text><rect x=\"5\" y=\"60\" width=\"115\" height=\"50\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"62.5\" y=\"90\" text-anchor=\"middle\">REST API</text><rect x=\"5\" y=\"250\" width=\"115\" height=\"50\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"62.5\" y=\"280\" text-anchor=\"middle\">Web / mobile</text><line x1=\"62\" y1=\"250\" x2=\"62\" y2=\"122\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"62,112 57,122 67,122\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"172\" y=\"150\" width=\"100\" height=\"60\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"222\" y=\"170\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"11\">In ports</text><text x=\"222\" y=\"185\" text-anchor=\"middle\" font-size=\"11\">Schedule</text><text x=\"222\" y=\"200\" text-anchor=\"middle\" font-size=\"11\">Validate</text><line x1=\"120\" y1=\"95\" x2=\"167.8\" y2=\"141.1\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"175,148 171.3,137.5 164.3,144.7\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"272\" y1=\"180\" x2=\"280\" y2=\"180\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"290,180 280,175 280,185\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"508\" y=\"140\" width=\"108\" height=\"80\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"562\" y=\"162.5\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"11\">Out ports</text><text x=\"562\" y=\"177.5\" text-anchor=\"middle\" font-size=\"11\">Repository</text><text x=\"562\" y=\"192.5\" text-anchor=\"middle\" font-size=\"11\">Notifier</text><text x=\"562\" y=\"207.5\" text-anchor=\"middle\" font-size=\"11\">EventPublisher</text><line x1=\"490\" y1=\"180\" x2=\"498\" y2=\"180\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"508,180 498,175 498,185\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"660\" y=\"40\" width=\"115\" height=\"48\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"717.5\" y=\"69\" text-anchor=\"middle\" font-size=\"12\">Database</text><rect x=\"660\" y=\"156\" width=\"115\" height=\"48\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"717.5\" y=\"185\" text-anchor=\"middle\" font-size=\"12\">SMTP / SMS</text><rect x=\"660\" y=\"272\" width=\"115\" height=\"48\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"717.5\" y=\"301\" text-anchor=\"middle\" font-size=\"12\">Event bus</text><line x1=\"660\" y1=\"75\" x2=\"622.9\" y2=\"141.3\" stroke=\"#E69F00\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polygon points=\"618,150 627.2,143.7 618.5,138.8\" fill=\"#E69F00\" stroke=\"#E69F00\"/><line x1=\"660\" y1=\"180\" x2=\"628\" y2=\"180\" stroke=\"#E69F00\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polygon points=\"618,180 628,185 628,175\" fill=\"#E69F00\" stroke=\"#E69F00\"/><line x1=\"660\" y1=\"285\" x2=\"623\" y2=\"220.7\" stroke=\"#E69F00\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polygon points=\"618,212 618.7,223.2 627.3,218.2\" fill=\"#E69F00\" stroke=\"#E69F00\"/><text x=\"390\" y=\"355\" text-anchor=\"middle\" font-size=\"12\">Dashed: the adapter implements the port. All code dependencies point to the domain.</text></g></svg>",
              fr: "<svg viewBox=\"0 0 780 370\" width=\"780\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><polygon points=\"230,40 550,40 640,180 550,320 230,320 140,180\" fill=\"#2F669014\" stroke=\"#2F6690\" stroke-width=\"2\"/><text x=\"390\" y=\"32\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"13\">Application : ports</text><rect x=\"290\" y=\"85\" width=\"200\" height=\"190\" rx=\"14\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"2.2\"/><text x=\"390\" y=\"185\" text-anchor=\"middle\"></text><text x=\"390\" y=\"108\" text-anchor=\"middle\" font-weight=\"700\">DOMAINE</text><text x=\"390\" y=\"138\" text-anchor=\"middle\" font-size=\"12\">Entité : Consultation</text><text x=\"390\" y=\"164\" text-anchor=\"middle\" font-size=\"12\">Objets valeurs : Créneau,</text><text x=\"390\" y=\"190\" text-anchor=\"middle\" font-size=\"12\">CompteRendu, PatientId</text><text x=\"390\" y=\"216\" text-anchor=\"middle\" font-size=\"12\">Règles : pas de chevauchement,</text><text x=\"390\" y=\"242\" text-anchor=\"middle\" font-size=\"12\">compte rendu exigé pour valider</text><rect x=\"5\" y=\"60\" width=\"115\" height=\"50\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"62.5\" y=\"90\" text-anchor=\"middle\">API REST</text><rect x=\"5\" y=\"250\" width=\"115\" height=\"50\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"62.5\" y=\"280\" text-anchor=\"middle\">Web / mobile</text><line x1=\"62\" y1=\"250\" x2=\"62\" y2=\"122\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"62,112 57,122 67,122\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"172\" y=\"150\" width=\"100\" height=\"60\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"222\" y=\"170\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"11\">Ports entrants</text><text x=\"222\" y=\"185\" text-anchor=\"middle\" font-size=\"11\">Schedule</text><text x=\"222\" y=\"200\" text-anchor=\"middle\" font-size=\"11\">Validate</text><line x1=\"120\" y1=\"95\" x2=\"167.8\" y2=\"141.1\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"175,148 171.3,137.5 164.3,144.7\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"272\" y1=\"180\" x2=\"280\" y2=\"180\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"290,180 280,175 280,185\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"508\" y=\"140\" width=\"108\" height=\"80\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"562\" y=\"162.5\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"11\">Ports sortants</text><text x=\"562\" y=\"177.5\" text-anchor=\"middle\" font-size=\"11\">Repository</text><text x=\"562\" y=\"192.5\" text-anchor=\"middle\" font-size=\"11\">Notifier</text><text x=\"562\" y=\"207.5\" text-anchor=\"middle\" font-size=\"11\">EventPublisher</text><line x1=\"490\" y1=\"180\" x2=\"498\" y2=\"180\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"508,180 498,175 498,185\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"660\" y=\"40\" width=\"115\" height=\"48\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"717.5\" y=\"69\" text-anchor=\"middle\" font-size=\"12\">Base de données</text><rect x=\"660\" y=\"156\" width=\"115\" height=\"48\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"717.5\" y=\"185\" text-anchor=\"middle\" font-size=\"12\">SMTP / SMS</text><rect x=\"660\" y=\"272\" width=\"115\" height=\"48\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"717.5\" y=\"301\" text-anchor=\"middle\" font-size=\"12\">Bus d'événements</text><line x1=\"660\" y1=\"75\" x2=\"622.9\" y2=\"141.3\" stroke=\"#E69F00\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polygon points=\"618,150 627.2,143.7 618.5,138.8\" fill=\"#E69F00\" stroke=\"#E69F00\"/><line x1=\"660\" y1=\"180\" x2=\"628\" y2=\"180\" stroke=\"#E69F00\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polygon points=\"618,180 628,185 628,175\" fill=\"#E69F00\" stroke=\"#E69F00\"/><line x1=\"660\" y1=\"285\" x2=\"623\" y2=\"220.7\" stroke=\"#E69F00\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polygon points=\"618,212 618.7,223.2 627.3,218.2\" fill=\"#E69F00\" stroke=\"#E69F00\"/><text x=\"390\" y=\"355\" text-anchor=\"middle\" font-size=\"12\">Pointillé : l'adaptateur implémente le port. Toutes les dépendances pointent vers le domaine.</text></g></svg>" },
            caption: { en: "Domain in the centre, ports around it, adapters outside.", fr: "Domaine au centre, ports autour, adaptateurs à l'extérieur." }
          },
          {
            t: "p",
            text: { en: "<ul><li><b>Entity:</b> Consultation (identity, state PLANNED -> IN PROGRESS -> VALIDATED, or CANCELLED). <b>Value objects:</b> time slot, report, identifiers: immutable, compared by value.</li><li><b>Rules:</b> no overlap for one practitioner; only the assigned practitioner validates; a report is required; a validated consultation no longer changes.</li><li><b>Inbound ports:</b> schedule, validate, cancel, read the history. <b>Outbound ports:</b> repository, notifier, event publisher.</li><li><b>Adapters:</b> REST controller (in); PostgreSQL, SMTP/SMS, event bus (out).</li></ul>Benefit: the rules are tested without database or server, and changing the SMS provider changes one adapter only.",
              fr: "<ul><li><b>Entité :</b> Consultation (identité, état PLANIFIEE -> EN_COURS -> VALIDEE, ou ANNULEE). <b>Objets valeurs :</b> créneau, compte rendu, identifiants : immuables, comparés par valeur.</li><li><b>Règles :</b> pas de chevauchement pour un praticien ; seul le praticien assigné valide ; compte rendu obligatoire ; une consultation validée ne change plus.</li><li><b>Ports entrants :</b> planifier, valider, annuler, consulter l'historique. <b>Ports sortants :</b> dépôt, notificateur, publication d'événements.</li><li><b>Adaptateurs :</b> contrôleur REST (entrée) ; PostgreSQL, SMTP/SMS, bus d'événements (sortie).</li></ul>Bénéfice : les règles se testent sans base ni serveur, et changer de fournisseur SMS ne modifie qu'un adaptateur." }
          },
          {
            t: "p",
            text: { en: "<i><b>Source:</b> Résumé_DS.pdf, pages 28 (four criteria), 32 (MoSCoW, attributes), 33 (scenario), 36 (telemedicine workshop); Leçon 1-2 Attributs Qualité, slides 31 (constraints) and 40-41; Chapitre 2, slides 24 and 27 (DIP, basis of the ports); Rapport_SmartHealth.pdf (student project report), pages 2 to 4.</i>",
              fr: "<i><b>Source :</b> Résumé_DS.pdf, pages 28 (quatre critères), 32 (MoSCoW, attributs), 33 (scénario), 36 (atelier télémédecine) ; Leçon 1-2 Attributs Qualité, diapositives 31 (contraintes) et 40-41 ; Chapitre 2, diapositives 24 et 27 (DIP, base des ports) ; Rapport_SmartHealth.pdf (rapport de projet d'étudiants), pages 2 à 4.</i>" }
          }
        ]
      }
    },
    {
      t: "exercise",
      title: { en: "SmartHealth 2026 project, Phase 2: distribution, decoupling and CQRS",
        fr: "Projet SmartHealth 2026, phase 2 : distribution, découplage et CQRS" },
      source: "Projet_Architecture_Logicielle.pdf · INSAT, Architectures Modernes",
      official: false,
      statement: { en: "<p><b>Phase 2: distribution strategy, decoupling and CQRS</b></p><ul><li>Modular monolith vs microservices: justify why it is recommended to start the project as a modular monolith with watertight module borders, then isolate the component that performs the heavy analysis of medical images as a dedicated microservice or a serverless function.</li><li>Event-driven architecture (EDA): model the processing flow of the validation of a consultation through an event bus (event-driven). Compare the impact of this asynchronous decoupling with a synchronous protocol (REST/gRPC) in terms of temporal coupling and resilience.</li><li>CQRS pattern (Command Query Responsibility Segregation): propose the CQRS diagram separating the write model (optimised for transactions and business integrity) from the read model (denormalised database for fast searches of histories).</li></ul>",
        fr: "<p><b>Phase 2 : Stratégie de Distribution, Découplage &amp; CQRS</b></p><ul><li>Monolithe Modulaire vs Microservices : Justifier pourquoi il est recommandé de démarrer le projet sous la forme d'un Monolithe Modulaire avec des frontières de modules étanches, puis isoler le composant d'analyse lourde d'images médicales en Microservice dédié ou fonction Serverless.</li><li>Architecture Événementielle (EDA) : Modéliser le flux de traitement de validation de consultation via un bus d'événements (Event-Driven). Comparer l'impact de ce découplage asynchrone par rapport à un protocole synchrone (REST/gRPC) en termes de couplage temporel et de résilience.</li><li>Pattern CQRS (Command Query Responsibility Segregation) : Proposer le schéma CQRS séparant le modèle d'écriture (optimisé pour les transactions et l'intégrité métier) du modèle de lecture (base dénormalisée pour les recherches rapides d'historiques).</li></ul>" },
      solution: {
        blocks: [
          {
            t: "p",
            text: { en: "<b>1. Why a modular monolith first.</b><ul><li>With 1,000 users nothing justifies the cost of distribution: network, many deployments, distributed transactions, monitoring.</li><li>The business borders are not stable yet: moving a responsibility between two modules is a refactoring, between two services it means migrating data and renegotiating APIs.</li><li>One deployment and local transactions are simpler to secure.</li></ul><b>Watertight</b> means: each module has a public API, its own tables and no access to the tables of the others; a test blocks forbidden imports. Without this, we get an ordinary monolith that can no longer be divided.<br><b>Why isolate image analysis.</b> It is different on every criterion: GPU and large models instead of short CPU requests; bursts instead of a regular load; its saturation must never stop the consultations; models are retrained at another pace. In a container started on demand (0 to N instances), we pay for the GPU only when an image arrives. Price: a cold start and an asynchronous exchange, acceptable because the result is not immediate. For another module, extract only when a measurement shows the need.",
              fr: "<b>1. Pourquoi d'abord un monolithe modulaire.</b><ul><li>À 1 000 utilisateurs, rien ne justifie le coût de la distribution : réseau, déploiements multiples, transactions distribuées, supervision.</li><li>Les frontières métier ne sont pas encore stables : déplacer une responsabilité entre deux modules est un refactoring ; entre deux services, il faut migrer des données et renégocier des API.</li><li>Un seul déploiement et des transactions locales sont plus simples à sécuriser.</li></ul><b>Étanche</b> signifie : chaque module a une API publique, ses propres tables et aucun accès aux tables des autres ; un test bloque les imports interdits. Sinon, on obtient un monolithe ordinaire qu'on ne peut plus découper.<br><b>Pourquoi isoler l'analyse d'images.</b> Elle diffère sur tous les critères : GPU et gros modèles au lieu de requêtes CPU courtes ; rafales au lieu d'une charge régulière ; sa saturation ne doit jamais arrêter les consultations ; ses modèles sont réentraînés à un autre rythme. Dans un conteneur lancé à la demande (0 à N instances), on ne paie le GPU que quand une image arrive. Prix : un démarrage à froid et un échange asynchrone, acceptables car le résultat n'est pas immédiat. Pour un autre module, n'extraire que si une mesure montre le besoin." }
          },
          { t: "p", text: { en: "<b>2. Validation of a consultation with events.</b>", fr: "<b>2. Validation d'une consultation par événements.</b>" } },
          {
            t: "svg",
            svg: { en: "<svg viewBox=\"0 0 780 300\" width=\"780\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><rect x=\"5\" y=\"110\" width=\"95\" height=\"50\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"52.5\" y=\"140\" text-anchor=\"middle\" font-size=\"13\">Practitioner</text><line x1=\"100\" y1=\"128\" x2=\"140\" y2=\"128\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"150,128 140,123 140,133\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"125\" y=\"122\" text-anchor=\"middle\" font-size=\"12\">1</text><line x1=\"150\" y1=\"148\" x2=\"110\" y2=\"148\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"100,148 110,153 110,143\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"125\" y=\"166\" text-anchor=\"middle\" font-size=\"12\">3</text><rect x=\"150\" y=\"85\" width=\"150\" height=\"100\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"225\" y=\"122\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"11\">Consultations</text><text x=\"225\" y=\"140\" text-anchor=\"middle\" font-size=\"11\">rules, then one transaction:</text><text x=\"225\" y=\"158\" text-anchor=\"middle\" font-size=\"11\">state + outbox</text><text x=\"225\" y=\"75\" text-anchor=\"middle\" font-weight=\"700\">2</text><line x1=\"300\" y1=\"135\" x2=\"355\" y2=\"135\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"365,135 355,130 355,140\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"332.5\" y=\"127\" text-anchor=\"middle\" font-size=\"12\">4</text><rect x=\"365\" y=\"30\" width=\"90\" height=\"210\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"410\" y=\"140\" text-anchor=\"middle\">Event bus</text><text x=\"410\" y=\"262\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\">ConsultationValidee</text><line x1=\"455\" y1=\"55\" x2=\"530\" y2=\"55\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"540,55 530,50 530,60\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"497.5\" y=\"48\" text-anchor=\"middle\" font-size=\"12\">5</text><rect x=\"540\" y=\"34\" width=\"130\" height=\"42\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"605\" y=\"60\" text-anchor=\"middle\" font-size=\"12\">Read model</text><line x1=\"455\" y1=\"108\" x2=\"530\" y2=\"108\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"540,108 530,103 530,113\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"540\" y=\"87\" width=\"130\" height=\"42\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"605\" y=\"113\" text-anchor=\"middle\" font-size=\"12\">Medical record</text><line x1=\"455\" y1=\"161\" x2=\"530\" y2=\"161\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"540,161 530,156 530,166\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"540\" y=\"140\" width=\"130\" height=\"42\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"605\" y=\"166\" text-anchor=\"middle\" font-size=\"12\">Billing</text><line x1=\"455\" y1=\"214\" x2=\"530\" y2=\"214\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"540,214 530,209 530,219\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"540\" y=\"193\" width=\"130\" height=\"42\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"605\" y=\"219\" text-anchor=\"middle\" font-size=\"12\">E-mail / SMS</text><line x1=\"670\" y1=\"214\" x2=\"690\" y2=\"214\" stroke=\"#D55E00\" stroke-width=\"1.8\"/><polygon points=\"700,214 690,209 690,219\" fill=\"#D55E00\" stroke=\"#D55E00\"/><rect x=\"700\" y=\"192\" width=\"75\" height=\"44\" rx=\"8\" fill=\"#D55E0022\" stroke=\"#D55E00\" stroke-width=\"1.6\"/><text x=\"737.5\" y=\"219\" text-anchor=\"middle\">DLQ</text><text x=\"390\" y=\"290\" text-anchor=\"middle\" font-size=\"12\">The practitioner gets the answer at step 3; the consumers work later, each at its own speed.</text></g></svg>",
              fr: "<svg viewBox=\"0 0 780 300\" width=\"780\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><rect x=\"5\" y=\"110\" width=\"95\" height=\"50\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"52.5\" y=\"140\" text-anchor=\"middle\" font-size=\"13\">Praticien</text><line x1=\"100\" y1=\"128\" x2=\"140\" y2=\"128\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"150,128 140,123 140,133\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"125\" y=\"122\" text-anchor=\"middle\" font-size=\"12\">1</text><line x1=\"150\" y1=\"148\" x2=\"110\" y2=\"148\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"100,148 110,153 110,143\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"125\" y=\"166\" text-anchor=\"middle\" font-size=\"12\">3</text><rect x=\"150\" y=\"85\" width=\"150\" height=\"100\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"225\" y=\"122\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"11\">Consultations</text><text x=\"225\" y=\"140\" text-anchor=\"middle\" font-size=\"11\">règles, puis une transaction :</text><text x=\"225\" y=\"158\" text-anchor=\"middle\" font-size=\"11\">état + outbox</text><text x=\"225\" y=\"75\" text-anchor=\"middle\" font-weight=\"700\">2</text><line x1=\"300\" y1=\"135\" x2=\"355\" y2=\"135\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"365,135 355,130 355,140\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"332.5\" y=\"127\" text-anchor=\"middle\" font-size=\"12\">4</text><rect x=\"365\" y=\"30\" width=\"90\" height=\"210\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"410\" y=\"140\" text-anchor=\"middle\">Bus</text><text x=\"410\" y=\"262\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\">ConsultationValidee</text><line x1=\"455\" y1=\"55\" x2=\"530\" y2=\"55\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"540,55 530,50 530,60\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"497.5\" y=\"48\" text-anchor=\"middle\" font-size=\"12\">5</text><rect x=\"540\" y=\"34\" width=\"130\" height=\"42\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"605\" y=\"60\" text-anchor=\"middle\" font-size=\"12\">Vue de lecture</text><line x1=\"455\" y1=\"108\" x2=\"530\" y2=\"108\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"540,108 530,103 530,113\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"540\" y=\"87\" width=\"130\" height=\"42\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"605\" y=\"113\" text-anchor=\"middle\" font-size=\"12\">Dossier médical</text><line x1=\"455\" y1=\"161\" x2=\"530\" y2=\"161\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"540,161 530,156 530,166\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"540\" y=\"140\" width=\"130\" height=\"42\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"605\" y=\"166\" text-anchor=\"middle\" font-size=\"12\">Facturation</text><line x1=\"455\" y1=\"214\" x2=\"530\" y2=\"214\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"540,214 530,209 530,219\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"540\" y=\"193\" width=\"130\" height=\"42\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"605\" y=\"219\" text-anchor=\"middle\" font-size=\"12\">E-mail / SMS</text><line x1=\"670\" y1=\"214\" x2=\"690\" y2=\"214\" stroke=\"#D55E00\" stroke-width=\"1.8\"/><polygon points=\"700,214 690,209 690,219\" fill=\"#D55E00\" stroke=\"#D55E00\"/><rect x=\"700\" y=\"192\" width=\"75\" height=\"44\" rx=\"8\" fill=\"#D55E0022\" stroke=\"#D55E00\" stroke-width=\"1.6\"/><text x=\"737.5\" y=\"219\" text-anchor=\"middle\">DLQ</text><text x=\"390\" y=\"290\" text-anchor=\"middle\" font-size=\"12\">Le praticien a sa réponse à l'étape 3 ; les consommateurs travaillent ensuite, chacun à son rythme.</text></g></svg>" },
            caption: { en: "1: the practitioner validates. 2: the state and the event are written in the same transaction (outbox). 3: answer. 4: a relay publishes the event. 5: each consumer processes it; after repeated failures it goes to the dead letter queue (DLQ).",
              fr: "1 : le praticien valide. 2 : l'état et l'événement sont écrits dans la même transaction (outbox). 3 : réponse. 4 : un relais publie l'événement. 5 : chaque consommateur le traite ; après plusieurs échecs, il va dans la file des messages morts (DLQ)." }
          },
          {
            t: "table",
            head: [
              { en: "Criterion", fr: "Critère" },
              { en: "Synchronous (REST/gRPC)", fr: "Synchrone (REST/gRPC)" },
              { en: "Asynchronous (bus)", fr: "Asynchrone (bus)" }
            ],
            rows: [
              [
                { en: "Temporal coupling", fr: "Couplage temporel" },
                { en: "Strong: all services must answer at the same moment", fr: "Fort : tous les services doivent répondre au même moment" },
                { en: "Weak: a stopped consumer catches up later", fr: "Faible : un consommateur arrêté rattrape plus tard" }
              ],
              [
                { en: "Resilience", fr: "Résilience" },
                { en: "A failure of the SMS makes the validation fail (domino effect), unless time limits and circuit breakers are added",
                  fr: "Une panne du SMS fait échouer la validation (effet domino), sauf délais et circuit breakers" },
                { en: "The failure stays isolated: message kept, retried, then DLQ", fr: "La panne reste isolée : message conservé, retenté, puis DLQ" }
              ],
              [
                { en: "Availability with 4 steps at 99.9%", fr: "Disponibilité avec 4 étapes à 99,9 %" },
                { en: "0.999 x 0.999 x 0.999 x 0.999 = 99.6%", fr: "0,999 x 0,999 x 0,999 x 0,999 = 99,6 %" },
                { en: "99.9% for the validation, the rest is deferred", fr: "99,9 % pour la validation, le reste est différé" }
              ],
              [
                { en: "Price", fr: "Contrepartie" },
                { en: "Latencies add up", fr: "Les latences s'additionnent" },
                { en: "Delayed consistency, duplicates to ignore, tracing needed", fr: "Cohérence différée, doublons à ignorer, traçage nécessaire" }
              ]
            ]
          },
          {
            t: "p",
            text: { en: "Rule: synchronous when the caller needs the answer to continue (access right, booking of a slot); events for what can wait or interests several consumers.",
              fr: "Règle : synchrone quand l'appelant a besoin de la réponse pour continuer (droit d'accès, réservation d'un créneau) ; événements pour ce qui peut attendre ou intéresse plusieurs consommateurs." }
          },
          { t: "p", text: { en: "<b>3. CQRS.</b>", fr: "<b>3. CQRS.</b>" } },
          {
            t: "svg",
            svg: { en: "<svg viewBox=\"0 0 780 250\" width=\"780\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><rect x=\"5\" y=\"30\" width=\"100\" height=\"50\" rx=\"8\" fill=\"#D55E0022\" stroke=\"#D55E00\" stroke-width=\"1.6\"/><text x=\"55\" y=\"60\" text-anchor=\"middle\">Commands</text><line x1=\"105\" y1=\"55\" x2=\"140\" y2=\"55\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"150,55 140,50 140,60\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"150\" y=\"25\" width=\"150\" height=\"60\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"225\" y=\"51\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\">Consultation</text><text x=\"225\" y=\"69\" text-anchor=\"middle\" font-size=\"12\">business rules</text><line x1=\"300\" y1=\"55\" x2=\"340\" y2=\"55\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"350,55 340,50 340,60\" fill=\"#7a869a\" stroke=\"#7a869a\"/><path d=\"M350,23 a75,8 0 0 1 150,0 v64 a75,8 0 0 1 -150,0 z M350,23 a75,8 0 0 0 150,0\" fill=\"#D55E0022\" stroke=\"#D55E00\" stroke-width=\"1.6\"/><text x=\"425\" y=\"56\" text-anchor=\"middle\">Write DB</text><text x=\"425\" y=\"72\" text-anchor=\"middle\">normalised</text><line x1=\"425\" y1=\"95\" x2=\"425\" y2=\"130\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"425,140 430,130 420,130\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"470\" y=\"122\" text-anchor=\"middle\" font-size=\"12\">events</text><rect x=\"350\" y=\"140\" width=\"150\" height=\"44\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"425\" y=\"167\" text-anchor=\"middle\">Projection</text><line x1=\"500\" y1=\"162\" x2=\"550\" y2=\"162\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"560,162 550,157 550,167\" fill=\"#7a869a\" stroke=\"#7a869a\"/><path d=\"M560,133 a75,8 0 0 1 150,0 v64 a75,8 0 0 1 -150,0 z M560,133 a75,8 0 0 0 150,0\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"635\" y=\"166\" text-anchor=\"middle\">Read DB</text><text x=\"635\" y=\"182\" text-anchor=\"middle\">one row per visit</text><rect x=\"5\" y=\"140\" width=\"100\" height=\"50\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"55\" y=\"170\" text-anchor=\"middle\">Queries</text><path d=\"M105,165 H250 V225 H635 V207\" fill=\"none\" stroke=\"#2F6690\" stroke-width=\"1.8\"/><line x1=\"635\" y1=\"215\" x2=\"635\" y2=\"216\" stroke=\"#2F6690\" stroke-width=\"1.8\"/><polygon points=\"635,206 630,216 640,216\" fill=\"#2F6690\" stroke=\"#2F6690\"/><text x=\"640\" y=\"60\" text-anchor=\"middle\" font-size=\"12\">consistency after a delay</text></g></svg>",
              fr: "<svg viewBox=\"0 0 780 250\" width=\"780\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><rect x=\"5\" y=\"30\" width=\"100\" height=\"50\" rx=\"8\" fill=\"#D55E0022\" stroke=\"#D55E00\" stroke-width=\"1.6\"/><text x=\"55\" y=\"60\" text-anchor=\"middle\">Commandes</text><line x1=\"105\" y1=\"55\" x2=\"140\" y2=\"55\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"150,55 140,50 140,60\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"150\" y=\"25\" width=\"150\" height=\"60\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"225\" y=\"51\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\">Consultation</text><text x=\"225\" y=\"69\" text-anchor=\"middle\" font-size=\"12\">règles métier</text><line x1=\"300\" y1=\"55\" x2=\"340\" y2=\"55\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"350,55 340,50 340,60\" fill=\"#7a869a\" stroke=\"#7a869a\"/><path d=\"M350,23 a75,8 0 0 1 150,0 v64 a75,8 0 0 1 -150,0 z M350,23 a75,8 0 0 0 150,0\" fill=\"#D55E0022\" stroke=\"#D55E00\" stroke-width=\"1.6\"/><text x=\"425\" y=\"56\" text-anchor=\"middle\">BDD écriture</text><text x=\"425\" y=\"72\" text-anchor=\"middle\">normalisée</text><line x1=\"425\" y1=\"95\" x2=\"425\" y2=\"130\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"425,140 430,130 420,130\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"470\" y=\"122\" text-anchor=\"middle\" font-size=\"12\">événements</text><rect x=\"350\" y=\"140\" width=\"150\" height=\"44\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"425\" y=\"167\" text-anchor=\"middle\">Projection</text><line x1=\"500\" y1=\"162\" x2=\"550\" y2=\"162\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"560,162 550,157 550,167\" fill=\"#7a869a\" stroke=\"#7a869a\"/><path d=\"M560,133 a75,8 0 0 1 150,0 v64 a75,8 0 0 1 -150,0 z M560,133 a75,8 0 0 0 150,0\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"635\" y=\"166\" text-anchor=\"middle\">BDD lecture</text><text x=\"635\" y=\"182\" text-anchor=\"middle\">une ligne par visite</text><rect x=\"5\" y=\"140\" width=\"100\" height=\"50\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"55\" y=\"170\" text-anchor=\"middle\">Requêtes</text><path d=\"M105,165 H250 V225 H635 V207\" fill=\"none\" stroke=\"#2F6690\" stroke-width=\"1.8\"/><line x1=\"635\" y1=\"215\" x2=\"635\" y2=\"216\" stroke=\"#2F6690\" stroke-width=\"1.8\"/><polygon points=\"635,206 630,216 640,216\" fill=\"#2F6690\" stroke=\"#2F6690\"/><text x=\"640\" y=\"60\" text-anchor=\"middle\" font-size=\"12\">cohérence après un délai</text></g></svg>" },
            caption: { en: "Commands go to the normalised database, queries read a denormalised copy updated by events.",
              fr: "Les commandes vont dans la base normalisée, les requêtes lisent une copie dénormalisée mise à jour par événements." }
          },
          {
            t: "p",
            text: { en: "<b>Write:</b> aggregate, rules, ACID transaction, normalised tables. <b>Read:</b> one table, one row per consultation, indexed by patient and date, no join, replicas possible. <b>Price:</b> a delay between the two and data to protect twice. The screen shows \"synchronising\" just after a validation, and no medical decision is taken from the read database. CQRS is limited to the histories: elsewhere it would be needless complexity.",
              fr: "<b>Écriture :</b> agrégat, règles, transaction ACID, tables normalisées. <b>Lecture :</b> une table, une ligne par consultation, indexée par patient et date, sans jointure, réplicas possibles. <b>Prix :</b> un délai entre les deux et des données à protéger deux fois. L'écran affiche « synchronisation en cours » juste après une validation, et aucune décision médicale ne s'appuie sur la base de lecture. Le CQRS est limité aux historiques : ailleurs, ce serait une complexité inutile." }
          },
          {
            t: "p",
            text: { en: "<i><b>Source:</b> cours-Microservices, slides 4 to 9, 14 (decentralised data), 16 and 17; Résumé_DS.pdf, pages 30-31 and 34 (synchronous / asynchronous); Rapport_SmartHealth.pdf (student project report), pages 4 to 7. Internet source: Monolith First, Martin Fowler, martinfowler.com/bliki/MonolithFirst.html ; CQRS Pattern, Microsoft Azure Architecture Center, learn.microsoft.com/en-us/azure/architecture/patterns/cqrs</i>",
              fr: "<i><b>Source :</b> cours-Microservices, diapositives 4 à 9, 14 (données décentralisées), 16 et 17 ; Résumé_DS.pdf, pages 30-31 et 34 (synchrone / asynchrone) ; Rapport_SmartHealth.pdf (rapport de projet d'étudiants), pages 4 à 7. Source Internet : Monolith First, Martin Fowler, martinfowler.com/bliki/MonolithFirst.html ; CQRS Pattern, Microsoft Azure Architecture Center, learn.microsoft.com/en-us/azure/architecture/patterns/cqrs</i>" }
          }
        ]
      }
    },
    {
      t: "exercise",
      title: { en: "SmartHealth 2026 project, Phase 3: agentic AI, Zero-Trust and FinOps",
        fr: "Projet SmartHealth 2026, phase 3 : IA agentique, Zero-Trust et FinOps" },
      source: "Projet_Architecture_Logicielle.pdf · INSAT, Architectures Modernes",
      official: false,
      statement: { en: "<p><b>Phase 3: integration of agentic AI, Zero-Trust and FinOps (Trends, Chapter 4)</b></p><ul><li>AI-ready architecture and MCP protocol: design the RAG pipeline (Retrieval-Augmented Generation) for the AI medical assistant. Specify the role of the MCP protocol (Model Context Protocol) to connect the pre-diagnosis AI agents to the APIs of medical records without rigid coupling.</li><li>Zero-Trust security: define the Zero-Trust architecture (\"Never Trust, Always Verify\") with identity-based access control (IAM), dynamic policies and end-to-end encryption.</li><li>Observability and FinOps/Green IT: define the pillars of observability (OpenTelemetry: Traces, Metrics, Logs) and integrate the strategies to optimise cloud costs and the carbon footprint (FinOps / Green IT).</li></ul>",
        fr: "<p><b>Phase 3 : Intégration IA Agentique, Zero-Trust &amp; FinOps (Tendances - Chapitre 4)</b></p><ul><li>Architecture AI-Ready &amp; Protocole MCP : Concevoir le pipeline RAG (Retrieval-Augmented Generation) pour l'assistant médical IA. Spécifier le rôle du protocole MCP (Model Context Protocol) pour connecter les agents IA de pré-diagnostic aux API de dossiers médicaux sans couplage rigide.</li><li>Sécurité Zero-Trust : Définir l'architecture Zero-Trust (« Never Trust, Always Verify ») avec contrôle d'accès basé sur l'identité (IAM), politiques dynamiques et chiffrement bout-en-bout.</li><li>Observabilité &amp; FinOps/Green IT : Définir les piliers d'observabilité (OpenTelemetry : Traces, Métriques, Logs) et intégrer les stratégies d'optimisation des coûts cloud et d'empreinte carbone (FinOps / Green IT).</li></ul>" },
      solution: {
        blocks: [
          { t: "p", text: { en: "<b>1. RAG and MCP.</b>", fr: "<b>1. RAG et MCP.</b>" } },
          {
            t: "svg",
            svg: { en: "<svg viewBox=\"0 0 780 330\" width=\"780\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><rect x=\"10\" y=\"20\" width=\"120\" height=\"50\" rx=\"8\" fill=\"#CC79A722\" stroke=\"#CC79A7\" stroke-width=\"1.6\"/><text x=\"70\" y=\"41\" text-anchor=\"middle\" font-size=\"12\">Validated</text><text x=\"70\" y=\"59\" text-anchor=\"middle\" font-size=\"12\">references</text><line x1=\"130\" y1=\"45\" x2=\"150\" y2=\"45\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"160,45 150,40 150,50\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"160\" y=\"20\" width=\"120\" height=\"50\" rx=\"8\" fill=\"#CC79A722\" stroke=\"#CC79A7\" stroke-width=\"1.6\"/><text x=\"220\" y=\"41\" text-anchor=\"middle\" font-size=\"12\">Split into</text><text x=\"220\" y=\"59\" text-anchor=\"middle\" font-size=\"12\">passages</text><line x1=\"280\" y1=\"45\" x2=\"300\" y2=\"45\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"310,45 300,40 300,50\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"310\" y=\"20\" width=\"120\" height=\"50\" rx=\"8\" fill=\"#CC79A722\" stroke=\"#CC79A7\" stroke-width=\"1.6\"/><text x=\"370\" y=\"50\" text-anchor=\"middle\" font-size=\"12\">Embeddings</text><line x1=\"430\" y1=\"45\" x2=\"450\" y2=\"45\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"460,45 450,40 450,50\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"460\" y=\"20\" width=\"120\" height=\"50\" rx=\"8\" fill=\"#CC79A722\" stroke=\"#CC79A7\" stroke-width=\"1.6\"/><text x=\"520\" y=\"41\" text-anchor=\"middle\" font-size=\"12\">Vector</text><text x=\"520\" y=\"59\" text-anchor=\"middle\" font-size=\"12\">index</text><text x=\"700\" y=\"42\" text-anchor=\"middle\" font-size=\"12\" font-style=\"italic\">offline</text><rect x=\"10\" y=\"130\" width=\"125\" height=\"50\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"72.5\" y=\"160\" text-anchor=\"middle\" font-size=\"12\">Question</text><line x1=\"135\" y1=\"155\" x2=\"155\" y2=\"155\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"165,155 155,150 155,160\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"165\" y=\"130\" width=\"125\" height=\"50\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"227.5\" y=\"160\" text-anchor=\"middle\" font-size=\"12\">Search</text><line x1=\"290\" y1=\"155\" x2=\"310\" y2=\"155\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"320,155 310,150 310,160\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"320\" y=\"130\" width=\"125\" height=\"50\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"382.5\" y=\"151\" text-anchor=\"middle\" font-size=\"12\">Prompt:</text><text x=\"382.5\" y=\"169\" text-anchor=\"middle\" font-size=\"12\">sources + data</text><line x1=\"445\" y1=\"155\" x2=\"465\" y2=\"155\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"475,155 465,150 465,160\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"475\" y=\"130\" width=\"125\" height=\"50\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"537.5\" y=\"160\" text-anchor=\"middle\" font-size=\"12\">LLM</text><line x1=\"600\" y1=\"155\" x2=\"620\" y2=\"155\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"630,155 620,150 620,160\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"630\" y=\"130\" width=\"125\" height=\"50\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"692.5\" y=\"151\" text-anchor=\"middle\" font-size=\"12\">Draft with</text><text x=\"692.5\" y=\"169\" text-anchor=\"middle\" font-size=\"12\">citations</text><path d=\"M520,70 V100 H227 V120\" fill=\"none\" stroke=\"#CC79A7\" stroke-width=\"1.8\"/><line x1=\"227\" y1=\"118\" x2=\"227\" y2=\"120\" stroke=\"#CC79A7\" stroke-width=\"1.8\"/><polygon points=\"227,130 232,120 222,120\" fill=\"#CC79A7\" stroke=\"#CC79A7\"/><rect x=\"290\" y=\"215\" width=\"200\" height=\"34\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"390\" y=\"237\" text-anchor=\"middle\" font-size=\"12\">MCP client (host = assistant)</text><line x1=\"383\" y1=\"215\" x2=\"383\" y2=\"190\" stroke=\"#2F6690\" stroke-width=\"1.8\"/><polygon points=\"383,180 378,190 388,190\" fill=\"#2F6690\" stroke=\"#2F6690\"/><rect x=\"60\" y=\"280\" width=\"185\" height=\"40\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"152.5\" y=\"305\" text-anchor=\"middle\" font-size=\"12\">MCP server: record</text><line x1=\"390\" y1=\"249\" x2=\"161.9\" y2=\"278.7\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"152,280 162.6,283.7 161.3,273.8\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"300\" y=\"280\" width=\"185\" height=\"40\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"392.5\" y=\"305\" text-anchor=\"middle\" font-size=\"12\">MCP server: monitoring</text><line x1=\"390\" y1=\"249\" x2=\"391.4\" y2=\"270\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"392,280 396.3,269.7 386.4,270.3\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"540\" y=\"280\" width=\"185\" height=\"40\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"632.5\" y=\"305\" text-anchor=\"middle\" font-size=\"12\">MCP server: drafts</text><line x1=\"390\" y1=\"249\" x2=\"622.1\" y2=\"278.7\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"632,280 622.7,273.8 621.4,283.7\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"690\" y=\"205\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\">a doctor decides</text></g></svg>",
              fr: "<svg viewBox=\"0 0 780 330\" width=\"780\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><rect x=\"10\" y=\"20\" width=\"120\" height=\"50\" rx=\"8\" fill=\"#CC79A722\" stroke=\"#CC79A7\" stroke-width=\"1.6\"/><text x=\"70\" y=\"41\" text-anchor=\"middle\" font-size=\"12\">Référentiels</text><text x=\"70\" y=\"59\" text-anchor=\"middle\" font-size=\"12\">validés</text><line x1=\"130\" y1=\"45\" x2=\"150\" y2=\"45\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"160,45 150,40 150,50\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"160\" y=\"20\" width=\"120\" height=\"50\" rx=\"8\" fill=\"#CC79A722\" stroke=\"#CC79A7\" stroke-width=\"1.6\"/><text x=\"220\" y=\"41\" text-anchor=\"middle\" font-size=\"12\">Découpage</text><text x=\"220\" y=\"59\" text-anchor=\"middle\" font-size=\"12\">en passages</text><line x1=\"280\" y1=\"45\" x2=\"300\" y2=\"45\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"310,45 300,40 300,50\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"310\" y=\"20\" width=\"120\" height=\"50\" rx=\"8\" fill=\"#CC79A722\" stroke=\"#CC79A7\" stroke-width=\"1.6\"/><text x=\"370\" y=\"50\" text-anchor=\"middle\" font-size=\"12\">Embeddings</text><line x1=\"430\" y1=\"45\" x2=\"450\" y2=\"45\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"460,45 450,40 450,50\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"460\" y=\"20\" width=\"120\" height=\"50\" rx=\"8\" fill=\"#CC79A722\" stroke=\"#CC79A7\" stroke-width=\"1.6\"/><text x=\"520\" y=\"41\" text-anchor=\"middle\" font-size=\"12\">Index</text><text x=\"520\" y=\"59\" text-anchor=\"middle\" font-size=\"12\">vectoriel</text><text x=\"700\" y=\"42\" text-anchor=\"middle\" font-size=\"12\" font-style=\"italic\">hors ligne</text><rect x=\"10\" y=\"130\" width=\"125\" height=\"50\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"72.5\" y=\"160\" text-anchor=\"middle\" font-size=\"12\">Question</text><line x1=\"135\" y1=\"155\" x2=\"155\" y2=\"155\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"165,155 155,150 155,160\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"165\" y=\"130\" width=\"125\" height=\"50\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"227.5\" y=\"160\" text-anchor=\"middle\" font-size=\"12\">Recherche</text><line x1=\"290\" y1=\"155\" x2=\"310\" y2=\"155\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"320,155 310,150 310,160\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"320\" y=\"130\" width=\"125\" height=\"50\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"382.5\" y=\"151\" text-anchor=\"middle\" font-size=\"12\">Prompt :</text><text x=\"382.5\" y=\"169\" text-anchor=\"middle\" font-size=\"12\">sources + données</text><line x1=\"445\" y1=\"155\" x2=\"465\" y2=\"155\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"475,155 465,150 465,160\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"475\" y=\"130\" width=\"125\" height=\"50\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"537.5\" y=\"160\" text-anchor=\"middle\" font-size=\"12\">LLM</text><line x1=\"600\" y1=\"155\" x2=\"620\" y2=\"155\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"630,155 620,150 620,160\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"630\" y=\"130\" width=\"125\" height=\"50\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"692.5\" y=\"151\" text-anchor=\"middle\" font-size=\"12\">Brouillon avec</text><text x=\"692.5\" y=\"169\" text-anchor=\"middle\" font-size=\"12\">citations</text><path d=\"M520,70 V100 H227 V120\" fill=\"none\" stroke=\"#CC79A7\" stroke-width=\"1.8\"/><line x1=\"227\" y1=\"118\" x2=\"227\" y2=\"120\" stroke=\"#CC79A7\" stroke-width=\"1.8\"/><polygon points=\"227,130 232,120 222,120\" fill=\"#CC79A7\" stroke=\"#CC79A7\"/><rect x=\"290\" y=\"215\" width=\"200\" height=\"34\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"390\" y=\"237\" text-anchor=\"middle\" font-size=\"12\">Client MCP (hôte = assistant)</text><line x1=\"383\" y1=\"215\" x2=\"383\" y2=\"190\" stroke=\"#2F6690\" stroke-width=\"1.8\"/><polygon points=\"383,180 378,190 388,190\" fill=\"#2F6690\" stroke=\"#2F6690\"/><rect x=\"60\" y=\"280\" width=\"185\" height=\"40\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"152.5\" y=\"305\" text-anchor=\"middle\" font-size=\"12\">Serveur MCP : dossier</text><line x1=\"390\" y1=\"249\" x2=\"161.9\" y2=\"278.7\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"152,280 162.6,283.7 161.3,273.8\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"300\" y=\"280\" width=\"185\" height=\"40\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"392.5\" y=\"305\" text-anchor=\"middle\" font-size=\"12\">Serveur MCP : suivi</text><line x1=\"390\" y1=\"249\" x2=\"391.4\" y2=\"270\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"392,280 396.3,269.7 386.4,270.3\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"540\" y=\"280\" width=\"185\" height=\"40\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"632.5\" y=\"305\" text-anchor=\"middle\" font-size=\"12\">Serveur MCP : brouillons</text><line x1=\"390\" y1=\"249\" x2=\"622.1\" y2=\"278.7\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"632,280 622.7,273.8 621.4,283.7\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"690\" y=\"205\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\">un médecin décide</text></g></svg>" },
            caption: { en: "RAG brings the medical knowledge, MCP brings the patient's data, and a practitioner validates the draft.",
              fr: "Le RAG apporte les connaissances médicales, MCP les données du patient, et un praticien valide le brouillon." }
          },
          {
            t: "p",
            text: { en: "<b>RAG pipeline.</b> Offline: validated and dated references are split into passages, turned into vectors and indexed. Online: the question is searched in the index, the best passages are placed in the prompt with the patient's data, the model writes a draft that cites its sources, and it abstains if the sources are insufficient. Patient records are not copied into the index: they are read on demand with the practitioner's rights. Vital alerts come from deterministic rules, not from the model.<br><b>Role of MCP.</b> The assistant is the MCP host; it opens one client per MCP server; each server exposes <i>tools</i> (actions), <i>resources</i> (data) and <i>prompts</i> (templates) with JSON-RPC 2.0 messages. The agent discovers the tools with <code>tools/list</code> and calls them with <code>tools/call</code>: it knows neither the tables nor the internal API, which can change as long as the contract stays compatible. That is the \"no rigid coupling\" of the statement. In the hexagon, an MCP server is one more inbound adapter. Tools are read-only except the one that proposes a draft.",
              fr: "<b>Pipeline RAG.</b> Hors ligne : des référentiels validés et datés sont découpés en passages, transformés en vecteurs et indexés. En ligne : la question est cherchée dans l'index, les meilleurs passages sont placés dans le prompt avec les données du patient, le modèle écrit un brouillon qui cite ses sources, et il s'abstient si les sources sont insuffisantes. Les dossiers ne sont pas copiés dans l'index : ils sont lus à la demande avec les droits du praticien. Les alertes vitales viennent de règles déterministes, pas du modèle.<br><b>Rôle de MCP.</b> L'assistant est l'hôte MCP ; il ouvre un client par serveur MCP ; chaque serveur expose des <i>outils</i> (actions), des <i>ressources</i> (données) et des <i>prompts</i> (modèles) avec des messages JSON-RPC 2.0. L'agent découvre les outils par <code>tools/list</code> et les appelle par <code>tools/call</code> : il ne connaît ni les tables ni l'API interne, qui peuvent changer tant que le contrat reste compatible. C'est le « sans couplage rigide » de l'énoncé. Dans l'hexagone, un serveur MCP est un adaptateur entrant de plus. Les outils sont en lecture seule, sauf celui qui propose un brouillon." }
          },
          {
            t: "p",
            text: { en: "<b>2. Zero-Trust.</b> Being on the internal network gives no right: every request is authenticated, authorised, encrypted and recorded.",
              fr: "<b>2. Zero-Trust.</b> Être sur le réseau interne ne donne aucun droit : chaque requête est authentifiée, autorisée, chiffrée et tracée." }
          },
          {
            t: "table",
            head: [{ en: "Element", fr: "Élément" }, { en: "Choice", fr: "Choix" }],
            rows: [
              [
                { en: "Identity (IAM)", fr: "Identité (IAM)" },
                { en: "Users: strong authentication and short-lived tokens. Services and AI agents: their own identity and certificates. Sensors: one revocable certificate per device",
                  fr: "Utilisateurs : authentification forte et jetons de courte durée. Services et agents IA : identité propre et certificats. Capteurs : un certificat révocable par appareil" }
              ],
              [
                { en: "Dynamic policies", fr: "Politiques dynamiques" },
                { en: "A decision point evaluates role, care relationship, consent, device and risk; the gateway and each module apply it; refused by default. Example: new device -> ask for authentication again; no care relationship -> refuse and alert",
                  fr: "Un point de décision évalue rôle, relation de soin, consentement, appareil et risque ; la gateway et chaque module l'appliquent ; refus par défaut. Exemple : nouvel appareil -> redemander l'authentification ; aucune relation de soin -> refuser et alerter" }
              ],
              [
                { en: "Encryption", fr: "Chiffrement" },
                { en: "TLS from the client, mutual TLS between services, sensitive fields encrypted at rest with separate keys. True end-to-end encryption fits video and messages; the server must be able to read the record to apply the rules, so the record is encrypted at each step instead",
                  fr: "TLS depuis le client, TLS mutuel entre services, champs sensibles chiffrés au repos avec des clés séparées. Le vrai bout-en-bout convient à la vidéo et à la messagerie ; le serveur doit lire le dossier pour appliquer les règles, donc le dossier est chiffré à chaque étape" }
              ]
            ]
          },
          { t: "p", text: { en: "<b>3. Observability, FinOps, Green IT.</b>", fr: "<b>3. Observabilité, FinOps, Green IT.</b>" } },
          {
            t: "table",
            head: [{ en: "Pillar", fr: "Pilier" }, { en: "Content", fr: "Contenu" }, { en: "Use", fr: "Utilisation" }],
            rows: [
              [
                "Traces",
                { en: "Path of a request through API, database, bus, model", fr: "Chemin d'une requête : API, base, bus, modèle" },
                { en: "Find the slow step", fr: "Trouver l'étape lente" }
              ],
              [
                { en: "Metrics", fr: "Métriques" },
                { en: "Latency, errors, delay of the consumers, size of the DLQ, GPU", fr: "Latence, erreurs, retard des consommateurs, taille de la DLQ, GPU" },
                { en: "Follow the NFR and raise alerts", fr: "Suivre les BNF et alerter" }
              ],
              [
                "Logs",
                { en: "Structured events with the trace identifier, without health data",
                  fr: "Événements structurés avec l'identifiant de trace, sans donnée de santé" },
                { en: "Explain an error; the legal audit is a separate log", fr: "Expliquer une erreur ; l'audit légal est un journal séparé" }
              ]
            ]
          },
          {
            t: "p",
            text: { en: "<b>Costs and carbon:</b> measure and attribute the cost per module and per consultation, then reduce: GPU started on demand, number of API instances that follows the load, raw sensor data summarised after some weeks, small model for simple tasks, heavy calculations moved to hours with less carbon. Limit: savings must never reduce availability, security or the data needed for care.",
              fr: "<b>Coûts et carbone :</b> mesurer et attribuer le coût par module et par consultation, puis réduire : GPU lancé à la demande, nombre d'instances de l'API qui suit la charge, mesures brutes des capteurs résumées après quelques semaines, petit modèle pour les tâches simples, calculs lourds déplacés aux heures moins carbonées. Limite : les économies ne doivent jamais réduire la disponibilité, la sécurité ou les données nécessaires aux soins." }
          },
          {
            t: "svg",
            svg: "<svg viewBox=\"0 0 560 190\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"11\" fill=\"currentColor\"><rect x=\"6\" y=\"25\" width=\"90\" height=\"44\" rx=\"6\" fill=\"#56B4E922\" stroke=\"#2F6690\"/><text x=\"16\" y=\"45\">IoT Sensors</text><text x=\"16\" y=\"61\">+ Patients</text><rect x=\"115\" y=\"25\" width=\"105\" height=\"44\" rx=\"6\" fill=\"#D55E0022\" stroke=\"#D55E00\"/><text x=\"122\" y=\"45\">Zero-Trust GW</text><text x=\"125\" y=\"61\">IAM + MFA</text><rect x=\"242\" y=\"12\" width=\"145\" height=\"72\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\"/><text x=\"255\" y=\"32\">Modular Monolith</text><text x=\"252\" y=\"50\">Consultations (Hex)</text><text x=\"252\" y=\"68\">Patients | Billing</text><rect x=\"242\" y=\"110\" width=\"145\" height=\"36\" rx=\"6\" fill=\"#E69F0022\" stroke=\"#E69F00\"/><text x=\"268\" y=\"132\">Event Bus (EDA)</text><rect x=\"422\" y=\"10\" width=\"132\" height=\"36\" rx=\"6\" fill=\"#CC79A722\" stroke=\"#CC79A7\"/><text x=\"430\" y=\"32\">AI RAG Agent (MCP)</text><rect x=\"422\" y=\"62\" width=\"132\" height=\"36\" rx=\"6\" fill=\"#2F669022\" stroke=\"#2F6690\"/><text x=\"430\" y=\"84\">Medical Imaging MS</text><rect x=\"422\" y=\"114\" width=\"132\" height=\"36\" rx=\"6\" fill=\"#009E7322\" stroke=\"#009E73\"/><text x=\"432\" y=\"136\">CQRS Read Views</text><rect x=\"15\" y=\"158\" width=\"530\" height=\"24\" rx=\"5\" fill=\"#2F669015\" stroke=\"#2F6690\"/><text x=\"70\" y=\"174\">Sovereign HDS Cloud (GDPR/NIS2)  |  OpenTelemetry (Traces, Metrics, Logs)  |  FinOps</text></g><g stroke=\"#2F6690\" stroke-width=\"1.5\" fill=\"none\"><path class=\"flow\" d=\"M96 47 L115 47\"/><path class=\"flow\" d=\"M220 47 L242 47\"/><path class=\"flow\" d=\"M314 84 L314 110\"/><path class=\"flow\" d=\"M387 120 L422 80\"/><path class=\"flow\" d=\"M387 132 L422 132\"/><path class=\"flow\" stroke=\"#CC79A7\" d=\"M422 28 L387 40\"/></g></svg>",
            caption: { en: "Overall view of the target architecture.", fr: "Vue d'ensemble de l'architecture cible." }
          },
          {
            t: "p",
            text: { en: "<i><b>Source:</b> Résumé_DS.pdf, page 35 (AI-ready platform, observability, Green IT and FinOps); Rapport_SmartHealth.pdf (student project report), pages 7 to 9. The \"Chapter 4\" on trends itself is not in the course files. Internet source: Architecture overview, Model Context Protocol, modelcontextprotocol.io/docs/learn/architecture ; Zero Trust Architecture, NIST SP 800-207, csrc.nist.gov/pubs/sp/800/207/final ; Signals, OpenTelemetry, opentelemetry.io/docs/concepts/signals/</i>",
              fr: "<i><b>Source :</b> Résumé_DS.pdf, page 35 (plateforme AI-ready, observabilité, Green IT et FinOps) ; Rapport_SmartHealth.pdf (rapport de projet d'étudiants), pages 7 à 9. Le « Chapitre 4 » sur les tendances n'est pas dans les fichiers du cours. Source Internet : Architecture overview, Model Context Protocol, modelcontextprotocol.io/docs/learn/architecture ; Zero Trust Architecture, NIST SP 800-207, csrc.nist.gov/pubs/sp/800/207/final ; Signals, OpenTelemetry, opentelemetry.io/docs/concepts/signals/</i>" }
          }
        ]
      }
    }
  ]);
})();
