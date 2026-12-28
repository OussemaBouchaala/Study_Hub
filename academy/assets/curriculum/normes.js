/* Normes et standards de cybersecurite (RT5, INSAT) - Dr. Adlen Loukil - exam 2027-01-07 */
(function () {
  function T(en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; }
  function P(id, type, min, en, fr, aeb) { return { id: id, type: type, min: min, title: T(en, fr, aeb) }; }
  SHCurriculum.subject({
    id: "normes", code: "NCS", accent: "#117A65", exam: "2027-01-07", teacher: "Dr. Adlen Loukil",
    photo: "assets/img/schem/normes/hero.svg",
    title: T("Cybersecurity standards", "Normes et standards de cybersécurité", "معايير الأمن السيبراني"),
    summary: T(
      "From zero to exam: threats and vocabulary, ISO/IEC 27001 and its Annex A, the 93 controls of ISO/IEC 27002:2022, SOC, SIEM, EDR and XDR, continuity, NIST CSF 2.0, the CISO, risk management and certifications. With the 2022, 2024 and 2025 papers and the TD of December 2026.",
      "De zéro à l'examen : menaces et vocabulaire, ISO/IEC 27001 et son Annexe A, les 93 mesures d'ISO/IEC 27002:2022, SOC, SIEM, EDR et XDR, continuité, NIST CSF 2.0, le RSSI, gestion des risques et certifications. Avec les sujets 2022, 2024 et 2025 et le TD de décembre 2026.",
      "من الصفر للامتحان: التهديدات <bdi dir=\"ltr\">(menaces)</bdi> والمفردات، <bdi dir=\"ltr\">(ISO 27001)</bdi> والملحق <bdi dir=\"ltr\">(Annexe A)</bdi>، الـ93 إجراء <bdi dir=\"ltr\">(mesures)</bdi> متاع <bdi dir=\"ltr\">(ISO 27002)</bdi>، مركز العمليات <bdi dir=\"ltr\">(SOC)</bdi> وأدوات الكشف <bdi dir=\"ltr\">(SIEM, EDR et XDR)</bdi>، الاستمرارية <bdi dir=\"ltr\">(continuité)</bdi>، <bdi dir=\"ltr\">(NIST CSF 2.0)</bdi>، مسؤول الأمن <bdi dir=\"ltr\">(RSSI)</bdi>، الخطر <bdi dir=\"ltr\">(gestion des risques)</bdi> والشهادات. مع مواضيع 2022 و2024 و2025 وتمرين ديسمبر 2026."
    ),
    modules: [
      { id: "m0", title: T("Why standards: threats and vocabulary", "Pourquoi des normes : menaces et vocabulaire", "علاش المعايير: التهديدات والمفردات"), pages: [
        P("p01", "lesson", 12, "A threat that became an industry", "Une menace devenue une industrie", "التهديد ولّى صناعة"),
        P("p02", "lesson", 12, "Asset, threat, vulnerability, risk, impact", "Actif, menace, vulnérabilité, risque, impact", "أصل وتهديد وثغرة وخطر وضرر"),
        P("p03", "lesson", 14, "Standards, frameworks, the CISO and the 4P", "Normes, cadres, le RSSI et les 4P", "المعايير والأطر ومسؤول الأمن والأربعة زوايا"),
        P("p04", "lesson", 13, "Eight cyber threats and WannaCry", "Huit menaces cyber et WannaCry", "ثمنية تهديدات و <bdi dir=\"ltr\">(WannaCry)</bdi>"),
        P("p05", "quiz", 12, "QCM: context and vocabulary", "QCM : contexte et vocabulaire", "أسئلة: السياق والمفردات"),
        P("p06", "exam", 25, "Exam January 2022, Ex 1, Q1 to 5, 9, 10", "Examen janvier 2022, Ex 1, Q1 à 5, 9, 10", "امتحان جانفي 2022، التمرين 1"),
        P("p07", "exam", 12, "Exam January 2022, Ex 2: ten QCM", "Examen janvier 2022, Ex 2 : dix QCM", "امتحان جانفي 2022، التمرين 2"),
        P("p08", "exam", 12, "Exam January 2022, Ex 3: vocabulary", "Examen janvier 2022, Ex 3 : vocabulaire", "امتحان جانفي 2022، التمرين 3"),
        P("p09", "exam", 12, "Exam January 2022, Ex 4: threat or vulnerability", "Examen janvier 2022, Ex 4 : menace ou vulnérabilité", "امتحان جانفي 2022، التمرين 4")
      ] },
      { id: "m1", title: T("ISO/IEC 27001: the management system", "ISO/IEC 27001 : le système de management", "المعيار <bdi dir=\"ltr\">(ISO 27001)</bdi>: نظام الإدارة"), pages: [
        P("p01", "lesson", 12, "The ISMS and the PDCA circle", "Le SMSI et la boucle PDCA", "نظام الإدارة ودورة التحسين"),
        P("p02", "lesson", 14, "Clauses 4 to 7", "Articles 4 à 7", "البنود 4 لـ7"),
        P("p03", "lesson", 14, "Risk, Statement of Applicability, clauses 8 to 10", "Risque, Déclaration d'applicabilité, articles 8 à 10", "الخطر ووثيقة التطبيق والبنود 8 لـ10"),
        P("p04", "lesson", 12, "Annex A and certification", "Annexe A et certification", "الملحق والشهادة"),
        P("p05", "quiz", 12, "QCM: ISO/IEC 27001", "QCM : ISO/IEC 27001", "أسئلة: المعيار <bdi dir=\"ltr\">(ISO 27001)</bdi>"),
        P("p06", "td", 15, "TD 2026, part 3, Q2: tools are not enough", "TD 2026, partie 3, Q2 : les outils ne suffisent pas", "التمرين 2026، الجزء 3، السؤال 2")
      ] },
      { id: "m2", title: T("ISO/IEC 27002: structure, governance and access", "ISO/IEC 27002 : structure, gouvernance et accès", "المعيار <bdi dir=\"ltr\">(ISO 27002)</bdi>: الهيكل والحوكمة والدخول"), pages: [
        P("p01", "lesson", 12, "The 2022 edition: 93 controls, 11 new", "L'édition 2022 : 93 mesures, 11 nouvelles", "نسخة 2022: 93 إجراء و11 جديد"),
        P("p02", "lesson", 12, "Themes, attributes, layout of a control", "Thèmes, attributs, disposition d'une mesure", "المواضيع والخصائص وشكل الإجراء"),
        P("p03", "lesson", 14, "5.1 to 5.8: policy, roles, threat intelligence", "5.1 à 5.8 : politique, rôles, menaces", "5.1 لـ5.8: السياسة والأدوار والتهديدات"),
        P("p04", "lesson", 13, "5.9 to 5.14: know, classify, transfer", "5.9 à 5.14 : connaître, classer, transférer", "5.9 لـ5.14: نعرفو ونصنّفو وننقلو"),
        P("p05", "lesson", 13, "5.15 to 5.18: identities and access", "5.15 à 5.18 : identités et accès", "5.15 لـ5.18: الهويات والدخول"),
        P("p06", "quiz", 12, "QCM: structure and 5.1 to 5.18", "QCM : structure et 5.1 à 5.18", "أسئلة: الهيكل و5.1 لـ5.18")
      ] },
      { id: "m3", title: T("Suppliers, cloud, incidents and continuity", "Fournisseurs, cloud, incidents et continuité", "المزوّدين والسحابة والحوادث والاستمرارية"), pages: [
        P("p01", "lesson", 13, "5.19 to 5.23: suppliers and cloud", "5.19 à 5.23 : fournisseurs et cloud", "5.19 لـ5.23: المزوّدين والسحابة"),
        P("p02", "lesson", 13, "5.24 to 5.28: managing incidents", "5.24 à 5.28 : gérer les incidents", "5.24 لـ5.28: إدارة الحوادث"),
        P("p03", "lesson", 13, "5.29 and 5.30: continuity, RTO and RPO", "5.29 et 5.30 : continuité, RTO et RPO", "5.29 و5.30: الاستمرارية والآجال"),
        P("p04", "lesson", 13, "5.31 to 5.37: law, privacy, review", "5.31 à 5.37 : loi, vie privée, revue", "5.31 لـ5.37: القانون والخصوصية والمراجعة"),
        P("p05", "quiz", 12, "QCM: 5.19 to 5.37", "QCM : 5.19 à 5.37", "أسئلة: 5.19 لـ5.37"),
        P("p06", "td", 20, "TD 2026, case 4: SOC/XDR provider", "TD 2026, cas 4 : prestataire SOC/XDR", "التمرين 2026، الحالة 4: مراقبة خارجية"),
        P("p07", "td", 15, "TD 2026, part 3, Q5: cloud migration", "TD 2026, partie 3, Q5 : migration cloud", "التمرين 2026، الجزء 3، السؤال 5")
      ] },
      { id: "m4", title: T("People and physical controls", "Mesures liées aux personnes et physiques", "إجراءات العباد والإجراءات المادية"), pages: [
        P("p01", "lesson", 12, "6.1 to 6.6: before, during, after the job", "6.1 à 6.6 : avant, pendant, après l'emploi", "6.1 لـ6.6: قبل وأثناء وبعد الخدمة"),
        P("p02", "lesson", 12, "6.3, 6.7, 6.8: awareness, remote work, reporting", "6.3, 6.7, 6.8 : sensibilisation, télétravail, signalement", "6.3 و6.7 و6.8: التوعية والتبليغ"),
        P("p03", "lesson", 13, "7.1 to 7.7: perimeter, entry, cameras", "7.1 à 7.7 : périmètre, accès, caméras", "7.1 لـ7.7: المحيط والدخول والكاميرات"),
        P("p04", "lesson", 13, "7.8 to 7.14: life of equipment", "7.8 à 7.14 : vie du matériel", "7.8 لـ7.14: حياة المعدّات"),
        P("p05", "quiz", 12, "QCM: themes 6 and 7", "QCM : thèmes 6 et 7", "أسئلة: المواضيع 6 و7")
      ] },
      { id: "m5", title: T("Technological controls 1: access, data, backup, monitoring", "Mesures technologiques 1 : accès, données, sauvegarde, surveillance", "الإجراءات التكنولوجية 1: الدخول والمعطيات والنسخ والمراقبة"), pages: [
        P("p01", "lesson", 13, "8.1 to 8.5: endpoints, privileges, authentication", "8.1 à 8.5 : terminaux, privilèges, authentification", "8.1 لـ8.5: الأجهزة والصلاحيات والتحقّق"),
        P("p02", "lesson", 13, "8.6 to 8.9: capacity, malware, patches, configuration", "8.6 à 8.9 : capacité, malveillants, correctifs, configuration", "8.6 لـ8.9: السعة والفيروسات والثغرات"),
        P("p03", "lesson", 12, "8.10 to 8.12: delete, mask, prevent leaks", "8.10 à 8.12 : supprimer, masquer, éviter la fuite", "8.10 لـ8.12: الحذف والإخفاء ومنع التسريب"),
        P("p04", "lesson", 13, "8.13 and 8.14: backup and redundancy", "8.13 et 8.14 : sauvegarde et redondance", "8.13 و8.14: النسخ والازدواجية"),
        P("p05", "lesson", 13, "8.15 to 8.19: logs, monitoring, clocks", "8.15 à 8.19 : journaux, surveillance, horloges", "8.15 لـ8.19: السجلات والمراقبة والساعات"),
        P("p13", "lesson", 13, "SOC, SIEM, antivirus, EDR, XDR", "SOC, SIEM, antivirus, EDR, XDR", "مركز العمليات وأدوات الكشف"),
        P("p06", "quiz", 15, "QCM: 8.1 to 8.19", "QCM : 8.1 à 8.19", "أسئلة: 8.1 لـ8.19"),
        P("p14", "exam", 25, "Exam January 2025, Ex 1: logging, SOC vs SIEM", "Examen janvier 2025, Ex 1 : journalisation, SOC vs SIEM", "امتحان جانفي 2025، التمرين 1"),
        P("p07", "td", 25, "TD 2026, part 1: the 20 QCM", "TD 2026, partie 1 : les 20 QCM", "التمرين 2026، الجزء 1: 20 سؤال"),
        P("p08", "td", 20, "TD 2026, case 1: Active Directory", "TD 2026, cas 1 : Active Directory", "التمرين 2026، الحالة 1"),
        P("p09", "td", 20, "TD 2026, case 2: ransomware and backup", "TD 2026, cas 2 : ransomware et sauvegarde", "التمرين 2026، الحالة 2: الفدية والنسخ"),
        P("p10", "td", 12, "TD 2026, part 3, Q1: 8.15, 8.16, 8.17", "TD 2026, partie 3, Q1 : 8.15, 8.16, 8.17", "التمرين 2026، الجزء 3، السؤال 1"),
        P("p11", "td", 12, "TD 2026, part 3, Q3: least privilege", "TD 2026, partie 3, Q3 : moindre privilège", "التمرين 2026، الجزء 3، السؤال 3"),
        P("p12", "td", 12, "TD 2026, part 3, Q4: proving backups", "TD 2026, partie 3, Q4 : prouver les sauvegardes", "التمرين 2026، الجزء 3، السؤال 4")
      ] },
      { id: "m6", title: T("Technological controls 2: networks, secure code, OWASP", "Mesures technologiques 2 : réseaux, code sûr, OWASP", "الإجراءات التكنولوجية 2: الشبكات والكود الآمن"), pages: [
        P("p01", "lesson", 13, "8.20 to 8.24: networks and cryptography", "8.20 à 8.24 : réseaux et cryptographie", "8.20 لـ8.24: الشبكات والتشفير"),
        P("p02", "lesson", 13, "8.25 to 8.29: secure development", "8.25 à 8.29 : développement sécurisé", "8.25 لـ8.29: التطوير الآمن"),
        P("p03", "lesson", 12, "8.30 to 8.34: environments, change, audit tests", "8.30 à 8.34 : environnements, changement, audits", "8.30 لـ8.34: البيئات والتغيير والتدقيق"),
        P("p04", "lesson", 14, "OWASP Top 10 2021 and source code scanners", "OWASP Top 10 2021 et scanners de code source", "عشرة مخاطر الويب وماسحات الكود"),
        P("p05", "quiz", 12, "QCM: 8.20 to 8.34 and OWASP", "QCM : 8.20 à 8.34 et OWASP", "أسئلة: 8.20 لـ8.34 وأمن الويب"),
        P("p08", "exam", 20, "DS November 2024, Ex 2: technological aspects, monitoring", "DS novembre 2024, Ex 2 : aspects technologiques, monitoring", "فرض نوفمبر 2024، التمرين 2"),
        P("p07", "exam", 20, "Exam January 2022, Ex 1, Q6 to 8", "Examen janvier 2022, Ex 1, Q6 à 8", "امتحان جانفي 2022، التمرين 1، الأسئلة 6 لـ8"),
        P("p06", "td", 20, "TD 2026, case 3: application security, DevSecOps", "TD 2026, cas 3 : sécurité applicative, DevSecOps", "التمرين 2026، الحالة 3: أمن التطبيقات")
      ] },
      { id: "m7", title: T("NIST CSF 2.0 and the CISO", "NIST CSF 2.0 et le RSSI", "إطار <bdi dir=\"ltr\">(NIST)</bdi> ومسؤول الأمن"), pages: [
        P("p01", "lesson", 12, "The CSF 2.0: core, profiles, tiers", "Le CSF 2.0 : noyau, profils, niveaux", "الإطار: نواة وملفات ومستويات"),
        P("p02", "lesson", 13, "The six functions", "Les six fonctions", "الوظائف الستة"),
        P("p03", "lesson", 13, "Profiles and tiers", "Profils et niveaux", "الملفات <bdi dir=\"ltr\">(Profil actuel et cible)</bdi> والمستويات <bdi dir=\"ltr\">(niveaux)</bdi>"),
        P("p04", "lesson", 14, "The CISO, a control plan, ISO 27001 vs CSF", "Le RSSI, un plan de contrôle, ISO 27001 vs CSF", "مسؤول الأمن وخطة التفقّد والمقارنة"),
        P("p05", "quiz", 12, "QCM: CSF 2.0 and CISO", "QCM : CSF 2.0 et RSSI", "أسئلة: الإطار ومسؤول الأمن"),
        P("p06", "exam", 35, "DS November 2024, Ex 1: concepts, CISO, NIST wheel", "DS novembre 2024, Ex 1 : notions, RSSI, roue du NIST", "فرض نوفمبر 2024، التمرين 1"),
        P("p07", "exam", 40, "Exam January 2025, Ex 2: ISO 27001 vs NIST CSF", "Examen janvier 2025, Ex 2 : ISO 27001 vs NIST CSF", "امتحان جانفي 2025، التمرين 2")
      ] },
      { id: "m8", title: T("Risk management and certifications (beyond the slides)", "Gestion des risques et certifications (hors diapositives)", "إدارة الخطر والشهادات (خارج الشرائح)"), pages: [
        P("p01", "lesson", 13, "ISO 31000 and ISO 27005", "ISO 31000 et ISO 27005", "معايير إدارة الخطر"),
        P("p02", "lesson", 13, "Worked example with a matrix", "Exemple complet avec matrice", "مثال كامل بمصفوفة"),
        P("p03", "lesson", 13, "EBIOS Risk Manager", "EBIOS Risk Manager", "طريقة <bdi dir=\"ltr\">(EBIOS)</bdi> في خمسة ورشات"),
        P("p04", "lesson", 12, "Certifications in 2026", "Certifications en 2026", "شهادات 2026"),
        P("p05", "quiz", 12, "QCM: risk and certifications", "QCM : risque et certifications", "أسئلة: الخطر والشهادات")
      ] }
    ]
  });
})();
