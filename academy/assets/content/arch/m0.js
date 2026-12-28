/* arch m0: Design Patterns (GoF) */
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
  var CODE = function (lang, code, cap) { return { t: "code", lang: lang, code: code, caption: X(cap) }; };
  var SL = function (src, ref, cap) { return { t: "slide", src: src, ref: ref, caption: X(cap) }; };
  var Q = function (title, items, graded) {
    return { t: "quiz", title: X(title), graded: !!graded, items: items.map(function (it) {
      if (it.tf != null) return { type: "tf", q: X(it.q), answer: it.tf, explain: X(it.e) };
      return { q: X(it.q), options: it.o.map(XO), answer: it.a, why: it.w.map(X), explain: X(it.e) };
    }) };
  };
  var OK = ["Correct.", "Correct.", "صحيح."];
  var pg = function (id, sub, blocks) { SHContent.page("arch.m0." + id, { subtitle: X(sub), blocks: blocks }); };

  /* ---------- p01 story ---------- */
  pg("p01", ["Why experienced engineers share a vocabulary of proven solutions", "Pourquoi les ingénieurs partagent un vocabulaire de solutions éprouvées", "علاش المهندسين يتشاركو لغة وحدة متاع حلول مجرّبة"], [
    { t: "hero", src: "assets/img/schem/arch/m0_hero.svg", title: X(["Design Patterns (GoF)", "Patrons de conception (GoF)", "أنماط التصميم"]), text: X(["Stop reinventing fragile glue code: master the 8 reusable GoF blueprints of the course.", "Arrête de réinventer du code fragile : maîtrise les 8 patrons GoF du cours.", "ما تعاودش تخترع كود هشّ: اتقن أنماط التصميم <bdi dir=\"ltr\">(patrons de conception)</bdi> الثمانية متاع الدرس."]) },
    { t: "comic", panels: [
      { who: "youssef", say: X(["Dr. Karim, our Tunis delivery startup app has 14 nested if/else branches just to create payment objects and notify drivers!", "Dr. Karim, notre application de livraison à Tunis a 14 if/else imbriqués juste pour créer des paiements et notifier les livreurs !", "دكتور كريم، تطبيق التوصيل متاعنا في تونس فيه 14 شرط متداخلين غير باش نصنعو أوبجيات الخلاص ونعلمو الموصّلين!"]) },
      { who: "karim", say: X(["Classic symptom, Youssef. Every time you add a new payment method or notification channel, you open old files and break something else.", "Symptôme classique, Youssef. À chaque nouveau moyen de paiement ou canal de notification, tu ouvres d'anciens fichiers et tu casses autre chose.", "هذا عرض معروف يا يوسف. كل مرّة تزيد طريقة خلاص ولا إشعار جديدة، تحلّ ملفات قديمة وتكسّر حاجة أخرى."]) },
      { who: "youssef", say: X(["So we need a special framework or library to fix it?", "Il faut donc un framework spécial ou une bibliothèque pour corriger ça ?", "يعني لازمنا مكتبة <bdi dir=\"ltr\">(bibliothèque)</bdi> ولا إطار عمل <bdi dir=\"ltr\">(framework)</bdi> خاص باش نصلّحوه؟"]) },
      { who: "karim", say: X(["Not a library -- a design pattern! A pattern is not copy-pasted code; it is a reusable structural blueprint for a recurring problem.", "Pas une bibliothèque : un patron de conception ! Un patron n'est pas du code copié-collé, c'est un modèle de solution réutilisable pour un problème récurrent.", "لا موش مكتبة <bdi dir=\"ltr\">(bibliothèque)</bdi>، هذا نمط تصميم <bdi dir=\"ltr\">(patron de conception)</bdi>! النمط موش كود تنسخو، هو مخطّط حلّ مجرّب لمشكل يتعاود ديما."]) },
      { who: "youssef", say: X(["Like architectural blueprints: you do not copy a brick wall, you reuse the arch or the suspension bridge idea.", "Comme des plans d'architecture : on ne copie pas un mur, on réutilise le principe de l'arche ou du pont suspendu.", "كيف مخطّطات العمارة: ما تنسخش حيط، تعاود تستعمل فكرة القوس ولا الجسر المعلّق."]) },
      { who: "karim", say: X(["Exactly! And the Gang of Four classified them into three families: Creational, Structural, and Behavioral. In this module we master all 8 patterns from the course.", "Exactement ! Et le Gang of Four les classe en trois familles : création, structure et comportement. Dans ce module, on maîtrise les 8 patrons du cours.", "بالضبط! وجمّعوهم في ثلاث عائلات: الإنشاء <bdi dir=\"ltr\">(création)</bdi>، الهيكلية <bdi dir=\"ltr\">(structure)</bdi>، والسلوكية <bdi dir=\"ltr\">(comportement)</bdi>. في الموديل هذا باش نفهمو الثمانية أنماط <bdi dir=\"ltr\">(patrons)</bdi> متاع الدرس الكل."]) }
    ] },
    C("exam", ["Exam focus for Chapter 1", "Ce qui tombe à l'examen", "شنوّة يطيح في الامتحان"], ["For every GoF pattern, know four things: (1) its family (Creational / Structural / Behavioral), (2) the exact problem it solves, (3) its UML roles and Java code structure, and (4) how patterns combine (e.g., Factory + Singleton, Strategy vs Command).", "Pour chaque patron GoF, retiens quatre éléments : (1) sa famille (création / structure / comportement), (2) le problème résolu, (3) les rôles UML et la structure Java, et (4) leurs combinaisons (ex. Factory + Singleton).", "لكل نمط تصميم <bdi dir=\"ltr\">(patron de conception)</bdi> لازم تحفظ أربعة حاجات: عائلتو، المشكل اللي يحلّو، أدوار الكلاسات في الكود، وكيفاش ينجّمو يتركّبو مع بعضهم."])
  ]);

  /* ---------- p02 lesson: Pattern anatomy + Creational ---------- */
  pg("p02", ["Name, Problem, Solution, Consequences -- plus Singleton and Factory Method", "Nom, Problème, Solution, Conséquences -- puis Singleton et Factory Method", "عناصر النمط الأربعة، مع أنماط الإنشاء Singleton و Factory"], [
    H(["1. Anatomy of a Design Pattern", "1. Anatomie d'un patron de conception", "1. بنية نمط التصميم"]),
    P(["A <dfn data-g=\"design_pattern\">Design Pattern</dfn> is not finished code you paste blindly; it is a general template describing how to solve a recurring object-oriented problem. The course defines four mandatory elements for every pattern: Name (shared vocabulary), Problem (when to apply it), Solution (abstract roles and collaborations), and Consequences (tradeoffs in flexibility, complexity, or performance).", "Un <dfn data-g=\"design_pattern\">patron de conception</dfn> n'est pas du code fini à copier-coller : c'est un modèle général décrivant comment résoudre un problème OO récurrent. Le cours retient 4 éléments essentiels : le Nom (vocabulaire partagé), le Problème (contexte d'application), la Solution (rôles abstraits et collaborations) et les Conséquences (compromis).", "نمط التصميم <bdi dir=\"ltr\">(patron de conception)</bdi> موش كود جاهز تنسخو، هو قالب عام يحلّ مشكل يتعاود في البرمجة كائنية التوجّه. الدرس يعرّف أربعة عناصر أساسية لكل نمط: الاسم <bdi dir=\"ltr\">(Nom)</bdi> باش الفريق يتفاهم، المشكل <bdi dir=\"ltr\">(Problème)</bdi> وقتاش نستعملوه، الحلّ <bdi dir=\"ltr\">(Solution)</bdi> يعني الكلاسات وعلاقاتها، والنتائج <bdi dir=\"ltr\">(Conséquences)</bdi> يعني المزايا والمفاضلات."]),
    {
      t: "slide",
      src: "assets/img/cours/arch/dp/p007_1.webp",
      ref: "Chapitre 1 Design Patterns · Slide 6",
      caption: { en: "The four elements that describe every pattern in the course: name, problem, solution, consequences.",
        fr: "Les quatre éléments qui décrivent chaque patron dans le cours : nom, problème, solution, conséquences.",
        aeb: "الأربعة عناصر اللي توصف كل نمط في الدرس: الاسم <bdi dir=\"ltr\">(nom)</bdi>، المشكلة <bdi dir=\"ltr\">(problème)</bdi>، الحلّ <bdi dir=\"ltr\">(solution)</bdi>، والنتائج <bdi dir=\"ltr\">(conséquences)</bdi>." }
    },
    C("intuition", ["Creational patterns: hiding the 'new' operator", "Patrons de création : cacher l'opérateur « new »", "أنماط الإنشاء: كيفاش نخبيو عملية الصنع"]),
    P(["Whenever client code writes `new MySqlConnection()` directly, it becomes glued to that concrete class. Creational patterns isolate instantiation so the system stays independent of how objects are created and composed.", "Dès qu'un client écrit `new MySqlConnection()` en dur, il est soudé à cette classe concrète. Les patrons de création isolent l'instanciation pour garder le système indépendant de la création des objets.", "وقت اللي الكود متاعك يكتب `new` مباشرة لكلاس معيّنة، يولي لاصق فيها. أنماط الإنشاء تعزل عملية الإنشاء باش البرنامج ما يتأثّرش بطريقة صنع الأوبجيات."]),
    H(["2. Singleton: one instance, global access", "2. Singleton : une seule instance, accès global", "2. نمط Singleton: نسخة وحدة برك"]),
    P(["The <dfn data-g=\"singleton\">Singleton</dfn> guarantees that a class has at most one instance (e.g., a database connection pool, logger, or configuration manager) and provides a single global entry point `getInstance()`. Three ingredients make it work: a private constructor (blocks external `new`), a private static field holding the unique instance, and a public static `getInstance()` method (synchronized in multi-threaded environments).", "Le <dfn data-g=\"singleton\">Singleton</dfn> garantit qu'une classe ne possède qu'une seule instance (ex. pool de connexions, logger, configuration) avec un point d'accès global `getInstance()`. Trois ingrédients : constructeur privé, attribut statique privé pour l'instance unique, et méthode statique publique `getInstance()` (synchronisée en multi-thread).", "نمط Singleton يضمن إلّي الكلاس عندها نسخة وحدة برك في التطبيق الكل، كيف مدير الإعدادات ولا سجلّ الأحداث. فيه ثلاث حاجات: بنّاء خاص يمنع `new` من برّا، متغيّر ثابت يحفظ النسخة الوحيدة، ودالّة عامة `getInstance()` ترجّعها وتكون محميّة في تعدّد المسارات."]),
    SL("assets/img/cours/arch/dp/p014_1.webp", "Chapitre 1 Design Patterns · Slide 11", ["Singleton intent and structure from Chapter 1.", "Intention et structure du Singleton (Chapitre 1).", "هدف وبنية Singleton من الدرس."]),
    CODE("java", "public class ConfigManager {\n    private static ConfigManager instance;\n    private ConfigManager() {} // blocks external new\n    public static synchronized ConfigManager getInstance() {\n        if (instance == null) instance = new ConfigManager();\n        return instance;\n    }\n}", ["Thread-safe lazy Singleton in Java.", "Singleton paresseux thread-safe en Java.", "مثال Singleton آمن في Java."]),
    H(["3. Factory Method: delegating creation behind an interface", "3. Factory Method : déléguer la création derrière une interface", "3. نمط Factory Method: تفويض الصنع عبر واجهة"]),
    P(["The <dfn data-g=\"factory\">Factory Method</dfn> creates objects without exposing the instantiation logic to the client. The client asks the factory for a product via a common interface (`Notification`, `Shape`, `Transport`), so adding a new concrete type requires zero changes in client business logic.", "La <dfn data-g=\"factory\">Factory Method</dfn> crée des objets sans exposer la logique d'instanciation au client. Le client manipule l'objet créé via une interface commune (`Notification`, `Shape`, `Transport`), ce qui permet d'ajouter un nouveau type sans modifier le client.", "نمط Factory يصنع الأوبجيات من غير ما الكليون يعرف أني كلاس حقيقية تصنعت. الكليون يطلب من المصنع ويتعامل مع واجهة مشتركة، وهكّا كان نزيدو نوع جديد ما نمسّوش كود الكليون."]),
    SL("assets/img/cours/arch/dp/p018_1.webp", "Chapitre 1 Design Patterns · Slide 13", ["Factory Method pattern: client depends only on the common interface.", "Patron Factory Method : le client ne dépend que de l'interface commune.", "نمط Factory: الكليون يعتمد على الواجهة المشتركة برك."]),
    SV('<svg viewBox="0 0 560 175" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor"><rect x="10" y="60" width="110" height="48" rx="8" fill="#2F669022" stroke="#2F6690"/><text x="38" y="88">Client</text><rect x="175" y="15" width="145" height="50" rx="8" fill="#E69F0022" stroke="#E69F00"/><text x="192" y="38">ShapeFactory</text><text x="192" y="55">create(type)</text><rect x="175" y="105" width="145" height="50" rx="8" fill="#009E7322" stroke="#009E73"/><text x="200" y="128">interface Shape</text><text x="215" y="145">draw()</text><rect x="390" y="25" width="150" height="42" rx="8" fill="#56B4E922" stroke="#2F6690"/><text x="435" y="50">Circle</text><rect x="390" y="105" width="150" height="42" rx="8" fill="#56B4E922" stroke="#2F6690"/><text x="425" y="130">Rectangle</text></g><g stroke="#2F6690" stroke-width="1.8" fill="none"><path class="flow" d="M120 75 L175 45"/><path class="flow" d="M120 92 L175 125"/><path stroke-dasharray="4 3" d="M320 40 L390 46"/><path stroke-dasharray="4 3" d="M390 67 L320 120"/><path stroke-dasharray="4 3" d="M390 126 L320 130"/></g></svg>', ["Factory Method isolates concrete classes (Circle, Rectangle) from the Client.", "La Factory isole les classes concrètes (Circle, Rectangle) du Client.", "المصنع يعزل الكلاسات الحقيقية <bdi dir=\"ltr\">(classes concrètes)</bdi> على الكليون."]),
    C("example", ["Worked example: combining Singleton + Factory", "Exemple : combiner Singleton + Factory", "مثال: تركيب Singleton مع Factory"], ["In the course (Slide 14), Factories are often implemented as Singletons: the Factory defines HOW to create objects, while Singleton guarantees only ONE Factory instance exists across the application.", "Dans le cours (Slide 14), une Factory est souvent implémentée en Singleton : la Factory indique COMMENT créer les objets, et le Singleton garantit une SEULE instance de la Factory.", "في الدرس، برشا مرّات نعملو Factory كـ Singleton: المصنع يحدّد كيفاش نصنعو الأوبجيات، و Singleton يضمن وجود نسخة وحدة برك من المصنع."]),
    Q(["Quick check: Creational patterns", "Vérification rapide : Création", "تثبّت بسرعة: أنماط الإنشاء"], [
      { q: ["Why must a Singleton constructor be declared private?", "Pourquoi le constructeur d'un Singleton doit-il être privé ?", "علاش البنّاء متاع Singleton لازم يكون خاص؟"],
        o: [["To make the class faster at runtime", "Pour accélérer l'exécution de la classe", "باش يسرّع تنفيذ الكلاس"], ["To prevent external code from instantiating extra copies with new", "Pour empêcher le code externe de créer d'autres instances avec new", "باش يمنع الكود الخارجي يصنع نسخ أخرى بـ new"], ["Because Java forbids public constructors in static classes", "Parce que Java interdit les constructeurs publics", "خاطر Java تمنع البنّاء العام"]],
        a: 1, w: [["Visibility does not speed up execution.", "La visibilité n'accélère pas l'exécution.", "الخصوصية ما تسرّعش التنفيذ."], OK, ["Java allows public constructors; private is a deliberate design choice.", "Java autorise les constructeurs publics ; private est un choix volontaire.", "لا، Java تسمح بيه، أمّا هذا اختيار معماري مقصود."]],
        e: ["A private constructor forces all callers to go through getInstance(), guaranteeing uniqueness.", "Le constructeur privé force le passage par getInstance(), garantissant l'unicité.", "البنّاء الخاص يجبر الكل يتعدّاو على getInstance() وهكّا نضمنو نسخة وحدة."] },
      { q: ["Which problem does Factory Method solve?", "Quel problème résout Factory Method ?", "شنوّة المشكل اللي يحلّو Factory Method؟"],
        o: [["Sharing a single database connection globally", "Partager une seule connexion BDD globalement", "مشاركة اتصال واحد بالقاعدة"], ["Creating objects without exposing concrete instantiation logic to the client", "Créer des objets sans exposer la logique d'instanciation au client", "صنع أوبجيات من غير ما الكليون يعرف تفاصيل الصنع"], ["Notifying subscribers when state changes", "Notifier des abonnés lors d'un changement d'état", "إعلام المشتركين كي تتبدّل الحالة"]],
        a: 1, w: [["That is Singleton.", "C'est le rôle du Singleton.", "هذاك دور Singleton."], OK, ["That is Observer.", "C'est le rôle d'Observer.", "هذاك دور Observer."]],
        e: ["Factory Method hides concrete classes behind a common product interface.", "Factory Method cache les classes concrètes derrière une interface commune.", "المصنع يخبي الكلاسات الملموسة وراء واجهة موحّدة."] }
    ])
  ]);

  /* ---------- p03 lesson: Structural patterns ---------- */
  pg("p03", ["Connecting incompatible interfaces (Adapter) and building uniform trees (Composite)", "Relier des interfaces incompatibles (Adapter) et bâtir des arbres uniformes (Composite)", "ربط الواجهات غير المتوافقة (Adapter) وبناء الأشجار (Composite)"], [
    {
      t: "svg",
      svg: { en: "<svg viewBox=\"0 0 760 230\" width=\"760\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><rect x=\"20\" y=\"70\" width=\"170\" height=\"80\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"105\" y=\"106\" text-anchor=\"middle\" font-weight=\"700\">Your app</text><text x=\"105\" y=\"124\" text-anchor=\"middle\">pay(24.500 DT)</text><rect x=\"295\" y=\"50\" width=\"170\" height=\"120\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"380\" y=\"97\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"13\">Adapter</text><text x=\"380\" y=\"115\" text-anchor=\"middle\" font-size=\"13\">DT x 1000</text><text x=\"380\" y=\"133\" text-anchor=\"middle\" font-size=\"13\">changes name and unit</text><rect x=\"570\" y=\"70\" width=\"170\" height=\"80\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"655\" y=\"106\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"13\">Bank SDK</text><text x=\"655\" y=\"124\" text-anchor=\"middle\" font-size=\"13\">payerDinar(24500)</text><line x1=\"192\" y1=\"110\" x2=\"280\" y2=\"110\" stroke=\"#7a869a\" stroke-width=\"2.5\"/><polygon points=\"290,110 280,105 280,115\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"467\" y1=\"110\" x2=\"555\" y2=\"110\" stroke=\"#7a869a\" stroke-width=\"2.5\"/><polygon points=\"565,110 555,105 555,115\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"105\" y=\"185\" text-anchor=\"middle\" font-size=\"12\" font-style=\"italic\">not modified</text><text x=\"655\" y=\"185\" text-anchor=\"middle\" font-size=\"12\" font-style=\"italic\">not modified</text><text x=\"380\" y=\"30\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\">only this class is new</text></g></svg>",
        fr: "<svg viewBox=\"0 0 760 230\" width=\"760\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><rect x=\"20\" y=\"70\" width=\"170\" height=\"80\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"105\" y=\"106\" text-anchor=\"middle\" font-weight=\"700\">Ton appli</text><text x=\"105\" y=\"124\" text-anchor=\"middle\">pay(24.500 DT)</text><rect x=\"295\" y=\"50\" width=\"170\" height=\"120\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"380\" y=\"97\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"13\">Adapter</text><text x=\"380\" y=\"115\" text-anchor=\"middle\" font-size=\"13\">DT x 1000</text><text x=\"380\" y=\"133\" text-anchor=\"middle\" font-size=\"13\">change nom et unité</text><rect x=\"570\" y=\"70\" width=\"170\" height=\"80\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"655\" y=\"106\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"13\">Bank SDK</text><text x=\"655\" y=\"124\" text-anchor=\"middle\" font-size=\"13\">payerDinar(24500)</text><line x1=\"192\" y1=\"110\" x2=\"280\" y2=\"110\" stroke=\"#7a869a\" stroke-width=\"2.5\"/><polygon points=\"290,110 280,105 280,115\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"467\" y1=\"110\" x2=\"555\" y2=\"110\" stroke=\"#7a869a\" stroke-width=\"2.5\"/><polygon points=\"565,110 555,105 555,115\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"105\" y=\"185\" text-anchor=\"middle\" font-size=\"12\" font-style=\"italic\">non modifiée</text><text x=\"655\" y=\"185\" text-anchor=\"middle\" font-size=\"12\" font-style=\"italic\">non modifié</text><text x=\"380\" y=\"30\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\">seule cette classe est nouvelle</text></g></svg>",
        aeb: "<svg viewBox=\"0 0 760 230\" width=\"760\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><rect x=\"20\" y=\"70\" width=\"170\" height=\"80\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"105\" y=\"106\" text-anchor=\"middle\" font-weight=\"700\" direction=\"rtl\">التطبيق</text><text x=\"105\" y=\"124\" text-anchor=\"middle\">24.500 د.ت</text><rect x=\"295\" y=\"50\" width=\"170\" height=\"120\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"380\" y=\"97\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"13\">المحوّل</text><text x=\"380\" y=\"115\" text-anchor=\"middle\" font-size=\"13\">ضرب 1000</text><text x=\"380\" y=\"133\" text-anchor=\"middle\" font-size=\"13\" direction=\"rtl\">يبدّل الاسم والوحدة</text><rect x=\"570\" y=\"70\" width=\"170\" height=\"80\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"655\" y=\"106\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"13\">مكتبة البنك</text><text x=\"655\" y=\"124\" text-anchor=\"middle\" font-size=\"13\">24500 مليم</text><line x1=\"192\" y1=\"110\" x2=\"280\" y2=\"110\" stroke=\"#7a869a\" stroke-width=\"2.5\"/><polygon points=\"290,110 280,105 280,115\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"467\" y1=\"110\" x2=\"555\" y2=\"110\" stroke=\"#7a869a\" stroke-width=\"2.5\"/><polygon points=\"565,110 555,105 555,115\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"105\" y=\"185\" text-anchor=\"middle\" font-size=\"12\" font-style=\"italic\" direction=\"rtl\">ما تبدّلتش</text><text x=\"655\" y=\"185\" text-anchor=\"middle\" font-size=\"12\" font-style=\"italic\" direction=\"rtl\">ما تبدّلش</text><text x=\"380\" y=\"30\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\" direction=\"rtl\">كان الكلاس هذا جديد</text></g></svg>" },
      caption: { en: "A structural pattern joins existing pieces without rewriting them. Here an Adapter: the app pays in dinars, the bank library expects millimes.",
        fr: "Un patron structurel assemble des pièces existantes sans les réécrire. Ici un Adapter : l'appli paie en dinars, la bibliothèque de la banque attend des millimes.",
        aeb: "النمط الهيكلي <bdi dir=\"ltr\">(patron structurel)</bdi> يجمّع قطع موجودة بلا ما يعاود يكتبهم. هنا <bdi dir=\"ltr\">المحوّل</bdi>: التطبيق يخلّص بالدينار والمكتبة متاع البنك تستنّى بالمليم." }
    },
    H(["1. Adapter: bridging two incompatible interfaces", "1. Adapter : faire collaborer deux interfaces incompatibles", "1. نمط Adapter: جسر بين واجهتين مختلفين"]),
    P(["The <dfn data-g=\"adapter\">Adapter</dfn> converts the interface of an existing class into another interface expected by the client. Neither the client nor the legacy/third-party library has to be rewritten.", "L'<dfn data-g=\"adapter\">Adapter</dfn> convertit l'interface d'une classe existante en une autre interface attendue par le client. Ni le client ni la bibliothèque existante n'ont à être modifiés.", "نمط Adapter يحوّل واجهة كلاس موجودة لواجهة أخرى يستنّى فيها الكليون، من غير ما نبدّلو لا الكليون لا المكتبة القديمة."]),
    C("intuition", ["The travel power plug analogy", "L'analogie de l'adaptateur de prise électrique", "مثال قابس الكهرباء متاع السفر"], ["When you travel from Tunisia (Type C/E plug) to the UK (Type G socket), you do not rewire your laptop or the hotel wall -- you insert a small adapter between them. In software, MediaAdapter translates `play(type, file)` into `playVlc(file)` or `playMp4(file)`.", "Quand tu voyages de Tunisie au Royaume-Uni, tu ne recâbles ni ton PC ni le mur : tu branches un adaptateur. En logiciel, MediaAdapter traduit `play(type, file)` vers `playVlc(file)` ou `playMp4(file)`.", "كي تسافر من تونس لبريطانيا ما تبدّلش خيوط الحاسوب ولا الحيط، تحطّ محوّل صغير بيناتهم. في البرمجة نفس الشي: MediaAdapter يترجم نداء play لنداء المكتبة الخارجية."]),
    SL("assets/img/cours/arch/dp/p025_1.webp", "Chapitre 1 Design Patterns · Slide 17", ["Adapter pattern definition and AudioPlayer / MediaAdapter example.", "Définition du patron Adapter et exemple AudioPlayer / MediaAdapter.", "تعريف Adapter ومثال مشغّل الصوت من الدرس."]),
    H(["2. Composite: treating a single item and a group uniformly", "2. Composite : traiter un élément et un groupe de façon uniforme", "2. نمط Composite: التعامل مع الفرد والمجموعة بنفس الطريقة"]),
    P(["The <dfn data-g=\"composite\">Composite</dfn> composes objects into tree structures to represent part-whole hierarchies. Both leaves (e.g., `Line`, `Rectangle`, or a single `File`) and composites (`ComplexShape`, or a `Folder` containing files and sub-folders) implement the same `Component` interface.", "Le <dfn data-g=\"composite\">Composite</dfn> compose des objets en arborescence pour représenter des hiérarchies partie-tout. Les feuilles (`Line`, `Rectangle`, fichier) et les composites (`ComplexShape`, dossier) implémentent la même interface `Component`.", "نمط Composite يركّب الأوبجيات على شكل شجرة، بحيث الورقة (كيف ملف ولا خطّ) والمجموعة (كيف مجلّد ولا شكل مركّب) يطبّقو نفس الواجهة."]),
    SL("assets/img/cours/arch/dp/p032_1.webp", "Chapitre 1 Design Patterns · Slide 23", ["Composite pattern: tree hierarchy with uniform Component interface.", "Patron Composite : hiérarchie en arbre avec interface Component uniforme.", "نمط Composite: هيكل شجري بواجهة موحّدة."]),
    SV('<svg viewBox="0 0 560 185" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor"><rect x="200" y="10" width="160" height="44" rx="8" fill="#009E7322" stroke="#009E73"/><text x="220" y="30">interface Shape</text><text x="242" y="46">draw()</text><rect x="30" y="115" width="130" height="44" rx="8" fill="#56B4E922" stroke="#2F6690"/><text x="58" y="135">Line (Leaf)</text><text x="68" y="151">draw()</text><rect x="215" y="115" width="130" height="44" rx="8" fill="#56B4E922" stroke="#2F6690"/><text x="225" y="135">Rectangle (Leaf)</text><text x="255" y="151">draw()</text><rect x="395" y="105" width="155" height="62" rx="8" fill="#E69F0022" stroke="#E69F00"/><text x="408" y="126">ComplexShape</text><text x="415" y="143">children: List&lt;Shape&gt;</text><text x="408" y="159">for c: c.draw()</text></g><g stroke="#2F6690" stroke-width="1.8" fill="none"><path d="M95 115 L250 54"/><path d="M280 115 L280 54"/><path d="M460 105 L315 54"/><path class="flow" d="M550 135 C565 70 430 20 360 32"/></g></svg>', ["Composite: ComplexShape holds a list of Shapes (leaves or nested ComplexShapes) and delegates draw() recursively.", "Composite : ComplexShape contient une liste de Shape et délègue draw() récursivement.", "الشكل المركّب فيه قائمة أشكال وينادي draw() بالتكرار."]),
    C("example", ["Worked example: computing folder size recursively", "Exemple : calculer la taille d'un dossier récursivement", "مثال: حساب حجم مجلّد بالتكرار"], ["A File returns its own size in bytes (`return this.size;`). A Folder implements the exact same `getSize()` method by summing `child.getSize()` for every child (file or sub-folder). Client code calls `node.getSize()` without ever checking `if (node instanceof Folder)`.", "Un Fichier retourne sa propre taille (`return this.size;`). Un Dossier implémente la même méthode `getSize()` en sommant `child.getSize()` sur ses enfants. Le client appelle `node.getSize()` sans jamais tester `instanceof`.", "الملف يرجّع حجمو مباشرة، والمجلّد ينفّذ نفس الدالّة ويجمع أحجام كل عنصر فيه. وهكّا الكليون ينادي `getSize()` من غير ما يسأل هل هو ملف ولا مجلّد."]),
    Q(["Quick check: Structural patterns", "Vérification rapide : Structure", "تثبّت بسرعة: الأنماط الهيكلية"], [
      { q: ["You must integrate an external Tunisian bank SDK whose method is `payerDinar(int millimes)` into your app expecting `pay(double dt)`. Which pattern fits?", "Tu dois intégrer un SDK bancaire dont la méthode est `payerDinar(int millimes)` dans ton app qui attend `pay(double dt)`. Quel patron choisir ?", "عندك مكتبة بنكية دالّتها `payerDinar` والتطبيق متاعك يستنّى في `pay`. أنو نمط يصلح؟"],
        o: [["Singleton", "Singleton", "نمط Singleton"], ["Adapter", "Adapter", "نمط Adapter"], ["Composite", "Composite", "نمط Composite"]],
        a: 1, w: [["Singleton only controls instance count.", "Singleton gère uniquement le nombre d'instances.", "Singleton يتحكّم في عدد النسخ برك."], OK, ["Composite is for tree hierarchies, not interface translation.", "Composite sert aux arborescences, pas à traduire des interfaces.", "Composite للأشجار موش لترجمة الواجهات."]],
        e: ["Adapter wraps the bank SDK and translates `pay(dt)` into `payerDinar((int)(dt * 1000))`.", "Adapter encapsule le SDK et traduit `pay(dt)` en `payerDinar((int)(dt * 1000))`.", "المحوّل يغلّف المكتبة ويترجم الدالّة والوحدة من دينار لمليم."] },
      { tf: true, q: ["In the Composite pattern, a client treats a single leaf and a nested group of leaves through the same interface.", "Dans le patron Composite, le client manipule une feuille seule et un groupe de feuilles via la même interface.", "في نمط Composite الكليون يتعامل مع الورقة الواحدة والمجموعة عبر نفس الواجهة."],
        e: ["Uniformity between leaf and composite is the core intent of Composite.", "L'uniformité feuille/composite est l'intention clé de Composite.", "المعاملة الموحّدة بين الفرد والمجموعة هي الفكرة الأساسية في Composite."] }
    ])
  ]);

  /* ---------- p04 lesson: Behavioral patterns ---------- */
  pg("p04", ["Command, Iterator, Observer and Strategy: organizing communication between objects", "Command, Iterator, Observer et Strategy : organiser la communication entre objets", "الأنماط السلوكية <bdi dir=\"ltr\">(patrons comportementaux)</bdi> الأربعة: تنظيم التعاون بين الأوبجيات"], [
    H(["1. The 4 Behavioral Patterns in the course", "1. Les 4 patrons comportementaux du cours", "1. الأنماط السلوكية الأربعة في الدرس"]),
    P(["Behavioral patterns focus on how responsibilities and algorithms are distributed between collaborating objects without tight coupling.", "Les patrons comportementaux portent sur la répartition des responsabilités et la communication entre objets sans couplage fort.", "الأنماط السلوكية <bdi dir=\"ltr\">(patrons comportementaux)</bdi> تنظّم توزيع المهام والتواصل بين الأوبجيات من غير ترابط قوي <bdi dir=\"ltr\">(couplage fort)</bdi>."]),
    TB([["Pattern", "Patron", "النمط <bdi dir=\"ltr\">(Patron)</bdi>"], ["Core Intent", "Intention clé", "الفكرة الأساسية"], ["Classic Example", "Exemple du cours", "مثال من الدرس"]], [
      [["Command", "Command", "الأمر Command"], ["Encapsulate a request as an object (queue, log, undo/redo).", "Encapsuler une requête en objet (file, log, annulation).", "تحويل الطلب لأوبجي مستقل للتسجيل والتراجع."], ["Stock broker BuyOrder / SellOrder.", "Ordres de bourse BuyOrder / SellOrder.", "أوامر الشراء والبيع في البورصة."]],
      [["Iterator", "Iterator", "المكرّر Iterator"], ["Traverse a collection sequentially without exposing its internal structure.", "Parcourir une collection sans exposer sa structure interne.", "التنقّل في مجموعة من غير ما نكشف كيفاش مخزّنة."], ["`hasNext()` / `next()` on a repository.", "`hasNext()` / `next()` sur un dépôt.", "التنقّل في قائمة بدوال `hasNext()` و `next()`."]],
      [["Observer", "Observer", "المراقب Observer"], ["1-to-N dependency: notify all listeners automatically on state change.", "Dépendance 1-à-N : notifier automatiquement tous les abonnés.", "تبعية واحد لعدّة <bdi dir=\"ltr\">(Dépendance 1-à-N)</bdi>: إشعار الكل أوتوماتيكيا كي تتبدّل الحالة."], ["Subject notifying Binary / Octal / Hex observers.", "Sujet notifiant des observateurs Binaire / Octal / Hex.", "موضوع <bdi dir=\"ltr\">(Sujet)</bdi> يعلم عدّة مراقبين <bdi dir=\"ltr\">(observateurs)</bdi> عند تغيير القيمة."]],
      [["Strategy", "Strategy", "الاستراتيجية Strategy"], ["Encapsulate interchangeable algorithms selectable at runtime.", "Encapsuler des algorithmes interchangeables choisis à l'exécution.", "تبديل الخوارزميات وقت التشغيل <bdi dir=\"ltr\">(runtime)</bdi> عبر واجهة <bdi dir=\"ltr\">(interface)</bdi> وحدة."], ["Sorting or payment/compression algorithms.", "Algorithmes de tri, paiement ou compression.", "تبديل طريقة الترتيب ولا الضغط ولا الخلاص."]]
    ], ["Summary of the 4 behavioral patterns in Chapter 1.", "Synthèse des 4 patrons comportementaux du Chapitre 1.", "ملخّص الأنماط السلوكية <bdi dir=\"ltr\">(patrons comportementaux)</bdi> الأربعة في الفصل الأوّل."]),
    {
      t: "slide",
      src: "assets/img/cours/arch/dp/p039_1.webp",
      ref: "Chapitre 1 Design Patterns · Slide 30",
      caption: { en: "Command pattern: code and class diagram. BuyStockOrder and SellStockOrder are objects that the Agent keeps in a queue and executes.",
        fr: "Patron Commande : code et diagramme de classes. BuyStockOrder et SellStockOrder sont des objets que l'Agent garde dans une file et exécute.",
        aeb: "نمط <bdi dir=\"ltr\">Command</bdi>: الكود ومخطّط الكلاسات <bdi dir=\"ltr\">(diagramme de classes)</bdi>. <bdi dir=\"ltr\">BuyStockOrder</bdi> و <bdi dir=\"ltr\">SellStockOrder</bdi> هوما أوبجيات يحطّهم <bdi dir=\"ltr\">Agent</bdi> في طابور <bdi dir=\"ltr\">(file)</bdi> وينفّذهم." }
    },
    SL("assets/img/cours/arch/dp/p041_1.webp", "Chapitre 1 Design Patterns · Slide 31", ["Observer pattern: Subject maintains a list of Observers and calls update().", "Patron Observer : le Sujet garde une liste d'Observateurs et appelle update().", "نمط Observer: الموضوع يحتفظ بقائمة مراقبين ويناديهم كي يتبدّل."]),
    C("intuition", ["Observer vs Strategy: how never to confuse them on an exam", "Observer vs Strategy : ne jamais les confondre à l'examen", "الفرق بين Observer و Strategy باش ما تغلطش في الامتحان"], ["In Observer, ONE event happens and MANY listeners react independently (broadcast: 'price changed -> update chart, send SMS, write log'). In Strategy, ONE job needs to be done and you pick ONE algorithm at a time to do it ('sort this list using QuickSort today, MergeSort tomorrow').", "Dans Observer, UN événement arrive et PLUSIEURS abonnés réagissent (diffusion). Dans Strategy, UNE tâche doit être faite et on choisit UN algorithme à la fois pour l'exécuter.", "في Observer حدث واحد يصير وعدّة مراقبين يتفاعلو معاه في نفس الوقت. أمّا في Strategy مهمّة وحدة تختارلها خوارزمية وحدة باش تنفّذها وتنجّم تبدّلها وقت التشغيل."]),
    SV('<svg viewBox="0 0 560 170" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor"><rect x="15" y="55" width="135" height="58" rx="8" fill="#2F669022" stroke="#2F6690"/><text x="35" y="78">Subject</text><text x="25" y="98">notifyAll()</text><rect x="215" y="12" width="140" height="40" rx="8" fill="#009E7322" stroke="#009E73"/><text x="235" y="36">Observer A (UI)</text><rect x="215" y="65" width="140" height="40" rx="8" fill="#009E7322" stroke="#009E73"/><text x="235" y="89">Observer B (SMS)</text><rect x="215" y="118" width="140" height="40" rx="8" fill="#009E7322" stroke="#009E73"/><text x="235" y="142">Observer C (Log)</text><rect x="405" y="35" width="145" height="95" rx="8" fill="#E69F0022" stroke="#E69F00"/><text x="422" y="60">Strategy Context</text><text x="415" y="82">setStrategy(s)</text><text x="415" y="102">execute() -> 1 algo</text></g><g stroke="#2F6690" stroke-width="1.8" fill="none"><path class="flow" d="M150 75 L215 32"/><path class="flow" d="M150 84 L215 85"/><path class="flow" d="M150 94 L215 138"/></g></svg>', ["Left: Observer pushes state changes to N listeners. Right: Strategy delegates a task to 1 swappable algorithm.", "À gauche : Observer pousse les changements vers N abonnés. À droite : Strategy délègue à 1 algorithme interchangeable.", "على اليسار Observer يبعث لـ N مراقبين، وعلى اليمين Strategy يختار خوارزمية وحدة قابلة للتبديل."]),
    C("example", ["Worked example: Strategy for Tunisia shipping cost", "Exemple : Strategy pour les frais de livraison", "مثال: Strategy لحساب كلفة التوصيل"], ["A checkout service needs `calculateFee(weight)`. Instead of `if (mode.equals(\"EXPRESS\")) ... else if (mode.equals(\"PICKUP\")) ...`, we define `interface ShippingStrategy { double fee(double kg); }` with `StandardShipping`, `ExpressShipping`, and `PickupStrategy`. Switching mode at runtime is a single `cart.setStrategy(new ExpressShipping())` call.", "Au lieu d'un `if/else` sur le mode de livraison, on définit `interface ShippingStrategy { double fee(double kg); }` et une classe par mode. Changer de stratégie à l'exécution devient un simple `cart.setStrategy(...)`.", "عوض شروط `if/else` الطويلة، نعملو واجهة `ShippingStrategy` وكلاس لكل طريقة توصيل، وتبديل الطريقة يصير بسطر واحد."]),
    Q(["Quick check: Behavioral patterns", "Vérification rapide : Comportement", "تثبّت بسرعة: الأنماط السلوكية"], [
      { q: ["A trading dashboard must refresh 3 charts and trigger an alert whenever a stock price changes. Which pattern applies?", "Un tableau de bord doit rafraîchir 3 graphiques et déclencher une alerte dès qu'un cours change. Quel patron utiliser ?", "لوحة قيادة لازم تحدّث 3 رسوم وتبعث تنبيه كل ما يتبدّل السوم. أنو نمط نستعملو؟"],
        o: [["Strategy", "Strategy", "نمط Strategy"], ["Observer", "Observer", "نمط Observer"], ["Adapter", "Adapter", "نمط Adapter"]],
        a: 1, w: [["Strategy picks one algorithm, it does not broadcast to N dependents.", "Strategy choisit un algorithme, il ne diffuse pas vers N abonnés.", "Strategy تختار خوارزمية وحدة موش إشعار لعدّة مراقبين."], OK, ["Adapter converts an incompatible interface.", "Adapter convertit une interface incompatible.", "Adapter يترجم واجهة."]],
        e: ["Observer defines the 1-to-N automatic notification mechanism.", "Observer définit la notification automatique 1-à-N.", "المراقب هو اللي ينظّم الإشعار الأوتوماتيكي من واحد لعدّة."] },
      { q: ["Which pattern encapsulates a request as an object so you can queue it, log it, and implement Undo?", "Quel patron encapsule une requête en objet pour la mettre en file, la journaliser et implémenter Undo ?", "أنو نمط يحوّل الطلب لأوبجي باش نجمو نسجّلوه ونعملو تراجع؟"],
        o: [["Command", "Command", "نمط Command"], ["Iterator", "Iterator", "نمط Iterator"], ["Factory Method", "Factory Method", "نمط Factory"]],
        a: 0, w: [OK, ["Iterator traverses collections sequentially.", "Iterator parcourt une collection.", "Iterator للتنقّل في القوائم."], ["Factory creates objects without exposing concrete types.", "Factory crée des objets.", "Factory لصنع الأوبجيات."]],
        e: ["Command turns an action into a first-class object with execute() and optional undo().", "Command transforme une action en objet avec execute() et undo().", "الأمر يحوّل العملية لأوبجي فيه execute() و undo()."] }
    ])
  ]);

  /* ---------- p05 graded quiz ---------- */
  pg("p05", ["Graded QCM on GoF Design Patterns", "QCM noté sur les patrons de conception GoF", "اختبار <bdi dir=\"ltr\">(QCM)</bdi> مقيّم في أنماط التصميم <bdi dir=\"ltr\">(patrons de conception)</bdi>"], [
    Q(["QCM: Design Patterns (10 questions)", "QCM : Patrons de conception (10 questions)", "أسئلة اختيار: أنماط التصميم (10 أسئلة)"], [
      { q: ["What are the 4 essential elements describing any design pattern?", "Quels sont les 4 éléments essentiels décrivant un patron de conception ?", "شنوّة العناصر الأربعة اللي توصف أي نمط تصميم؟"],
        o: [["Name, Problem, Solution, Consequences", "Nom, Problème, Solution, Conséquences", "الاسم، المشكل، الحلّ، والنتائج"], ["Class, Object, Interface, Package", "Classe, Objet, Interface, Package", "كلاس، أوبجي، واجهة، حزمة"], ["CPU, RAM, Network, Disk", "CPU, RAM, Réseau, Disque", "المعالج والذاكرة والشبكة"]],
        a: 0, w: [OK, ["Those are OO language constructs, not pattern description elements.", "Ce sont des éléments OO, pas la fiche d'un patron.", "هاذم مفاهيم برمجة موش عناصر وصف النمط."], ["Those are hardware resources.", "Ce sont des ressources matérielles.", "هاذم موارد مادّية."]],
        e: ["Every GoF pattern is documented via Name, Problem, Solution, Consequences.", "Chaque patron GoF est décrit par Nom, Problème, Solution, Conséquences.", "كل نمط يتوصف بالاسم والمشكل والحلّ والنتائج."] },
      { q: ["Which pair belongs exclusively to Creational patterns?", "Quelle paire appartient exclusivement aux patrons de création ?", "أنو زوز أنماط ينتميو لعائلة الإنشاء برك؟"],
        o: [["Adapter and Composite", "Adapter et Composite", "الأنماط Adapter و Composite"], ["Singleton and Factory Method", "Singleton et Factory Method", "الأنماط Singleton و Factory Method"], ["Observer and Strategy", "Observer et Strategy", "الأنماط Observer و Strategy"]],
        a: 1, w: [["Both are Structural.", "Les deux sont structurels.", "الزوز هيكليين."], OK, ["Both are Behavioral.", "Les deux sont comportementaux.", "الزوز سلوكيين."]],
        e: ["Singleton and Factory Method control object instantiation.", "Singleton et Factory Method contrôlent l'instanciation.", "الزوز يخصّو إنشاء الأوبجيات."] },
      { q: ["Why is `synchronized` added to `getInstance()` in a lazy Singleton?", "Pourquoi ajoute-t-on `synchronized` à `getInstance()` dans un Singleton paresseux ?", "علاش نزيدو `synchronized` في `getInstance()`؟"],
        o: [["To prevent two threads from creating two instances simultaneously", "Pour empêcher deux threads de créer deux instances en même temps", "باش نمنعو زوز مسارات يصنعو نسختين في نفس الوقت"], ["To allow creating up to 10 instances", "Pour autoriser 10 instances", "باش نسمحو بـ 10 نسخ"], ["To serialize the object to JSON", "Pour sérialiser l'objet en JSON", "باش نحفظوه في JSON"]],
        a: 0, w: [OK, ["Singleton allows strictly one instance.", "Un Singleton n'autorise qu'une seule instance.", "Singleton يسمح بنسخة وحدة برك."], ["Synchronization is about concurrency, not serialization.", "Synchronized concerne la concurrence, pas la sérialisation.", "هذا للتزامن موش للتحويل."]],
        e: ["Without synchronization, a race condition on `if (instance == null)` can instantiate two objects.", "Sans synchronisation, une race condition sur `if (instance == null)` peut créer deux instances.", "من غير حماية ينجّمو زوز مسارات يدخلو للشرط مع بعضهم ويصنعو نسختين."] },
      { q: ["Which pattern makes two incompatible interfaces work together without modifying either?", "Quel patron fait collaborer deux interfaces incompatibles sans les modifier ?", "أنو نمط يربط زوز واجهات غير متوافقة من غير ما يبدّلهم؟"],
        o: [["Adapter", "Adapter", "نمط Adapter"], ["Composite", "Composite", "نمط Composite"], ["Iterator", "Iterator", "نمط Iterator"]],
        a: 0, w: [OK, ["Composite builds part-whole trees.", "Composite construit des arbres.", "Composite للأشجار."], ["Iterator traverses collections.", "Iterator parcourt les collections.", "Iterator للتنقّل."]],
        e: ["Adapter translates one interface into the expected target interface.", "Adapter traduit une interface vers l'interface attendue.", "المحوّل يترجم واجهة للواجهة المطلوبة."] },
      { q: ["In Composite, what do a Leaf and a Composite class share?", "Dans Composite, que partagent une Feuille (Leaf) et un Composite ?", "في Composite، شنوّة الحاجة المشتركة بين الورقة والمركّب؟"],
        o: [["A private constructor", "Un constructeur privé", "بنّاء خاص"], ["A common Component interface", "Une interface Component commune", "واجهة Component مشتركة"], ["A static global instance", "Une instance globale statique", "نسخة عامة ثابتة"]],
        a: 1, w: [["Private constructor is Singleton.", "C'est le Singleton.", "هذا متاع Singleton."], OK, ["Static global instance is Singleton.", "C'est le Singleton.", "هذا متاع Singleton."]],
        e: ["Both implement the same Component interface so clients treat them identically.", "Les deux implémentent Component pour un traitement uniforme.", "الزوز يطبّقو نفس الواجهة باش المعاملة تكون موحّدة."] },
      { q: ["Which pattern lets you traverse a collection without knowing whether it uses an array, linked list, or tree?", "Quel patron permet de parcourir une collection sans connaître sa structure interne (tableau, liste, arbre) ?", "أنو نمط يخلّيك تتنقّل في مجموعة من غير ما تعرف كيفاش مخزّنة؟"],
        o: [["Command", "Command", "نمط Command"], ["Iterator", "Iterator", "نمط Iterator"], ["Strategy", "Strategy", "نمط Strategy"]],
        a: 1, w: [["Command encapsulates requests.", "Command encapsule des requêtes.", "Command للأوامر."], OK, ["Strategy swaps algorithms.", "Strategy échange des algorithmes.", "Strategy للخوارزميات."]],
        e: ["Iterator exposes `hasNext()` and `next()` while hiding the underlying data structure.", "Iterator expose `hasNext()` et `next()` en cachant la structure interne.", "المكرّر يعطيك `hasNext()` و `next()` ويخبي الهيكل الداخلي."] },
      { q: ["In the Observer pattern, who holds the list of subscribers?", "Dans le patron Observer, qui détient la liste des abonnés ?", "في نمط Observer، شكون يحتفظ بقائمة المراقبين؟"],
        o: [["The Subject (Observable)", "Le Sujet (Observable)", "الموضوع Subject"], ["The Factory", "La Factory", "المصنع"], ["Each Observer holds all other Observers", "Chaque Observer connaît tous les autres", "كل مراقب يعرف البقية"]],
        a: 0, w: [OK, ["Factory is unrelated.", "Factory n'est pas concernée.", "المصنع ما عندوش علاقة."], ["Observers are decoupled from each other.", "Les observateurs sont découplés entre eux.", "المراقبين منفصلين على بعضهم."]],
        e: ["The Subject registers, removes, and notifies all attached Observers.", "Le Sujet enregistre, retire et notifie tous ses Observateurs.", "الموضوع هو اللي يسجّل ويفسخ ويعلم المراقبين الكل."] },
      { q: ["You want to switch between Zip, Rar, and Gzip compression at runtime without `if/else` chains. Which pattern?", "Tu veux basculer entre Zip, Rar et Gzip à l'exécution sans `if/else`. Quel patron ?", "تحبّ تبدّل بين ضغط Zip و Rar و Gzip وقت التشغيل بلا شروط طويلة. أنو نمط؟"],
        o: [["Strategy", "Strategy", "نمط Strategy"], ["Singleton", "Singleton", "نمط Singleton"], ["Composite", "Composite", "نمط Composite"]],
        a: 0, w: [OK, ["Singleton restricts instance count.", "Singleton limite les instances.", "Singleton للنسخة الواحدة."], ["Composite builds trees.", "Composite crée des arbres.", "Composite للأشجار."]],
        e: ["Strategy encapsulates each compression algorithm behind a shared interface.", "Strategy encapsule chaque algorithme derrière une interface commune.", "الاستراتيجية تحطّ كل خوارزمية وراء واجهة وحدة."] },
      { tf: true, q: ["Command decouples the object that invokes an operation from the object that knows how to perform it.", "Command découple l'objet qui invoque une opération de celui qui sait l'exécuter.", "نمط Command يفصل بين الأوبجي اللي يطلب العملية واللي يعرف ينفّذها."],
        e: ["The Invoker only calls `command.execute()`, unaware of the Receiver.", "L'invocateur appelle seulement `command.execute()`, sans connaître le récepteur.", "الطالب ينادي `execute()` برك من غير ما يعرف المنفّذ."] },
      { tf: false, q: ["Using a Design Pattern means copying fixed code regardless of context and tradeoffs.", "Utiliser un patron de conception consiste à copier du code figé sans analyser le contexte.", "استعمال نمط تصميم معناه تنسخ كود جاهز من غير ما تفكّر في السياق."],
        e: ["A pattern is an adaptable blueprint whose consequences must match your real problem (avoid over-engineering).", "Un patron est un modèle adaptable dont les conséquences doivent convenir au problème réel.", "النمط قالب يتكيّف مع المشكل متاعك ولازم نقيمو نتائجو باش ما نطيحوش في التعقيد الزايد."] }
    ], true),
    { t: "h2", text: { en: "Flashcards", fr: "Cartes de révision", aeb: "بطاقات المراجعة" } },
    {
      t: "flash",
      cards: [
        {
          id: "m0f1",
          q: { en: "What four elements describe any design pattern?", fr: "Quels sont les quatre éléments qui décrivent un patron ?" },
          a: { en: "Name, problem, solution, consequences.", fr: "Nom, problème, solution, conséquences." }
        },
        {
          id: "m0f2",
          q: { en: "What are the three GoF families?", fr: "Quelles sont les trois familles GoF ?" },
          a: { en: "Creational (how objects are made), structural (how they are assembled), behavioural (how they work together).",
            fr: "Création (comment naissent les objets), structure (comment on les assemble), comportement (comment ils collaborent)." }
        },
        {
          id: "m0f3",
          q: { en: "Which three ingredients make a Singleton?", fr: "Quels sont les trois ingrédients d'un Singleton ?" },
          a: { en: "A private constructor, a private static field that holds the instance, a public static getInstance().",
            fr: "Un constructeur privé, un champ statique privé qui garde l'instance, une méthode publique statique getInstance()." }
        },
        {
          id: "m0f4",
          q: { en: "What does a Factory Method hide from the client?", fr: "Que cache une Factory Method au client ?" },
          a: { en: "The concrete class and its `new`. The client only knows the common interface.",
            fr: "La classe concrète et son `new`. Le client ne connaît que l'interface commune." }
        },
        {
          id: "m0f5",
          q: { en: "A library offers makePayment(), your code expects pay(). Which pattern?",
            fr: "Une bibliothèque offre makePayment(), ton code attend pay(). Quel patron ?" },
          a: { en: "Adapter: a class that implements the expected interface and calls the old one. Neither side is modified.",
            fr: "Adapter : une classe qui implémente l'interface attendue et appelle l'ancienne. Aucun des deux côtés n'est modifié." }
        },
        {
          id: "m0f6",
          q: { en: "When do you use a Composite?", fr: "Quand utiliser un Composite ?" },
          a: { en: "When a single element and a group must be treated the same way, in a tree: file and folder, product and category.",
            fr: "Quand un élément seul et un groupe doivent être traités de la même façon, dans un arbre : fichier et dossier, produit et catégorie." }
        },
        {
          id: "m0f7",
          q: { en: "Observer or Strategy: what is the difference?", fr: "Observer ou Strategy : quelle différence ?" },
          a: { en: "Observer: one event, all the listeners react. Strategy: one job, you choose one algorithm among several.",
            fr: "Observer : un événement, tous les abonnés réagissent. Strategy : une tâche, on choisit un algorithme parmi plusieurs." }
        },
        {
          id: "m0f8",
          q: { en: "What does Command make possible?", fr: "Que rend possible le patron Command ?" },
          a: { en: "The request becomes an object, so you can queue it, log it and undo it.",
            fr: "La requête devient un objet : on peut la mettre en file, la journaliser et l'annuler." }
        },
        {
          id: "m0f9",
          q: { en: "What does Iterator give?", fr: "Qu'apporte Iterator ?" },
          a: { en: "A way to go through a collection with hasNext() and next(), without knowing how it is stored.",
            fr: "Un moyen de parcourir une collection avec hasNext() et next(), sans savoir comment elle est stockée." }
        },
        {
          id: "m0f10",
          q: { en: "You see a long if / else on a type. What do you suspect?", fr: "Tu vois un long if / else sur un type. Que soupçonner ?" },
          a: { en: "A violation of the Open/Closed principle. Put a common interface: a Strategy for behaviours, a Factory for creation.",
            fr: "Une violation du principe ouvert/fermé. On met une interface commune : Strategy pour des comportements, Factory pour la création." }
        }
      ]
    }
  ]);

  /* ---------- p06 TD: TP1 Design Patterns Refactoring ---------- */
  pg("p06", ["Step-by-step refactoring exercise from TP1", "Exercice de refactoring pas à pas issu du TP1", "تمرين إعادة الهيكلة خطوة بخطوة من TP1"], [
    {
      t: "callout",
      kind: "warning",
      title: { en: "No official correction", fr: "Pas de correction officielle", aeb: "ما فمّاش إصلاح رسمي" },
      text: { en: "The statement below is the full text of the TP1 PDF (6 pages, 8 parts). No teacher correction was found in the course files, so all the answers are proposed ones; the Java code of parts 2 to 7 was compiled and run. In the PDF, the tasks of Part 6 are numbered 6 to 11: this is the original numbering, nothing is missing.",
        fr: "L'énoncé ci-dessous est le texte complet du PDF du TP1 (6 pages, 8 parties). Aucune correction de l'enseignante n'a été trouvée dans les fichiers du cours : toutes les réponses sont donc proposées ; le code Java des parties 2 à 7 a été compilé et exécuté. Dans le PDF, les questions de la partie 6 sont numérotées de 6 à 11 : c'est la numérotation d'origine, rien ne manque.",
        aeb: "النصّ اللي لوطة هو النصّ الكامل متاع <bdi dir=\"ltr\">TP1</bdi> (6 صفحات، 8 أجزاء). ما لقيناش إصلاح متاع الأستاذة في ملفّات الدرس، يعني الإجابات الكلّ مقترحة، والكود <bdi dir=\"ltr\">Java</bdi> متاع الأجزاء من 2 لـ 7 تجرّب وخدم. أسئلة الجزء 6 مرقّمة من 6 لـ 11 كيما في الأصل، ما ناقص شي." }
    },
    {
      t: "exercise",
      title: { en: "TP1, Part 1: analysis of the existing code", fr: "TP1, partie 1 : analyse du code existant" },
      source: "TP1_Design_Patterns_Refactoring.pdf · INSAT, Architectures Réactives et Microservices",
      official: false,
      statement: { en: "<p><i>Translation (the original is in French).</i></p><p><b>TP1: Design Patterns, refactoring a Java application.</b> Duration: 1h30. Language: Java. Theme: Design Patterns. Work: individual or in pairs.</p><p><b>1. Objectives of the TP</b></p><ul><li>Identify design problems in existing code.</li><li>Choose a Design Pattern according to the problem met.</li><li>Refactor a Java application step by step.</li><li>Understand the roles of the classes and their interactions in a pattern.</li><li>Justify the design choices and their consequences.</li></ul><p>Important: the name of the pattern is not always given. You must first analyse the problem, then propose a solution.</p><p><b>2. Context</b></p><p>We consider a simplified Java application that manages the products and orders of an online shop. The application works, but its design has several problems: direct creation of objects, strong dependencies between classes, many if/else conditions, difficulty adding new behaviours and no notification mechanism.</p><p><b>3. Part 1: analysis of the existing code</b></p><p>Study the following code before any modification.</p>",
        fr: "<p><b>TP1: Design Patterns — Refactoring d'une application Java.</b> Durée : 1h30. Langage : Java. Thème : Design Patterns. Travail : individuel / binôme.</p><p><b>1. Objectifs du TP</b></p><ul><li>Identifier des problèmes de conception dans un code existant.</li><li>Choisir un Design Pattern en fonction du problème rencontré.</li><li>Refactoriser progressivement une application Java.</li><li>Comprendre les rôles des classes et leurs interactions dans un pattern.</li><li>Justifier les choix de conception et leurs conséquences.</li></ul><p>Important : le nom du pattern n'est pas toujours donné. Vous devez d'abord analyser le problème, puis proposer une solution.</p><p><b>2. Contexte</b></p><p>On considère une application Java simplifiée permettant de gérer les produits et les commandes d'une boutique en ligne. L'application fonctionne, mais sa conception présente plusieurs problèmes : création directe des objets, dépendances fortes entre classes, multiplication des conditions if/else, difficulté d'ajouter de nouveaux comportements et absence de mécanisme de notification.</p><p><b>3. Partie 1 — Analyse du code existant</b></p><p>Étudier le code suivant avant toute modification.</p>" },
      blocks: [
        {
          t: "code",
          lang: "java",
          code: "public class Product {\n\n    private String type;\n    private String name;\n    private double price;\n\n    public Product(String type, String name, double price) {\n        this.type = type;\n        this.name = name;\n        this.price = price;\n    }\n\n    // getters...\n}"
        },
        {
          t: "code",
          lang: "java",
          code: "public class OrderService {\n\n    public void createOrder(String type, String name, double price) {\n\n        Product product;\n\n        if (type.equals(\"BOOK\")) {\n            product = new Product(\"BOOK\", name, price);\n        }\n        else if (type.equals(\"ELECTRONIC\")) {\n            product = new Product(\"ELECTRONIC\", name, price);\n        }\n        else if (type.equals(\"CLOTHING\")) {\n            product = new Product(\"CLOTHING\", name, price);\n        }\n        else {\n            throw new IllegalArgumentException(\"Unknown product\");\n        }\n\n        System.out.println(\"Order created for \" + product.getName());\n    }\n}"
        },
        {
          t: "p",
          text: { en: "<p><b>Work requested:</b></p><ol><li>Identify at least three design problems.</li><li>Explain why adding a new type of product makes the code harder to maintain.</li><li>Identify the design principle that is violated.</li><li>Propose a Design Pattern that improves the creation of products.</li><li>Justify your choice.</li></ol>",
            fr: "<p><b>Travail demandé :</b></p><ol><li>Identifier au moins trois problèmes de conception.</li><li>Expliquer pourquoi l'ajout d'un nouveau type de produit rend le code plus difficile à maintenir.</li><li>Identifier le principe de conception qui est mis à mal.</li><li>Proposer un Design Pattern permettant d'améliorer la création des produits.</li><li>Justifier votre choix.</li></ol>" }
        }
      ],
      solution: {
        blocks: [
          {
            t: "p",
            text: { en: "<b>1. Design problems.</b><ul><li><b>Direct creation:</b> <code>OrderService</code> calls <code>new Product(...)</code> itself, so it is tied to the concrete class.</li><li><b>Type-driven if/else chain:</b> the product type is a string that is tested by hand; a typing error is only discovered at run time.</li><li><b>Two responsibilities in one class:</b> <code>OrderService</code> decides how a product is built and also processes the order.</li><li><b>Repetition:</b> the three branches are identical except for the string; any other service that creates products will copy the same chain.</li><li><b>No polymorphism:</b> all products are the same class with a <code>type</code> field, so a specific behaviour (for example displaying a book) would need more tests on <code>type</code>.</li></ul>",
              fr: "<b>1. Problèmes de conception.</b><ul><li><b>Création directe :</b> <code>OrderService</code> appelle lui-même <code>new Product(...)</code> ; il est donc lié à la classe concrète.</li><li><b>Chaîne if/else sur le type :</b> le type est une chaîne testée à la main ; une faute de frappe n'est découverte qu'à l'exécution.</li><li><b>Deux responsabilités dans une classe :</b> <code>OrderService</code> décide comment construire le produit et traite aussi la commande.</li><li><b>Répétition :</b> les trois branches sont identiques à la chaîne près ; tout autre service qui crée des produits recopiera la même chaîne.</li><li><b>Pas de polymorphisme :</b> tous les produits sont de la même classe avec un champ <code>type</code> ; un comportement propre à un type exigerait encore des tests sur <code>type</code>.</li></ul>" }
          },
          {
            t: "p",
            text: { en: "<b>2. Adding a type.</b> For FOOD we must open <code>OrderService</code>, add an <code>else if</code>, recompile and retest a class that already worked, and repeat the change in every place that contains the same chain. The number of branches grows with the number of types, and a forgotten branch gives an exception at run time.",
              fr: "<b>2. Ajouter un type.</b> Pour FOOD, il faut ouvrir <code>OrderService</code>, ajouter un <code>else if</code>, recompiler et retester une classe qui marchait, puis refaire la modification partout où la même chaîne existe. Le nombre de branches croît avec le nombre de types, et une branche oubliée donne une exception à l'exécution." }
          },
          {
            t: "p",
            text: { en: "<b>3. Principle.</b> The <b>Open/Closed Principle</b> (open for extension, closed for modification) is violated: each new type modifies <code>OrderService</code>. The <b>Single Responsibility Principle</b> is violated too (creation + order processing).",
              fr: "<b>3. Principe.</b> Le principe <b>Open/Closed</b> (ouvert aux extensions, fermé aux modifications) est mis à mal : chaque nouveau type modifie <code>OrderService</code>. Le principe de <b>responsabilité unique</b> l'est aussi (création + traitement de la commande)." }
          },
          {
            t: "p",
            text: { en: "<b>4. Pattern.</b> The <b>Factory</b> (creational pattern): one class, <code>ProductFactory</code>, receives the type and returns an object through the common interface <code>Product</code>.",
              fr: "<b>4. Patron.</b> La <b>Factory</b> (patron de création) : une classe <code>ProductFactory</code> reçoit le type et renvoie un objet à travers l'interface commune <code>Product</code>." }
          },
          {
            t: "p",
            text: { en: "<b>5. Justification.</b> The need is to <i>create</i> objects of several types that share one superclass, without the client knowing the concrete classes. This is exactly the definition of the Factory in the course: it creates objects without exposing the instantiation logic and refers to the new object through a common interface. A Singleton (one instance) or an Adapter (incompatible interfaces) would not solve this problem.",
              fr: "<b>5. Justification.</b> Le besoin est de <i>créer</i> des objets de plusieurs types ayant une superclasse commune, sans que le client connaisse les classes concrètes. C'est exactement la définition de la Factory dans le cours : elle crée des objets sans exposer la logique d'instanciation et désigne l'objet créé par une interface commune. Un Singleton (instance unique) ou un Adapter (interfaces incompatibles) ne répondrait pas à ce problème." }
          },
          {
            t: "p",
            text: { en: "<i><b>Source:</b> Chapitre 1 - Design Patterns.pdf, PDF pages 18 and 19 (Factory: definition and use); Chapitre 2 (Principes de conception OO), slides 14 to 16 (SRP, OCP and the switch example).</i>",
              fr: "<i><b>Source :</b> Chapitre 1 - Design Patterns.pdf, pages PDF 18 et 19 (Factory : définition et utilisation) ; Chapitre 2 (Principes de conception OO), diapositives 14 à 16 (SRP, OCP et l'exemple du switch).</i>" }
          }
        ]
      }
    },
    {
      t: "exercise",
      title: { en: "TP1, Part 2: refactoring the creation of products", fr: "TP1, partie 2 : refactoring de la création des produits" },
      source: "TP1_Design_Patterns_Refactoring.pdf · INSAT, Architectures Réactives et Microservices",
      official: false,
      statement: { en: "<p><b>4. Part 2: refactoring the creation of products</b></p><p>We want an architecture that can create several types of products:</p>",
        fr: "<p><b>4. Partie 2 — Refactoring de la création des produits</b></p><p>On souhaite obtenir une architecture permettant de créer plusieurs types de produits :</p>" },
      blocks: [
        {
          t: "code",
          lang: "text",
          code: "              Product\n                 |\n      +----------+----------+\n      |          |          |\n      v          v          v\n    Book     Electronic  Clothing",
          caption: { en: "Figure of the PDF, redrawn in text.", fr: "Figure du PDF, redessinée en texte." }
        },
        {
          t: "p",
          text: { en: "<p><b>Work requested:</b></p><ol><li>Create the interface Product containing the method display().</li><li>Create the classes Book, Electronic and Clothing.</li><li>Create a class responsible for creating the products.</li><li>Modify OrderService so that it no longer creates the objects directly with new.</li><li>Add a new product Food without modifying the logic of OrderService.</li><li>Test several product creations.</li></ol><p>Example of expected use:</p>",
            fr: "<p><b>Travail demandé :</b></p><ol><li>Créer l'interface Product contenant la méthode display().</li><li>Créer les classes Book, Electronic et Clothing.</li><li>Créer une classe responsable de la création des produits.</li><li>Modifier OrderService afin qu'il ne crée plus directement les objets avec new.</li><li>Ajouter un nouveau produit Food sans modifier la logique de OrderService.</li><li>Tester plusieurs créations de produits.</li></ol><p>Exemple d'utilisation attendu :</p>" }
        },
        { t: "code", lang: "java", code: "Product p = ProductFactory.createProduct(\"BOOK\", \"Design Patterns\", 45);\np.display();" },
        {
          t: "p",
          text: { en: "7. Why is this solution more flexible than creating the objects directly?",
            fr: "7. pourquoi cette solution est-elle plus flexible que la création directe des objets ?" }
        }
      ],
      solution: {
        blocks: [
          { t: "p", text: { en: "<b>1 and 2. Interface and concrete products.</b>", fr: "<b>1 et 2. Interface et produits concrets.</b>" } },
          {
            t: "code",
            lang: "java",
            code: "interface Product {\n    void display();\n    String getName();\n}\n\nclass Book implements Product {\n    private final String name; private final double price;\n    Book(String name, double price) { this.name = name; this.price = price; }\n    public String getName() { return name; }\n    public void display()   { System.out.println(\"Book: \" + name + \" - \" + price); }\n}\nclass Electronic implements Product {\n    private final String name; private final double price;\n    Electronic(String name, double price) { this.name = name; this.price = price; }\n    public String getName() { return name; }\n    public void display()   { System.out.println(\"Electronic: \" + name + \" - \" + price); }\n}\nclass Clothing implements Product {\n    private final String name; private final double price;\n    Clothing(String name, double price) { this.name = name; this.price = price; }\n    public String getName() { return name; }\n    public void display()   { System.out.println(\"Clothing: \" + name + \" - \" + price); }\n}"
          },
          {
            t: "p",
            text: { en: "<b>3 and 4. The factory, and OrderService without new.</b> A registry (type -> constructor) replaces the if/else chain. A <code>switch</code> inside <code>createProduct</code> is also accepted, as on the course slide; the registry just avoids reopening the factory for each new type.",
              fr: "<b>3 et 4. La fabrique, et OrderService sans new.</b> Un registre (type -> constructeur) remplace la chaîne if/else. Un <code>switch</code> dans <code>createProduct</code> est aussi accepté, comme sur la diapositive du cours ; le registre évite seulement de rouvrir la fabrique à chaque nouveau type." }
          },
          {
            t: "code",
            lang: "java",
            code: "// The only class that knows the concrete types\nclass ProductFactory {\n    private static final Map<String, BiFunction<String, Double, Product>> CREATORS = new HashMap<>();\n    static {\n        register(\"BOOK\", Book::new);\n        register(\"ELECTRONIC\", Electronic::new);\n        register(\"CLOTHING\", Clothing::new);\n    }\n    static void register(String type, BiFunction<String, Double, Product> creator) {\n        CREATORS.put(type, creator);\n    }\n    static Product createProduct(String type, String name, double price) {\n        BiFunction<String, Double, Product> creator = CREATORS.get(type);\n        if (creator == null) throw new IllegalArgumentException(\"Unknown product\");\n        return creator.apply(name, price);\n    }\n}\n\nclass OrderService {\n    public void createOrder(String type, String name, double price) {\n        Product product = ProductFactory.createProduct(type, name, price);  // no more new, no more if\n        System.out.println(\"Order created for \" + product.getName());\n    }\n}"
          },
          { t: "p", text: { en: "<b>5 and 6. Food and the tests.</b>", fr: "<b>5 et 6. Food et les tests.</b>" } },
          {
            t: "code",
            lang: "java",
            code: "// Question 5: one new class + one registration line, OrderService is untouched\nclass Food implements Product {\n    private final String name; private final double price;\n    Food(String name, double price) { this.name = name; this.price = price; }\n    public String getName() { return name; }\n    public void display()   { System.out.println(\"Food: \" + name + \" - \" + price); }\n}\n\nclass P2 {\n    public static void main(String[] args) {\n        ProductFactory.register(\"FOOD\", Food::new);\n        ProductFactory.createProduct(\"BOOK\", \"Design Patterns\", 45).display();\n        ProductFactory.createProduct(\"ELECTRONIC\", \"Laptop\", 2500).display();\n        ProductFactory.createProduct(\"CLOTHING\", \"Shirt\", 60).display();\n        ProductFactory.createProduct(\"FOOD\", \"Olive oil\", 30).display();\n        new OrderService().createOrder(\"FOOD\", \"Olive oil\", 30);\n    }\n}"
          },
          {
            t: "code",
            lang: "text",
            code: "Book: Design Patterns - 45.0\nElectronic: Laptop - 2500.0\nClothing: Shirt - 60.0\nFood: Olive oil - 30.0\nOrder created for Olive oil",
            caption: { en: "Real output of the program.", fr: "Sortie réelle du programme." }
          },
          {
            t: "p",
            text: { en: "<b>7. Why it is more flexible.</b> The knowledge of the concrete classes is in one place. The client depends on the interface <code>Product</code> only, so a new type is an extension (a new class and one registration) and not a modification of <code>OrderService</code>. The creation rule (validation, default price, object taken from a cache) can also change in the factory without touching the callers, and the service can be tested with a fake product.",
              fr: "<b>7. Pourquoi c'est plus flexible.</b> La connaissance des classes concrètes est à un seul endroit. Le client ne dépend que de l'interface <code>Product</code> : un nouveau type est une extension (une nouvelle classe et un enregistrement) et non une modification de <code>OrderService</code>. La règle de création (validation, prix par défaut, objet pris dans un cache) peut aussi changer dans la fabrique sans toucher aux appelants, et le service se teste avec un faux produit." }
          },
          {
            t: "p",
            text: { en: "<i><b>Source:</b> Chapitre 1 - Design Patterns.pdf, PDF pages 18 to 21 (Factory); Résumé_DS.pdf, page 7 (code of the simple factory).</i>",
              fr: "<i><b>Source :</b> Chapitre 1 - Design Patterns.pdf, pages PDF 18 à 21 (Factory) ; Résumé_DS.pdf, page 7 (code de la fabrique simple).</i>" }
          }
        ]
      }
    },
    {
      t: "exercise",
      title: { en: "TP1, Part 3: a single instance for the configuration", fr: "TP1, partie 3 : instance unique pour la configuration" },
      source: "TP1_Design_Patterns_Refactoring.pdf · INSAT, Architectures Réactives et Microservices",
      official: false,
      statement: { en: "<p><b>5. Part 3: a single instance for the configuration</b></p>", fr: "<p><b>5. Partie 3 — Instance unique pour la configuration</b></p>" },
      blocks: [
        {
          t: "code",
          lang: "java",
          code: "public class ApplicationConfig {\n\n    private String databaseUrl;\n    private String applicationName;\n\n    public ApplicationConfig() {\n    }\n\n    // getters / setters\n}"
        },
        {
          t: "p",
          text: { en: "Several components can currently create their own configuration. Modify this class to guarantee a single instance.",
            fr: "Plusieurs composants peuvent actuellement créer leur propre configuration. Modifier cette classe afin de garantir une instance unique." }
        },
        {
          t: "code",
          lang: "java",
          code: "ApplicationConfig c1 = ApplicationConfig.getInstance();\nApplicationConfig c2 = ApplicationConfig.getInstance();\n\nSystem.out.println(c1 == c2);"
        },
        {
          t: "p",
          text: { en: "<p><b>Work requested:</b></p><ol><li>Modify the constructor and the access to the instance.</li><li>Implement getInstance().</li><li>Check by experiment that c1 and c2 designate the same object.</li><li>Explain in which context this pattern is relevant.</li></ol>",
            fr: "<p><b>Travail demandé :</b></p><ol><li>Modifier le constructeur et l'accès à l'instance.</li><li>Implémenter getInstance().</li><li>Vérifier expérimentalement que c1 et c2 désignent le même objet.</li><li>Expliquer dans quel contexte ce pattern est pertinent.</li></ol>" }
        }
      ],
      solution: {
        blocks: [
          {
            t: "p",
            text: { en: "The pattern is the <b>Singleton</b>. <b>1 and 2.</b> Three ingredients: a private static field, a private constructor, a public static access method.",
              fr: "Le patron est le <b>Singleton</b>. <b>1 et 2.</b> Trois ingrédients : un champ statique privé, un constructeur privé, une méthode d'accès statique et publique." }
          },
          {
            t: "code",
            lang: "java",
            code: "class ApplicationConfig {\n    private static ApplicationConfig instance;   // 1. the unique instance, shared by the class\n\n    private String databaseUrl;\n    private String applicationName;\n\n    private ApplicationConfig() { }              // 2. private: new is impossible from outside\n\n    public static synchronized ApplicationConfig getInstance() {   // 3. global access point\n        if (instance == null) instance = new ApplicationConfig();\n        return instance;\n    }\n\n    public String getDatabaseUrl()              { return databaseUrl; }\n    public void setDatabaseUrl(String url)      { this.databaseUrl = url; }\n    public String getApplicationName()          { return applicationName; }\n    public void setApplicationName(String name) { this.applicationName = name; }\n}"
          },
          {
            t: "p",
            text: { en: "<b>3. Experiment.</b> <code>==</code> compares references: <code>true</code> means the same object in memory. A value written through c1 is read through c2.",
              fr: "<b>3. Expérience.</b> <code>==</code> compare les références : <code>true</code> signifie le même objet en mémoire. Une valeur écrite par c1 est lue par c2." }
          },
          {
            t: "code",
            lang: "java",
            code: "class P3 {\n    public static void main(String[] args) {\n        ApplicationConfig c1 = ApplicationConfig.getInstance();\n        ApplicationConfig c2 = ApplicationConfig.getInstance();\n        c1.setApplicationName(\"Shop\");\n        System.out.println(c1 == c2);                  // true\n        System.out.println(c2.getApplicationName());   // Shop: same object seen through c2\n    }\n}"
          },
          {
            t: "p",
            text: { en: "<b>4. Context.</b> The Singleton is relevant when exactly one instance must exist and be reachable from all the code: configuration, connection pool, log manager, or a shared factory. In a multi-thread program the access must be protected (here <code>synchronized</code>), otherwise two threads can both see <code>null</code> and create two instances. Its price: it is a global variable, so it hides a dependency and makes tests harder; use it only for a really unique resource.",
              fr: "<b>4. Contexte.</b> Le Singleton est pertinent quand il faut exactement une instance, accessible dans tout le code : configuration, pool de connexions, gestionnaire de logs, ou une fabrique partagée. Dans un programme multi-thread, l'accès doit être protégé (ici <code>synchronized</code>), sinon deux threads peuvent voir <code>null</code> et créer deux instances. Son prix : c'est une variable globale, qui cache une dépendance et complique les tests ; à réserver à une ressource vraiment unique." }
          },
          {
            t: "p",
            text: { en: "<i><b>Source:</b> Chapitre 1 - Design Patterns.pdf, PDF pages 14 to 17 (Singleton: definition, static method, multi-thread use); Résumé_DS.pdf, page 6.</i>",
              fr: "<i><b>Source :</b> Chapitre 1 - Design Patterns.pdf, pages PDF 14 à 17 (Singleton : définition, méthode statique, environnement multi-thread) ; Résumé_DS.pdf, page 6.</i>" }
          }
        ]
      }
    },
    {
      t: "exercise",
      title: { en: "TP1, Part 4: integrating an old payment system", fr: "TP1, partie 4 : intégration d'un ancien système de paiement" },
      source: "TP1_Design_Patterns_Refactoring.pdf · INSAT, Architectures Réactives et Microservices",
      official: false,
      statement: { en: "<p><b>6. Part 4: integrating an old payment system</b></p>", fr: "<p><b>6. Partie 4 — Intégration d'un ancien système de paiement</b></p>" },
      blocks: [
        { t: "code", lang: "java", code: "public interface PaymentService {\n    void pay(double amount);\n}" },
        {
          t: "code",
          lang: "java",
          code: "public class OldPaymentSystem {\n\n    public void makePayment(double value) {\n        System.out.println(\"Payment : \" + value);\n    }\n}"
        },
        {
          t: "p",
          text: { en: "The client expects PaymentService, but the old system provides makePayment(). The two interfaces are incompatible.",
            fr: "Le client attend PaymentService, mais l'ancien système fournit makePayment(). Les deux interfaces sont incompatibles." }
        },
        {
          t: "p",
          text: { en: "<p><b>Work requested:</b></p><ol><li>Create an intermediate class that lets the client use OldPaymentSystem through PaymentService.</li><li>The client code must be able to stay independent of the interface of the old system.</li><li>Test a payment of 250.</li><li>Explain why it is better not to modify OldPaymentSystem.</li></ol>",
            fr: "<p><b>Travail demandé :</b></p><ol><li>Créer une classe intermédiaire permettant au client d'utiliser OldPaymentSystem via PaymentService.</li><li>Le code client doit pouvoir rester indépendant de l'interface de l'ancien système.</li><li>Tester un paiement de 250.</li><li>Expliquer pourquoi il est préférable de ne pas modifier OldPaymentSystem.</li></ol>" }
        },
        { t: "code", lang: "java", code: "PaymentService payment =\n        new PaymentAdapter(new OldPaymentSystem());\n\npayment.pay(250);" }
      ],
      solution: {
        blocks: [
          {
            t: "p",
            text: { en: "The pattern is the <b>Adapter</b> (object adapter, by composition): <code>PaymentService</code> is the target, <code>OldPaymentSystem</code> the adaptee. <b>1 to 3.</b>",
              fr: "Le patron est l'<b>Adapter</b> (adaptateur d'objet, par composition) : <code>PaymentService</code> est la cible, <code>OldPaymentSystem</code> l'adapté. <b>1 à 3.</b>" }
          },
          {
            t: "code",
            lang: "java",
            code: "interface PaymentService {                 // Target: what the client expects\n    void pay(double amount);\n}\nclass OldPaymentSystem {                   // Adaptee: not modified\n    public void makePayment(double value) { System.out.println(\"Payment : \" + value); }\n}\nclass PaymentAdapter implements PaymentService {       // Adapter\n    private final OldPaymentSystem oldSystem;\n    PaymentAdapter(OldPaymentSystem oldSystem) { this.oldSystem = oldSystem; }\n\n    @Override\n    public void pay(double amount) { oldSystem.makePayment(amount); }   // translates the call\n}\nclass Checkout {                           // Client: only knows PaymentService\n    private final PaymentService payment;\n    Checkout(PaymentService payment) { this.payment = payment; }\n    void validate(double total) { payment.pay(total); }\n}\nclass P4 {\n    public static void main(String[] args) {\n        PaymentService payment = new PaymentAdapter(new OldPaymentSystem());\n        payment.pay(250);                          // Payment : 250.0\n        new Checkout(payment).validate(250);       // Payment : 250.0\n    }\n}",
            caption: { en: "Output: Payment : 250.0 (printed twice, once directly and once through the client class).",
              fr: "Sortie : Payment : 250.0 (affiché deux fois, une fois directement et une fois via la classe cliente)." }
          },
          {
            t: "p",
            text: { en: "<b>4. Why not modify the old system.</b> It may be a library whose source code we do not have, or a tested system used by other applications: changing <code>makePayment()</code> would break its other clients and force new tests. The adapter puts the translation in one new class (Open/Closed, Single Responsibility), and the day we change the payment provider we replace the adapter, not the client.",
              fr: "<b>4. Pourquoi ne pas modifier l'ancien système.</b> Il peut s'agir d'une bibliothèque dont on n'a pas le code source, ou d'un système testé utilisé par d'autres applications : changer <code>makePayment()</code> casserait ses autres clients et imposerait de nouveaux tests. L'adaptateur isole la traduction dans une nouvelle classe (Open/Closed, responsabilité unique) ; le jour où l'on change de prestataire, on remplace l'adaptateur, pas le client." }
          },
          {
            t: "p",
            text: { en: "<i><b>Source:</b> Chapitre 1 - Design Patterns.pdf, PDF pages 25 to 28 (Adapter: definition and MediaPlayer example); Résumé_DS.pdf, page 9.</i>",
              fr: "<i><b>Source :</b> Chapitre 1 - Design Patterns.pdf, pages PDF 25 à 28 (Adaptateur : définition et exemple MediaPlayer) ; Résumé_DS.pdf, page 9.</i>" }
          }
        ]
      }
    },
    {
      t: "exercise",
      title: { en: "TP1, Part 5: building the catalogue as a tree", fr: "TP1, partie 5 : construire le catalogue sous forme d'arbre" },
      source: "TP1_Design_Patterns_Refactoring.pdf · INSAT, Architectures Réactives et Microservices",
      official: false,
      statement: { en: "<p><b>7. Part 5: building the catalogue as a tree</b></p>", fr: "<p><b>7. Partie 5 — Construire le catalogue sous forme d'arbre</b></p>" },
      blocks: [
        {
          t: "code",
          lang: "text",
          code: "Catalogue\n|\n|-- Books\n|   |-- Book 1\n|   `-- Book 2\n|\n|-- Electronics\n|   |-- Laptop\n|   `-- Smartphone\n|\n`-- Clothing\n    |-- Shirt\n    `-- Jacket",
          caption: { en: "Figure of the PDF, redrawn in text.", fr: "Figure du PDF, redessinée en texte." }
        },
        {
          t: "p",
          text: { en: "The goal is to be able to treat an individual product and a category of products in a uniform way.<p><b>Work requested:</b></p><ol><li>Create an abstraction common to the elements of the catalogue.</li><li>Create Product to represent an individual element.</li><li>Create Category to represent a composition of several elements.</li><li>Allow a category to contain products and/or other categories.</li><li>Implement display() to display the whole tree.</li><li>Test the display from the object Catalogue.</li></ol>",
            fr: "L'objectif est de pouvoir traiter un produit individuel et une catégorie de produits de manière uniforme.<p><b>Travail demandé</b></p><ol><li>Créer une abstraction commune aux éléments du catalogue.</li><li>Créer Product pour représenter un élément individuel.</li><li>Créer Category pour représenter une composition de plusieurs éléments.</li><li>Permettre à une catégorie de contenir des produits et/ou d'autres catégories.</li><li>Implémenter display() afin d'afficher toute l'arborescence.</li><li>Tester l'affichage à partir de l'objet Catalogue.</li></ol>" }
        }
      ],
      solution: {
        blocks: [
          {
            t: "p",
            text: { en: "The pattern is the <b>Composite</b>: <code>CatalogueComponent</code> is the component, <code>Product</code> the leaf, <code>Category</code> the composite that holds a list of components (so products and categories can be mixed at any depth). <code>display()</code> on a category displays its name and then calls <code>display()</code> on each child: this recursion prints the whole tree.",
              fr: "Le patron est le <b>Composite</b> : <code>CatalogueComponent</code> est le composant, <code>Product</code> la feuille, <code>Category</code> le composite qui contient une liste de composants (produits et catégories se mélangent donc à toute profondeur). <code>display()</code> sur une catégorie affiche son nom puis appelle <code>display()</code> sur chaque enfant : cette récursion affiche tout l'arbre." }
          },
          {
            t: "code",
            lang: "java",
            code: "import java.util.*;\n\ninterface CatalogueComponent {                       // Component: common abstraction\n    void display(String indent);\n}\nclass Product implements CatalogueComponent {        // Leaf\n    private final String name;\n    Product(String name) { this.name = name; }\n    public void display(String indent) { System.out.println(indent + \"- \" + name); }\n}\nclass Category implements CatalogueComponent {       // Composite\n    private final String name;\n    private final List<CatalogueComponent> children = new ArrayList<>();\n    Category(String name) { this.name = name; }\n    Category add(CatalogueComponent c) { children.add(c); return this; }\n    void remove(CatalogueComponent c)  { children.remove(c); }\n    public void display(String indent) {\n        System.out.println(indent + \"+ \" + name);\n        for (CatalogueComponent c : children) c.display(indent + \"   \");   // recursion, no instanceof\n    }\n}\nclass P5 {\n    public static void main(String[] args) {\n        Category catalogue = new Category(\"Catalogue\")\n            .add(new Category(\"Books\").add(new Product(\"Book 1\")).add(new Product(\"Book 2\")))\n            .add(new Category(\"Electronics\").add(new Product(\"Laptop\")).add(new Product(\"Smartphone\")))\n            .add(new Category(\"Clothing\").add(new Product(\"Shirt\")).add(new Product(\"Jacket\")));\n        catalogue.display(\"\");\n    }\n}"
          },
          {
            t: "code",
            lang: "text",
            code: "+ Catalogue\n   + Books\n      - Book 1\n      - Book 2\n   + Electronics\n      - Laptop\n      - Smartphone\n   + Clothing\n      - Shirt\n      - Jacket",
            caption: { en: "Real output of the program.", fr: "Sortie réelle du programme." }
          },
          {
            t: "p",
            text: { en: "Note: this <code>Product</code> is the leaf of the catalogue. In one single application, the interface <code>Product</code> of Part 2 can extend <code>CatalogueComponent</code>, so that Book, Electronic, Clothing and Food become the leaves directly.",
              fr: "Remarque : ce <code>Product</code> est la feuille du catalogue. Dans une application unique, l'interface <code>Product</code> de la partie 2 peut étendre <code>CatalogueComponent</code> ; Book, Electronic, Clothing et Food deviennent alors directement les feuilles." }
          },
          {
            t: "p",
            text: { en: "<i><b>Source:</b> Chapitre 1 - Design Patterns.pdf, PDF pages 32 to 34 (Composite); Résumé_DS.pdf, page 10.</i>",
              fr: "<i><b>Source :</b> Chapitre 1 - Design Patterns.pdf, pages PDF 32 à 34 (Composite) ; Résumé_DS.pdf, page 10.</i>" }
          }
        ]
      }
    },
    {
      t: "exercise",
      title: { en: "TP1, Part 6: notification of state changes", fr: "TP1, partie 6 : notification des changements d'état" },
      source: "TP1_Design_Patterns_Refactoring.pdf · INSAT, Architectures Réactives et Microservices",
      official: false,
      statement: { en: "<p><b>8. Part 6: notification of state changes</b></p><p>When an order changes state, several components must be informed automatically.</p>",
        fr: "<p><b>8. Partie 6 — Notification des changements d'état</b></p><p>Lorsqu'une commande change d'état, plusieurs composants doivent être informés automatiquement.</p>" },
      blocks: [
        {
          t: "code",
          lang: "text",
          code: "                    Order\n                      |\n        +-------------+-------------+\n        |             |             |\n        v             v             v\n   EmailService  StockService  LoggerService\n        ^             ^             ^\n        |             |             |\n   Notification  Gestion du    Journalisation\n                   stock",
          caption: { en: "Figure of the PDF, redrawn in text (notification, stock management, logging).", fr: "Figure du PDF, redessinée en texte." }
        },
        {
          t: "p",
          text: { en: "<p><b>Work requested:</b></p>6. Create an abstraction Observer with update(String status).<br>7. Create an abstraction Subject to add, remove and notify the observers.<br>8. Make Order the observed subject.<br>9. Create EmailService, StockService and LoggerService as observers.<br>10. When the state changes, notify all the observers automatically.<br>11. Test the change from the state CREATED to SHIPPED.",
            fr: "<p><b>Travail demandé :</b></p>6. Créer une abstraction Observer avec update(String status).<br>7. Créer une abstraction Subject permettant d'ajouter, supprimer et notifier les observateurs.<br>8. Faire de Order le sujet observé.<br>9. Créer EmailService, StockService et LoggerService comme observateurs.<br>10. Lors d'un changement d'état, notifier automatiquement tous les observateurs.<br>11. Tester le passage de l'état CREATED à SHIPPED." }
        },
        {
          t: "code",
          lang: "java",
          code: "Order order = new Order();\n\norder.attach(new EmailService());\norder.attach(new StockService());\norder.attach(new LoggerService());\n\norder.setStatus(\"SHIPPED\");"
        },
        {
          t: "p",
          text: { en: "Question: what problems would appear if Order directly called emailService.update(), stockService.update(), etc.?",
            fr: "Question : quels problèmes apparaîtraient si Order appelait directement emailService.update(), stockService.update(), etc. ?" }
        }
      ],
      solution: {
        blocks: [
          {
            t: "p",
            text: { en: "The pattern is the <b>Observer</b> (behavioural). <b>6 to 11.</b>", fr: "Le patron est l'<b>Observer</b> (comportemental). <b>6 à 11.</b>" }
          },
          {
            t: "code",
            lang: "java",
            code: "import java.util.*;\n\ninterface Observer { void update(String status); }\n\ninterface Subject {\n    void attach(Observer o);\n    void detach(Observer o);\n    void notifyObservers();\n}\n\nclass Order implements Subject {\n    private final List<Observer> observers = new ArrayList<>();\n    private String status = \"CREATED\";\n\n    public void attach(Observer o) { observers.add(o); }\n    public void detach(Observer o) { observers.remove(o); }\n    public void notifyObservers()  { for (Observer o : observers) o.update(status); }\n\n    public String getStatus() { return status; }\n    public void setStatus(String newStatus) {\n        if (newStatus.equals(status)) return;     // no change, no notification\n        status = newStatus;\n        notifyObservers();\n    }\n}\nclass EmailService implements Observer {\n    public void update(String status) { System.out.println(\"Email: your order is \" + status); }\n}\nclass StockService implements Observer {\n    public void update(String status) { System.out.println(\"Stock: update for \" + status); }\n}\nclass LoggerService implements Observer {\n    public void update(String status) { System.out.println(\"Log: order -> \" + status); }\n}\nclass P6 {\n    public static void main(String[] args) {\n        Order order = new Order();                // CREATED\n        order.attach(new EmailService());\n        order.attach(new StockService());\n        order.attach(new LoggerService());\n        order.setStatus(\"SHIPPED\");\n    }\n}"
          },
          {
            t: "code",
            lang: "text",
            code: "Email: your order is SHIPPED\nStock: update for SHIPPED\nLog: order -> SHIPPED",
            caption: { en: "Real output of the program.", fr: "Sortie réelle du programme." }
          },
          {
            t: "p",
            text: { en: "<b>Question.</b><ul><li><b>Strong coupling:</b> Order would hold a reference to each concrete service and would change with each of them.</li><li><b>Open/Closed violated:</b> adding a LoyaltyService or removing the SMS means editing Order.</li><li><b>Mixed responsibilities:</b> a business class would know about e-mail, stock and logging.</li><li><b>No choice at run time:</b> we could not attach or detach a component for one order only.</li><li><b>Hard to test and reuse:</b> testing Order would need all the services, and Order could not be reused without them.</li></ul>With the Observer, Order only knows the interface <code>Observer</code>.",
              fr: "<b>Question.</b><ul><li><b>Couplage fort :</b> Order garderait une référence vers chaque service concret et changerait avec chacun d'eux.</li><li><b>Open/Closed violé :</b> ajouter un LoyaltyService ou retirer le SMS oblige à modifier Order.</li><li><b>Responsabilités mélangées :</b> une classe métier connaîtrait l'e-mail, le stock et la journalisation.</li><li><b>Aucun choix à l'exécution :</b> on ne pourrait pas attacher ou détacher un composant pour une seule commande.</li><li><b>Test et réutilisation difficiles :</b> tester Order demanderait tous les services, et Order ne serait pas réutilisable sans eux.</li></ul>Avec l'Observer, Order ne connaît que l'interface <code>Observer</code>." }
          },
          {
            t: "p",
            text: { en: "<i><b>Source:</b> Chapitre 1 - Design Patterns.pdf, PDF pages 41 to 46 (Observer); Résumé_DS.pdf, page 13.</i>",
              fr: "<i><b>Source :</b> Chapitre 1 - Design Patterns.pdf, pages PDF 41 à 46 (Observer) ; Résumé_DS.pdf, page 13.</i>" }
          }
        ]
      }
    },
    {
      t: "exercise",
      title: { en: "TP1, Part 7: challenge, choosing the right pattern", fr: "TP1, partie 7 : challenge, choisir le pattern adapté" },
      source: "TP1_Design_Patterns_Refactoring.pdf · INSAT, Architectures Réactives et Microservices",
      official: false,
      statement: { en: "<p><b>9. Part 7, Challenge: choosing the right pattern</b></p><p>This part evaluates your ability to identify a design problem when the pattern is not explicitly given.</p>",
        fr: "<p><b>9. Partie 7 — Challenge : choisir le pattern adapté</b></p><p>Cette partie évalue votre capacité à identifier un problème de conception sans que le pattern soit explicitement indiqué.</p>" },
      blocks: [
        {
          t: "code",
          lang: "java",
          code: "public class NotificationService {\n\n    public void send(String type, String message) {\n\n        if (type.equals(\"EMAIL\")) {\n            System.out.println(\"Sending Email : \" + message);\n        }\n        else if (type.equals(\"SMS\")) {\n            System.out.println(\"Sending SMS : \" + message);\n        }\n        else if (type.equals(\"PUSH\")) {\n            System.out.println(\"Sending Push Notification : \" + message);\n        }\n    }\n}"
        },
        {
          t: "p",
          text: { en: "The manager wants to be able to add new notification mechanisms easily without modifying the main code.<p><b>Work requested:</b></p><ol><li>Identify the design problem.</li><li>Choose the most appropriate Design Pattern and justify your choice.</li><li>Refactor the code.</li><li>Add WhatsAppNotification without modifying the main class.</li><li>Compare the old and the new architecture, justifying your choices and stating how this architecture improves modularity, coupling and maintainability.</li><li>Draw an architecture diagram showing the main layers, the components and the direction of the dependencies.</li><li>Indicate how the Design Patterns studied (Factory, Singleton, Adapter, Composite and Observer) can fit into this architecture.</li></ol><p>Questions:</p><p>Why is it better not to consider a Design Pattern as a complete architecture, but as a solution to a particular design problem?</p>",
            fr: "Le responsable souhaite pouvoir ajouter facilement de nouveaux mécanismes de notification sans modifier le code principal.<p><b>Travail demandé :</b></p><ol><li>Identifier le problème de conception.</li><li>Choisir le Design Pattern le plus approprié et justifier votre choix.</li><li>Refactoriser le code.</li><li>Ajouter WhatsAppNotification sans modifier la classe principale.</li><li>Comparer l'ancienne et la nouvelle architecture tout en justifiant vos choix et en précisant comment cette architecture améliore la modularité, le couplage et la maintenabilité.</li><li>Réaliser un diagramme d'architecture montrant les principales couches, les composants et le sens des dépendances.</li><li>Indiquer comment les Design Patterns étudiés (Factory, Singleton, Adapter, Composite et Observer) peuvent s'intégrer dans cette architecture.</li></ol><p>Questions:</p><p>Pourquoi est-il préférable de ne pas considérer un Design Pattern comme une architecture complète, mais comme une solution à un problème de conception particulier ?</p>" }
        }
      ],
      solution: {
        blocks: [
          {
            t: "p",
            text: { en: "<b>1. Problem.</b> The class chooses a <i>behaviour</i> with a chain of tests on a string: a new channel modifies the class (Open/Closed violated), all channels live in the same class (Single Responsibility), and an unknown type is silently ignored (no final <code>else</code>).",
              fr: "<b>1. Problème.</b> La classe choisit un <i>comportement</i> par une chaîne de tests sur une chaîne de caractères : un nouveau canal modifie la classe (Open/Closed violé), tous les canaux sont dans la même classe (responsabilité unique), et un type inconnu est ignoré en silence (pas de <code>else</code> final)." }
          },
          {
            t: "p",
            text: { en: "<b>2. Pattern.</b> <b>Strategy</b>: the way of sending is an interchangeable algorithm behind one interface, chosen at run time. It is not a Factory problem first (we do not only want to create objects but to vary a behaviour), although a Factory can choose the strategy from a string. It is not an Observer either: here one channel is used for one message, there is no subject whose state is watched.",
              fr: "<b>2. Patron.</b> <b>Strategy</b> : la façon d'envoyer est un algorithme interchangeable derrière une interface, choisi à l'exécution. Ce n'est pas d'abord un problème de Factory (on ne veut pas seulement créer des objets, mais faire varier un comportement), même si une Factory peut choisir la stratégie à partir d'une chaîne. Ce n'est pas non plus un Observer : un canal sert pour un message, il n'y a pas de sujet dont on surveille l'état." }
          },
          {
            t: "p",
            text: { en: "<b>3 and 4. Code.</b> <code>WhatsAppNotification</code> is one added file; <code>NotificationService</code> is not modified.",
              fr: "<b>3 et 4. Code.</b> <code>WhatsAppNotification</code> est un fichier ajouté ; <code>NotificationService</code> n'est pas modifié." }
          },
          {
            t: "code",
            lang: "java",
            code: "interface Notification { void send(String message); }          // Strategy\n\nclass EmailNotification implements Notification {\n    public void send(String message) { System.out.println(\"Sending Email : \" + message); }\n}\nclass SmsNotification implements Notification {\n    public void send(String message) { System.out.println(\"Sending SMS : \" + message); }\n}\nclass PushNotification implements Notification {\n    public void send(String message) { System.out.println(\"Sending Push Notification : \" + message); }\n}\n\nclass NotificationService {                                     // Context\n    private Notification notification;\n    NotificationService(Notification notification) { this.notification = notification; }\n    void setNotification(Notification notification) { this.notification = notification; }\n    public void send(String message) { notification.send(message); }   // no if, no type\n}\n\n// Question 4: only this class is added\nclass WhatsAppNotification implements Notification {\n    public void send(String message) { System.out.println(\"Sending WhatsApp : \" + message); }\n}\n\nclass P7 {\n    public static void main(String[] args) {\n        NotificationService service = new NotificationService(new EmailNotification());\n        service.send(\"Order shipped\");\n        service.setNotification(new WhatsAppNotification());\n        service.send(\"Order shipped\");\n    }\n}",
            caption: { en: "Output: Sending Email : Order shipped, then Sending WhatsApp : Order shipped.",
              fr: "Sortie : Sending Email : Order shipped, puis Sending WhatsApp : Order shipped." }
          },
          { t: "p", text: { en: "<b>5. Comparison.</b>", fr: "<b>5. Comparaison.</b>" } },
          {
            t: "table",
            head: [{ en: "Criterion", fr: "Critère" }, { en: "Before", fr: "Avant" }, { en: "After", fr: "Après" }],
            rows: [
              [
                { en: "Modularity", fr: "Modularité" },
                { en: "One class holds all the channels", fr: "Une classe contient tous les canaux" },
                { en: "One class per channel, usable alone", fr: "Une classe par canal, utilisable seule" }
              ],
              [
                { en: "Coupling", fr: "Couplage" },
                { en: "The service knows every channel", fr: "Le service connaît chaque canal" },
                { en: "The service knows only the interface Notification", fr: "Le service ne connaît que l'interface Notification" }
              ],
              [
                { en: "Maintainability", fr: "Maintenabilité" },
                { en: "New channel = modify and retest the service", fr: "Nouveau canal = modifier et retester le service" },
                { en: "New channel = add one class, test it alone", fr: "Nouveau canal = ajouter une classe et la tester seule" }
              ],
              [
                { en: "Cost", fr: "Coût" },
                { en: "Few files", fr: "Peu de fichiers" },
                { en: "More small classes; justified because channels really change", fr: "Plus de petites classes ; justifié car les canaux changent vraiment" }
              ]
            ]
          },
          {
            t: "p",
            text: { en: "<b>6. Architecture diagram.</b> Arrows show the direction of the dependencies: everything points towards the domain; the infrastructure implements the interfaces of the domain.",
              fr: "<b>6. Diagramme d'architecture.</b> Les flèches donnent le sens des dépendances : tout pointe vers le domaine ; l'infrastructure implémente les interfaces du domaine." }
          },
          {
            t: "svg",
            svg: { en: "<svg viewBox=\"0 0 760 470\" width=\"760\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><rect x=\"10\" y=\"10\" width=\"740\" height=\"80\" rx=\"10\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"380\" y=\"55\" text-anchor=\"middle\"></text><text x=\"24\" y=\"32\" text-anchor=\"start\" font-weight=\"700\" font-size=\"14\">Presentation</text><rect x=\"200\" y=\"28\" width=\"140\" height=\"44\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"270\" y=\"55\" text-anchor=\"middle\">Web</text><rect x=\"370\" y=\"28\" width=\"140\" height=\"44\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"440\" y=\"55\" text-anchor=\"middle\">Mobile</text><rect x=\"540\" y=\"28\" width=\"180\" height=\"44\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"630\" y=\"55\" text-anchor=\"middle\">Other clients</text><line x1=\"380\" y1=\"90\" x2=\"380\" y2=\"110\" stroke=\"#2F6690\" stroke-width=\"1.8\"/><polygon points=\"380,120 385,110 375,110\" fill=\"#2F6690\" stroke=\"#2F6690\"/><rect x=\"10\" y=\"120\" width=\"740\" height=\"80\" rx=\"10\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"380\" y=\"165\" text-anchor=\"middle\"></text><text x=\"24\" y=\"142\" text-anchor=\"start\" font-weight=\"700\" font-size=\"14\">Application</text><rect x=\"270\" y=\"138\" width=\"220\" height=\"44\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"380\" y=\"165\" text-anchor=\"middle\">OrderService</text><line x1=\"380\" y1=\"200\" x2=\"380\" y2=\"220\" stroke=\"#2F6690\" stroke-width=\"1.8\"/><polygon points=\"380,230 385,220 375,220\" fill=\"#2F6690\" stroke=\"#2F6690\"/><rect x=\"10\" y=\"230\" width=\"740\" height=\"110\" rx=\"10\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"380\" y=\"290\" text-anchor=\"middle\"></text><text x=\"24\" y=\"252\" text-anchor=\"start\" font-weight=\"700\" font-size=\"14\">Domain</text><rect x=\"130\" y=\"262\" width=\"180\" height=\"62\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"220\" y=\"289\" text-anchor=\"middle\">Order (Subject)</text><text x=\"220\" y=\"307\" text-anchor=\"middle\">Observer</text><rect x=\"325\" y=\"262\" width=\"185\" height=\"62\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"417.5\" y=\"289\" text-anchor=\"middle\">Product, Category</text><text x=\"417.5\" y=\"307\" text-anchor=\"middle\">ProductFactory</text><rect x=\"525\" y=\"262\" width=\"210\" height=\"62\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><text x=\"630\" y=\"289\" text-anchor=\"middle\">PaymentService</text><text x=\"630\" y=\"307\" text-anchor=\"middle\">Notification</text><line x1=\"380\" y1=\"380\" x2=\"380\" y2=\"352\" stroke=\"#E69F00\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polygon points=\"380,342 375,352 385,352\" fill=\"#E69F00\" stroke=\"#E69F00\"/><text x=\"425\" y=\"365\" text-anchor=\"middle\" font-size=\"12\">implements</text><rect x=\"10\" y=\"380\" width=\"740\" height=\"80\" rx=\"10\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"380\" y=\"425\" text-anchor=\"middle\"></text><text x=\"24\" y=\"402\" text-anchor=\"start\" font-weight=\"700\" font-size=\"14\">Infrastructure</text><rect x=\"150\" y=\"398\" width=\"175\" height=\"44\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"237.5\" y=\"425\" text-anchor=\"middle\">PaymentAdapter</text><rect x=\"340\" y=\"398\" width=\"205\" height=\"44\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"442.5\" y=\"425\" text-anchor=\"middle\">EmailService, SMS, Push</text><rect x=\"560\" y=\"398\" width=\"175\" height=\"44\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"647.5\" y=\"425\" text-anchor=\"middle\">ApplicationConfig</text></g></svg>",
              fr: "<svg viewBox=\"0 0 760 470\" width=\"760\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><rect x=\"10\" y=\"10\" width=\"740\" height=\"80\" rx=\"10\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"380\" y=\"55\" text-anchor=\"middle\"></text><text x=\"24\" y=\"32\" text-anchor=\"start\" font-weight=\"700\" font-size=\"14\">Présentation</text><rect x=\"200\" y=\"28\" width=\"140\" height=\"44\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"270\" y=\"55\" text-anchor=\"middle\">Web</text><rect x=\"370\" y=\"28\" width=\"140\" height=\"44\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"440\" y=\"55\" text-anchor=\"middle\">Mobile</text><rect x=\"540\" y=\"28\" width=\"180\" height=\"44\" rx=\"8\" fill=\"#56B4E922\" stroke=\"#56B4E9\" stroke-width=\"1.6\"/><text x=\"630\" y=\"55\" text-anchor=\"middle\">Autres clients</text><line x1=\"380\" y1=\"90\" x2=\"380\" y2=\"110\" stroke=\"#2F6690\" stroke-width=\"1.8\"/><polygon points=\"380,120 385,110 375,110\" fill=\"#2F6690\" stroke=\"#2F6690\"/><rect x=\"10\" y=\"120\" width=\"740\" height=\"80\" rx=\"10\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"380\" y=\"165\" text-anchor=\"middle\"></text><text x=\"24\" y=\"142\" text-anchor=\"start\" font-weight=\"700\" font-size=\"14\">Application</text><rect x=\"270\" y=\"138\" width=\"220\" height=\"44\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"380\" y=\"165\" text-anchor=\"middle\">OrderService</text><line x1=\"380\" y1=\"200\" x2=\"380\" y2=\"220\" stroke=\"#2F6690\" stroke-width=\"1.8\"/><polygon points=\"380,230 385,220 375,220\" fill=\"#2F6690\" stroke=\"#2F6690\"/><rect x=\"10\" y=\"230\" width=\"740\" height=\"110\" rx=\"10\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"380\" y=\"290\" text-anchor=\"middle\"></text><text x=\"24\" y=\"252\" text-anchor=\"start\" font-weight=\"700\" font-size=\"14\">Domaine</text><rect x=\"130\" y=\"262\" width=\"180\" height=\"62\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"220\" y=\"289\" text-anchor=\"middle\">Order (Subject)</text><text x=\"220\" y=\"307\" text-anchor=\"middle\">Observer</text><rect x=\"325\" y=\"262\" width=\"185\" height=\"62\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\"/><text x=\"417.5\" y=\"289\" text-anchor=\"middle\">Product, Category</text><text x=\"417.5\" y=\"307\" text-anchor=\"middle\">ProductFactory</text><rect x=\"525\" y=\"262\" width=\"210\" height=\"62\" rx=\"8\" fill=\"#009E7322\" stroke=\"#009E73\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><text x=\"630\" y=\"289\" text-anchor=\"middle\">PaymentService</text><text x=\"630\" y=\"307\" text-anchor=\"middle\">Notification</text><line x1=\"380\" y1=\"380\" x2=\"380\" y2=\"352\" stroke=\"#E69F00\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polygon points=\"380,342 375,352 385,352\" fill=\"#E69F00\" stroke=\"#E69F00\"/><text x=\"425\" y=\"365\" text-anchor=\"middle\" font-size=\"12\">implémente</text><rect x=\"10\" y=\"380\" width=\"740\" height=\"80\" rx=\"10\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"380\" y=\"425\" text-anchor=\"middle\"></text><text x=\"24\" y=\"402\" text-anchor=\"start\" font-weight=\"700\" font-size=\"14\">Infrastructure</text><rect x=\"150\" y=\"398\" width=\"175\" height=\"44\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"237.5\" y=\"425\" text-anchor=\"middle\">PaymentAdapter</text><rect x=\"340\" y=\"398\" width=\"205\" height=\"44\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"442.5\" y=\"425\" text-anchor=\"middle\">EmailService, SMS, Push</text><rect x=\"560\" y=\"398\" width=\"175\" height=\"44\" rx=\"8\" fill=\"#E69F0022\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><text x=\"647.5\" y=\"425\" text-anchor=\"middle\">ApplicationConfig</text></g></svg>" },
            caption: { en: "Proposed layered architecture with the place of each component.", fr: "Architecture en couches proposée, avec la place de chaque composant." }
          },
          {
            t: "p",
            text: { en: "<b>7. Place of the patterns.</b><ul><li><b>Factory:</b> <code>ProductFactory</code>, in the domain, creates the products for <code>OrderService</code>.</li><li><b>Singleton:</b> <code>ApplicationConfig</code>, in the infrastructure, one shared configuration.</li><li><b>Adapter:</b> <code>PaymentAdapter</code>, in the infrastructure, connects the old payment system to the interface <code>PaymentService</code>.</li><li><b>Composite:</b> the catalogue (<code>Category</code>, <code>Product</code>), in the domain.</li><li><b>Observer:</b> <code>Order</code> (domain) notifies the e-mail, stock and log services through an interface.</li></ul>",
              fr: "<b>7. Place des patrons.</b><ul><li><b>Factory :</b> <code>ProductFactory</code>, dans le domaine, crée les produits pour <code>OrderService</code>.</li><li><b>Singleton :</b> <code>ApplicationConfig</code>, dans l'infrastructure, une configuration partagée.</li><li><b>Adapter :</b> <code>PaymentAdapter</code>, dans l'infrastructure, relie l'ancien système de paiement à l'interface <code>PaymentService</code>.</li><li><b>Composite :</b> le catalogue (<code>Category</code>, <code>Product</code>), dans le domaine.</li><li><b>Observer :</b> <code>Order</code> (domaine) prévient les services d'e-mail, de stock et de journal à travers une interface.</li></ul>" }
          },
          {
            t: "p",
            text: { en: "<b>Question.</b> A pattern is a general and reusable solution to <i>one</i> recurring problem, at the scale of a few classes. It says nothing about the layers, the deployment, the data, the security or the performance. An architecture is the overall organisation of the system: it can use several patterns, or none. If we took a pattern for an architecture, we would apply it everywhere, even without the problem it solves, which adds needless complexity.",
              fr: "<b>Question.</b> Un patron est une solution générale et réutilisable à <i>un</i> problème récurrent, à l'échelle de quelques classes. Il ne dit rien des couches, du déploiement, des données, de la sécurité ni de la performance. Une architecture est l'organisation d'ensemble du système : elle peut utiliser plusieurs patrons, ou aucun. Prendre un patron pour une architecture conduit à l'appliquer partout, même sans le problème qu'il résout, donc à ajouter une complexité inutile." }
          },
          {
            t: "p",
            text: { en: "<i><b>Source:</b> Résumé_DS.pdf, pages 10-11 (Strategy) and 14 (choosing a pattern); Chapitre 1 - Design Patterns.pdf, PDF pages 4, 5 and 7 (what a pattern is, its 4 elements); Chapitre 2, slides 12 (needless complexity) and 15-16 (OCP).</i>",
              fr: "<i><b>Source :</b> Résumé_DS.pdf, pages 10-11 (Strategy) et 14 (choisir le patron) ; Chapitre 1 - Design Patterns.pdf, pages PDF 4, 5 et 7 (ce qu'est un patron, ses 4 éléments) ; Chapitre 2, diapositives 12 (complexité inutile) et 15-16 (OCP).</i>" }
          }
        ]
      }
    },
    {
      t: "exercise",
      title: { en: "TP1, Part 8: architecture question and work to hand in", fr: "TP1, partie 8 : question d'architecture et travail à rendre" },
      source: "TP1_Design_Patterns_Refactoring.pdf · INSAT, Architectures Réactives et Microservices",
      official: false,
      statement: { en: "<p><b>10. Part 8: architecture question</b></p><p>The current architecture contains the business classes, the services and the creation/notification mechanisms at the same level. The manager wants a clearer architecture, where responsibilities are better separated and where the Design Patterns studied can be integrated without creating needless dependencies.</p><p>We want the application to evolve so that it can be used by several types of clients: a Web application, a mobile application and possibly other client applications.</p><p>In general, indicate in which layer to place the following elements: Product, ProductFactory, Order, OrderService, PaymentAdapter, EmailService and ApplicationConfig. Propose a layered architecture to organise the application.</p><p><b>11. Work to hand in</b></p><ul><li>Correctly organised Java source code.</li><li>UML diagram of the final solution.</li><li>A short justification of each Design Pattern used.</li><li>Tests that demonstrate how the solutions work.</li><li>A comparison between the initial design and the refactored design.</li></ul>",
        fr: "<p><b>10. Partie 8 — Question d'architecture</b></p><p>L'architecture actuelle contient les classes métier, les services et les mécanismes de création/notification dans un même niveau. Le responsable souhaite obtenir une architecture plus claire, où les responsabilités sont mieux séparées et où les Design Patterns étudiés peuvent être intégrés sans créer de dépendances inutiles.</p><p>On souhaite faire évoluer l'application afin qu'elle puisse être utilisée par plusieurs types de clients : une application Web, une application mobile et éventuellement d'autres applications clientes.</p><p>De façon Générale, Indiquer dans quelle couche placer les éléments suivants : Product, ProductFactory, Order, OrderService, PaymentAdapter, EmailService et ApplicationConfig. Proposer une architecture en couches pour organiser l'application.</p><p><b>11. Travail à rendre</b></p><ul><li>Code source Java correctement organisé.</li><li>Diagramme UML de la solution finale.</li><li>Une courte justification de chaque Design Pattern utilisé.</li><li>Tests permettant de démontrer le fonctionnement des solutions.</li><li>Une comparaison entre la conception initiale et la conception refactorisée.</li></ul>" },
      blocks: [],
      solution: {
        blocks: [
          {
            t: "p",
            text: { en: "<b>Proposed architecture: four layers</b>, as in the diagram of Part 7: Presentation, Application, Domain, Infrastructure.",
              fr: "<b>Architecture proposée : quatre couches</b>, comme dans le schéma de la partie 7 : Présentation, Application, Domaine, Infrastructure." }
          },
          {
            t: "table",
            head: [{ en: "Element", fr: "Élément" }, { en: "Layer", fr: "Couche" }, { en: "Why", fr: "Pourquoi" }],
            rows: [
              [
                "Product",
                { en: "Domain", fr: "Domaine" },
                { en: "Business concept, no technical dependency", fr: "Concept métier, sans dépendance technique" }
              ],
              [
                "ProductFactory",
                { en: "Domain", fr: "Domaine" },
                { en: "Creates business objects; knows the types of products", fr: "Crée des objets métier ; connaît les types de produits" }
              ],
              [
                "Order",
                { en: "Domain", fr: "Domaine" },
                { en: "Business entity with its state (CREATED, SHIPPED) and its rules", fr: "Entité métier avec son état (CREATED, SHIPPED) et ses règles" }
              ],
              [
                "OrderService",
                "Application",
                { en: "Use case: coordinates the domain, the payment and the notification",
                  fr: "Cas d'utilisation : coordonne le domaine, le paiement et la notification" }
              ],
              [
                "PaymentAdapter",
                "Infrastructure",
                { en: "Technical link with an external system; implements PaymentService", fr: "Lien technique avec un système externe ; implémente PaymentService" }
              ],
              [
                "EmailService",
                "Infrastructure",
                { en: "Sends real e-mails; implements the interface Observer or Notification",
                  fr: "Envoie de vrais e-mails ; implémente l'interface Observer ou Notification" }
              ],
              [
                "ApplicationConfig",
                { en: "Infrastructure (cross-cutting)", fr: "Infrastructure (transverse)" },
                { en: "Database URL, application name: technical parameters read at start-up",
                  fr: "URL de la base, nom de l'application : paramètres techniques lus au démarrage" }
              ]
            ]
          },
          {
            t: "p",
            text: { en: "<b>Several types of clients.</b> The Web and mobile applications are only presentation layers: both call the same application layer (for example through a REST API), so no business rule is written twice. A new client adds a presentation, nothing else.<br><b>Dependency rule.</b> Presentation -> Application -> Domain; the infrastructure depends on the interfaces of the domain (dependency inversion). Changing the e-mail provider or the payment system touches only the infrastructure.",
              fr: "<b>Plusieurs types de clients.</b> Les applications Web et mobile ne sont que des couches de présentation : elles appellent la même couche application (par exemple via une API REST), donc aucune règle métier n'est écrite deux fois. Un nouveau client ajoute une présentation, rien d'autre.<br><b>Règle de dépendance.</b> Présentation -> Application -> Domaine ; l'infrastructure dépend des interfaces du domaine (inversion des dépendances). Changer de fournisseur d'e-mail ou de système de paiement ne touche que l'infrastructure." }
          },
          { t: "p", text: { en: "<b>Work to hand in: summary of the patterns.</b>", fr: "<b>Travail à rendre : bilan des patrons.</b>" } },
          {
            t: "table",
            head: [
              { en: "Pattern", fr: "Patron" },
              { en: "Problem in the first design", fr: "Problème de la conception initiale" },
              { en: "After refactoring", fr: "Après refactoring" }
            ],
            rows: [
              [
                "Factory",
                { en: "if/else and new in OrderService", fr: "if/else et new dans OrderService" },
                { en: "New type = new class + one registration", fr: "Nouveau type = nouvelle classe + un enregistrement" }
              ],
              [
                "Singleton",
                { en: "Several configurations possible", fr: "Plusieurs configurations possibles" },
                { en: "One instance, checked with c1 == c2", fr: "Une instance, vérifiée par c1 == c2" }
              ],
              [
                "Adapter",
                { en: "pay() and makePayment() incompatible", fr: "pay() et makePayment() incompatibles" },
                { en: "The client only sees PaymentService", fr: "Le client ne voit que PaymentService" }
              ],
              [
                "Composite",
                { en: "Products and categories treated differently", fr: "Produits et catégories traités différemment" },
                { en: "Same display() for a leaf or a whole tree", fr: "Même display() pour une feuille ou un arbre" }
              ],
              [
                "Observer",
                { en: "Order would call each service", fr: "Order appellerait chaque service" },
                { en: "Order only knows the interface Observer", fr: "Order ne connaît que l'interface Observer" }
              ],
              [
                "Strategy",
                { en: "if/else on the channel", fr: "if/else sur le canal" },
                { en: "Channel chosen at run time, added without modification", fr: "Canal choisi à l'exécution, ajouté sans modification" }
              ]
            ]
          },
          {
            t: "p",
            text: { en: "<i><b>Source:</b> the course files describe the patterns and DIP (Chapitre 2, slides 23, 24 and 27: high-level modules stay independent of implementation details), and the difference between design and architecture (Résumé_DS.pdf, page 28). No slide gives the expected layer of each class: this placement is a proposal.</i>",
              fr: "<i><b>Source :</b> les fichiers du cours décrivent les patrons et le DIP (Chapitre 2, diapositives 23, 24 et 27 : les modules de haut niveau restent indépendants des détails d'implémentation) et la différence entre design et architecture (Résumé_DS.pdf, page 28). Aucune diapositive ne donne la couche attendue pour chaque classe : ce placement est une proposition.</i>" }
          }
        ]
      }
    }
  ]);
})();
