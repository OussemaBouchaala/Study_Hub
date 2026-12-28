/* Conduite du changement et innovation (RT5, INSAT) - Hela Mzabi - exam 2027-01-04 */
SHCurriculum.subject({
  id: "conduite", code: "CDC", accent: "#CC79A7", exam: "2027-01-04", teacher: "Hela Mzabi",
  photo: "assets/img/gen/conduite/hero_subject.webp",
  title: { en: "Change Management and Innovation", fr: "Conduite du changement et innovation", aeb: "قيادة التغيير والابتكار" },
  summary: {
    en: "Why organisations change, why people resist, how to communicate, the Lewin, Kotter and ADKAR models, the diagnostic and the CREER method used in every exam case study, and your own Kotter project.",
    fr: "Pourquoi les organisations changent, pourquoi les personnes résistent, comment communiquer, les modèles de Lewin, Kotter et ADKAR, le diagnostic et la démarche CREER utilisée dans chaque étude de cas d'examen, et votre projet Kotter.",
    aeb: "علاش الشركات تتبدّل، علاش الناس تقاوم، كيفاش نتواصلو، النماذج متاع <bdi dir=\"ltr\">(Lewin, Kotter, ADKAR)</bdi>، التشخيص <bdi dir=\"ltr\">(diagnostic)</bdi> والمنهجية <bdi dir=\"ltr\">(CREER)</bdi> اللي تطيح في كل دراسة حالة في الامتحان، والمشروع متاعك بـ <bdi dir=\"ltr\">(Kotter)</bdi>."
  },
  modules: [
    { id: "m0", title: { en: "Foundations: what is change?", fr: "Fondations : qu'est-ce que le changement ?", aeb: "الأساسيات: شنوّة التغيير؟" }, pages: [
      { id: "p01", type: "story", min: 6, title: { en: "The day the paper forms disappeared", fr: "Le jour où les formulaires papier ont disparu", aeb: "النهار اللي تنحّاو فيه الأوراق" } },
      { id: "p02", type: "lesson", min: 12, title: { en: "Change: going from state A to state B", fr: "Le changement : passer d'un état A à un état B", aeb: "التغيير: نتعدّاو من حالة A لحالة B" } },
      { id: "p03", type: "lesson", min: 14, title: { en: "Why change? Sources and five factors", fr: "Pourquoi changer ? Sources et cinq facteurs", aeb: "علاش نبدّلو؟ المصادر والخمسة عوامل" } },
      { id: "p04", type: "lesson", min: 14, title: { en: "Types of change", fr: "Les types de changements", aeb: "أنواع التغيير" } },
      { id: "p05", type: "quiz", min: 12, title: { en: "QCM: foundations", fr: "QCM : fondations", aeb: "QCM: الأساسيات" } },
      { id: "p06", type: "td", min: 25, title: { en: "Case study 1: the comeback of Microsoft", fr: "Étude de cas 1 : le come-back de Microsoft", aeb: "دراسة حالة 1: رجوع Microsoft" } }
    ] },
    { id: "m1", title: { en: "Stakes, actors and the manager", fr: "Enjeux, acteurs et rôle du manager", aeb: "الرهانات، الفاعلين ودور المدير" }, pages: [
      { id: "p01", type: "story", min: 6, title: { en: "70 percent of change projects fail", fr: "70 % des projets de changement échouent", aeb: "70 بالمية من مشاريع التغيير تفشل" } },
      { id: "p02", type: "lesson", min: 12, title: { en: "What is change management?", fr: "Qu'est-ce que la conduite du changement ?", aeb: "شنوّة قيادة التغيير؟" } },
      { id: "p03", type: "lesson", min: 14, title: { en: "Actors, uncertainty zones and the manager", fr: "Acteurs, zones d'incertitude et rôle du manager", aeb: "الفاعلين، مناطق الشك ودور المدير" } },
      { id: "p04", type: "lesson", min: 14, title: { en: "Objective, three sub-objectives and failure factors", fr: "Objectif, trois sous-objectifs et facteurs d'échec", aeb: "الهدف، الثلاثة أهداف الفرعية وأسباب الفشل" } },
      { id: "p05", type: "quiz", min: 12, title: { en: "QCM: stakes and actors", fr: "QCM : enjeux et acteurs", aeb: "QCM: الرهانات والفاعلين" } },
      { id: "p06", type: "exam", min: 20, title: { en: "Exam 2026, case 1: ALPHATECH", fr: "Examen 2026, cas 1 : ALPHATECH", aeb: "امتحان 2026، الحالة 1: ALPHATECH" } }
    ] },
    { id: "m2", title: { en: "Resistance and communication", fr: "Résistances au changement et communication", aeb: "مقاومة التغيير والتواصل" }, pages: [
      { id: "p01", type: "story", min: 6, title: { en: "Why is the night shift angry?", fr: "Pourquoi l'équipe de nuit est-elle en colère ?", aeb: "علاش فريق الليل متغشّش؟" } },
      { id: "p02", type: "lesson", min: 14, title: { en: "Resistance: normal, predictable, useful", fr: "La résistance : normale, prévisible et utile", aeb: "المقاومة: طبيعية، متوقّعة ومفيدة" } },
      { id: "p03", type: "lesson", min: 15, title: { en: "The Kübler-Ross change curve", fr: "La courbe de Kübler-Ross (courbe du deuil)", aeb: "منحنى Kübler-Ross" } },
      { id: "p04", type: "lesson", min: 15, title: { en: "Strategies against resistance and change communication", fr: "Stratégies face aux résistances et communication du changement", aeb: "استراتيجيات ضد المقاومة وتواصل التغيير" } },
      { id: "p05", type: "lesson", min: 16, title: { en: "Tools: QQOQCP, stakeholder map, impacts, plan, quick wins", fr: "Outils : QQOQCP, carte des acteurs, impacts, plan, quick wins", aeb: "الأدوات: QQOQCP، خريطة الفاعلين، التأثيرات، المخطط، quick wins" } },
      { id: "p06", type: "lab", min: 15, title: { en: "Lab: curve explorer and stakeholder map", fr: "Labo : courbe du changement et carte des acteurs", aeb: "مخبر: المنحنى وخريطة الفاعلين" } },
      { id: "p07", type: "quiz", min: 15, title: { en: "QCM: resistance and communication", fr: "QCM : résistances et communication", aeb: "QCM: المقاومة والتواصل" } },
      { id: "p08", type: "exam", min: 15, title: { en: "Exam 2026, case 2: BIOCARE", fr: "Examen 2026, cas 2 : BIOCARE", aeb: "امتحان 2026، الحالة 2: BIOCARE" } },
      { id: "p09", type: "exam", min: 15, title: { en: "Exam 2026, case 3: SERVINORD", fr: "Examen 2026, cas 3 : SERVINORD", aeb: "امتحان 2026، الحالة 3: SERVINORD" } },
      { id: "p10", type: "exam", min: 18, title: { en: "Exam 2026, case 5: SYNERGIA", fr: "Examen 2026, cas 5 : SYNERGIA", aeb: "امتحان 2026، الحالة 5: SYNERGIA" } }
    ] },
    { id: "m3", title: { en: "Change models: Lewin, Kotter, ADKAR", fr: "Les modèles de changement : Lewin, Kotter, ADKAR", aeb: "نماذج التغيير: Lewin، Kotter، ADKAR" }, pages: [
      { id: "p01", type: "story", min: 6, title: { en: "Three maps for the same journey", fr: "Trois cartes pour le même voyage", aeb: "ثلاثة خرائط لنفس الثنية" } },
      { id: "p02", type: "lesson", min: 15, title: { en: "Lewin: unfreeze, change, refreeze", fr: "Lewin : dégel, changement, regel", aeb: "Lewin: ذوبان، تغيير، تجميد" } },
      { id: "p03", type: "lesson", min: 16, title: { en: "Kotter: the eight steps", fr: "Kotter : les huit étapes", aeb: "Kotter: الثمنية مراحل" } },
      { id: "p04", type: "lesson", min: 15, title: { en: "ADKAR: the individual journey", fr: "ADKAR : le parcours individuel", aeb: "ADKAR: الثنية متاع الفرد" } },
      { id: "p05", type: "lesson", min: 12, title: { en: "Comparing the three models", fr: "Comparer les trois modèles", aeb: "نقارنو الثلاثة نماذج" } },
      { id: "p06", type: "lab", min: 15, title: { en: "Lab: Kotter ordering game and ADKAR diagnosis", fr: "Labo : jeu d'ordre Kotter et diagnostic ADKAR", aeb: "مخبر: لعبة ترتيب Kotter وتشخيص ADKAR" } },
      { id: "p07", type: "quiz", min: 15, title: { en: "QCM: change models", fr: "QCM : modèles de changement", aeb: "QCM: نماذج التغيير" } },
      { id: "p08", type: "exam", min: 20, title: { en: "Exam 2026, part 1: questions", fr: "Examen 2026, partie 1 : questions", aeb: "امتحان 2026، الجزء 1: أسئلة" } },
      { id: "p09", type: "exam", min: 18, title: { en: "Exam 2026, case 4: NOVALIS", fr: "Examen 2026, cas 4 : NOVALIS", aeb: "امتحان 2026، الحالة 4: NOVALIS" } },
      { id: "p10", type: "td", min: 20, title: { en: "TD: the car wash and Kotter", fr: "TD : la station de lavage et Kotter", aeb: "TD: محطّة الغسيل و Kotter" } }
    ] },
    { id: "m4", title: { en: "Diagnostic and the CREER method", fr: "Le diagnostic et la démarche CREER", aeb: "التشخيص والمنهجية CREER" }, pages: [
      { id: "p01", type: "story", min: 6, title: { en: "A consultant is called in", fr: "On appelle un consultant", aeb: "عيّطو على مستشار" } },
      { id: "p02", type: "lesson", min: 15, title: { en: "The diagnostic: why change?", fr: "Le diagnostic : pourquoi changer ?", aeb: "التشخيص: علاش نبدّلو؟" } },
      { id: "p03", type: "lesson", min: 14, title: { en: "Collecting information without bias", fr: "Collecter l'information sans biais", aeb: "نجمعو المعلومة بلا انحياز" } },
      { id: "p04", type: "lesson", min: 16, title: { en: "The four phases and CREER: framing the request", fr: "Les quatre phases et CREER : cadrer la demande", aeb: "الأربعة مراحل و CREER: نأطّرو الطلب" } },
      { id: "p05", type: "lesson", min: 15, title: { en: "Modelling the actors", fr: "Modéliser les acteurs", aeb: "نمذجة الفاعلين" } },
      { id: "p06", type: "lesson", min: 18, title: { en: "Strategy, action and regulation", fr: "Réflexion stratégique, actions et régulation", aeb: "التفكير الاستراتيجي، الأفعال والتعديل" } },
      { id: "p07", type: "quiz", min: 15, title: { en: "QCM: diagnostic and CREER", fr: "QCM : diagnostic et CREER", aeb: "QCM: التشخيص و CREER" } },
      { id: "p08", type: "exam", min: 30, title: { en: "Exam 2025: the Veolia Transdev merger", fr: "Examen 2025 : la fusion Veolia Transdev", aeb: "امتحان 2025: اندماج Veolia Transdev" } },
      { id: "p09", type: "exam", min: 30, title: { en: "Exam 2024: strike at Total", fr: "Examen 2024 : grève chez Total", aeb: "امتحان 2024: إضراب في Total" } },
      { id: "p10", type: "exam", min: 30, title: { en: "Exam 2022: LEGO's new strategic choices", fr: "Examen 2022 : les nouveaux choix stratégiques de LEGO", aeb: "امتحان 2022: الخيارات الجديدة متاع LEGO" } },
      { id: "p11", type: "exam", min: 25, title: { en: "Exam 2024 (resit): SEB reinvents its classics", fr: "Examen 2024 (contrôle) : SEB réinvente ses classiques", aeb: "امتحان 2024 (دورة التدارك): SEB" } },
      { id: "p12", type: "td", min: 25, title: { en: "TD: the drifting refinery project", fr: "TD : le dérapage d'un projet de ligne de raffinage", aeb: "TD: مشروع خط التكرير اللي خرج على السكّة" } },
      { id: "p13", type: "td", min: 25, title: { en: "TD: a decision process that escapes the board", fr: "TD : un processus de décision qui échappe au comité de direction", aeb: "TD: قرار يهرب من لجنة الإدارة" } },
      { id: "p14", type: "td", min: 20, title: { en: "TD: Danone facing the crisis", fr: "TD : les grandes manœuvres de Danone face à la crise", aeb: "TD: Danone قدّام الأزمة" } },
      { id: "p15", type: "exam", min: 30, title: { en: "DS October 2024: Decathlon changes course", fr: "DS octobre 2024 : virage à 180 degrés chez Decathlon", aeb: "فرض أكتوبر 2024: ديكاتلون تبدّل الوجهة" } }
    ] },
    { id: "m5", title: { en: "The engineer as change agent: the project", fr: "L'ingénieur acteur du changement : le projet", aeb: "المهندس فاعل في التغيير: المشروع" }, pages: [
      { id: "p01", type: "story", min: 5, title: { en: "From web development to AI", fr: "Du développement web à l'IA", aeb: "من تطوير الويب للذكاء الاصطناعي" } },
      { id: "p02", type: "lesson", min: 12, title: { en: "The project method: understand, plan, transform", fr: "La méthode projet : comprendre, planifier, transformer", aeb: "منهجية المشروع: نفهمو، نخطّطو، نبدّلو" } },
      { id: "p03", type: "lesson", min: 15, title: { en: "Worked case: our Kotter plan step by step", fr: "Cas résolu : notre plan Kotter étape par étape", aeb: "حالة محلولة: المخطط متاعنا بـ Kotter مرحلة بمرحلة" } },
      { id: "p04", type: "quiz", min: 20, title: { en: "Final review: mixed QCM and flashcards", fr: "Révision finale : QCM mixte et flashcards", aeb: "مراجعة أخيرة: QCM مخلّط وبطاقات" } }
    ] }
  ]
});
