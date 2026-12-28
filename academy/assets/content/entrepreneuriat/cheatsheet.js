/* entrepreneuriat cheat sheet */
(function () {
  var X = function (en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; };
  var B = function (t) { return '<bdi dir="ltr">(' + t + ')</bdi>'; };
  var H = function (en, fr, aeb) { return { t: "h2", text: X(en, fr, aeb) }; };
  var M = function (tex, en, fr, aeb) { return { t: "math", tex: tex, caption: X(en, fr, aeb) }; };
  var L = function (items) { return { t: "list", items: items }; };
  window.SHCheat = window.SHCheat || {};
  SHCheat.entrepreneuriat = [
    H("1. Design Thinking 5 Stages & DDRSE", "1. Les 5 étapes du Design Thinking et DDRSE", "1. مراحل التفكير التصميمي الخمسة والتنمية المستدامة"),
    L([
      X("Rule #1 (David Kelley, IDEO): Do not start with technology; start with humans. Iterative, non-linear loop.", "Règle n°1 (David Kelley, IDEO) : Ne pas partir de la technologie, mais de l'humain. Processus itératif et non linéaire.", "القاعدة الأولى متاع " + B("IDEO") + ": ما تبداش بالتكنولوجيا، ابدا بالإنسان، والمسار تكراري موش خطّي."),
      X("5 stages: 1. Empathise -> 2. Define -> 3. Ideate -> 4. Prototype -> 5. Test.", "5 étapes : 1. Empathie -> 2. Définir -> 3. Idéation -> 4. Prototyper -> 5. Tester.", "المراحل الخمسة: التعاطف، التحديد، توليد الأفكار، النمذجة، والاختبار."),
      X("Rigid planning (fixed plan, waterfall) vs Organic emergence (fablab, hackathon, feedback loops). Sustainability (reduce harm) vs Regeneration (restore).", "Planification rigide (waterfall) vs Émergence organique (fablab, hackathon). Durabilité (réduire les dégâts) vs Régénération (restaurer).", "التخطيط الجامد ضد البروز العضوي، والاستدامة (نقص الضرر) ضد التجديد (نصلّحو المحيط)."),
      X("DDRSE / SDGs (ODD): integrate environmental, social and economic impact directly into the business model, never as an afterthought.", "DDRSE / ODD : intégrer l'impact environnemental, social et économique dans le modèle d'affaires lui-même.", "أهداف التنمية المستدامة " + B("ODD") + " لازم تكون داخل نموذج العمل موش زيادة على جنب.")
    ]),
    H("2. Stage 1 (Empathise) & Stage 2 (Define)", "2. Étape 1 (Empathie) et Étape 2 (Définir)", "2. التعاطف وتحديد الإشكالية"),
    L([
      X("Empathy Map: Say, Think, Do, Feel + Pains & Gains (emotions, psychological and behavioural needs, NOT raw demographics).", "Carte d'empathie : Dit, Pense, Fait, Ressent + Douleurs et Gains (besoins émotionnels et comportementaux, PAS de simples stats démographiques).", "خريطة التعاطف تركّز على المشاعر والاحتياجات السلوكية موش الأعمار والإحصائيات برك."),
      X("Persona: concrete archetype with Role objectives, Decisions, Challenges, Pain points, Context (backed by field evidence).", "Persona : profil concret avec Objectifs liés au rôle, Décisions, Défis, Frustrations et Contexte terrain.", "الشخصية النموذجية " + B("Persona") + " تعطي وجه حقيقي للمستعمل مع أهدافو وتحدّياتو من الميدان."),
      X("Customer Journey Map: touchpoints, actions, emotions and friction points step by step (B2C = fast individual; B2B = multi-stakeholder, longer cycle).", "Customer Journey : points de contact, actions, émotions et frictions étape par étape (BtoC vs BtoB).", "رحلة الحريف تبيّن نقاط التماس ونقاط الاحتكاك في كل مرحلة."),
      X("POV formula: [Persona in situation] needs [expected outcome] because [data-backed insight].", "Formule POV : [Persona en situation] a besoin de [résultat attendu] parce que [insight issu du terrain].", "قالب " + B("POV") + ": [المستعمل] يحتاج [نتيجة] خاطر [فهم ميداني]."),
      X("HMW formula: How might we help [persona] to [outcome], given [key constraint]? Open, user-centred, no fixed solution.", "Formule HMW : Comment pourrions-nous aider [persona] à [résultat], en tenant compte de [contrainte] ? Ouverte et sans solution imposée.", "قالب " + B("HMW") + ": كيفاش ننجّمو نعاونو [المستعمل] باش [الهدف] مع [القيد]؟ لازم يكون مفتوح."),
      X("Benchmark (3-5 rivals on persona criteria) -> 2-axis Positioning Map -> USP Winning Zone (User wants it + We do it well + Rivals fail).", "Benchmark (3 à 5 offres) -> Carte de positionnement -> Zone gagnante USP (Voulu par l'utilisateur + Bien fait par nous + Mal couvert par les concurrents).", "المقارنة المرجعية توصل لخريطة التموقع والمنطقة الرابحة في " + B("USP") + ".")
    ]),
    H("3. Stage 3 (Ideate), 10 Types & Feasibility", "3. Étape 3 (Idéation), 10 Types et Faisabilité", "3. توليد الأفكار، أنواع الابتكار والجدوى"),
    M("\\mathrm{ICE} = \\frac{\\mathrm{Impact} + \\mathrm{Confidence} + \\mathrm{Ease}}{3}\\qquad (1\\text{ to }10\\text{ each})", "ICE prioritisation score (convergent phase)", "Score de priorisation ICE (phase convergente)", "مقياس " + B("ICE") + " لترتيب الأفكار في مرحلة التقارب"),
    L([
      X("Diverge (create choices): Brainwriting 6-3-5 (6 people, 3 ideas, 5 rounds), SCAMPER (Substitute, Combine, Adapt, Modify, Put to other use, Eliminate, Reverse), What If.", "Diverger : Brainwriting 6-3-5, SCAMPER, What If.", "التشعّب لتوليد برشا أفكار: " + B("6-3-5") + " و " + B("SCAMPER") + " و " + B("What If") + "."),
      X("Converge (make choices): Affinity Map, Prioritisation Matrix, ICE score, MoSCoW (Must, Should, Could, Won't).", "Converger : Carte d'affinité, Matrice de priorisation, ICE, MoSCoW.", "التقارب لاختيار أحسن فكرة: " + B("ICE") + " و " + B("MoSCoW") + "."),
      X("Doblin's 10 Types: Configuration (Profit Model, Network, Structure, Process), Offering (Product Performance, Product System), Experience (Service, Channel, Brand, Engagement).", "10 types de Doblin : Configuration (4), Offre (2), Expérience (4).", "الأنواع الـ 10 متاع " + B("Doblin") + ": التكوين (4)، العرض (2)، التجربة (4)."),
      X("Feasibility Wheel: Desirability (People) + Feasibility (Technology) + Viability (Business) = Experience Innovation.", "Roue de la faisabilité : Désirabilité + Faisabilité + Viabilité = Innovation d'expérience.", "عجلة الجدوى: الرغبة + الإمكانية التقنية + الجدوى الاقتصادية = ابتكار التجربة.")
    ]),
    H("4. Business Models & Unit Economics", "4. Modèles d'affaires et calculs économiques", "4. نماذج الأعمال والحسابات المالية"),
    M("Q^* = \\frac{F}{P - v}\\qquad \\mathrm{CM} = P - v\\qquad \\mathrm{Profit}(Q) = Q(P - v) - F", "Break-even quantity Q*, unit contribution margin CM (requires P > v), and operating profit", "Seuil de rentabilité Q*, marge sur coût variable CM (exige P > v) et résultat", "عتبة المردودية " + B("Q*") + " وهامش المساهمة " + B("P - v") + " والربح"),
    L([
      X("VPC: Customer Profile (Jobs, Pains, Gains) matched with Value Map (Products/Services, Pain Relievers, Gain Creators).", "VPC : Profil Client (Tâches, Douleurs, Gains) face à la Carte de Valeur (Produits, Réducteurs, Créateurs).", "لوحة " + B("VPC") + " تطابق بين ملفّ الحريف وخريطة القيمة."),
      X("BMC 9 blocks: Customer Segments, Value Proposition (core for SDGs!), Channels, Customer Relationships, Revenue Streams, Key Resources, Key Activities, Key Partners, Cost Structure.", "BMC 9 blocs : Segments, Proposition de valeur (clé pour les ODD !), Canaux, Relations, Revenus, Ressources, Activités, Partenaires, Coûts.", "الـ 9 خانات متاع " + B("BMC") + "، وخانة مقترح القيمة هي الأهمّ لقياس أثر " + B("ODD") + "."),
      X("Lean Canvas: replaces KP/KA/KR/CR with Problem, Solution, Key Metrics and Unfair Advantage.", "Lean Canvas : remplace KP/KA/KR/CR par Problème, Solution, Indicateurs clés et Avantage compétitif.", "لوحة " + B("Lean Canvas") + " تزيد المشكل والحلّ والمؤشّرات والميزة التنافسية."),
      X("Customer Ecosystem: separate End User, Beneficiary, Payer, and Implementation Partners.", "Écosystème client : distinguer Utilisateur final, Bénéficiaire, Payeur et Partenaires.", "منظومة الحريف تفرّق بين المستعمل والمستفيد واللي يخلّص والشركاء.")
    ]),
    H("5. Prototype, LCA, Compliance & 10-Min Pitch", "5. Prototype, ACV, Conformité et Pitch 10 min", "5. النمذجة، دورة الحياة، المطابقة والعرض"),
    L([
      X("PoC = Is it technically feasible? | Prototype = How does it look and get used? (fail fast!) | MVP = Is it viable on the market?", "PoC = Faisable techniquement ? | Prototype = À quoi ressemble l'usage ? (tester vite) | MVP = Viable sur le marché ?", "الفرق: " + B("PoC") + " للتقنية، " + B("Prototype") + " للتجربة والتصليح السريع، و " + B("MVP") + " للسوق."),
      X("LCA (ACV): 1. Functional unit -> 2. Raw materials & manufacturing -> 3. Transport -> 4. Use phase -> 5. End of life (repair, recycle).", "ACV : 1. Unité fonctionnelle -> 2. Matières et fabrication -> 3. Transport -> 4. Utilisation -> 5. Fin de vie.", "تحليل دورة الحياة " + B("ACV") + " يحسب الأثر من المواد الخام حتّى نهاية الحياة."),
      X("One-sentence offer: 'For [target] who [problem], our solution [category + key benefit], unlike [competitor] because [USP].'", "Phrase d'offre : « Pour [cible] qui [problème], notre solution [bénéfice], contrairement à [concurrent] grâce à [USP]. »", "جملة العرض: لفائدة [الفئة] اللي يعانيو من [المشكل]، حلّنا يعطي [الفائدة] بعكس [المنافس] خاطر [الميزة الفريدة]."),
      X("INSAT Scoring Grid: DDRSE & Need (40%) | Innovation, Feasibility & Scalability (20%) | Business Plan & VP (20%) | LCA & Carbon (10%) | Pitch & Team (10%). Max 10 min, all members participate!", "Grille INSAT : DDRSE et besoin (40 %) | Innovation, faisabilité, scalabilité (20 %) | Business plan et VP (20 %) | ACV et carbone (10 %) | Pitch et équipe (10 %). Max 10 min strict !", "شبكة تقييم INSAT: الحاجة و " + B("DDRSE") + " (40%)، الابتكار والجدوى (20%)، نموذج العمل (20%)، " + B("ACV") + " (10%)، العرض (10%). أقصى مدّة 10 دقايق!")
    ])
  ];
})();
