/* entrepreneuriat m0: Design Thinking, Innovation and DDRSE */
(function () {
  var FA = function (s, noPre) {
    if (typeof s !== "string") return s;
    var parts = s.split(/(<bdi[^>]*>[\s\S]*?<\/bdi>|<[^>]+>)/);
    for (var i = 0; i < parts.length; i += 2) {
      parts[i] = parts[i].replace(/[A-Za-z][A-Za-z0-9.\/=+·\-]*(?:[ ]+[A-Za-z0-9.\/=+·\-]+)*/g, function (m) {
        return '<bdi dir="ltr">(' + m + ')</bdi>';
      });
    }
    s = parts.join("");
    if (!noPre && !/^[\u0600-\u06FF]/.test(s)) s = "يعني " + s;
    return s;
  };
  var X = function (a, noPre) { if (!Array.isArray(a)) return a; if (a[0] === a[1] && a[1] === a[2]) return a[0]; return { en: a[0], fr: a[1], aeb: FA(a[2], noPre === true) }; };
  var XO = function (a) { return X(a, true); };
  var Bd = function (t) { return '<bdi dir="ltr">(' + t + ')</bdi>'; };
  var P = function (a) { return { t: "p", text: X(a) }; };
  var H = function (a) { return { t: "h2", text: X(a) }; };
  var C = function (k, ti, tx) { return { t: "callout", kind: k, title: X(ti), text: X(tx) }; };
  var LI = function (items, o) { return { t: "list", ordered: !!o, items: items.map(X) }; };
  var TB = function (head, rows, cap) { return { t: "table", head: head.map(X), rows: rows.map(function (r) { return r.map(X); }), caption: cap ? X(cap) : undefined }; };
  var SV = function (svg, cap) { return { t: "svg", svg: svg, caption: X(cap) }; };
  var SL = function (src, ref, cap) { return { t: "slide", src: src, ref: ref, caption: X(cap) }; };
  var Q = function (title, items, graded) {
    return { t: "quiz", title: X(title), graded: !!graded, items: items.map(function (it) {
      if (it.tf != null) return { type: "tf", q: X(it.q), answer: it.tf, explain: X(it.e) };
      return { q: X(it.q), options: it.o.map(XO), answer: it.a, why: it.w.map(X), explain: X(it.e) };
    }) };
  };
  var OK = ["Correct.", "Correct.", "صحيح."];
  var pg = function (id, sub, blocks) { SHContent.page("entrepreneuriat.m0." + id, { subtitle: X(sub), blocks: blocks }); };
  var EXR = function (o) { return { t: "exercise", title: X(o.title), source: o.source, points: o.points, scan: o.scan, scanCaption: o.scanCaption ? X(o.scanCaption) : undefined, statement: X(o.statement), hint: X(o.hint), solution: { blocks: o.sol }, official: o.official }; };

  /* ---------- p01 story ---------- */
  pg("p01", ["Start with humans, never with shiny technology", "Commencer par l'humain, jamais par une technologie brillante", "ابدا بالإنسان قبل التكنولوجيا البرّاقة"], [
    { t: "hero", src: "assets/img/schem/entrepreneuriat/m0_hero.svg", title: X(["Design Thinking and Innovation", "Design Thinking et Innovation", "التفكير التصميمي والابتكار"]), text: X(["Why great engineering fails when nobody listens to the user first.", "Pourquoi une excellente ingénierie échoue quand personne n'écoute l'utilisateur d'abord.", "علاش أحسن هندسة تنجّم تفشل كي ما نسمعوش المستعمل من الأوّل."]) },
    { t: "comic", panels: [
      { who: "youssef", say: X(["Dr. Karim, my team spent two months coding a 5G AI farm app for RT5, and when we showed it to farmers in Siliana, nobody wanted to install it!", "Dr. Karim, mon équipe a passé deux mois à coder une appli agricole 5G et IA pour RT5, et à Siliana aucun agriculteur n'a voulu l'installer !", "دكتور كريم، فريقي قعد شهرين يبرمج في تطبيق فلاحي بالـ " + Bd("5G") + " والذكاء الاصطناعي، وكي ورّيناه للفلاحة في سليانة حتّى حد ما حبّ يهبطو!"]) },
      { who: "karim", say: X(["Classic engineer trap, Youssef! You started with a shiny technology instead of starting with humans.", "Piège classique d'ingénieur, Youssef ! Vous avez commencé par une technologie brillante au lieu de commencer par l'humain.", "فخّ كلاسيكي متاع مهندسين يا يوسف! بديتو بتكنولوجيا برّاقة عوض ما تبدأو بالإنسان."]) },
      { who: "youssef", say: X(["Wait, isn't our job as engineers to build advanced technical solutions?", "Attends, notre métier d'ingénieur n'est-il pas de bâtir des solutions techniques avancées ?", "لحظة، موش خدمتنا كمهندسين إنّو نعملو حلول تقنية متطوّرة؟"]) },
      { who: "karim", say: X(["David Kelley from IDEO put it in one line on Slide 2: 'Don't start with technology. Start with humans.' Half the farmers in that valley had weak 3G and basic phones!", "David Kelley d'IDEO le résume sur la slide 2 : « Ne partez pas de la technologie, partez de l'humain. » La moitié des agriculteurs de cette vallée avaient à peine la 3G et un téléphone basique !", "دافيد كيلي متاع " + Bd("IDEO") + " قالها في جملة في الدرس: ما تبداش بالتكنولوجيا، ابدا بالإنسان. نصّ الفلاحة في الوادي هذاكا ما عندهمش حتّى " + Bd("3G") + " باهية!"]) },
      { who: "youssef", say: X(["So Design Thinking is a way to avoid building the wrong thing?", "Donc le Design Thinking sert à éviter de construire le mauvais produit ?", "يعني التفكير التصميمي <bdi dir=\"ltr\">(Design Thinking)</bdi> يحمينا باش ما نصنعوش الحاجة الغالطة؟"]) },
      { who: "karim", say: X(["Exactly. It marries scientific rigour (analysis, prototyping, testing) with human empathy across 5 iterative stages: Empathise, Define, Ideate, Prototype, Test.", "Exactement. Il marie rigueur scientifique (analyse, prototypage, test) et empathie humaine en 5 étapes itératives : Empathie, Définir, Idéation, Prototyper, Tester.", "بالضبط. يجمع بين الدقّة العلمية والتعاطف <bdi dir=\"ltr\">(Empathie)</bdi> الإنساني في 5 مراحل تكرارية <bdi dir=\"ltr\">(itératives)</bdi>: التعاطف، التحديد <bdi dir=\"ltr\">(Définir)</bdi>، توليد الأفكار <bdi dir=\"ltr\">(Idéation)</bdi>، النمذجة <bdi dir=\"ltr\">(Prototyper)</bdi>، والاختبار <bdi dir=\"ltr\">(Tester)</bdi>."]) },
      { who: "youssef", say: X(["And where do DDRSE and the UN SDGs fit in?", "Et où interviennent le DDRSE et les ODD dans tout ça ?", "ووين يدخلو " + Bd("DDRSE") + " وأهداف التنمية المستدامة " + Bd("ODD") + "؟"]) },
      { who: "karim", say: X(["Right at the heart of the scoring grid! 40 % of the project grade evaluates real user needs and DDRSE/SDG impact. Responsible innovation is built into the business model, never glued on at the end.", "En plein cœur de la grille de scoring ! 40 % de la note évalue le besoin réel et l'impact DDRSE/ODD. L'innovation responsable s'intègre au modèle d'affaires dès le départ.", "في قلب شبكة التقييم! 40 % من النوتة على فهم الحاجة وأثر " + Bd("DDRSE/ODD") + ". الابتكار المسؤول لازم يكون وسط نموذج العمل موش ملصّق في الآخر."]) }
    ] },
    C("exam", ["Why this module matters for the exam", "Pourquoi ce module compte pour l'examen", "علاش الموديل هذا مهم للامتحان"], ["Six questions of the 2025 QCM exam (Q1, Q3, Q6, Q19, Q22, Q23) directly test the iterative nature of Design Thinking, how SDGs (ODD) shape innovation, social commitment inside the business model, and sustainable scalability.", "Six questions du QCM 2025 (Q1, Q3, Q6, Q19, Q22, Q23) portent directement sur le caractère itératif du Design Thinking, l'influence des ODD, l'engagement social intégré au modèle économique et la scalabilité durable.", "ستّة أسئلة في امتحان 2025 (" + Bd("Q1, Q3, Q6, Q19, Q22, Q23") + ") يسألو مباشرة على الطابع التكراري للتفكير التصميمي، دور " + Bd("ODD") + "، الالتزام الاجتماعي وسط نموذج العمل، وقابلية التوسّع المستدامة."])
  ]);

  /* ---------- p02 origins & 5 stages ---------- */
  var svg5 = '<svg viewBox="0 0 600 210" xmlns="http://www.w3.org/2000/svg"><g font-size="12" font-family="system-ui,sans-serif" text-anchor="middle">'
    + '<rect x="10" y="55" width="102" height="62" rx="10" fill="#0072B233" stroke="#0072B2" stroke-width="2"/><text x="61" y="82" font-weight="700" fill="currentColor">1. Empathise</text><text x="61" y="100" fill="currentColor">Observe, listen</text>'
    + '<rect x="128" y="55" width="102" height="62" rx="10" fill="#009E7333" stroke="#009E73" stroke-width="2"/><text x="179" y="82" font-weight="700" fill="currentColor">2. Define</text><text x="179" y="100" fill="currentColor">POV, HMW, USP</text>'
    + '<rect x="246" y="55" width="102" height="62" rx="10" fill="#E69F0033" stroke="#E69F00" stroke-width="2"/><text x="297" y="82" font-weight="700" fill="currentColor">3. Ideate</text><text x="297" y="100" fill="currentColor">Diverge, select</text>'
    + '<rect x="364" y="55" width="102" height="62" rx="10" fill="#D55E0033" stroke="#D55E00" stroke-width="2"/><text x="415" y="82" font-weight="700" fill="currentColor">4. Prototype</text><text x="415" y="100" fill="currentColor">Build to learn</text>'
    + '<rect x="482" y="55" width="108" height="62" rx="10" fill="#CC79A733" stroke="#CC79A7" stroke-width="2"/><text x="536" y="82" font-weight="700" fill="currentColor">5. Test</text><text x="536" y="100" fill="currentColor">Validate, iterate</text>'
    + '</g><g stroke="#E69F00" stroke-width="2" fill="none">'
    + '<path class="flow" d="M112 86 L128 86"/><path class="flow" d="M230 86 L246 86"/><path class="flow" d="M348 86 L364 86"/><path class="flow" d="M466 86 L482 86"/>'
    + '<path class="flow" stroke="#0072B2" d="M536 117 C536 175 179 175 179 117"/>'
    + '<path class="flow" stroke="#CC79A7" d="M415 55 C415 15 297 15 297 55"/>'
    + '</g><text x="357" y="182" font-size="11" text-anchor="middle" fill="currentColor">Iterative feedback loops: testing reveals new insights and reframes the problem</text></svg>';

  pg("p02", ["Where Design Thinking comes from and how the 5 stages loop", "D'où vient le Design Thinking et comment bouclent les 5 étapes", "منين جا التفكير التصميمي <bdi dir=\"ltr\">(Design Thinking)</bdi> وكيفاش تدور المراحل الخمسة"], [
    H(["1. The inversion: human first, technology second", "1. L'inversion : l'humain d'abord, la technologie ensuite", "1. القلبة الأساسية: الإنسان قبل التكنولوجيا"]),
    P(["In the 1980s, David Kelley and Tim Brown (IDEO and Stanford d.school) reversed the traditional engineering logic. Instead of inventing a technology in a lab and then searching for customers to buy it, <dfn data-g=\"design_thinking\">Design Thinking</dfn> begins by deeply understanding real human needs, frustrations and contexts. It combines scientific rigour (structured observation, hypothesis testing, rapid prototyping) with creative empathy.", "Dans les années 1980, David Kelley et Tim Brown (IDEO, Stanford d.school) ont inversé la logique traditionnelle. Au lieu de partir d'une technologie pour ensuite chercher des clients, le <dfn data-g=\"design_thinking\">Design Thinking</dfn> part de l'humain, de ses besoins réels et de ses contraintes. Il marie rigueur scientifique (analyse, prototypage, test) et empathie créative.", "في الثمانينات، " + Bd("David Kelley") + " و " + Bd("Tim Brown") + " في " + Bd("IDEO") + " و " + Bd("Stanford") + " قلبو القاعدة: عوض ما تبدا بتكنولوجيا وتلوجلها على حرفاء، <dfn data-g=\"design_thinking\">التفكير التصميمي</dfn> يبدا بالإنسان وحاجاتو الحقيقية، ويجمع بين الدقّة العلمية والتعاطف."]),
    SL("assets/img/cours/entrepreneuriat/dt/p002_1.webp", "DESIGN THINKING_INSAT2026 · Slide 2", ["Slide 2: David Kelley (IDEO) — 'Don't start with technology. Start with humans.'", "Slide 2 : David Kelley (IDEO) — « Ne partez pas de la technologie. Partez de l'humain. »", "السلايد 2: ما تبداش بالتكنولوجيا، ابدا بالإنسان."]),
    C("intuition", ["Why 'design' does not mean 'making it pretty'", "Pourquoi « design » ne veut pas dire « faire joli »", "علاش كلمة تصميم ما تعنيش تزيين برك"], ["Many engineering students confuse Design Thinking with graphic design or UI styling. Here, 'design' means conceiving a complete, useful, usable and viable solution to a complex problem — whether it is a rural solar alert relay, a hospital workflow, or a micro-credit service.", "Beaucoup d'étudiants confondent Design Thinking et graphisme. Ici, « design » signifie concevoir une solution utile, utilisable et viable à un problème complexe : un relais solaire rural, un parcours d'hôpital ou un service de micro-crédit.", "برشا طلبة يخلطو بين التفكير التصميمي <bdi dir=\"ltr\">(Design Thinking)</bdi> والتزيين الغرافيكي <bdi dir=\"ltr\">(graphisme)</bdi>. هوني التصميم معناه هندسة حلّ كامل ونافع وقابل للحياة <bdi dir=\"ltr\">(viable)</bdi> لمشكل معقّد، سواء جهاز ولا خدمة ولا مسار عمل."]),
    H(["2. The 5 stages of the Stanford d.school model", "2. Les 5 étapes du modèle Stanford d.school", "2. المراحل الخمسة متاع نموذج ستانفورد"]),
    SL("assets/img/cours/entrepreneuriat/dt/p007_1.webp", "DESIGN THINKING_INSAT2026 · Slide 7", ["Slide 7: The five stages of Design Thinking from Stanford d.school — Empathize, Define, Ideate, Prototype, Test.", "Slide 7 : Les cinq étapes du Design Thinking selon Stanford d.school.", "السلايد 7: المراحل الخمسة للتفكير التصميمي من " + Bd("Stanford d.school") + "."]),
    SV(svg5, ["Design Thinking is iterative, NOT strictly linear: testing often loops back to Prototype, Ideate or even Define.", "Le Design Thinking est itératif et NON strictement linéaire : le test ramène souvent vers Prototype, Idéation ou Définir.", "التفكير التصميمي <bdi dir=\"ltr\">(Design Thinking)</bdi> تكراري <bdi dir=\"ltr\">(itératif)</bdi> موش خطّي <bdi dir=\"ltr\">(linéaire)</bdi>: الاختبار <bdi dir=\"ltr\">(test)</bdi> يرجّعنا للنمذجة <bdi dir=\"ltr\">(Prototype)</bdi> ولا لتوليد الأفكار <bdi dir=\"ltr\">(Idéation)</bdi> ولا حتّى لتعديل المشكل <bdi dir=\"ltr\">(Définir)</bdi>."]),
    TB([["Stage", "Étape", "المرحلة"], ["Core goal", "Objectif clé", "الهدف الرئيسي"], ["Main course tools", "Outils vus en cours", "أهمّ الأدوات"]], [
      [["1. Empathise", "1. Empathie", "1. التعاطف"], ["Understand users without judging", "Comprendre les utilisateurs sans juger", "نفهمو المستعمل بلا أحكام مسبقة"], ["Interviews, shadowing, Empathy Map, Persona, Customer Journey", "Entretiens, observation, Carte d'empathie, Persona, Customer Journey", "المقابلات، الملاحظة، خريطة التعاطف، " + Bd("Persona") + "، رحلة الحريف"]],
      [["2. Define", "2. Définir", "2. التحديد"], ["Frame the exact problem to solve", "Formuler le problème précis à résoudre", "نصيغو المشكل الدقيق اللي لازم نحلّوه"], ["POV, HMW, Benchmark, Positioning Map, USP", "POV, HMW, Benchmark, Carte de positionnement, USP", "وجهة النظر " + Bd("POV") + "، " + Bd("HMW") + "، المقارنة و " + Bd("USP")]],
      [["3. Ideate", "3. Idéation", "3. توليد الأفكار"], ["Diverge widely then converge", "Diverger largement puis converger", "نولّدو برشا أفكار <bdi dir=\"ltr\">(Diverger)</bdi> وبعد نختارو <bdi dir=\"ltr\">(converger)</bdi>"], ["Brainwriting 6-3-5, SCAMPER, What If, 10 Types, ICE, MoSCoW", "Brainwriting 6-3-5, SCAMPER, What If, 10 Types, ICE, MoSCoW", "تقنية " + Bd("6-3-5") + "، " + Bd("SCAMPER") + "، " + Bd("ICE") + "، " + Bd("MoSCoW")]],
      [["4. Prototype", "4. Prototyper", "4. النمذجة"], ["Build cheap, fast tangible models", "Construire vite et à bas coût pour apprendre", "نبنيو نموذج سريع ورخيص باش نتعلّمو"], ["PoC, Quick & Dirty, Storyboard, Lego, Service Blueprint, MVP", "PoC, Quick & Dirty, Storyboard, Lego, Service Blueprint, MVP", "إثبات المفهوم " + Bd("PoC") + "، " + Bd("Storyboard") + "، " + Bd("MVP")]],
      [["5. Test", "5. Tester", "5. الاختبار"], ["Test with real users and iterate", "Tester avec de vrais utilisateurs et itérer", "نجرّبو مع مستعملين حقيقيين ونصلّحو"], ["User test scenarios, KPIs, v0 to v1 iterations", "Scénarios de test utilisateur, KPIs, itérations v0 vers v1", "اختبارات المستعمل والمؤشّرات والتطوير من " + Bd("v0") + " لـ " + Bd("v1")]]
    ], ["Summary of the 5 Design Thinking stages", "Synthèse des 5 étapes du Design Thinking", "ملخّص المراحل الخمسة للتفكير التصميمي"]),
    C("example", ["Worked example: how Wasla looped back", "Exemple concret : la boucle d'itération de Wasla", "مثال واقعي: كيفاش مشروع وصلة دار في الحلقة"], ["In the RT5 project Wasla (mountain emergency alert network in Kasserine), the simulated test of prototype v0 showed that users struggled to cancel a false alarm (only 2/6 succeeded) and were unsure whether the SOS arrived (3/6). Instead of stopping at Test, the team looped back to Prototype, added a 3-second long press and an instant 'REÇU' confirmation LED/beep, raising success to 5/6 for the cancellation and 6/6 for the confirmation in v1.", "Dans le projet RT5 Wasla (alerte d'urgence en montagne à Kasserine), le test simulé du prototype v0 a montré que seuls 2/6 arrivaient à annuler une fausse alerte et 3/6 comprenaient que le SOS était reçu. L'équipe est revenue à l'étape Prototype pour ajouter un appui long de 3 s et un accusé « REÇU », faisant passer la réussite à 5/6 pour l'annulation et à 6/6 pour l'accusé en v1.", "في مشروع " + Bd("Wasla") + " في القصرين، اختبار محاكى للنسخة الأولى بيّن إلّي كان 2 من 6 برك عرفو يلغيو الإنذار الغالط. الفريق رجع لمرحلة النمذجة وزاد ضغطة طويلة 3 ثواني وضوء تأكيد الوصول، فالإلغاء طلع لـ 5 من 6 وفهم التأكيد لـ 6 من 6."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["According to David Kelley (IDEO), a Design Thinking project must start with:", "Selon David Kelley (IDEO), un projet de Design Thinking doit commencer par :", "حسب " + Bd("David Kelley") + "، مشروع التفكير التصميمي لازم يبدا بـ:"],
        o: [["The newest available technology", "La technologie la plus récente disponible", "أحدث تكنولوجيا موجودة"], ["Human users and their real needs", "Les utilisateurs humains et leurs besoins réels", "الإنسان وحاجاتو الحقيقية"], ["A 5-year financial spreadsheet", "Un plan financier figé sur 5 ans", "مخطّط مالي جامد على 5 سنين"]], a: 1,
        w: [["Slide 2 explicitly says: 'Don't start with technology.'", "La slide 2 dit explicitement : « Ne partez pas de la technologie. »", "السلايد 2 تقول بصراحة ما تبداش بالتكنولوجيا."], OK, ["Financial models come after understanding the user and value.", "Le modèle financier vient après la compréhension du besoin.", "الحساب المالي يجي بعد ما نفهمو الحاجة."]],
        e: ["Design Thinking inverts the tech-push logic: start with human empathy.", "Le Design Thinking inverse la logique technologique : on part de l'humain.", "التفكير التصميمي يبدا بالإنسان قبل التكنولوجيا."] },
      { tf: true, q: ["Design Thinking is an iterative process where testing can lead back to prototyping or redefining the problem.", "Le Design Thinking est un processus itératif où le test peut ramener au prototypage ou à la redéfinition du problème.", "التفكير التصميمي مسار تكراري، والاختبار ينجّم يرجّعنا للنمذجة ولا لإعادة تحديد المشكل."],
        e: ["Yes: it is non-linear and driven by continuous user feedback (Exam 2025 Q22).", "Oui : il est non linéaire et guidé par les retours utilisateurs (Examen 2025 Q22).", "إي نعم: هو مسار تكراري موش خطّي (امتحان 2025 " + Bd("Q22") + ")."] },
      { q: ["In which stage do you write the POV and HMW statements?", "Dans quelle étape rédige-t-on le POV et les questions HMW ?", "في أما مرحلة نكتبو " + Bd("POV") + " وأسئلة " + Bd("HMW") + "؟"],
        o: [["Empathise", "Empathie", "التعاطف"], ["Define", "Définir", "التحديد"], ["Test", "Tester", "الاختبار"]], a: 1,
        w: [["Empathise gathers raw observations (Empathy Map, interviews).", "L'empathie collecte les observations terrain.", "التعاطف يجمع المعطيات الخام من الميدان."], OK, ["Test validates a prototype with users.", "Le test valide un prototype auprès des utilisateurs.", "الاختبار يجرّب النموذج الأوّلي."]],
        e: ["Stage 2 (Define) synthesises field data into POV and HMW.", "L'étape 2 (Définir) synthétise le terrain en POV et HMW.", "المرحلة الثانية (التحديد) تصيغ المشكل في " + Bd("POV") + " و " + Bd("HMW") + "."] }
    ])
  ]);

  /* ---------- p03 rigid vs organic, sustainability & DDRSE ---------- */
  var svgOrg = '<svg viewBox="0 0 580 185" xmlns="http://www.w3.org/2000/svg"><g font-size="12" font-family="system-ui,sans-serif">'
    + '<rect x="10" y="15" width="175" height="150" rx="10" fill="#D55E0022" stroke="#D55E00" stroke-width="2"/>'
    + '<text x="22" y="38" font-weight="700" fill="currentColor">1. Rigid Planning</text>'
    + '<text x="22" y="60" fill="currentColor">- Fixed multi-year spec</text>'
    + '<text x="22" y="80" fill="currentColor">- Waterfall software</text>'
    + '<text x="22" y="100" fill="currentColor">- No user loop before launch</text>'
    + '<text x="22" y="125" fill="#D55E00" font-weight="600">High risk of market miss</text>'
    + '<rect x="202" y="15" width="175" height="150" rx="10" fill="#0072B222" stroke="#0072B2" stroke-width="2"/>'
    + '<text x="214" y="38" font-weight="700" fill="currentColor">2. Organic Emergence</text>'
    + '<text x="214" y="60" fill="currentColor">- Fablab, hackathon</text>'
    + '<text x="214" y="80" fill="currentColor">- Rapid prototyping</text>'
    + '<text x="214" y="100" fill="currentColor">- Continuous user feedback</text>'
    + '<text x="214" y="125" fill="#0072B2" font-weight="600">Adapts to real needs</text>'
    + '<rect x="394" y="15" width="176" height="150" rx="10" fill="#009E7322" stroke="#009E73" stroke-width="2"/>'
    + '<text x="406" y="38" font-weight="700" fill="currentColor">3. DDRSE / SDGs</text>'
    + '<text x="406" y="60" fill="currentColor">- Social inclusion</text>'
    + '<text x="406" y="80" fill="currentColor">- Low carbon / circular</text>'
    + '<text x="406" y="100" fill="currentColor">- Viable + scalable</text>'
    + '<text x="406" y="125" fill="#009E73" font-weight="600">Positive impact at scale</text>'
    + '</g></svg>';

  pg("p03", ["From rigid plans to organic, sustainable and scalable innovation", "De la planification rigide à l'innovation organique, durable et scalable", "من التخطيط الجامد <bdi dir=\"ltr\">(planification rigide)</bdi> للابتكار العضوي المستدام <bdi dir=\"ltr\">(durable)</bdi> والقابل للتوسّع <bdi dir=\"ltr\">(scalable)</bdi>"], [
    {
 "t": "svg",
 "svg": {
  "en": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 350\" role=\"img\" aria-label=\"Rigid and organic innovation\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"350\" rx=\"14\" fill=\"#F7F9FC\"/><text x=\"20\" y=\"32\" font-size=\"20\" text-anchor=\"start\" fill=\"#D55E00\" font-weight=\"700\">Rigid</text><rect x=\"30\" y=\"50\" width=\"140\" height=\"54\" rx=\"10\" fill=\"#8A94A3\"/><text x=\"100\" y=\"83.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Plan</text><line x1=\"172\" y1=\"77\" x2=\"192.2\" y2=\"77\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"206,77 192.2,84.5 192.2,69.5\" fill=\"#1B2430\"/><rect x=\"210\" y=\"50\" width=\"140\" height=\"54\" rx=\"10\" fill=\"#8A94A3\"/><text x=\"280\" y=\"83.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Build</text><line x1=\"352\" y1=\"77\" x2=\"372.2\" y2=\"77\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"386,77 372.2,84.5 372.2,69.5\" fill=\"#1B2430\"/><rect x=\"390\" y=\"50\" width=\"140\" height=\"54\" rx=\"10\" fill=\"#8A94A3\"/><text x=\"460\" y=\"83.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Deliver</text><line x1=\"532\" y1=\"77\" x2=\"552.2\" y2=\"77\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"566,77 552.2,84.5 552.2,69.5\" fill=\"#1B2430\"/><rect x=\"570\" y=\"50\" width=\"200\" height=\"54\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"670\" y=\"83\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">User, at the end</text><line x1=\"20\" y1=\"135\" x2=\"780\" y2=\"135\" stroke=\"#C9D1DC\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"20\" y=\"166\" font-size=\"20\" text-anchor=\"start\" fill=\"#009E73\" font-weight=\"700\">Organic</text><rect x=\"60\" y=\"250\" width=\"120\" height=\"54\" rx=\"10\" fill=\"#009E73\"/><text x=\"120\" y=\"283.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Version 1</text><line x1=\"182\" y1=\"272\" x2=\"292.3\" y2=\"259.5\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"306,258 293.1,267 291.4,252.1\" fill=\"#1B2430\"/><path d=\"M80,306 C70,338 170,338 162,312\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"161,306 154,318 169,318\" fill=\"#0072B2\"/><rect x=\"310\" y=\"228\" width=\"120\" height=\"54\" rx=\"10\" fill=\"#009E73\"/><text x=\"370\" y=\"261.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Version 2</text><line x1=\"432\" y1=\"250\" x2=\"542.3\" y2=\"237.5\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"556,236 543.1,245 541.4,230.1\" fill=\"#1B2430\"/><path d=\"M330,284 C320,316 420,316 412,290\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"411,284 404,296 419,296\" fill=\"#0072B2\"/><rect x=\"560\" y=\"206\" width=\"120\" height=\"54\" rx=\"10\" fill=\"#009E73\"/><text x=\"620\" y=\"239.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Version 3</text><path d=\"M580,262 C570,294 670,294 662,268\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"661,262 654,274 669,274\" fill=\"#0072B2\"/><text x=\"560\" y=\"322\" font-size=\"18\" text-anchor=\"middle\" fill=\"#0072B2\">Blue loop: the user's answer</text></svg>",
  "fr": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 350\" role=\"img\" aria-label=\"Innovation rigide et organique\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"350\" rx=\"14\" fill=\"#F7F9FC\"/><text x=\"20\" y=\"32\" font-size=\"20\" text-anchor=\"start\" fill=\"#D55E00\" font-weight=\"700\">Rigide</text><rect x=\"30\" y=\"50\" width=\"140\" height=\"54\" rx=\"10\" fill=\"#8A94A3\"/><text x=\"100\" y=\"83.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Plan</text><line x1=\"172\" y1=\"77\" x2=\"192.2\" y2=\"77\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"206,77 192.2,84.5 192.2,69.5\" fill=\"#1B2430\"/><rect x=\"210\" y=\"50\" width=\"140\" height=\"54\" rx=\"10\" fill=\"#8A94A3\"/><text x=\"280\" y=\"83.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Construire</text><line x1=\"352\" y1=\"77\" x2=\"372.2\" y2=\"77\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"386,77 372.2,84.5 372.2,69.5\" fill=\"#1B2430\"/><rect x=\"390\" y=\"50\" width=\"140\" height=\"54\" rx=\"10\" fill=\"#8A94A3\"/><text x=\"460\" y=\"83.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Livrer</text><line x1=\"532\" y1=\"77\" x2=\"552.2\" y2=\"77\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"566,77 552.2,84.5 552.2,69.5\" fill=\"#1B2430\"/><rect x=\"570\" y=\"50\" width=\"200\" height=\"54\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"670\" y=\"83\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">Utilisateur, à la fin</text><line x1=\"20\" y1=\"135\" x2=\"780\" y2=\"135\" stroke=\"#C9D1DC\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"20\" y=\"166\" font-size=\"20\" text-anchor=\"start\" fill=\"#009E73\" font-weight=\"700\">Organique</text><rect x=\"60\" y=\"250\" width=\"120\" height=\"54\" rx=\"10\" fill=\"#009E73\"/><text x=\"120\" y=\"283.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Version 1</text><line x1=\"182\" y1=\"272\" x2=\"292.3\" y2=\"259.5\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"306,258 293.1,267 291.4,252.1\" fill=\"#1B2430\"/><path d=\"M80,306 C70,338 170,338 162,312\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"161,306 154,318 169,318\" fill=\"#0072B2\"/><rect x=\"310\" y=\"228\" width=\"120\" height=\"54\" rx=\"10\" fill=\"#009E73\"/><text x=\"370\" y=\"261.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Version 2</text><line x1=\"432\" y1=\"250\" x2=\"542.3\" y2=\"237.5\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"556,236 543.1,245 541.4,230.1\" fill=\"#1B2430\"/><path d=\"M330,284 C320,316 420,316 412,290\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"411,284 404,296 419,296\" fill=\"#0072B2\"/><rect x=\"560\" y=\"206\" width=\"120\" height=\"54\" rx=\"10\" fill=\"#009E73\"/><text x=\"620\" y=\"239.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Version 3</text><path d=\"M580,262 C570,294 670,294 662,268\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"661,262 654,274 669,274\" fill=\"#0072B2\"/><text x=\"560\" y=\"322\" font-size=\"18\" text-anchor=\"middle\" fill=\"#0072B2\">Boucle bleue : le retour de l'utilisateur</text></svg>",
  "aeb": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 350\" role=\"img\" aria-label=\"ابتكار جامد وابتكار عضوي\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"350\" rx=\"14\" fill=\"#F7F9FC\"/><text x=\"20\" y=\"32\" font-size=\"20\" text-anchor=\"end\" direction=\"rtl\" fill=\"#D55E00\" font-weight=\"700\">جامد</text><rect x=\"30\" y=\"50\" width=\"140\" height=\"54\" rx=\"10\" fill=\"#8A94A3\"/><text x=\"100\" y=\"83.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">تخطيط</text><line x1=\"172\" y1=\"77\" x2=\"192.2\" y2=\"77\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"206,77 192.2,84.5 192.2,69.5\" fill=\"#1B2430\"/><rect x=\"210\" y=\"50\" width=\"140\" height=\"54\" rx=\"10\" fill=\"#8A94A3\"/><text x=\"280\" y=\"83.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">صنع</text><line x1=\"352\" y1=\"77\" x2=\"372.2\" y2=\"77\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"386,77 372.2,84.5 372.2,69.5\" fill=\"#1B2430\"/><rect x=\"390\" y=\"50\" width=\"140\" height=\"54\" rx=\"10\" fill=\"#8A94A3\"/><text x=\"460\" y=\"83.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">تسليم</text><line x1=\"532\" y1=\"77\" x2=\"552.2\" y2=\"77\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"566,77 552.2,84.5 552.2,69.5\" fill=\"#1B2430\"/><rect x=\"570\" y=\"50\" width=\"200\" height=\"54\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"670\" y=\"83\" font-size=\"17\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">المستعمل، في الآخر</text><line x1=\"20\" y1=\"135\" x2=\"780\" y2=\"135\" stroke=\"#C9D1DC\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"20\" y=\"166\" font-size=\"20\" text-anchor=\"end\" direction=\"rtl\" fill=\"#009E73\" font-weight=\"700\">عضوي</text><rect x=\"60\" y=\"250\" width=\"120\" height=\"54\" rx=\"10\" fill=\"#009E73\"/><text x=\"120\" y=\"283.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">نسخة 1</text><line x1=\"182\" y1=\"272\" x2=\"292.3\" y2=\"259.5\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"306,258 293.1,267 291.4,252.1\" fill=\"#1B2430\"/><path d=\"M80,306 C70,338 170,338 162,312\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"161,306 154,318 169,318\" fill=\"#0072B2\"/><rect x=\"310\" y=\"228\" width=\"120\" height=\"54\" rx=\"10\" fill=\"#009E73\"/><text x=\"370\" y=\"261.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">نسخة 2</text><line x1=\"432\" y1=\"250\" x2=\"542.3\" y2=\"237.5\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"556,236 543.1,245 541.4,230.1\" fill=\"#1B2430\"/><path d=\"M330,284 C320,316 420,316 412,290\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"411,284 404,296 419,296\" fill=\"#0072B2\"/><rect x=\"560\" y=\"206\" width=\"120\" height=\"54\" rx=\"10\" fill=\"#009E73\"/><text x=\"620\" y=\"239.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">نسخة 3</text><path d=\"M580,262 C570,294 670,294 662,268\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"661,262 654,274 669,274\" fill=\"#0072B2\"/><text x=\"560\" y=\"322\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#0072B2\">الحلقة الزرقاء: جواب المستعمل</text></svg>"
 },
 "caption": {
  "en": "Top: rigid planning, the user sees the product only at the end. Bottom: organic innovation, the user answers after each version and the direction is corrected.",
  "fr": "En haut : planification rigide, l'utilisateur ne voit le produit qu'à la fin. En bas : innovation organique, l'utilisateur répond après chaque version et la direction est corrigée.",
  "aeb": "الفوق: تخطيط جامد <bdi dir=\"ltr\">(planification rigide)</bdi>، المستعمل يشوف المنتوج كان في الآخر. اللوطة: ابتكار عضوي <bdi dir=\"ltr\">(innovation organique)</bdi>، المستعمل يجاوب بعد كل نسخة والاتجاه يتصلّح."
 }
},
    H(["1. Rigid planning vs organic emergence", "1. Planification rigide vs émergence organique", "1. التخطيط الجامد ضد البروز العضوي"]),
    P(["Slide 3 and Slide 6 contrast two ways of innovating. In rigid innovation (strict planning), everything is specified up front: a traditional car model locked for years or a waterfall IT project with a frozen specification and zero customer feedback until release. In organic innovation, organisations create open environments (fablabs, hackathons, makeathons, co-design workshops) that encourage spontaneous creativity, fast experiments and adaptation from real user feedback.", "Les slides 3 et 6 opposent deux approches. L'innovation rigide (planification stricte) fige tout à l'avance : modèle automobile figé sur plusieurs années ou projet informatique « waterfall » sans retour client avant la livraison. L'émergence organique crée un cadre ouvert (fablab, hackathon, makeathon) qui favorise la créativité, l'expérimentation rapide et l'adaptation.", "السلايد 3 و 6 يفرّقو بين طريقتين: الابتكار الجامد يجمّد كل شي من الأوّل كيف مشاريع " + Bd("waterfall") + " بلا رجوع للحريف، والابتكار العضوي يخلق فضاء حرّ كيف " + Bd("fablab") + " و " + Bd("hackathon") + " للتجربة السريعة والتعديل."]),
    SL("assets/img/cours/entrepreneuriat/dt/p003_1.webp", "DESIGN THINKING_INSAT2026 · Slide 3", ["Slide 3: Rigid innovation (traditional automotive, waterfall IT) vs organic innovation.", "Slide 3 : Innovation rigide (automobile traditionnelle, waterfall) vs innovation organique.", "السلايد 3: مقارنة بين الابتكار الجامد <bdi dir=\"ltr\">(Innovation rigide)</bdi> والابتكار العضوي <bdi dir=\"ltr\">(innovation organique)</bdi>."]),
    SV(svgOrg, ["Three pillars of modern responsible innovation: organic adaptation, human desirability, and DDRSE/SDG impact.", "Trois piliers de l'innovation responsable : adaptation organique, désirabilité humaine et impact DDRSE/ODD.", "ثلاث ركائز للابتكار المسؤول: التكيّف العضوي <bdi dir=\"ltr\">(adaptation organique)</bdi>، فهم الإنسان <bdi dir=\"ltr\">(désirabilité humaine)</bdi>، وأثر التنمية المستدامة <bdi dir=\"ltr\">(DDRSE/ODD)</bdi>."]),
    H(["2. Sustainability, DDRSE and the UN SDGs (ODD)", "2. Durabilité, DDRSE et Objectifs de Développement Durable (ODD)", "2. الاستدامة وأهداف التنمية المستدامة"]),
    P(["Slide 6 also defines sustainability: reducing negative impacts, limiting resource consumption, and slowing ecological damage (with regenerative design going even further by restoring ecosystems). In the INSAT course, every entrepreneurial project is evaluated through <dfn data-g=\"ddrse\">DDRSE</dfn> and the 17 UN <dfn data-g=\"odd\">SDGs (ODD)</dfn>. Crucially, social and environmental commitment is NOT a charity side-project: it must be integrated directly into the economic business model so that growth amplifies positive impact.", "La slide 6 définit aussi la durabilité : réduire les impacts négatifs, limiter la consommation et ralentir les dégâts (l'approche régénérative allant jusqu'à restaurer). À l'INSAT, chaque projet est guidé par le <dfn data-g=\"ddrse\">DDRSE</dfn> et les 17 <dfn data-g=\"odd\">ODD</dfn>. Point essentiel d'examen : l'engagement social doit être intégré au modèle économique lui-même, et non traité à part.", "السلايد 6 تعرّف الاستدامة: تقليص الآثار السلبية وتحديد الاستهلاك. في معهد " + Bd("INSAT") + "، كل مشروع يتقيّم عبر <dfn data-g=\"ddrse\">التنمية المستدامة</dfn> و <dfn data-g=\"odd\">أهداف التنمية المستدامة</dfn>. الأهمّ: الالتزام الاجتماعي لازم يكون داخل نموذج العمل موش صدقة على جنب."]),
    SL("assets/img/cours/entrepreneuriat/dt/p006_1.webp", "DESIGN THINKING_INSAT2026 · Slide 6", ["Slide 6: Comparing approaches — Rigid planning, Sustainability, Organic emergence.", "Slide 6 : Comparaison des approches — Planification rigide, Durabilité, Émergence organique.", "السلايد 6: مقارنة بين التخطيط الجامد <bdi dir=\"ltr\">(Planification rigide)</bdi>، الاستدامة <bdi dir=\"ltr\">(Durabilité)</bdi>، والبروز العضوي <bdi dir=\"ltr\">(Émergence organique)</bdi>."]),
    C("intuition", ["Sustainable scalability: growing without breaking your impact", "Scalabilité durable : grandir sans détruire son impact", "قابلية التوسّع المستدامة: تكبر من غير ما تفسّد أثرك"], ["A startup has strong <dfn data-g=\"scalability\">scalability</dfn> if it can grow rapidly across many users and channels without losing performance. In sustainable entrepreneurship (Exam 2025 Q1 & Q19), there is a second condition: scaling must ALSO maintain a positive social and environmental impact at large scale, not sacrifice ethics for short-term margin.", "Une start-up est <dfn data-g=\"scalability\">scalable</dfn> si elle peut croître rapidement sur de nombreux canaux sans compromettre sa performance. En entrepreneuriat durable (Examen 2025 Q1 et Q19), il y a une seconde exigence : maintenir un impact positif sur la communauté et l'environnement à grande échelle.", "قابلية التوسّع " + Bd("Scalability") + " معناها المنتوج يكبر بسرعة في برشا أسواق من غير ما تطيح الجودة، وفي ريادة الأعمال المستدامة لازم زادة يحافظ على الأثر الاجتماعي والبيئي الإيجابي."]),
    C("example", ["Worked example: SDG alignment in the INSAT Wasla project", "Exemple concret : alignement ODD du projet Wasla à l'INSAT", "مثال: ربط مشروع وصلة بأهداف التنمية المستدامة"], ["Wasla targets mountain douars in Kasserine (33.6 % poverty rate vs 15.3 % national average; only 14.8 % home Internet). It directly addresses SDG 9 (resilient infrastructure) and SDG 10 (reduced inequalities) using 100 % solar relays (0 kWh grid electricity during use) and a B2G municipal funding model so families pay 0 DT.", "Wasla cible les douars de montagne de Kasserine (33,6 % de pauvreté contre 15,3 % de moyenne nationale). Le projet répond directement à l'ODD 9 (infrastructures résilientes) et l'ODD 10 (inégalités réduites) avec des relais 100 % solaires et un financement B2G communal afin que les familles ne paient rien.", "مشروع " + Bd("Wasla") + " يستهدف دواوير القصرين ويخدم مباشرة " + Bd("ODD 9") + " (بنية تحتية مقاومة) و " + Bd("ODD 10") + " (تقليص الفوارق) بمرحّلات شمسية 100 % وتمويل من البلدية باش العائلات ما تخلّص شي."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["Which example illustrates rigid innovation (strict planning)?", "Quel exemple illustre l'innovation rigide (planification stricte) ?", "أما مثال يعبّر على الابتكار الجامد؟"],
        o: [["A weekend hackathon with live user tests", "Un hackathon avec tests utilisateurs en direct", "هاكاثون فيه تجارب مباشرة مع المستعملين"], ["A waterfall IT project with a frozen spec and no client feedback until release", "Un projet informatique waterfall à cahier des charges figé sans retour client avant la sortie", "مشروع برمجي جامد بلا رجوع للحريف قبل الخروج"], ["A fablab co-design workshop", "Un atelier de co-conception en fablab", "ورشة تصميم مشترك في فاب لاب"]], a: 1,
        w: [["Hackathons are organic emergence.", "Les hackathons relèvent de l'émergence organique.", "الهاكاثون ابتكار عضوي."], OK, ["Fablabs are organic emergence.", "Les fablabs relèvent de l'émergence organique.", "الفاب لاب ابتكار عضوي."]],
        e: ["Slide 3 explicitly cites waterfall IT and traditional automotive as rigid innovation.", "La slide 3 cite explicitement le waterfall et l'automobile traditionnelle.", "السلايد 3 تذكر " + Bd("waterfall") + " كابتكار جامد."] },
      { q: ["In sustainable entrepreneurship, what must be prioritised when analysing scalability?", "En entrepreneuriat durable, quel facteur prioriser lors de l'analyse de scalabilité ?", "في ريادة الأعمال المستدامة، شنوّة الأولوية كي نحلّلو قابلية التوسّع؟"],
        o: [["Short-term cost cuts regardless of SDGs", "Réduire les coûts à court terme sans se soucier des ODD", "نقص المصاريف على المدى القصير من غير اهتمام بالبيئة"], ["Growing while maintaining a positive social and environmental impact at scale", "Croître tout en maintenant un impact positif social et environnemental à grande échelle", "التوسّع مع المحافظة على أثر اجتماعي وبيئي إيجابي"], ["Staying in one small village forever", "Rester dans une zone géographique limitée", "البقاء في منطقة صغيرة للأبد"]], a: 1,
        w: [["Ignoring SDGs contradicts sustainable entrepreneurship.", "Ignorer les ODD contredit l'entrepreneuriat durable.", "تجاهل " + Bd("ODD") + " يناقض الاستدامة."], OK, ["A limited zone is the opposite of scalability.", "Une zone limitée est l'opposé de la scalabilité.", "البقاء في منطقة صغيرة عكس التوسّع."]],
        e: ["Sustainable scalability combines rapid growth with lasting positive impact (Exam 2025 Q1).", "La scalabilité durable allie croissance et impact positif à grande échelle (Examen 2025 Q1).", "التوسّع المستدام يجمع النموّ والأثر الإيجابي (امتحان 2025 " + Bd("Q1") + ")."] }
    ])
  ]);

  /* ---------- p04 quiz ---------- */
  pg("p04", ["Graded check on Design Thinking foundations, innovation modes and DDRSE", "Évaluation sur les fondements du Design Thinking, l'innovation et le DDRSE", "اختبار مقيّم على أسس التفكير التصميمي <bdi dir=\"ltr\">(Design Thinking)</bdi> والابتكار والاستدامة <bdi dir=\"ltr\">(DDRSE)</bdi>"], [
    Q(["Module 0 QCM (10 questions)", "QCM du module 0 (10 questions)", "اختبار الموديل 0 (10 أسئلة)"], [
      { q: ["Who popularised Design Thinking at IDEO and Stanford in the 1980s?", "Qui a popularisé le Design Thinking chez IDEO et Stanford dans les années 1980 ?", "شكون اللي شهر التفكير التصميمي في " + Bd("IDEO") + " و " + Bd("Stanford") + "؟"],
        o: [["David Kelley and Tim Brown", "David Kelley et Tim Brown", "دافيد كيلي وتيم براون"], ["Henry Ford and Frederick Taylor", "Henry Ford et Frederick Taylor", "هنري فورد وتايلور"], ["Alan Turing and John von Neumann", "Alan Turing et John von Neumann", "آلان تورينغ وفون نيومان"]], a: 0,
        w: [OK, ["Ford and Taylor represent mass production / rigid management.", "Ford et Taylor représentent l'organisation rigide.", "فورد وتايلور يمثّلو التنظيم الجامد."], ["Pioneers of computing, not Design Thinking.", "Pionniers de l'informatique, pas du Design Thinking.", "روّاد الإعلامية موش التفكير التصميمي."]],
        e: ["Slide 2 cites David Kelley and Tim Brown (IDEO, Stanford).", "La slide 2 cite David Kelley et Tim Brown.", "السلايد 2 تذكر " + Bd("David Kelley") + " و " + Bd("Tim Brown") + "."] },
      { q: ["What is the exact order of the 5 Design Thinking stages?", "Quel est l'ordre exact des 5 étapes du Design Thinking ?", "شنوّة الترتيب الصحيح للمراحل الخمسة؟"],
        o: [["Ideate -> Empathise -> Define -> Test -> Prototype", "Idéation -> Empathie -> Définir -> Tester -> Prototyper", "توليد -> تعاطف -> تحديد -> اختبار -> نمذجة"], ["Empathise -> Define -> Ideate -> Prototype -> Test", "Empathie -> Définir -> Idéation -> Prototyper -> Tester", "التعاطف -> التحديد -> التوليد -> النمذجة -> الاختبار"], ["Prototype -> Define -> Empathise -> Ideate -> Test", "Prototyper -> Définir -> Empathie -> Idéation -> Tester", "نمذجة -> تحديد -> تعاطف -> توليد -> اختبار"]], a: 1,
        w: [["Never ideate before empathising.", "On n'idée jamais avant l'empathie.", "ما تولّدش أفكار قبل ما تتعاطف."], OK, ["You cannot prototype before understanding the user.", "On ne prototype pas avant de comprendre le besoin.", "ما تعملش نموذج قبل ما تفهم المشكل."]],
        e: ["Empathise, Define, Ideate, Prototype, Test (with iterative loops).", "Empathie, Définir, Idéation, Prototyper, Tester.", "التعاطف، التحديد، التوليد، النمذجة، والاختبار."] },
      { tf: false, q: ["In Design Thinking, once you finish the Prototype stage, you are forbidden from going back to Define.", "En Design Thinking, une fois le prototype terminé, il est interdit de revenir à l'étape Définir.", "في التفكير التصميمي، كي توفى النمذجة ممنوع ترجع لمرحلة التحديد."],
        e: ["False: Design Thinking is iterative; test insights frequently reframe the problem.", "Faux : le processus est itératif et les tests redéfinissent souvent le problème.", "غلط: المسار تكراري والاختبار ينجّم يخلّينا نعدّلو المشكل."] },
      { q: ["Which setting best exemplifies organic emergence (Slide 6)?", "Quel cadre illustre le mieux l'émergence organique (Slide 6) ?", "أما فضاء يمثّل البروز العضوي حسب السلايد 6؟"],
        o: [["A fablab or hackathon", "Un fablab ou un hackathon", "فاب لاب ولا هاكاثون"], ["A 5-year frozen automotive blueprint", "Un plan automobile figé sur 5 ans", "مخطّط سيارات جامد على 5 سنين"], ["A strict waterfall specification", "Un cahier des charges waterfall strict", "كراس شروط جامد"]], a: 0,
        w: [OK, ["Rigid planning example from Slide 3.", "Exemple de planification rigide (Slide 3).", "مثال للتخطيط الجامد."], ["Rigid planning example from Slide 3.", "Exemple de planification rigide (Slide 3).", "مثال للتخطيط الجامد."]],
        e: ["Slide 6 cites fablabs, hackathons and makeathons as organic emergence.", "La slide 6 cite fablabs, hackathons et makeathons.", "السلايد 6 تذكر " + Bd("fablab") + " و " + Bd("hackathon") + "."] },
      { q: ["According to Slide 6, sustainability primarily aims to:", "Selon la slide 6, la durabilité vise principalement à :", "حسب السلايد 6، الاستدامة تهدف أساسا لـ:"],
        o: [["Maximise resource consumption", "Maximiser la consommation de ressources", "تضخيم استهلاك الموارد"], ["Reduce negative impacts, limit consumption and slow damage", "Réduire les impacts négatifs, limiter la consommation et ralentir les dégâts", "تقليص الآثار السلبية والحدّ من الاستهلاك وتبطيء الأضرار"], ["Eliminate all prototypes", "Éliminer tout prototypage", "إلغاء النماذج الأوّلية"]], a: 1,
        w: [["The exact opposite of sustainability.", "L'exact opposé de la durabilité.", "عكس الاستدامة تماما."], OK, ["Prototyping reduces waste by testing cheaply.", "Le prototypage évite justement le gaspillage.", "النمذجة تنقّص التبذير."]],
        e: ["Slide 6 bullet list under Durabilité.", "Slide 6, encadré Durabilité.", "السلايد 6 تحت عنوان الاستدامة."] },
      { q: ["How do the UN SDGs (ODD) influence Design Thinking in entrepreneurship?", "Comment les ODD influencent-ils le Design Thinking en entrepreneuriat ?", "كيفاش تأثّر " + Bd("ODD") + " على التفكير التصميمي؟"],
        o: [["They focus solely on industrial throughput", "Ils se concentrent uniquement sur l'efficacité industrielle", "تركّز كان على الإنتاج الصناعي"], ["They guide innovative solutions balancing social, economic and environmental impact", "Ils orientent vers des solutions innovantes alliant impact social, économique et environnemental", "توجّه الحلول المبتكرة باش توازن الأثر الاجتماعي والاقتصادي والبيئي"], ["They forbid making any revenue", "Ils interdisent tout revenu", "تمنع الربح تماما"]], a: 1,
        w: [["Too narrow; ignores people and planet.", "Trop étroit ; ignore le social et l'environnement.", "ضيّقة برشا وتتجاهل الإنسان والبيئة."], OK, ["Viability is required so the impact lasts.", "La viabilité est nécessaire pour pérenniser l'impact.", "الجدوى الاقتصادية لازمة باش الأثر يدوم."]],
        e: ["Exam 2025 Q6: SDGs align innovation with triple social, economic and environmental impact.", "Examen 2025 Q6 : triple impact social, économique et environnemental.", "امتحان 2025 " + Bd("Q6") + ": الأثر الثلاثي الاجتماعي والاقتصادي والبيئي."] },
      { tf: true, q: ["For a company to be truly responsible, its social commitment must be integrated into its economic business model.", "Pour être véritablement responsable, l'engagement social d'une entreprise doit être intégré à son modèle économique.", "باش المؤسّسة تكون مسؤولة بصح، التزامها الاجتماعي لازم يكون مدمج في نموذجها الاقتصادي."],
        e: ["True (Exam 2025 Q23): responsibility must be structural, not superficial.", "Vrai (Examen 2025 Q23) : la responsabilité doit être au cœur du modèle.", "صحيح (امتحان 2025 " + Bd("Q23") + "): المسؤولية تكون في صلب النموذج الاقتصادي."] },
      { q: ["What weight does 'DDRSE impact and understanding the user need' carry in the INSAT scoring grid?", "Quelle pondération porte « Impact DDRS et compréhension du besoin » dans la grille INSAT ?", "قدّاش وزن معيار أثر " + Bd("DDRS") + " وفهم الحاجة في شبكة تقييم " + Bd("INSAT") + "؟"],
        o: [["10 %", "10 %", "10 %"], ["20 %", "20 %", "20 %"], ["40 %", "40 %", "40 %"]], a: 2,
        w: [["10 % is for LCA/carbon footprint.", "10 % correspond à l'ACV et l'empreinte carbone.", "10 % متاع تحليل دورة الحياة."], ["20 % is for Innovation/Feasibility or Business Plan.", "20 % correspond à Innovation/Faisabilité ou Business Plan.", "20 % متاع الابتكار ولا نموذج العمل."], OK],
        e: ["Grille Scoring.pdf: 40 % for DDRSE and user-need comprehension.", "Grille Scoring.pdf : 40 % pour Impact DDRS et compréhension du besoin.", "شبكة التقييم تعطي 40 % لفهم الحاجة وأثر الاستدامة."] },
      { q: ["Which statement best defines scalability in a Design Thinking project?", "Quelle affirmation définit le mieux la scalabilité dans un projet Design Thinking ?", "شنوّة أحسن تعريف لقابلية التوسّع " + Bd("Scalability") + "؟"],
        o: [["Growing rapidly across many distribution channels without compromising performance or positive impact", "Se développer rapidement sur de nombreux canaux sans compromettre la performance ni l'impact positif", "التوسّع بسرعة عبر برشا قنوات من غير ما تطيح الجودة ولا الأثر الإيجابي"], ["Serving only one neighbourhood with manual work", "Servir un seul quartier manuellement", "خدمة حومة وحدة باليد"], ["Raising the price every month", "Augmenter le prix chaque mois", "الزيادة في السوم كل شهر"]], a: 0,
        w: [OK, ["Manual local-only delivery does not scale.", "Un service manuel local ne passe pas à l'échelle.", "الخدمة اليدوية المحلّية ما تتوسّعش."], ["Price hikes are not scalability.", "Monter les prix n'est pas de la scalabilité.", "الزيادة في السوم موش توسّع."]],
        e: ["Exam 2025 Q1, Q3 and Q19 all test this exact definition of scalability.", "Les questions Q1, Q3 et Q19 de 2025 testent exactement cette définition.", "الأسئلة " + Bd("Q1, Q3, Q19") + " من امتحان 2025 تختبر نفس التعريف."] },
      { q: ["Why does Design Thinking pair scientific rigour with human empathy?", "Pourquoi le Design Thinking associe-t-il rigueur scientifique et empathie humaine ?", "علاش التفكير التصميمي يجمع الدقّة العلمية مع التعاطف الإنساني؟"],
        o: [["To replace engineers with marketers", "Pour remplacer les ingénieurs par des marketeurs", "باش نعوّضو المهندسين بالمسوّقين"], ["To ground creative ideas in real field evidence and testable prototypes", "Pour ancrer les idées créatives dans des preuves terrain et des prototypes testables", "باش نبنيو الأفكار المبدعة على معطيات ميدانية ونماذج قابلة للاختبار"], ["To avoid talking to customers", "Pour éviter de parler aux clients", "باش نتفاداو نحكيو مع الحرفاء"]], a: 1,
        w: [["Engineers remain central to feasibility and prototyping.", "Les ingénieurs restent centraux pour la faisabilité.", "المهندس يبقى عنصر أساسي."], OK, ["Talking to users is the very first step.", "Parler aux utilisateurs est la toute première étape.", "الحديث مع المستعملين هو أوّل خطوة."]],
        e: ["Slide 2: Design Thinking marries scientific rigour (analysis, prototyping, testing) with human empathy.", "Slide 2 : rigueur scientifique et empathie humaine.", "السلايد 2: دقّة علمية مع تعاطف إنساني."] }
    ], true)
  ]);

  /* ---------- p05 exam 2025 part 1 ---------- */
  pg("p05", ["Past exam QCM (2025) — Design Thinking, SDGs and Scalability", "Examen QCM 2025 — Design Thinking, ODD et Scalabilité", "امتحان 2025 — التفكير التصميمي <bdi dir=\"ltr\">(Design Thinking)</bdi>، أهداف التنمية المستدامة <bdi dir=\"ltr\">(ODD)</bdi> وقابلية التوسّع <bdi dir=\"ltr\">(Scalabilité)</bdi>"], [
    {
 "t": "callout",
 "kind": "warning",
 "title": {
  "en": "No official correction",
  "fr": "Pas de correction officielle",
  "aeb": "ما فمّاش تصحيح رسمي"
 },
 "text": {
  "en": "The 2025 paper (version V1, 35 questions) was found without an official correction. The yellow marks on the scan were added by an unknown person: they are <b>not</b> a correction. Our answers are justified one by one; they agree with these marks. The marking scale (points per question, negative marks) is not printed on the pages we have.",
  "fr": "L'épreuve 2025 (version V1, 35 questions) a été trouvée sans correction officielle. Les marques jaunes sur le scan ont été ajoutées par une personne inconnue : ce n'est <b>pas</b> une correction. Nos réponses sont justifiées une par une ; elles concordent avec ces marques. Le barème (points par question, points négatifs) n'est pas imprimé sur les pages que nous avons.",
  "aeb": "امتحان 2025 (35 سؤال) لقيناه من غير تصحيح رسمي. العلامات الصفراء في السكان زادها شخص ما نعرفوهش: <b>موش</b> تصحيح. أجوبتنا مفسّرة سؤال بسؤال وتتماشى مع العلامات. توزيع النقاط موش مكتوب في الصفحات إلّي عندنا."
 }
},
      EXR({
      title: ["Exam 2025, Part 1: Questions 1, 3, 6, 19, 22, 23", "Examen 2025, Partie 1 : Questions 1, 3, 6, 19, 22, 23", "امتحان 2025، الجزء 1: الأسئلة 1، 3، 6، 19، 22، 23"],
      source: "Examen Création d'Entreprise 2025 (INSAT) · QCM Q1, Q3, Q6, Q19, Q22, Q23",
      points: "6 / 35 questions",
      scan: "assets/img/exams/entrepreneuriat/ent2025_p2.webp",
      scanCaption: ["Original scan of Exam 2025 (page 2, showing Q1 to Q12). Note: yellow highlights on the scan are from a student copy, not an official key.", "Scan original de l'examen 2025 (page 2, Q1 à Q12). Les surlignages jaunes viennent d'une copie d'étudiant, pas d'un corrigé officiel.", "نسخة من امتحان 2025 (الصفحة 2). التلوين الأصفر متاع طالب موش إصلاح رسمي."],
      statement: [
        "<b>Q1.</b> Lors de l'analyse de la scalabilité d'une solution en lien avec l'entrepreneuriat durable, quel facteur doit être priorisé ?<br>a) La rapidité de mise en œuvre sans impact environnemental.<br>b) La capacité à croître tout en maintenant un impact positif sur la communauté et l'environnement à grande échelle.<br>c) L'optimisation des marges bénéficiaires sans se soucier des ODD.<br>d) La réduction des coûts de production à court terme.<br><br><b>Q3.</b> Quelle affirmation caractérise le mieux le concept de scalabilité dans le cadre du Design Thinking pour un projet entrepreneurial ?<br>a) La capacité du produit à se développer rapidement à travers un grand nombre de canaux de distribution sans compromettre sa performance.<br>b) La capacité du produit à être utilisé dans une zone géographique limitée.<br>c) L'évaluation des coûts associés à l'introduction de nouveaux produits sur le marché.<br>d) La possibilité de réaliser des tests pilotes avant la commercialisation.<br><br><b>Q6.</b> Comment les ODD influencent-ils le processus de Design Thinking dans une démarche entrepreneuriale ?<br>a) Ils imposent des contraintes strictes sur les objectifs financiers du projet.<br>b) Ils permettent de développer des solutions innovantes en mettant l'accent sur l'impact social, économique et environnemental.<br>c) Ils se concentrent uniquement sur l'efficacité des processus industriels.<br>d) Ils sont utilisés principalement pour la planification à long terme.<br><br><b>Q19.</b> La scalabilité d'un projet implique-t-elle la capacité de l'entreprise à s'étendre rapidement tout en maintenant un impact positif sur la société et l'environnement ? a) Oui  b) Non<br><br><b>Q22.</b> Le Design Thinking est-il un processus itératif qui permet de résoudre des problèmes complexes en tenant compte des besoins sociaux, environnementaux et économiques ? a) Oui  b) Non<br><br><b>Q23.</b> L'engagement social d'une entreprise doit-il être intégré à son modèle économique pour être considéré comme véritablement responsable ? a) Oui  b) Non",
        "<b>Q1.</b> Lors de l'analyse de la scalabilité d'une solution en lien avec l'entrepreneuriat durable, quel facteur doit être priorisé ?<br>a) La rapidité de mise en œuvre sans impact environnemental.<br>b) La capacité à croître tout en maintenant un impact positif sur la communauté et l'environnement à grande échelle.<br>c) L'optimisation des marges bénéficiaires sans se soucier des ODD.<br>d) La réduction des coûts de production à court terme.<br><br><b>Q3.</b> Quelle affirmation caractérise le mieux le concept de scalabilité dans le cadre du Design Thinking pour un projet entrepreneurial ?<br>a) La capacité du produit à se développer rapidement à travers un grand nombre de canaux de distribution sans compromettre sa performance.<br>b) La capacité du produit à être utilisé dans une zone géographique limitée.<br>c) L'évaluation des coûts associés à l'introduction de nouveaux produits sur le marché.<br>d) La possibilité de réaliser des tests pilotes avant la commercialisation.<br><br><b>Q6.</b> Comment les ODD influencent-ils le processus de Design Thinking dans une démarche entrepreneuriale ?<br>a) Ils imposent des contraintes strictes sur les objectifs financiers du projet.<br>b) Ils permettent de développer des solutions innovantes en mettant l'accent sur l'impact social, économique et environnemental.<br>c) Ils se concentrent uniquement sur l'efficacité des processus industriels.<br>d) Ils sont utilisés principalement pour la planification à long terme.<br><br><b>Q19.</b> La scalabilité d'un projet implique-t-elle la capacité de l'entreprise à s'étendre rapidement tout en maintenant un impact positif sur la société et l'environnement ? a) Oui  b) Non<br><br><b>Q22.</b> Le Design Thinking est-il un processus itératif qui permet de résoudre des problèmes complexes en tenant compte des besoins sociaux, environnementaux et économiques ? a) Oui  b) Non<br><br><b>Q23.</b> L'engagement social d'une entreprise doit-il être intégré à son modèle économique pour être considéré comme véritablement responsable ? a) Oui  b) Non",
        "الأسئلة " + Bd("Q1, Q3, Q6, Q19, Q22, Q23") + " من امتحان 2025 (النص الأصلي بالفرنسية في الأعلى وفي السكان): تسأل على قابلية التوسّع المستدامة، تأثير أهداف التنمية المستدامة " + Bd("ODD") + " على التفكير التصميمي، الطابع التكراري للمنهجية، ودمج الالتزام الاجتماعي في النموذج الاقتصادي."
      ],
      hint: ["Look for the options that combine growth/innovation with the triple bottom line (social, economic, environmental) rather than narrow short-term cost cutting.", "Cherche les réponses qui associent croissance/innovation et triple impact (social, économique, environnemental), jamais le seul profit à court terme.", "لوّج ديما على الإجابات اللي تجمع النموّ والابتكار مع الأثر الثلاثي (اجتماعي، اقتصادي، بيئي)."],
      official: false,
      sol: [
 {
  "t": "table",
  "head": [
   {
    "en": "Question",
    "fr": "Question"
   },
   {
    "en": "Answer",
    "fr": "Réponse"
   },
   {
    "en": "Why",
    "fr": "Justification"
   },
   {
    "en": "Source",
    "fr": "Source"
   }
  ],
  "rows": [
   [
    {
     "en": "Q1",
     "fr": "Q1"
    },
    {
     "en": "b",
     "fr": "b"
    },
    {
     "en": "Of the four options, only b keeps growth and positive impact together; a, c and d leave the impact out.",
     "fr": "Des quatre options, seule b garde ensemble croissance et impact positif ; a, c et d laissent l'impact de côté."
    },
    {
     "en": "<i>Grille Scoring</i>: \"Innovation, faisabilité et scalabilité\" (deploying on a larger scale) and the SDG criterion. The combination of the two is our reasoning.",
     "fr": "<i>Grille Scoring</i> : « Innovation, faisabilité et scalabilité » (déployer à plus grande échelle) et critère ODD. Le lien entre les deux est notre raisonnement."
    }
   ],
   [
    {
     "en": "Q3",
     "fr": "Q3"
    },
    {
     "en": "a",
     "fr": "a"
    },
    {
     "en": "To be scalable is to grow quickly without losing performance; b is a limit, c a cost study, d a pilot.",
     "fr": "Être scalable, c'est grandir vite sans perdre en performance ; b est une limite, c une étude de coûts, d un pilote."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 27</i> only names the goal (scalable). <i>Internet source:</i> Shopify France, Le guide du business model scalable, https://www.shopify.com/fr/blog/business-model-scalable",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 27</i> cite seulement l'objectif (scalable). <i>Source internet :</i> Shopify France, Le guide du business model scalable, https://www.shopify.com/fr/blog/business-model-scalable"
    }
   ],
   [
    {
     "en": "Q6",
     "fr": "Q6"
    },
    {
     "en": "b",
     "fr": "b"
    },
    {
     "en": "The SDGs cover the three dimensions, economic, social and environmental: they orient the solutions.",
     "fr": "Les ODD couvrent les trois dimensions, économique, sociale et environnementale : ils orientent les solutions."
    },
    {
     "en": "<i>Grille Scoring</i> (justify environmental, social and economic impacts and their contribution to the SDGs). <i>Internet source:</i> United Nations, Transforming our world: the 2030 Agenda for Sustainable Development, https://sdgs.un.org/2030agenda",
     "fr": "<i>Grille Scoring</i> (justifier les impacts environnementaux, sociaux et économiques et leur contribution aux ODD). <i>Source internet :</i> United Nations, Transforming our world: the 2030 Agenda for Sustainable Development, https://sdgs.un.org/2030agenda"
    }
   ],
   [
    {
     "en": "Q19",
     "fr": "Q19"
    },
    {
     "en": "a (Oui)",
     "fr": "a (Oui)"
    },
    {
     "en": "Same idea as Q1 and Q3: rapid growth together with a positive impact.",
     "fr": "Même idée que Q1 et Q3 : croissance rapide avec un impact positif."
    },
    {
     "en": "Same sources as Q1. In general business language, scalability does not include the impact: this is the sense of the sustainable entrepreneurship of the exam.",
     "fr": "Mêmes sources que Q1. Dans le langage courant des affaires, la scalabilité n'inclut pas l'impact : c'est le sens de l'entrepreneuriat durable de l'examen."
    }
   ],
   [
    {
     "en": "Q22",
     "fr": "Q22"
    },
    {
     "en": "a (Oui)",
     "fr": "a (Oui)"
    },
    {
     "en": "Design Thinking is iterative and is used for complex, badly defined problems.",
     "fr": "Le Design Thinking est itératif et sert aux problèmes complexes, mal définis."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 3</i> (development by iterations with continuous user feedback). <i>Internet source:</i> IxDF, What is Design Thinking?, https://ixdf.org/literature/topics/design-thinking",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 3</i> (développement par itérations, avec feedback continu des utilisateurs). <i>Source internet :</i> IxDF, What is Design Thinking?, https://ixdf.org/literature/topics/design-thinking"
    }
   ],
   [
    {
     "en": "Q23",
     "fr": "Q23"
    },
    {
     "en": "a (Oui)",
     "fr": "a (Oui)"
    },
    {
     "en": "If the commitment is outside the business model, it stops as soon as money is short.",
     "fr": "Si l'engagement est hors du modèle économique, il s'arrête dès que l'argent manque."
    },
    {
     "en": "No slide states this rule word for word. It is our reasoning, in line with <i>Grille Scoring</i> (economic viability and SDG impact judged on the same project).",
     "fr": "Aucune diapositive n'énonce cette règle mot pour mot. C'est notre raisonnement, cohérent avec <i>Grille Scoring</i> (viabilité économique et impact ODD jugés sur le même projet)."
    }
   ]
  ],
  "caption": {
   "en": "Proposed answers. No official correction was found.",
   "fr": "Réponses proposées. Aucune correction officielle n'a été trouvée."
  }
 }
]
    }),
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
   "id": "entrepreneuriat-m0-f01",
   "q": {
    "en": "Where does Design Thinking start: from the technology or from people?",
    "fr": "D'où part le Design Thinking : de la technologie ou de l'humain ?"
   },
   "a": {
    "en": "From people, their needs and constraints. The technology comes after.",
    "fr": "De l'humain, de ses besoins et de ses contraintes. La technologie vient après."
   }
  },
  {
   "id": "entrepreneuriat-m0-f02",
   "q": {
    "en": "Which two qualities does it combine (slide 2)?",
    "fr": "Quelles deux qualités combine-t-il (slide 2) ?"
   },
   "a": {
    "en": "Scientific rigour and creativity.",
    "fr": "La rigueur scientifique et la créativité."
   }
  },
  {
   "id": "entrepreneuriat-m0-f03",
   "q": {
    "en": "Name the five stages, in order.",
    "fr": "Citez les cinq étapes, dans l'ordre."
   },
   "a": {
    "en": "Empathy, define, ideation, prototype, test.",
    "fr": "Empathie, définir, idéation, prototyper, tester."
   }
  },
  {
   "id": "entrepreneuriat-m0-f04",
   "q": {
    "en": "Is the process linear?",
    "fr": "Le processus est-il linéaire ?"
   },
   "a": {
    "en": "No, it is iterative: a test can send you back to the prototype, the ideas or the definition.",
    "fr": "Non, il est itératif : un test peut ramener au prototype, aux idées ou à la définition."
   }
  },
  {
   "id": "entrepreneuriat-m0-f05",
   "q": {
    "en": "Which tools belong to the \"define\" stage?",
    "fr": "Quels outils appartiennent à l'étape « définir » ?"
   },
   "a": {
    "en": "POV, HMW, benchmark, positioning map, USP.",
    "fr": "POV, HMW, benchmark, carte de positionnement, USP."
   }
  },
  {
   "id": "entrepreneuriat-m0-f06",
   "q": {
    "en": "Rigid or organic innovation: what is the difference?",
    "fr": "Innovation rigide ou organique : quelle différence ?"
   },
   "a": {
    "en": "Rigid: everything is fixed in advance (waterfall). Organic: short iterations with continuous user feedback.",
    "fr": "Rigide : tout est fixé à l'avance (waterfall). Organique : itérations courtes avec retour continu des utilisateurs."
   }
  },
  {
   "id": "entrepreneuriat-m0-f07",
   "q": {
    "en": "What does \"sustainable scalability\" mean in the 2025 exam?",
    "fr": "Que veut dire « scalabilité durable » dans l'examen 2025 ?"
   },
   "a": {
    "en": "To grow quickly while keeping a positive impact on the community and the environment.",
    "fr": "Croître rapidement tout en gardant un impact positif sur la communauté et l'environnement."
   }
  },
  {
   "id": "entrepreneuriat-m0-f08",
   "q": {
    "en": "Where must the social commitment of a company be placed?",
    "fr": "Où faut-il placer l'engagement social d'une entreprise ?"
   },
   "a": {
    "en": "Inside the business model itself, not beside it.",
    "fr": "Dans le modèle économique lui-même, pas à côté."
   }
  },
  {
   "id": "entrepreneuriat-m0-f09",
   "q": {
    "en": "What are the three dimensions of sustainable development?",
    "fr": "Quelles sont les trois dimensions du développement durable ?"
   },
   "a": {
    "en": "Economic, social and environmental.",
    "fr": "Économique, sociale et environnementale."
   }
  },
  {
   "id": "entrepreneuriat-m0-f10",
   "q": {
    "en": "Exam trap: a solution grows very fast and pollutes more and more. Is it a sustainable scalable solution?",
    "fr": "Piège d'examen : une solution grandit très vite et pollue de plus en plus. Est-elle scalable au sens durable ?"
   },
   "a": {
    "en": "No. Growth alone is not enough, the positive impact must hold at large scale.",
    "fr": "Non. La croissance seule ne suffit pas, l'impact positif doit tenir à grande échelle."
   }
  }
 ]
}
  ]);
})();
