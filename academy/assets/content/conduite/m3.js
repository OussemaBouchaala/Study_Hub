/* conduite - m3 Modèles de changement : Lewin, Kotter, ADKAR */
(function () {
  var L = function (en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; };
  var B = function (s) { return '<bdi dir="ltr">(' + s + ')</bdi>'; };
  var S = "assets/img/exams/conduite/", G = "assets/img/gen/conduite/";
  var SL = function (file, n, cap) { return { t: "slide", src: S + file, ref: "Conduite · Modèles de changement · Slide " + n, caption: cap }; };
  var CHK = L("Check yourself", "Vérifiez-vous", "ثبّت روحك");
  var INTU = L("Intuition", "Intuition", "باش تفهم");
  function q(qq, opts, a, why, ex) { return { q: qq, options: opts, answer: a, why: why, explain: ex }; }
  function F(s) { return L(s, s, s); }

  /* ---------------- p01 story ---------------- */
  SHContent.page("conduite.m3.p01", {
    subtitle: L("Lewin, Kotter, ADKAR: three ways to look at the same journey", "Lewin, Kotter, ADKAR : trois façons de regarder le même voyage", "لوين <bdi dir=\"ltr\">(Lewin)</bdi>، كوتر <bdi dir=\"ltr\">(Kotter)</bdi>، ADKAR: ثلاثة طرق باش نشوفو نفس الثنية"),
    blocks: [
      { t: "hero", src: "assets/img/schem/conduite/m3_hero.svg", title: L("Three paths, one destination", "Trois chemins, une destination", "ثلاثة ثنايا، وجهة وحدة"), text: L(" A model is a map. None is the territory, each shows something the others hide.", " Un modèle est une carte. Aucune n'est le territoire, chacune montre ce que les autres cachent.", " النموذج خريطة. حتّى وحدة موش هي الأرض، كل وحدة تورّي حاجة الأخرين يخبّيوها.") },
      { t: "comic", panels: [
        { who: "youssef", say: L("Three models for one exam. Can't I just learn Kotter? It has the most steps, it must be the best.", "Trois modèles pour un seul examen. Je ne peux pas juste apprendre Kotter ? Il a le plus d'étapes, il doit être le meilleur.", "ثلاثة نماذج لامتحان واحد. ما نجّمش نحفظ كوتر برك؟ عندو أكثر مراحل، أكيد هو الأحسن.") },
        { who: "karim", say: L("Think of a road trip from Tunis to Tozeur. Lewin tells you the three phases: leave home, drive, settle in. Kotter is the trip leader's checklist: convince the group to go, form the team, show the destination...", "Pense à un voyage de Tunis à Tozeur. Lewin te donne les trois phases : quitter la maison, rouler, s'installer. Kotter, c'est la check-list du chef de groupe : convaincre le groupe de partir, former l'équipe, montrer la destination...", "تخيّل سفرة من تونس لتوزر. لوين يعطيك الثلاثة مراحل: تخرج من الدار، تسوق، تستقرّ. كوتر هي الليستة متاع قائد المجموعة: يقنع الجماعة يمشيو، يكوّن الفريق، يورّي الوجهة...") },
        { who: "youssef", say: L("And ADKAR?", "Et ADKAR ?", "و ADKAR؟") },
        { who: "karim", say: L("ADKAR looks at each passenger. Does he know why we go? Does he want to? Does he know how to drive in the desert? Can he actually do it? Will he keep doing it? One passenger blocked at 'want' blocks the whole car.", "ADKAR regarde chaque passager. Sait-il pourquoi on part ? En a-t-il envie ? Sait-il conduire dans le désert ? En est-il capable ? Va-t-il continuer ? Un passager bloqué sur « envie » bloque toute la voiture.", "ADKAR يشوف كل راكب. يعرف علاش ماشين؟ يحبّ؟ يعرف يسوق في الصحراء؟ ينجم فعلا؟ باش يكمّل؟ راكب واحد واقف عند 'يحبّ' يوقّف الكرهبة الكلّ.") },
        { who: "youssef", say: L("So the conclusion slide is right: the model matters less than how you adapt it.", "Donc la diapositive de conclusion a raison : le modèle compte moins que la façon de l'adapter.", "يعني السلايد متاع الخاتمة عندها الحقّ: النموذج أقلّ أهمية من كيفاش تأقلمو.") },
        { who: "karim", say: L("Exactly, and the 2026 exam asked what they have in common: they all propose a progressive and structured approach. Let's open each one.", "Exactement, et l'examen 2026 demandait leur point commun : ils proposent tous une démarche progressive et structurée. Ouvrons-les un par un.", "بالضبط، وامتحان 2026 سأل على النقطة المشتركة: الكلّ يقترحو منهجية تدريجية ومنظّمة. نحلّوهم واحد بواحد.") }
      ] },
      SL("cours_models_p02.webp", 2, L("Why accompany change: an unprepared change almost always fails.", "Pourquoi accompagner le changement : un changement non préparé échoue presque toujours.", "علاش نرافقو التغيير: تغيير موش محضّر تقريبا ديما يفشل.")),
      SL("cours_models_p03.webp", 3, L("Thinking globally: analyse factors, examine forces, establish cause and effect, identify resistances, adapt.", "Réfléchir globalement : analyser les facteurs, examiner les forces, établir les causes et effets, identifier les résistances, s'adapter.", "نخمّمو بشمولية: نحلّلو العوامل، القوى، الأسباب والنتائج، المقاومة، ونتأقلمو.")),
      { t: "p", text: L("Slide 3 already contains the seed of Lewin's force-field idea: <b>examine the different forces present</b> to better understand change, correct course, or even abandon the idea. You will play with it in the lab.", "La diapositive 3 contient déjà l'idée du champ de forces de Lewin : <b>examiner les différentes forces en présence</b> pour mieux appréhender le changement, rectifier le tir, voire abandonner l'idée. Vous la manipulerez dans le labo.", "السلايد 3 فيها من الأوّل فكرة حقل القوى <bdi dir=\"ltr\">(champ de forces)</bdi> متاع لوين: <b>نشوفو القوى الموجودة</b> باش نفهمو التغيير، نصلّحو، ولّا حتّى نبطّلو الفكرة. باش تلعب بيها في المخبر.") },
      SL("cours_models_p04.webp", 4, L("The major stake: the capacity to manage change. Three models: Lewin, Kotter, ADKAR.", "L'enjeu majeur : la capacité à gérer les changements. Trois modèles : Lewin, Kotter, ADKAR.", "الرهان الأكبر: القدرة على التصرّف في التغيير. ثلاثة نماذج."))
    ]
  });

  /* ---------------- p02 Lewin ---------------- */
  var svgLewin = '<svg viewBox="0 0 640 200" role="img" aria-label="Lewin"><defs><marker id="ar3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#555"/></marker></defs>' +
    '<g text-anchor="middle" font-weight="700" font-size="17"><rect x="20" y="50" width="170" height="90" rx="16" fill="#56B4E9"/><text x="105" y="92" fill="#fff">DÉGEL</text><text x="105" y="117" fill="#fff" font-size="12" font-weight="400">sortir de l\'équilibre</text>' +
    '<rect x="235" y="50" width="170" height="90" rx="16" fill="#CC79A7"/><text x="320" y="92" fill="#fff">CHANGEMENT</text><text x="320" y="117" fill="#fff" font-size="12" font-weight="400">mouvement, apprentissage</text>' +
    '<rect x="450" y="50" width="170" height="90" rx="16" fill="#0072B2"/><text x="535" y="92" fill="#fff">REGEL</text><text x="535" y="117" fill="#fff" font-size="12" font-weight="400">stabiliser le nouveau</text></g>' +
    '<g stroke="#555" stroke-width="3"><line x1="192" y1="95" x2="230" y2="95" marker-end="url(#ar3)"/><line x1="407" y1="95" x2="445" y2="95" marker-end="url(#ar3)"/></g>' +
    '<g font-size="11" fill="#555" text-anchor="middle"><text x="105" y="170">cible, argumentaire</text><text x="320" y="170">médias, relais, expérimentations</text><text x="535" y="170">focus groupes, engagement</text></g></svg>';
  SHContent.page("conduite.m3.p02", {
    subtitle: L("Change by persuasion in three phases and seven steps", "Le changement par la persuasion en trois phases et sept étapes", "التغيير بالإقناع في ثلاثة مراحل وسبعة خطوات"),
    blocks: [
      { t: "h2", text: L("1. The simple version: unfreeze, change, refreeze", "1. La version simple : dégel, changement, regel", "1. النسخة الساهلة: ذوبان، تغيير، تجميد") },
      { t: "p", text: L("Kurt Lewin, a psychologist of the 1940s, compared an organisation to a block of ice. To change its shape you cannot hammer it: it breaks. You must first <b>unfreeze</b> it (make people ready to leave the current equilibrium), then <b>change</b> it (the movement, the learning), then <b>refreeze</b> it (stabilise the new shape so it does not slip back). This is <dfn data-g=\"lewin\">Lewin's model</dfn>.", "Kurt Lewin, psychologue des années 1940, comparait une organisation à un bloc de glace. Pour changer sa forme, on ne peut pas taper dessus : il se brise. Il faut d'abord le <b>dégeler</b> (préparer les personnes à quitter l'équilibre actuel), puis le <b>changer</b> (le mouvement, l'apprentissage), puis le <b>regeler</b> (stabiliser la nouvelle forme pour éviter le retour en arrière). C'est le <dfn data-g=\"lewin\">modèle de Lewin</dfn>.", "كورت لوين، عالم نفس في الأربعينات، شبّه الشركة بقطعة ثلج. باش تبدّل شكلها ما تنجمش تضربها: تتكسّر. لازم في الأوّل <b>تذوّبها</b> (تحضّر الناس باش يخرجو من التوازن الحالي)، ومن بعد <b>تبدّلها</b> (الحركة والتعلّم)، ومن بعد <b>تجمّدها</b> (تثبّت الشكل الجديد باش ما يرجعش). هذا <dfn data-g=\"lewin\">نموذج لوين</dfn>.") },
      {
 "t": "svg",
 "svg": {
  "en": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 320\" role=\"img\" aria-label=\"Ice, water, new shape\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"320\" rx=\"14\" fill=\"#F7F9FC\"/><path d=\"M50,100 l110,0 l0,110 l-110,0 Z\" fill=\"#BFE3F7\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M50,100 l30,-28 l110,0 l-30,28 Z\" fill=\"#E4F4FC\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M160,100 l30,-28 l0,110 l-30,28 Z\" fill=\"#93CDEB\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"208\" y1=\"150\" x2=\"268.4\" y2=\"150\" stroke=\"#D55E00\" stroke-width=\"6\" stroke-linecap=\"round\"/><polygon points=\"290,150 268.4,162 268.4,138\" fill=\"#D55E00\"/><path d=\"M310,110 L330,212 L470,212 L490,110\" fill=\"none\" stroke=\"#1B2430\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M316,140 Q345,126 372,140 T428,140 T484,140 L470,210 L331,210 Z\" fill=\"#56B4E9\"/><circle cx=\"360\" cy=\"170\" r=\"6\" fill=\"#fff\"/><circle cx=\"400\" cy=\"186\" r=\"5\" fill=\"#fff\"/><circle cx=\"440\" cy=\"165\" r=\"6\" fill=\"#fff\"/><line x1=\"510\" y1=\"150\" x2=\"570.4\" y2=\"150\" stroke=\"#0072B2\" stroke-width=\"6\" stroke-linecap=\"round\"/><polygon points=\"592,150 570.4,162 570.4,138\" fill=\"#0072B2\"/><path d=\"M690,78 L752,185 L628,185 Z\" fill=\"#BFE3F7\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M690,78 L752,185 L776,168 Z\" fill=\"#93CDEB\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"120\" y=\"262\" font-size=\"22\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">1. unfreeze</text><text x=\"400\" y=\"262\" font-size=\"22\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">2. change</text><text x=\"690\" y=\"262\" font-size=\"22\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">3. refreeze</text><text x=\"120\" y=\"292\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">leave the old balance</text><text x=\"400\" y=\"292\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">learn, experiment</text><text x=\"690\" y=\"292\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">stabilise</text></svg>",
  "fr": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 320\" role=\"img\" aria-label=\"Glace, eau, nouvelle forme\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"320\" rx=\"14\" fill=\"#F7F9FC\"/><path d=\"M50,100 l110,0 l0,110 l-110,0 Z\" fill=\"#BFE3F7\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M50,100 l30,-28 l110,0 l-30,28 Z\" fill=\"#E4F4FC\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M160,100 l30,-28 l0,110 l-30,28 Z\" fill=\"#93CDEB\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"208\" y1=\"150\" x2=\"268.4\" y2=\"150\" stroke=\"#D55E00\" stroke-width=\"6\" stroke-linecap=\"round\"/><polygon points=\"290,150 268.4,162 268.4,138\" fill=\"#D55E00\"/><path d=\"M310,110 L330,212 L470,212 L490,110\" fill=\"none\" stroke=\"#1B2430\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M316,140 Q345,126 372,140 T428,140 T484,140 L470,210 L331,210 Z\" fill=\"#56B4E9\"/><circle cx=\"360\" cy=\"170\" r=\"6\" fill=\"#fff\"/><circle cx=\"400\" cy=\"186\" r=\"5\" fill=\"#fff\"/><circle cx=\"440\" cy=\"165\" r=\"6\" fill=\"#fff\"/><line x1=\"510\" y1=\"150\" x2=\"570.4\" y2=\"150\" stroke=\"#0072B2\" stroke-width=\"6\" stroke-linecap=\"round\"/><polygon points=\"592,150 570.4,162 570.4,138\" fill=\"#0072B2\"/><path d=\"M690,78 L752,185 L628,185 Z\" fill=\"#BFE3F7\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M690,78 L752,185 L776,168 Z\" fill=\"#93CDEB\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"120\" y=\"262\" font-size=\"22\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">1. dégel</text><text x=\"400\" y=\"262\" font-size=\"22\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">2. changement</text><text x=\"690\" y=\"262\" font-size=\"22\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">3. regel</text><text x=\"120\" y=\"292\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">quitter l'équilibre</text><text x=\"400\" y=\"292\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">apprendre, expérimenter</text><text x=\"690\" y=\"292\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">stabiliser</text></svg>",
  "aeb": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 320\" role=\"img\" aria-label=\"ثلج، ماء، شكل جديد\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"320\" rx=\"14\" fill=\"#F7F9FC\"/><path d=\"M50,100 l110,0 l0,110 l-110,0 Z\" fill=\"#BFE3F7\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M50,100 l30,-28 l110,0 l-30,28 Z\" fill=\"#E4F4FC\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M160,100 l30,-28 l0,110 l-30,28 Z\" fill=\"#93CDEB\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"208\" y1=\"150\" x2=\"268.4\" y2=\"150\" stroke=\"#D55E00\" stroke-width=\"6\" stroke-linecap=\"round\"/><polygon points=\"290,150 268.4,162 268.4,138\" fill=\"#D55E00\"/><path d=\"M310,110 L330,212 L470,212 L490,110\" fill=\"none\" stroke=\"#1B2430\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M316,140 Q345,126 372,140 T428,140 T484,140 L470,210 L331,210 Z\" fill=\"#56B4E9\"/><circle cx=\"360\" cy=\"170\" r=\"6\" fill=\"#fff\"/><circle cx=\"400\" cy=\"186\" r=\"5\" fill=\"#fff\"/><circle cx=\"440\" cy=\"165\" r=\"6\" fill=\"#fff\"/><line x1=\"510\" y1=\"150\" x2=\"570.4\" y2=\"150\" stroke=\"#0072B2\" stroke-width=\"6\" stroke-linecap=\"round\"/><polygon points=\"592,150 570.4,162 570.4,138\" fill=\"#0072B2\"/><path d=\"M690,78 L752,185 L628,185 Z\" fill=\"#BFE3F7\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M690,78 L752,185 L776,168 Z\" fill=\"#93CDEB\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"120\" y=\"262\" font-size=\"22\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">1. ذوبان</text><text x=\"400\" y=\"262\" font-size=\"22\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">2. تغيير</text><text x=\"690\" y=\"262\" font-size=\"22\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">3. تجميد</text><text x=\"120\" y=\"292\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">نخرجو من القديم</text><text x=\"400\" y=\"292\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">نتعلّمو ونجرّبو</text><text x=\"690\" y=\"292\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">نثبّتو</text></svg>"
 },
 "caption": {
  "en": "Thaw, reshape, freeze again: the image behind Lewin's model. The final block is solid again, but with a new shape.",
  "fr": "Dégeler, remodeler, regeler : l'image derrière le modèle de Lewin. Le bloc final est de nouveau solide, mais avec une nouvelle forme.",
  "aeb": "نذوّبو، نبدّلو الشكل، ونجمّدو: الصورة متاع نموذج لوين. في الآخر البلوك يرجع صحيح أما بشكل جديد."
 }
},
      SL("cours_models_p05.webp", 5, L("Lewin's model of change by persuasion: seven steps spread over DÉGEL, CHANGEMENT, REGEL.", "Modèle de Lewin, changement par la persuasion : sept étapes réparties sur DÉGEL, CHANGEMENT, REGEL.", "نموذج لوين بالإقناع: سبعة خطوات على الذوبان <bdi dir=\"ltr\">(Dégel)</bdi> والتغيير <bdi dir=\"ltr\">(Changement)</bdi> والتجميد <bdi dir=\"ltr\">(Regel)</bdi>.")),
      { t: "svg", svg: svgLewin, caption: L("The three phases with the steps that belong to each.", "Les trois phases avec les étapes qui leur appartiennent.", "الثلاثة مراحل والخطوات متاع كل وحدة.") },
      { t: "h2", text: L("2. The seven steps (slide 6)", "2. Les sept étapes (diapositive 6)", "2. السبعة خطوات (السلايد 6)") },
      SL("cours_models_p06.webp", 6, L("Lewin's seven steps.", "Les sept étapes de Lewin.", "السبعة خطوات متاع لوين.")),
      { t: "steps", items: [
        { text: L("<b>Target (cible)</b>: define precisely the target of the change, all the actors concerned, and those who will concretely drive it.", "<b>Cible</b> : définir avec précision la cible du changement, tous les acteurs concernés et ceux qui vont actionner le changement de manière concrète.", "<b>الهدف</b> <bdi dir=\"ltr\">(Cible)</bdi>: نحدّدو بالدقّة شكون يمسّو التغيير، الفاعلين الكلّ، وشكون باش يحرّكو بصفة ملموسة.") },
        { text: L("<b>Argumentation</b>: build the change argument, focusing on the <b>what</b>, the <b>how</b> and the <b>why</b>.", "<b>Argumentaire</b> : construire un argumentaire du changement en privilégiant le <b>quoi</b>, le <b>comment</b> et le <b>pourquoi</b>.", "<b>الحجج</b> <bdi dir=\"ltr\">(Argumentaire)</bdi>: نبنيو حجج التغيير على <b>شنوّة</b> و <b>كيفاش</b> و <b>علاش</b>.") },
        { text: L("<b>Media</b>: mobilise the right communication media, and prefer <b>hot media</b> (with interaction) for behavioural change.", "<b>Médias</b> : mobiliser les bons médias de communication et privilégier les <b>médias chauds</b> (avec interaction) pour les changements de comportement.", "<b>الوسائل</b> <bdi dir=\"ltr\">(Médias)</bdi>: نستعملو الوسائل الصحيحة ونفضّلو <b>الوسائل السخونة</b> (فيها تفاعل) لتغيير السلوك.") },
        { text: L("<b>Relays</b>: have legitimate and attractive relays covering the target, to pass on the change messages every day.", "<b>Relais</b> : avoir des relais légitimes et attractifs qui couvrent la cible pour relayer au quotidien les messages du changement.", "<b>النواقل</b> <bdi dir=\"ltr\">(Relais)</bdi>: نلقاو نواقل شرعيين ومحبوبين يغطّيو الهدف وينقلو الرسائل كل نهار.") },
        { text: L("<b>Experimentation</b>: favour times to experiment with the change through role-plays and real situations.", "<b>Expérimentations</b> : privilégier des temps d'expérimentation du changement avec des mises en situation.", "<b>التجارب</b> <bdi dir=\"ltr\">(Expérimentations)</bdi>: نعطيو وقت باش الناس تجرّب التغيير في وضعيات حقيقية.") },
        { text: L("<b>Focus groups</b>: set up exchange groups about the experiments.", "<b>Focus groupes</b> : mettre en place des focus groupes, des groupes d'échanges sur les expérimentations du changement.", "<b>مجموعات النقاش</b> <bdi dir=\"ltr\">(Focus groupes)</bdi>: نعملو مجموعات يتبادلو فيها على التجارب.") },
        { text: L("<b>Commitment / appropriation</b>: moments aiming at the actors' commitment, defining what is good in the change for the future.", "<b>Engagement</b> : avoir des temps d'appropriation visant l'engagement des acteurs, des moments pour définir ce qui est bien dans le changement pour le futur.", "<b>الالتزام</b> <bdi dir=\"ltr\">(Engagement)</bdi>: أوقات باش الفاعلين يتبنّاو التغيير ويحدّدو شنوّة الباهي فيه للمستقبل.") }
      ] },
      { t: "callout", kind: "tip", title: L("The key sentence of slide 6", "La phrase clé de la diapositive 6", "الجملة المفتاح في السلايد 6"), text: L("« Ici, l'état souhaité est vu comme la <b>force motrice</b> du changement et les acteurs de l'organisation sont considérés comme les <b>agents du changement</b>. » Lewin pulls with the desired state (a positive image of the future) and relies on the actors themselves, through persuasion rather than force.", "« Ici, l'état souhaité est vu comme la <b>force motrice</b> du changement et les acteurs de l'organisation sont considérés comme les <b>agents du changement</b>. » Lewin tire par l'état souhaité (une image positive du futur) et s'appuie sur les acteurs eux-mêmes, par la persuasion plutôt que par la force.", "« Ici, l'état souhaité est vu comme la <b>force motrice</b> du changement et les acteurs de l'organisation sont considérés comme les <b>agents du changement</b>. » يعني لوين يجبد بالحالة المرغوبة ويعتمد على الفاعلين بيدّهم، بالإقناع موش بالقوّة.") },
      { t: "h2", text: L("3. Going deeper: the force field", "3. Plus loin : le champ de forces", "3. نتعمّقو: حقل القوى") },
      { t: "p", text: L("Lewin's model rests on a second idea, the <dfn data-g=\"champ_forces\">force-field analysis</dfn>. Any situation is a balance between <b>driving forces</b> (pushing towards change: clients, competition, a new law) and <b>restraining forces</b> (holding back: fear, habits, workload). To unfreeze, you can increase the driving forces, or reduce the restraining forces. Lewin's insight: pushing harder increases tension and resistance; <b>reducing the restraining forces</b> moves the balance with less conflict. This is why listening, training and reassuring are not 'soft' extras: they are the most efficient lever.", "Le modèle de Lewin repose sur une seconde idée, l'<dfn data-g=\"champ_forces\">analyse du champ de forces</dfn>. Toute situation est un équilibre entre <b>forces motrices</b> (qui poussent au changement : clients, concurrence, nouvelle loi) et <b>forces de résistance</b> (qui freinent : peur, habitudes, charge de travail). Pour dégeler, on peut augmenter les forces motrices ou réduire les forces de résistance. L'intuition de Lewin : pousser plus fort augmente la tension et la résistance ; <b>réduire les forces de résistance</b> déplace l'équilibre avec moins de conflit. C'est pourquoi écouter, former et rassurer ne sont pas des « extras » : c'est le levier le plus efficace.", "نموذج لوين مبني على فكرة ثانية: <dfn data-g=\"champ_forces\">تحليل حقل القوى</dfn> <bdi dir=\"ltr\">(analyse du champ de forces)</bdi>. كل وضعية هي توازن بين <b>قوى دافعة</b> (تدزّ للتغيير: حرفاء، منافسة، قانون جديد) و <b>قوى مقاومة</b> (تفرمل: خوف، عادات، خدمة زايدة). باش نذوّبو، ننجمو نزيدو الدافعة ولّا ننقّصو المقاومة. فكرة لوين: كي تدزّ أقوى يزيد التوتّر والمقاومة؛ كي <b>تنقّص المقاومة</b> يتحرّك التوازن بأقلّ صراع. هاذاكا علاش الاستماع والتكوين والطمأنة موش زيادة: هوما أنجع رافعة.") },
      { t: "callout", kind: "example", title: L("Worked case: Lewin in a Tunisian bank branch network", "Cas résolu : Lewin dans un réseau d'agences bancaires", "حالة محلولة: لوين في شبكة فروع بنكية"),
        text: L("Goal: tellers must advise clients on the mobile app instead of doing transactions for them. <b>Unfreeze</b>: target = 400 tellers and their branch managers; argument = what (advise), how (2-minute demo), why (queues, clients leaving for digital banks); hot media = branch meetings with Q&A, not a PDF. <b>Change</b>: relays = one respected teller per region; experimentation = 10 pilot branches for a month; focus groups = pilot tellers share tips and problems. <b>Refreeze</b>: commitment = tellers define the 'good practices' that become the new standard; the indicator 'clients onboarded on the app' enters the branch dashboard.", "Objectif : les guichetiers doivent conseiller les clients sur l'application mobile au lieu de faire les opérations à leur place. <b>Dégel</b> : cible = 400 guichetiers et leurs chefs d'agence ; argumentaire = quoi (conseiller), comment (démo de 2 minutes), pourquoi (files d'attente, clients partant vers les banques en ligne) ; médias chauds = réunions d'agence avec questions, pas un PDF. <b>Changement</b> : relais = un guichetier respecté par région ; expérimentation = 10 agences pilotes pendant un mois ; focus groupes = les pilotes partagent astuces et problèmes. <b>Regel</b> : engagement = les guichetiers définissent les « bonnes pratiques » qui deviennent la norme ; l'indicateur « clients inscrits sur l'appli » entre dans le tableau de bord de l'agence.", "الهدف: الكونتوارية يوجّهو الحرفاء للتطبيقة في بلاصة ما يعملولهم العمليات. <b>ذوبان</b>: الهدف = 400 كونتواري ومديرين الفروع؛ الحجج = شنوّة (نوجّهو)، كيفاش (عرض بدقيقتين)، علاش (الصفوف، الحرفاء يمشيو للبنوك الرقمية)؛ وسائل سخونة = اجتماعات في الفرع بأسئلة موش " + B("PDF") + ". <b>تغيير</b>: نواقل = كونتواري محترم في كل جهة؛ تجارب = 10 فروع تجريبية شهر؛ مجموعات نقاش = التجريبيين يتبادلو. <b>تجميد</b>: الكونتوارية يحدّدو الممارسات الباهية اللي تولّي القاعدة؛ مؤشّر 'حرفاء سجّلو في التطبيقة' يدخل لوحة القيادة.") },
      { t: "quiz", title: CHK, items: [
        q(L("Lewin's three phases are...", "Les trois phases de Lewin sont...", "الثلاثة مراحل متاع لوين هوما..."), [L("dégel, changement, regel", "dégel, changement, regel", "ذوبان، تغيير، تجميد"), L("choc, remise en question, engagement", "choc, remise en question, engagement", "صدمة، مراجعة، التزام"), L("urgence, coalition, vision", "urgence, coalition, vision", "استعجال، تحالف، رؤية")], 0,
          [L("Yes.", "Oui.", "إيه."), L("Kübler-Ross phases.", "Phases de Kübler-Ross.", "مراحل كوبلر روس."), L("First Kotter steps.", "Premières étapes de Kotter.", "أوّل مراحل كوتر.")], L("Exam 2026 Q1.2 asks exactly this.", "L'examen 2026 Q1.2 demande exactement cela.", "امتحان 2026 Q1.2 يسأل هذا بالضبط.")),
        q(L("For a behavioural change, Lewin recommends...", "Pour un changement de comportement, Lewin recommande...", "لتغيير السلوك، لوين ينصح بـ..."), [L("hot media, with interaction", "les médias chauds, avec interaction", "وسائل سخونة فيها تفاعل"), L("a formal memo", "une note de service", "مذكّرة رسمية"), L("silence until launch", "le silence jusqu'au lancement", "السكوت حتّى الإطلاق")], 0,
          [L("Step 3.", "Étape 3.", "الخطوة 3."), L("Cold medium, no interaction.", "Média froid, sans interaction.", "وسيلة باردة بلا تفاعل."), L("Contradicts anticipation.", "Contraire à l'anticipation.", "عكس الاستباق.")], L("Médias chauds.", "Médias chauds.", "وسائل سخونة.")),
        { type: "tf", q: L("In Lewin's model, the desired state is the driving force and actors are change agents.", "Chez Lewin, l'état souhaité est la force motrice et les acteurs sont des agents du changement.", "عند لوين، الحالة المرغوبة هي القوّة الدافعة والفاعلين وكلاء التغيير."), answer: true, explain: L("Slide 6.", "Diapositive 6.", "السلايد 6.") }
      ] }
    ]
  });

  /* ---------------- p03 Kotter ---------------- */
  var svgK = '<svg viewBox="0 0 640 230" role="img" aria-label="Kotter steps">' +
    (function () { var labs = ["urgence", "coalition", "vision", "communiquer", "inciter à l'action", "victoires rapides", "consolider", "ancrer"]; var cols = ["#D55E00", "#D55E00", "#D55E00", "#0072B2", "#0072B2", "#0072B2", "#009E73", "#009E73"]; var s = ""; for (var i = 0; i < 8; i++) { var x = 20 + i * 76, y = 180 - i * 20; s += '<rect x="' + x + '" y="' + y + '" width="70" height="' + (200 - y) + '" rx="6" fill="' + cols[i] + '" opacity=".85"/><text x="' + (x + 35) + '" y="' + (y + 20) + '" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">' + (i + 1) + '</text><text x="' + (x + 35) + '" y="222" text-anchor="middle" font-size="10" fill="#333">' + labs[i] + '</text>'; } return s; })() +
    '<g font-size="11" font-weight="700"><text x="20" y="20" fill="#D55E00">créer le climat</text><text x="250" y="20" fill="#0072B2">engager l\'organisation</text><text x="480" y="20" fill="#009E73">implanter, pérenniser</text></g></svg>';
  SHContent.page("conduite.m3.p03", {
    subtitle: L("Leading Change (1996): the manager as relay and translator", "Leading Change (1996) : le manager relais et traducteur", "قيادة التغيير (1996): المدير ناقل ومترجم"),
    blocks: [
      { t: "h2", text: L("1. Objective and context", "1. Objectif et contexte", "1. الهدف والسياق") },
      SL("cours_models_p07.webp", 7, L("Kotter: managers are relays and translators of change; failures come from the lack of method.", "Kotter : les managers sont relais et traducteurs du changement ; les échecs viennent de l'absence de méthodologie.", "كوتر: المديرين نواقل ومترجمين؛ الفشل يجي من غياب المنهجية.")),
      { t: "list", items: [
        L("<b>Objective</b>: Kotter rehabilitates the role of <b>managers</b>. They are <b>relays and translators</b> of change projects: they translate them into everyday acts.", "<b>Objectif</b> : Kotter réhabilite le rôle des <b>managers</b>. Ils sont des <b>relais et des traducteurs</b> des projets de changement : ils les traduisent dans les actes quotidiens.", "<b>الهدف</b>: كوتر يرجّع القيمة لدور <b>المديرين</b>. هوما <b>نواقل ومترجمين</b> للمشاريع: يترجموها لأفعال يومية."),
        L("<b>Context</b>: Kotter (1996) surveyed about a hundred companies. Failures are explained by the <b>absence of methodology</b>. Change happens not in projects but through the <b>attitude and posture of managers every day</b>.", "<b>Contexte</b> : Kotter (1996) a enquêté auprès d'une centaine d'entreprises. Les échecs s'expliquent par l'<b>absence de méthodologie</b>. Les changements ne se font pas dans les projets mais par l'<b>attitude et la posture des managers au quotidien</b>.", "<b>السياق</b>: كوتر (1996) عمل بحث على قريب مية شركة. الفشل سببو <b>غياب المنهجية</b>. التغيير ما يصيرش في المشاريع، يصير <b>بموقف وتصرّف المديرين كل نهار</b>."),
        L("<b>Prescription</b>: success requires the mobilisation and commitment of managers; train them in their role of <b>change agent</b> through the eight-step model.", "<b>Préconisation</b> : la réussite passe par la mobilisation et l'engagement des managers ; les former à leur rôle d'<b>agent du changement</b> par le modèle en huit étapes.", "<b>التوصية</b>: النجاح يستحقّ تحريك والتزام المديرين؛ نكوّنوهم على دورهم <b>كوكلاء تغيير</b> <bdi dir=\"ltr\">(agent du changement)</bdi> بالثمنية مراحل.")
      ] },
      { t: "h2", text: L("2. The eight steps", "2. Les huit étapes", "2. الثمنية مراحل") },
      SL("cours_models_p08.webp", 8, L("Kotter's eight steps, from Leading Change (1996).", "Les huit étapes de Kotter, d'après Leading Change (1996).", "الثمنية مراحل متاع كوتر.")),
      { t: "svg", svg: svgK, caption: L("A staircase: each step rests on the previous one. Three blocks: climate (1-3), engagement (4-6), implementation and anchoring (7-8).", "Un escalier : chaque marche repose sur la précédente. Trois blocs : climat (1-3), engagement (4-6), implantation et ancrage (7-8).", "دروج: كل درجة على اللي قبلها. ثلاثة بلوكات: المناخ (1-3)، الانخراط (4-6)، التطبيق والترسيخ (7-8).") },
      SL("cours_models_p09.webp", 9, L("Detail of each step.", "Détail de chaque étape.", "تفصيل كل مرحلة.")),
      { t: "table", head: [L("Step", "Étape", "المرحلة"), L("What the course says", "Ce que dit le cours", "شنوّة يقول الكورس"), L("Typical action", "Action typique", "فعل نموذجي")], rows: [
        [L("1. Create urgency", "1. Créer l'urgence", "1. نخلقو الاستعجال"), L("a sense of urgency (<dfn data-g=\"burning\">burning platform</dfn>) through the argumentation of the change", "un sentiment d'urgence (<dfn data-g=\"burning\">burning platform</dfn>) au travers de l'argumentation", "إحساس بالاستعجال (<dfn data-g=\"burning\">المنصّة اللي تشعل</dfn>) بالحجج"), L("show the figures: lost clients, falling margins", "montrer les chiffres : clients perdus, marges en baisse", "نورّيو الأرقام: حرفاء ضاعو، ربح يهبط")],
        [L("2. Form a powerful coalition", "2. Former une coalition puissante", "2. نكوّنو تحالف قوي"), L("the manager, whatever his level, establishes leadership to pull his team into the dynamic", "le manager, quel que soit son niveau, établit un leadership pour entraîner ses collaborateurs", "المدير، مهما كان مستواه، يبني قيادة باش يجرّ فريقو"), L("a small team of respected people with clear roles", "une petite équipe de personnes respectées avec des rôles clairs", "فريق صغير من ناس محترمين بأدوار واضحة")],
        [L("3. Create a vision", "3. Créer une vision", "3. نبنيو رؤية"), L("a vision of the future to avoid fear of change", "une vision du futur afin d'éviter la peur du changement", "رؤية للمستقبل باش نتجنّبو الخوف"), L("one sentence anyone can repeat", "une phrase que chacun peut répéter", "جملة وحدة كل واحد يعاودها")],
        [L("4. Communicate the vision", "4. Communiquer la vision", "4. نوصلو الرؤية"), L("recalled very regularly, insisting on the target and the urgency", "rappelée très régulièrement, en insistant sur la cible et l'urgence", "نعاودوها ديما ونركّزو على الهدف والاستعجال"), L("plenary, meetings, weekly point", "plénière, réunions, point hebdomadaire", "اجتماع عام، اجتماعات، نقطة أسبوعية")],
        [L("5. Empower action", "5. Inciter à l'action", "5. نحرّكو الفعل"), L("make people experiment operationally and treat obstacles (resistances and <b>irritants</b>)", "inciter à expérimenter de manière opérationnelle et traiter les obstacles (résistances et <b>irritants</b>)", "نخلّيو الناس تجرّب ونعالجو العوائق (المقاومة و <b>المزعجات</b> <bdi dir=\"ltr\">(irritants)</bdi>)"), L("resources, training, remove blocking rules", "moyens, formation, supprimer les règles bloquantes", "وسائل، تكوين، ننحّيو القواعد اللي تعطّل")],
        [L("6. Generate quick wins", "6. Générer des victoires rapides", "6. نحقّقو انتصارات سريعة <bdi dir=\"ltr\">(quick wins)</bdi>"), L("short-term victories and milestones for involvement and commitment", "des victoires à court terme et des repères pour l'implication et l'engagement", "انتصارات قريبة ومعالم للانخراط"), L("first project delivered, first client satisfied, celebrated", "premier projet livré, premier client satisfait, célébré", "أوّل مشروع، أوّل حريف فرحان، ونحتفلو")],
        [L("7. Consolidate", "7. Consolider les succès", "7. نثبّتو النجاحات"), L("quick wins often come from an experiment, to be generalised to all or part of the scope", "les victoires rapides viennent souvent d'une expérimentation à généraliser", "الانتصارات عادة من تجربة لازم نعمّموها"), L("extend the pilot to all sites", "étendre le pilote à tous les sites", "نوسّعو التجربة لكل المواقع")],
        [L("8. Anchor the change", "8. Ancrer le changement", "8. نرسّخو التغيير"), L("one of the hardest points: anchoring takes longer than the accompaniment period", "un des points les plus difficiles : les délais d'ancrage sont souvent plus longs que les temps d'accompagnement", "من أصعب النقاط: الترسيخ ياخذ أكثر من وقت المرافقة"), L("new rules, recruitment, rituals, indicators", "nouvelles règles, recrutement, rituels, indicateurs", "قواعد جديدة، انتداب، عادات، مؤشّرات")]
      ] },
      {
 "t": "svg",
 "svg": {
  "en": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 360\" role=\"img\" aria-label=\"The guiding coalition\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"360\" rx=\"14\" fill=\"#F7F9FC\"/><circle cx=\"400\" cy=\"185\" r=\"168\" fill=\"#F0F4F8\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-dasharray=\"6 8\"/><circle cx=\"548.3\" cy=\"207.4\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"534.1\" cy=\"252.2\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"506.8\" cy=\"290.3\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"469\" cy=\"318.2\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"424.5\" cy=\"333\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"377.6\" cy=\"333.3\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"332.8\" cy=\"319.1\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"294.7\" cy=\"291.8\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"266.8\" cy=\"254\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"252\" cy=\"209.5\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"251.7\" cy=\"162.6\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"265.9\" cy=\"117.8\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"293.2\" cy=\"79.7\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"331\" cy=\"51.8\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"375.5\" cy=\"37\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"422.4\" cy=\"36.7\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"467.2\" cy=\"50.9\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"505.3\" cy=\"78.2\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"533.2\" cy=\"116\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"548\" cy=\"160.5\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"400\" cy=\"185\" r=\"92\" fill=\"#FFF3D6\" stroke=\"#E69F00\" stroke-width=\"4\"/><path d=\"M400,128 L457,185 L400,242 L343,185 Z\" fill=\"none\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"400\" cy=\"128\" r=\"20\" fill=\"#0072B2\"/><circle cx=\"457\" cy=\"185\" r=\"20\" fill=\"#009E73\"/><circle cx=\"400\" cy=\"242\" r=\"20\" fill=\"#D55E00\"/><circle cx=\"343\" cy=\"185\" r=\"20\" fill=\"#CC79A7\"/><line x1=\"383\" y1=\"120\" x2=\"238\" y2=\"70\" stroke=\"#0072B2\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"44\" width=\"212\" height=\"54\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><text x=\"130\" y=\"77\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">sponsor who decides</text><line x1=\"476\" y1=\"178\" x2=\"574\" y2=\"75\" stroke=\"#009E73\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"576\" y=\"44\" width=\"204\" height=\"54\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"678\" y=\"77\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">field managers</text><line x1=\"383\" y1=\"252\" x2=\"238\" y2=\"300\" stroke=\"#D55E00\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"274\" width=\"212\" height=\"54\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"130\" y=\"306.9\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">technical expert</text><line x1=\"336\" y1=\"203\" x2=\"240\" y2=\"190\" stroke=\"#CC79A7\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"162\" width=\"204\" height=\"54\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#CC79A7\" stroke-width=\"2.5\"/><text x=\"126\" y=\"194.9\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">respected colleague</text><rect x=\"590\" y=\"262\" width=\"190\" height=\"66\" rx=\"10\" fill=\"#1B2430\"/><text x=\"685\" y=\"290.3\" font-size=\"17\" text-anchor=\"middle\" fill=\"#fff\">the whole company</text><text x=\"685\" y=\"311.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#fff\">follows them</text><line x1=\"588\" y1=\"290\" x2=\"540\" y2=\"270\" stroke=\"#1B2430\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>",
  "fr": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 360\" role=\"img\" aria-label=\"La coalition\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"360\" rx=\"14\" fill=\"#F7F9FC\"/><circle cx=\"400\" cy=\"185\" r=\"168\" fill=\"#F0F4F8\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-dasharray=\"6 8\"/><circle cx=\"548.3\" cy=\"207.4\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"534.1\" cy=\"252.2\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"506.8\" cy=\"290.3\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"469\" cy=\"318.2\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"424.5\" cy=\"333\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"377.6\" cy=\"333.3\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"332.8\" cy=\"319.1\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"294.7\" cy=\"291.8\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"266.8\" cy=\"254\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"252\" cy=\"209.5\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"251.7\" cy=\"162.6\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"265.9\" cy=\"117.8\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"293.2\" cy=\"79.7\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"331\" cy=\"51.8\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"375.5\" cy=\"37\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"422.4\" cy=\"36.7\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"467.2\" cy=\"50.9\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"505.3\" cy=\"78.2\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"533.2\" cy=\"116\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"548\" cy=\"160.5\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"400\" cy=\"185\" r=\"92\" fill=\"#FFF3D6\" stroke=\"#E69F00\" stroke-width=\"4\"/><path d=\"M400,128 L457,185 L400,242 L343,185 Z\" fill=\"none\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"400\" cy=\"128\" r=\"20\" fill=\"#0072B2\"/><circle cx=\"457\" cy=\"185\" r=\"20\" fill=\"#009E73\"/><circle cx=\"400\" cy=\"242\" r=\"20\" fill=\"#D55E00\"/><circle cx=\"343\" cy=\"185\" r=\"20\" fill=\"#CC79A7\"/><line x1=\"383\" y1=\"120\" x2=\"238\" y2=\"70\" stroke=\"#0072B2\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"44\" width=\"212\" height=\"54\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><text x=\"130\" y=\"77\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">sponsor qui décide</text><line x1=\"476\" y1=\"178\" x2=\"574\" y2=\"75\" stroke=\"#009E73\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"576\" y=\"44\" width=\"204\" height=\"54\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"678\" y=\"77\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">managers de terrain</text><line x1=\"383\" y1=\"252\" x2=\"238\" y2=\"300\" stroke=\"#D55E00\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"274\" width=\"212\" height=\"54\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"130\" y=\"306.9\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">expert technique</text><line x1=\"336\" y1=\"203\" x2=\"240\" y2=\"190\" stroke=\"#CC79A7\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"162\" width=\"204\" height=\"54\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#CC79A7\" stroke-width=\"2.5\"/><text x=\"126\" y=\"194.9\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">collègue respecté</text><rect x=\"590\" y=\"262\" width=\"190\" height=\"66\" rx=\"10\" fill=\"#1B2430\"/><text x=\"685\" y=\"290.3\" font-size=\"17\" text-anchor=\"middle\" fill=\"#fff\">toute l'entreprise</text><text x=\"685\" y=\"311.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#fff\">les suit</text><line x1=\"588\" y1=\"290\" x2=\"540\" y2=\"270\" stroke=\"#1B2430\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>",
  "aeb": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 360\" role=\"img\" aria-label=\"التحالف\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"360\" rx=\"14\" fill=\"#F7F9FC\"/><circle cx=\"400\" cy=\"185\" r=\"168\" fill=\"#F0F4F8\" stroke=\"#8A94A3\" stroke-width=\"3\" stroke-dasharray=\"6 8\"/><circle cx=\"548.3\" cy=\"207.4\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"534.1\" cy=\"252.2\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"506.8\" cy=\"290.3\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"469\" cy=\"318.2\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"424.5\" cy=\"333\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"377.6\" cy=\"333.3\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"332.8\" cy=\"319.1\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"294.7\" cy=\"291.8\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"266.8\" cy=\"254\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"252\" cy=\"209.5\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"251.7\" cy=\"162.6\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"265.9\" cy=\"117.8\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"293.2\" cy=\"79.7\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"331\" cy=\"51.8\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"375.5\" cy=\"37\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"422.4\" cy=\"36.7\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"467.2\" cy=\"50.9\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"505.3\" cy=\"78.2\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"533.2\" cy=\"116\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"548\" cy=\"160.5\" r=\"8\" fill=\"#8A94A3\"/><circle cx=\"400\" cy=\"185\" r=\"92\" fill=\"#FFF3D6\" stroke=\"#E69F00\" stroke-width=\"4\"/><path d=\"M400,128 L457,185 L400,242 L343,185 Z\" fill=\"none\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"400\" cy=\"128\" r=\"20\" fill=\"#0072B2\"/><circle cx=\"457\" cy=\"185\" r=\"20\" fill=\"#009E73\"/><circle cx=\"400\" cy=\"242\" r=\"20\" fill=\"#D55E00\"/><circle cx=\"343\" cy=\"185\" r=\"20\" fill=\"#CC79A7\"/><line x1=\"383\" y1=\"120\" x2=\"238\" y2=\"70\" stroke=\"#0072B2\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"44\" width=\"212\" height=\"54\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><text x=\"130\" y=\"77\" font-size=\"17\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">مسؤول ياخو القرار</text><line x1=\"476\" y1=\"178\" x2=\"574\" y2=\"75\" stroke=\"#009E73\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"576\" y=\"44\" width=\"204\" height=\"54\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#009E73\" stroke-width=\"2.5\"/><text x=\"678\" y=\"77\" font-size=\"17\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">مسؤولين الميدان</text><line x1=\"383\" y1=\"252\" x2=\"238\" y2=\"300\" stroke=\"#D55E00\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"274\" width=\"212\" height=\"54\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"130\" y=\"306.9\" font-size=\"17\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">خبير تقني</text><line x1=\"336\" y1=\"203\" x2=\"240\" y2=\"190\" stroke=\"#CC79A7\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"162\" width=\"204\" height=\"54\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#CC79A7\" stroke-width=\"2.5\"/><text x=\"126\" y=\"194.9\" font-size=\"17\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">زميل محترم</text><rect x=\"590\" y=\"262\" width=\"190\" height=\"66\" rx=\"10\" fill=\"#1B2430\"/><text x=\"685\" y=\"290.3\" font-size=\"17\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\">الشركة الكل</text><text x=\"685\" y=\"311.6\" font-size=\"17\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\">تتبّعهم</text><line x1=\"588\" y1=\"290\" x2=\"540\" y2=\"270\" stroke=\"#1B2430\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>"
 },
 "caption": {
  "en": "Step 2: a coalition that is small but credible. Four different kinds of influence at the centre, the rest of the company around them (example roles).",
  "fr": "Étape 2 : une coalition, petite mais crédible. Quatre influences différentes au centre, le reste de l'entreprise autour (rôles donnés en exemple).",
  "aeb": "المرحلة 2: تحالف صغير أما عندو مصداقية. أربعة أنواع متاع تأثير في الوسط وبقيّة الشركة حولهم (الأدوار أمثلة)."
 }
},
      { t: "callout", kind: "tip", label: INTU, title: L("Why step 8 is the hardest", "Pourquoi l'étape 8 est la plus dure", "علاش المرحلة 8 هي الأصعب"), text: L("The consultants leave, the project budget ends, the newsletter stops... but habits need months or years to become 'the way we do things'. If nothing anchors them (rules, rituals, recruitment, indicators), people slide back. Kotter's warning is precise: the time needed to anchor is longer than the time of accompaniment.", "Les consultants partent, le budget projet s'arrête, la lettre interne cesse... mais les habitudes ont besoin de mois ou d'années pour devenir « notre façon de faire ». Si rien ne les ancre (règles, rituels, recrutement, indicateurs), les gens reviennent en arrière. L'avertissement de Kotter est précis : le délai d'ancrage est plus long que le temps d'accompagnement.", "المستشارين يمشيو، ميزانية المشروع تكمل، النشرية توقف... أما العادات تستحقّ شهور ولّا سنين باش تولّي 'طريقتنا'. إذا حتّى شي ما يرسّخها، الناس ترجع لتالي. تحذير كوتر واضح: وقت الترسيخ أطول من وقت المرافقة.") },
      { t: "callout", kind: "example", title: L("Worked case: a mini Kotter plan", "Cas résolu : un mini plan Kotter", "حالة محلولة: مخطط كوتر صغير"),
        text: L("A logistics company in Radès moves to digital delivery tracking. (1) Urgency: 3 major clients threaten to leave because they cannot track parcels. (2) Coalition: operations director + 2 depot chiefs + the most respected driver + IT lead. (3) Vision: 'Every client knows where his parcel is, every driver goes home on time.' (4) Communicate: depot meetings each Monday, the vision on the dispatch screen. (5) Act: smartphones provided, paper manifest abolished, a hotline for drivers. (6) Quick win: after 1 month, complaints down 40 percent, announced and celebrated. (7) Consolidate: extend from Radès to Sfax and Sousse. (8) Anchor: tracking compliance becomes part of drivers' bonus and of new-hire training.", "Une entreprise de logistique à Radès passe au suivi numérique des livraisons. (1) Urgence : 3 grands clients menacent de partir faute de suivi des colis. (2) Coalition : directeur des opérations + 2 chefs de dépôt + le chauffeur le plus respecté + le responsable informatique. (3) Vision : « Chaque client sait où est son colis, chaque chauffeur rentre à l'heure. » (4) Communiquer : réunion de dépôt chaque lundi, la vision sur l'écran de dispatch. (5) Agir : smartphones fournis, manifeste papier supprimé, assistance pour les chauffeurs. (6) Quick win : après 1 mois, réclamations -40 %, annoncé et célébré. (7) Consolider : étendre de Radès à Sfax et Sousse. (8) Ancrer : le suivi entre dans la prime des chauffeurs et dans la formation des nouveaux.", "شركة لوجستيك في رادس تتعدّى للتتبّع الرقمي. (1) استعجال: 3 حرفاء كبار يهدّدو يمشيو. (2) تحالف: مدير العمليات + زوز رؤساء مخازن + أحسن شيفور محترم + مسؤول الإعلامية. (3) رؤية: 'كل حريف يعرف وين الكولي متاعو، كل شيفور يروّح في وقتو.' (4) نوصلوها: اجتماع كل اثنين، الرؤية على الشاشة. (5) فعل: سمارتفونات، ننحّيو الورق، مساعدة للشيفورية. (6) انتصار: بعد شهر، الشكاوي نقصت 40 بالمية، ونحتفلو. (7) نثبّتو: نوسّعو لصفاقس وسوسة. (8) نرسّخو: التتبّع يدخل في المنحة وفي تكوين الجدد.") },
      { t: "quiz", title: CHK, items: [
        q(L("Which step comes right after 'communicate the vision'?", "Quelle étape suit directement « communiquer la vision » ?", "أنهو مرحلة تجي مباشرة بعد 'نوصلو الرؤية'؟"), [L("Empower action (inciter à l'action)", "Inciter à l'action", "نحرّكو الفعل"), L("Quick wins", "Victoires rapides", "انتصارات سريعة"), L("Form a coalition", "Former une coalition", "نكوّنو تحالف")], 0,
          [L("Step 5.", "Étape 5.", "المرحلة 5."), L("Step 6.", "Étape 6.", "المرحلة 6."), L("Step 2.", "Étape 2.", "المرحلة 2.")], L("4 then 5.", "4 puis 5.", "4 ومن بعد 5.")),
        q(L("According to Kotter, failures come mainly from...", "Selon Kotter, les échecs s'expliquent surtout par...", "حسب كوتر، الفشل سببو خاصّة..."), [L("the absence of a change methodology", "l'absence de méthodologie", "غياب المنهجية"), L("bad technology", "une mauvaise technologie", "تكنولوجيا خايبة"), L("too much communication", "trop de communication", "تواصل زايد")], 0,
          [L("Slide 7.", "Diapositive 7.", "السلايد 7."), L("Not his finding.", "Pas son constat.", "موش ملاحظتو."), L("Not his finding.", "Pas son constat.", "موش ملاحظتو.")], L("Hence the 8-step method.", "D'où la méthode en 8 étapes.", "من هوني جات الثمنية مراحل.")),
        { type: "tf", q: L("Kotter considers managers as relays and translators of change.", "Kotter considère les managers comme relais et traducteurs du changement.", "كوتر يعتبر المديرين نواقل ومترجمين للتغيير."), answer: true, explain: L("Slide 7.", "Diapositive 7.", "السلايد 7.") }
      ] }
    ]
  });

  /* ---------------- p04 ADKAR ---------------- */
  var svgA = '<svg viewBox="0 0 640 170" role="img" aria-label="ADKAR">' +
    (function () { var k = ["A", "D", "K", "A", "R"], w = ["Awareness", "Desire", "Knowledge", "Ability", "Reinforcement"], f = ["conscience", "désir", "connaissance", "capacité", "renforcement"], c = ["#56B4E9", "#E69F00", "#009E73", "#0072B2", "#CC79A7"], s = ""; for (var i = 0; i < 5; i++) { var x = 20 + i * 124; s += '<rect x="' + x + '" y="20" width="110" height="110" rx="55" fill="' + c[i] + '"/><text x="' + (x + 55) + '" y="78" text-anchor="middle" font-size="40" font-weight="700" fill="#fff">' + k[i] + '</text><text x="' + (x + 55) + '" y="105" text-anchor="middle" font-size="11" fill="#fff">' + w[i] + '</text><text x="' + (x + 55) + '" y="155" text-anchor="middle" font-size="13" fill="#333">' + f[i] + '</text>'; } return s; })() + '</svg>';
  SHContent.page("conduite.m3.p04", {
    subtitle: L("Five building blocks, one person at a time", "Cinq briques, une personne à la fois", "خمسة عناصر <bdi dir=\"ltr\">(briques)</bdi>، شخص بشخص"),
    blocks: [
      { t: "h2", text: L("1. Why ADKAR?", "1. Pourquoi ADKAR ?", "1. علاش ADKAR؟") },
      SL("cours_models_p10.webp", 10, L("ADKAR focuses on the individual: a technical project fails if people do not adopt it.", "ADKAR se concentre sur l'individu : un projet technique ne réussit pas si les personnes ne l'adoptent pas.", "ADKAR يركّز على الفرد: المشروع التقني <bdi dir=\"ltr\">(projet technique)</bdi> يفشل إذا الناس ما تبنّاوهش.")),
      { t: "list", items: [
        L("It puts the <b>human at the centre</b> of the change process, not only the technique.", "Il met l'<b>humain au centre</b> du processus de changement, pas seulement la technique.", "يحطّ <b>الإنسان في الوسط</b> <bdi dir=\"ltr\">(humain au centre)</bdi> موش التقنية برك."),
        L("It helps to <b>diagnose blockages</b> (lack of understanding, motivation or skills).", "Il aide à <b>diagnostiquer les blocages</b> (manque de compréhension, de motivation ou de compétences).", "يعاون <b>نشخّصو التعطيل</b> (نقص فهم، تحفيز ولّا كفاءات)."),
        L("It <b>structures accompaniment</b> with a simple and universal method.", "Il <b>structure l'accompagnement</b> grâce à une méthode simple et universelle.", "<b>ينظّم المرافقة</b> <bdi dir=\"ltr\">(structure l'accompagnement)</bdi> بطريقة ساهلة وعالمية."),
        L("It favours <b>communication and engagement</b> of teams throughout.", "Il favorise la <b>communication et l'engagement</b> des équipes tout au long.", "يشجّع <b>التواصل والانخراط</b> <bdi dir=\"ltr\">(communication et l'engagement)</bdi> على طول الثنية.")
      ] },
      { t: "h2", text: L("2. The five elements", "2. Les cinq éléments", "2. الخمسة عناصر") },
      SL("cours_models_p11.webp", 11, L("The ADKAR model: 5 steps to succeed in a change.", "Le modèle ADKAR : 5 étapes pour réussir un changement.", "نموذج <bdi dir=\"ltr\">(modèle)</bdi> ADKAR: 5 مراحل باش ينجح التغيير.")),
      { t: "svg", svg: svgA, caption: L("Awareness, Desire, Knowledge, Ability, Reinforcement.", "Awareness, Desire, Knowledge, Ability, Reinforcement.", "وعي <bdi dir=\"ltr\">(Awareness)</bdi>، رغبة <bdi dir=\"ltr\">(Desire)</bdi>، معرفة <bdi dir=\"ltr\">(Knowledge)</bdi>، قدرة <bdi dir=\"ltr\">(Ability)</bdi>، تعزيز <bdi dir=\"ltr\">(Reinforcement)</bdi>.") },
      { t: "table", head: [L("Letter", "Lettre", "الحرف"), L("Meaning", "Sens", "المعنى"), L("Question the person asks", "Question que se pose la personne", "السؤال اللي يسألو الشخص"), L("Typical lever", "Levier typique", "رافعة نموذجية <bdi dir=\"ltr\">(Levier typique)</bdi>")], rows: [
        [F("A - Awareness"), L("awareness of the need to change", "conscience de la nécessité du changement", "وعي بضرورة التغيير"), L("Why change?", "Pourquoi changer ?", "علاش نبدّلو؟"), L("explain reasons, data, risks", "expliquer les raisons, données, risques", "نفسّرو الأسباب <bdi dir=\"ltr\">(raisons)</bdi>، الأرقام <bdi dir=\"ltr\">(données)</bdi>، المخاطر <bdi dir=\"ltr\">(risques)</bdi>")],
        [F("D - Desire"), L("desire to take part and support", "désir de participer et de soutenir", "رغبة في المشاركة والمساندة"), L("What's in it for me?", "Qu'est-ce que j'y gagne ?", "شنوّة نربح أنا؟"), L("individual benefits, involvement, listening", "bénéfices individuels, implication, écoute", "فوايد فردية <bdi dir=\"ltr\">(bénéfices individuels)</bdi>، انخراط <bdi dir=\"ltr\">(implication)</bdi>، استماع <bdi dir=\"ltr\">(écoute)</bdi>")],
        [F("K - Knowledge"), L("knowledge of how to change", "connaissances pour savoir comment changer", "معرفة كيفاش نبدّلو <bdi dir=\"ltr\">(connaissances pour savoir comment changer)</bdi>"), L("How do I do it?", "Comment je fais ?", "كيفاش نعمل؟"), L("training, guides, demos", "formation, guides, démonstrations", "تكوين <bdi dir=\"ltr\">(formation)</bdi>، أدلّة <bdi dir=\"ltr\">(guides)</bdi>، عروض <bdi dir=\"ltr\">(démonstrations)</bdi>")],
        [F("A - Ability"), L("skills and behaviours to implement", "compétences et comportements pour mettre en œuvre", "كفاءات وسلوكيات <bdi dir=\"ltr\">(compétences et comportements)</bdi> للتطبيق"), L("Can I really do it at work?", "Suis-je capable au travail ?", "ننجم فعلا في الخدمة؟"), L("practice, coaching, support during first uses", "pratique, coaching, accompagnement des premières utilisations", "تدريب <bdi dir=\"ltr\">(pratique)</bdi>، كوتشينغ <bdi dir=\"ltr\">(coaching)</bdi>، مرافقة أوّل استعمال <bdi dir=\"ltr\">(accompagnement des premières utilisations)</bdi>")],
        [F("R - Reinforcement"), L("maintain the change over time", "maintenir le changement dans le temps", "نحافظو على التغيير <bdi dir=\"ltr\">(maintenir le changement)</bdi> مع الوقت"), L("Why keep doing it?", "Pourquoi continuer ?", "علاش نكمّل؟"), L("praise, reward, measure, celebrate", "valoriser, récompenser, mesurer, célébrer", "نثمّنو <bdi dir=\"ltr\">(valoriser)</bdi>، نكافيو <bdi dir=\"ltr\">(récompenser)</bdi>، نقيسو <bdi dir=\"ltr\">(mesurer)</bdi>، نحتفلو <bdi dir=\"ltr\">(célébrer)</bdi>")]
      ] },
      { t: "callout", kind: "tip", label: INTU, title: L("Knowledge versus ability", "Knowledge contre Ability", "المعرفة مقابل القدرة"), text: L("Knowing the theory of swimming (Knowledge) is not swimming (Ability). After a two-hour training on the new ERP, people <i>know</i>; only after real practice with someone next to them can they <i>do</i>. Many projects stop at K and wonder why nothing changes.", "Connaître la théorie de la natation (Knowledge), ce n'est pas nager (Ability). Après deux heures de formation sur le nouvel ERP, les gens <i>savent</i> ; ce n'est qu'après une vraie pratique accompagnée qu'ils <i>savent faire</i>. Beaucoup de projets s'arrêtent à K et se demandent pourquoi rien ne change.", "كي تعرف نظرية العوم (معرفة) موش معناها تعرف تعوم (قدرة). بعد ساعتين تكوين على الـ " + B("ERP") + " الناس <i>تعرف</i>؛ كان بعد ممارسة حقيقية مع واحد بجنبهم <i>ينجمو يعملو</i>. برشا مشاريع يوقفو عند K ويتساءلو علاش حتّى شي ما تبدّل.") },
      { t: "h2", text: L("3. The course example", "3. L'exemple du cours", "3. مثال الكورس") },
      SL("cours_models_p12.webp", 12, L("Moving from paper work to a digital project-management platform.", "Passer d'un travail sur papier à une plateforme numérique de gestion de projet.", "من الخدمة بالورق لمنصّة رقمية لتسيير المشاريع.")),
      { t: "steps", items: [
        { text: L("<b>Awareness</b>: explain the reasons (time saved, traceability).", "<b>Awareness</b> : on explique les raisons (gain de temps, traçabilité).", "<b>وعي</b>: نفسّرو الأسباب (ربح وقت، تتبّع).") },
        { text: L("<b>Desire</b>: show the individual benefits (fewer errors, visibility).", "<b>Desire</b> : on montre les bénéfices individuels (moins d'erreurs, visibilité).", "<b>رغبة</b>: نورّيو الفوايد الفردية (غلطات أقلّ، وضوح).") },
        { text: L("<b>Knowledge</b>: train users on the tool.", "<b>Knowledge</b> : on forme les utilisateurs à l'outil.", "<b>معرفة</b>: نكوّنو المستعملين على الأداة.") },
        { text: L("<b>Ability</b>: accompany the first use.", "<b>Ability</b> : on accompagne la première utilisation.", "<b>قدرة</b>: نرافقو أوّل استعمال.") },
        { text: L("<b>Reinforcement</b>: value good practices, congratulate progress.", "<b>Reinforcement</b> : on valorise les bonnes pratiques, on félicite les progrès.", "<b>تعزيز</b>: نثمّنو الممارسات الباهية <bdi dir=\"ltr\">(valorise les bonnes pratiques)</bdi> ونهنّيو على التقدّم.") }
      ] },
      { t: "callout", kind: "warning", title: L("The barrier point", "Le point de blocage", "نقطة التعطيل"), text: L("ADKAR is <b>sequential</b>: the first element that is weak is the barrier point, and working on later elements is wasted until it is fixed. Training (K) people who do not want the change (D) produces trained people who still do not use it. Diagnose first, then act on the barrier point. Try it in the lab.", "ADKAR est <b>séquentiel</b> : le premier élément faible est le point de blocage, et travailler les éléments suivants est inutile tant qu'il n'est pas traité. Former (K) des gens qui ne veulent pas le changement (D) donne des gens formés qui ne l'utilisent toujours pas. Diagnostiquer d'abord, puis agir sur le point de blocage. Essayez-le au labo.", "ADKAR <b>متسلسل</b> <bdi dir=\"ltr\">(séquentiel)</bdi>: أوّل عنصر ضعيف هو نقطة التعطيل <bdi dir=\"ltr\">(point de blocage)</bdi>، والخدمة على اللي بعدو ما تنفعش قبل ما يتصلّح. كي تكوّن (K) ناس ما يحبّوش التغيير (D) تطلع بناس متكوّنين ومازالو ما يستعملوش. شخّص في الأوّل ومن بعد اخدم على نقطة التعطيل.") },
      { t: "quiz", title: CHK, items: [
        q(L("An employee was trained but does not manage to use the tool alone on real cases. Weak element?", "Un salarié a été formé mais n'arrive pas à utiliser l'outil seul sur des cas réels. Élément faible ?", "خدّام تكوّن أما ما ينجمش يستعمل الأداة وحدو في حالات حقيقية. شنوّة العنصر الضعيف؟"), [L("Ability", "Ability", "القدرة"), L("Knowledge", "Knowledge", "المعرفة"), L("Awareness", "Awareness", "الوعي")], 0,
          [L("He knows but cannot do yet: accompany first uses.", "Il sait mais ne sait pas encore faire : accompagner les premières utilisations.", "يعرف أما مازال ما ينجمش: نرافقو أوّل استعمال."), L("He was trained, K is present.", "Il a été formé, K est présent.", "تكوّن، K موجودة."), L("Nothing suggests he ignores the why.", "Rien n'indique qu'il ignore le pourquoi.", "حتّى شي ما يورّي إلّي ما يعرفش العلاش.")], L("Ability.", "Ability.", "القدرة.")),
        q(L("ADKAR focuses mainly on...", "ADKAR se concentre surtout sur...", "ADKAR يركّز خاصّة على..."), [L("the individual", "l'individu", "الفرد"), L("the board of directors", "le conseil d'administration", "مجلس الإدارة"), L("the technical architecture", "l'architecture technique", "الهندسة التقنية")], 0,
          [L("Slide 10.", "Diapositive 10.", "السلايد 10."), L("No.", "Non.", "لا."), L("The opposite.", "L'inverse.", "العكس.")], L("Individual journey.", "Parcours individuel.", "ثنية الفرد.")),
        { type: "tf", q: L("In ADKAR, R stands for Reinforcement: maintaining the change over time.", "Dans ADKAR, R signifie Reinforcement : maintenir le changement dans le temps.", "في ADKAR، R معناها التعزيز: نحافظو على التغيير مع الوقت."), answer: true, explain: L("True.", "Vrai.", "صحيح.") }
      ] }
    ]
  });

  /* ---------------- p05 compare ---------------- */
  SHContent.page("conduite.m3.p05", {
    subtitle: L("What each model highlights, and how to choose", "Ce que chaque modèle met en lumière, et comment choisir", "شنوّة يبيّن كل نموذج، وكيفاش نختارو"),
    blocks: [
      SL("cours_models_p13.webp", 13, L("Conclusion: each model stresses a different dimension; success depends on adapting it to the context.", "Conclusion : chaque modèle met l'accent sur une dimension ; le succès dépend de l'adaptation au contexte.", "الخاتمة: كل نموذج يركّز على بُعد <bdi dir=\"ltr\">(dimension)</bdi>؛ النجاح يتبع التأقلم مع السياق <bdi dir=\"ltr\">(contexte)</bdi>.")),
      { t: "table", head: [L("", "", ""), F("Lewin"), F("Kotter"), F("ADKAR")], rows: [
        [L("Focus", "Accent", "التركيز"), L("dynamics of change (unfreeze, change, refreeze)", "dynamique du changement (dégel, changement, regel)", "ديناميكية التغيير <bdi dir=\"ltr\">(dynamique du changement)</bdi>"), L("leadership and collective mobilisation", "leadership et mobilisation collective", "القيادة والتحريك الجماعي <bdi dir=\"ltr\">(leadership et mobilisation collective)</bdi>"), L("individual journey", "parcours individuel", "ثنية الفرد <bdi dir=\"ltr\">(parcours individuel)</bdi>")],
        [L("Level", "Niveau", "المستوى"), L("organisation / group", "organisation / groupe", "الشركة / المجموعة"), L("organisation, through managers", "organisation, par les managers", "الشركة عن طريق المديرين"), L("each person", "chaque personne", "كل شخص")],
        [L("Number of stages", "Nombre d'étapes", "عدد المراحل <bdi dir=\"ltr\">(Nombre d'étapes)</bdi>"), L("3 phases, 7 steps", "3 phases, 7 étapes", "3 مراحل، 7 خطوات"), L("8 steps", "8 étapes", "8 مراحل"), L("5 elements", "5 éléments", "5 عناصر")],
        [L("Key actor", "Acteur clé", "الفاعل المفتاح <bdi dir=\"ltr\">(Acteur clé)</bdi>"), L("actors themselves, as change agents; relays", "les acteurs eux-mêmes, agents du changement ; relais", "الفاعلين بيدّهم كوكلاء <bdi dir=\"ltr\">(agents du changement)</bdi>؛ نواقل <bdi dir=\"ltr\">(relais)</bdi>"), L("managers as relays and translators", "managers relais et traducteurs", "المديرين نواقل ومترجمين <bdi dir=\"ltr\">(relais et traducteurs)</bdi>"), L("the individual, supported by his manager", "l'individu, soutenu par son manager", "الفرد بمساندة مديرو")],
        [L("Engine", "Moteur", "المحرّك <bdi dir=\"ltr\">(Moteur)</bdi>"), L("the desired state as driving force; persuasion", "l'état souhaité comme force motrice ; persuasion", "الحالة المرغوبة <bdi dir=\"ltr\">(l'état souhaité)</bdi> كقوّة دافعة <bdi dir=\"ltr\">(force motrice)</bdi>؛ إقناع <bdi dir=\"ltr\">(persuasion)</bdi>"), L("urgency (burning platform)", "l'urgence (burning platform)", "الاستعجال <bdi dir=\"ltr\">(l'urgence)</bdi>"), L("personal desire (D)", "le désir personnel (D)", "الرغبة الشخصية <bdi dir=\"ltr\">(le désir personnel)</bdi>")],
        [L("Best used to", "Idéal pour", "ينفع خاصّة باش"), L("plan the big phases, analyse forces", "planifier les grandes phases, analyser les forces", "نخطّطو المراحل الكبار <bdi dir=\"ltr\">(planifier les grandes phases)</bdi> ونحلّلو القوى <bdi dir=\"ltr\">(analyser les forces)</bdi>"), L("lead a large transformation", "piloter une grande transformation", "نقودو تحوّل كبير <bdi dir=\"ltr\">(piloter une grande transformation)</bdi>"), L("diagnose why one person or team is blocked", "diagnostiquer pourquoi une personne ou équipe bloque", "نشخّصو <bdi dir=\"ltr\">(diagnostiquer)</bdi> علاش شخص ولّا فريق معطّل")],
        [L("Limit", "Limite", "الحدّ"), L("very general; 'refreeze' fits badly with continuous change", "très général ; le « regel » colle mal au changement continu", "عام برشا؛ التجميد <bdi dir=\"ltr\">(regel)</bdi> ما يمشيش مع التغيير المستمرّ <bdi dir=\"ltr\">(changement continu)</bdi>"), L("top-down, linear", "descendant, linéaire", "من الفوق للتحت <bdi dir=\"ltr\">(descendant)</bdi>، خطّي <bdi dir=\"ltr\">(linéaire)</bdi>"), L("does not organise the collective dynamic", "n'organise pas la dynamique collective", "ما ينظّمش الديناميكية الجماعية <bdi dir=\"ltr\">(dynamique collective)</bdi>")]
      ] },
      { t: "callout", kind: "tip", title: L("What the conclusion slide wants you to say", "Ce que la conclusion veut vous faire dire", "شنوّة تحبّ الخاتمة تقولو"), text: L("(1) Each model stresses a different dimension. (2) The success of a change depends less on the model chosen than on the ability to <b>adapt it to the human, technical and organisational context</b>. (3) The engineer must understand these models to <b>anticipate resistances, plan the steps, and win the actors' adhesion</b>. Their common point (2026 exam): they all propose a <b>progressive and structured approach</b>.", "(1) Chaque modèle met l'accent sur une dimension différente. (2) Le succès dépend moins du modèle choisi que de la capacité à l'<b>adapter au contexte humain, technique et organisationnel</b>. (3) L'ingénieur doit comprendre ces modèles pour <b>anticiper les résistances, planifier les étapes et faire adhérer les acteurs</b>. Leur point commun (examen 2026) : ils proposent tous une <b>démarche progressive et structurée</b>.", "(1) كل نموذج يركّز على بُعد مختلف. (2) النجاح يتبع أقلّ النموذج وأكثر القدرة باش <b>نأقلموه مع السياق البشري والتقني والتنظيمي</b> <bdi dir=\"ltr\">(contexte humain, technique et organisationnel)</bdi>. (3) المهندس لازم يفهم النماذج باش <b>يستبق المقاومة <bdi dir=\"ltr\">(anticiper les résistances)</bdi>، يخطّط المراحل <bdi dir=\"ltr\">(planifier les étapes)</bdi>، ويخلّي الفاعلين ينخرطو</b> <bdi dir=\"ltr\">(adhérer)</bdi>. النقطة المشتركة (امتحان 2026): الكلّ يقترحو <b>منهجية تدريجية ومنظّمة</b> <bdi dir=\"ltr\">(démarche progressive et structurée)</bdi>.") },
      { t: "callout", kind: "tip", label: INTU, title: L("Combine them", "Combinez-les", "جمّعهم"), text: L("Use Kotter to organise the collective plan, Lewin's force field to decide where to act (reduce restraining forces), and ADKAR to check, team by team, where people are blocked. Your own project did exactly this: Kotter as the guiding thread, a stakeholder map, and individual levers (training, bonus, protection).", "Utilisez Kotter pour organiser le plan collectif, le champ de forces de Lewin pour décider où agir (réduire les freins), et ADKAR pour vérifier, équipe par équipe, où les gens bloquent. Votre projet a fait exactement cela : Kotter comme fil conducteur, une carte des acteurs, et des leviers individuels (formation, prime, protection).", "استعمل كوتر باش تنظّم المخطط الجماعي <bdi dir=\"ltr\">(plan collectif)</bdi>، حقل القوى <bdi dir=\"ltr\">(champ de forces)</bdi> متاع لوين باش تقرّر وين تخدم، و ADKAR باش تشوف فريق بفريق وين الناس معطّلين. المشروع متاعك عمل هذا بالضبط.") },
      { t: "quiz", title: CHK, items: [
        q(L("Which model best explains why one specific team still does not use the tool?", "Quel modèle explique le mieux pourquoi une équipe précise n'utilise toujours pas l'outil ?", "أنهو نموذج يفسّر خير علاش فريق معيّن مازال ما يستعملش الأداة؟"), [L("ADKAR", "ADKAR", "ADKAR"), L("Kotter", "Kotter", "Kotter"), L("Lewin", "Lewin", "Lewin")], 0,
          [L("Its strength: diagnose the barrier point.", "Sa force : diagnostiquer le point de blocage.", "قوّتو: يشخّص نقطة التعطيل."), L("Kotter organises the collective plan.", "Kotter organise le plan collectif.", "كوتر ينظّم المخطط الجماعي."), L("Lewin describes the overall dynamics.", "Lewin décrit la dynamique globale.", "لوين يوصف الديناميكية العامّة.")], L("ADKAR for individuals.", "ADKAR pour les individus.", "ADKAR للأفراد.")),
        q(L("The common point of the three models (exam 2026, Q2.2) is that they...", "Le point commun des trois modèles (examen 2026, Q2.2) est qu'ils...", "النقطة المشتركة (امتحان 2026) هي إلّي..."), [L("all propose a progressive and structured approach", "proposent tous une démarche progressive et structurée", "الكلّ يقترحو منهجية تدريجية ومنظّمة"), L("focus only on technical aspects", "se concentrent uniquement sur les aspects techniques", "يركّزو على التقني برك"), L("exclude middle management", "excluent le management intermédiaire", "ينحّيو المديرين الوسطيين")], 0,
          [L("Yes.", "Oui.", "إيه."), L("'Uniquement': false.", "« Uniquement » : faux.", "'برك': غالط."), L("Kotter makes them central.", "Kotter les rend centraux.", "كوتر يرجّعهم أساسيين.")], L("Progressive, structured.", "Progressive, structurée.", "تدريجية، منظّمة."))
      ] }
    ]
  });

  /* ---------------- p06 lab ---------------- */
  SHContent.page("conduite.m3.p06", {
    subtitle: L("Order Kotter, diagnose ADKAR, balance Lewin's forces", "Ordonner Kotter, diagnostiquer ADKAR, équilibrer les forces de Lewin", "رتّب <bdi dir=\"ltr\">(Ordonner)</bdi> كوتر، شخّص <bdi dir=\"ltr\">(diagnostiquer)</bdi> ADKAR، وازن قوى <bdi dir=\"ltr\">(équilibrer les forces)</bdi> لوين"),
    blocks: [
      { t: "h2", text: L("Lab 1: Kotter ordering game", "Labo 1 : remettre Kotter dans l'ordre", "مخبر 1: رتّب كوتر") },
      { t: "sim", id: "conduite_kotter", title: L("Put the eight steps in order", "Remettez les huit étapes dans l'ordre", "رتّب الثمنية مراحل") },
      { t: "h2", text: L("Lab 2: ADKAR barrier point", "Labo 2 : point de blocage ADKAR", "مخبر 2: نقطة التعطيل في ADKAR") },
      { t: "p", text: L("Try the two presets. In the second one ('trained but nobody uses it'), Knowledge is high but Ability and Reinforcement are low: the barrier point is Ability, so more training is not the answer; coaching on real cases is.", "Essayez les deux préréglages. Dans le second (« formés mais personne n'utilise »), Knowledge est haut mais Ability et Reinforcement sont bas : le point de blocage est Ability, donc plus de formation n'est pas la réponse ; le coaching sur des cas réels l'est.", "جرّب الزوز أمثلة. في الثاني ('تكوّنو أما حتّى حدّ ما يستعمل')، المعرفة <bdi dir=\"ltr\">(Knowledge)</bdi> عالية أما القدرة <bdi dir=\"ltr\">(Ability)</bdi> والتعزيز <bdi dir=\"ltr\">(Reinforcement)</bdi> ضعاف: نقطة التعطيل <bdi dir=\"ltr\">(point de blocage)</bdi> هي القدرة، ياخي تكوين زايد موش هو الحلّ؛ الكوتشينغ <bdi dir=\"ltr\">(coaching)</bdi> في حالات حقيقية هو الحلّ.") },
      { t: "sim", id: "conduite_adkar", title: L("ADKAR diagnosis", "Diagnostic ADKAR", "تشخيص ADKAR") },
      { t: "h2", text: L("Lab 3: force-field analysis", "Labo 3 : champ de forces", "مخبر 3: حقل القوى") },
      { t: "p", text: L("Scenario: moving a web team to AI (your project). Compare the two strategies: pushing harder versus reducing resistance. Watch the 'tension' value.", "Scénario : faire passer une équipe web à l'IA (votre projet). Comparez les deux stratégies : pousser plus fort ou réduire les résistances. Observez la valeur de « tension ».", "السيناريو: نعدّيو فريق ويب للذكاء الاصطناعي (المشروع متاعك). قارن بين الزوز استراتيجيات <bdi dir=\"ltr\">(stratégies)</bdi> وشوف قيمة 'التوتّر <bdi dir=\"ltr\">(tension)</bdi>'.") },
      { t: "sim", id: "conduite_forces", title: L("Lewin's force field", "Le champ de forces de Lewin", "حقل القوى متاع لوين") },
      { t: "quiz", title: L("After the lab", "Après le labo", "بعد المخبر"), items: [
        q(L("Both strategies give a positive balance. Which one does Lewin prefer, and why?", "Les deux stratégies donnent un solde positif. Laquelle Lewin préfère-t-il, et pourquoi ?", "الزوز استراتيجيات يعطيو فرق موجب. أنهي يفضّل لوين وعلاش؟"), [L("Reducing restraining forces, because tension stays low", "Réduire les forces de résistance, car la tension reste basse", "ننقّصو المقاومة، خاطر التوتّر يقعد صغير"), L("Pushing harder, because it is faster", "Pousser plus fort, car c'est plus rapide", "ندزّو أقوى خاطر أسرع"), L("Neither: he prefers the status quo", "Aucune : il préfère le statu quo", "حتّى وحدة")], 0,
          [L("Less tension, less conflict, more durable.", "Moins de tension, moins de conflit, plus durable.", "توتّر أقلّ، صراع أقلّ، يدوم أكثر."), L("Higher tension feeds resistance.", "Une tension plus forte nourrit la résistance.", "التوتّر الأكبر يكبّر المقاومة."), L("No: he models how to change.", "Non : il modélise comment changer.", "لا: يوصف كيفاش نبدّلو.")], L("Reduce restraining forces.", "Réduire les freins.", "ننقّصو الفرامل.")),
        { type: "tf", q: L("In ADKAR, if Desire is the barrier point, the priority action is more technical training.", "Dans ADKAR, si Desire est le point de blocage, l'action prioritaire est plus de formation technique.", "في ADKAR، إذا الرغبة هي نقطة التعطيل، الأولوية هي تكوين تقني زايد."), answer: false, explain: L("False: work on individual benefits, involvement and listening.", "Faux : travailler les bénéfices individuels, l'implication et l'écoute.", "غالط: نخدمو على الفوايد الفردية والانخراط والاستماع.") }
      ] }
    ]
  });

  /* ---------------- p07 QCM ---------------- */
  SHContent.page("conduite.m3.p07", {
    subtitle: L("15 questions on the three models", "15 questions sur les trois modèles", "15 سؤال على الثلاثة نماذج"),
    blocks: [{ t: "quiz", graded: true, title: L("QCM: change models", "QCM : modèles de changement", "QCM: نماذج التغيير"), items: [
      q(L("Lewin's model is also called the model of change by...", "Le modèle de Lewin est aussi appelé modèle du changement par...", "نموذج لوين يتسمّى زادة نموذج التغيير بـ..."), [L("persuasion", "la persuasion", "الإقناع"), L("constraint", "la contrainte", "الإجبار"), L("rupture", "la rupture", "القطيعة")], 0, [L("Slide 5.", "Diapositive 5.", "السلايد 5."), L("No.", "Non.", "لا."), L("No.", "Non.", "لا.")], L("Persuasion.", "Persuasion.", "الإقناع.")),
      q(L("Lewin's argumentation focuses on...", "L'argumentaire de Lewin privilégie...", "الحجج عند لوين تركّز على..."), [L("what, how, why", "le quoi, le comment, le pourquoi", "شنوّة، كيفاش، علاش"), L("who, where, when", "qui, où, quand", "شكون، وين، وقتاش"), L("cost, time, quality", "coût, délai, qualité", "كلفة، وقت، جودة")], 0, [L("Step 2.", "Étape 2.", "الخطوة 2."), L("Part of QQOQCP, not Lewin's wording.", "Partie du QQOQCP, pas la formulation de Lewin.", "جزء من QQOQCP موش كلام لوين."), L("Project triangle.", "Triangle projet.", "مثلّث المشروع.")], L("Quoi, comment, pourquoi.", "Quoi, comment, pourquoi.", "شنوّة، كيفاش، علاش.")),
      q(L("In Lewin's model, focus groups belong to...", "Chez Lewin, les focus groupes appartiennent à...", "عند لوين، مجموعات النقاش تابعة لـ..."), [L("the end of the process, before commitment", "la fin du processus, avant l'engagement", "آخر العملية قبل الالتزام"), L("the very first step", "la toute première étape", "أوّل خطوة"), L("Kotter's model", "le modèle de Kotter", "نموذج كوتر")], 0, [L("Step 6 of 7.", "Étape 6 sur 7.", "الخطوة 6 من 7."), L("First is the target.", "La première est la cible.", "الأولى هي الهدف."), L("Wrong model.", "Mauvais modèle.", "نموذج آخر.")], L("Step 6.", "Étape 6.", "الخطوة 6.")),
      q(L("Kotter published Leading Change in...", "Kotter a publié Leading Change en...", "كوتر نشر Leading Change في..."), [L("1996", "1996", "1996"), L("1969", "1969", "1969"), L("2006", "2006", "2006")], 0, [L("Yes.", "Oui.", "إيه."), L("Kübler-Ross.", "Kübler-Ross.", "كوبلر روس."), L("No.", "Non.", "لا.")], L("1996.", "1996.", "1996.")),
      q(L("Kotter's survey covered about...", "L'enquête de Kotter portait sur environ...", "بحث كوتر شمل تقريبا..."), [L("a hundred companies", "une centaine d'entreprises", "مية شركة"), L("ten companies", "dix entreprises", "عشرة شركات"), L("ten thousand employees", "dix mille salariés", "عشرة آلاف خدّام")], 0, [L("Slide 7.", "Diapositive 7.", "السلايد 7."), L("No.", "Non.", "لا."), L("No.", "Non.", "لا.")], L("About 100 companies.", "Une centaine.", "قريب مية.")),
      q(L("'Burning platform' refers to Kotter's step...", "« Burning platform » renvoie à l'étape de Kotter...", "'المنصّة اللي تشعل' ترجع للمرحلة..."), [L("1, urgency", "1, urgence", "1، الاستعجال"), L("3, vision", "3, vision", "3، الرؤية"), L("8, anchoring", "8, ancrage", "8، الترسيخ")], 0, [L("Yes.", "Oui.", "إيه."), L("No.", "Non.", "لا."), L("No.", "Non.", "لا.")], L("Step 1.", "Étape 1.", "المرحلة 1.")),
      q(L("Why is anchoring (step 8) one of the hardest points?", "Pourquoi l'ancrage (étape 8) est-il un des points les plus difficiles ?", "علاش الترسيخ (المرحلة 8) من أصعب النقاط؟"), [L("Anchoring takes longer than the accompaniment period", "Les délais d'ancrage sont plus longs que les temps d'accompagnement", "الترسيخ ياخذ أكثر من وقت المرافقة"), L("It costs the most money", "C'est le plus coûteux", "هو الأغلى"), L("Managers are excluded from it", "Les managers en sont exclus", "المديرين مقصيين منو")], 0, [L("Slide 9.", "Diapositive 9.", "السلايد 9."), L("Not the reason given.", "Pas la raison donnée.", "موش السبب المذكور."), L("False.", "Faux.", "غالط.")], L("Time.", "Le temps.", "الوقت.")),
      q(L("In step 5, the manager treats obstacles, namely resistances and...", "À l'étape 5, le manager traite les obstacles : les résistances et les...", "في المرحلة 5، المدير يعالج العوائق: المقاومة و..."), [L("irritants", "irritants", "المزعجات"), L("budgets", "budgets", "الميزانيات"), L("competitors", "concurrents", "المنافسين")], 0, [L("Slide 9.", "Diapositive 9.", "السلايد 9."), L("No.", "Non.", "لا."), L("No.", "Non.", "لا.")], L("Irritants.", "Irritants.", "المزعجات.")),
      q(L("Quick wins often come from an experiment that step 7 must...", "Les victoires rapides viennent souvent d'une expérimentation que l'étape 7 doit...", "الانتصارات عادة من تجربة لازم المرحلة 7..."), [L("generalise", "généraliser", "تعمّمها"), L("stop", "arrêter", "توقّفها"), L("hide", "cacher", "تخبّيها")], 0, [L("Consolidate = generalise.", "Consolider = généraliser.", "نثبّتو = نعمّمو."), L("No.", "Non.", "لا."), L("No.", "Non.", "لا.")], L("Generalise to the scope.", "Généraliser au périmètre.", "نعمّمو.")),
      q(L("The D of ADKAR is...", "Le D d'ADKAR est...", "الحرف D في ADKAR هو..."), [L("Desire", "Desire", "Desire"), L("Decision", "Decision", "Decision"), L("Diagnosis", "Diagnosis", "Diagnosis")], 0, [L("Yes.", "Oui.", "إيه."), L("No.", "Non.", "لا."), L("No.", "Non.", "لا.")], L("Desire to participate and support.", "Désir de participer et soutenir.", "رغبة في المشاركة.")),
      q(L("In the course example, 'on accompagne la première utilisation' corresponds to...", "Dans l'exemple du cours, « on accompagne la première utilisation » correspond à...", "في مثال الكورس، 'نرافقو أوّل استعمال' يتناسب مع..."), [L("Ability", "Ability", "Ability"), L("Knowledge", "Knowledge", "Knowledge"), L("Reinforcement", "Reinforcement", "Reinforcement")], 0, [L("Slide 12.", "Diapositive 12.", "السلايد 12."), L("Knowledge = training.", "Knowledge = formation.", "المعرفة = تكوين."), L("Reinforcement = praise.", "Reinforcement = valorisation.", "التعزيز = تثمين.")], L("Ability.", "Ability.", "القدرة.")),
      q(L("'On montre les bénéfices individuels (moins d'erreurs, visibilité)' corresponds to...", "« On montre les bénéfices individuels (moins d'erreurs, visibilité) » correspond à...", "'نورّيو الفوايد الفردية' يتناسب مع..."), [L("Desire", "Desire", "Desire"), L("Awareness", "Awareness", "Awareness"), L("Ability", "Ability", "Ability")], 0, [L("Yes.", "Oui.", "إيه."), L("Awareness = reasons.", "Awareness = raisons.", "الوعي = الأسباب."), L("No.", "Non.", "لا.")], L("Desire.", "Desire.", "الرغبة.")),
      q(L("Which model stresses 'leadership and collective mobilisation'?", "Quel modèle met l'accent sur « leadership et mobilisation collective » ?", "أنهو نموذج يركّز على 'القيادة والتحريك الجماعي'؟"), [L("Kotter", "Kotter", "Kotter"), L("Lewin", "Lewin", "Lewin"), L("ADKAR", "ADKAR", "ADKAR")], 0, [L("Slide 13.", "Diapositive 13.", "السلايد 13."), L("Dynamics.", "Dynamique.", "ديناميكية."), L("Individual journey.", "Parcours individuel.", "ثنية الفرد.")], L("Kotter.", "Kotter.", "كوتر.")),
      q(L("According to the conclusion, success depends mostly on...", "Selon la conclusion, le succès dépend surtout de...", "حسب الخاتمة، النجاح يتبع خاصّة..."), [L("the ability to adapt the model to the context", "la capacité à adapter le modèle au contexte", "القدرة باش نأقلمو النموذج مع السياق"), L("choosing the most recent model", "choisir le modèle le plus récent", "نختارو أجدد نموذج"), L("applying all eight steps strictly", "appliquer strictement les huit étapes", "نطبّقو الثمنية مراحل بالحرف")], 0, [L("Yes.", "Oui.", "إيه."), L("No.", "Non.", "لا."), L("Rigidity contradicts the conclusion.", "La rigidité contredit la conclusion.", "الجمود يعاكس الخاتمة.")], L("Adapt to context.", "Adapter au contexte.", "نأقلمو مع السياق.")),
      { type: "tf", q: L("The engineer must understand the models to anticipate resistances, plan the steps and win the actors' adhesion.", "L'ingénieur doit comprendre ces modèles pour anticiper les résistances, planifier les étapes et faire adhérer les acteurs.", "المهندس لازم يفهم النماذج باش يستبق المقاومة، يخطّط المراحل ويخلّي الفاعلين ينخرطو."), answer: true, explain: L("Slide 13.", "Diapositive 13.", "السلايد 13.") }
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
   "id": "conduite-m3-f01",
   "q": {
    "en": "Lewin: the three phases?",
    "fr": "Lewin : les trois phases ?"
   },
   "a": {
    "en": "Unfreeze (dégel), change, refreeze (regel).",
    "fr": "Dégel, changement, regel."
   }
  },
  {
   "id": "conduite-m3-f02",
   "q": {
    "en": "Lewin: what are hot media and when do you use them?",
    "fr": "Lewin : que sont les médias chauds et quand les utiliser ?"
   },
   "a": {
    "en": "Media with interaction (meetings, exchanges). They are preferred for changes of behaviour.",
    "fr": "Des médias avec interaction (réunions, échanges). On les privilégie pour les changements de comportement."
   }
  },
  {
   "id": "conduite-m3-f03",
   "q": {
    "en": "Force field: which strategy creates less tension?",
    "fr": "Champ de forces : quelle stratégie crée le moins de tension ?"
   },
   "a": {
    "en": "Reducing the resisting forces, instead of pushing harder.",
    "fr": "Réduire les forces de résistance, plutôt que pousser plus fort."
   }
  },
  {
   "id": "conduite-m3-f04",
   "q": {
    "en": "Kotter: the eight steps in order?",
    "fr": "Kotter : les huit étapes dans l'ordre ?"
   },
   "a": {
    "en": "1 urgency, 2 coalition, 3 vision, 4 communicate the vision, 5 encourage action, 6 quick wins, 7 consolidate, 8 anchor.",
    "fr": "1 urgence, 2 coalition, 3 vision, 4 communiquer la vision, 5 inciter à l'action, 6 victoires rapides, 7 consolider, 8 ancrer."
   }
  },
  {
   "id": "conduite-m3-f05",
   "q": {
    "en": "What role does Kotter give to managers?",
    "fr": "Quel rôle Kotter donne-t-il aux managers ?"
   },
   "a": {
    "en": "They are relays and translators of the change in daily actions.",
    "fr": "Ils sont les relais et les traducteurs du changement dans les actes quotidiens."
   }
  },
  {
   "id": "conduite-m3-f06",
   "q": {
    "en": "Why is Kotter's step 8 so difficult?",
    "fr": "Pourquoi l'étape 8 de Kotter est-elle si difficile ?"
   },
   "a": {
    "en": "Anchoring often takes longer than the support period of the project.",
    "fr": "Les délais d'ancrage sont souvent plus longs que les temps d'accompagnement."
   }
  },
  {
   "id": "conduite-m3-f07",
   "q": {
    "en": "What do the five letters of ADKAR mean?",
    "fr": "Que signifient les cinq lettres d'ADKAR ?"
   },
   "a": {
    "en": "Awareness, Desire, Knowledge, Ability, Reinforcement.",
    "fr": "Awareness (conscience), Desire (désir), Knowledge (connaissances), Ability (capacité), Reinforcement (renforcement)."
   }
  },
  {
   "id": "conduite-m3-f08",
   "q": {
    "en": "ADKAR: what is the barrier point?",
    "fr": "ADKAR : qu'est-ce que le point de blocage ?"
   },
   "a": {
    "en": "The first weak element. It must be treated before the following ones.",
    "fr": "Le premier élément faible. Il faut le traiter avant les suivants."
   }
  },
  {
   "id": "conduite-m3-f09",
   "q": {
    "en": "People are trained but do not want the change. Which ADKAR letter is blocked?",
    "fr": "Les personnes sont formées mais ne veulent pas du changement. Quelle lettre d'ADKAR bloque ?"
   },
   "a": {
    "en": "D (Desire). More training will not help.",
    "fr": "D (Desire). Plus de formation n'y changera rien."
   }
  },
  {
   "id": "conduite-m3-f10",
   "q": {
    "en": "Lewin, Kotter, ADKAR: what does each one emphasise?",
    "fr": "Lewin, Kotter, ADKAR : sur quoi chacun met-il l'accent ?"
   },
   "a": {
    "en": "Lewin: the dynamics of change. Kotter: leadership and collective mobilisation. ADKAR: the individual path.",
    "fr": "Lewin : la dynamique du changement. Kotter : le leadership et la mobilisation collective. ADKAR : le parcours individuel."
   }
  },
  {
   "id": "conduite-m3-f11",
   "q": {
    "en": "What does success depend on, more than on the model chosen?",
    "fr": "De quoi dépend le succès, plus que du modèle choisi ?"
   },
   "a": {
    "en": "On the ability to adapt it to the human, technical and organisational context.",
    "fr": "De la capacité à l'adapter au contexte humain, technique et organisationnel."
   }
  }
 ]
}]
  });

  /* ---------------- p08 exam 2026 part 1 ---------------- */
  var SRC1 = L("Exam 2026, session principale, 06/01/2026, Part 1", "Examen 2026, session principale, 06/01/2026, Partie 1", "امتحان 2026، الدورة الرئيسية، الجزء 1");
  SHContent.page("conduite.m3.p08", {
    subtitle: L("Sentences to complete and MCQs on the whole course (6 points out of 30)", "Phrases à compléter et QCM sur tout le cours (6 points sur 30)", "جمل تكمّلها و QCM على الكورس الكلّ (6 نقاط من 30)"),
    blocks: [
      {
 "t": "callout",
 "kind": "warning",
 "title": {
  "en": "What to know about this exam",
  "fr": "À savoir sur cet examen",
  "aeb": "شنوّة لازم تعرف على الامتحان"
 },
 "text": {
  "en": "Main session, 6 January 2026, 1h30, BI5/CH5/RT5/GL5, no documents. Marking: 6 points for part 1 and 24 for part 2 (total 30). <b>No official correction was found</b>: every answer is proposed and justified by the course slides. On page 8 (answer grid, very blurred photo), only columns A to D can be seen, although Q2 and Q12 of part 2 have an option e.",
  "fr": "Session principale, 6 janvier 2026, 1h30, BI5/CH5/RT5/GL5, documents non autorisés. Barème : 6 pts pour la partie 1 et 24 pts pour la partie 2 (sur 30). <b>Aucune correction officielle trouvée</b> : chaque réponse est proposée et justifiée par les diapositives du cours. À la page 8 (grille de réponses, photo très floue), on ne voit que les colonnes A à D, alors que Q2 et Q12 de la partie 2 ont une option e.",
  "aeb": "الدورة الرئيسية <bdi dir=\"ltr\">(Session principale)</bdi>، 6 جانفي 2026، ساعة ونصف، بلا وثائق. 6 نقاط للجزء 1 و 24 للجزء 2. <b>ما لقيناش تصحيح رسمي</b> <bdi dir=\"ltr\">(correction officielle)</bdi>: الأجوبة الكل مقترحة ومبرّرة بالكورس. في الصفحة 8 (شبكة الأجوبة، تصويرة مضبّبة) تظهر كان الأعمدة من A لـ D، أما Q2 و Q12 فيهم اختيار e."
 }
},
      { t: "exercise", title: L("Q1. Complete the sentences", "Q1. Complétez les phrases", "Q1. كمّل الجمل"), source: SRC1, scan: S + "e2026_p1_q1.webp",
        statement: {
 "en": "<b>PART 1 - Questions (answer on this sheet)</b><br><b>Q1. Complete the following sentences:</b><ol><li>The diagnostic aims to analyse the ________ situation in order to identify ________ with the ________ ________ situation.</li><li>The ________ model is based on three phases: ________, ________ and ________.</li><li>Effective communication about change must specify the ________, the ________ and the expected ________.</li></ol>",
 "fr": "<b>PARTIE 1 – Questions (Vous répondez sur cette feuille d'énoncé)</b><br><b>Q1. Complétez les phrases suivantes :</b><ol><li>Le diagnostic vise à analyser la situation ________ afin d'identifier ________ avec la situation ________ ________.</li><li>Le modèle de ________ repose sur trois phases : ________, ________ et ________.</li><li>Une communication efficace du changement doit préciser le ________, le ________ et les ________ attendus.</li></ol>"
},
        hint: L("1) Think 'existant' versus 'souhaité'. 2) Three phases: which model? 3) Proactive communication (slide 9) and the QQOQCP.", "1) Pensez « existant » contre « souhaité ». 2) Trois phases : quel modèle ? 3) Communication proactive (diapositive 9) et QQOQCP.", "1) فكّر في 'الموجود' مقابل 'المرغوب'. 2) ثلاثة مراحل: أنهو نموذج؟ 3) التواصل الاستباقي و QQOQCP."),
        official: false,
        solution: {
 "blocks": [
  {
   "t": "list",
   "ordered": true,
   "items": [
    {
     "en": "The diagnostic aims to analyse the <b>current (existing)</b> situation in order to identify <b>the gaps</b> with the <b>desired future</b> situation (\"situation actuelle\", \"les écarts\", \"situation future souhaitée\").<br><i>Source: Chapter 2 Le diagnostic (2024-25), slide 8 (\"résultats actuels? résultats attendus? Où sont Ecarts?\"); Chapter 3 Gérer le changement (2024-25), slide 5, step 2 (\"différences entre l'état actuel et l'état projeté\").</i>",
     "fr": "Le diagnostic vise à analyser la situation <b>actuelle (existante)</b> afin d'identifier <b>les écarts</b> avec la situation <b>future souhaitée</b> (ou « cible visée »).<br><i>Source : chapitre 2 Le diagnostic (2024-25), diapositive 8 (« quels sont les résultats actuels ? quels sont les résultats attendus ? Où sont Ecarts ? ») ; chapitre 3 Gérer le changement (2024-25), diapositive 5, étape 2 (« différences entre l'état actuel et l'état projeté »).</i>"
    },
    {
     "en": "The <b>Lewin</b> model is based on three phases: <b>unfreezing (dégel)</b>, <b>change (changement)</b> and <b>refreezing (regel)</b>.<br><i>Source: Les modèles de changement, slides 5 and 13.</i>",
     "fr": "Le modèle de <b>Lewin</b> repose sur trois phases : <b>dégel</b>, <b>changement</b> et <b>regel</b>.<br><i>Source : Les modèles de changement, diapositives 5 et 13.</i>"
    },
    {
     "en": "Effective communication must specify the <b>why (pourquoi)</b>, the <b>how (comment)</b> and the expected <b>benefits (bénéfices, or impacts)</b>. The teacher's exact words are not known: \"le calendrier\" and \"les rôles attendus\" can also be defended.<br><i>Source: Les modèles de changement, slide 6, step 2 (\"le quoi, le comment et le pourquoi\"); Résistances, slide 9 (meaning, real impacts, clear calendar) and slide 7 (\"le rôle attendu de chacun\"). \"Bénéfices attendus\" is the wording of Q8, option b, in the same exam.</i>",
     "fr": "Une communication efficace doit préciser le <b>pourquoi</b>, le <b>comment</b> et les <b>bénéfices (ou impacts)</b> attendus. Les mots exacts de l'enseignante ne sont pas connus : « le calendrier » et « les rôles attendus » se défendent aussi.<br><i>Source : Les modèles de changement, diapositive 6, point 2 (« le quoi, le comment et le pourquoi ») ; Résistances, diapositive 9 (donner du sens, impacts réels, calendrier clair) et diapositive 7 (« le rôle attendu de chacun »). « Bénéfices attendus » est la formule de Q8, option b, du même examen.</i>"
    }
   ]
  }
 ]
} },
      { t: "exercise", title: L("Q2. Circle the correct letter(s)", "Q2. Entourez la (les) bonne(s) réponse(s)", "Q2. دوّر على الجواب الصحيح"), source: SRC1, scan: S + "e2026_p1_q2.webp",
        statement: {
 "en": "<b>Q2. Circle the letter(s) of the correct answer(s).</b> Five MCQs, typed below. When several letters are right, the choices offered here are combinations of letters.",
 "fr": "<b>Q2 Entourer la(es) lettre(s) correspondant à la (aux) bonne(s) réponse(s)</b><br>Les cinq QCM sont recopiés ci-dessous. Quand plusieurs lettres sont justes, les choix proposés ici sont des combinaisons de lettres."
},
        blocks: [{
 "t": "quiz",
 "title": {
  "en": "Q2",
  "fr": "Q2"
 },
 "items": [
  {
   "q": {
    "en": "1) Among the following, which belong to an <b>organisational diagnostic</b> of the change?<br>a. Hierarchical structure and decision circuits<br>b. Individual stress level of employees<br>c. Formal rules and internal procedures<br>d. Emotional curve of individuals",
    "fr": "1) Parmi les propositions suivantes, lesquelles relèvent d'un <b>diagnostic organisationnel</b> du changement ?<br>a. Structure hiérarchique et circuits de décision<br>b. Niveau de stress individuel des salariés<br>c. Règles formelles et procédures internes<br>d. Courbe émotionnelle des individus"
   },
   "options": [
    {
     "en": "a and c",
     "fr": "a et c"
    },
    {
     "en": "a only",
     "fr": "a seulement"
    },
    {
     "en": "b and d",
     "fr": "b et d"
    },
    {
     "en": "a, b, c and d",
     "fr": "a, b, c et d"
    }
   ],
   "answer": 0,
   "why": [
    {
     "en": "Yes: structure, decision circuits, rules and procedures describe the organisation.",
     "fr": "Oui : structure, circuits de décision, règles et procédures décrivent l'organisation."
    },
    {
     "en": "Rules and procedures (c) are also organisational.",
     "fr": "Les règles et procédures (c) sont aussi organisationnelles."
    },
    {
     "en": "Stress and the emotional curve concern the individual.",
     "fr": "Le stress et la courbe émotionnelle concernent l'individu."
    },
    {
     "en": "b and d are individual, not organisational.",
     "fr": "b et d sont individuels, pas organisationnels."
    }
   ],
   "explain": {
    "en": "Proposed: a and c. Source: Chapter 2 Le diagnostic (2024-25), slide 5 (evaluation of the current state of an organisation); Introduction, slide 13 (structure: authority, posts, coordination); Résistances, slide 5 (the curve describes individuals).",
    "fr": "Proposé : a et c. Source : chapitre 2 Le diagnostic (2024-25), diapositive 5 (évaluation de l'état actuel d'une organisation) ; Introduction, diapositive 13 (structure : autorité, postes, coordination) ; Résistances, diapositive 5 (la courbe décrit des individus)."
   }
  },
  {
   "q": {
    "en": "2) What is the main point in common between the <b>Lewin, Kotter and ADKAR</b> models?",
    "fr": "2) Quel est le principal point commun entre les modèles de <b>Lewin, Kotter et ADKAR</b> ?"
   },
   "options": [
    {
     "en": "a. They focus only on the technical aspects of change",
     "fr": "a. Ils se concentrent uniquement sur les aspects techniques du changement"
    },
    {
     "en": "b. They all propose a progressive and structured approach",
     "fr": "b. Ils proposent tous une démarche progressive et structurée"
    },
    {
     "en": "c. They apply only to technological changes",
     "fr": "c. Ils s'appliquent uniquement aux changements technologiques"
    },
    {
     "en": "d. They exclude the role of middle management",
     "fr": "d. Ils excluent le rôle du management intermédiaire"
    }
   ],
   "answer": 1,
   "why": [
    {
     "en": "The opposite: ADKAR puts the human at the centre (slide 10).",
     "fr": "C'est l'inverse : ADKAR met l'humain au centre (diapositive 10)."
    },
    {
     "en": "Yes: 3 phases, 8 steps, 5 steps.",
     "fr": "Oui : 3 phases, 8 étapes, 5 étapes."
    },
    {
     "en": "They apply to any change.",
     "fr": "Ils s'appliquent à tout changement."
    },
    {
     "en": "Kotter makes managers the relays of the change (slide 7).",
     "fr": "Kotter fait des managers les relais du changement (diapositive 7)."
    }
   ],
   "explain": {
    "en": "Proposed: b. Source: Les modèles de changement, slides 5 (Lewin), 8 (Kotter), 11 (ADKAR) and 13.",
    "fr": "Proposé : b. Source : Les modèles de changement, diapositives 5 (Lewin), 8 (Kotter), 11 (ADKAR) et 13."
   }
  },
  {
   "q": {
    "en": "3) In a change project, the main role of <b>middle management</b> is:",
    "fr": "3) Dans un projet de changement, le rôle principal du <b>management intermédiaire</b> est :"
   },
   "options": [
    {
     "en": "a. To define the strategic vision of the change",
     "fr": "a. De définir la vision stratégique du changement"
    },
    {
     "en": "b. To ensure operational implementation and relay communication",
     "fr": "b. D'assurer la mise en œuvre opérationnelle et le relai de communication"
    },
    {
     "en": "c. To evaluate the project financially",
     "fr": "c. D'évaluer financièrement le projet"
    },
    {
     "en": "d. To validate general management's decisions",
     "fr": "d. De valider les décisions de la direction générale"
    }
   ],
   "answer": 1,
   "why": [
    {
     "en": "That belongs to general management.",
     "fr": "C'est le rôle de la direction générale."
    },
    {
     "en": "Yes: relays and translators.",
     "fr": "Oui : relais et traducteurs."
    },
    {
     "en": "Not their main role.",
     "fr": "Ce n'est pas leur rôle principal."
    },
    {
     "en": "They apply and translate decisions, they do not validate them.",
     "fr": "Ils appliquent et traduisent les décisions, ils ne les valident pas."
    }
   ],
   "explain": {
    "en": "Proposed: b. Source: Les modèles de changement, slide 7 (managers are \"des relais et des traducteurs des projets de changement\").",
    "fr": "Proposé : b. Source : Les modèles de changement, diapositive 7 (les managers sont « des relais et des traducteurs des projets de changement »)."
   }
  },
  {
   "q": {
    "en": "4) Why is communication considered a central lever in change management?",
    "fr": "4) Pourquoi la communication est-elle considérée comme un levier central dans la conduite du changement ?"
   },
   "options": [
    {
     "en": "a. It allows change to be imposed faster",
     "fr": "a. Elle permet d'imposer plus rapidement le changement"
    },
    {
     "en": "b. It replaces the diagnostic",
     "fr": "b. Elle remplace le diagnostic"
    },
    {
     "en": "c. It gives meaning, reduces misunderstandings and aligns the actors",
     "fr": "c. Elle donne du sens, réduit les incompréhensions et aligne les acteurs"
    },
    {
     "en": "d. It avoids any form of conflict",
     "fr": "d. Elle évite toute forme de conflit"
    }
   ],
   "answer": 2,
   "why": [
    {
     "en": "The course says: do not impose, explain (Introduction, slide 15).",
     "fr": "Le cours dit : ne pas imposer mais expliquer (Introduction, diapositive 15)."
    },
    {
     "en": "It comes after the diagnostic, it does not replace it.",
     "fr": "Elle vient après le diagnostic, elle ne le remplace pas."
    },
    {
     "en": "Yes.",
     "fr": "Oui."
    },
    {
     "en": "Too absolute: resistance stays normal (Résistances, slide 3).",
     "fr": "Trop absolu : la résistance reste normale (Résistances, diapositive 3)."
    }
   ],
   "explain": {
    "en": "Proposed: c. Source: Résistances, slides 7, 9 and 14.",
    "fr": "Proposé : c. Source : Résistances, diapositives 7, 9 et 14."
   }
  },
  {
   "q": {
    "en": "5) What is the logical order of the following steps in a change approach?<br>1. Diagnostic; 2. Implementation of the actions; 3. Definition of the communication plan; 4. Identification of the actors<br>(the sheet prints arrows between the numbers)",
    "fr": "5) Quel est l'ordre logique des étapes suivantes dans une démarche de changement ?<br>1. Diagnostic ; 2. Mise en œuvre des actions ; 3. Définition du plan de communication ; 4. Identification des acteurs<br>(la feuille imprime des flèches entre les chiffres)"
   },
   "options": [
    {
     "en": "a. 1, 4, 3, 2",
     "fr": "a. 1, 4, 3, 2"
    },
    {
     "en": "b. 4, 1, 2, 3",
     "fr": "b. 4, 1, 2, 3"
    },
    {
     "en": "c. 1, 3, 4, 2",
     "fr": "c. 1, 3, 4, 2"
    },
    {
     "en": "d. 3, 1, 4, 2",
     "fr": "d. 3, 1, 4, 2"
    }
   ],
   "answer": 0,
   "why": [
    {
     "en": "Yes: understand, find who is concerned, plan the messages for them, then act.",
     "fr": "Oui : comprendre, repérer les personnes concernées, préparer les messages pour elles, puis agir."
    },
    {
     "en": "Communication would come after the actions.",
     "fr": "La communication viendrait après les actions."
    },
    {
     "en": "The plan needs its targets (cibles), so the actors come first.",
     "fr": "Le plan a besoin de ses cibles : les acteurs passent avant."
    },
    {
     "en": "You cannot plan communication before the diagnostic.",
     "fr": "On ne planifie pas la communication avant le diagnostic."
    }
   ],
   "explain": {
    "en": "Proposed: a. Source: Chapter 4 La démarche (2024-25), slides 3 to 7 (diagnostic, strategy and plan, steering); Résistances, slide 18 (a communication plan lists its \"cibles\").",
    "fr": "Proposé : a. Source : chapitre 4 La démarche (2024-25), diapositives 3 à 7 (diagnostic, stratégie et plan, pilotage) ; Résistances, diapositive 18 (le plan de communication comporte des « cibles »)."
   }
  }
 ]
}],
        official: false,
        solution: {
 "en": "<b>Proposed answers:</b> 1) a, c; 2) b; 3) b; 4) c; 5) a. The course slide that justifies each choice is given under each question of the quiz.",
 "fr": "<b>Réponses proposées :</b> 1) a, c ; 2) b ; 3) b ; 4) c ; 5) a. La diapositive du cours qui justifie chaque choix est donnée sous chaque question du quiz."
} }
    ]
  });

  /* ---------------- p09 exam NOVALIS ---------------- */
  SHContent.page("conduite.m3.p09", {
    subtitle: L("A global transformation on three axes, deployed by managers who were not consulted", "Une transformation globale sur trois axes, déployée par des managers non consultés", "تحوّل شامل على ثلاثة محاور، ينفّذوه مديرين ما تشاوروش"),
    blocks: [
      {
 "t": "callout",
 "kind": "warning",
 "title": {
  "en": "Proposed answers",
  "fr": "Réponses proposées",
  "aeb": "أجوبة مقترحة"
 },
 "text": {
  "en": "<b>No official correction of the 2026 exam was found.</b> The answers below are proposed and justified by the course. Q14 (moderate or high) is debatable: the course does not settle it. The photo of the answer grid (page 8) is very blurred and only shows columns A to D, although Q12 has an option e.",
  "fr": "<b>Aucune correction officielle de l'examen 2026 n'a été trouvée.</b> Les réponses ci-dessous sont proposées et justifiées par le cours. Q14 (modéré ou élevé) est discutable : le cours ne tranche pas. La photo de la grille de réponses (page 8) est très floue et ne montre que les colonnes A à D, alors que Q12 a une option e.",
  "aeb": "<b>ما لقيناش تصحيح رسمي لامتحان 2026.</b> الأجوبة مقترحة ومبرّرة بالكورس. السؤال Q14 (متوسّط ولّا مرتفع) فيه نقاش: الكورس ما يحسمش. تصويرة شبكة الأجوبة (الصفحة 8) مضبّبة وتظهر كان الأعمدة من A لـ D، أما Q12 فيها اختيار e."
 }
},
      { t: "exercise", title: L("Case 4: NOVALIS", "Cas 4 : NOVALIS", "الحالة 4: NOVALIS"), source: L("Exam 2026, session principale, 06/01/2026, Part 2, case 4", "Examen 2026, session principale, 06/01/2026, Partie 2, cas 4", "امتحان 2026، الجزء 2، الحالة 4"), points: {
 "en": "QCM",
 "fr": "QCM"
}, scan: S + "e2026_cas4a.webp",
        statement: {
 "en": "<b>CASE 4:</b> The company <b>NOVALIS</b>, an industrial group of 1 200 employees, operates on several national sites. It works in a highly competitive environment and for two years has faced growing pressure on its margins, linked to rising production costs and to stronger customer demands on quality and deadlines. Faced with this situation, general management has decided to launch a <b>global transformation programme</b> built on three axes:<ul><li>The <b>reorganisation of internal processes</b> to gain efficiency,</li><li>The introduction of <b>new digital tools</b> to steer the activity,</li><li>The evolution of <b>managerial practices</b>, with an emphasis on cross-functional work and team responsibility.</li></ul>The project is designed at head office and steered by a transformation committee. The front-line managers are in charge of deploying it locally, without having taken part in the design phase. In the field, several weak signals appear:<ul><li>some managers express a feeling of <b>loss of legitimacy</b> and control,</li><li>the operational teams see the project as a <b>questioning of their historical practices</b>,</li><li>tensions emerge between departments, each fearing to lose resources or visibility.</li></ul>Management wants a fast deployment of the programme over 6 months, while limiting social risks.<br><br><b>Q12: Among the following, which dimensions of change are present in this case?</b><br>a. Technological<br>b. Organisational<br>c. Cultural<br>d. Regulatory<br>e. Managerial<br><br><b>Q13: Link each actor to its dominant role in the project.</b> (table: a. Pilot, b. Relay, c. Potential resistant)<br>General management; Transformation committee; Front-line managers; Operational teams<br><br><b>Q14.</b> The overall level of resistance to change can be assessed as:<br>a. Low<br>b. Moderate<br>c. High<br>d. Blocking<br><br><b>Q15:</b> Among the following actions, which have <b>priority</b> to secure the success of the project? (Tick <b>two</b> answers)<br>a. Clarify the managers' roles and responsibilities<br>b. Speed up the deployment to create a sense of urgency<br>c. Involve the managers in the operational decisions<br>d. Reduce communication to limit worries<br><br><b>Q16.</b> Which message should be <b>addressed first to the front-line managers</b>?<br>a. \"The project is not negotiable and must be applied quickly\"<br>b. \"Your role is central to relay and adapt the change\"<br>c. \"Digital tools will replace some functions\"<br>d. \"Financial results are the only priority\"<br><br><b>Q17.</b> What is the <b>main risk</b> if the human dimension is underestimated?<br>a. A technological delay<br>b. Active resistance and lasting disengagement<br>c. A temporary budget overload<br>d. A loss of external image only",
 "fr": "<b>CAS 4 :</b> L'entreprise <b>NOVALIS</b>, groupe industriel de 1 200 salariés, opère sur plusieurs sites nationaux. Elle évolue dans un environnement fortement concurrentiel et subit depuis deux ans une pression accrue sur ses marges, liée à l'augmentation des coûts de production et à l'intensification des exigences clients en matière de qualité et de délais. Face à cette situation, la direction générale a décidé de lancer un <b>programme de transformation globale</b> articulé autour de trois axes :<ul><li>La <b>réorganisation des processus internes</b> pour gagner en efficacité,</li><li>L'introduction <b>de nouveaux outils numériques</b> pour le pilotage de l'activité,</li><li>L'évolution <b>des pratiques managériales</b>, avec un accent mis sur la transversalité et la responsabilisation des équipes.</li></ul>Le projet est conçu au niveau du siège et piloté par un comité de transformation. Les managers de proximité sont chargés de le déployer localement, sans avoir participé à la phase de conception. Sur le terrain, plusieurs signaux faibles apparaissent :<ul><li>certains managers expriment un sentiment de <b>perte de légitimité</b> et de contrôle,</li><li>les équipes opérationnelles perçoivent le projet comme une <b>remise en cause de leurs pratiques historiques</b>,</li><li>des tensions émergent entre services, chacun craignant de perdre des ressources ou de la visibilité.</li></ul>La direction souhaite un déploiement rapide du programme sur 6 mois, tout en limitant les risques sociaux.<br><br><b>Q12 : Parmi les propositions suivantes, quelles dimensions du changement sont présentes dans ce cas ?</b><br>a. Technologique<br>b. Organisationnelle<br>c. Culturelle<br>d. Réglementaire<br>e. Managériale<br><br><b>Q13 : Associez chaque acteur à son rôle dominant dans le projet.</b> (tableau : a. Pilote, b. Relais, c. Résistant potentiel)<br>Direction générale ; Comité de transformation ; Managers de proximité ; Équipes opérationnelles<br><br><b>Q14.</b> Le niveau global de résistance au changement peut être évalué comme :<br>a. Faible<br>b. Modéré<br>c. Élevé<br>d. Bloquant<br><br><b>Q15 :</b> Parmi les actions suivantes, lesquelles sont <b>prioritaires</b> pour sécuriser la réussite du projet? (Cochez <b>deux</b> réponses)<br>a. Clarifier les rôles et responsabilités des managers<br>b. Accélérer le déploiement pour créer un effet d'urgence<br>c. Associer les managers aux décisions opérationnelles<br>d. Réduire la communication pour limiter les inquiétudes<br><br><b>Q16.</b> Quel message devrait être <b>prioritairement adressé aux managers de proximité</b> ?<br>a. « Le projet est non négociable et doit être appliqué rapidement »<br>b. « Votre rôle est central pour relayer et adapter le changement »<br>c. « Les outils numériques vont remplacer certaines fonctions »<br>d. « Les résultats financiers sont la seule priorité »<br><br><b>Q17.</b> Quel est le <b>risque principal</b> si la dimension humaine est sous-estimée ?<br>a. Un retard technologique<br>b. Une résistance active et un désengagement durable<br>c. Une surcharge budgétaire temporaire<br>d. Une perte d'image externe uniquement"
},
        blocks: [{ t: "slide", src: S + "e2026_cas4b.webp", ref: "Examen 2026 · Cas 4 · Q12 à Q15", caption: L("Questions 12 to 15.", "Questions 12 à 15.", "الأسئلة 12 لـ 15.") }, { t: "slide", src: S + "e2026_cas4c.webp", ref: "Examen 2026 · Cas 4 · Q16 et Q17", caption: L("Questions 16 and 17.", "Questions 16 et 17.", "الأسئلة 16 و 17.") }],
        hint: L("Three axes = three dimensions. For Q13, ask: who decides, who steers, who deploys, who undergoes?", "Trois axes = trois dimensions. Pour Q13 : qui décide, qui pilote, qui déploie, qui subit ?", "ثلاثة محاور = ثلاثة أبعاد. في Q13: شكون يقرّر، شكون يقود، شكون ينفّذ، شكون يتحمّل؟"),
        official: false,
        solution: {
 "blocks": [
  {
   "t": "h3",
   "text": {
    "en": "Q12. Dimensions present",
    "fr": "Q12. Dimensions présentes"
   }
  },
  {
   "t": "p",
   "text": {
    "en": "<b>Proposed: a, b, c, e.</b> Technological (new digital tools), organisational (reorganised processes), managerial (cross-functional work, responsibility), cultural (the teams feel their \"pratiques historiques\" are questioned). <b>Not d</b>: no regulation is mentioned.",
    "fr": "<b>Proposé : a, b, c, e.</b> Technologique (nouveaux outils numériques), organisationnelle (processus réorganisés), managériale (transversalité, responsabilisation), culturelle (les équipes sentent leurs « pratiques historiques » remises en cause). <b>Pas d</b> : aucune réglementation n'est mentionnée."
   }
  },
  {
   "t": "p",
   "text": {
    "en": "<b>Source:</b> the three axes and the weak signals of the text; Introduction, slide 5 (five factors, including technology and culture), slide 7 (types of change) and slide 13.",
    "fr": "<b>Source :</b> les trois axes et les signaux faibles du texte ; Introduction, diapositive 5 (cinq facteurs, dont technologie et culture), diapositive 7 (types de changement) et diapositive 13."
   }
  },
  {
   "t": "h3",
   "text": {
    "en": "Q13. Link each actor to its dominant role",
    "fr": "Q13. Associez chaque acteur à son rôle dominant"
   }
  },
  {
   "t": "table",
   "head": [
    {
     "en": "Actor",
     "fr": "Acteur"
    },
    {
     "en": "Proposed role",
     "fr": "Rôle proposé"
    },
    {
     "en": "Why",
     "fr": "Pourquoi"
    }
   ],
   "rows": [
    [
     {
      "en": "General management",
      "fr": "Direction générale"
     },
     {
      "en": "a. Pilot",
      "fr": "a. Pilote"
     },
     {
      "en": "it decided and launched the programme",
      "fr": "elle a décidé et lancé le programme"
     }
    ],
    [
     {
      "en": "Transformation committee",
      "fr": "Comité de transformation"
     },
     {
      "en": "a. Pilot",
      "fr": "a. Pilote"
     },
     {
      "en": "\"piloté par un comité de transformation\"",
      "fr": "« piloté par un comité de transformation »"
     }
    ],
    [
     {
      "en": "Front-line managers",
      "fr": "Managers de proximité"
     },
     {
      "en": "b. Relay",
      "fr": "b. Relais"
     },
     {
      "en": "\"chargés de le déployer localement\" (their loss of legitimacy also makes them possible resistants, but the question asks for the dominant role)",
      "fr": "« chargés de le déployer localement » (leur perte de légitimité en fait aussi des résistants possibles, mais la question demande le rôle dominant)"
     }
    ],
    [
     {
      "en": "Operational teams",
      "fr": "Équipes opérationnelles"
     },
     {
      "en": "c. Potential resistant",
      "fr": "c. Résistant potentiel"
     },
     {
      "en": "they see their historical practices questioned",
      "fr": "elles voient leurs pratiques historiques remises en cause"
     }
    ]
   ]
  },
  {
   "t": "p",
   "text": {
    "en": "<b>Source:</b> the case text; Les modèles de changement, slide 7 (managers as relays).",
    "fr": "<b>Source :</b> le texte du cas ; Les modèles de changement, diapositive 7 (managers relais)."
   }
  },
  {
   "t": "quiz",
   "title": {
    "en": "Q14 to Q17",
    "fr": "Q14 à Q17"
   },
   "items": [
    {
     "q": {
      "en": "Q14. The overall level of resistance to change can be assessed as:",
      "fr": "Q14. Le niveau global de résistance au changement peut être évalué comme :"
     },
     "options": [
      {
       "en": "a. Low",
       "fr": "a. Faible"
      },
      {
       "en": "b. Moderate",
       "fr": "b. Modéré"
      },
      {
       "en": "c. High",
       "fr": "c. Élevé"
      },
      {
       "en": "d. Blocking",
       "fr": "d. Bloquant"
      }
     ],
     "answer": 1,
     "why": [
      {
       "en": "Three separate signals are described.",
       "fr": "Trois signaux distincts sont décrits."
      },
      {
       "en": "Proposed: \"signaux faibles\", no open conflict, no refusal to work.",
       "fr": "Proposé : « signaux faibles », pas de conflit ouvert, pas de refus de travailler."
      },
      {
       "en": "Can be defended: managers, teams and departments are all affected.",
       "fr": "Défendable : managers, équipes et services sont tous touchés."
      },
      {
       "en": "Nothing is blocked yet.",
       "fr": "Rien n'est encore bloqué."
      }
     ],
     "explain": {
      "en": "Proposed: b. The course gives no scale of resistance levels, so no source settles b against c: justify your choice with the words of the text (\"signaux faibles\"). For the forms of resistance, see Résistances, slide 6.",
      "fr": "Proposé : b. Le cours ne donne pas d'échelle de niveaux de résistance : aucune source ne tranche entre b et c. Justifiez votre choix par les mots du texte (« signaux faibles »). Pour les formes de résistance, voir Résistances, diapositive 6."
     }
    },
    {
     "q": {
      "en": "Q15. Which two actions have priority? (letters of the statement)",
      "fr": "Q15. Quelles sont les deux actions prioritaires ? (lettres de l'énoncé)"
     },
     "options": [
      {
       "en": "a and c",
       "fr": "a et c"
      },
      {
       "en": "a and b",
       "fr": "a et b"
      },
      {
       "en": "b and d",
       "fr": "b et d"
      },
      {
       "en": "c and d",
       "fr": "c et d"
      }
     ],
     "answer": 0,
     "why": [
      {
       "en": "Yes: give the managers back a clear role and a voice.",
       "fr": "Oui : redonner aux managers un rôle clair et une voix."
      },
      {
       "en": "Speeding up without involvement increases resistance.",
       "fr": "Accélérer sans impliquer augmente la résistance."
      },
      {
       "en": "Both increase uncertainty.",
       "fr": "Les deux augmentent l'incertitude."
      },
      {
       "en": "Less communication increases uncertainty.",
       "fr": "Moins de communication augmente l'incertitude."
      }
     ],
     "explain": {
      "en": "Proposed: a and c. Source: Les modèles de changement, slide 7 (mobilise and train managers); Résistances, slide 7 (\"le rôle attendu de chacun\") and slide 10 (participation).",
      "fr": "Proposé : a et c. Source : Les modèles de changement, diapositive 7 (mobiliser et former les managers) ; Résistances, diapositive 7 (« le rôle attendu de chacun ») et diapositive 10 (participation)."
     }
    },
    {
     "q": {
      "en": "Q16. Which message should be addressed first to the front-line managers?",
      "fr": "Q16. Quel message devrait être prioritairement adressé aux managers de proximité ?"
     },
     "options": [
      {
       "en": "a. \"The project is not negotiable and must be applied quickly\"",
       "fr": "a. « Le projet est non négociable et doit être appliqué rapidement »"
      },
      {
       "en": "b. \"Your role is central to relay and adapt the change\"",
       "fr": "b. « Votre rôle est central pour relayer et adapter le changement »"
      },
      {
       "en": "c. \"Digital tools will replace some functions\"",
       "fr": "c. « Les outils numériques vont remplacer certaines fonctions »"
      },
      {
       "en": "d. \"Financial results are the only priority\"",
       "fr": "d. « Les résultats financiers sont la seule priorité »"
      }
     ],
     "answer": 1,
     "why": [
      {
       "en": "It worsens the loss of legitimacy.",
       "fr": "Cela aggrave la perte de légitimité."
      },
      {
       "en": "Yes: it answers their loss of legitimacy.",
       "fr": "Oui : cela répond à leur perte de légitimité."
      },
      {
       "en": "It creates fear.",
       "fr": "Cela crée de la peur."
      },
      {
       "en": "It gives no meaning.",
       "fr": "Cela ne donne pas de sens."
      }
     ],
     "explain": {
      "en": "Proposed: b. Source: Les modèles de changement, slide 7 (\"relais\" and \"traducteurs\").",
      "fr": "Proposé : b. Source : Les modèles de changement, diapositive 7 (« relais » et « traducteurs »)."
     }
    },
    {
     "q": {
      "en": "Q17. What is the main risk if the human dimension is underestimated?",
      "fr": "Q17. Quel est le risque principal si la dimension humaine est sous-estimée ?"
     },
     "options": [
      {
       "en": "a. A technological delay",
       "fr": "a. Un retard technologique"
      },
      {
       "en": "b. Active resistance and lasting disengagement",
       "fr": "b. Une résistance active et un désengagement durable"
      },
      {
       "en": "c. A temporary budget overload",
       "fr": "c. Une surcharge budgétaire temporaire"
      },
      {
       "en": "d. A loss of external image only",
       "fr": "d. Une perte d'image externe uniquement"
      }
     ],
     "answer": 1,
     "why": [
      {
       "en": "Not the human risk.",
       "fr": "Ce n'est pas le risque humain."
      },
      {
       "en": "Yes.",
       "fr": "Oui."
      },
      {
       "en": "\"Temporaire\" plays it down.",
       "fr": "« Temporaire » le minimise."
      },
      {
       "en": "\"Uniquement\": the staff is forgotten.",
       "fr": "« Uniquement » : les salariés sont oubliés."
      }
     ],
     "explain": {
      "en": "Proposed: b. Source: Résistances, slide 2 (\"La réussite dépend du facteur humain\") and slide 6 (forms of resistance: inertia, argument, revolt, sabotage).",
      "fr": "Proposé : b. Source : Résistances, diapositive 2 (« La réussite dépend du facteur humain ») et diapositive 6 (formes : inertie, argumentation, révolte, sabotage)."
     }
    }
   ]
  }
 ]
} }
    ]
  });

  /* ---------------- p10 TD car wash ---------------- */
  SHContent.page("conduite.m3.p10", {
    subtitle: L("Recognise Kotter's eight steps in a short story", "Reconnaître les huit étapes de Kotter dans une histoire courte", "تعرّف على الثمنية مراحل متاع كوتر <bdi dir=\"ltr\">(Kotter)</bdi> في حكاية قصيرة"),
    blocks: [
      {
 "t": "callout",
 "kind": "warning",
 "title": {
  "en": "No official correction",
  "fr": "Pas de correction officielle",
  "aeb": "ما فمّاش تصحيح رسمي"
 },
 "text": {
  "en": "The source is the Word file \"TD Gestion du Changement\" (2024-25). It has no date of use, no marks and <b>no correction in the files</b>: the answer below is proposed. The owner in this TD is called Karim; he is not the Dr. Karim of our stories.",
  "fr": "La source est le fichier Word « TD Gestion du Changement » (2024-25). Il ne porte ni date, ni barème, et <b>aucune correction ne figure dans les fichiers</b> : la réponse ci-dessous est proposée. Le propriétaire de ce TD s'appelle Karim ; ce n'est pas le Dr Karim de nos histoires.",
  "aeb": "المصدر هو ملف <bdi dir=\"ltr\">(Word)</bdi> متاع 2024-25. ما فيهش تاريخ ولا نقاط، و<b>ما فمّاش تصحيح في الملفات</b>: الجواب مقترح. مولى المحطّة اسمو كريم أما موش الدكتور كريم متاع الحكايات."
 }
},
      { t: "exercise", title: L("TD Gestion du changement: the car wash", "TD Gestion du changement : la station de lavage", "TD: محطّة الغسيل"), source: {
 "en": "TD Gestion du Changement (Word file, 2024-25)",
 "fr": "TD Gestion du Changement (fichier Word, 2024-25)"
},
        statement: F("Déterminez le modèle de changement mis en place. Identifiez les différentes étapes du modèle en les nommant à chaque fois. — Karim est le propriétaire d'une entreprise locale de lavage de voitures qui passe par des difficultés financières ces derniers mois dues à un flux non constant de clients. Une multitude de raisons peuvent expliquer cela comme le contexte économique peu favorable, l'installation de deux autres stations de lavage dans un périmètre de 10 km… Karim sait que s'il ne fait rien rapidement pour changer la situation actuelle de son entreprise, il devra mettre la clé sous la porte. Après mûre réflexion, Karim décide de rajouter un nouveau service de « shampoinage » de l'intérieur dans la liste des prestations proposées. L'idée étant de générer des revenus additionnels et d'avoir un avantage concurrentiel par rapport aux autres stations de lavage du voisinage. Karim sait l'importance de s'appuyer sur un modèle de changement pour guider le processus d'implantation de ce nouveau service. Il a organisé une réunion avec ses employés pour discuter de la situation financière de l'entreprise. Il les a informés de la situation difficile de l'entreprise et du grand risque qu'ils avaient de perdre tous, leur travail suite aux faibles revenus perçus par l'entreprise. Karim a assuré à ses employés que la fermeture définitive de l'entreprise était la dernière chose qu'il voulait mais qu'il y avait une réalité à laquelle ils devaient, tous, faire face. Il leur a expliqué la nécessité de changer les choses et montré le lien entre la mise en place du changement et la sécurité de leurs emplois. Les employés de Karim ont compris que leurs jobs étaient menacés et ils lui ont assuré de leur implication pour faire tous les changements nécessaires pour sécuriser leurs emplois et la pérennité de l'entreprise. Karim décida de confier à 5 de ses employés, les rôles suivants : Meriem : responsable de la logistique d'achat pour acquérir le matériel nécessaire à la mise en place du changement ; Jalel et Mourad chargés de former les autres employés, après avoir reçu eux-mêmes une formation dans le service de « shampoinage » intérieur ; Samia chargée du marketing de ce nouveau service ; Adam, chargé de travailler sur la tarification de ce nouveau service. Karim explique au reste de ses employés le lien entre la pérennité de l'entreprise et le nouveau service qu'il souhaite mettre en place. Le message de Karim va sensibiliser tous les employés et montrer les avantages qu'ils tireront de ce changement. Il leur montre comment le succès de ce changement va avoir un impact, sur le long terme, sur la pérennité de leurs emplois et celle de l'entreprise. Pour que ce nouveau service soit bien développé et implanté, Karim va passer du temps à identifier et enlever toutes barrières qui gêneraient l'efficacité du projet. Il s'assure que : une action globale entre les 5 employés et les autres salariés est habilitée ; toutes les ressources nécessaires sont à la disposition des employés dans leurs nouvelles tâches respectives pour la mise en place du nouveau service ; la station de lavage a les employés adéquats pour commencer à offrir cette nouvelle prestation ; la promotion de ce nouveau service a bien été faite auprès des anciens et nouveaux clients. Durant ce process, les 5 employés devront rapporter à Karim toute entrave qui a été portée à leur connaissance par le reste du staff pour que le changement puisse s'opérer sans problème. Karim suit de près les évolutions de la mise en place du projet. Il travaille en étroite collaboration avec les 5 employés précités. Il met un point d'honneur à les rencontrer périodiquement, à voir leurs accomplissements et à les féliciter pour chaque nouveau palier achevé. Après les premiers résultats positifs de la mise en place du nouveau service, Karim a organisé une petite cérémonie pour exposer au staff : les résultats d'une enquête auprès des clients montrant l'intérêt que portent ces derniers à ce nouveau service ; la croissance du chiffre d'affaires prévisionnel grâce à la mise en place de cette nouvelle prestation. Karim demande à son staff de discuter avec les clients et de réfléchir (individuellement) sur des propositions de nouvelles prestations que pourrait offrir l'entreprise de Karim."),
        hint: L("The model has eight steps and starts with a sense of urgency. Look for the moment he chooses 5 people, then for the barriers, the congratulations, the ceremony and the request for new ideas.", "Le modèle a huit étapes et commence par un sentiment d'urgence. Cherchez le moment où il choisit 5 personnes, puis les barrières, les félicitations, la cérémonie et la demande de nouvelles idées.", "النموذج فيه ثمنية مراحل ويبدا بالاستعجال. لوّج على وقتاش يختار 5 ناس، ومن بعد العوائق، التهاني، الحفلة وطلب أفكار جديدة."),
        official: false,
        solution: { blocks: [
          { t: "p", text: L("<b>Model: Kotter's eight steps</b> (Leading Change, 1996). No official correction is available; this mapping is proposed.", "<b>Modèle : les huit étapes de Kotter</b> (Leading Change, 1996). Pas de correction officielle disponible ; cette correspondance est proposée.", "<b>النموذج: الثمنية مراحل متاع كوتر</b>. ما فمّاش تصحيح رسمي؛ هذا مقترح.") },
          { t: "table", head: [L("Kotter step", "Étape de Kotter", "مرحلة كوتر"), L("Evidence in the text", "Preuve dans le texte", "الدليل في النصّ")], rows: [
            [L("1. Create urgency", "1. Créer l'urgence", "1. الاستعجال"), L("meeting on the financial situation; 'grand risque de perdre tous leur travail'; 'mettre la clé sous la porte'", "réunion sur la situation financière ; « grand risque de perdre tous leur travail » ; « mettre la clé sous la porte »", "اجتماع على الوضعية المالية؛ خطر خسارة الخدمة")],
            [L("2. Form a coalition", "2. Former une coalition", "2. التحالف"), L("5 employees with roles: Meriem (purchasing logistics), Jalel and Mourad (training), Samia (marketing), Adam (pricing)", "5 employés avec des rôles : Meriem (logistique d'achat), Jalel et Mourad (formation), Samia (marketing), Adam (tarification)", "5 خدّامة بأدوار: مريم، جلال ومراد، سامية، آدم")],
            [L("3. Create a vision", "3. Créer une vision", "3. الرؤية"), L("the new interior shampoo service: additional revenue and competitive advantage, linked to the company's survival", "le nouveau service de shampoinage intérieur : revenus additionnels et avantage concurrentiel, lié à la pérennité", "خدمة الشامبوان الجديدة: مداخيل زايدة وأفضلية تنافسية")],
            [L("4. Communicate the vision", "4. Communiquer la vision", "4. نوصلو الرؤية"), L("'Karim explique au reste de ses employés le lien entre la pérennité... et le nouveau service'; the message raises awareness and shows the benefits", "« Karim explique au reste de ses employés le lien entre la pérennité... et le nouveau service » ; le message sensibilise et montre les avantages", "يفسّر لبقية الخدّامة الرابط بين الاستمرارية والخدمة الجديدة")],
            [L("5. Empower action, remove obstacles", "5. Inciter à l'action, lever les obstacles", "5. الفعل ونحيّو العوائق"), L("identify and remove all barriers; resources available; adequate staff; promotion; the 5 report any obstacle", "identifier et enlever toutes les barrières ; ressources disponibles ; personnel adéquat ; promotion ; les 5 rapportent toute entrave", "يلوّج على العوائق وينحّيها؛ الموارد؛ الترويج")],
            [L("6. Quick wins", "6. Victoires rapides", "6. انتصارات سريعة"), L("periodic meetings, 'les féliciter pour chaque nouveau palier achevé'", "rencontres périodiques, « les féliciter pour chaque nouveau palier achevé »", "اجتماعات دورية وتهاني على كل مرحلة")],
            [L("7. Consolidate", "7. Consolider", "7. نثبّتو"), L("ceremony after the first positive results: client survey and forecast turnover growth shown to all staff", "cérémonie après les premiers résultats positifs : enquête clients et croissance du CA prévisionnel présentées à tout le staff", "حفلة بعد النتائج الأولى: استبيان الحرفاء ونموّ رقم المعاملات")],
            [L("8. Anchor in the culture", "8. Ancrer dans la culture", "8. نرسّخو"), L("asks staff to talk with clients and propose new services: innovation becomes part of how the company works", "demande au staff de discuter avec les clients et de proposer de nouvelles prestations : l'innovation devient une manière de fonctionner", "يطلب من الخدّامة يقترحو خدمات جديدة: الابتكار يولّي عادة")]
          ] },
          {
 "t": "callout",
 "kind": "warning",
 "title": {
  "en": "A point open to discussion",
  "fr": "Un point discutable"
 },
 "text": {
  "en": "The ceremony can also be read as step 6 (a visible short-term win), and the call for new ideas as step 7 (extending the success). The text does not name the steps, so <b>justify each choice with the definition of the step</b>.<br><b>Source:</b> Les modèles de changement, slide 8 (the eight steps) and slide 9 (definition of each step).",
  "fr": "La cérémonie peut aussi se lire comme l'étape 6 (une victoire rapide visible), et l'appel à de nouvelles idées comme l'étape 7 (étendre le succès). Le texte ne nomme pas les étapes : <b>justifiez chaque choix par la définition de l'étape</b>.<br><b>Source :</b> Les modèles de changement, diapositive 8 (les huit étapes) et diapositive 9 (définition de chaque étape)."
 }
}
        ] } }
    ]
  });
})();
