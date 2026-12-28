/* Environnement economique international (RT5, INSAT) - Anissa Tarchouna - exam 2027-01-06 */
(function () {
  function T(en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; }
  function P(id, type, min, en, fr, aeb) { return { id: id, type: type, min: min, title: T(en, fr, aeb) }; }
  SHCurriculum.subject({
    id: "eco", code: "EEI", accent: "#D55E00", exam: "2027-01-06", teacher: "Anissa Tarchouna",
    photo: "assets/img/gen/eco/hero.webp",
    title: T("International Economic Environment", "Environnement économique international", "المحيط الاقتصادي الدولي"),
    summary: T(
      "From trade foundations to 2026 global value chains: absolute and comparative advantage (Smith, Ricardo, HOS), intra-industry trade and protectionism, globalization waves, the smile curve and country typology, Tunisia foreign trade indicators and EU agreements (1995 Accord, ALECA, COFICAB case), FDI, multinationals, Dunning OLI/IDP, B-READY and LEONI Tunisia, plus IMF, World Bank and WTO. Past exams from 2017 to 2026 solved step by step.",
      "Des fondements de l'échange aux chaînes de valeur 2026 : avantages absolus et comparatifs (Smith, Ricardo, HOS), commerce intra-branche et protectionnisme, vagues de mondialisation, courbe du sourire et typologie des pays, commerce extérieur de la Tunisie et accords (Accord 1995, ALECA, cas COFICAB), IDE, multinationales, Dunning OLI/IDP, B-READY et cas LEONI, plus FMI, Banque Mondiale et OMC. Examens de 2017 à 2026 corrigés pas à pas.",
      "من أساسيات التجارة الدولية لسلاسل القيمة العالمية <bdi dir=\"ltr\">(chaînes de valeur)</bdi> 2026: المزايا المطلقة والنسبية <bdi dir=\"ltr\">(Smith, Ricardo, HOS)</bdi>، التجارة داخل الفرع <bdi dir=\"ltr\">(commerce intra-branche)</bdi> والحمائية <bdi dir=\"ltr\">(protectionnisme)</bdi>، موجات العولمة، منحنى الابتسامة <bdi dir=\"ltr\">(courbe du sourire)</bdi> وتصنيف الدول، التجارة الخارجية التونسية والاتفاقيات <bdi dir=\"ltr\">(Accord 1995, ALECA, COFICAB)</bdi>، الاستثمار الأجنبي المباشر والشركات متعددة الجنسيات <bdi dir=\"ltr\">(IDE, FMN, OLI, B-READY, LEONI)</bdi>، وصندوق النقد الدولي <bdi dir=\"ltr\">(FMI)</bdi> والبنك العالمي <bdi dir=\"ltr\">(Banque Mondiale)</bdi> ومنظمة التجارة العالمية <bdi dir=\"ltr\">(OMC)</bdi>. امتحانات من 2017 لـ 2026 محلولة خطوة بخطوة."
    ),
    modules: [
      { id: "m0", title: T("Trade theories and protectionism", "Fondements du commerce international et protectionnisme", "أساسيات التجارة الدولية والحمائية"), pages: [
        P("p01", "story", 6, "Why Tunisia trades instead of making everything", "Pourquoi la Tunisie échange au lieu de tout produire", "علاش تونس تتاجر عوض ما تصنع كل شيء"),
        P("p02", "lesson", 15, "Classical theories: Smith, Ricardo and HOS", "Théories classiques : Smith, Ricardo et HOS", "النظريات الكلاسيكية: <bdi dir=\"ltr\">(Smith)</bdi> و <bdi dir=\"ltr\">(Ricardo)</bdi> و <bdi dir=\"ltr\">(HOS)</bdi>"),
        P("p03", "lesson", 15, "New trade theories and protectionist instruments", "Nouvelles théories de l'échange et instruments protectionnistes", "النظريات الحديثة للتجارة وأدوات الحمائية"),
        P("p04", "lab", 12, "Lab: Comparative advantage and gains from trade", "Lab : avantage comparatif et gains de l'échange", "مخبر: الميزة النسبية ومكاسب التبادل"),
        P("p05", "quiz", 12, "QCM: trade theories and protectionism", "QCM : fondements de l'échange et protectionnisme", "أسئلة اختيار: أساسيات التجارة والحمائية"),
        P("p06", "exam", 25, "DS Oct 2017 (official), Parts I & II", "DS octobre 2017 (officiel), Parties I et II", "فرض أكتوبر 2017 (رسمي)، الجزء 1 و 2")
      ] },
      { id: "m1", title: T("Globalization and global value chains", "La mondialisation : processus, chaînes de valeur et enjeux", "العولمة وسلاسل القيمة العالمية"), pages: [
        P("p01", "story", 6, "A smartphone Made in World", "Un smartphone Made in World", "تليفون ذكي مصنوع في العالم الكل"),
        P("p02", "lesson", 15, "Globalization: 5 flows, 3 waves and recomposition", "Mondialisation : 5 flux, 3 vagues et recomposition", "العولمة: 5 تدفّقات، 3 موجات وإعادة التشكيل"),
        P("p03", "lesson", 16, "Global factory, DIT, DIPP and the smile curve", "Usine globale, DIT, DIPP et courbe du sourire", "المصنع العالمي و <bdi dir=\"ltr\">(DIT)</bdi> و <bdi dir=\"ltr\">(DIPP)</bdi> ومنحنى الابتسامة"),
        P("p04", "lesson", 16, "Value chain recomposition and country typology", "Recomposition des CVM et typologie économique des pays", "إعادة تشكيل سلاسل القيمة وتصنيف دول العالم"),
        P("p05", "lesson", 15, "Stakes: inequalities, competition, sustainability and geopolitics", "Enjeux : inégalités, concurrence, développement durable et géopolitique", "الرهانات: التفاوت، المنافسة، التنمية المستدامة والجيوسياسة"),
        P("p06", "quiz", 14, "QCM: globalization and value chains", "QCM : mondialisation et chaînes de valeur", "أسئلة اختيار: العولمة وسلاسل القيمة"),
        P("p07", "exam", 25, "Exam Jan 2026, Part I (Q1 to Q10)", "Examen janvier 2026, Partie I (Q1 à Q10)", "امتحان جانفي 2026، الجزء الأول (س1 لـ س10)"),
        P("p08", "td", 15, "Quizz 1: Globalization walkthrough", "Quizz 1 : corrigé détaillé Mondialisation", "تمرين <bdi dir=\"ltr\">(Quizz 1)</bdi>: العولمة بالتفصيل")
      ] },
      { id: "m2", title: T("Tunisia: foreign trade, indicators and agreements", "Tunisie : commerce extérieur, indicateurs et accords", "تونس: التجارة الخارجية، المؤشّرات والاتفاقيات"), pages: [
        P("p01", "story", 6, "Why Tunisia imports copper to export cables", "Pourquoi la Tunisie importe du cuivre pour exporter des câbles", "علاش تونس تورّد النحاس باش تصدّر الكابلات"),
        P("p02", "lesson", 16, "Foreign trade indicators and Balance of Payments", "Indicateurs du commerce extérieur et balance des paiements", "مؤشّرات التجارة الخارجية وميزان المدفوعات"),
        P("p03", "lesson", 16, "Diagnostic of Tunisia foreign trade (2025-2026)", "Diagnostic du commerce extérieur tunisien (2025-2026)", "تشخيص التجارة الخارجية التونسية (2025-2026)"),
        P("p04", "lesson", 16, "Trade agreements, ALECA and the COFICAB decision case", "Accords commerciaux, ALECA et étude de cas COFICAB", "الاتفاقيات التجارية و <bdi dir=\"ltr\">(ALECA)</bdi> ودراسة حالة <bdi dir=\"ltr\">(COFICAB)</bdi>"),
        P("p05", "lab", 12, "Lab: Trade indicators and dinar depreciation", "Lab : indicateurs commerciaux et dépréciation du dinar", "مخبر: مؤشّرات التجارة وتراجع الدينار"),
        P("p06", "quiz", 14, "QCM: Tunisia foreign trade and indicators", "QCM : commerce extérieur tunisien et indicateurs", "أسئلة اختيار: التجارة الخارجية التونسية والمؤشّرات"),
        P("p07", "exam", 25, "Exam Jan 2026, Part II: Tunisia foreign trade", "Examen janvier 2026, Partie II : commerce extérieur Tunisie", "امتحان جانفي 2026، الجزء الثاني: التجارة الخارجية التونسية"),
        P("p08", "exam", 20, "Exam Jan 2024, Part II: China vs USA indicators", "Examen janvier 2024, Partie II : indicateurs Chine vs USA", "امتحان جانفي 2024، الجزء الثاني: الصين ضدّ أمريكا"),
        P("p09", "td", 20, "TD (official): Tunisia vs Morocco trade indicators", "TD (officiel) : comparaison Tunisie vs Maroc", "أشغال موجّهة (رسمية): مقارنة تونس والمغرب")
      ] },
      { id: "m3", title: T("FDI, offshoring and multinationals", "IDE, délocalisations et firmes multinationales", "الاستثمار الأجنبي المباشر والشركات متعددة الجنسيات"), pages: [
        P("p01", "story", 6, "From 30 to 30,000 jobs: LEONI in Tunisia", "De 30 à 30 000 emplois : LEONI en Tunisie", "من 30 لـ 30000 خدمة: <bdi dir=\"ltr\">(LEONI)</bdi> في تونس"),
        P("p02", "lesson", 16, "FDI vs portfolio, types, global flows and Tunisia 2025", "IDE vs portefeuille, formes, flux mondiaux et Tunisie 2025", "الاستثمار الأجنبي <bdi dir=\"ltr\">(IDE)</bdi> ضدّ المحفظة وتدفّقات تونس 2025"),
        P("p03", "lesson", 16, "Multinationals, subsidiary types and the TNI index", "Firmes multinationales, filiales et indice de transnationalité TNI", "الشركات متعددة الجنسيات، الفروع ومؤشّر <bdi dir=\"ltr\">(TNI)</bdi>"),
        P("p04", "lesson", 16, "Dunning OLI paradigm, entry modes and IDP trajectory", "Paradigme OLI de Dunning, modes d'entrée et trajectoire IDP", "نموذج <bdi dir=\"ltr\">(OLI)</bdi> وطرق الدخول ومسار <bdi dir=\"ltr\">(IDP)</bdi>"),
        P("p05", "lesson", 16, "Location criteria, B-READY, impacts and LEONI case", "Critères de localisation, B-READY, impacts et cas LEONI", "معايير التوطين ومؤشّر <bdi dir=\"ltr\">(B-READY)</bdi> وحالة <bdi dir=\"ltr\">(LEONI)</bdi>"),
        P("p06", "lab", 12, "Lab: TNI calculator and Dunning OLI explorer", "Lab : calculateur TNI et explorateur OLI de Dunning", "مخبر: حاسبة <bdi dir=\"ltr\">(TNI)</bdi> ومستكشف <bdi dir=\"ltr\">(OLI)</bdi>"),
        P("p07", "quiz", 14, "QCM: FDI, offshoring and multinationals", "QCM : IDE, délocalisations et multinationales", "أسئلة اختيار: الاستثمار الأجنبي والشركات متعددة الجنسيات"),
        P("p08", "exam", 25, "Exam Jan 2026, Part I (Q11 to Q20)", "Examen janvier 2026, Partie I (Q11 à Q20)", "امتحان جانفي 2026، الجزء الأول (س11 لـ س20)"),
        P("p09", "exam", 25, "Exam Jan 2020 (official), Parts I & II", "Examen janvier 2020 (officiel), Parties I et II", "امتحان جانفي 2020 (رسمي)، الجزء 1 و 2")
      ] },
      { id: "m4", title: T("Major international economic organizations", "Les grandes organisations économiques internationales", "المنظمات الاقتصادية الدولية الكبرى"), pages: [
        P("p01", "story", 6, "Why the IMF froze a 1.2 billion dollar tranche", "Pourquoi le FMI a bloqué une tranche de 1,2 milliard de dollars", "علاش صندوق النقد جمّد قسط 1.2 مليار دولار"),
        P("p02", "lesson", 16, "Bretton Woods and the IMF: quotas, SDRs, US veto and reforms", "Bretton Woods et le FMI : quotes-parts, DTS, veto US et réformes", "مؤتمر <bdi dir=\"ltr\">(Bretton Woods)</bdi> وصندوق النقد الدولي <bdi dir=\"ltr\">(FMI)</bdi>"),
        P("p03", "lesson", 16, "World Bank Group and WTO (GATT, NPF, AGCS, TRIPs, ORD)", "Groupe Banque Mondiale et OMC (GATT, NPF, AGCS, TRIPs, ORD)", "البنك العالمي ومنظمة التجارة العالمية <bdi dir=\"ltr\">(OMC)</bdi>"),
        P("p04", "quiz", 12, "QCM: IMF, World Bank and WTO", "QCM : FMI, Banque Mondiale et OMC", "أسئلة اختيار: المنظمات الاقتصادية الدولية"),
        P("p05", "exam", 20, "Exam Jan 2020 (official), Part III: IMF and Tunisia", "Examen janvier 2020 (officiel), Partie III : FMI et Tunisie", "امتحان جانفي 2020 (رسمي)، الجزء 3: <bdi dir=\"ltr\">(FMI)</bdi> وتونس"),
        P("p06", "exam", 25, "Exam Jan 2024, Parts III & IV: Organizations and IMF quotas", "Examen janvier 2024, Parties III et IV : OI et quotes-parts FMI", "امتحان جانفي 2024، الجزء 3 و 4: المنظمات وحصص <bdi dir=\"ltr\">(FMI)</bdi>"),
        P("p07", "exam", 30, "Exam 2025 (complete): General notions, OI and FDI", "Examen 2025 (complet) : notions générales, OI et IDE", "امتحان 2025 (كامل): مفاهيم عامة، منظمات و <bdi dir=\"ltr\">(IDE)</bdi>")
      ] }
    ]
  });
})();
