/* arch cheat sheet */
(function () {
  var X = function (en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; };
  var B = function (t) { return '<bdi dir="ltr">(' + t + ')</bdi>'; };
  var H = function (en, fr, aeb) { return { t: "h2", text: X(en, fr, aeb) }; };
  var M = function (tex, en, fr, aeb) { return { t: "math", tex: tex, caption: X(en, fr, aeb) }; };
  window.SHCheat = window.SHCheat || {};
  SHCheat.arch = [
    H("Design Patterns (GoF)", "Patrons de conception (GoF)", "أنماط التصميم " + B("GoF")),
    { t: "list", items: [
      X("Creational: Singleton (1 unique instance, private constructor), Factory Method (encapsulate instantiation behind interface).", "Création : Singleton (1 instance unique, constructeur privé), Factory Method (encapsuler l'instanciation derrière une interface).", "أنماط الإنشاء: " + B("Singleton") + " لنسخة وحدة، و " + B("Factory") + " لصنع الأوبجيات عبر واجهة."),
      X("Structural: Adapter (bridge incompatible interfaces), Composite (tree hierarchy, uniform leaf/group treatment).", "Structure : Adapter (relier des interfaces incompatibles), Composite (arborescence, traitement uniforme feuille/groupe).", "الأنماط الهيكلية: " + B("Adapter") + " للترجمة بين واجهتين، و " + B("Composite") + " للأشجار."),
      X("Behavioral: Command (request as object, undo/queue), Iterator (traverse without exposing structure), Observer (1-to-N notifications), Strategy (swappable algorithms).", "Comportement : Command (requête en objet), Iterator (parcours sans exposer la structure), Observer (notification 1-à-N), Strategy (algorithmes interchangeables).", "الأنماط السلوكية: " + B("Command") + " و " + B("Iterator") + " و " + B("Observer") + " و " + B("Strategy") + ".")
    ] },
    H("SOLID and Package Metrics", "SOLID et métriques de packages", "مبادئ " + B("SOLID") + " ومقاييس الحزم"),
    M("I = \\frac{C_e}{C_a + C_e} \\qquad A = \\frac{N_a}{N_c} \\qquad D = |A + I - 1|", "Instability I in [0,1], Abstraction A in [0,1], Distance to Main Sequence D in [0,1]; sum(Ca) = sum(Ce) = number of edges", "Instabilité I dans [0,1], Abstraction A dans [0,1], Distance à la séquence principale D dans [0,1] ; somme(Ca) = somme(Ce) = nb d'arêtes", "عدم الاستقرار " + B("I") + "، التجريد " + B("A") + "، والمسافة عن السلسلة الرئيسية " + B("D")),
    { t: "list", items: [
      X("SOLID: SRP (1 reason to change), OCP (open extension / closed modification), LSP (safe substitution), ISP (client-specific interfaces), DIP (depend on abstractions).", "SOLID : SRP (1 raison de changer), OCP (ouvert extension / fermé modification), LSP (substitution sûre), ISP (interfaces par client), DIP (dépendre d'abstractions).", "مبادئ " + B("SOLID") + ": " + B("SRP, OCP, LSP, ISP, DIP") + "."),
      X("Cohesion: REP (reuse = release), CCP (change together = same package; favor in MVP), CRP (no unused dependencies; favor at maturity).", "Cohésion : REP (réutilisation = version), CCP (change ensemble = même package ; MVP), CRP (pas de dépendances inutiles ; maturité).", "التماسك: " + B("REP") + " و " + B("CCP") + " في البداية و " + B("CRP") + " عند النضج."),
      X("Coupling: ADP (no cycles), SDP (depend toward lower I), SAP (stable implies abstract). Zone of Pain (I=0, A=0); Zone of Uselessness (I=1, A=1).", "Couplage : ADP (pas de cycle), SDP (dépendre vers I plus faible), SAP (stable implique abstrait). Zone de douleur (0,0) ; Zone d'inutilité (1,1).", "الترابط: " + B("ADP") + " بلا دوائر، " + B("SDP") + " نحو الثابت، " + B("SAP") + " الثابت مجرّد؛ منطقة الألم (0,0).")
    ] },
    H("Quality Attributes and Tactics", "Attributs de qualité et tactiques", "صفات الجودة والتكتيكات"),
    M("\\text{Availability} = \\frac{\\text{MTBF}}{\\text{MTBF} + \\text{MTTR}}", "Availability from Mean Time Between Failures (MTBF) and Mean Time To Repair (MTTR)", "Disponibilité à partir de MTBF (temps moyen entre pannes) et MTTR (temps moyen de réparation)", "التوفّر يتحسب من معدّل الوقت بين الأعطال ومعدّل وقت التصليح"),
    { t: "list", items: [
      X("Architecture vs Design (4 criteria): Scope, Cost of change, Impact on NFRs, Stakeholders.", "Architecture vs Design (4 critères) : Portée, Coût de changement, Impact sur les BNF, Parties prenantes.", "الفرق بين الهندسة والتصميم بأربعة معايير: النطاق، كلفة التغيير، التأثير على الصفات، والأطراف المعنية."),
      X("6-element Quality Scenario: Source, Stimulus, Environment, Artifact, Response, Response Measure.", "Scénario de qualité à 6 éléments : Source, Stimulus, Environnement, Artefact, Réponse, Mesure.", "سيناريو الجودة فيه 6 عناصر: المصدر، المحفّز، البيئة، العنصر، الاستجابة والمقياس.")
    ] },
    H("Microservices, Reactive and Meshes", "Microservices, réactif et Mesh", "الخدمات المصغّرة والأنظمة التفاعلية والشبكات"),
    { t: "list", items: [
      X("Reactive Manifesto: Responsive, Resilient, Elastic, Message-Driven (with Backpressure).", "Manifeste réactif : Réactif (Responsive), Résilient, Élastique, Orienté messages (avec Backpressure).", "البيان التفاعلي: سريع الاستجابة، مرن، قابل للتوسّع، ومبني على الرسائل مع الضغط العكسي."),
      X("Circuit Breaker states: Closed (normal) -> Open (fail-fast after failure threshold) -> Half-Open (probe after timeout).", "États du Circuit Breaker : Closed (normal) -> Open (échec rapide après seuil) -> Half-Open (sonde après délai).", "حالات قاطع الدارة: مغلق، مفتوح بعد تجاوز الأخطاء، ونصف مفتوح للتجربة."),
      X("Service Mesh: Sidecar Data Plane + central Control Plane (sync resilience/security). Event Mesh: Interconnect + Computing layers (federates Kafka/JMS/APIs). Data Mesh: Domain ownership, Data as Product, Self-serve, Federated governance.", "Service Mesh : Data Plane (Sidecar) + Control Plane. Event Mesh : Interconnexion + Traitement (unifie Kafka/JMS/API). Data Mesh : Domaine, Produit, Libre-service, Gouvernance fédérée.", "شبكة الخدمات للاتصال، شبكة الأحداث لتوحيد الوسطاء، وشبكة البيانات لحوكمة البيانات حسب المجال.")
    ] },
    H("Modern Trends (Ch. 4)", "Tendances modernes (Ch. 4)", "الاتّجاهات الحديثة"),
    { t: "list", items: [
      X("Domain-centric code: Hexagonal (Cockburn 2005), Onion (Palermo 2008), Clean (Martin 2012) -- all dependencies point inward to the domain.", "Code centré domaine : Hexagonale (2005), Onion (2008), Clean (2012) -- toutes les dépendances pointent vers le domaine.", "الهندسة السداسية و " + B("Onion") + " و " + B("Clean") + ": التبعيات الكل تمشي لداخل المجال المهني."),
      X("Distribution: Modular Monolith first, Targeted Microservices (load/team/regulation), Serverless (sporadic, cold start/15 min/lock-in), Edge-First (low latency).", "Distribution : Monolithe modulaire d'abord, Microservices ciblés, Serverless (cold start/15 min/lock-in), Edge-First.", "التوزيع: نبدأ بمونوليث معياري، ونستخرج خدمة كان فمّا ضغط ولا تنظيم خاص، أو نستعمل " + B("Serverless") + " و " + B("Edge") + "."),
      X("AI & Infra: Agentic loop (Perceive-Reason-Act-Observe) + MCP; Sovereign Cloud (GDPR/NIS2/HDS); FinOps (Measure-Optimize-Operate); Zero-Trust (never trust, always verify).", "IA et Infra : Boucle agentique (P-R-A-O) + MCP ; Cloud souverain (RGPD/NIS2/HDS) ; FinOps (Mesurer-Optimiser-Piloter) ; Zero-Trust.", "الذكاء الوكيل مع " + B("MCP") + "، السحابة السيادية، " + B("FinOps") + "، وعدم الثقة " + B("Zero-Trust") + ".")
    ] }
  ];
})();
