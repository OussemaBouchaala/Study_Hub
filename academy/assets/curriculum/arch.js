/* Architectures réactives et microservices (RT5, INSAT) - Asma Ben Hassouna - exam 2027-01-07 */
(function () {
  function T(en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; }
  function P(id, type, min, en, fr, aeb) { return { id: id, type: type, min: min, title: T(en, fr, aeb) }; }
  SHCurriculum.subject({
    id: "arch", code: "ARM", accent: "#2F6690", exam: "2027-01-07", teacher: "Asma Ben Hassouna",
    photo: "assets/img/gen/arch/hero.webp",
    title: T("Reactive Architectures and Microservices", "Architectures réactives et microservices", "الهندسة التفاعلية والخدمات المصغّرة"),
    summary: T(
      "From GoF design patterns and SOLID principles to package metrics (Ca, Ce, I, A, D), quality attributes, architectural tactics, microservices resilience (Circuit Breaker, Saga, CQRS, Event-Driven), Service/Event/Data Mesh, and modern paradigms (Modular Monolith, Hexagonal, Onion, Clean, Serverless, Edge-First, Agentic AI & MCP, Zero-Trust, FinOps). Includes TP1, TP2 ShopFlow, DS 2020-2022, Exam 2025, and SmartHealth 2026.",
      "Des patrons GoF et principes SOLID aux métriques de packages (Ca, Ce, I, A, D), attributs de qualité, tactiques architecturales, résilience microservices (Circuit Breaker, Saga, CQRS, Event-Driven), Service/Event/Data Mesh et paradigmes modernes (monolithe modulaire, hexagonale, Onion, Clean, Serverless, Edge-First, IA agentique et MCP, Zero-Trust, FinOps). Inclut TP1, TP2 ShopFlow, DS 2020-2022, Examen 2025 et SmartHealth 2026.",
      "من أنماط التصميم <bdi dir=\"ltr\">(Design Patterns)</bdi> ومبادئ <bdi dir=\"ltr\">(SOLID)</bdi> لمقاييس الحزم <bdi dir=\"ltr\">(Ca, Ce, I, A, D)</bdi>، صفات الجودة <bdi dir=\"ltr\">(attributs de qualité)</bdi> والتكتيكات المعمارية <bdi dir=\"ltr\">(tactiques architecturales)</bdi>، مرونة الخدمات المصغّرة <bdi dir=\"ltr\">(Circuit Breaker, Saga, CQRS, EDA)</bdi>، شبكات <bdi dir=\"ltr\">(Service Mesh, Event Mesh, Data Mesh)</bdi>، والأنماط الحديثة <bdi dir=\"ltr\">(Hexagonal, Clean, Serverless, MCP, Zero-Trust, FinOps)</bdi>. فيه <bdi dir=\"ltr\">(TP1, TP2)</bdi>، فروض 2020-2022، امتحان 2025 ومشروع <bdi dir=\"ltr\">(SmartHealth)</bdi>."
    ),
    modules: [
      { id: "m0", title: T("Design Patterns (GoF)", "Patrons de conception (GoF)", "أنماط التصميم <bdi dir=\"ltr\">(Design Patterns)</bdi>"), pages: [
        P("p01", "story", 6, "Why reinvent the wheel?", "Pourquoi réinventer la roue ?", "علاش نعاودو نخترعو العجلة؟"),
        P("p02", "lesson", 14, "Pattern anatomy and Creational patterns (Singleton, Factory)", "Anatomie d'un patron et patrons de création (Singleton, Factory)", "بنية النمط وأنماط الإنشاء <bdi dir=\"ltr\">(Singleton, Factory)</bdi>"),
        P("p03", "lesson", 14, "Structural patterns (Adapter, Composite)", "Patrons structurels (Adapter, Composite)", "الأنماط الهيكلية <bdi dir=\"ltr\">(Adapter, Composite)</bdi>"),
        P("p04", "lesson", 16, "Behavioral patterns (Command, Iterator, Observer, Strategy)", "Patrons comportementaux (Command, Iterator, Observer, Strategy)", "الأنماط السلوكية <bdi dir=\"ltr\">(Command, Iterator, Observer, Strategy)</bdi>"),
        P("p05", "quiz", 12, "QCM: Design Patterns", "QCM : Patrons de conception", "أسئلة اختيار: أنماط التصميم"),
        P("p06", "td", 20, "TP1: Design Patterns Refactoring", "TP1 : Refactoring avec les patrons de conception", "التطبيق <bdi dir=\"ltr\">(TP1)</bdi>: إعادة الهيكلة بأنماط التصميم")
      ] },
      { id: "m1", title: T("SOLID, Package Cohesion and Coupling", "SOLID, cohésion et couplage des packages", "مبادئ <bdi dir=\"ltr\">(SOLID)</bdi> وتماسك وترابط الحزم"), pages: [
        P("p01", "story", 6, "Why software rots", "Pourquoi le logiciel pourrit", "علاش البرمجيات تخمر وتولي صعيبة؟"),
        P("p02", "lesson", 12, "The 7 symptoms of software rot and YAGNI", "Les 7 symptômes du code qui pourrit et YAGNI", "أعراض تدهور الكود السبعة ومبدأ <bdi dir=\"ltr\">(YAGNI)</bdi>"),
        P("p03", "lesson", 18, "The 5 SOLID principles at class level", "Les 5 principes SOLID au niveau des classes", "مبادئ <bdi dir=\"ltr\">(SOLID)</bdi> الخمسة على مستوى الكلاسات"),
        P("p04", "lesson", 16, "Package cohesion (REP, CCP, CRP) and coupling (ADP, SDP, SAP)", "Cohésion (REP, CCP, CRP) et couplage (ADP, SDP, SAP) des packages", "تماسك الحزم <bdi dir=\"ltr\">(REP, CCP, CRP)</bdi> وترابطها <bdi dir=\"ltr\">(ADP, SDP, SAP)</bdi>"),
        P("p05", "lesson", 16, "Package metrics (Ca, Ce, I, A, D) and the Main Sequence", "Métriques de packages (Ca, Ce, I, A, D) et séquence principale", "مقاييس الحزم <bdi dir=\"ltr\">(Ca, Ce, I, A, D)</bdi> والسلسلة الرئيسية"),
        P("p06", "lab", 12, "Lab: Package metrics and Main Sequence explorer", "Lab : Explorateur de métriques et séquence principale", "مخبر: استكشف مقاييس الحزم والسلسلة الرئيسية"),
        P("p07", "quiz", 14, "QCM: SOLID, cohesion, coupling and metrics", "QCM : SOLID, cohésion, couplage et métriques", "أسئلة اختيار: <bdi dir=\"ltr\">(SOLID)</bdi> والتماسك والترابط"),
        P("p08", "td", 25, "TP2 ShopFlow: SOLID refactoring and package metrics audit", "TP2 ShopFlow : Refactoring SOLID et audit des métriques de packages", "التطبيق <bdi dir=\"ltr\">(TP2 ShopFlow)</bdi>: إعادة الهيكلة وتدقيق الحزم")
      ] },
      { id: "m2", title: T("Architecture Foundations, Quality Attributes and Tactics", "Fondations d'architecture, attributs de qualité et tactiques", "أساسيات الهندسة وصفات الجودة والتكتيكات"), pages: [
        P("p01", "story", 6, "The decisions you cannot undo cheaply", "Les décisions qu'on ne défait pas à moindre coût", "القرارات اللي ما تنجّمش ترجع فيها بساهل"),
        P("p02", "lesson", 14, "Architecture vs Design (4 criteria), FR vs NFR and MoSCoW", "Architecture vs Design (4 critères), BF vs BNF et MoSCoW", "الهندسة مقابل التصميم، المتطلّبات الوظيفية وغير الوظيفية و <bdi dir=\"ltr\">(MoSCoW)</bdi>"),
        P("p03", "lesson", 16, "Quality attributes, 6-element scenarios and tradeoffs", "Attributs de qualité, scénarios à 6 éléments et compromis", "صفات الجودة وسيناريو الستّ عناصر والمفاضلات"),
        P("p04", "lesson", 16, "Architectural tactics (Availability, Performance, Modifiability, Security)", "Tactiques architecturales (Disponibilité, Performance, Modifiabilité, Sécurité)", "التكتيكات المعمارية للتوفّر والأداء والتعديل والأمان"),
        P("p05", "quiz", 12, "QCM: Architecture foundations, quality and tactics", "QCM : Fondations, qualité et tactiques", "أسئلة اختيار: الأساسيات وصفات الجودة والتكتيكات"),
        P("p06", "exam", 20, "DS Architecture 2020: Legacy refactoring and 12 True/False", "DS Architecture 2020 : Refactoring legacy et 12 Vrai/Faux", "فرض الهندسة 2020: تحديث نظام قديم و 12 صحّ وغلط"),
        P("p07", "exam", 25, "DS Architecture 2021: Quality attributes and Master-Worker", "DS Architecture 2021 : Attributs non fonctionnels et Master-Worker", "فرض الهندسة 2021: الصفات غير الوظيفية ونمط <bdi dir=\"ltr\">(Master-Worker)</bdi>"),
        P("p08", "exam", 20, "DS Architecture 2022: C-Registration quality analysis", "DS Architecture 2022 : Analyse qualité du système C-Registration", "فرض الهندسة 2022: تحليل الجودة لنظام <bdi dir=\"ltr\">(C-Registration)</bdi>")
      ] },
      { id: "m3", title: T("Microservices, Resilience and Reactive Systems", "Microservices, résilience et systèmes réactifs", "الخدمات المصغّرة والمرونة والأنظمة التفاعلية"), pages: [
        P("p01", "story", 6, "When the payment service goes down for 30 seconds", "Quand le service de paiement tombe 30 secondes", "وقت اللي خدمة الخلاص تطيح 30 ثانية"),
        P("p02", "lesson", 16, "Monolith vs Microservices and Fowler's 9 characteristics", "Monolithe vs Microservices et les 9 caractéristiques de Fowler", "المونوليث <bdi dir=\"ltr\">(monolithe)</bdi> مقابل الخدمات المصغّرة <bdi dir=\"ltr\">(microservices)</bdi> وخصائص <bdi dir=\"ltr\">(Fowler)</bdi> التسعة"),
        P("p03", "lesson", 16, "Resilience patterns: Circuit Breaker, Bulkhead, Timeout and Retry", "Patrons de résilience : Circuit Breaker, Bulkhead, Timeout et Retry", "أنماط المرونة: قاطع الدارة <bdi dir=\"ltr\">(Circuit Breaker)</bdi> والعزل وإعادة المحاولة"),
        P("p04", "lesson", 16, "Reactive Manifesto, Sync vs Async, Event-Driven vs Message-Driven and Backpressure", "Manifeste réactif, synchrone vs asynchrone, EDA vs Message-Driven et Backpressure", "البيان التفاعلي، المتزامن مقابل غير المتزامن والضغط العكسي <bdi dir=\"ltr\">(Backpressure)</bdi>"),
        P("p05", "lesson", 16, "Distributed data: Saga (Choreography vs Orchestration), CQRS and Event Sourcing", "Données distribuées : Saga (chorégraphie vs orchestration), CQRS et Event Sourcing", "البيانات الموزّعة: <bdi dir=\"ltr\">(Saga)</bdi> و <bdi dir=\"ltr\">(CQRS)</bdi> و <bdi dir=\"ltr\">(Event Sourcing)</bdi>"),
        P("p06", "lab", 15, "Lab: Circuit Breaker and Event-Driven Backpressure simulators", "Lab : Simulateurs Circuit Breaker et Backpressure événementiel", "مخبر: محاكاة قاطع الدارة والتدفق غير المتزامن"),
        P("p07", "quiz", 14, "QCM: Microservices, resilience and reactive systems", "QCM : Microservices, résilience et systèmes réactifs", "أسئلة اختيار: الخدمات المصغّرة والأنظمة التفاعلية")
      ] },
      { id: "m4", title: T("Service Mesh, Event Mesh and Data Mesh", "Service Mesh, Event Mesh et Data Mesh", "شبكات <bdi dir=\"ltr\">(Service Mesh)</bdi> و <bdi dir=\"ltr\">(Event Mesh)</bdi> و <bdi dir=\"ltr\">(Data Mesh)</bdi>"), pages: [
        P("p01", "story", 6, "50 services, 3 brokers and 4 data domains", "50 services, 3 brokers et 4 domaines de données", "50 خدمة، 3 وسطاء و 4 مجالات بيانات"),
        P("p02", "lesson", 14, "Service Mesh: Sidecar pattern, Control Plane and Data Plane", "Service Mesh : patron Sidecar, Control Plane et Data Plane", "شبكة الخدمات <bdi dir=\"ltr\">(Service Mesh)</bdi>: البروكسي <bdi dir=\"ltr\">(Sidecar)</bdi> ومستوى التحكّم والبيانات"),
        P("p03", "lesson", 14, "Event Mesh: breaking messaging silos across Kafka, JMS and APIs", "Event Mesh : désiloter les messageries (Kafka, JMS, API)", "شبكة الأحداث <bdi dir=\"ltr\">(Event Mesh)</bdi>: توحيد أنظمة التراسل"),
        P("p04", "lesson", 14, "Data Mesh: 4 principles and decentralized data governance", "Data Mesh : 4 principes et gouvernance décentralisée des données", "شبكة البيانات <bdi dir=\"ltr\">(Data Mesh)</bdi>: المبادئ الأربعة والحوكمة اللامركزية"),
        P("p05", "quiz", 12, "QCM: Service Mesh, Event Mesh and Data Mesh", "QCM : Service Mesh, Event Mesh et Data Mesh", "أسئلة اختيار: شبكات الخدمات والأحداث والبيانات"),
        P("p06", "exam", 20, "Exam 2025 (RT5 INSAT) Part 1: Service Mesh and Data Mesh (Q1-Q13)", "Examen 2025 (RT5 INSAT) Partie 1 : Service Mesh et Data Mesh (Q1-Q13)", "امتحان 2025 الجزء 1: <bdi dir=\"ltr\">(Service Mesh)</bdi> و <bdi dir=\"ltr\">(Data Mesh)</bdi>"),
        P("p07", "exam", 25, "Exam 2025 (RT5 INSAT) Part 2: Event Mesh, Tactics and Synthesis (Q14-Q30)", "Examen 2025 (RT5 INSAT) Partie 2 : Event Mesh, tactiques et synthèse (Q14-Q30)", "امتحان 2025 الجزء 2: <bdi dir=\"ltr\">(Event Mesh)</bdi> والتكتيكات والتأليف"),
        P("p08", "exam", 25, "Exam 2026 (RT5 INSAT): event-driven architecture, event sourcing and event mesh", "Examen 2026 (RT5 INSAT) : architecture orientée événements, event sourcing et event mesh", "امتحان 2026: الهندسة الموجّهة بالأحداث وشبكة الأحداث"),
        P("p09", "exam", 20, "Exam January 2024 (RT5 INSAT): Data Mesh and architecture styles, official correction", "Examen janvier 2024 (RT5 INSAT) : Data Mesh et styles d'architecture, correction officielle", "امتحان جانفي 2024: شبكة البيانات وأنواع الهندسة، مع الإصلاح الرسمي")
      ] },
      { id: "m5", title: T("Modern Architecture Trends and SmartHealth Capstone", "Tendances d'architecture moderne et projet SmartHealth", "اتّجاهات الهندسة الحديثة ومشروع <bdi dir=\"ltr\">(SmartHealth)</bdi>"), pages: [
        P("p01", "story", 6, "Should our PFE copy Netflix microservices?", "Notre PFE doit-il copier les microservices de Netflix ?", "مشروع التخرّج متاعنا لازم يقلّد <bdi dir=\"ltr\">(Netflix)</bdi>؟"),
        P("p02", "lesson", 16, "Code structure: Layered/MVC, MV*, Modular Monolith, Hexagonal, Onion and Clean", "Structure du code : Couches/MVC, MV*, Monolithe modulaire, Hexagonale, Onion et Clean", "هيكلة الكود: الطبقات، المونوليث المعياري، السداسية، <bdi dir=\"ltr\">(Onion)</bdi> و <bdi dir=\"ltr\">(Clean)</bdi>"),
        P("p03", "lesson", 14, "Distribution paradigms: Targeted Microservices, Serverless and Edge-First", "Distribution : Microservices ciblés, Serverless et Edge-First", "نماذج التوزيع: الخدمات الموجّهة، <bdi dir=\"ltr\">(Serverless)</bdi> و <bdi dir=\"ltr\">(Edge-First)</bdi>"),
        P("p04", "lesson", 16, "Agentic AI and MCP, Sovereign Cloud, FinOps and Zero-Trust", "IA agentique et MCP, Cloud souverain, FinOps et Zero-Trust", "الذكاء الوكيل <bdi dir=\"ltr\">(MCP)</bdi>، السحابة السيادية، <bdi dir=\"ltr\">(FinOps)</bdi> و <bdi dir=\"ltr\">(Zero-Trust)</bdi>"),
        P("p05", "quiz", 12, "QCM: Modern paradigms, AI, FinOps and Zero-Trust", "QCM : Paradigmes modernes, IA, FinOps et Zero-Trust", "أسئلة اختيار: الأنماط الحديثة والأمان السحابي"),
        P("p06", "td", 25, "Capstone Case Study: SmartHealth 2026 Architecture", "Étude de cas : Architecture du projet SmartHealth 2026", "دراسة حالة: هندسة مشروع <bdi dir=\"ltr\">(SmartHealth 2026)</bdi>")
      ] }
    ]
  });
})();
