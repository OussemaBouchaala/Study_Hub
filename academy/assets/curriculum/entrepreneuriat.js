/* Creation d'entreprise : Design Thinking & Innovation (RT5, INSAT) - Dr. Naouel Abdelmoula - exam 2027-01-05 */
(function () {
  function T(en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; }
  function P(id, type, min, en, fr, aeb) { return { id: id, type: type, min: min, title: T(en, fr, aeb) }; }
  SHCurriculum.subject({
    id: "entrepreneuriat", code: "ENT", accent: "#E69F00", exam: "2027-01-05", teacher: "Dr. Naouel Abdelmoula",
    photo: "assets/img/gen/entrepreneuriat/hero.webp",
    title: T("Entrepreneurship: Design Thinking and Innovation", "Création d'entreprise : Design Thinking et Innovation", "بعث المشاريع: التفكير التصميمي والابتكار"),
    summary: T(
      "From zero to exam: Design Thinking and DDRSE/SDGs, Empathy (Empathy Map, Persona, Customer Journey), Define (POV, HMW, Benchmark, Positioning, USP), Ideate and Feasibility (Brainwriting, SCAMPER, 10 Types of Innovation, Feasibility Wheel, Scalability), Business Models (VPC, BMC, Lean Canvas, unit economics and break-even), Prototyping (PoC, Prototype, MVP), simplified LCA, compliance and the 10-minute INSAT pitch. Both the 2025 QCM (35 questions) and the 2026 written exam solved step by step.",
      "De zéro à l'examen : Design Thinking et DDRSE/ODD, Empathie (Carte d'empathie, Persona, Customer Journey), Définir (POV, HMW, Benchmark, Positionnement, USP), Idéation et Faisabilité (Brainwriting, SCAMPER, 10 types d'innovation, Roue de la faisabilité, Scalabilité), Modèles d'affaires (VPC, BMC, Lean Canvas, coûts et seuil de rentabilité), Prototypage (PoC, Prototype, MVP), ACV simplifiée, conformité et pitch INSAT de 10 minutes. L'examen QCM 2025 (35 questions) et l'examen écrit 2026 corrigés pas à pas.",
      "من الصفر للامتحان: التفكير التصميمي <bdi dir=\"ltr\">(Design Thinking)</bdi> والتنمية المستدامة <bdi dir=\"ltr\">(DDRSE/ODD)</bdi>، التعاطف <bdi dir=\"ltr\">(Empathie)</bdi>، تحديد الإشكالية <bdi dir=\"ltr\">(Définir)</bdi>، توليد الأفكار <bdi dir=\"ltr\">(Idéation)</bdi>، نماذج الأعمال <bdi dir=\"ltr\">(VPC, BMC, Lean Canvas)</bdi>، النمذجة <bdi dir=\"ltr\">(PoC, Prototype, MVP)</bdi>، تحليل دورة الحياة <bdi dir=\"ltr\">(ACV)</bdi>، المطابقة <bdi dir=\"ltr\">(conformité)</bdi> والعرض التقديمي <bdi dir=\"ltr\">(Pitch)</bdi>. امتحان 2025 (35 سؤال) وامتحان 2026 محلولين خطوة بخطوة."
    ),
    modules: [
      { id: "m0", title: T("Design Thinking, Innovation and DDRSE", "Design Thinking, Innovation et DDRSE", "التفكير التصميمي، الابتكار والتنمية المستدامة"), pages: [
        P("p01", "story", 6, "Why engineers build things nobody wants", "Pourquoi les ingénieurs construisent ce que personne ne veut", "علاش المهندسين يصنعو حاجات حتّى حد ما يحبّها"),
        P("p02", "lesson", 14, "Origins of Design Thinking and the 5 stages", "Origines du Design Thinking et les 5 étapes", "أصل التفكير التصميمي والمراحل الخمسة"),
        P("p03", "lesson", 14, "Rigid vs organic innovation, sustainability and DDRSE/SDGs", "Innovation rigide vs organique, durabilité et DDRSE/ODD", "الابتكار الجامد ضد العضوي، الاستدامة وأهداف التنمية المستدامة"),
        P("p04", "quiz", 12, "QCM: Design Thinking foundations and DDRSE", "QCM : fondements du Design Thinking et DDRSE", "أسئلة اختيار: أسس التفكير التصميمي والتنمية المستدامة"),
        P("p05", "exam", 18, "Exam 2025, Part 1: Design Thinking, SDGs and Scalability", "Examen 2025, Partie 1 : Design Thinking, ODD et Scalabilité", "امتحان 2025، الجزء 1: التفكير التصميمي و <bdi dir=\"ltr\">(ODD)</bdi> وقابلية التوسّع")
      ] },
      { id: "m1", title: T("Stage 1: Empathise (Understanding the User)", "Étape 1 : Empathie (Comprendre l'utilisateur)", "المرحلة 1: التعاطف وفهم المستعمل"), pages: [
        P("p01", "story", 6, "Walking in Mabrouka's shoes in Kasserine", "Marcher dans les chaussures de Mabrouka à Kasserine", "تحطّ روحك في بلاصة مبروكة في القصرين"),
        P("p02", "lesson", 14, "Empathy Map: Say, Think, Do, Feel", "Carte d'empathie : Dire, Penser, Faire, Ressentir", "خريطة التعاطف: شنوّة يقول، يخمم، يعمل ويحسّ"),
        P("p03", "lesson", 14, "The Persona: giving the user a real face", "Le Persona : donner un visage concret à l'utilisateur", "الشخصية النموذجية <bdi dir=\"ltr\">(Persona)</bdi>: تعطي وجه حقيقي للمستعمل"),
        P("p04", "lesson", 14, "Customer Journey Map (B2C and B2B)", "Parcours client (Customer Journey Map BtoC et BtoB)", "رحلة الحريف <bdi dir=\"ltr\">(Customer Journey)</bdi> في <bdi dir=\"ltr\">(B2C)</bdi> و <bdi dir=\"ltr\">(B2B)</bdi>"),
        P("p05", "quiz", 12, "QCM: Empathy tools", "QCM : outils d'empathie", "أسئلة اختيار: أدوات التعاطف"),
        P("p06", "exam", 20, "Exam 2025, Part 2: Empathy Map, Persona and Customer Journey", "Examen 2025, Partie 2 : Carte d'empathie, Persona et Customer Journey", "امتحان 2025، الجزء 2: خريطة التعاطف، <bdi dir=\"ltr\">(Persona)</bdi> ورحلة الحريف"),
        P("p07", "exam", 18, "Exam 2026, Section 1: Field Anchoring and Persona", "Examen 2026, Section 1 : Ancrage terrain et Persona", "امتحان 2026، القسم 1: التجذّر الميداني و <bdi dir=\"ltr\">(Persona)</bdi>")
      ] },
      { id: "m2", title: T("Stage 2: Define (POV, HMW, Benchmark and USP)", "Étape 2 : Définir (POV, HMW, Benchmark et USP)", "المرحلة 2: تحديد الإشكالية والمنافسة و <bdi dir=\"ltr\">(USP)</bdi>"), pages: [
        P("p01", "story", 6, "Solving the wrong problem brilliantly", "Résoudre brillamment le mauvais problème", "تحلّ المشكل الغالط بذكاء كبير"),
        P("p02", "lesson", 16, "POV (Point of View) and HMW (How Might We?)", "POV (Point de vue) et HMW (Comment pourrions-nous ?)", "وجهة النظر <bdi dir=\"ltr\">(POV)</bdi> وسؤال كيفاش ننجّمو <bdi dir=\"ltr\">(HMW)</bdi>"),
        P("p03", "lesson", 15, "Competitive Benchmarking and Positioning Map", "Benchmarking concurrentiel et carte de positionnement", "المقارنة المرجعية <bdi dir=\"ltr\">(Benchmark)</bdi> وخريطة التموقع"),
        P("p04", "lesson", 15, "USP (Unique Selling Proposition) and USP Matrix", "USP (Proposition unique de vente) et matrice USP", "مقترح القيمة الفريد <bdi dir=\"ltr\">(USP)</bdi> ومصفوفة التميّز"),
        P("p05", "quiz", 12, "QCM: Define, Benchmark and USP", "QCM : Définir, Benchmark et USP", "أسئلة اختيار: التحديد، المقارنة و <bdi dir=\"ltr\">(USP)</bdi>"),
        P("p06", "exam", 20, "Exam 2025, Part 3: POV, HMW, Benchmark and USP", "Examen 2025, Partie 3 : POV, HMW, Benchmark et USP", "امتحان 2025، الجزء 3: <bdi dir=\"ltr\">(POV)</bdi>، <bdi dir=\"ltr\">(HMW)</bdi>، المقارنة و <bdi dir=\"ltr\">(USP)</bdi>"),
        P("p07", "exam", 20, "Exam 2026, Section 2: Competitive Benchmark", "Examen 2026, Section 2 : Benchmark concurrentiel", "امتحان 2026، القسم 2: المقارنة المرجعية للمنافسين")
      ] },
      { id: "m3", title: T("Stage 3: Ideate, Innovation Types and Feasibility", "Étape 3 : Idéation, Types d'innovation et Faisabilité", "المرحلة 3: توليد الأفكار، أنواع الابتكار والجدوى"), pages: [
        P("p01", "story", 6, "Diverge before you judge", "Diverger avant de juger", "وسّع الأفكار قبل ما تحكم عليها"),
        P("p02", "lesson", 16, "Divergent and Convergent Ideation (6-3-5, SCAMPER, ICE, MoSCoW)", "Idéation divergente et convergente (6-3-5, SCAMPER, ICE, MoSCoW)", "التفكير المتشعّب والمتقارب: <bdi dir=\"ltr\">(6-3-5)</bdi> و <bdi dir=\"ltr\">(SCAMPER)</bdi> و <bdi dir=\"ltr\">(ICE)</bdi>"),
        P("p03", "lesson", 15, "Doblin's 10 Types of Innovation", "Les 10 types d'innovation de Doblin", "أنواع الابتكار العشرة متاع <bdi dir=\"ltr\">(Doblin)</bdi>"),
        P("p04", "lesson", 16, "The Feasibility Wheel and Sustainable Scalability", "La roue de la faisabilité et la scalabilité durable", "عجلة الجدوى وقابلية التوسّع المستدامة"),
        P("p05", "lab", 12, "Lab: Feasibility Wheel and ICE Prioritisation", "Lab : Roue de la faisabilité et priorisation ICE", "مخبر: عجلة الجدوى وترتيب الأولويات <bdi dir=\"ltr\">(ICE)</bdi>"),
        P("p06", "quiz", 12, "QCM: Ideation, Innovation Types and Feasibility", "QCM : Idéation, Types d'innovation et Faisabilité", "أسئلة اختيار: توليد الأفكار، الابتكار والجدوى"),
        P("p07", "exam", 20, "Exam 2025, Part 4: Innovation Types and Feasibility", "Examen 2025, Partie 4 : Types d'innovation et Faisabilité", "امتحان 2025، الجزء 4: أنواع الابتكار ودراسة الجدوى")
      ] },
      { id: "m4", title: T("Business Models: VPC, BMC, Lean Canvas and Costs", "Modèles d'affaires : VPC, BMC, Lean Canvas et Coûts", "نماذج الأعمال: <bdi dir=\"ltr\">(VPC)</bdi> و <bdi dir=\"ltr\">(BMC)</bdi> و <bdi dir=\"ltr\">(Lean Canvas)</bdi> والتكاليف"), pages: [
        P("p01", "story", 6, "A great idea without a payer is a hobby", "Une grande idée sans payeur est un passe-temps", "فكرة هايلة بلا شكون يخلّص راهي هواية برك"),
        P("p02", "lesson", 15, "Value Proposition Canvas (VPC): Problem-Solution Fit", "Value Proposition Canvas (VPC) : adéquation problème-solution", "لوحة مقترح القيمة <bdi dir=\"ltr\">(VPC)</bdi>: التطابق بين المشكل والحلّ"),
        P("p03", "lesson", 16, "Business Model Canvas (BMC) and Lean Canvas", "Business Model Canvas (BMC) et Lean Canvas", "نموذج العمل التجاري <bdi dir=\"ltr\">(BMC)</bdi> و <bdi dir=\"ltr\">(Lean Canvas)</bdi>"),
        P("p04", "lesson", 15, "Customer Ecosystem, Component Costing and Break-Even", "Écosystème client, chiffrage des coûts et seuil de rentabilité", "منظومة الحريف، تسعير المكوّنات وعتبة المردودية"),
        P("p05", "lab", 12, "Lab: Break-Even and Cash-Flow Simulator", "Lab : Simulateur de seuil de rentabilité et trésorerie", "مخبر: محاكي عتبة المردودية والسيولة"),
        P("p06", "quiz", 12, "QCM: VPC, BMC and Lean Canvas", "QCM : VPC, BMC et Lean Canvas", "أسئلة اختيار: <bdi dir=\"ltr\">(VPC)</bdi> و <bdi dir=\"ltr\">(BMC)</bdi> و <bdi dir=\"ltr\">(Lean Canvas)</bdi>"),
        P("p07", "exam", 20, "Exam 2025, Part 5: BMC, Lean Canvas and VPC", "Examen 2025, Partie 5 : BMC, Lean Canvas et VPC", "امتحان 2025، الجزء 5: <bdi dir=\"ltr\">(BMC)</bdi> و <bdi dir=\"ltr\">(Lean Canvas)</bdi> و <bdi dir=\"ltr\">(VPC)</bdi>"),
        P("p08", "exam", 22, "Exam 2026, Sections 3 and 4: BMC and Component Costing", "Examen 2026, Sections 3 et 4 : BMC et chiffrage des composants", "امتحان 2026، القسمين 3 و 4: <bdi dir=\"ltr\">(BMC)</bdi> وتسعير المكوّنات")
      ] },
      { id: "m5", title: T("Prototype, Test, LCA, Compliance and Pitching", "Prototype, Test, ACV, Conformité et Pitching", "النمذجة، الاختبار، دورة الحياة، المطابقة والعرض"), pages: [
        P("p01", "story", 6, "Ten minutes on stage, zero excuses", "Dix minutes sur scène, zéro excuse", "عشرة دقايق على المسرح وبلا أعذار"),
        P("p02", "lesson", 15, "PoC, Prototype, MVP and Prototyping Tools", "PoC, Prototype, MVP et outils de prototypage", "الفرق بين <bdi dir=\"ltr\">(PoC)</bdi> و <bdi dir=\"ltr\">(Prototype)</bdi> و <bdi dir=\"ltr\">(MVP)</bdi> وأدوات النمذجة <bdi dir=\"ltr\">(outils de prototypage)</bdi>"),
        P("p03", "lesson", 15, "Simplified LCA (ACV), Carbon Footprint and Compliance", "ACV simplifiée, empreinte carbone et conformité", "تحليل دورة الحياة <bdi dir=\"ltr\">(ACV)</bdi>، البصمة الكربونية والمطابقة"),
        P("p04", "lesson", 14, "The 10-Minute INSAT Pitch and Scoring Grid", "Le Pitch INSAT de 10 minutes et la grille de scoring", "العرض التقديمي <bdi dir=\"ltr\">(Pitch)</bdi> في 10 دقايق وشبكة التقييم"),
        P("p05", "quiz", 12, "QCM: Prototype, LCA, Compliance and Pitch", "QCM : Prototype, ACV, Conformité et Pitch", "أسئلة اختيار: النمذجة، <bdi dir=\"ltr\">(ACV)</bdi>، المطابقة والعرض"),
        P("p06", "exam", 15, "Exam 2025, Part 6: Prototype and User Testing", "Examen 2025, Partie 6 : Prototype et Test utilisateur", "امتحان 2025، الجزء 6: النموذج الأوّلي واختبار المستعمل"),
        P("p07", "exam", 18, "Exam 2026, Section 5: Prototype Schematic", "Examen 2026, Section 5 : Schématisation du prototype", "امتحان 2026، القسم 5: رسم مخطّط النموذج الأوّلي")
      ] }
    ]
  });
})();
