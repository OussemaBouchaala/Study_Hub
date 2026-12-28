/* Futurs Réseaux Mobiles : de la 4G à la 5G et Beyond (RT5, INSAT) - Dr. Mériem Afif - exam 2027-01-06 */
(function () {
  function T(en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; }
  function P(id, type, min, en, fr, aeb) { return { id: id, type: type, min: min, title: T(en, fr, aeb) }; }
  SHCurriculum.subject({
    id: "mobiles", code: "FRM", accent: "#56B4E9", exam: "2027-01-06", teacher: "Dr. Mériem Afif",
    photo: "assets/img/gen/mobiles/hero.webp",
    title: T("Future Mobile Networks (4G, 5G & Beyond)", "Futurs Réseaux Mobiles (4G, 5G et Beyond)", "شبكات المحمول المستقبلية (<bdi dir=\"ltr\">(4G, 5G, Beyond)</bdi>)"),
    summary: T(
      "Complete exam preparation for RT5: 4G LTE/EPC, protocol stacks, scheduling (RR, Max-CQI, PF) and ICIC, 5G NR vision (eMBB, URLLC, mMTC), numerology, spectrum and 5G-Advanced/6G, SA/NSA migration options, Service-Based Architecture (SBA), Network Slicing, CUPS, Edge Computing (MEC), C-RAN, gNB CU/DU split, CPRI/eCPRI and O-RAN. Includes 85+ QCM items and all 2024 and 2026 reflection exams solved step by step.",
      "Préparation complète à l'examen RT5 : 4G LTE/EPC, piles protocolaires, ordonnancement (RR, Max-CQI, PF) et ICIC, vision 5G NR (eMBB, URLLC, mMTC), numérologie, spectre et 5G-Advanced/6G, options de migration SA/NSA, architecture SBA, Network Slicing, CUPS, Edge Computing (MEC), C-RAN, découpage gNB CU/DU, CPRI/eCPRI et O-RAN. Inclut plus de 85 QCM et tous les examens de réflexion 2024 et 2026 corrigés pas à pas.",
      "تحضير كامل لامتحان <bdi dir=\"ltr\">(RT5)</bdi>: شبكات <bdi dir=\"ltr\">(4G LTE/EPC)</bdi>، المكدّس البروتوكولي <bdi dir=\"ltr\">(piles protocolaires)</bdi>، التجدول <bdi dir=\"ltr\">(ordonnancement)</bdi> و <bdi dir=\"ltr\">(ICIC)</bdi>، رؤية <bdi dir=\"ltr\">(5G NR)</bdi> و <bdi dir=\"ltr\">(eMBB/URLLC/mMTC)</bdi>، الترقيم الطيفي <bdi dir=\"ltr\">(numérologie)</bdi> والطيف <bdi dir=\"ltr\">(spectre)</bdi> و <bdi dir=\"ltr\">(5G-Advanced/6G)</bdi>، خيارات الانتقال <bdi dir=\"ltr\">(SA/NSA)</bdi>، البنية <bdi dir=\"ltr\">(SBA)</bdi>، تقطيع الشبكة <bdi dir=\"ltr\">(Network Slicing)</bdi>، <bdi dir=\"ltr\">(CUPS)</bdi> و <bdi dir=\"ltr\">(MEC)</bdi>، و <bdi dir=\"ltr\">(C-RAN)</bdi> و <bdi dir=\"ltr\">(O-RAN)</bdi>. فيه أكثر من 85 سؤال اختيار وكل امتحانات 2024 و 2026 محلولة خطوة بخطوة."
    ),
    modules: [
      { id: "m0", title: T("4G LTE & LTE-Advanced: Architecture and Protocols", "4G LTE et LTE-Advanced : architecture et protocoles", "شبكات <bdi dir=\"ltr\">(4G LTE)</bdi> و <bdi dir=\"ltr\">(LTE-Advanced)</bdi>: البنية والبروتوكولات"), pages: [
        P("p01", "story", 6, "From 3G to 4G: the all-IP leap", "De la 3G à la 4G : le saut tout-IP", "من <bdi dir=\"ltr\">(3G)</bdi> لـ <bdi dir=\"ltr\">(4G)</bdi>: قفزة الـ <bdi dir=\"ltr\">(Tout-IP)</bdi>"),
        P("p02", "lesson", 15, "E-UTRAN, SAE and the EPC entities", "E-UTRAN, SAE et les entités de l'EPC", "الشبكة <bdi dir=\"ltr\">(E-UTRAN)</bdi> و <bdi dir=\"ltr\">(SAE)</bdi> ومكوّنات <bdi dir=\"ltr\">(EPC)</bdi>"),
        P("p03", "lesson", 16, "LTE protocol stack: NAS, Access Stratum and attach flow", "Pile protocolaire LTE : NAS, Access Stratum et attachement", "المكدّس البروتوكولي لـ <bdi dir=\"ltr\">(LTE)</bdi>: <bdi dir=\"ltr\">(NAS)</bdi> و <bdi dir=\"ltr\">(AS)</bdi> والربط"),
        P("p04", "lesson", 14, "LTE-Advanced (Rel-10): carrier aggregation, MIMO and IMT-Advanced", "LTE-Advanced (Rel-10) : agrégation de porteuses, MIMO et IMT-Advanced", "تقنية <bdi dir=\"ltr\">(LTE-Advanced)</bdi>: تجميع الحوامل و <bdi dir=\"ltr\">(MIMO)</bdi>"),
        P("p05", "quiz", 14, "QCM: 4G LTE architecture and protocols", "QCM : architecture et protocoles 4G LTE", "أسئلة اختيار: بنية وبروتوكولات <bdi dir=\"ltr\">(4G LTE)</bdi>"),
        P("p06", "td", 20, "Reflection exercise: 4G attach, C/U split and UMTS vs LTE PDCP", "Exercice de réflexion : attachement 4G, séparation C/U et PDCP UMTS/LTE", "تمرين تفكير: ربط <bdi dir=\"ltr\">(4G)</bdi>، فصل <bdi dir=\"ltr\">(C/U)</bdi> و <bdi dir=\"ltr\">(PDCP)</bdi>")
      ] },
      { id: "m1", title: T("Radio Resource Scheduling and ICIC", "Ordonnancement radio et ICIC", "تجدول الموارد الراديو و <bdi dir=\"ltr\">(ICIC)</bdi>"), pages: [
        P("p01", "story", 6, "Who gets the next millisecond?", "Qui obtient la prochaine milliseconde ?", "شكون ياخذ الميلي-ثانية الجاية؟"),
        P("p02", "lesson", 15, "Cross-layer scheduling: time, frequency and spatial dimensions", "Ordonnancement intercouches : temps, fréquence et espace", "التجدول بين الطبقات: الزمن، التردّد والفضاء"),
        P("p03", "lesson", 16, "RR, Max-CQI, Proportional Fair and scheduler inputs/outputs", "RR, Max-CQI, Proportional Fair et entrées-sorties de l'ordonnanceur", "خوارزميات <bdi dir=\"ltr\">(RR)</bdi> و <bdi dir=\"ltr\">(Max-CQI)</bdi> و <bdi dir=\"ltr\">(PF)</bdi> والمدخلات والمخرجات"),
        P("p04", "lesson", 15, "Inter-Cell Interference Coordination (ICIC): FFR and Soft Reuse", "Coordination d'interférence intercellulaire (ICIC) : FFR et Soft Reuse", "تنسيق التداخل <bdi dir=\"ltr\">(ICIC)</bdi>: <bdi dir=\"ltr\">(FFR)</bdi> و <bdi dir=\"ltr\">(Soft Reuse)</bdi>"),
        P("p05", "quiz", 14, "QCM: scheduling and ICIC", "QCM : ordonnancement et ICIC", "أسئلة اختيار: التجدول و <bdi dir=\"ltr\">(ICIC)</bdi>"),
        P("p06", "td", 20, "Reflection exercise: Proportional Fair trace and ICIC design", "Exercice de réflexion : trace Proportional Fair et conception ICIC", "تمرين تفكير: حساب <bdi dir=\"ltr\">(Proportional Fair)</bdi> وتصميم <bdi dir=\"ltr\">(ICIC)</bdi>")
      ] },
      { id: "m2", title: T("5G NR Vision, Releases, Numerology and Spectrum", "Vision 5G NR, Releases, numérologie et spectre", "رؤية <bdi dir=\"ltr\">(5G NR)</bdi>، الإصدارات، الترقيم الطيفي والطيف"), pages: [
        P("p01", "story", 6, "Why 5G is a disruptive innovation", "Pourquoi la 5G est une innovation de rupture", "علاش <bdi dir=\"ltr\">(5G)</bdi> هي ثورة موش مجرّد تحسين"),
        P("p02", "lesson", 15, "IMT-2020 KPIs and the three pillars: eMBB, URLLC, mMTC", "Indicateurs IMT-2020 et les trois piliers : eMBB, URLLC, mMTC", "مؤشّرات <bdi dir=\"ltr\">(IMT-2020)</bdi> والأعمدة الثلاثة: <bdi dir=\"ltr\">(eMBB)</bdi>، <bdi dir=\"ltr\">(URLLC)</bdi> و <bdi dir=\"ltr\">(mMTC)</bdi>"),
        P("p03", "lesson", 16, "5G NR physical layer (Rel-15 & Rel-16): numerology, LDPC, Polar codes", "Couche physique 5G NR (Rel-15 et Rel-16) : numérologie, LDPC, codes polaires", "الطبقة الفيزيائية <bdi dir=\"ltr\">(5G NR)</bdi>: الترقيم الطيفي، <bdi dir=\"ltr\">(LDPC)</bdi> والـ <bdi dir=\"ltr\">(Polar)</bdi>"),
        P("p04", "lesson", 15, "5G spectrum (FR1, C-band, FR2 mmWave), Triple-Layer and Beyond 5G/6G", "Spectre 5G (FR1, bande C, FR2 mmWave), Triple-Layer et Beyond 5G/6G", "طيف <bdi dir=\"ltr\">(5G)</bdi>: <bdi dir=\"ltr\">(FR1/FR2)</bdi>، الطبقات الثلاث و <bdi dir=\"ltr\">(5G-Advanced/6G)</bdi>"),
        P("p05", "lab", 12, "Lab: 5G NR numerology, resource grid and throughput", "Lab : numérologie 5G NR, grille de ressources et débit", "مخبر: الترقيم الطيفي وشبكة الموارد والصبّ في <bdi dir=\"ltr\">(5G NR)</bdi>"),
        P("p06", "quiz", 15, "QCM: 5G NR radio, releases and spectrum", "QCM : radio 5G NR, releases et spectre", "أسئلة اختيار: راديو <bdi dir=\"ltr\">(5G NR)</bdi> والإصدارات والطيف")
      ] },
      { id: "m3", title: T("5G System Architecture: SA/NSA Migration and SBA", "Architecture système 5G : migration SA/NSA et SBA", "بنية نظام <bdi dir=\"ltr\">(5G)</bdi>: الانتقال <bdi dir=\"ltr\">(SA/NSA)</bdi> و <bdi dir=\"ltr\">(SBA)</bdi>"), pages: [
        P("p01", "story", 6, "Migrating a live 4G operator to 5G", "Migrer un opérateur 4G vivant vers la 5G", "كيفاش مشغّل <bdi dir=\"ltr\">(4G)</bdi> ينتقل للـ <bdi dir=\"ltr\">(5G)</bdi> بلا انقطاع"),
        P("p02", "lesson", 16, "3GPP migration options: NSA (3, 4, 7) vs SA (2, 5) and MSA", "Options de migration 3GPP : NSA (3, 4, 7) vs SA (2, 5) et MSA", "خيارات الانتقال <bdi dir=\"ltr\">(3GPP)</bdi>: <bdi dir=\"ltr\">(NSA)</bdi> مقابل <bdi dir=\"ltr\">(SA)</bdi>"),
        P("p03", "lesson", 16, "5G Standalone Core (NGC) and Service-Based Architecture (SBA)", "Coeur 5G autonome (NGC) et architecture orientée services (SBA)", "قلب <bdi dir=\"ltr\">(5G)</bdi> المستقلّ <bdi dir=\"ltr\">(NGC)</bdi> والبنية الموجّهة للخدمات <bdi dir=\"ltr\">(SBA)</bdi>"),
        P("p04", "lesson", 15, "Point-to-Point vs SBA, 5G connection flow and 4G EPC mapping", "Point à point vs SBA, connexion 5G et correspondance 4G EPC", "مقارنة <bdi dir=\"ltr\">(Point-to-Point)</bdi> و <bdi dir=\"ltr\">(SBA)</bdi> ومكافئات <bdi dir=\"ltr\">(4G EPC)</bdi>"),
        P("p05", "quiz", 15, "QCM: 5G SA/NSA, SBA and core functions", "QCM : 5G SA/NSA, SBA et fonctions du coeur", "أسئلة اختيار: <bdi dir=\"ltr\">(SA/NSA)</bdi> و <bdi dir=\"ltr\">(SBA)</bdi> ووظائف القلب"),
        P("p06", "exam", 20, "Exam Jan 2024 & Jan 2026, Exercise 1: TR 23.501 SBA vs Point-to-Point", "Examen janvier 2024 et janvier 2026, Exercice 1 : TR 23.501 SBA vs point à point", "امتحان جانفي 2024 و 2026، التمرين 1: <bdi dir=\"ltr\">(SBA)</bdi> مقابل <bdi dir=\"ltr\">(Point-to-Point)</bdi>"),
        P("p07", "exam", 20, "Exam Jan 2024, Exercise 3: 3GPP SA/NSA options for URLLC and eMBB", "Examen janvier 2024, Exercice 3 : options SA/NSA pour URLLC et eMBB", "امتحان جانفي 2024، التمرين 3: خيارات <bdi dir=\"ltr\">(SA/NSA)</bdi> لـ <bdi dir=\"ltr\">(URLLC)</bdi> و <bdi dir=\"ltr\">(eMBB)</bdi>")
      ] },
      { id: "m4", title: T("Network Slicing, CUPS and Edge Computing (MEC)", "Network Slicing, CUPS et Edge Computing (MEC)", "تقطيع الشبكة <bdi dir=\"ltr\">(Network Slicing)</bdi> و <bdi dir=\"ltr\">(CUPS)</bdi> و <bdi dir=\"ltr\">(MEC)</bdi>"), pages: [
        P("p01", "story", 6, "One physical network, three strict guarantees", "Un seul réseau physique, trois garanties strictes", "شبكة فيزيائية وحدة، ثلاث ضمانات صارمة"),
        P("p02", "lesson", 16, "Network Slicing and CUPS: isolation and Orange/Ericsson trial", "Network Slicing et CUPS : isolation et essai Orange/Ericsson", "تقطيع الشبكة و <bdi dir=\"ltr\">(CUPS)</bdi>: العزل وتجربة <bdi dir=\"ltr\">(Orange/Ericsson)</bdi>"),
        P("p03", "lesson", 14, "Cloudification and Multi-Access Edge Computing (MEC)", "Cloudification et Edge Computing (MEC)", "السحابة والحوسبة الطرفية <bdi dir=\"ltr\">(MEC)</bdi>"),
        P("p04", "lab", 12, "Lab: 5G Network Slicing, isolation and Edge UPF placement", "Lab : Network Slicing 5G, isolation et placement UPF en périphérie", "مخبر: تقطيع الشبكة والعزل وموقع <bdi dir=\"ltr\">(UPF)</bdi>"),
        P("p05", "quiz", 12, "QCM: Network Slicing, CUPS and MEC", "QCM : Network Slicing, CUPS et MEC", "أسئلة اختيار: تقطيع الشبكة و <bdi dir=\"ltr\">(CUPS)</bdi> و <bdi dir=\"ltr\">(MEC)</bdi>"),
        P("p06", "exam", 30, "Exam Jan 2026, Exercise 2: Smart Industry 5G scenario, SBA, CUPS and C-RAN", "Examen janvier 2026, Exercice 2 : industrie intelligente, SBA, CUPS et C-RAN", "امتحان جانفي 2026، التمرين 2: الصناعة الذكية و <bdi dir=\"ltr\">(SBA)</bdi> و <bdi dir=\"ltr\">(CUPS)</bdi> و <bdi dir=\"ltr\">(C-RAN)</bdi>")
      ] },
      { id: "m5", title: T("5G C-RAN, gNB Functional Split, O-RAN and Projects", "5G C-RAN, découpage gNB, O-RAN et projets", "بنية <bdi dir=\"ltr\">(C-RAN)</bdi>، تقسيم <bdi dir=\"ltr\">(gNB)</bdi>، <bdi dir=\"ltr\">(O-RAN)</bdi> والمشاريع"), pages: [
        P("p01", "story", 6, "Splitting the base station across the cloud", "Découper la station de base dans le cloud", "تقسيم محطّة القاعدة في السحابة"),
        P("p02", "lesson", 16, "5G gNB protocol stack (RRC, SDAP, PDCP, RLC, MAC, PHY) and CU/DU split", "Pile protocolaire gNB (RRC, SDAP, PDCP, RLC, MAC, PHY) et découpage CU/DU", "مكدّس <bdi dir=\"ltr\">(gNB)</bdi> وتقسيم <bdi dir=\"ltr\">(CU/DU)</bdi>"),
        P("p03", "lesson", 16, "C-RAN architecture: RRH, BBU pool, Fronthaul, CPRI vs eCPRI, MOCN", "Architecture C-RAN : RRH, pool BBU, Fronthaul, CPRI vs eCPRI, MOCN", "بنية <bdi dir=\"ltr\">(C-RAN)</bdi>: <bdi dir=\"ltr\">(RRH)</bdi>، <bdi dir=\"ltr\">(BBU pool)</bdi> و <bdi dir=\"ltr\">(CPRI/eCPRI)</bdi>"),
        P("p04", "lesson", 15, "Virtualised RAN, NFV/MANO, O-RAN (Non-RT and Near-RT RIC) and RRM", "RAN virtualisé, NFV/MANO, O-RAN (RIC non-RT et near-RT) et RRM", "افتراضية <bdi dir=\"ltr\">(RAN)</bdi> و <bdi dir=\"ltr\">(MANO)</bdi> و <bdi dir=\"ltr\">(O-RAN RIC)</bdi>"),
        P("p05", "td", 15, "Course Projects & 5G RAG Continuous Assessment (Rel-18)", "Projets TP et contrôle continu RAG 5G (Release 18)", "مشاريع <bdi dir=\"ltr\">(TP)</bdi> والمراقبة المستمرّة <bdi dir=\"ltr\">(RAG 5G Rel-18)</bdi>"),
        P("p06", "quiz", 15, "QCM: C-RAN, gNB stack, CPRI/eCPRI and O-RAN", "QCM : C-RAN, pile gNB, CPRI/eCPRI et O-RAN", "أسئلة اختيار: <bdi dir=\"ltr\">(C-RAN)</bdi> ومكدّس <bdi dir=\"ltr\">(gNB)</bdi> و <bdi dir=\"ltr\">(O-RAN)</bdi>"),
        P("p07", "exam", 35, "Exam Jan 2024, Exercise 2: Multi-RAT 3GPP/WiFi, C/U split, SBA and C-RAN", "Examen janvier 2024, Exercice 2 : Multi-RAT 3GPP/WiFi, séparation C/U, SBA et C-RAN", "امتحان جانفي 2024، التمرين 2: <bdi dir=\"ltr\">(Multi-RAT)</bdi>، فصل <bdi dir=\"ltr\">(C/U)</bdi>، <bdi dir=\"ltr\">(SBA)</bdi> و <bdi dir=\"ltr\">(C-RAN)</bdi>")
      ] }
    ]
  });
})();
