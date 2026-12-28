/* CyberSecurity Operations (RT5, INSAT) - Bassem Ben Salah - exam 2027-01-12 */
(function () {
  function T(en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; }
  function P(id, type, min, t) { return { id: id, type: type, min: min, title: t }; }
  SHCurriculum.subject({
    id: "cyberops", code: "COP", accent: "#4B5D8A", exam: "2027-01-12", teacher: "Bassem Ben Salah",
    photo: "assets/img/schem/cyberops/hero.svg",
    title: T("CyberSecurity Operations (CyberOps)", "CyberSecurity Operations (CyberOps)", "عمليات الأمن السيبراني <bdi dir=\"ltr\">(CyberOps)</bdi>"),
    summary: T("The job of a SOC analyst, from zero to exam: SOC and threat intelligence, Windows and Linux logs, network attacks, access control and cryptography, vulnerabilities and CVSS, network monitoring, Security Onion and alert evaluation, Snort, Sigma and YARA rules, forensics, Kill Chain and incident response. Built on chapters 8, 10, 11, 12 and 13 of the course; past exams of 2022, 2024 and 2026 solved.", "Le métier d'analyste SOC, de zéro à l'examen : SOC et renseignement, journaux Windows et Linux, attaques réseau, contrôle d'accès et cryptographie, vulnérabilités et CVSS, surveillance réseau, Security Onion et évaluation des alertes, règles Snort, Sigma et YARA, investigation, Kill Chain et réponse aux incidents. Construit sur les chapitres 8, 10, 11, 12 et 13 du cours ; sujets 2022, 2024 et 2026 corrigés.", "خدمة المحلّل في <bdi dir=\"ltr\">(SOC)</bdi> من الصفر للامتحان: التهديدات، سجلّات <bdi dir=\"ltr\">(Windows)</bdi> و <bdi dir=\"ltr\">(Linux)</bdi>، هجومات الشبكة، الدخول والتشفير، الثغرات و <bdi dir=\"ltr\">(CVSS)</bdi>، المراقبة، <bdi dir=\"ltr\">(Security Onion)</bdi>، قواعد <bdi dir=\"ltr\">(Snort)</bdi> و <bdi dir=\"ltr\">(Sigma)</bdi> و <bdi dir=\"ltr\">(YARA)</bdi>، التحقيق الرقمي، <bdi dir=\"ltr\">(Kill Chain)</bdi> والردّ على الحوادث. مبني على الشابيترات 8 و 10 و 11 و 12 و 13، وامتحانات 2022 و 2024 و 2026 محلولة."),
    modules: [
      { id: "m0", title: T("SOC, threats and intelligence", "SOC, menaces et renseignement", "مركز <bdi dir=\"ltr\">(SOC)</bdi> والتهديدات والمعلومات"), pages: [
        P("p01", "lesson", 14, T("What a SOC is and who works in it", "Le SOC et ceux qui y travaillent", "شنوّة هو <bdi dir=\"ltr\">(SOC)</bdi> وشكون يخدم فيه")),
        P("p02", "lesson", 14, T("Threats, attackers and defence in depth", "Menaces, attaquants et défense en profondeur", "التهديدات والمهاجمين والدفاع بالطبقات")),
        P("p03", "lesson", 13, T("SIEM, SOAR and the metrics of a SOC", "SIEM, SOAR et mesures d'un SOC", "أدوات <bdi dir=\"ltr\">(SIEM)</bdi> و <bdi dir=\"ltr\">(SOAR)</bdi> وقياس الخدمة")),
        P("p04", "lesson", 14, T("IOC, Pyramid of Pain and sharing standards", "IOC, pyramide de la douleur et standards d'échange", "المؤشّرات <bdi dir=\"ltr\">(IOC)</bdi> والهرم ومعايير التبادل")),
        P("p05", "quiz", 15, T("Quiz: SOC, threats and intelligence", "QCM : SOC, menaces et renseignement", "أسئلة اختيار: <bdi dir=\"ltr\">(SOC)</bdi> والتهديدات")),
        P("p06", "exam", 20, T("Test 2024: questions 1 to 3, SOC", "DS 2024 : questions 1 à 3, SOC", "فرض 2024: الأسئلة من 1 لـ 3")),
        P("p07", "exam", 12, T("Test 2024: question 5, Pyramid of Pain", "DS 2024 : question 5, pyramide de la douleur", "فرض 2024: السؤال 5، الهرم")),
        P("p08", "exam", 18, T("Exam 2026: nine MCQ", "Examen 2026 : neuf QCM", "امتحان 2026: تسعة أسئلة اختيار"))
      ] },
      { id: "m1", title: T("Windows and Linux seen by an analyst", "Windows et Linux vus par l'analyste", "نظام <bdi dir=\"ltr\">(Windows)</bdi> و <bdi dir=\"ltr\">(Linux)</bdi> بعين المحلّل"), pages: [
        P("p01", "lesson", 13, T("Windows: processes, registry, persistence", "Windows : processus, registre, persistance", "نظام <bdi dir=\"ltr\">(Windows)</bdi>: <bdi dir=\"ltr\">(processus)</bdi> والسجلّ والبقاء")),
        P("p02", "lesson", 13, T("Windows event logs", "Journaux d'événements Windows", "سجلّات الأحداث في <bdi dir=\"ltr\">(Windows)</bdi>")),
        P("p03", "lesson", 13, T("Sysmon in the SOC", "Sysmon dans le SOC", "أداة <bdi dir=\"ltr\">(Sysmon)</bdi> في المركز")),
        P("p04", "lesson", 14, T("Linux and syslog", "Linux et syslog", "نظام <bdi dir=\"ltr\">(Linux)</bdi> وبروتوكول <bdi dir=\"ltr\">(syslog)</bdi>")),
        P("p05", "quiz", 14, T("Quiz: Windows and Linux", "QCM : Windows et Linux", "أسئلة اختيار: <bdi dir=\"ltr\">(Windows)</bdi> و <bdi dir=\"ltr\">(Linux)</bdi>")),
        P("p06", "exam", 15, T("Test 2024: question 4, Sysmon", "DS 2024 : question 4, Sysmon", "فرض 2024: السؤال 4، <bdi dir=\"ltr\">(Sysmon)</bdi>")),
        P("p07", "exam", 12, T("Exams 2022 and 2026: systems", "Examens 2022 et 2026 : systèmes", "امتحانات 2022 و 2026: الأنظمة"))
      ] },
      { id: "m2", title: T("Protocols and their attacks", "Protocoles et attaques", "البروتوكولات والهجومات متاعها"), pages: [
        P("p01", "lesson", 14, T("Packets, TCP and ports", "Paquets, TCP et ports", "الباكيات و <bdi dir=\"ltr\">(TCP)</bdi> والمنافذ")),
        P("p02", "lesson", 14, T("Attacks on LAN, IP and TCP", "Attaques sur le LAN, IP et TCP", "هجومات على <bdi dir=\"ltr\">(LAN)</bdi> و <bdi dir=\"ltr\">(IP)</bdi> و <bdi dir=\"ltr\">(TCP)</bdi>")),
        P("p03", "lesson", 14, T("DNS, web, mail and time abused", "DNS, web, mail et heure détournés", "استغلال <bdi dir=\"ltr\">(DNS)</bdi> والويب والإيميل والوقت")),
        P("p04", "lesson", 13, T("Malware, social engineering and CnC", "Malwares, ingénierie sociale et CnC", "البرامج الخبيثة والتحيّل و <bdi dir=\"ltr\">(CnC)</bdi>")),
        P("p05", "quiz", 15, T("Quiz: protocols and attacks", "QCM : protocoles et attaques", "أسئلة اختيار: البروتوكولات والهجومات")),
        P("p06", "exam", 10, T("Exams 2022 and 2026: attacks", "Examens 2022 et 2026 : attaques", "امتحانات 2022 و 2026: الهجومات"))
      ] },
      { id: "m3", title: T("Chapter 8: protecting the network, access and cryptography", "Chapitre 8 : protéger le réseau, accès et cryptographie", "الشابيتر 8: حماية الشبكة والدخول والتشفير"), pages: [
        P("p01", "lesson", 13, T("Assets, layers and policies", "Ressources, couches et politiques", "الأصول والطبقات والسياسات")),
        P("p02", "lesson", 14, T("Access control and AAA", "Contrôle d'accès et AAA", "التحكّم في الدخول و <bdi dir=\"ltr\">(AAA)</bdi>")),
        P("p03", "lesson", 12, T("Threat intelligence sources and CVE", "Sources de renseignement et CVE", "مصادر المعلومات و <bdi dir=\"ltr\">(CVE)</bdi>")),
        P("p04", "lesson", 14, T("Cryptography: hash, HMAC, AES, RSA", "Cryptographie : hash, HMAC, AES, RSA", "التشفير: <bdi dir=\"ltr\">(hash)</bdi> و <bdi dir=\"ltr\">(HMAC)</bdi> و <bdi dir=\"ltr\">(AES)</bdi> و <bdi dir=\"ltr\">(RSA)</bdi>")),
        P("p05", "lesson", 13, T("Signature, certificates and PKI", "Signature, certificats et PKI", "التوقيع والشهادات و <bdi dir=\"ltr\">(PKI)</bdi>")),
        P("p06", "quiz", 16, T("Quiz: protection and cryptography", "QCM : protection et cryptographie", "أسئلة اختيار: الحماية والتشفير"))
      ] },
      { id: "m4", title: T("Chapter 10: endpoint security and vulnerabilities", "Chapitre 10 : terminaux et vulnérabilités", "الشابيتر 10: حماية الأجهزة والثغرات"), pages: [
        P("p01", "lesson", 13, T("Protecting endpoints, knowing the normal", "Protéger les terminaux, connaître le normal", "حماية الأجهزة ومعرفة العادي")),
        P("p02", "lesson", 14, T("CVSS: scoring a vulnerability", "CVSS : noter une vulnérabilité", "نوتة <bdi dir=\"ltr\">(CVSS)</bdi> للثغرة")),
        P("p03", "lesson", 13, T("Managing vulnerabilities and risk", "Gérer vulnérabilités et risques", "تسيير الثغرات والخطر")),
        P("p04", "lesson", 13, T("Patches, ISO 27001 and NIST CSF", "Correctifs, ISO 27001 et NIST CSF", "التصليحات و <bdi dir=\"ltr\">(ISO 27001)</bdi> و <bdi dir=\"ltr\">(NIST CSF)</bdi>")),
        P("p05", "quiz", 14, T("Quiz: endpoints and vulnerabilities", "QCM : terminaux et vulnérabilités", "أسئلة اختيار: الأجهزة والثغرات")),
        P("p06", "exam", 16, T("Exams 2022 and 2026: vulnerabilities", "Examens 2022 et 2026 : vulnérabilités", "امتحانات 2022 و 2026: الثغرات"))
      ] },
      { id: "m5", title: T("Chapter 11: network security monitoring", "Chapitre 11 : surveillance de la sécurité réseau", "الشابيتر 11: مراقبة أمن الشبكة"), pages: [
        P("p01", "lesson", 13, T("Technologies that hide attacks", "Technologies qui cachent les attaques", "تكنولوجيات تخبّي الهجومات")),
        P("p02", "lesson", 13, T("The five types of security data", "Les cinq types de données", "الخمسة أنواع متاع المعطيات")),
        P("p03", "lesson", 14, T("Server and proxy logs, SIEM", "Journaux serveur et proxy, SIEM", "سجلّات السرفر و <bdi dir=\"ltr\">(proxy)</bdi> و <bdi dir=\"ltr\">(SIEM)</bdi>")),
        P("p04", "lesson", 14, T("NetFlow, tcpdump, ESA, WSA and NGFW", "NetFlow, tcpdump, ESA, WSA et NGFW", "أدوات <bdi dir=\"ltr\">(NetFlow)</bdi> و <bdi dir=\"ltr\">(tcpdump)</bdi> و <bdi dir=\"ltr\">(NGFW)</bdi>")),
        P("p05", "quiz", 15, T("Quiz: monitoring data", "QCM : données de surveillance", "أسئلة اختيار: معطيات المراقبة")),
        P("p06", "exam", 15, T("Exam 2026: question 18, and log training", "Examen 2026 : question 18, et entraînement", "امتحان 2026: السؤال 18، وتمرين سجلّات"))
      ] },
      { id: "m6", title: T("Chapter 12: analysing data and alerts", "Chapitre 12 : analyser données et alertes", "الشابيتر 12: تحليل المعطيات والتنبيهات"), pages: [
        P("p01", "lesson", 13, T("Security Onion and its tools", "Security Onion et ses outils", "منصّة <bdi dir=\"ltr\">(Security Onion)</bdi> والأدوات متاعها")),
        P("p02", "lesson", 13, T("Working an alert in Sguil", "Traiter une alerte dans Sguil", "كيفاش تخدم تنبيه في <bdi dir=\"ltr\">(Sguil)</bdi>")),
        P("p03", "lesson", 12, T("Evaluating an alert: true or false", "Évaluer une alerte : vraie ou fausse", "تقييم التنبيه: صحيح ولا غالط")),
        P("p04", "lesson", 14, T("ELK, normalisation and regular expressions", "ELK, normalisation et expressions régulières", "حزمة <bdi dir=\"ltr\">(ELK)</bdi> والتوحيد و <bdi dir=\"ltr\">(regex)</bdi>")),
        P("p05", "quiz", 16, T("Quiz: alerts and data", "QCM : alertes et données", "أسئلة اختيار: التنبيهات والمعطيات")),
        P("p06", "exam", 16, T("Exams 2022 and 2026: alerts", "Examens 2022 et 2026 : alertes", "امتحانات 2022 و 2026: التنبيهات")),
        P("p07", "td", 25, T("Lab: a DarkGate investigation", "TP : une enquête DarkGate", "أشغال تطبيقية: تحقيق <bdi dir=\"ltr\">(DarkGate)</bdi>"))
      ] },
      { id: "m7", title: T("Detection rules: Snort, Sigma, YARA", "Règles de détection : Snort, Sigma, YARA", "قواعد الكشف: <bdi dir=\"ltr\">(Snort)</bdi> و <bdi dir=\"ltr\">(Sigma)</bdi> و <bdi dir=\"ltr\">(YARA)</bdi>"), pages: [
        P("p01", "lesson", 13, T("Firewall, IDS, IPS and HIDS", "Pare-feu, IDS, IPS et HIDS", "جدار ناري و <bdi dir=\"ltr\">(IDS)</bdi> و <bdi dir=\"ltr\">(IPS)</bdi> و <bdi dir=\"ltr\">(HIDS)</bdi>")),
        P("p02", "lesson", 15, T("Snort rules", "Règles Snort", "قواعد <bdi dir=\"ltr\">(Snort)</bdi>")),
        P("p03", "lesson", 14, T("Sigma rules", "Règles Sigma", "قواعد <bdi dir=\"ltr\">(Sigma)</bdi>")),
        P("p04", "lesson", 13, T("YARA rules", "Règles YARA", "قواعد <bdi dir=\"ltr\">(YARA)</bdi>")),
        P("p05", "lesson", 14, T("Case study: Emotet and TrickBot", "Étude de cas : Emotet et TrickBot", "دراسة حالة: <bdi dir=\"ltr\">(Emotet)</bdi> و <bdi dir=\"ltr\">(TrickBot)</bdi>")),
        P("p06", "quiz", 18, T("Quiz: detection and rules", "QCM : détection et règles", "أسئلة اختيار: الكشف والقواعد")),
        P("p07", "exam", 8, T("Exam 2022: questions 1, 2 and 14", "Examen 2022 : questions 1, 2 et 14", "امتحان 2022: الأسئلة 1 و 2 و 14")),
        P("p08", "exam", 20, T("Exam 2022: exercise 2, Snort", "Examen 2022 : exercice 2, Snort", "امتحان 2022: التمرين 2، <bdi dir=\"ltr\">(Snort)</bdi>")),
        P("p09", "exam", 25, T("Test 2024: exercise 2, Emotet and TrickBot", "DS 2024 : exercice 2, Emotet et TrickBot", "فرض 2024: التمرين 2، <bdi dir=\"ltr\">(Emotet)</bdi>")),
        P("p10", "exam", 22, T("Exam 2026: exercise 2, Sigma and YARA", "Examen 2026 : exercice 2, Sigma et YARA", "امتحان 2026: التمرين 2، <bdi dir=\"ltr\">(Sigma)</bdi> و <bdi dir=\"ltr\">(YARA)</bdi>"))
      ] },
      { id: "m8", title: T("Chapter 13: forensics and incident response", "Chapitre 13 : investigation et réponse aux incidents", "الشابيتر 13: التحقيق الرقمي والردّ على الحوادث"), pages: [
        P("p01", "lesson", 13, T("Digital forensics and evidence", "Investigation numérique et preuves", "التحقيق الرقمي والأدلّة")),
        P("p02", "lesson", 13, T("The Cyber Kill Chain", "La Cyber Kill Chain", "سلسلة الهجوم <bdi dir=\"ltr\">(Cyber Kill Chain)</bdi>")),
        P("p03", "lesson", 13, T("Diamond model and MITRE ATT&CK", "Modèle en diamant et MITRE ATT&CK", "نموذج الماسة و <bdi dir=\"ltr\">(MITRE ATT&CK)</bdi>")),
        P("p04", "lesson", 14, T("Incident response with NIST 800-61", "Réponse aux incidents avec le NIST 800-61", "الردّ على الحوادث مع <bdi dir=\"ltr\">(NIST 800-61)</bdi>")),
        P("p05", "quiz", 16, T("Quiz: forensics and incidents", "QCM : investigation et incidents", "أسئلة اختيار: التحقيق والحوادث")),
        P("p06", "exam", 18, T("Exam 2022: exercise 1, Kill Chain", "Examen 2022 : exercice 1, Kill Chain", "امتحان 2022: التمرين 1، <bdi dir=\"ltr\">(Kill Chain)</bdi>")),
        P("p07", "exam", 20, T("Exam 2022: exercise 3, incident handling", "Examen 2022 : exercice 3, gestion d'incident", "امتحان 2022: التمرين 3، تسيير حادث")),
        P("p08", "exam", 10, T("Exams 2022 and 2026: MCQ", "Examens 2022 et 2026 : QCM", "امتحانات 2022 و 2026: أسئلة اختيار"))
      ] }
    ]
  });
})();
