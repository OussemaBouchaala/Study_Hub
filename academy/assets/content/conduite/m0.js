/* conduite - m0 Fondations du changement */
(function () {
  var L = function (en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; };
  var B = function (s) { return '<bdi dir="ltr">(' + s + ')</bdi>'; };
  var S = "assets/img/exams/conduite/", G = "assets/img/gen/conduite/";
  var SL = function (file, n, part, cap) { return { t: "slide", src: S + file, ref: "Conduite · " + part + " · Slide " + n, caption: cap }; };

  /* ---------------- p01 story ---------------- */
  SHContent.page("conduite.m0.p01", {
    subtitle: L("Why a whole course about changing things?", "Pourquoi tout un cours pour changer les choses ?", "علاش كورس كامل باش نبدّلو حاجة؟"),
    blocks: [
      { t: "hero", src: "assets/img/schem/conduite/m0_hero.svg", title: L("A Tunisian textile plant, Monday 8:00", "Une usine textile tunisienne, lundi 8 h", "معمل خياطة في تونس، نهار الاثنين مع 8"),
        text: L(" The paper order forms are gone. Tablets everywhere. Half the workshop smiles, the other half crosses its arms.",
          " Les bons de commande papier ont disparu. Des tablettes partout. La moitié de l'atelier sourit, l'autre moitié croise les bras.",
          " الأوراق متاع الطلبيات تنحّات. تابلات في كل بلاصة. نصّ الورشة فرحانة، والنصّ الآخر مكتّف يديه.") },
      { t: "p", text: L(
        "Youssef spent his summer internship in a clothing factory near Monastir. The management installed an ERP (an integrated software system) to replace paper. The software worked on day one. The people did not. That gap is exactly what this course is about.",
        "Youssef a fait son stage d'été dans une usine de confection près de Monastir. La direction a installé un ERP (progiciel de gestion intégré) pour remplacer le papier. Le logiciel fonctionnait dès le premier jour. Les personnes, non. Cet écart, c'est exactement l'objet de ce cours.",
        "يوسف عمل الستاج متاع الصيف في معمل خياطة قريب من المنستير. الإدارة ركّبت " + B("ERP") + " باش ينحّيو الورق. اللوجيسيال خدم من النهار الأوّل. أما الناس لا. الفرق هذا هو بالضبط موضوع الكورس.") },
      { t: "comic", panels: [
        { who: "youssef", say: L("Dr. Karim, I don't get it. The new system was better in every way, but the workshop chief kept a secret paper notebook for two months!",
          "Docteur Karim, je ne comprends pas. Le nouveau système était meilleur sur tout, mais le chef d'atelier a gardé un cahier papier secret pendant deux mois !",
          "دكتور كريم، ما فهمتش. السيستام الجديد خير في كل شي، أما الشاف متاع الورشة خبّى كرّاس ورق شهرين كاملين!") },
        { who: "karim", say: L("Of course he did. Nobody asked him what he would lose. His notebook was his memory and his power: he was the one who knew where every order was.",
          "Bien sûr. Personne ne lui a demandé ce qu'il allait perdre. Son cahier, c'était sa mémoire et son pouvoir : c'était lui qui savait où était chaque commande.",
          "طبيعي. حتّى حدّ ما سألو شنوّة باش يخسر. الكرّاس هو الذاكرة متاعو والسلطة متاعو: هو الوحيد اللي يعرف وين كل طلبية.") },
        { who: "youssef", say: L("So the problem was not technical.",
          "Donc le problème n'était pas technique.",
          "يعني المشكلة موش تقنية.") },
        { who: "karim", say: L("The technical part is maybe 30 percent. The rest is people: fear, habits, power, meaning. Changing a tool is easy. Changing how people work is the real job of change management.",
          "La partie technique, c'est peut-être 30 %. Le reste, ce sont les personnes : peur, habitudes, pouvoir, sens. Changer un outil, c'est facile. Changer la façon dont les gens travaillent, c'est le vrai métier de la conduite du changement.",
          "الجزء التقني يمكن 30 بالمية. الباقي ناس: خوف، عادات، سلطة، معنى. تبدّل أداة ساهل. تبدّل كيفاش الناس تخدم، هذاكا الخدمة الحقيقية متاع قيادة التغيير <bdi dir=\"ltr\">(conduite du changement)</bdi>.") },
        { who: "youssef", say: L("And this is on the exam on 4 January?",
          "Et c'est à l'examen du 4 janvier ?",
          "وهذا في الامتحان نهار 4 جانفي؟") },
        { who: "karim", say: L("Every year: definitions, models, resistance, and a case study where you play the consultant. We start with the basics: what is change, why does it happen, and what kinds exist.",
          "Chaque année : définitions, modèles, résistances, et une étude de cas où vous jouez le consultant. On commence par les bases : qu'est-ce que le changement, pourquoi il arrive et quels types existent.",
          "كل عام: تعريفات، نماذج، مقاومة، ودراسة حالة <bdi dir=\"ltr\">(étude de cas)</bdi> تلعب فيها دور المستشار <bdi dir=\"ltr\">(consultant)</bdi>. نبداو بالأساس: شنوّة التغيير، علاش يصير، وشنوّة أنواعو.") }
      ] },
      {
 "t": "svg",
 "svg": {
  "en": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"Software against people\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><line x1=\"80\" y1=\"270\" x2=\"770\" y2=\"270\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"270\" x2=\"80\" y2=\"40\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"425\" y=\"304\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">time (weeks)</text><path d=\"M110,80 C260,80 300,80 700,80 L700,95 C520,105 420,240 110,258 Z\" fill=\"#FBE3D6\"/><path d=\"M110,270 L110,80 L740,80\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M110,258 C420,240 520,105 740,92\" fill=\"none\" stroke=\"#009E73\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"420\" y=\"64\" font-size=\"18\" text-anchor=\"middle\" fill=\"#0072B2\" font-weight=\"700\">the software works from day 1</text><text x=\"270\" y=\"160\" font-size=\"20\" text-anchor=\"middle\" fill=\"#A34700\" font-weight=\"700\">the gap to manage</text><text x=\"610\" y=\"215\" font-size=\"18\" text-anchor=\"middle\" fill=\"#00704F\" font-weight=\"700\">people adopt it little by little</text></svg>",
  "fr": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"Le logiciel et les personnes\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><line x1=\"80\" y1=\"270\" x2=\"770\" y2=\"270\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"270\" x2=\"80\" y2=\"40\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"425\" y=\"304\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">temps (semaines)</text><path d=\"M110,80 C260,80 300,80 700,80 L700,95 C520,105 420,240 110,258 Z\" fill=\"#FBE3D6\"/><path d=\"M110,270 L110,80 L740,80\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M110,258 C420,240 520,105 740,92\" fill=\"none\" stroke=\"#009E73\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"420\" y=\"64\" font-size=\"18\" text-anchor=\"middle\" fill=\"#0072B2\" font-weight=\"700\">le logiciel fonctionne dès le jour 1</text><text x=\"270\" y=\"160\" font-size=\"20\" text-anchor=\"middle\" fill=\"#A34700\" font-weight=\"700\">l'écart à conduire</text><text x=\"610\" y=\"215\" font-size=\"18\" text-anchor=\"middle\" fill=\"#00704F\" font-weight=\"700\">les personnes l'adoptent peu à peu</text></svg>",
  "aeb": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"السوفتوير والناس\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><line x1=\"80\" y1=\"270\" x2=\"770\" y2=\"270\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"270\" x2=\"80\" y2=\"40\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"425\" y=\"304\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">الوقت (بالجمعات)</text><path d=\"M110,80 C260,80 300,80 700,80 L700,95 C520,105 420,240 110,258 Z\" fill=\"#FBE3D6\"/><path d=\"M110,270 L110,80 L740,80\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M110,258 C420,240 520,105 740,92\" fill=\"none\" stroke=\"#009E73\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"420\" y=\"64\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#0072B2\" font-weight=\"700\">السوفتوير يخدم من أوّل نهار</text><text x=\"270\" y=\"160\" font-size=\"20\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#A34700\" font-weight=\"700\">الفرق إلّي لازمنا نتلهاو بيه</text><text x=\"610\" y=\"215\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#00704F\" font-weight=\"700\">الناس تتعلّمو شويّة بشويّة</text></svg>"
 },
 "caption": {
  "en": "Illustration: the tool is ready at once, adoption takes time. The coloured gap is the subject of this course (schematic curves, not measured data).",
  "fr": "Illustration : l'outil est prêt tout de suite, l'adoption prend du temps. L'écart coloré est l'objet de ce cours (courbes schématiques, pas des mesures).",
  "aeb": "رسم توضيحي: الأداة حاضرة من أوّل نهار، أما الناس يلزمها وقت. المساحة الملوّنة هي موضوع الكورس (رسم تقريبي، موش قياسات)."
 }
},
      { t: "callout", kind: "tip", title: L("Your map for this course", "Votre carte pour ce cours", "الخريطة متاعك في الكورس هذا"),
        text: L("Six modules, in the order of the course and of the exam:", "Six modules, dans l'ordre du cours et de l'examen :", "ستّة موديلات، بنفس الترتيب متاع الكورس والامتحان:"),
        blocks: [{ t: "list", ordered: true, items: [
          L("Foundations: what change is, why it happens, its types.", "Fondations : ce qu'est le changement, pourquoi il arrive, ses types.", "الأساسيات: شنوّة التغيير، علاش يصير، وأنواعو."),
          L("Stakes, actors and the manager's role (70 percent of projects fail).", "Enjeux, acteurs et rôle du manager (70 % des projets échouent).", "الرهانات <bdi dir=\"ltr\">(enjeux)</bdi>، الفاعلين ودور المدير (70 بالمية من المشاريع تفشل)."),
          L("Resistance to change and communication.", "Résistances au changement et communication.", "مقاومة التغيير والتواصل."),
          L("The models: Lewin, Kotter, ADKAR.", "Les modèles : Lewin, Kotter, ADKAR.", "النماذج: " + B("Lewin, Kotter, ADKAR")),
          L("Diagnostic and the CREER method, used in every written case study since 2022.", "Le diagnostic et la démarche CREER, utilisée dans chaque étude de cas écrite depuis 2022.", "التشخيص والمنهجية " + B("CREER") + " اللي تطيح في كل دراسة حالة مكتوبة من 2022."),
          L("The project: the engineer as a change agent.", "Le projet : l'ingénieur acteur du changement.", "المشروع: المهندس فاعل في التغيير.")
        ] }] },
      { t: "callout", kind: "warning", title: L("How the exam looks", "À quoi ressemble l'examen", "كيفاش يجي الامتحان"),
        text: L("1h30, no documents. Since 2026: a part with sentences to complete and MCQs, then several short cases with MCQs. From 2022 to 2025: one long case study where you must do cadrage, modélisation des acteurs, réflexion stratégique and actions. Both formats are trained in this academy.",
          "1h30, sans documents. Depuis 2026 : une partie avec phrases à compléter et QCM, puis plusieurs cas courts avec QCM. De 2022 à 2025 : une longue étude de cas où il faut faire le cadrage, la modélisation des acteurs, la réflexion stratégique et les actions. Les deux formats sont entraînés ici.",
          "ساعة ونصف، بلا وثائق. من 2026: جزء فيه جمل تكمّلها و " + B("QCM") + " ومن بعد برشا حالات قصيرة بالـ " + B("QCM") + " ومن 2022 لـ 2025: دراسة حالة طويلة لازم تعمل فيها التأطير، نمذجة الفاعلين، التفكير الاستراتيجي والأفعال. الزوز أشكال موجودين هنا.") }
    ]
  });

  /* ---------------- p02 lesson: what is change ---------------- */
  var svgAB = '<svg viewBox="0 0 640 220" role="img" aria-label="A to B"><defs><marker id="ar0" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#555"/></marker></defs>' +
    '<rect x="20" y="60" width="140" height="100" rx="14" fill="#E69F00" opacity=".85"/><text x="90" y="105" text-anchor="middle" font-size="26" font-weight="700" fill="#fff">A</text><text x="90" y="135" text-anchor="middle" font-size="13" fill="#fff">existant</text>' +
    '<rect x="480" y="60" width="140" height="100" rx="14" fill="#009E73" opacity=".9"/><text x="550" y="105" text-anchor="middle" font-size="26" font-weight="700" fill="#fff">B</text><text x="550" y="135" text-anchor="middle" font-size="13" fill="#fff">souhaité</text>' +
    '<path d="M165,110 C260,20 380,200 475,110" fill="none" stroke="#CC79A7" stroke-width="5" stroke-dasharray="10 7" marker-end="url(#ar0)"/>' +
    '<text x="320" y="45" text-anchor="middle" font-size="15" fill="#CC79A7" font-weight="700">transition</text><text x="320" y="200" text-anchor="middle" font-size="12" fill="#777">incertitude, apprentissage, résistances</text></svg>';
  SHContent.page("conduite.m0.p02", {
    subtitle: L("The simplest definition, then what it really means inside a company", "La définition la plus simple, puis ce qu'elle veut vraiment dire dans une entreprise", "أبسط تعريف، ومن بعد شنوّة معناه الحقيقي في شركة"),
    blocks: [
      { t: "h2", text: L("1. Change is a transition", "1. Le changement est une transition", "1. التغيير هو انتقال") },
      { t: "p", text: L(
        "Start simple. The course defines <dfn data-g=\"changement\">change</dfn> as <b>a transition: a process that takes you from one state to another</b>. Before, you are in state A. After, you are in state B. Between the two there is a road, and that road is where everything happens.",
        "Commençons simple. Le cours définit le <dfn data-g=\"changement\">changement</dfn> comme <b>une transition : un processus qui fait qu'on passe d'un état à un autre</b>. Avant, on est dans l'état A. Après, dans l'état B. Entre les deux, il y a un chemin, et c'est sur ce chemin que tout se joue.",
        "نبداو بالساهل. الكورس يعرّف <dfn data-g=\"changement\">التغيير</dfn> كـ <b>انتقال: عملية تخلّيك تتعدّى من حالة لحالة أخرى</b>. قبل، إنتي في الحالة A. بعد، في الحالة B. بيناتهم فمّا ثنية، وفي الثنية هاذي يصير كل شي.") },
      SL("cours_intro_p06.webp", 6, "Introduction", L("The course definition: from state A to state B (organisation, procedure, product).", "Définition du cours : passer d'un état A à un état B (organisation, procédure, produit).", "تعريف الكورس: نتعدّاو من حالة A لحالة B (تنظيم، إجراء، منتوج).")),
      { t: "svg", svg: svgAB, caption: L("The arrow is the change. The dashed line reminds you that the road is never straight.", "La flèche, c'est le changement. Le pointillé rappelle que le chemin n'est jamais droit.", "السهم هو التغيير. الخط المتقطّع يفكّرك إلّي الثنية عمرها ما تكون مستقيمة.") },
      { t: "p", text: L(
        "In a company, the slide gives three concrete examples: going from organisation A to organisation B, from procedure A to procedure B, from selling product A to selling product B. In general terms: change is the modification of a state, a thing or a situation into a new state, thing or situation.",
        "Dans l'entreprise, la diapositive donne trois exemples concrets : passer d'une organisation A à une organisation B, d'une procédure A à une procédure B, de la vente d'un produit A à la vente d'un produit B. En termes généraux : le changement, c'est la modification d'un état, d'une chose, d'une situation pour un nouvel état, chose ou situation.",
        "في الشركة، السلايد تعطي ثلاثة أمثلة: نتعدّاو من تنظيم A لتنظيم B، من إجراء A لإجراء B، من بيع منتوج A لبيع منتوج B. بالعموم: التغيير هو تبديل حالة ولّا حاجة ولّا وضعية بحالة ولّا حاجة ولّا وضعية جديدة.") },
      { t: "table", head: [L("Object", "Objet", "الحاجة"), L("State A", "État A", "الحالة A"), L("State B", "État B", "الحالة B")], rows: [
        [L("Organisation", "Organisation", "التنظيم"), L("One central office decides everything", "Un siège central décide de tout", "مقرّ مركزي يقرّر كل شي"), L("Regional agencies with their own budget", "Agences régionales avec leur propre budget", "وكالات جهوية عندها ميزانية متاعها")],
        [L("Procedure", "Procédure", "الإجراء"), L("Leave requests on paper, signed by 3 people", "Demandes de congé papier signées par 3 personnes", "طلب الكونجي بالورق ويمضيو عليه 3 ناس"), L("Online request, approved in one click", "Demande en ligne, validée en un clic", "طلب أونلاين يتصادق عليه بكليك")],
        [L("Product", "Produit", "المنتوج"), L("A bank sells branch services", "Une banque vend des services en agence", "بنك يبيع خدمات في الفرع"), L("The same bank sells a mobile app", "La même banque vend une application mobile", "نفس البنك يبيع تطبيقة موبايل")]
      ] },
      { t: "callout", kind: "tip", label: L("Intuition", "Intuition", "باش تفهم"), title: L("Moving house", "Le déménagement", "التحويل من دار لدار"),
        text: L("Moving from an old flat in Bab Saadoun to a new one in Ennasr is a change. The new flat can be better, but for a few weeks you cannot find the salt, you take the wrong road home and you miss your neighbours. Organisational change is the same: <b>the transition period is uncomfortable even when B is better than A</b>. That discomfort is what the manager must handle.",
          "Déménager d'un vieil appartement à Bab Saadoun vers un nouveau à Ennasr, c'est un changement. Le nouvel appartement peut être meilleur, mais pendant quelques semaines on ne trouve plus le sel, on se trompe de route et les voisins nous manquent. Le changement organisationnel, c'est pareil : <b>la période de transition est inconfortable même quand B est meilleur que A</b>. C'est cet inconfort que le manager doit gérer.",
          "كي تحوّل من دار قديمة في باب سعدون لدار جديدة في النصر، هذا تغيير. الدار الجديدة تنجم تكون خير، أما جمعتين ولّا ثلاثة ما تلقاش الملح، تغلط في الثنية وتتوحّش الجيران. التغيير في الشركة كيف كيف: <b>مرحلة الانتقال <bdi dir=\"ltr\">(période de transition)</bdi> صعيبة حتّى كي B خير من A</b>. القلق هذا هو اللي لازم المدير يتصرّف فيه.") },
      { t: "h2", text: L("2. Anticipate: the three quotes", "2. Anticiper : les trois citations", "2. نستبقو: الثلاثة مقولات") },
      SL("cours_intro_p02.webp", 2, "Introduction", L("The opening quotes. The keyword is ANTICIPER.", "Les citations d'ouverture. Le mot-clé est ANTICIPER.", "المقولات متاع البداية. الكلمة المفتاح هي ANTICIPER.")),
      { t: "p", text: L(
        "The course opens with three quotes. Madame du Châtelet: the happiest person is the one who wishes least to change their state. Kettering: the world hates change, yet it is the only thing that has made it progress. Nathan Malory: change can frighten, which is human, and frightens even more when it falls on us without warning; doing nothing is running away, while <b>anticipating</b> change means knowing how to face it and succeed.",
        "Le cours s'ouvre sur trois citations. Mme du Châtelet : le plus heureux des hommes est celui qui désire le moins le changement de son état. Kettering : le monde déteste le changement, c'est pourtant la seule chose qui lui a permis de progresser. Nathan Malory : le changement peut faire peur, c'est humain, et d'autant plus s'il nous tombe dessus sans prévenir ; ne rien faire, c'est fuir, alors qu'<b>anticiper</b> le changement, c'est savoir y faire face et le réussir.",
        "الكورس يبدا بثلاثة مقولات. مدام دو شاتليه: أسعد إنسان هو اللي ما يحبّش يبدّل حالتو. كيترينغ: الدنيا تكره التغيير، أما هو الحاجة الوحيدة اللي خلاتها تتقدّم. ناثان مالوري: التغيير يخوّف وهذا طبيعي، ويخوّف أكثر كي يطيح عليك بلا ما تعرف؛ إذا ما عملت شي راك هربت، أما كي <b>تستبق</b> التغيير تعرف كيفاش تواجهو وتنجح فيه.") },
      { t: "callout", kind: "tip", title: L("Why it matters for the exam", "Pourquoi c'est important pour l'examen", "علاش هذا مهمّ للامتحان"),
        text: L("The three quotes carry the whole logic of the course: people naturally prefer stability (resistance is normal), progress needs change (change is necessary), and the answer is <b>anticipation</b> (prepare people before, not after). In a case study, a brutal announcement without preparation is always a mistake you should point out.",
          "Les trois citations portent toute la logique du cours : les personnes préfèrent naturellement la stabilité (la résistance est normale), le progrès a besoin du changement (le changement est nécessaire), et la réponse est l'<b>anticipation</b> (préparer les personnes avant, pas après). Dans une étude de cas, une annonce brutale sans préparation est toujours une erreur à relever.",
          "الثلاثة مقولات فيهم المنطق الكلّ متاع الكورس: الناس بطبيعتها تحبّ الاستقرار (المقاومة طبيعية)، التقدّم يستحقّ التغيير (التغيير ضروري)، والحلّ هو <b>الاستباق</b> (نحضّرو الناس قبل موش بعد). في دراسة حالة <bdi dir=\"ltr\">(étude de cas)</bdi>، إعلان مفاجئ بلا تحضير ديما غلطة لازم تذكرها.") },
      { t: "h2", text: L("3. Going deeper: change is a process, not an event", "3. Plus loin : le changement est un processus, pas un événement", "3. نتعمّقو: التغيير عملية موش حدث") },
      { t: "p", text: L(
        "The word <i>processus</i> in the definition is important. The day the new software is switched on is an event. The change is everything around it: preparing people, training them, living through the dip in performance, correcting problems, and making the new way of working normal. That is why the course later talks about phases (unfreeze, change, refreeze in Lewin; eight steps in Kotter) rather than a single decision.",
        "Le mot <i>processus</i> dans la définition est important. Le jour où le nouveau logiciel est mis en service est un événement. Le changement, c'est tout ce qui l'entoure : préparer les personnes, les former, traverser la baisse de performance, corriger les problèmes et rendre normale la nouvelle façon de travailler. C'est pourquoi le cours parle ensuite de phases (dégel, changement, regel chez Lewin ; huit étapes chez Kotter) plutôt que d'une simple décision.",
        "الكلمة <i>processus</i> في التعريف مهمّة. النهار اللي يشعلو فيه اللوجيسيال الجديد هو حدث. التغيير هو كل شي حواليه: نحضّرو الناس، نكوّنوهم، نتعدّاو من الهبطة في الأداء، نصلّحو المشاكل، ونرجّعو الطريقة الجديدة عادية. هاذاكا علاش الكورس من بعد يحكي على مراحل (ذوبان، تغيير، تجميد عند " + B("Lewin") + " وثمنية مراحل عند " + B("Kotter") + ") موش على قرار واحد.") },
      { t: "callout", kind: "example", title: L("Worked case: Tunisie Telecom style customer service", "Cas résolu : un service client type opérateur télécom", "حالة محلولة: خدمة الحرفاء في شركة اتصالات"),
        text: L("A telecom operator moves its customer service from phone calls to a chatbot plus human agents. State A: 300 agents answer calls. State B: a chatbot answers simple questions, 180 agents handle complex cases and 120 are retrained for sales. Event: the chatbot goes live on 1 March. Process: 4 months before (explain, train, test with a pilot group), the go-live, 6 months after (support, measure satisfaction, adjust scripts, celebrate the first results). If you only manage the event, you fail.",
          "Un opérateur télécom fait passer son service client des appels téléphoniques à un chatbot plus des conseillers humains. État A : 300 conseillers répondent aux appels. État B : un chatbot répond aux questions simples, 180 conseillers traitent les cas complexes et 120 sont reconvertis à la vente. Événement : le chatbot démarre le 1er mars. Processus : 4 mois avant (expliquer, former, tester avec un groupe pilote), le démarrage, 6 mois après (soutenir, mesurer la satisfaction, ajuster, célébrer les premiers résultats). Si on ne gère que l'événement, on échoue.",
          "شركة اتصالات تبدّل خدمة الحرفاء من التليفون لـ " + B("chatbot") + " مع مستشارين. الحالة A: 300 مستشار يجاوبو على التليفون. الحالة B: الشات بوت يجاوب على الأسئلة الساهلة، 180 يتكفّلو بالحالات الصعيبة و 120 يتكوّنو للبيع. الحدث: الشات بوت يخدم نهار 1 مارس. العملية: 4 شهور قبل (نفسّرو، نكوّنو، نجرّبو مع مجموعة تجريبية)، الانطلاق، و 6 شهور بعد (نعاونو، نقيسو رضا الحرفاء، نصلّحو، نحتفلو بالنتائج الأولى). إذا تتصرّف كان في الحدث، تفشل.") },
      { t: "quiz", title: L("Check yourself", "Vérifiez-vous", "ثبّت روحك"), items: [
        { q: L("According to the course, change is first of all...", "Selon le cours, le changement est avant tout...", "حسب الكورس، التغيير قبل كل شي هو..."),
          options: [L("a transition, a process from state A to state B", "une transition, un processus d'un état A à un état B", "انتقال، عملية من حالة A لحالة B"), L("a decision taken by the general manager", "une décision prise par le directeur général", "قرار ياخذو المدير العام"), L("the purchase of new software", "l'achat d'un nouveau logiciel", "شراء لوجيسيال جديد"), L("a reduction of staff", "une réduction d'effectifs", "تنقيص في عدد الخدّامة")],
          answer: 0,
          why: [L("Correct: this is the exact wording of slide 6.", "Exact : c'est la formulation de la diapositive 6.", "صحيح: هذا بالضبط كلام السلايد 6."), L("A decision can start a change, but the change is the whole transition.", "Une décision peut déclencher un changement, mais le changement est toute la transition.", "القرار ينجم يبدا التغيير، أما التغيير هو الانتقال الكلّ."), L("Software is a tool; changing a tool is only one object of change.", "Un logiciel est un outil ; c'est un seul objet de changement possible.", "اللوجيسيال أداة؛ هو حاجة وحدة من الحاجات اللي ننجمو نبدّلوها."), L("Downsizing is one possible consequence, not the definition.", "La réduction d'effectifs est une conséquence possible, pas la définition.", "تنقيص الخدّامة نتيجة ممكنة، موش التعريف.")],
          explain: L("Change = transition = process A to B.", "Changement = transition = processus de A vers B.", "التغيير = انتقال = عملية من A لـ B.") },
        { q: L("Which keyword sums up the three opening quotes?", "Quel mot-clé résume les trois citations d'ouverture ?", "شنوّة الكلمة اللي تلخّص الثلاثة مقولات؟"),
          options: [L("Anticipate", "Anticiper", "نستبقو"), L("Impose", "Imposer", "نفرضو"), L("Wait", "Attendre", "نستنّاو")], answer: 0,
          why: [L("Yes: Malory writes ANTICIPER in capitals.", "Oui : Malory écrit ANTICIPER en majuscules.", "إيه: مالوري كتبها ANTICIPER بالحروف الكبار."), L("Imposing without warning is precisely what makes change frightening.", "Imposer sans prévenir est justement ce qui fait peur.", "الفرض بلا ما تعلم الناس هو بالضبط اللي يخوّف."), L("Doing nothing is 'fuir et reculer', running away.", "Ne rien faire, c'est « fuir et reculer ».", "ما تعمل شي يعني تهرب وترجع لتالي.")],
          explain: L("Anticipating change means being able to face it and succeed.", "Anticiper le changement, c'est savoir y faire face et le réussir.", "كي تستبق التغيير تعرف تواجهو وتنجح فيه.") },
        { type: "tf", q: L("If state B is clearly better than state A, the transition will be comfortable for employees.", "Si l'état B est clairement meilleur que l'état A, la transition sera confortable pour les salariés.", "إذا الحالة B واضح إلّي خير من A، الانتقال باش يكون مريح للخدّامة."), answer: false,
          explain: L("False: even a better destination creates uncertainty, loss of habits and learning effort during the transition.", "Faux : même une meilleure destination crée de l'incertitude, une perte d'habitudes et un effort d'apprentissage pendant la transition.", "غالط: حتّى كي الوجهة خير، الانتقال فيه شكّ، خسارة عادات وجهد باش تتعلّم.") }
      ] }
    ]
  });

  /* ---------------- p03 lesson: why change ---------------- */
  var svgPress = '<svg viewBox="0 0 640 300" role="img" aria-label="pressures"><circle cx="320" cy="150" r="62" fill="#CC79A7"/><text x="320" y="146" text-anchor="middle" font-size="16" fill="#fff" font-weight="700">Entreprise</text><text x="320" y="168" text-anchor="middle" font-size="12" fill="#fff">doit changer</text>' +
    '<g font-size="14" font-weight="700" text-anchor="middle"><rect x="250" y="8" width="140" height="40" rx="10" fill="#0072B2"/><text x="320" y="33" fill="#fff">Client</text><rect x="20" y="210" width="160" height="40" rx="10" fill="#0072B2"/><text x="100" y="235" fill="#fff">Actionnaire</text><rect x="460" y="210" width="160" height="40" rx="10" fill="#0072B2"/><text x="540" y="235" fill="#fff">Collaborateur</text></g>' +
    '<g stroke="#0072B2" stroke-width="3"><line x1="320" y1="50" x2="320" y2="86"/><line x1="160" y1="210" x2="268" y2="182"/><line x1="480" y1="210" x2="372" y2="182"/></g>' +
    '<g font-size="12" fill="#555" text-anchor="middle"><text x="90" y="40">mutations technologiques</text><text x="90" y="80">mondialisation</text><text x="550" y="40">mutations sociologiques</text><text x="550" y="80">évolution réglementaire</text><text x="90" y="130">contexte syndical</text><text x="550" y="130">évolution démographique</text><text x="320" y="285">attente des actionnaires</text></g></svg>';
  SHContent.page("conduite.m0.p03", {
    subtitle: L("Three levels of answer: pressures, Rondeau's four sources, and the five factors", "Trois niveaux de réponse : les pressions, les quatre sources de Rondeau et les cinq facteurs", "ثلاثة مستويات من الجواب: الضغوطات، الأربعة مصادر متاع روندو، والخمسة عوامل"),
    blocks: [
      { t: "h2", text: L("1. Who pushes the company to change?", "1. Qui pousse l'entreprise à changer ?", "1. شكون يدزّ الشركة باش تتبدّل؟") },
      { t: "p", text: L("A company does not change for fun. It changes because someone or something puts pressure on it. Slide 3 puts three stakeholders around the company: the <b>client</b> (wants better, faster, cheaper), the <b>shareholder</b> (actionnaire, wants returns) and the <b>employee</b> (collaborateur, wants meaning, pay, conditions). Around them, the environment moves: technological and sociological mutations, union context, new regulation, demography, globalisation.",
        "Une entreprise ne change pas pour le plaisir. Elle change parce que quelqu'un ou quelque chose fait pression sur elle. La diapositive 3 place trois parties prenantes autour de l'entreprise : le <b>client</b> (veut mieux, plus vite, moins cher), l'<b>actionnaire</b> (veut de la rentabilité) et le <b>collaborateur</b> (veut du sens, un salaire, des conditions). Autour d'eux, l'environnement bouge : mutations technologiques et sociologiques, contexte syndical, évolution réglementaire, démographie, mondialisation.",
        "الشركة ما تتبدّلش للفيشطة. تتبدّل خاطر فمّا شكون ولّا شنوّة يضغط عليها. السلايد 3 تحطّ ثلاثة أطراف <bdi dir=\"ltr\">(parties prenantes)</bdi> حول الشركة: <b>الحريف</b> (يحبّ خير، أسرع، أرخص)، <b>المساهم</b> (يحبّ الربح) و <b>الخدّام</b> (يحبّ معنى، شهرية، ظروف). وحواليهم المحيط يتحرّك: تحوّلات تكنولوجية واجتماعية، النقابة، قوانين جديدة، الديمغرافيا، العولمة.") },
      SL("cours_intro_p03.webp", 3, "Introduction", L("Why change? The three stakeholders and the pressures of the environment.", "Pourquoi changer ? Les trois parties prenantes et les pressions de l'environnement.", "علاش نبدّلو؟ الثلاثة أطراف وضغوطات المحيط.")),
      { t: "svg", svg: svgPress, caption: L("The company sits in the middle of pressures. Each arrow can trigger a change project.", "L'entreprise est au centre des pressions. Chaque flèche peut déclencher un projet de changement.", "الشركة في وسط الضغوطات. كل سهم ينجم يبدا مشروع تغيير.") },
      { t: "h2", text: L("2. Rondeau (1999): four sources of transformation", "2. Rondeau (1999) : quatre sources de transformation", "2. روندو (1999): أربعة مصادر للتحوّل") },
      { t: "p", text: L("Alain Rondeau classified the major sources of transformation of the organisational environment into four families. Learn them with their examples: the exam likes to ask you to identify the source of a change in a case.",
        "Alain Rondeau a classé les sources de transformation majeures de l'environnement organisationnel en quatre familles. Apprenez-les avec leurs exemples : l'examen aime demander d'identifier la source d'un changement dans un cas.",
        "ألان روندو صنّف المصادر الكبار متاع التحوّل في محيط الشركات لأربعة عائلات. احفظهم مع الأمثلة متاعهم: الامتحان يحبّ يسألك تلقى مصدر التغيير في حالة.") },
      SL("cours_intro_p04.webp", 4, "Introduction", L("Rondeau's four sources: economic, technological, political, social.", "Les quatre sources de Rondeau : économique, technologique, politique, sociale.", "الأربعة مصادر متاع روندو: اقتصادي، تكنولوجي، سياسي، اجتماعي.")),
      { t: "table", head: [L("Source", "Source", "المصدر"), L("Course examples", "Exemples du cours", "أمثلة الكورس"), L("Tunisian illustration", "Illustration tunisienne", "مثال من تونس")], rows: [
        [L("Economic", "Économique", "اقتصادي"), L("globalisation, more competition, from a mass economy to a knowledge economy", "mondialisation, accroissement de la concurrence, d'une économie de masse vers une économie du savoir", "العولمة <bdi dir=\"ltr\">(mondialisation)</bdi>، المنافسة تكثر، من اقتصاد الكمّية <bdi dir=\"ltr\">(économie de masse)</bdi> لاقتصاد المعرفة <bdi dir=\"ltr\">(économie du savoir)</bdi>"), L("A car-cable maker in Sousse must match Moroccan and Romanian prices", "Un câblier automobile à Sousse doit s'aligner sur les prix marocains et roumains", "معمل كوابل كراهب في سوسة لازم يلحق أسوام المغرب ورومانيا")],
        [L("Technological", "Technologique", "تكنولوجي"), L("NTIC, data exchange, integrated information systems, ERP", "NTIC, échanges de données, SI intégrés, ERP", "تكنولوجيات المعلومات، تبادل المعطيات، " + B("ERP")), L("A bank launches e-payment and instant transfers", "Une banque lance le paiement électronique et le virement instantané", "بنك يطلق الخلاص الإلكتروني والتحويل الفوري")],
        [L("Political", "Politique", "سياسي"), L("market deregulation, precarious control structures", "dérèglementation des marchés, précarité des structures de contrôle", "تحرير الأسواق <bdi dir=\"ltr\">(dérèglementation des marchés)</bdi>، هياكل رقابة موش ثابتة"), L("A new law on electronic invoicing forces every company to adapt", "Une nouvelle loi sur la facture électronique oblige toutes les entreprises à s'adapter", "قانون جديد على الفاتورة الإلكترونية يلزم كل الشركات تتأقلم")],
        [L("Social", "Sociale", "اجتماعي"), L("diversified workforce, decline of traditions and hierarchy, more autonomy and free choice", "diversification de la main d'œuvre, déclin des traditions et de la hiérarchie, croissance de l'autonomie et du libre arbitre", "يد عاملة متنوّعة <bdi dir=\"ltr\">(diversification de la main d'œuvre)</bdi>، التقاليد والتراتبية تضعف، استقلالية وحرية اختيار أكثر"), L("Young engineers ask for remote work and flat teams", "Les jeunes ingénieurs demandent le télétravail et des équipes horizontales", "المهندسين الشبان يطلبو الخدمة من الدار وفرق بلا تراتبية برشا")]
      ] },
      { t: "h2", text: L("3. The five main factors that trigger change", "3. Les cinq principaux facteurs suscitant le changement", "3. الخمسة عوامل الرئيسية اللي يولّدو التغيير") },
      { t: "p", text: L("Rondeau looks outside the company. Slide 5 gives a second reading, closer to what you will name in a case: five factors, each with an example.",
        "Rondeau regarde à l'extérieur de l'entreprise. La diapositive 5 donne une deuxième lecture, plus proche de ce que vous nommerez dans un cas : cinq facteurs, chacun avec un exemple.",
        "روندو يشوف برّا الشركة. السلايد 5 تعطي قراءة ثانية، أقرب للي باش تسمّيه في حالة: خمسة عوامل، كل واحد بمثال.") },
      SL("cours_intro_p05.webp", 5, "Introduction", L("Five factors: technology, strategy, culture, power, configuration.", "Cinq facteurs : technologie, stratégie, culture, pouvoir, configuration.", "خمسة عوامل: تكنولوجيا <bdi dir=\"ltr\">(technologie)</bdi>، استراتيجية <bdi dir=\"ltr\">(stratégie)</bdi>، ثقافة <bdi dir=\"ltr\">(culture)</bdi>، سلطة <bdi dir=\"ltr\">(pouvoir)</bdi>، تشكيلة <bdi dir=\"ltr\">(configuration)</bdi>.")),
      { t: "table", head: [L("Factor", "Facteur", "العامل"), L("Course example", "Exemple du cours", "مثال الكورس"), L("Question to ask in a case", "Question à se poser dans un cas", "السؤال اللي تسألو في حالة")], rows: [
        [L("Technology", "Technologie", "التكنولوجيا"), L("modifying an information system", "modification d'un SI", "تبديل نظام معلومات"), L("Is a new tool, machine or software arriving?", "Un nouvel outil, une machine, un logiciel arrive-t-il ?", "فمّا أداة، ماكينة ولّا لوجيسيال جديد؟")],
        [L("Strategy", "Stratégie", "الاستراتيجية <bdi dir=\"ltr\">(Stratégie)</bdi>"), L("changing the core business", "changement d'un cœur de métier", "تبديل المهنة الأساسية <bdi dir=\"ltr\">(cœur de métier)</bdi>"), L("Does the company sell something else, or to someone else?", "L'entreprise vend-elle autre chose, ou à quelqu'un d'autre ?", "الشركة ولّات تبيع حاجة أخرى ولّا لناس أخرين؟")],
        [L("Culture", "Culture", "الثقافة"), L("modifying the company's values", "modification des valeurs de l'entreprise", "تبديل قيم الشركة"), L("Are values, habits, 'the way we do things here' changing?", "Les valeurs, les habitudes, « la façon de faire ici » changent-elles ?", "القيم والعادات و'كيفاش نخدمو هوني' قاعدين يتبدّلو؟")],
        [L("Power", "Pouvoir", "السلطة"), L("adapting to regulation in force", "adaptation à la réglementation en vigueur", "التأقلم مع القوانين المعمول بها <bdi dir=\"ltr\">(réglementation en vigueur)</bdi>"), L("Is an outside authority (law, regulator, parent company) imposing it?", "Une autorité extérieure (loi, régulateur, maison mère) l'impose-t-elle ?", "فمّا سلطة من برّا (قانون، هيئة، الشركة الأم) تفرضو؟")],
        [L("Configuration", "Configuration", "التشكيلة"), L("adapting to structural constraints", "adaptation à des contraintes structurelles", "التأقلم مع قيود هيكلية <bdi dir=\"ltr\">(contraintes structurelles)</bdi>"), L("Is the structure (sites, size, merger, organisation chart) changing?", "La structure (sites, taille, fusion, organigramme) change-t-elle ?", "الهيكلة (مواقع، حجم، اندماج، الأورغانيغرام <bdi dir=\"ltr\">(organigramme)</bdi>) قاعدة تتبدّل؟")]
      ] },
      { t: "callout", kind: "tip", label: L("Intuition", "Intuition", "باش تفهم"), title: L("Outside sources, inside factors", "Sources externes, facteurs internes", "مصادر من برّا، عوامل من داخل"),
        text: L("Think of Rondeau's sources as the weather (it comes from outside and nobody controls it) and the five factors as what you change in your house because of the weather (the heating = technology, where you live = strategy, family habits = culture, house rules imposed by the landlord = power, the layout of rooms = configuration).",
          "Voyez les sources de Rondeau comme la météo (elle vient de l'extérieur, personne ne la contrôle) et les cinq facteurs comme ce que vous changez dans votre maison à cause de la météo (le chauffage = technologie, l'endroit où vous vivez = stratégie, les habitudes de la famille = culture, le règlement imposé par le propriétaire = pouvoir, la disposition des pièces = configuration).",
          "تصوّر المصادر متاع روندو كيف الطقس (يجي من برّا وحتّى حدّ ما يتحكّم فيه) والخمسة عوامل كيف الحاجات اللي تبدّلها في دارك بسبب الطقس (الشوفاج = تكنولوجيا، وين تسكن = استراتيجية، عادات العايلة = ثقافة، القواعد اللي يفرضها مولى الدار = سلطة، ترتيب البيوت = تشكيلة).") },
      { t: "callout", kind: "example", title: L("Worked case: one change, several factors", "Cas résolu : un changement, plusieurs facteurs", "حالة محلولة: تغيير واحد، برشا عوامل"),
        text: L("A Tunisian pharmaceutical lab must comply with new European GMP rules to export, so it installs a traceability system and reorganises its quality department. Source (Rondeau): economic (export, competition) and political (regulation). Factors: power (regulation in force), technology (traceability IS), configuration (quality department reorganised). In an exam answer, <b>name several factors and justify each with a fact from the text</b>. That is where the points are.",
          "Un laboratoire pharmaceutique tunisien doit se conformer aux nouvelles règles BPF européennes pour exporter : il installe un système de traçabilité et réorganise son service qualité. Source (Rondeau) : économique (export, concurrence) et politique (réglementation). Facteurs : pouvoir (réglementation en vigueur), technologie (SI de traçabilité), configuration (service qualité réorganisé). Dans une copie, <b>nommez plusieurs facteurs et justifiez chacun par un fait du texte</b>. C'est là que sont les points.",
          "مخبر أدوية تونسي لازم يطبّق قواعد أوروبية جديدة باش يصدّر، يركّب نظام تتبّع <bdi dir=\"ltr\">(système de traçabilité)</bdi> ويعاود ينظّم قسم الجودة <bdi dir=\"ltr\">(service qualité)</bdi>. المصدر (روندو): اقتصادي (تصدير، منافسة) وسياسي (قوانين). العوامل: سلطة (القوانين)، تكنولوجيا (نظام التتبّع)، تشكيلة (قسم الجودة تنظّم من جديد). في ورقة الامتحان، <b>سمّي برشا عوامل وبرّر كل واحد بمعلومة من النصّ</b>. غادي وين النقاط.") },
      { t: "quiz", title: L("Check yourself", "Vérifiez-vous", "ثبّت روحك"), items: [
        { q: L("The arrival of an ERP to replace Excel files is, among the five factors, mainly...", "L'arrivée d'un ERP à la place des fichiers Excel relève surtout du facteur...", "دخول " + B("ERP") + " في بلاصة فيشيات " + B("Excel") + " يرجع خاصّة للعامل..."),
          options: [L("technology", "technologie", "التكنولوجيا"), L("culture", "culture", "الثقافة"), L("power", "pouvoir", "السلطة"), L("strategy", "stratégie", "الاستراتيجية <bdi dir=\"ltr\">(Stratégie)</bdi>")], answer: 0,
          why: [L("Yes: the slide's own example is 'modification d'un SI'.", "Oui : l'exemple même de la diapositive est « modification d'un SI ».", "إيه: المثال متاع السلايد بيدّو هو تبديل نظام معلومات."), L("Culture is about values; it may follow later, but it is not the trigger.", "La culture concerne les valeurs ; elle peut suivre, mais ce n'est pas le déclencheur.", "الثقافة تخصّ القيم؛ تنجم تجي من بعد أما موش هي اللي بدات."), L("Power is about regulation or authority imposing the change.", "Le pouvoir concerne une réglementation ou une autorité qui impose.", "السلطة تخصّ قانون ولّا جهة تفرض."), L("Strategy would mean changing what the company sells.", "La stratégie, ce serait changer ce que l'entreprise vend.", "الاستراتيجية معناها تبدّل شنوّة تبيع الشركة.")],
          explain: L("Technology = new tools, IS, processes and equipment.", "Technologie = nouveaux outils, SI, procédés et équipements.", "التكنولوجيا = أدوات، أنظمة معلومات، طرق ومعدّات جديدة.") },
        { q: L("'Évolution d'une économie de masse vers une économie du savoir' is a source of which nature (Rondeau)?", "« Évolution d'une économie de masse vers une économie du savoir » est une source de quelle nature (Rondeau) ?", "'الانتقال من اقتصاد الكمّية لاقتصاد المعرفة' مصدر من أي نوع (روندو)؟"),
          options: [L("economic", "économique", "اقتصادي"), L("technological", "technologique", "تكنولوجي"), L("social", "sociale", "اجتماعي"), L("political", "politique", "سياسي")], answer: 0,
          why: [L("Correct: it is listed under 'sources de nature économique' with globalisation and competition.", "Exact : elle est listée sous « sources de nature économique » avec mondialisation et concurrence.", "صحيح: موجودة تحت المصادر الاقتصادية مع العولمة والمنافسة."), L("Tempting because knowledge suggests technology, but the slide places it in economics.", "Tentant car le savoir évoque la technologie, mais la diapositive la place en économie.", "تغري خاطر المعرفة تفكّر في التكنولوجيا، أما السلايد تحطّها في الاقتصاد."), L("Social sources are workforce, traditions and autonomy.", "Les sources sociales sont la main d'œuvre, les traditions et l'autonomie.", "المصادر الاجتماعية هي اليد العاملة، التقاليد والاستقلالية."), L("Political sources are deregulation and control structures.", "Les sources politiques sont la dérèglementation et les structures de contrôle.", "المصادر السياسية هي تحرير الأسواق وهياكل الرقابة.")],
          explain: L("Economic: globalisation, competition, mass-to-knowledge economy.", "Économique : mondialisation, concurrence, économie de masse vers économie du savoir.", "اقتصادي: عولمة، منافسة، من الكمّية للمعرفة.") },
        { q: L("A company must adapt to a new law on personal data. Which factor?", "Une entreprise doit s'adapter à une nouvelle loi sur les données personnelles. Quel facteur ?", "شركة لازم تتأقلم مع قانون جديد على المعطيات الشخصية. شنوّة العامل؟"),
          options: [L("power", "pouvoir", "السلطة"), L("configuration", "configuration", "التشكيلة"), L("culture", "culture", "الثقافة")], answer: 0,
          why: [L("Yes: 'le pouvoir: adaptation à la réglementation en vigueur'.", "Oui : « le pouvoir : adaptation à la réglementation en vigueur ».", "إيه: السلطة = التأقلم مع القوانين المعمول بها."), L("Configuration is about structural constraints, not law.", "La configuration concerne les contraintes structurelles, pas la loi.", "التشكيلة تخصّ القيود الهيكلية موش القانون."), L("Culture is about values.", "La culture concerne les valeurs.", "الثقافة تخصّ القيم.")],
          explain: L("Regulation = power factor.", "Réglementation = facteur pouvoir.", "القوانين = عامل السلطة.") }
      ] }
    ]
  });

  /* ---------------- p04 lesson: types ---------------- */
  var svgScale = '<svg viewBox="0 0 640 170" role="img" aria-label="scale"><defs><linearGradient id="gr0" x1="0" x2="1"><stop offset="0" stop-color="#56B4E9"/><stop offset="1" stop-color="#D55E00"/></linearGradient></defs><rect x="40" y="70" width="560" height="22" rx="11" fill="url(#gr0)"/>' +
    '<g font-size="13" text-anchor="middle" fill="#333"><text x="80" y="55" font-weight="700">incrémental</text><text x="80" y="120">petits pas</text><text x="80" y="138">partiel, évolutif</text><text x="320" y="55" font-weight="700">transformation</text><text x="320" y="120">plusieurs services</text><text x="560" y="55" font-weight="700">rupture</text><text x="560" y="120">global, radical</text><text x="560" y="138">stratégique et culturel</text></g></svg>';
  SHContent.page("conduite.m0.p04", {
    subtitle: L("From the three types of the slide to the vocabulary used in the 2026 MCQs", "Des trois types de la diapositive au vocabulaire des QCM 2026", "من الثلاثة أنواع متاع السلايد للمفردات متاع " + B("QCM") + " 2026"),
    blocks: [
      { t: "h2", text: L("1. The three types of the course", "1. Les trois types du cours", "1. الثلاثة أنواع متاع الكورس") },
      { t: "p", text: L("Slide 7 lists three types of change. They go from the individual to the whole organisation:",
        "La diapositive 7 liste trois types de changements. Ils vont de l'individu à toute l'organisation :",
        "السلايد 7 تعدّد ثلاثة أنواع من التغيير. يمشيو من الفرد للشركة الكلّ:") },
      SL("cours_intro_p07.webp", 7, "Introduction", L("Types of change: behaviour, culture, organisation.", "Types de changements : comportement, culture, organisation.", "أنواع التغيير: سلوك، ثقافة، تنظيم.")),
      { t: "list", items: [
        L("<b>Change of behaviour</b>: what people do every day (using the app instead of the phone, wearing safety equipment, answering clients within 24 hours).", "<b>Changement de comportement</b> : ce que les personnes font chaque jour (utiliser l'application au lieu du téléphone, porter les EPI, répondre aux clients sous 24 h).", "<b>تغيير السلوك</b> <bdi dir=\"ltr\">(changement de comportement)</bdi>: شنوّة يعملو الناس كل نهار (يستعملو التطبيقة في بلاصة التليفون، يلبسو معدّات السلامة <bdi dir=\"ltr\">(EPI)</bdi>، يجاوبو الحرفاء في 24 ساعة)."),
        L("<b>Change of culture</b>: shared values and beliefs, 'how we do things here' (from 'never admit a mistake' to 'we learn from mistakes').", "<b>Changement de culture</b> : valeurs et croyances partagées, « comment on fait ici » (de « ne jamais avouer une erreur » à « on apprend de ses erreurs »).", "<b>تغيير الثقافة</b> <bdi dir=\"ltr\">(changement de culture)</bdi>: القيم والقناعات المشتركة، 'كيفاش نخدمو هوني' (من 'عمرك ما تعترف بغلطة' لـ 'نتعلّمو من الغلطات')."),
        L("<b>Organisational change</b>: structure, roles, processes, links of authority (merging two departments, creating a project team).", "<b>Changement organisationnel</b> : structure, rôles, processus, liens d'autorité (fusionner deux services, créer une équipe projet).", "<b>تغيير تنظيمي</b> <bdi dir=\"ltr\">(Changement organisationnel)</bdi>: الهيكلة <bdi dir=\"ltr\">(structure)</bdi>، الأدوار <bdi dir=\"ltr\">(rôles)</bdi>، الإجراءات <bdi dir=\"ltr\">(processus)</bdi>، علاقات السلطة (ندمجو زوز أقسام، نعملو فريق مشروع <bdi dir=\"ltr\">(équipe projet)</bdi>).")
      ] },
      { t: "callout", kind: "tip", label: L("Intuition", "Intuition", "باش تفهم"), title: L("The iceberg", "L'iceberg", "جبل الثلج"),
        text: L("Behaviour is the visible tip of the iceberg. Culture is the huge hidden part under water: slower and harder to move. Organisation is the shape of the iceberg. You can change a behaviour in weeks; a culture takes years. Microsoft under Nadella (case study 1) is a cultural change, and it took years.",
          "Le comportement est la pointe visible de l'iceberg. La culture est l'énorme partie cachée sous l'eau : plus lente et plus difficile à bouger. L'organisation est la forme de l'iceberg. On change un comportement en semaines ; une culture en années. Microsoft sous Nadella (étude de cas 1) est un changement culturel, et il a pris des années.",
          "السلوك هو الراس اللي يبان من جبل الثلج. الثقافة هي الجزء الكبير المخبّي تحت الماء: أبطأ وأصعب باش يتحرّك. التنظيم هو الشكل متاع الجبل. السلوك تبدّلو في جمعات؛ الثقافة في سنين. " + B("Microsoft") + " مع نادالا (دراسة الحالة 1) تغيير ثقافي وخذا سنين.") },
      { t: "h2", text: L("2. Organisational change: the official definition", "2. Le changement organisationnel : la définition officielle", "2. التغيير التنظيمي: التعريف الرسمي") },
      SL("cours_intro_p08.webp", 8, "Introduction", L("Definition of organisational change, and global versus partial change.", "Définition du changement organisationnel, et changement global ou partiel.", "تعريف التغيير التنظيمي <bdi dir=\"ltr\">(changement organisationnel)</bdi>، والتغيير الشامل <bdi dir=\"ltr\">(changement global)</bdi> والجزئي <bdi dir=\"ltr\">(partiel)</bdi>.")),
      { t: "callout", kind: "tip", title: L("Learn it by heart", "À savoir par cœur", "احفظها بالحرف"),
        text: L("« Modification <b>durable</b> apportée à l'<b>environnement</b>, la <b>structure</b> ou au <b>personnel</b> d'une organisation en vue d'une <b>amélioration significative</b> de son fonctionnement et de ses résultats. » Four keywords to quote: lasting, environment / structure / personnel, significant improvement, functioning and results.",
          "« Modification <b>durable</b> apportée à l'<b>environnement</b>, la <b>structure</b> ou au <b>personnel</b> d'une organisation en vue d'une <b>amélioration significative</b> de son fonctionnement et de ses résultats. » Quatre mots-clés à citer : durable, environnement / structure / personnel, amélioration significative, fonctionnement et résultats.",
          "« Modification <b>durable</b> apportée à l'<b>environnement</b>, la <b>structure</b> ou au <b>personnel</b> d'une organisation en vue d'une <b>amélioration significative</b> de son fonctionnement et de ses résultats. » أربعة كلمات مفاتيح لازم تذكرهم: دائم، المحيط / الهيكلة / الأفراد، تحسين واضح، السير والنتائج <bdi dir=\"ltr\">(fonctionnement et résultats)</bdi>.") },
      { t: "p", text: L("The word <b>durable</b> excludes a temporary reorganisation (a two-week emergency plan is not organisational change). The words <b>amélioration significative</b> remind you that change has a purpose: performance. If nothing improves, it was movement, not change.",
        "Le mot <b>durable</b> exclut une réorganisation temporaire (un plan d'urgence de deux semaines n'est pas un changement organisationnel). Les mots <b>amélioration significative</b> rappellent que le changement a un but : la performance. Si rien ne s'améliore, c'était de l'agitation, pas du changement.",
        "الكلمة <b>durable</b> تنحّي إعادة التنظيم المؤقّتة (مخطط استعجالي <bdi dir=\"ltr\">(plan d'urgence)</bdi> متاع جمعتين موش تغيير تنظيمي). والكلمات <b>amélioration significative</b> تفكّرك إلّي التغيير عندو هدف: الأداء <bdi dir=\"ltr\">(performance)</bdi>. إذا حتّى شي ما تحسّن، هذاكا حركة موش تغيير.") },
      { t: "compare", a: { label: L("Global change", "Changement global", "تغيير شامل"), text: L("Concerns all activities, services and units. More complex, bigger impact on overall performance. Example: a merger of two banks.", "Concerne l'ensemble des activités, services et unités. Plus complexe, plus d'impact sur la performance globale. Exemple : la fusion de deux banques.", "يشمل الأنشطة <bdi dir=\"ltr\">(activités)</bdi> والأقسام <bdi dir=\"ltr\">(services)</bdi> والوحدات <bdi dir=\"ltr\">(unités)</bdi> الكلّ. أصعب وتأثيرو أكبر على الأداء العام <bdi dir=\"ltr\">(performance globale)</bdi>. مثال: اندماج <bdi dir=\"ltr\">(fusion)</bdi> زوز بنوك.") }, aKind: "bad",
        b: { label: L("Partial change", "Changement partiel", "تغيير جزئي"), text: L("Concerns only part of the organisation. Less complex, usually less impact on global performance. Example: a new scheduling tool in the maintenance team only.", "Ne concerne qu'une partie de l'organisation. Moins complexe, généralement moins d'impact sur la performance globale. Exemple : un nouvel outil de planning dans la seule équipe de maintenance.", "يخصّ جزء برك من الشركة. أسهل وعادة تأثيرو أقلّ على الأداء العام <bdi dir=\"ltr\">(performance globale)</bdi>. مثال: أداة تخطيط <bdi dir=\"ltr\">(outil de planning)</bdi> جديدة في فريق الصيانة <bdi dir=\"ltr\">(équipe de maintenance)</bdi> برك.") }, bKind: "good" },
      { t: "h2", text: L("3. More vocabulary used in exams", "3. Vocabulaire complémentaire utilisé à l'examen", "3. مفردات أخرى تطيح في الامتحان") },
      { t: "p", text: L("The 2026 exam asked you to <i>qualify</i> a change with expressions that go beyond slide 7. Here is the scale you need, from the smallest to the most radical:",
        "L'examen 2026 demandait de <i>qualifier</i> un changement avec des expressions qui vont au-delà de la diapositive 7. Voici l'échelle à connaître, du plus petit au plus radical :",
        "امتحان 2026 طلب باش <i>توصف</i> تغيير بعبارات أكثر من السلايد 7. هاذي السلّم <bdi dir=\"ltr\">(échelle)</bdi> اللي لازم تعرفو، من الأصغر للأقوى:") },
      { t: "svg", svg: svgScale, caption: L("From incremental (small steps) to rupture (radical). The previous-year course calls them évolutif and de rupture.", "De l'incrémental (petits pas) à la rupture (radical). Le cours des années précédentes parle de changement évolutif et de rupture.", "من التدريجي (خطوات صغيرة) للقطيعة (جذري). الكورس متاع السنين اللي فاتت يسمّيهم évolutif و de rupture.") },
      { t: "table", head: [L("Expression", "Expression", "العبارة"), L("Meaning", "Sens", "المعنى"), L("Clue in a case text", "Indice dans le texte d'un cas", "العلامة في نصّ الحالة")], rows: [
        [L("Incremental (small steps) / evolutionary", "Incrémental (à petits pas) / évolutif", "تدريجي <bdi dir=\"ltr\">(incrémental)</bdi> / تطوّري <bdi dir=\"ltr\">(évolutif)</bdi>"), L("continuous improvement of the existing", "amélioration continue de l'existant", "تحسين مستمرّ <bdi dir=\"ltr\">(amélioration continue)</bdi> للموجود"), L("'progressively', 'one site first', 'adjust'", "« progressivement », « un site d'abord », « ajuster »", "'شويّة بشويّة'، 'موقع واحد في الأوّل'")],
        [L("Technological with organisational impact", "Technologique avec impact organisationnel", "تكنولوجي بتأثير تنظيمي <bdi dir=\"ltr\">(technologique avec impact organisationnel)</bdi>"), L("a new tool that also changes roles, flows and coordination", "un nouvel outil qui modifie aussi rôles, flux et coordination", "أداة جديدة تبدّل زادة الأدوار والتدفّقات والتنسيق"), L("'digital tool', 'internal processes', '3 sites'", "« outil numérique », « processus internes », « 3 sites »", "'أداة رقمية <bdi dir=\"ltr\">(outil numérique)</bdi>'، 'إجراءات داخلية <bdi dir=\"ltr\">(processus internes)</bdi>'")],
        [L("Organisational and managerial", "Organisationnel et managérial", "تنظيمي وإداري <bdi dir=\"ltr\">(organisationnel et managérial)</bdi>"), L("new way of working, new role of managers", "nouveau mode de travail, nouveau rôle des managers", "طريقة خدمة جديدة ودور جديد للمديرين"), L("'transversal', 'managers must lead...'", "« transversal », « les managers doivent piloter... »", "'عرضي <bdi dir=\"ltr\">(transversal)</bdi>'، 'المديرين لازم يقودو'")],
        [L("Strategic and cultural", "Stratégique et culturel", "استراتيجي وثقافي <bdi dir=\"ltr\">(stratégique et culturel)</bdi>"), L("changes the business model and the identity", "modifie le modèle d'affaires et l'identité", "يبدّل نموذج العمل <bdi dir=\"ltr\">(modèle d'affaires)</bdi> والهوية"), L("'merger', 'new positioning', 'two cultures'", "« fusion », « nouveau positionnement », « deux cultures »", "'اندماج <bdi dir=\"ltr\">(fusion)</bdi>'، 'تموقع جديد <bdi dir=\"ltr\">(nouveau positionnement)</bdi>'، 'زوز ثقافات'")],
        [L("Rupture (radical)", "De rupture (radical)", "قطيعة (جذري)"), L("breaks with the past quickly; high resistance", "rompt rapidement avec le passé ; forte résistance", "يقطع مع الماضي بسرعة؛ مقاومة <bdi dir=\"ltr\">(résistance)</bdi> قوية"), L("'urgency', 'the house is burning', 'within 6 months'", "« urgence », « la maison brûle », « sous 6 mois »", "'استعجال'، 'الدار تشعل'، 'في 6 شهور'")]
      ] },
      { t: "callout", kind: "warning", title: L("Classic trap", "Piège classique", "فخّ معروف"),
        text: L("A change is rarely of a single type. A new digital tool deployed on 3 sites without consultation is <b>technological with organisational impact</b>, not purely technological. In MCQs, the most complete correct answer usually wins; in written answers, combine types and justify.",
          "Un changement est rarement d'un seul type. Un nouvel outil numérique déployé sur 3 sites sans concertation est <b>technologique avec impact organisationnel</b>, pas purement technologique. Dans les QCM, la réponse juste la plus complète l'emporte généralement ; à l'écrit, combinez les types et justifiez.",
          "التغيير نادرا ما يكون من نوع واحد. أداة رقمية جديدة في 3 مواقع بلا تشاور هي <b>تكنولوجية بتأثير تنظيمي</b>، موش تكنولوجية برك. في الـ " + B("QCM") + " عادة الجواب الصحيح الأكمل هو اللي يربح؛ في الكتابة، جمّع الأنواع وبرّر.") },
      { t: "callout", kind: "example", title: L("Worked case: qualify three changes", "Cas résolu : qualifier trois changements", "حالة محلولة: نوصفو ثلاثة تغييرات"),
        text: L("(1) A Sfax olive-oil company adds a QR code on bottles for traceability: technological, partial, incremental. (2) A public hospital moves to electronic patient records in every department, with new roles for nurses: technological with organisational impact, global. (3) Two engineering firms merge and must build one culture and one offer: strategic and cultural, global, rupture.",
          "(1) Une huilerie de Sfax ajoute un QR code sur les bouteilles pour la traçabilité : technologique, partiel, incrémental. (2) Un hôpital public passe au dossier patient électronique dans tous les services, avec de nouveaux rôles pour les infirmiers : technologique avec impact organisationnel, global. (3) Deux bureaux d'études fusionnent et doivent construire une seule culture et une seule offre : stratégique et culturel, global, de rupture.",
          "(1) معصرة زيت في صفاقس تزيد " + B("QR code") + " على القراعي للتتبّع: تكنولوجي، جزئي، تدريجي. (2) سبيطار عمومي يتعدّى للملف الطبي الإلكتروني في الأقسام الكلّ، مع أدوار جديدة للفرملية: تكنولوجي بتأثير تنظيمي، شامل. (3) زوز مكاتب دراسات يندمجو ولازم يبنيو ثقافة وحدة وعرض واحد: استراتيجي وثقافي، شامل، قطيعة.") },
      { t: "quiz", title: L("Check yourself", "Vérifiez-vous", "ثبّت روحك"), items: [
        { q: L("Which word in the definition of organisational change excludes a two-week emergency plan?", "Quel mot de la définition du changement organisationnel exclut un plan d'urgence de deux semaines ?", "شنوّة الكلمة في تعريف التغيير التنظيمي اللي تنحّي مخطط استعجالي متاع جمعتين؟"),
          options: [L("durable (lasting)", "durable", "durable (دائم)"), L("personnel", "personnel", "الأفراد"), L("environment", "environnement", "المحيط")], answer: 0,
          why: [L("Yes: organisational change is a lasting modification.", "Oui : le changement organisationnel est une modification durable.", "إيه: التغيير التنظيمي تبديل دائم."), L("Personnel is one of the objects modified, it says nothing about duration.", "Le personnel est un objet modifié, cela ne dit rien de la durée.", "الأفراد حاجة من اللي يتبدّلو، ما يقولش شي على المدّة."), L("Environment is also an object, not a duration.", "L'environnement est aussi un objet, pas une durée.", "المحيط زادة حاجة موش مدّة.")],
          explain: L("Durable = lasting.", "Durable = qui dure.", "دائم = يقعد.") },
        { q: L("A merger of two consulting divisions with different cultures is best qualified as...", "La fusion de deux divisions de conseil aux cultures différentes se qualifie le mieux comme...", "اندماج زوز أقسام استشارة بثقافات مختلفة أحسن وصف ليه هو..."),
          options: [L("strategic and cultural change", "un changement stratégique et culturel", "تغيير استراتيجي وثقافي"), L("incremental change", "un changement incrémental", "تغيير تدريجي"), L("purely structural change", "un changement uniquement structurel", "تغيير هيكلي برك"), L("partial change", "un changement partiel", "تغيير جزئي")], answer: 0,
          why: [L("Correct: it changes the business positioning and two identities must merge.", "Exact : le positionnement change et deux identités doivent fusionner.", "صحيح: التموقع يتبدّل وزوز هويات لازم يندمجو."), L("A merger is not a small step.", "Une fusion n'est pas un petit pas.", "الاندماج موش خطوة صغيرة."), L("'Uniquement' is the trap: structure changes, but culture is the core issue.", "« Uniquement » est le piège : la structure change, mais la culture est l'enjeu central.", "'برك' هي الفخّ: الهيكلة تتبدّل أما الثقافة هي المشكل الأساسي."), L("It affects the whole company.", "Elle touche toute l'entreprise.", "تمسّ الشركة الكلّ.")],
          explain: L("This is exactly question 18 of the 2026 exam (SYNERGIA).", "C'est exactement la question 18 de l'examen 2026 (SYNERGIA).", "هذا بالضبط السؤال 18 متاع امتحان 2026 " + B("SYNERGIA")) },
        { type: "tf", q: L("A partial change usually has less impact on global performance than a global change.", "Un changement partiel a généralement moins d'impact sur la performance globale qu'un changement global.", "التغيير الجزئي عادة تأثيرو على الأداء العام أقلّ من التغيير الشامل."), answer: true,
          explain: L("True: this is written on slide 8.", "Vrai : c'est écrit sur la diapositive 8.", "صحيح: مكتوبة في السلايد 8.") }
      ] }
    ]
  });

  /* ---------------- p05 graded QCM ---------------- */
  SHContent.page("conduite.m0.p05", {
    subtitle: L("12 questions. Read every 'why', even when you are right.", "12 questions. Lisez chaque « pourquoi », même quand vous avez juste.", "12 سؤال. اقرا كل 'علاش' حتّى كي تجاوب صحيح."),
    blocks: [
      { t: "quiz", graded: true, title: L("QCM: foundations of change", "QCM : fondations du changement", "QCM: أساسيات التغيير"), items: [
        { q: L("Complete: 'Le changement c'est une ____ ; un processus qui fait qu'on passe d'un état à un autre.'", "Complétez : « Le changement c'est une ____ ; un processus qui fait qu'on passe d'un état à un autre. »", "كمّل: « Le changement c'est une ____ ; un processus qui fait qu'on passe d'un état à un autre. »"),
          options: [L("transition", "transition", "transition"), L("rupture", "rupture", "rupture"), L("décision", "décision", "décision"), L("crise", "crise", "crise")], answer: 0,
          why: [L("Exact wording of slide 6.", "Formulation exacte de la diapositive 6.", "نفس كلام السلايد 6."), L("Rupture is one kind of change, not the definition.", "La rupture est un type de changement, pas la définition.", "القطيعة نوع موش تعريف."), L("A decision starts it, it is not the process.", "Une décision le déclenche, ce n'est pas le processus.", "القرار يبداه، موش العملية."), L("A crisis can be a trigger.", "Une crise peut être un déclencheur.", "الأزمة تنجم تكون سبب.")],
          explain: L("Transition = process from A to B.", "Transition = processus de A à B.", "انتقال = عملية من A لـ B.") },
        { q: L("Who are the three stakeholders drawn on the 'Pourquoi faire des changements?' slide?", "Quelles sont les trois parties prenantes de la diapositive « Pourquoi faire des changements ? »", "شكونهم الثلاثة أطراف في السلايد 'علاش نعملو تغييرات؟'"),
          options: [L("client, shareholder, employee", "client, actionnaire, collaborateur", "حريف، مساهم، خدّام"), L("state, bank, union", "État, banque, syndicat", "الدولة، البنك، النقابة"), L("supplier, competitor, client", "fournisseur, concurrent, client", "مزوّد، منافس، حريف")], answer: 0,
          why: [L("Correct.", "Exact.", "صحيح."), L("Union context is a pressure around them, not one of the three.", "Le contexte syndical est une pression autour, pas l'une des trois.", "النقابة ضغط حواليهم موش واحد منهم."), L("Those are Porter-style micro-environment actors, used in the diagnostic.", "Ce sont des acteurs du micro-environnement, utilisés dans le diagnostic.", "هاذوما فاعلين المحيط القريب، يستعملوهم في التشخيص.")],
          explain: L("Client, actionnaire, collaborateur.", "Client, actionnaire, collaborateur.", "حريف، مساهم، خدّام.") },
        { q: L("'NTIC, échanges de données, SI intégrés, ERP' are sources of which nature?", "« NTIC, échanges de données, SI intégrés, ERP » sont des sources de quelle nature ?", "'NTIC، تبادل المعطيات، ERP' مصادر من أي نوع؟"),
          options: [L("technological", "technologique", "تكنولوجي"), L("economic", "économique", "اقتصادي"), L("social", "sociale", "اجتماعي")], answer: 0,
          why: [L("Yes.", "Oui.", "إيه."), L("Economic is globalisation and competition.", "L'économique, c'est mondialisation et concurrence.", "الاقتصادي هو العولمة والمنافسة."), L("Social is workforce and values.", "Le social, c'est main d'œuvre et valeurs.", "الاجتماعي هو اليد العاملة والقيم.")],
          explain: L("Rondeau's technological source.", "Source technologique de Rondeau.", "المصدر التكنولوجي عند روندو.") },
        { q: L("Who proposed the four sources of transformation (1999)?", "Qui a proposé les quatre sources de transformation (1999) ?", "شكون اقترح الأربعة مصادر متاع التحوّل (1999)؟"),
          options: [L("Alain Rondeau", "Alain Rondeau", "Alain Rondeau"), L("John Kotter", "John Kotter", "John Kotter"), L("Kurt Lewin", "Kurt Lewin", "Kurt Lewin"), L("Jeff Hiatt", "Jeff Hiatt", "Jeff Hiatt")], answer: 0,
          why: [L("Correct, slide 4.", "Exact, diapositive 4.", "صحيح، السلايد 4."), L("Kotter: the 8 steps (1996).", "Kotter : les 8 étapes (1996).", "كوتر: الثمنية مراحل (1996)."), L("Lewin: unfreeze, change, refreeze.", "Lewin : dégel, changement, regel.", "لوين: ذوبان، تغيير، تجميد."), L("Hiatt (Prosci) created ADKAR.", "Hiatt (Prosci) a créé ADKAR.", "هيات عمل ADKAR.")],
          explain: L("Rondeau 1999.", "Rondeau 1999.", "روندو 1999.") },
        { q: L("'Changement d'un cœur de métier' is the example of which factor?", "« Changement d'un cœur de métier » est l'exemple de quel facteur ?", "'تبديل المهنة الأساسية' مثال لأي عامل؟"),
          options: [L("strategy", "stratégie", "استراتيجية"), L("configuration", "configuration", "تشكيلة"), L("technology", "technologie", "تكنولوجيا"), L("culture", "culture", "ثقافة")], answer: 0,
          why: [L("Yes.", "Oui.", "إيه."), L("Configuration = structural constraints.", "Configuration = contraintes structurelles.", "التشكيلة = قيود هيكلية."), L("Technology = IS.", "Technologie = SI.", "التكنولوجيا = نظام معلومات."), L("Culture = values.", "Culture = valeurs.", "الثقافة = القيم.")],
          explain: L("Strategy = core business.", "Stratégie = cœur de métier.", "استراتيجية = المهنة الأساسية.") },
        { q: L("Which is NOT one of the three types of change of slide 7?", "Lequel n'est PAS un des trois types de la diapositive 7 ?", "شنوّة اللي موش من الثلاثة أنواع في السلايد 7؟"),
          options: [L("financial change", "changement financier", "تغيير مالي"), L("change of behaviour", "changement de comportement", "تغيير السلوك"), L("change of culture", "changement de culture", "تغيير الثقافة"), L("organisational change", "changement organisationnel", "تغيير تنظيمي")], answer: 0,
          why: [L("Correct: it is not in the list.", "Exact : il n'est pas dans la liste.", "صحيح: موش في القائمة."), L("It is in the list.", "Il est dans la liste.", "موجود في القائمة."), L("It is in the list.", "Il est dans la liste.", "موجود في القائمة."), L("It is in the list.", "Il est dans la liste.", "موجود في القائمة.")],
          explain: L("Behaviour, culture, organisation.", "Comportement, culture, organisation.", "سلوك، ثقافة، تنظيم.") },
        { q: L("Organisational change aims at...", "Le changement organisationnel vise...", "التغيير التنظيمي يهدف لـ..."),
          options: [L("a significant improvement of functioning and results", "une amélioration significative du fonctionnement et des résultats", "تحسين واضح في السير والنتائج"), L("reducing staff", "la réduction des effectifs", "تنقيص الخدّامة"), L("buying new equipment", "l'achat de nouveaux équipements", "شراء معدّات جديدة")], answer: 0,
          why: [L("Exact wording of slide 8.", "Formulation de la diapositive 8.", "كلام السلايد 8."), L("Not the aim stated in the definition.", "Ce n'est pas le but de la définition.", "موش الهدف في التعريف."), L("Equipment can be a means, not the aim.", "L'équipement peut être un moyen, pas le but.", "المعدّات وسيلة موش هدف.")],
          explain: L("Performance is the purpose.", "La performance est le but.", "الأداء هو الهدف.") },
        { q: L("A change concerning only the maintenance department is...", "Un changement ne concernant que le service maintenance est...", "تغيير يخصّ قسم الصيانة برك هو..."),
          options: [L("partial", "partiel", "جزئي"), L("global", "global", "شامل")], answer: 0,
          why: [L("Yes: only part of the organisation.", "Oui : une partie seulement de l'organisation.", "إيه: جزء برك من الشركة."), L("Global means all activities and units.", "Global veut dire toutes les activités et unités.", "شامل يعني الأنشطة والوحدات الكلّ.")],
          explain: L("Partial = less complex, less global impact.", "Partiel = moins complexe, moins d'impact global.", "جزئي = أسهل وتأثير عام أقلّ.") },
        { type: "tf", q: L("Changing a culture is usually faster than changing a behaviour.", "Changer une culture est généralement plus rapide que changer un comportement.", "تبديل الثقافة عادة أسرع من تبديل السلوك."), answer: false,
          explain: L("False: culture is the hidden part of the iceberg, the slowest to move.", "Faux : la culture est la partie cachée de l'iceberg, la plus lente.", "غالط: الثقافة هي الجزء المخبّي، الأبطأ.") },
        { q: L("A new law obliges banks to report every transfer above a threshold. The bank's change is triggered by...", "Une nouvelle loi oblige les banques à déclarer chaque virement au-dessus d'un seuil. Le changement est déclenché par...", "قانون جديد يلزم البنوك تصرّح بكل تحويل فوق حدّ معيّن. التغيير سببو..."),
          options: [L("power (regulation)", "le pouvoir (réglementation)", "السلطة (القوانين)"), L("culture", "la culture", "الثقافة"), L("strategy", "la stratégie", "الاستراتيجية <bdi dir=\"ltr\">(Stratégie)</bdi>")], answer: 0,
          why: [L("Correct.", "Exact.", "صحيح."), L("Values are not the trigger.", "Les valeurs ne sont pas le déclencheur.", "القيم موش السبب."), L("The core business does not change.", "Le cœur de métier ne change pas.", "المهنة الأساسية ما تبدّلتش.")],
          explain: L("Regulation = power.", "Réglementation = pouvoir.", "القوانين = سلطة.") },
        { q: L("A tool deployed on 3 sites that also changes roles and information flows is...", "Un outil déployé sur 3 sites qui modifie aussi rôles et flux d'information est...", "أداة في 3 مواقع تبدّل زادة الأدوار وتدفّق المعلومات هي..."),
          options: [L("technological with organisational impact", "technologique avec impact organisationnel", "تكنولوجي بتأثير تنظيمي <bdi dir=\"ltr\">(technologique avec impact organisationnel)</bdi>"), L("purely technological", "purement technologique", "تكنولوجي برك"), L("purely cultural", "purement culturel", "ثقافي برك")], answer: 0,
          why: [L("Yes: this is the ALPHATECH answer (2026, Q1).", "Oui : c'est la réponse ALPHATECH (2026, Q1).", "إيه: هذا جواب " + B("ALPHATECH") + " (2026، س1)."), L("It ignores the impact on roles and flows.", "Cela ignore l'impact sur les rôles et flux.", "ينسى التأثير على الأدوار والتدفّقات."), L("Culture is not the trigger here.", "La culture n'est pas le déclencheur ici.", "الثقافة موش السبب هوني.")],
          explain: L("Pick the most complete answer.", "Choisissez la réponse la plus complète.", "اختار الجواب الأكمل.") },
        { q: L("Which keyword, written in capitals in the opening quotes, summarises the attitude to adopt?", "Quel mot, écrit en majuscules dans les citations, résume l'attitude à adopter ?", "شنوّة الكلمة المكتوبة بالكبير في المقولات اللي تلخّص الموقف اللازم؟"),
          options: [L("ANTICIPER", "ANTICIPER", "ANTICIPER"), L("IMPOSER", "IMPOSER", "IMPOSER"), L("RÉSISTER", "RÉSISTER", "RÉSISTER")], answer: 0,
          why: [L("Correct.", "Exact.", "صحيح."), L("The opposite of what the course teaches.", "L'inverse de ce qu'enseigne le cours.", "العكس متاع اللي يعلّمو الكورس."), L("Resisting is the human reflex, not the advice.", "Résister est le réflexe humain, pas le conseil.", "المقاومة ردّة فعل طبيعية موش نصيحة.")],
          explain: L("Anticipate to face and succeed.", "Anticiper pour faire face et réussir.", "نستبقو باش نواجهو وننجحو.") }
      ] },
      {
 "t": "h2",
 "text": {
  "en": "Flashcards",
  "fr": "Cartes de révision",
  "aeb": "بطاقات المراجعة"
 }
},
      {
 "t": "flash",
 "cards": [
  {
   "id": "conduite-m0-f01",
   "q": {
    "en": "How does the course define change?",
    "fr": "Comment le cours définit-il le changement ?"
   },
   "a": {
    "en": "A transition: a process that takes you from one state (A) to another (B).",
    "fr": "Une transition : un processus qui fait qu'on passe d'un état (A) à un autre (B)."
   }
  },
  {
   "id": "conduite-m0-f02",
   "q": {
    "en": "Which key word links the three opening quotations?",
    "fr": "Quel mot-clé relie les trois citations d'ouverture ?"
   },
   "a": {
    "en": "Anticipate: prepare people before the change, not after it.",
    "fr": "Anticiper : préparer les personnes avant le changement, pas après."
   }
  },
  {
   "id": "conduite-m0-f03",
   "q": {
    "en": "Which three stakeholders push a company to change (slide 3)?",
    "fr": "Quelles sont les trois parties prenantes qui poussent l'entreprise à changer (diapositive 3) ?"
   },
   "a": {
    "en": "The client, the shareholder and the employee.",
    "fr": "Le client, l'actionnaire et le collaborateur."
   }
  },
  {
   "id": "conduite-m0-f04",
   "q": {
    "en": "Rondeau (1999): what are the four sources of transformation?",
    "fr": "Rondeau (1999) : quelles sont les quatre sources de transformation ?"
   },
   "a": {
    "en": "Economic, technological, political and social.",
    "fr": "Économique, technologique, politique et sociale."
   }
  },
  {
   "id": "conduite-m0-f05",
   "q": {
    "en": "A new law forces every company to use electronic invoices. Which source of Rondeau is it?",
    "fr": "Une nouvelle loi impose la facture électronique à toutes les entreprises. Quelle source de Rondeau ?"
   },
   "a": {
    "en": "The political source (regulation).",
    "fr": "La source politique (réglementation)."
   }
  },
  {
   "id": "conduite-m0-f06",
   "q": {
    "en": "What are the five main factors that trigger change?",
    "fr": "Quels sont les cinq principaux facteurs suscitant le changement ?"
   },
   "a": {
    "en": "Technology, strategy, culture, power, configuration.",
    "fr": "Technologie, stratégie, culture, pouvoir, configuration."
   }
  },
  {
   "id": "conduite-m0-f07",
   "q": {
    "en": "Factor \"power\" or factor \"configuration\": what is the difference?",
    "fr": "Facteur « pouvoir » ou facteur « configuration » : quelle différence ?"
   },
   "a": {
    "en": "Power: adapting to the regulations in force. Configuration: adapting to structural constraints (sites, size, merger).",
    "fr": "Pouvoir : adaptation à la réglementation en vigueur. Configuration : adaptation à des contraintes structurelles (sites, taille, fusion)."
   }
  },
  {
   "id": "conduite-m0-f08",
   "q": {
    "en": "What are the three types of change on slide 7?",
    "fr": "Quels sont les trois types de changements de la diapositive 7 ?"
   },
   "a": {
    "en": "Change of behaviour, change of culture, organisational change.",
    "fr": "Changement de comportement, de culture, changement organisationnel."
   }
  },
  {
   "id": "conduite-m0-f09",
   "q": {
    "en": "Which four ideas must the definition of organisational change contain?",
    "fr": "Quelles quatre idées la définition du changement organisationnel doit-elle contenir ?"
   },
   "a": {
    "en": "A durable modification; of the environment, structure or staff; for a significant improvement; of functioning and results.",
    "fr": "Une modification durable ; de l'environnement, de la structure ou du personnel ; pour une amélioration significative ; du fonctionnement et des résultats."
   }
  },
  {
   "id": "conduite-m0-f10",
   "q": {
    "en": "Is a two-week emergency plan an organisational change?",
    "fr": "Un plan d'urgence de deux semaines est-il un changement organisationnel ?"
   },
   "a": {
    "en": "No: the modification must be durable.",
    "fr": "Non : la modification doit être durable."
   }
  },
  {
   "id": "conduite-m0-f11",
   "q": {
    "en": "Incremental change or change of rupture?",
    "fr": "Changement incrémental ou changement de rupture ?"
   },
   "a": {
    "en": "Incremental: small steps that improve what exists. Rupture: radical, breaks quickly with the past, strong resistance.",
    "fr": "Incrémental : petits pas qui améliorent l'existant. Rupture : radical, rompt rapidement avec le passé, forte résistance."
   }
  }
 ]
}
    ]
  });

  /* ---------------- p06 TD Microsoft ---------------- */
  SHContent.page("conduite.m0.p06", {
    subtitle: L("TD 1 of the introductory chapter: apply factors and types of change to a real company", "TD 1 du chapitre introductif : appliquer facteurs et types de changement à une vraie entreprise", "TD 1 متاع الفصل التمهيدي: نطبّقو العوامل والأنواع على شركة حقيقية"),
    blocks: [
      {
 "t": "svg",
 "svg": {
  "en": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 340\" role=\"img\" aria-label=\"Microsoft before and after\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"340\" rx=\"14\" fill=\"#F7F9FC\"/><text x=\"145\" y=\"40\" font-size=\"20\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">before</text><rect x=\"50\" y=\"70\" width=\"190\" height=\"130\" rx=\"10\" fill=\"#0072B2\"/><rect x=\"62\" y=\"82\" width=\"166\" height=\"106\" rx=\"4\" fill=\"#DCEBF7\"/><rect x=\"82\" y=\"100\" width=\"126\" height=\"70\" rx=\"10\" fill=\"#56B4E9\"/><text x=\"145\" y=\"142\" font-size=\"20\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">Windows</text><rect x=\"120\" y=\"200\" width=\"50\" height=\"22\" rx=\"0\" fill=\"#0072B2\"/><rect x=\"90\" y=\"220\" width=\"110\" height=\"12\" rx=\"4\" fill=\"#0072B2\"/><text x=\"145\" y=\"266\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">one PC in every home</text><text x=\"145\" y=\"292\" font-size=\"18\" text-anchor=\"middle\" fill=\"#A34700\" font-weight=\"700\">saturated market</text><line x1=\"262\" y1=\"140\" x2=\"328.4\" y2=\"140\" stroke=\"#D55E00\" stroke-width=\"6\" stroke-linecap=\"round\"/><polygon points=\"350,140 328.4,152 328.4,128\" fill=\"#D55E00\"/><text x=\"306\" y=\"112\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">Nadella</text><text x=\"575\" y=\"40\" font-size=\"20\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">after</text><line x1=\"575\" y1=\"170\" x2=\"440\" y2=\"100\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"575\" y1=\"170\" x2=\"710\" y2=\"100\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"575\" y1=\"170\" x2=\"440\" y2=\"250\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"575\" y1=\"170\" x2=\"710\" y2=\"250\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"530\" cy=\"180\" r=\"42\" fill=\"#009E73\"/><circle cx=\"580\" cy=\"155\" r=\"54\" fill=\"#009E73\"/><circle cx=\"628\" cy=\"182\" r=\"38\" fill=\"#009E73\"/><rect x=\"525\" y=\"178\" width=\"108\" height=\"44\" rx=\"22\" fill=\"#009E73\"/><text x=\"578\" y=\"170\" font-size=\"20\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Azure</text><text x=\"578\" y=\"196\" font-size=\"20\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">+68 %</text><rect x=\"372\" y=\"70\" width=\"130\" height=\"56\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><text x=\"437\" y=\"104.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">Office 365</text><rect x=\"650\" y=\"70\" width=\"134\" height=\"56\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><text x=\"717\" y=\"93.3\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">LinkedIn</text><text x=\"717\" y=\"114.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">26 bn $</text><rect x=\"372\" y=\"235\" width=\"130\" height=\"56\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#E69F00\" stroke-width=\"2.5\"/><text x=\"437\" y=\"258.3\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">100+ iOS</text><text x=\"437\" y=\"279.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">apps</text><rect x=\"650\" y=\"235\" width=\"134\" height=\"56\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#E69F00\" stroke-width=\"2.5\"/><text x=\"717\" y=\"269.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">Linux</text><text x=\"578\" y=\"318\" font-size=\"18\" text-anchor=\"middle\" fill=\"#00704F\" font-weight=\"700\">cloud, services, openness</text></svg>",
  "fr": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 340\" role=\"img\" aria-label=\"Microsoft avant et après\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"340\" rx=\"14\" fill=\"#F7F9FC\"/><text x=\"145\" y=\"40\" font-size=\"20\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">avant</text><rect x=\"50\" y=\"70\" width=\"190\" height=\"130\" rx=\"10\" fill=\"#0072B2\"/><rect x=\"62\" y=\"82\" width=\"166\" height=\"106\" rx=\"4\" fill=\"#DCEBF7\"/><rect x=\"82\" y=\"100\" width=\"126\" height=\"70\" rx=\"10\" fill=\"#56B4E9\"/><text x=\"145\" y=\"142\" font-size=\"20\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">Windows</text><rect x=\"120\" y=\"200\" width=\"50\" height=\"22\" rx=\"0\" fill=\"#0072B2\"/><rect x=\"90\" y=\"220\" width=\"110\" height=\"12\" rx=\"4\" fill=\"#0072B2\"/><text x=\"145\" y=\"266\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">un PC dans chaque foyer</text><text x=\"145\" y=\"292\" font-size=\"18\" text-anchor=\"middle\" fill=\"#A34700\" font-weight=\"700\">marché saturé</text><line x1=\"262\" y1=\"140\" x2=\"328.4\" y2=\"140\" stroke=\"#D55E00\" stroke-width=\"6\" stroke-linecap=\"round\"/><polygon points=\"350,140 328.4,152 328.4,128\" fill=\"#D55E00\"/><text x=\"306\" y=\"112\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">Nadella</text><text x=\"575\" y=\"40\" font-size=\"20\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">après</text><line x1=\"575\" y1=\"170\" x2=\"440\" y2=\"100\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"575\" y1=\"170\" x2=\"710\" y2=\"100\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"575\" y1=\"170\" x2=\"440\" y2=\"250\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"575\" y1=\"170\" x2=\"710\" y2=\"250\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"530\" cy=\"180\" r=\"42\" fill=\"#009E73\"/><circle cx=\"580\" cy=\"155\" r=\"54\" fill=\"#009E73\"/><circle cx=\"628\" cy=\"182\" r=\"38\" fill=\"#009E73\"/><rect x=\"525\" y=\"178\" width=\"108\" height=\"44\" rx=\"22\" fill=\"#009E73\"/><text x=\"578\" y=\"170\" font-size=\"20\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Azure</text><text x=\"578\" y=\"196\" font-size=\"20\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">+68 %</text><rect x=\"372\" y=\"70\" width=\"130\" height=\"56\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><text x=\"437\" y=\"104.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">Office 365</text><rect x=\"650\" y=\"70\" width=\"134\" height=\"56\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><text x=\"717\" y=\"93.3\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">LinkedIn</text><text x=\"717\" y=\"114.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">26 Md$</text><rect x=\"372\" y=\"235\" width=\"130\" height=\"56\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#E69F00\" stroke-width=\"2.5\"/><text x=\"437\" y=\"258.3\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">100+ applis</text><text x=\"437\" y=\"279.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">iOS</text><rect x=\"650\" y=\"235\" width=\"134\" height=\"56\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#E69F00\" stroke-width=\"2.5\"/><text x=\"717\" y=\"269.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">Linux</text><text x=\"578\" y=\"318\" font-size=\"18\" text-anchor=\"middle\" fill=\"#00704F\" font-weight=\"700\">cloud, services, ouverture</text></svg>",
  "aeb": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 340\" role=\"img\" aria-label=\"مايكروسوفت قبل وبعد\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"340\" rx=\"14\" fill=\"#F7F9FC\"/><text x=\"145\" y=\"40\" font-size=\"20\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">قبل</text><rect x=\"50\" y=\"70\" width=\"190\" height=\"130\" rx=\"10\" fill=\"#0072B2\"/><rect x=\"62\" y=\"82\" width=\"166\" height=\"106\" rx=\"4\" fill=\"#DCEBF7\"/><rect x=\"82\" y=\"100\" width=\"126\" height=\"70\" rx=\"10\" fill=\"#56B4E9\"/><text x=\"145\" y=\"142\" font-size=\"20\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">Windows</text><rect x=\"120\" y=\"200\" width=\"50\" height=\"22\" rx=\"0\" fill=\"#0072B2\"/><rect x=\"90\" y=\"220\" width=\"110\" height=\"12\" rx=\"4\" fill=\"#0072B2\"/><text x=\"145\" y=\"266\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">بي سي في كل دار</text><text x=\"145\" y=\"292\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#A34700\" font-weight=\"700\">سوق معبّي</text><line x1=\"262\" y1=\"140\" x2=\"328.4\" y2=\"140\" stroke=\"#D55E00\" stroke-width=\"6\" stroke-linecap=\"round\"/><polygon points=\"350,140 328.4,152 328.4,128\" fill=\"#D55E00\"/><text x=\"306\" y=\"112\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">Nadella</text><text x=\"575\" y=\"40\" font-size=\"20\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">بعد</text><line x1=\"575\" y1=\"170\" x2=\"440\" y2=\"100\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"575\" y1=\"170\" x2=\"710\" y2=\"100\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"575\" y1=\"170\" x2=\"440\" y2=\"250\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"575\" y1=\"170\" x2=\"710\" y2=\"250\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"530\" cy=\"180\" r=\"42\" fill=\"#009E73\"/><circle cx=\"580\" cy=\"155\" r=\"54\" fill=\"#009E73\"/><circle cx=\"628\" cy=\"182\" r=\"38\" fill=\"#009E73\"/><rect x=\"525\" y=\"178\" width=\"108\" height=\"44\" rx=\"22\" fill=\"#009E73\"/><text x=\"578\" y=\"170\" font-size=\"20\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Azure</text><text x=\"578\" y=\"196\" font-size=\"20\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">+68 %</text><rect x=\"372\" y=\"70\" width=\"130\" height=\"56\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><text x=\"437\" y=\"104.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">Office 365</text><rect x=\"650\" y=\"70\" width=\"134\" height=\"56\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><text x=\"717\" y=\"93.3\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">LinkedIn</text><text x=\"717\" y=\"114.6\" font-size=\"17\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">26 مليار $</text><rect x=\"372\" y=\"235\" width=\"130\" height=\"56\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#E69F00\" stroke-width=\"2.5\"/><text x=\"437\" y=\"258.3\" font-size=\"17\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">100+ تطبيق</text><text x=\"437\" y=\"279.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">iOS</text><rect x=\"650\" y=\"235\" width=\"134\" height=\"56\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#E69F00\" stroke-width=\"2.5\"/><text x=\"717\" y=\"269.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">Linux</text><text x=\"578\" y=\"318\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#00704F\" font-weight=\"700\">كلاود، خدمات، انفتاح</text></svg>"
 },
 "caption": {
  "en": "The turnaround told in the case: from Windows at the centre to cloud and services, open to former rivals. Figures from the case text.",
  "fr": "Le redressement raconté dans le cas : de Windows au centre vers le cloud et les services, ouverts aux anciens rivaux. Chiffres du texte du cas.",
  "aeb": "التحوّل متاع الحالة: من <bdi dir=\"ltr\">(Windows)</bdi> في الوسط للكلاود والخدمات، مع انفتاح على المنافسين. الأرقام من نصّ الحالة."
 }
},
      { t: "p", text: L("Read the text first (two scanned pages below), then answer the four reflection questions. Try on paper before opening the solution: in the exam you will have to produce this kind of structured answer alone.",
        "Lisez d'abord le texte (deux pages scannées ci-dessous), puis répondez aux quatre questions de réflexion. Essayez sur papier avant d'ouvrir la solution : à l'examen, vous devrez produire seul ce type de réponse structurée.",
        "اقرا النصّ في الأوّل (زوز صفحات مسكانين لتحت)، ومن بعد جاوب على الأربعة أسئلة. جرّب على ورقة قبل ما تحلّ الحلّ: في الامتحان لازم تكتب جواب منظّم كيف هذا وحدك.") },
      { t: "exercise", title: L("Case study 1: the come-back of Microsoft", "Étude de cas 1 : le come-back de Microsoft", "دراسة حالة 1: رجوع مايكروسوفت"),
        source: {
 "en": "TD 1, Conduite du changement (case text) + \"ETUDE DE CAS 1 reflexions\" (teacher's slides, 2023-24 and 2024-25)",
 "fr": "TD 1, Conduite du changement (texte) + « ETUDE DE CAS 1 reflexions » (diapositives de l'enseignante, 2023-24 et 2024-25)"
},
        scan: S + "td1_p01.webp",
        statement: {
 "en": "Satya Nadella, when taking the reins of Microsoft, made various changes. In your opinion:<ul><li>Which factors of change influenced Nadella's thinking?</li><li>Why did he make these changes? What was wrong?</li><li>What changes were made?</li><li>What types of changes were put in place</li></ul>",
 "fr": "Satya Nadella en prenant les rênes de Microsoft, a mis en place différents changements. Selon vous:<ul><li>Quels facteurs de changement ont influé la pensée de Nadella?</li><li>Pourquoi a-t-il fait ces changements? Qu'est ce qui n'allait pas?</li><li>Quels sont les changements opérés?</li><li>Quels sont les types de changements mis en place</li></ul>"
},
        blocks: [{ t: "slide", src: S + "td1_p02.webp", ref: "TD 1 · Microsoft · page 2", caption: L("Second page of the text.", "Deuxième page du texte.", "الصفحة الثانية من النصّ.") }],
        hint: L("Use the five factors of slide 5 and the types of slide 7. For each answer, quote a fact from the text (a number, a decision).", "Utilisez les cinq facteurs de la diapositive 5 et les types de la diapositive 7. Pour chaque réponse, citez un fait du texte (un chiffre, une décision).", "استعمل الخمسة عوامل متاع السلايد 5 والأنواع متاع السلايد 7. في كل جواب، اذكر معلومة من النصّ (رقم، قرار)."),
        official: true,
        solution: { blocks: [
          { t: "callout", kind: "tip", title: L("Source of this correction", "Source de cette correction", "مصدر الحلّ"), text: L("The bullet points below reproduce the teacher's 'pistes de réflexion' slides for this case. The sentences in italics are added explanations to help you write full answers.", "Les puces ci-dessous reprennent les diapositives « pistes de réflexion » de l'enseignante pour ce cas. Les phrases en italique sont des explications ajoutées pour vous aider à rédiger.", "النقاط لتحت ناقلينها من سلايدات 'مسالك التفكير' متاع الأستاذة. الجمل المائلة شروحات زايدة باش تعاونك تكتب.") },
          { t: "h3", text: {
 "en": "Why? What was wrong? (teacher's slide 5)",
 "fr": "Pourquoi ? Qu'est-ce qui n'allait pas ? (diapositive 5 de l'enseignante)"
} },
          { t: "list", items: [
            L("Absent from social networks.", "Absence des réseaux sociaux.", "غايب على الشبكات الاجتماعية."),
            L("Missed the smartphone market.", "A raté le marché des smartphones.", "فاتو سوق السمارتفون."),
            L("For a long time, leaders gave priority to Windows ('everyone must have a Windows PC at home'): a saturated market.", "Pendant longtemps, priorité donnée à Windows (« tout le monde doit avoir un PC Windows chez soi ») : marché saturé.", "مدّة طويلة عطاو الأولوية لـ " + B("Windows") + " ('كل واحد لازم عندو PC ويندوز في دارو'): سوق مشبّع."),
            L("Bad image: 'evil empire', has-been, lagging and stagnating.", "Mauvaise image : empire du mal, has-been, à la traîne, qui stagnait.", "صورة خايبة: 'إمبراطورية الشرّ'، قديم، متأخّر وواقف."),
            L("Trial against the US state 20 years earlier.", "Procès avec l'État américain il y a 20 ans.", "قضية مع الدولة الأمريكية قبل 20 عام."),
            L("Human management of teams.", "La gestion humaine des équipes.", "التصرّف في الفرق.")
          ] },
          { t: "h3", text: {
 "en": "Which factors influenced Nadella? (teacher's slide 4)",
 "fr": "Quels facteurs ont influé la pensée de Nadella ? (diapositive 4 de l'enseignante)"
} },
          { t: "list", items: [
            L("Marshall Rosenberg: non-violent communication, the language of benevolence.", "Marshall Rosenberg : la communication non violente, le langage de la bienveillance.", "مارشال روزنبرغ: التواصل اللاعنفي، لغة الطيبة."),
            L("Carol Dweck: growth mindset (welcome challenges, persist, see effort as the path to mastery, learn from criticism).", "Carol Dweck : l'état d'esprit de développement (accueillir les défis, persister, voir l'effort comme chemin vers la maîtrise, apprendre des critiques).", "كارول دويك: عقلية النموّ (نرحّبو بالتحدّيات، نصبرو، الجهد هو الثنية للإتقان، نتعلّمو من النقد)."),
            L("His private life: 'my personal life influenced what I became professionally'.", "Sa vie privée : « ma vie personnelle a influé sur ce que je suis devenu professionnellement ».", "حياتو الشخصية: 'حياتي الشخصية أثّرت على شكون وليت في الخدمة'."),
            L("<i>Added, with the five factors of the course: technology (cloud, mobile, AI), strategy (core business moving from Windows licences to cloud services), culture (new values), power (competition authorities, data-protection laws), configuration (Nokia division closed).</i>", "<i>Ajout, avec les cinq facteurs du cours : technologie (cloud, mobile, IA), stratégie (cœur de métier passant des licences Windows aux services cloud), culture (nouvelles valeurs), pouvoir (autorités de la concurrence, lois sur les données), configuration (division Nokia fermée).</i>", "<i>زيادة بالخمسة عوامل متاع الكورس: تكنولوجيا (كلاود، موبايل، ذكاء اصطناعي)، استراتيجية (المهنة الأساسية من ليسانسات ويندوز لخدمات الكلاود)، ثقافة (قيم جديدة)، سلطة (هيئات المنافسة، قوانين المعطيات)، تشكيلة (قسم نوكيا تسكّر).</i>")
          ] },
          { t: "h3", text: {
 "en": "What changes were made? (teacher's slide 6; the figures come from the case text)",
 "fr": "Quels changements ont été opérés ? (diapositive 6 de l'enseignante ; les chiffres viennent du texte du cas)"
} },
          { t: "list", items: [
            L("Opens Microsoft products to competitors (Google, Apple), almost for free.", "Ouverture des produits Microsoft à la concurrence (Google, Apple), presque gratuitement.", "حلّ منتوجات مايكروسوفت للمنافسين (غوغل، آبل) تقريبا بلاش."),
            L("Diversifies products and services (mobile applications: more than 100 iOS apps).", "Diversifie les produits et services (applications mobiles : plus de 100 applications iOS).", "نوّع المنتوجات والخدمات (أكثر من 100 تطبيقة " + B("iOS") + ")."),
            L("Large database through buying LinkedIn (26 billion dollars) and developing Office 365.", "Base de données conséquente par l'achat de LinkedIn (26 milliards de dollars) et le développement d'Office 365.", "قاعدة بيانات كبيرة بشراء " + B("LinkedIn") + " (26 مليار دولار) وتطوير " + B("Office 365")),
            L("Collaborates with Linux, yesterday's enemy, and funds the Linux Foundation.", "Collabore avec Linux, l'ennemi d'hier, et finance la fondation.", "خدم مع " + B("Linux") + " العدوّ متاع البارح وموّل الفونداسيون متاعو."),
            L("Ends the mobile adventure with Nokia; keeps only the patents.", "Met fin à l'aventure mobile avec Nokia ; ne conserve que les brevets.", "وقّف المغامرة متاع الموبايل مع نوكيا؛ خلّى كان البراءات."),
            L("Accelerates the move to cloud computing (Azure: +68 percent in one year).", "Accélère la transition vers le cloud (Azure : +68 % en un an).", "سرّع الانتقال للكلاود (" + B("Azure") + " +68 بالمية في عام)."),
            L("New work culture: motivation, benevolence, no prejudice, learning from mistakes ('learn it all' instead of 'know it all').", "Nouvelle culture de travail : motivation, bienveillance, pas de préjugés, on apprend de ses erreurs (« learn it all » au lieu de « know it all »).", "ثقافة خدمة جديدة: تحفيز، طيبة، بلا أحكام مسبقة، نتعلّمو من الغلطات.")
          ] },
          { t: "h3", text: {
 "en": "What types of changes? (teacher's slide 7)",
 "fr": "Quels types de changements ? (diapositive 7 de l'enseignante)"
} },
          { t: "table", head: [L("Type", "Type", "النوع"), L("Content (teacher)", "Contenu (enseignante)", "المحتوى (الأستاذة)")], rows: [
            [L("Strategy", "Stratégie", "استراتيجية"), L("agile, innovation; technology; extension of the activity; brand image", "agile, d'innovation ; de technologie ; extension de l'activité ; image de marque", "مرونة وابتكار؛ تكنولوجيا؛ توسيع النشاط؛ صورة العلامة")],
            [L("Culture", "Culture", "ثقافة"), L("more empathy; mindset; ethics", "plus d'empathie ; mindset (état d'esprit) ; éthique", "تعاطف أكثر؛ عقلية؛ أخلاقيات")]
          ] },
          { t: "callout", kind: "tip", title: L("How to write it in an exam", "Comment le rédiger à l'examen", "كيفاش تكتبها في الامتحان"), text: L("<i>One sentence per idea, each linked to a fact: 'Cultural change: Nadella replaced a know-it-all culture by a learn-it-all culture and asked his lieutenants to read Rosenberg.' This gives a visible justification for every point.</i>", "<i>Une phrase par idée, chacune reliée à un fait : « Changement culturel : Nadella a remplacé une culture du je-sais-tout par une culture du tout-apprendre et a fait lire Rosenberg à ses lieutenants. » Chaque point est ainsi justifié.</i>", "<i>جملة لكل فكرة، وكل وحدة مربوطة بمعلومة: 'تغيير ثقافي: نادالا بدّل ثقافة نعرف كل شي بثقافة نتعلّم كل شي وخلّى المسؤولين يقراو روزنبرغ.' هكّا كل نقطة مبرّرة.</i>") }
        ] } }
    ]
  });
})();
