/* Ethical Hacking (RT5, INSAT) - Mariem Mestiri - exam 2027-01-11 */
(function () {
  SHCurriculum.subject({
 "id": "ethical",
 "code": "ETH",
 "accent": "#A23B3B",
 "exam": "2027-01-11",
 "teacher": "Mariem Mestiri",
 "photo": "assets/img/schem/ethical/hero.svg",
 "title": {
  "en": "Ethical Hacking",
  "fr": "Hacking éthique",
  "aeb": "الهاكينغ الأخلاقي"
 },
 "summary": {
  "en": "The six chapters explained from zero: CIA, risk and the law, social engineering, the rules and phases of a penetration test, scanning with Nmap, CVE and CVSS, proof and reporting, attack vectors, and network attacks on DNS, DHCP, ARP and TCP. Every question of the slides is answered. No past exam was found, so a page of clearly labelled training questions closes the course.",
  "fr": "Les six chapitres expliqués depuis zéro : CIA, risque et cadre légal, ingénierie sociale, règles et phases d'un test d'intrusion, scan avec Nmap, CVE et CVSS, preuve et rapport, vecteurs d'attaque, et attaques réseau sur DNS, DHCP, ARP et TCP. Chaque question des slides est corrigée. Aucun ancien examen n'a été trouvé : une page de questions d'entraînement clairement signalées termine le cours.",
  "aeb": "الفصول الستّة مفسّرة من الصفر: ثلاثي <bdi dir=\"ltr\">(CIA)</bdi> والخطر والقانون، الهندسة الاجتماعية، قواعد ومراحل اختبار الاختراق، المسح بـ <bdi dir=\"ltr\">(Nmap)</bdi>، الثغرات <bdi dir=\"ltr\">(CVE)</bdi> و <bdi dir=\"ltr\">(CVSS)</bdi>، الدليل والتقرير، طرق الهجوم، وهجومات الشبكة على <bdi dir=\"ltr\">(DNS)</bdi> و <bdi dir=\"ltr\">(DHCP)</bdi> و <bdi dir=\"ltr\">(ARP)</bdi> و <bdi dir=\"ltr\">(TCP)</bdi>. كل أسئلة السلايدات محلولة. ما لقيناش امتحان قديم، علاهذا آخر صفحة فيها أسئلة تدريب مبيّنة."
 },
 "modules": [
  {
   "id": "m1",
   "title": {
    "en": "Introduction and cybersecurity fundamentals",
    "fr": "Introduction et fondamentaux de la cybersécurité",
    "aeb": "مقدّمة وأساسيات الأمن السيبراني"
   },
   "pages": [
    {
     "id": "p01",
     "type": "lesson",
     "min": 10,
     "title": {
      "en": "What are we protecting?",
      "fr": "Que protège-t-on ?",
      "aeb": "شنوّة نحميو؟"
     }
    },
    {
     "id": "p02",
     "type": "lesson",
     "min": 12,
     "title": {
      "en": "The CIA triad",
      "fr": "La triade CIA",
      "aeb": "ثلاثي <bdi dir=\"ltr\">(CIA)</bdi>"
     }
    },
    {
     "id": "p03",
     "type": "lesson",
     "min": 14,
     "title": {
      "en": "AAA, threat, vulnerability, risk and control",
      "fr": "AAA, menace, vulnérabilité, risque et contrôle",
      "aeb": "مبدأ <bdi dir=\"ltr\">(AAA)</bdi>، التهديد، الثغرة، الخطر والحماية"
     }
    },
    {
     "id": "p04",
     "type": "lesson",
     "min": 12,
     "title": {
      "en": "Hackers and legal boundaries",
      "fr": "Les hackers et les limites légales",
      "aeb": "الهاكرز والحدود القانونية"
     }
    },
    {
     "id": "p05",
     "type": "quiz",
     "min": 15,
     "title": {
      "en": "QCM: fundamentals (16 questions)",
      "fr": "QCM : fondamentaux (16 questions)",
      "aeb": "اختبار: الأساسيات (16 سؤال)"
     }
    },
    {
     "id": "p06",
     "type": "td",
     "min": 15,
     "title": {
      "en": "In-class questions of chapter 1",
      "fr": "Questions de classe du chapitre 1",
      "aeb": "أسئلة القسم متاع الفصل 1"
     }
    }
   ]
  },
  {
   "id": "m2",
   "title": {
    "en": "Social engineering",
    "fr": "Ingénierie sociale",
    "aeb": "الهندسة الاجتماعية"
   },
   "pages": [
    {
     "id": "p01",
     "type": "lesson",
     "min": 10,
     "title": {
      "en": "The human attack surface",
      "fr": "La surface d'attaque humaine",
      "aeb": "الإنسان كسطح هجوم"
     }
    },
    {
     "id": "p02",
     "type": "lesson",
     "min": 12,
     "title": {
      "en": "The phishing family",
      "fr": "La famille du phishing",
      "aeb": "عايلة <bdi dir=\"ltr\">(Phishing)</bdi>"
     }
    },
    {
     "id": "p03",
     "type": "lesson",
     "min": 12,
     "title": {
      "en": "Pretexting, tailgating, foot in the door",
      "fr": "Pretexting, tailgating, pied dans la porte",
      "aeb": "القصص المفبركة والدخول وراء الناس"
     }
    },
    {
     "id": "p04",
     "type": "lesson",
     "min": 12,
     "title": {
      "en": "Psychology, case studies and defence",
      "fr": "Psychologie, études de cas et défense",
      "aeb": "علم النفس ودراسات الحالة والحماية"
     }
    },
    {
     "id": "p05",
     "type": "quiz",
     "min": 15,
     "title": {
      "en": "QCM: social engineering (15 questions)",
      "fr": "QCM : ingénierie sociale (15 questions)",
      "aeb": "اختبار: الهندسة الاجتماعية (15 سؤال)"
     }
    },
    {
     "id": "p06",
     "type": "td",
     "min": 20,
     "title": {
      "en": "Case studies of chapter 2",
      "fr": "Études de cas du chapitre 2",
      "aeb": "دراسات الحالة متاع الفصل 2"
     }
    }
   ]
  },
  {
   "id": "m3",
   "title": {
    "en": "Hacking, ethical hacking and reconnaissance",
    "fr": "Hacking, hacking éthique et reconnaissance",
    "aeb": "الهاكينغ الأخلاقي والاستطلاع"
   },
   "pages": [
    {
     "id": "p01",
     "type": "lesson",
     "min": 10,
     "title": {
      "en": "Hacking versus ethical hacking",
      "fr": "Hacking et hacking éthique",
      "aeb": "الفرق بين الهاكينغ والهاكينغ الأخلاقي"
     }
    },
    {
     "id": "p02",
     "type": "lesson",
     "min": 12,
     "title": {
      "en": "The six rules",
      "fr": "Les six règles",
      "aeb": "القواعد الستّة"
     }
    },
    {
     "id": "p03",
     "type": "lesson",
     "min": 14,
     "title": {
      "en": "Assessment, pentest and seven phases",
      "fr": "Évaluation, pentest et sept phases",
      "aeb": "التقييم واختبار الاختراق وسبعة مراحل"
     }
    },
    {
     "id": "p04",
     "type": "lesson",
     "min": 12,
     "title": {
      "en": "Passive and active reconnaissance",
      "fr": "Reconnaissance passive et active",
      "aeb": "الاستطلاع السلبي والنشيط"
     }
    },
    {
     "id": "p05",
     "type": "lesson",
     "min": 12,
     "title": {
      "en": "Five families of information",
      "fr": "Cinq familles d'informations",
      "aeb": "خمسة عايلات معلومات"
     }
    },
    {
     "id": "p06",
     "type": "quiz",
     "min": 15,
     "title": {
      "en": "QCM: ethical hacking and reconnaissance (15 questions)",
      "fr": "QCM : hacking éthique et reconnaissance (15 questions)",
      "aeb": "اختبار: الهاكينغ الأخلاقي والاستطلاع (15 سؤال)"
     }
    },
    {
     "id": "p07",
     "type": "td",
     "min": 20,
     "title": {
      "en": "The castle question and training",
      "fr": "La question du château et entraînement",
      "aeb": "سؤال القلعة وتدريب"
     }
    }
   ]
  },
  {
   "id": "m4",
   "title": {
    "en": "Penetration testing 1: scanning to priorities",
    "fr": "Test d'intrusion 1 : du scan aux priorités",
    "aeb": "اختبار الاختراق 1: من المسح للأولويات"
   },
   "pages": [
    {
     "id": "p01",
     "type": "lesson",
     "min": 12,
     "title": {
      "en": "Scanning, ports and services",
      "fr": "Scan, ports et services",
      "aeb": "المسح والبورتات والخدمات"
     }
    },
    {
     "id": "p02",
     "type": "lesson",
     "min": 14,
     "title": {
      "en": "Enumeration and Nmap",
      "fr": "Énumération et Nmap",
      "aeb": "التعداد و <bdi dir=\"ltr\">(Nmap)</bdi>"
     }
    },
    {
     "id": "p03",
     "type": "lesson",
     "min": 12,
     "title": {
      "en": "CVE, CVSS and sources",
      "fr": "CVE, CVSS et sources",
      "aeb": "الثغرات المعروفة <bdi dir=\"ltr\">(CVE)</bdi> و <bdi dir=\"ltr\">(CVSS)</bdi>"
     }
    },
    {
     "id": "p04",
     "type": "lesson",
     "min": 12,
     "title": {
      "en": "False positives and prioritization",
      "fr": "Faux positifs et priorisation",
      "aeb": "الإنذارات الغالطة والأولويات"
     }
    },
    {
     "id": "p05",
     "type": "quiz",
     "min": 15,
     "title": {
      "en": "QCM: scanning and vulnerabilities (16 questions)",
      "fr": "QCM : scan et vulnérabilités (16 questions)",
      "aeb": "اختبار: المسح والثغرات (16 سؤال)"
     }
    },
    {
     "id": "p06",
     "type": "td",
     "min": 20,
     "title": {
      "en": "System A or System B, and training",
      "fr": "Système A ou B, et entraînement",
      "aeb": "النظام <bdi dir=\"ltr\">(A)</bdi> ولا <bdi dir=\"ltr\">(B)</bdi>، وتدريب"
     }
    }
   ]
  },
  {
   "id": "m5",
   "title": {
    "en": "Penetration testing 2: proof to remediation",
    "fr": "Test d'intrusion 2 : de la preuve à la correction",
    "aeb": "اختبار الاختراق 2: من الدليل للتصليح"
   },
   "pages": [
    {
     "id": "p01",
     "type": "lesson",
     "min": 12,
     "title": {
      "en": "The exploitation process",
      "fr": "Le processus d'exploitation",
      "aeb": "مراحل الاستغلال"
     }
    },
    {
     "id": "p02",
     "type": "lesson",
     "min": 12,
     "title": {
      "en": "Broken access control and its proof",
      "fr": "Contrôle d'accès défaillant et sa preuve",
      "aeb": "تحكّم ناقص في الدخول ودليلو"
     }
    },
    {
     "id": "p03",
     "type": "lesson",
     "min": 12,
     "title": {
      "en": "Post-exploitation",
      "fr": "Post-exploitation",
      "aeb": "ما بعد الاستغلال"
     }
    },
    {
     "id": "p04",
     "type": "lesson",
     "min": 14,
     "title": {
      "en": "Reporting and remediation",
      "fr": "Rapport et correction",
      "aeb": "التقرير والتصليح"
     }
    },
    {
     "id": "p05",
     "type": "quiz",
     "min": 15,
     "title": {
      "en": "QCM: exploitation to report (15 questions)",
      "fr": "QCM : de l'exploitation au rapport (15 questions)",
      "aeb": "اختبار: من الاستغلال للتقرير (15 سؤال)"
     }
    },
    {
     "id": "p06",
     "type": "td",
     "min": 25,
     "title": {
      "en": "Final exercise of chapter 4",
      "fr": "Exercice final du chapitre 4",
      "aeb": "التمرين الأخير متاع الفصل 4"
     }
    },
    {
     "id": "p07",
     "type": "td",
     "min": 20,
     "title": {
      "en": "Training exercises",
      "fr": "Exercices d'entraînement",
      "aeb": "تمارين تدريب"
     }
    }
   ]
  },
  {
   "id": "m6",
   "title": {
    "en": "Vulnerabilities and common attack vectors",
    "fr": "Vulnérabilités et vecteurs d'attaque courants",
    "aeb": "الثغرات وطرق الهجوم المعروفة"
   },
   "pages": [
    {
     "id": "p01",
     "type": "lesson",
     "min": 12,
     "title": {
      "en": "Six categories of vulnerabilities",
      "fr": "Six catégories de vulnérabilités",
      "aeb": "ستّة أصناف ثغرات"
     }
    },
    {
     "id": "p02",
     "type": "lesson",
     "min": 15,
     "title": {
      "en": "Software, configuration, access and network",
      "fr": "Logiciel, configuration, accès et réseau",
      "aeb": "البرامج والإعداد والدخول والشبكة"
     }
    },
    {
     "id": "p03",
     "type": "lesson",
     "min": 15,
     "title": {
      "en": "Attack vectors and password attacks",
      "fr": "Vecteurs et attaques de mots de passe",
      "aeb": "طرق الهجوم وهجومات كلمات السرّ"
     }
    },
    {
     "id": "p04",
     "type": "lesson",
     "min": 14,
     "title": {
      "en": "Malware and web attacks",
      "fr": "Malware et attaques web",
      "aeb": "البرامج الخبيثة وهجومات الويب"
     }
    },
    {
     "id": "p05",
     "type": "lesson",
     "min": 12,
     "title": {
      "en": "Insiders, physical access and attack chains",
      "fr": "Menaces internes, accès physique et chaînes",
      "aeb": "التهديد من الداخل والسلاسل"
     }
    },
    {
     "id": "p06",
     "type": "quiz",
     "min": 16,
     "title": {
      "en": "QCM: vulnerabilities and vectors (17 questions)",
      "fr": "QCM : vulnérabilités et vecteurs (17 questions)",
      "aeb": "اختبار: الثغرات وطرق الهجوم (17 سؤال)"
     }
    },
    {
     "id": "p07",
     "type": "td",
     "min": 20,
     "title": {
      "en": "Break the attack chain",
      "fr": "Casser la chaîne d'attaque",
      "aeb": "قصّ سلسلة الهجوم"
     }
    }
   ]
  },
  {
   "id": "m7",
   "title": {
    "en": "Network security and network attacks",
    "fr": "Sécurité réseau et attaques réseau",
    "aeb": "أمن الشبكات وهجومات الشبكة"
   },
   "pages": [
    {
     "id": "p01",
     "type": "lesson",
     "min": 14,
     "title": {
      "en": "Encapsulation and Wireshark",
      "fr": "Encapsulation et Wireshark",
      "aeb": "التغليف و <bdi dir=\"ltr\">(Wireshark)</bdi>"
     }
    },
    {
     "id": "p02",
     "type": "lesson",
     "min": 12,
     "title": {
      "en": "Risky ports, HTTP and HTTPS",
      "fr": "Ports à risque, HTTP et HTTPS",
      "aeb": "البورتات الخطيرة و <bdi dir=\"ltr\">(HTTP)</bdi> و <bdi dir=\"ltr\">(HTTPS)</bdi>"
     }
    },
    {
     "id": "p03",
     "type": "lesson",
     "min": 14,
     "title": {
      "en": "DNS, spoofing and record types",
      "fr": "DNS, spoofing et enregistrements",
      "aeb": "الـ <bdi dir=\"ltr\">(DNS)</bdi> والتزييف وأنواع السجلّات"
     }
    },
    {
     "id": "p04",
     "type": "lesson",
     "min": 15,
     "title": {
      "en": "DHCP and ARP under attack",
      "fr": "DHCP et ARP attaqués",
      "aeb": "هجومات <bdi dir=\"ltr\">(DHCP)</bdi> و <bdi dir=\"ltr\">(ARP)</bdi>"
     }
    },
    {
     "id": "p05",
     "type": "lesson",
     "min": 14,
     "title": {
      "en": "TCP handshake and Nmap scans",
      "fr": "Handshake TCP et scans Nmap",
      "aeb": "مصافحة <bdi dir=\"ltr\">(TCP)</bdi> ومسوحات <bdi dir=\"ltr\">(Nmap)</bdi>"
     }
    },
    {
     "id": "p06",
     "type": "quiz",
     "min": 16,
     "title": {
      "en": "QCM: networks (18 questions)",
      "fr": "QCM : réseaux (18 questions)",
      "aeb": "اختبار: الشبكات (18 سؤال)"
     }
    },
    {
     "id": "p07",
     "type": "td",
     "min": 20,
     "title": {
      "en": "Explain the diagrams of chapter 6",
      "fr": "Expliquer les schémas du chapitre 6",
      "aeb": "شرح رسوم الفصل 6"
     }
    },
    {
     "id": "p08",
     "type": "td",
     "min": 40,
     "title": {
      "en": "Training questions on the whole course",
      "fr": "Questions d'entraînement sur tout le cours",
      "aeb": "أسئلة تدريب على الدرس الكل"
     }
    }
   ]
  }
 ]
});
})();
