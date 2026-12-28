/* conduite - m1 Enjeux, acteurs et rôle du manager */
(function () {
  var L = function (en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; };
  var B = function (s) { return '<bdi dir="ltr">(' + s + ')</bdi>'; };
  var S = "assets/img/exams/conduite/", G = "assets/img/gen/conduite/";
  var SL = function (file, n, part, cap) { return { t: "slide", src: S + file, ref: "Conduite · " + part + " · Slide " + n, caption: cap }; };
  var CHK = L("Check yourself", "Vérifiez-vous", "ثبّت روحك");

  /* ---------------- p01 story ---------------- */
  SHContent.page("conduite.m1.p01", {
    subtitle: L("A project can be technically perfect and still fail", "Un projet peut être techniquement parfait et pourtant échouer", "مشروع ينجم يكون تقنيا كامل ويفشل"),
    blocks: [
      { t: "hero", src: "assets/img/schem/conduite/m1_hero.svg", title: L("Town hall, 9:00. The CEO announces the new platform.", "Réunion plénière, 9 h. Le DG annonce la nouvelle plateforme.", "اجتماع عام مع 9. المدير العام يعلن على المنصّة الجديدة."), text: L(" Ten minutes of slides, no questions. By noon, the rumours have started.", " Dix minutes de diapositives, aucune question. À midi, les rumeurs ont commencé.", " عشرة دقايق سلايدات، حتّى سؤال. مع الظهر، بدات الإشاعات.") },
      { t: "comic", panels: [
        { who: "youssef", say: L("My cousin works in an insurance company in Les Berges du Lac. They launched a new claims system. Six months later, half the agents still fill Excel files on the side.", "Mon cousin travaille dans une assurance aux Berges du Lac. Ils ont lancé un nouveau système de sinistres. Six mois après, la moitié des agents remplit encore des fichiers Excel à côté.", "ولد عمّي يخدم في شركة تأمين في البحيرة. طلقو سيستام جديد للحوادث. بعد ستّة شهور، نصّ الأعوان مازالو يعمّرو فيشيات " + B("Excel") + " على جنب.") },
        { who: "karim", say: L("That is the most common story in change management. The course says it plainly: on average, 70 percent of change programmes in companies fail.", "C'est l'histoire la plus fréquente en conduite du changement. Le cours le dit clairement : en moyenne, 70 % des programmes de changement en entreprise sont un échec.", "هاذي أكثر حكاية تصير في قيادة التغيير <bdi dir=\"ltr\">(conduite du changement)</bdi>. الكورس يقولها بالواضح: في المعدّل، 70 بالمية من برامج التغيير في الشركات تفشل.") },
        { who: "youssef", say: L("Seventy percent? Then why do companies keep trying?", "Soixante-dix pour cent ? Alors pourquoi les entreprises continuent ?", "سبعين بالمية؟ علاش الشركات مازالت تجرّب ياخي؟") },
        { who: "karim", say: L("Because not changing is even more dangerous. The question is not whether to change, it is how. And the main cause of failure is not the technology: it is resistance, and the lack of accompaniment.", "Parce que ne pas changer est encore plus dangereux. La question n'est pas de savoir s'il faut changer, mais comment. Et la cause principale d'échec n'est pas la technologie : c'est la résistance, et le manque d'accompagnement.", "خاطر إذا ما تبدّلش أخطر. السؤال موش نبدّلو ولّا لا، السؤال كيفاش. والسبب الأوّل متاع الفشل موش التكنولوجيا: هي المقاومة <bdi dir=\"ltr\">(résistance)</bdi>، ونقص المرافقة <bdi dir=\"ltr\">(accompagnement)</bdi>.") },
        { who: "youssef", say: L("So who should have done what in my cousin's company?", "Alors qui aurait dû faire quoi dans l'entreprise de mon cousin ?", "ياخي شكون كان لازم يعمل شنوّة في الشركة متاع ولد عمّي؟") },
        { who: "karim", say: L("That is exactly this module: who the actors are, what the manager must do, what the objectives are, and the classic failure factors. The 2026 exam case ALPHATECH is your cousin's story, almost word for word.", "C'est exactement ce module : qui sont les acteurs, ce que le manager doit faire, quels sont les objectifs et les facteurs d'échec classiques. Le cas ALPHATECH de l'examen 2026, c'est l'histoire de ton cousin, presque mot pour mot.", "هذا بالضبط الموديل هذا: شكونهم الفاعلين، شنوّة لازم يعمل المدير، شنوّة الأهداف، وأسباب الفشل المعروفة. الحالة " + B("ALPHATECH") + " في امتحان 2026 هي حكاية ولد عمّك تقريبا بالحرف.") }
      ] },
      {
 "t": "svg",
 "svg": {
  "en": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"One announcement or small groups\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><line x1=\"400\" y1=\"30\" x2=\"400\" y2=\"300\" stroke=\"#8A94A3\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 8\"/><text x=\"200\" y=\"40\" font-size=\"20\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">one big announcement</text><rect x=\"140\" y=\"60\" width=\"120\" height=\"46\" rx=\"10\" fill=\"#D55E00\"/><text x=\"200\" y=\"89.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">message</text><circle cx=\"62\" cy=\"205\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"108\" cy=\"205\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"154\" cy=\"205\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"200\" cy=\"205\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"246\" cy=\"205\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"292\" cy=\"205\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"338\" cy=\"205\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"62\" cy=\"241\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"108\" cy=\"241\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"154\" cy=\"241\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"200\" cy=\"241\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"246\" cy=\"241\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"292\" cy=\"241\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"338\" cy=\"241\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"62\" cy=\"277\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"108\" cy=\"277\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"154\" cy=\"277\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"200\" cy=\"277\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"246\" cy=\"277\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"292\" cy=\"277\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"338\" cy=\"277\" r=\"12\" fill=\"#8A94A3\"/><line x1=\"158\" y1=\"112\" x2=\"90.4\" y2=\"170.9\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"80,180 85.5,165.3 95.3,176.6\" fill=\"#D55E00\"/><line x1=\"179\" y1=\"112\" x2=\"146.9\" y2=\"168\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"140,180 140.4,164.3 153.4,171.8\" fill=\"#D55E00\"/><line x1=\"200\" y1=\"112\" x2=\"200\" y2=\"166.2\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"200,180 192.5,166.2 207.5,166.2\" fill=\"#D55E00\"/><line x1=\"221\" y1=\"112\" x2=\"253.1\" y2=\"168\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"260,180 246.6,171.8 259.6,164.3\" fill=\"#D55E00\"/><line x1=\"242\" y1=\"112\" x2=\"309.6\" y2=\"170.9\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"320,180 304.7,176.6 314.5,165.3\" fill=\"#D55E00\"/><text x=\"200\" y=\"318\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">one way, questions stay silent</text><text x=\"600\" y=\"40\" font-size=\"20\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">small groups</text><circle cx=\"500\" cy=\"130\" r=\"58\" fill=\"#E3F4EE\" stroke=\"#009E73\" stroke-width=\"3\"/><line x1=\"500\" y1=\"130\" x2=\"500\" y2=\"90\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"500\" cy=\"90\" r=\"11\" fill=\"#0072B2\"/><line x1=\"500\" y1=\"130\" x2=\"538.0422606518061\" y2=\"117.63932022500211\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"538\" cy=\"117.6\" r=\"11\" fill=\"#0072B2\"/><line x1=\"500\" y1=\"130\" x2=\"523.511410091699\" y2=\"162.3606797749979\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"523.5\" cy=\"162.4\" r=\"11\" fill=\"#0072B2\"/><line x1=\"500\" y1=\"130\" x2=\"476.4885899083011\" y2=\"162.3606797749979\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"476.5\" cy=\"162.4\" r=\"11\" fill=\"#0072B2\"/><line x1=\"500\" y1=\"130\" x2=\"461.95773934819385\" y2=\"117.63932022500211\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"462\" cy=\"117.6\" r=\"11\" fill=\"#0072B2\"/><circle cx=\"500\" cy=\"130\" r=\"14\" fill=\"#009E73\"/><circle cx=\"700\" cy=\"130\" r=\"58\" fill=\"#E3F4EE\" stroke=\"#009E73\" stroke-width=\"3\"/><line x1=\"700\" y1=\"130\" x2=\"700\" y2=\"90\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"700\" cy=\"90\" r=\"11\" fill=\"#0072B2\"/><line x1=\"700\" y1=\"130\" x2=\"738.0422606518061\" y2=\"117.63932022500211\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"738\" cy=\"117.6\" r=\"11\" fill=\"#0072B2\"/><line x1=\"700\" y1=\"130\" x2=\"723.511410091699\" y2=\"162.3606797749979\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"723.5\" cy=\"162.4\" r=\"11\" fill=\"#0072B2\"/><line x1=\"700\" y1=\"130\" x2=\"676.488589908301\" y2=\"162.3606797749979\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"676.5\" cy=\"162.4\" r=\"11\" fill=\"#0072B2\"/><line x1=\"700\" y1=\"130\" x2=\"661.9577393481939\" y2=\"117.63932022500211\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"662\" cy=\"117.6\" r=\"11\" fill=\"#0072B2\"/><circle cx=\"700\" cy=\"130\" r=\"14\" fill=\"#009E73\"/><circle cx=\"600\" cy=\"230\" r=\"58\" fill=\"#E3F4EE\" stroke=\"#009E73\" stroke-width=\"3\"/><line x1=\"600\" y1=\"230\" x2=\"600\" y2=\"190\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"600\" cy=\"190\" r=\"11\" fill=\"#0072B2\"/><line x1=\"600\" y1=\"230\" x2=\"638.0422606518061\" y2=\"217.6393202250021\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"638\" cy=\"217.6\" r=\"11\" fill=\"#0072B2\"/><line x1=\"600\" y1=\"230\" x2=\"623.511410091699\" y2=\"262.3606797749979\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"623.5\" cy=\"262.4\" r=\"11\" fill=\"#0072B2\"/><line x1=\"600\" y1=\"230\" x2=\"576.488589908301\" y2=\"262.3606797749979\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"576.5\" cy=\"262.4\" r=\"11\" fill=\"#0072B2\"/><line x1=\"600\" y1=\"230\" x2=\"561.9577393481939\" y2=\"217.6393202250021\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"562\" cy=\"217.6\" r=\"11\" fill=\"#0072B2\"/><circle cx=\"600\" cy=\"230\" r=\"14\" fill=\"#009E73\"/><text x=\"600\" y=\"318\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">both ways, questions get answers</text></svg>",
  "fr": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"Une annonce ou de petits groupes\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><line x1=\"400\" y1=\"30\" x2=\"400\" y2=\"300\" stroke=\"#8A94A3\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 8\"/><text x=\"200\" y=\"40\" font-size=\"20\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">une grande annonce</text><rect x=\"140\" y=\"60\" width=\"120\" height=\"46\" rx=\"10\" fill=\"#D55E00\"/><text x=\"200\" y=\"89.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">message</text><circle cx=\"62\" cy=\"205\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"108\" cy=\"205\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"154\" cy=\"205\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"200\" cy=\"205\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"246\" cy=\"205\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"292\" cy=\"205\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"338\" cy=\"205\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"62\" cy=\"241\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"108\" cy=\"241\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"154\" cy=\"241\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"200\" cy=\"241\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"246\" cy=\"241\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"292\" cy=\"241\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"338\" cy=\"241\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"62\" cy=\"277\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"108\" cy=\"277\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"154\" cy=\"277\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"200\" cy=\"277\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"246\" cy=\"277\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"292\" cy=\"277\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"338\" cy=\"277\" r=\"12\" fill=\"#8A94A3\"/><line x1=\"158\" y1=\"112\" x2=\"90.4\" y2=\"170.9\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"80,180 85.5,165.3 95.3,176.6\" fill=\"#D55E00\"/><line x1=\"179\" y1=\"112\" x2=\"146.9\" y2=\"168\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"140,180 140.4,164.3 153.4,171.8\" fill=\"#D55E00\"/><line x1=\"200\" y1=\"112\" x2=\"200\" y2=\"166.2\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"200,180 192.5,166.2 207.5,166.2\" fill=\"#D55E00\"/><line x1=\"221\" y1=\"112\" x2=\"253.1\" y2=\"168\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"260,180 246.6,171.8 259.6,164.3\" fill=\"#D55E00\"/><line x1=\"242\" y1=\"112\" x2=\"309.6\" y2=\"170.9\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"320,180 304.7,176.6 314.5,165.3\" fill=\"#D55E00\"/><text x=\"200\" y=\"318\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">sens unique, questions tues</text><text x=\"600\" y=\"40\" font-size=\"20\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">petits groupes</text><circle cx=\"500\" cy=\"130\" r=\"58\" fill=\"#E3F4EE\" stroke=\"#009E73\" stroke-width=\"3\"/><line x1=\"500\" y1=\"130\" x2=\"500\" y2=\"90\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"500\" cy=\"90\" r=\"11\" fill=\"#0072B2\"/><line x1=\"500\" y1=\"130\" x2=\"538.0422606518061\" y2=\"117.63932022500211\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"538\" cy=\"117.6\" r=\"11\" fill=\"#0072B2\"/><line x1=\"500\" y1=\"130\" x2=\"523.511410091699\" y2=\"162.3606797749979\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"523.5\" cy=\"162.4\" r=\"11\" fill=\"#0072B2\"/><line x1=\"500\" y1=\"130\" x2=\"476.4885899083011\" y2=\"162.3606797749979\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"476.5\" cy=\"162.4\" r=\"11\" fill=\"#0072B2\"/><line x1=\"500\" y1=\"130\" x2=\"461.95773934819385\" y2=\"117.63932022500211\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"462\" cy=\"117.6\" r=\"11\" fill=\"#0072B2\"/><circle cx=\"500\" cy=\"130\" r=\"14\" fill=\"#009E73\"/><circle cx=\"700\" cy=\"130\" r=\"58\" fill=\"#E3F4EE\" stroke=\"#009E73\" stroke-width=\"3\"/><line x1=\"700\" y1=\"130\" x2=\"700\" y2=\"90\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"700\" cy=\"90\" r=\"11\" fill=\"#0072B2\"/><line x1=\"700\" y1=\"130\" x2=\"738.0422606518061\" y2=\"117.63932022500211\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"738\" cy=\"117.6\" r=\"11\" fill=\"#0072B2\"/><line x1=\"700\" y1=\"130\" x2=\"723.511410091699\" y2=\"162.3606797749979\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"723.5\" cy=\"162.4\" r=\"11\" fill=\"#0072B2\"/><line x1=\"700\" y1=\"130\" x2=\"676.488589908301\" y2=\"162.3606797749979\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"676.5\" cy=\"162.4\" r=\"11\" fill=\"#0072B2\"/><line x1=\"700\" y1=\"130\" x2=\"661.9577393481939\" y2=\"117.63932022500211\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"662\" cy=\"117.6\" r=\"11\" fill=\"#0072B2\"/><circle cx=\"700\" cy=\"130\" r=\"14\" fill=\"#009E73\"/><circle cx=\"600\" cy=\"230\" r=\"58\" fill=\"#E3F4EE\" stroke=\"#009E73\" stroke-width=\"3\"/><line x1=\"600\" y1=\"230\" x2=\"600\" y2=\"190\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"600\" cy=\"190\" r=\"11\" fill=\"#0072B2\"/><line x1=\"600\" y1=\"230\" x2=\"638.0422606518061\" y2=\"217.6393202250021\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"638\" cy=\"217.6\" r=\"11\" fill=\"#0072B2\"/><line x1=\"600\" y1=\"230\" x2=\"623.511410091699\" y2=\"262.3606797749979\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"623.5\" cy=\"262.4\" r=\"11\" fill=\"#0072B2\"/><line x1=\"600\" y1=\"230\" x2=\"576.488589908301\" y2=\"262.3606797749979\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"576.5\" cy=\"262.4\" r=\"11\" fill=\"#0072B2\"/><line x1=\"600\" y1=\"230\" x2=\"561.9577393481939\" y2=\"217.6393202250021\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"562\" cy=\"217.6\" r=\"11\" fill=\"#0072B2\"/><circle cx=\"600\" cy=\"230\" r=\"14\" fill=\"#009E73\"/><text x=\"600\" y=\"318\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2430\">double sens, questions traitées</text></svg>",
  "aeb": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 330\" role=\"img\" aria-label=\"إعلان كبير وإلّا مجموعات صغار\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"330\" rx=\"14\" fill=\"#F7F9FC\"/><line x1=\"400\" y1=\"30\" x2=\"400\" y2=\"300\" stroke=\"#8A94A3\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 8\"/><text x=\"200\" y=\"40\" font-size=\"20\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">إعلان كبير</text><rect x=\"140\" y=\"60\" width=\"120\" height=\"46\" rx=\"10\" fill=\"#D55E00\"/><text x=\"200\" y=\"89.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">رسالة</text><circle cx=\"62\" cy=\"205\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"108\" cy=\"205\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"154\" cy=\"205\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"200\" cy=\"205\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"246\" cy=\"205\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"292\" cy=\"205\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"338\" cy=\"205\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"62\" cy=\"241\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"108\" cy=\"241\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"154\" cy=\"241\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"200\" cy=\"241\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"246\" cy=\"241\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"292\" cy=\"241\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"338\" cy=\"241\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"62\" cy=\"277\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"108\" cy=\"277\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"154\" cy=\"277\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"200\" cy=\"277\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"246\" cy=\"277\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"292\" cy=\"277\" r=\"12\" fill=\"#8A94A3\"/><circle cx=\"338\" cy=\"277\" r=\"12\" fill=\"#8A94A3\"/><line x1=\"158\" y1=\"112\" x2=\"90.4\" y2=\"170.9\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"80,180 85.5,165.3 95.3,176.6\" fill=\"#D55E00\"/><line x1=\"179\" y1=\"112\" x2=\"146.9\" y2=\"168\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"140,180 140.4,164.3 153.4,171.8\" fill=\"#D55E00\"/><line x1=\"200\" y1=\"112\" x2=\"200\" y2=\"166.2\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"200,180 192.5,166.2 207.5,166.2\" fill=\"#D55E00\"/><line x1=\"221\" y1=\"112\" x2=\"253.1\" y2=\"168\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"260,180 246.6,171.8 259.6,164.3\" fill=\"#D55E00\"/><line x1=\"242\" y1=\"112\" x2=\"309.6\" y2=\"170.9\" stroke=\"#D55E00\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"320,180 304.7,176.6 314.5,165.3\" fill=\"#D55E00\"/><text x=\"200\" y=\"318\" font-size=\"17\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">اتّجاه واحد، والأسئلة ساكتة</text><text x=\"600\" y=\"40\" font-size=\"20\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">مجموعات صغار</text><circle cx=\"500\" cy=\"130\" r=\"58\" fill=\"#E3F4EE\" stroke=\"#009E73\" stroke-width=\"3\"/><line x1=\"500\" y1=\"130\" x2=\"500\" y2=\"90\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"500\" cy=\"90\" r=\"11\" fill=\"#0072B2\"/><line x1=\"500\" y1=\"130\" x2=\"538.0422606518061\" y2=\"117.63932022500211\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"538\" cy=\"117.6\" r=\"11\" fill=\"#0072B2\"/><line x1=\"500\" y1=\"130\" x2=\"523.511410091699\" y2=\"162.3606797749979\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"523.5\" cy=\"162.4\" r=\"11\" fill=\"#0072B2\"/><line x1=\"500\" y1=\"130\" x2=\"476.4885899083011\" y2=\"162.3606797749979\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"476.5\" cy=\"162.4\" r=\"11\" fill=\"#0072B2\"/><line x1=\"500\" y1=\"130\" x2=\"461.95773934819385\" y2=\"117.63932022500211\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"462\" cy=\"117.6\" r=\"11\" fill=\"#0072B2\"/><circle cx=\"500\" cy=\"130\" r=\"14\" fill=\"#009E73\"/><circle cx=\"700\" cy=\"130\" r=\"58\" fill=\"#E3F4EE\" stroke=\"#009E73\" stroke-width=\"3\"/><line x1=\"700\" y1=\"130\" x2=\"700\" y2=\"90\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"700\" cy=\"90\" r=\"11\" fill=\"#0072B2\"/><line x1=\"700\" y1=\"130\" x2=\"738.0422606518061\" y2=\"117.63932022500211\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"738\" cy=\"117.6\" r=\"11\" fill=\"#0072B2\"/><line x1=\"700\" y1=\"130\" x2=\"723.511410091699\" y2=\"162.3606797749979\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"723.5\" cy=\"162.4\" r=\"11\" fill=\"#0072B2\"/><line x1=\"700\" y1=\"130\" x2=\"676.488589908301\" y2=\"162.3606797749979\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"676.5\" cy=\"162.4\" r=\"11\" fill=\"#0072B2\"/><line x1=\"700\" y1=\"130\" x2=\"661.9577393481939\" y2=\"117.63932022500211\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"662\" cy=\"117.6\" r=\"11\" fill=\"#0072B2\"/><circle cx=\"700\" cy=\"130\" r=\"14\" fill=\"#009E73\"/><circle cx=\"600\" cy=\"230\" r=\"58\" fill=\"#E3F4EE\" stroke=\"#009E73\" stroke-width=\"3\"/><line x1=\"600\" y1=\"230\" x2=\"600\" y2=\"190\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"600\" cy=\"190\" r=\"11\" fill=\"#0072B2\"/><line x1=\"600\" y1=\"230\" x2=\"638.0422606518061\" y2=\"217.6393202250021\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"638\" cy=\"217.6\" r=\"11\" fill=\"#0072B2\"/><line x1=\"600\" y1=\"230\" x2=\"623.511410091699\" y2=\"262.3606797749979\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"623.5\" cy=\"262.4\" r=\"11\" fill=\"#0072B2\"/><line x1=\"600\" y1=\"230\" x2=\"576.488589908301\" y2=\"262.3606797749979\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"576.5\" cy=\"262.4\" r=\"11\" fill=\"#0072B2\"/><line x1=\"600\" y1=\"230\" x2=\"561.9577393481939\" y2=\"217.6393202250021\" stroke=\"#009E73\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"562\" cy=\"217.6\" r=\"11\" fill=\"#0072B2\"/><circle cx=\"600\" cy=\"230\" r=\"14\" fill=\"#009E73\"/><text x=\"600\" y=\"318\" font-size=\"17\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">في الاتّجاهين، والأسئلة عندها جواب</text></svg>"
 },
 "caption": {
  "en": "Explaining to small groups often works better than one large announcement: people can ask, and get an answer.",
  "fr": "Expliquer à de petits groupes marche souvent mieux qu'une grande annonce : on peut poser une question et avoir une réponse.",
  "aeb": "التفسير لمجموعات صغار يمشي برشا مرات خير من إعلان كبير: الواحد ينجم يسأل وياخو جواب."
 }
},
      { t: "callout", kind: "tip", title: L("In this module", "Dans ce module", "في الموديل هذا"), text: L("Why change management exists (70 percent failure), its definition and history, the actors and their 'uncertainty zones', the manager's five tasks, the three change points (structure, technology, personnel), the main objective and the three sub-objectives (ADHÉRER, TRANSFORMER, ÉVOLUER), and the eight failure factors.", "Pourquoi la CC existe (70 % d'échec), sa définition et son histoire, les acteurs et leurs « zones d'incertitude », les cinq tâches du manager, les trois points de changement (structure, technologie, personnel), l'objectif principal et les trois sous-objectifs (ADHÉRER, TRANSFORMER, ÉVOLUER), et les huit facteurs d'échec.", "علاش قيادة التغيير <bdi dir=\"ltr\">(conduite du changement)</bdi> موجودة (70 بالمية فشل)، التعريف والتاريخ متاعها، الفاعلين و'مناطق الشكّ <bdi dir=\"ltr\">(zones d'incertitude)</bdi>' متاعهم، الخمسة مهام متاع المدير، الثلاثة نقاط تغيير (هيكلة، تكنولوجيا، أفراد)، الهدف الرئيسي والثلاثة أهداف الفرعية، والثمنية أسباب متاع الفشل.") }
    ]
  });

  /* ---------------- p02 lesson: what is CC ---------------- */
  var svgFail = '<svg viewBox="0 0 640 150" role="img" aria-label="70 percent"><g>' +
    (function () { var s = ""; for (var i = 0; i < 10; i++) { s += '<rect x="' + (30 + i * 58) + '" y="30" width="48" height="70" rx="8" fill="' + (i < 7 ? "#D55E00" : "#009E73") + '" opacity=".85"/>'; } return s; })() +
    '</g><text x="220" y="130" text-anchor="middle" font-size="15" fill="#D55E00" font-weight="700">7 / 10 : échec</text><text x="525" y="130" text-anchor="middle" font-size="15" fill="#009E73" font-weight="700">3 / 10 : réussite</text></svg>';
  SHContent.page("conduite.m1.p02", {
    subtitle: L("Why a whole discipline was born, and what it consists of", "Pourquoi toute une discipline est née, et en quoi elle consiste", "علاش تولدت ميدان كامل، وشنوّة فيه"),
    blocks: [
      { t: "h2", text: L("1. Why change management? Four facts", "1. Pourquoi la conduite du changement ? Quatre constats", "1. علاش قيادة التغيير؟ أربعة ملاحظات") },
      SL("cours_intro_p09.webp", 9, "Introduction", L("Why change management: 70 percent failure, risk, resistance, a sought-after skill.", "Pourquoi la CC : 70 % d'échec, risque, résistance, compétence recherchée.", "علاش قيادة التغيير <bdi dir=\"ltr\">(conduite du changement)</bdi>: 70 بالمية فشل، خطر، مقاومة <bdi dir=\"ltr\">(résistance)</bdi>، كفاءة مطلوبة.")),
      { t: "svg", svg: svgFail, caption: L("On average, 7 change programmes out of 10 fail.", "En moyenne, 7 programmes de changement sur 10 échouent.", "في المعدّل، 7 برامج تغيير <bdi dir=\"ltr\">(programmes de changement)</bdi> من 10 يفشلو.") },
      { t: "list", ordered: true, items: [
        L("<b>70 percent</b> of change programmes in companies fail, on average.", "En moyenne, <b>70 %</b> des programmes de changement dans l'entreprise sont un échec.", "<b>70 بالمية</b> من برامج التغيير في الشركات تفشل في المعدّل."),
        L("Implementing a change carries a <b>risk</b>, the slide writes '= Danger'.", "La mise en place d'un changement comporte un <b>risque</b> = Danger.", "تطبيق تغيير <bdi dir=\"ltr\">(mise en place d'un changement)</bdi> فيه <b>خطر</b> <bdi dir=\"ltr\">(risque)</bdi>، السلايد تكتب '= Danger'."),
        L("<dfn data-g=\"resistance\">Resistance to change</dfn> is a <b>major cause of failure</b> of any kind of project.", "La <dfn data-g=\"resistance\">résistance au changement</dfn> est une <b>cause majeure d'échec</b> de toute forme de projet.", "<dfn data-g=\"resistance\">مقاومة التغيير</dfn> هي <b>سبب كبير للفشل</b> <bdi dir=\"ltr\">(cause majeure d'échec)</bdi> في أي نوع من المشاريع."),
        L("Managing change has become a <b>highly sought-after managerial skill</b>, so this course is also a career skill for an engineer.", "La gestion du changement est devenue une <b>compétence managériale très recherchée</b> : ce cours est aussi une compétence de carrière pour l'ingénieur.", "التصرّف في التغيير <bdi dir=\"ltr\">(gestion du changement)</bdi> ولّى <b>كفاءة إدارية <bdi dir=\"ltr\">(compétence managériale)</bdi> مطلوبة برشا</b>، يعني الكورس هذا زادة مهارة مهنية <bdi dir=\"ltr\">(compétence de carrière)</bdi> للمهندس.")
      ] },
      { t: "callout", kind: "tip", label: L("Intuition", "Intuition", "باش تفهم"), title: L("The bridge and the traffic", "Le pont et la circulation", "القنطرة والكياسات"),
        text: L("Building a new bridge is the technical project. If drivers do not trust it, do not know the new road, or keep their old habits, the bridge stays empty and the project 'fails' even though the bridge is perfect. Change management is everything that makes people actually cross the bridge.",
          "Construire un nouveau pont, c'est le projet technique. Si les conducteurs n'ont pas confiance, ne connaissent pas la nouvelle route ou gardent leurs habitudes, le pont reste vide et le projet « échoue » alors que le pont est parfait. La conduite du changement, c'est tout ce qui fait que les gens traversent vraiment le pont.",
          "تبني قنطرة جديدة هذا المشروع التقني <bdi dir=\"ltr\">(projet technique)</bdi>. إذا السوّاقة ما يثقوش فيها، ما يعرفوش الثنية الجديدة، ولّا يقعدو على عاداتهم، القنطرة تقعد فارغة والمشروع 'يفشل' مع إلّي القنطرة كاملة. قيادة التغيير <bdi dir=\"ltr\">(conduite du changement)</bdi> هي كل شي يخلّي الناس يتعدّاو فعلا على القنطرة.") },
      { t: "h2", text: L("2. Definition and short history", "2. Définition et bref historique", "2. التعريف وتاريخ قصير") },
      SL("cours_intro_p10.webp", 10, "Introduction", L("What is change management: born in the 1990s with large IT projects.", "Qu'est-ce que la CC : apparue dans les années 90 avec les grands projets informatiques.", "شنوّة قيادة التغيير <bdi dir=\"ltr\">(conduite du changement)</bdi>: ظهرت في التسعينات مع المشاريع الإعلامية <bdi dir=\"ltr\">(grands projets informatiques)</bdi> الكبار.")),
      { t: "steps", items: [
        { text: L("<b>1990s</b>: a management technique appears with large IT projects, to make sure new information systems are actually used well.", "<b>Années 90</b> : une technique de gestion apparaît avec les grands projets informatiques, pour une bonne utilisation des nouveaux SI.", "<b>التسعينات</b>: تقنية تسيير <bdi dir=\"ltr\">(technique de gestion)</bdi> تظهر مع المشاريع الإعلامية الكبار باش الأنظمة الجديدة <bdi dir=\"ltr\">(nouveaux SI)</bdi> تتستعمل كيف ما لازم.") },
        { text: L("<b>At first</b>, the name covered only <b>communication and training</b>.", "<b>Au début</b>, l'appellation regroupait uniquement la <b>communication et la formation</b>.", "<b>في الأوّل</b>، الاسم كان يشمل كان <b>التواصل <bdi dir=\"ltr\">(communication)</bdi> والتكوين</b> <bdi dir=\"ltr\">(formation)</bdi>.") },
        { text: L("<b>Core idea</b>: getting employees who often did not choose them to accept prescriptions they have no power to modify.", "<b>Idée centrale</b> : faire accepter à des collaborateurs qui ne les ont souvent pas choisies des prescriptions pour lesquelles ils n'ont pas de pouvoir de modification.", "<b>الفكرة الأساسية</b>: نخلّيو الخدّامة <bdi dir=\"ltr\">(collaborateurs)</bdi> يقبلو قرارات <bdi dir=\"ltr\">(prescriptions)</bdi> عادة ما اختاروهاش وما عندهمش سلطة باش يبدّلوها <bdi dir=\"ltr\">(pouvoir de modification)</bdi>.") },
        { text: L("<b>Today</b>: change management has become one of the key factors of companies' transformation strategies.", "<b>Aujourd'hui</b> : la CC devient un des facteurs clés des stratégies de transformation des entreprises.", "<b>اليوم</b>: قيادة التغيير <bdi dir=\"ltr\">(conduite du changement)</bdi> ولّات من العوامل المفتاح <bdi dir=\"ltr\">(facteurs clés)</bdi> في استراتيجيات تحوّل <bdi dir=\"ltr\">(stratégies de transformation)</bdi> الشركات.") }
      ] },
      { t: "callout", kind: "tip", title: L("Learn the key sentence", "La phrase clé à retenir", "الجملة المفتاح"),
        text: L("« La conduite du changement consiste, en premier lieu, à faire accepter à des collaborateurs qui ne les ont souvent pas choisies, des prescriptions pour lesquelles ils n'ont pas de pouvoir de modification. » Notice the honesty of this definition: people did not choose the change and cannot modify it. That is precisely why acceptance must be built, not assumed.",
          "« La conduite du changement consiste, en premier lieu, à faire accepter à des collaborateurs qui ne les ont souvent pas choisies, des prescriptions pour lesquelles ils n'ont pas de pouvoir de modification. » Remarquez l'honnêteté de cette définition : les personnes n'ont pas choisi le changement et ne peuvent pas le modifier. C'est précisément pour cela que l'acceptation doit être construite, pas supposée.",
          "« La conduite du changement consiste, en premier lieu, à faire accepter à des collaborateurs qui ne les ont souvent pas choisies, des prescriptions pour lesquelles ils n'ont pas de pouvoir de modification. » لاحظ الصراحة متاع التعريف: الناس ما اختاروش التغيير وما ينجموش يبدّلوه. هاذاكا بالضبط علاش القبول <bdi dir=\"ltr\">(acceptation)</bdi> لازم يتبنى، موش نفترضوه.") },
      { t: "p", text: L("Going deeper: the conclusion of the chapter (slide 17) completes the definition. The change management 'dispositif' aims to <b>frame the scope</b> concerned, to <b>deploy communication, training and support actions</b>, and to <b>measure the change continuously</b>. Keep these four verbs: frame, communicate, train/support, measure.",
        "Plus loin : la conclusion du chapitre (diapositive 17) complète la définition. Le dispositif de conduite du changement vise à <b>réaliser un cadrage du périmètre</b> concerné, à <b>déployer des actions de communication, de formation et d'accompagnement</b>, et à <b>mesurer en permanence</b> la réalisation du changement. Retenez ces quatre verbes : cadrer, communiquer, former/accompagner, mesurer.",
        "نتعمّقو: الخاتمة متاع الفصل (السلايد 17) تكمّل التعريف. الجهاز <bdi dir=\"ltr\">(dispositif)</bdi> متاع قيادة التغيير يهدف باش <b>يأطّر المجال</b> <bdi dir=\"ltr\">(réaliser un cadrage du périmètre)</bdi> المعني، <b>يطلق أعمال تواصل <bdi dir=\"ltr\">(actions de communication)</bdi> وتكوين <bdi dir=\"ltr\">(formation)</bdi> ومرافقة</b> <bdi dir=\"ltr\">(accompagnement)</bdi>، و <b>يقيس التغيير ديما</b>. احفظ الأربعة أفعال: نأطّرو، نتواصلو، نكوّنو/نرافقو، نقيسو.") },
      { t: "callout", kind: "example", title: L("Worked case: from 'communication and training' to a full dispositif", "Cas résolu : de « communication et formation » à un dispositif complet", "حالة محلولة: من 'تواصل وتكوين' لجهاز كامل"),
        text: L("A Tunisian university hospital installs a new pharmacy stock system. 1990s-style approach: one email + one training day. Modern approach: frame (which wards, which roles, what changes for nurses at night), communicate (why: stock-outs of insulin last year), train and support (super-users on each floor, hotline the first month), measure (stock-outs per week, % of orders through the system, nurses' satisfaction). The second approach is what an exam answer must show.",
          "Un CHU tunisien installe un nouveau système de stock pharmacie. Approche « années 90 » : un e-mail + une journée de formation. Approche moderne : cadrer (quels services, quels rôles, qu'est-ce qui change pour les infirmiers de nuit), communiquer (pourquoi : ruptures d'insuline l'an dernier), former et accompagner (super-utilisateurs à chaque étage, assistance le premier mois), mesurer (ruptures par semaine, % de commandes par le système, satisfaction des infirmiers). C'est la seconde approche qu'une copie doit montrer.",
          "سبيطار جامعي في تونس يركّب سيستام جديد لمخزون الصيدلية <bdi dir=\"ltr\">(nouveau système de stock pharmacie)</bdi>. الطريقة القديمة: إيميل واحد ونهار تكوين. الطريقة الحديثة: نأطّرو (أنهو الأقسام، أنهو الأدوار، شنوّة يتبدّل للفرملية في الليل)، نتواصلو (علاش: الأنسولين خلص العام اللي فات)، نكوّنو ونرافقو (مستعملين خبراء <bdi dir=\"ltr\">(super-utilisateurs)</bdi> في كل طابق، مساعدة أوّل شهر)، نقيسو (قدّاش مرّة يخلص المخزون في الجمعة، نسبة الطلبيات بالسيستام، رضا الفرملية <bdi dir=\"ltr\">(satisfaction des infirmiers)</bdi>). الطريقة الثانية هي اللي لازم تبان في ورقة الامتحان.") },
      { t: "quiz", title: CHK, items: [
        { q: L("When did change management appear, and with what?", "Quand la CC est-elle apparue, et avec quoi ?", "وقتاش ظهرت قيادة التغيير ومع شنوّة؟"),
          options: [L("In the 1990s, with large IT projects", "Dans les années 90, avec les grands projets informatiques", "في التسعينات مع المشاريع الإعلامية الكبار"), L("In the 1950s, with assembly lines", "Dans les années 50, avec le travail à la chaîne", "في الخمسينات مع خطوط الإنتاج"), L("In the 2010s, with social networks", "Dans les années 2010, avec les réseaux sociaux", "في 2010 مع الشبكات الاجتماعية")], answer: 0,
          why: [L("Correct, slide 10.", "Exact, diapositive 10.", "صحيح، السلايد 10."), L("Lewin worked in the 1940s-50s, but the term CC is tied to 1990s IT projects.", "Lewin a travaillé dans les années 40-50, mais le terme CC est lié aux projets informatiques des années 90.", "لوين خدم في الأربعينات والخمسينات، أما المصطلح مربوط بمشاريع التسعينات."), L("Too late.", "Trop tard.", "متأخّر برشا.")],
          explain: L("1990s, IT projects, to make new IS well used.", "Années 90, projets informatiques, pour une bonne utilisation des SI.", "التسعينات، مشاريع إعلامية، باش الأنظمة تتستعمل كيف لازم.") },
        { q: L("At the beginning, the label 'conduite du changement' covered...", "Au début, l'appellation « conduite du changement » regroupait...", "في الأوّل، اسم 'قيادة التغيير' كان يشمل..."),
          options: [L("communication and training only", "uniquement la communication et la formation", "التواصل والتكوين برك"), L("only the choice of software", "seulement le choix du logiciel", "اختيار اللوجيسيال برك"), L("only staff reduction plans", "seulement les plans de réduction d'effectifs", "مخططات تنقيص الخدّامة برك")], answer: 0,
          why: [L("Yes.", "Oui.", "إيه."), L("Choosing software is the IT project itself.", "Choisir le logiciel, c'est le projet informatique lui-même.", "اختيار اللوجيسيال هو المشروع الإعلامي بيدّو."), L("Not in the slide.", "Pas dans la diapositive.", "موش في السلايد.")],
          explain: L("Communication + training, later extended.", "Communication + formation, élargies ensuite.", "تواصل وتكوين، ومن بعد توسّعت.") },
        { type: "tf", q: L("According to the course, resistance to change is a major cause of failure of any project.", "Selon le cours, la résistance au changement est une cause majeure d'échec de tout projet.", "حسب الكورس، مقاومة التغيير سبب كبير لفشل أي مشروع."), answer: true,
          explain: L("True, slide 9.", "Vrai, diapositive 9.", "صحيح، السلايد 9.") }
      ] }
    ]
  });

  /* ---------------- p03 lesson: actors, zones, manager ---------------- */
  var svg3 = '<svg viewBox="0 0 640 230" role="img" aria-label="three points">' +
    '<g font-size="14" text-anchor="middle"><rect x="20" y="20" width="190" height="190" rx="14" fill="#0072B2" opacity=".9"/><text x="115" y="50" fill="#fff" font-weight="700">STRUCTURE</text><text x="115" y="90" fill="#fff">relation d\'autorité</text><text x="115" y="115" fill="#fff">refonte de postes</text><text x="115" y="140" fill="#fff">coordination</text>' +
    '<rect x="225" y="20" width="190" height="190" rx="14" fill="#E69F00" opacity=".9"/><text x="320" y="50" fill="#fff" font-weight="700">TECHNOLOGIE</text><text x="320" y="90" fill="#fff">processus de travail</text><text x="320" y="115" fill="#fff">méthodes de travail</text><text x="320" y="140" fill="#fff">équipement</text>' +
    '<rect x="430" y="20" width="190" height="190" rx="14" fill="#009E73" opacity=".9"/><text x="525" y="50" fill="#fff" font-weight="700">PERSONNEL</text><text x="525" y="90" fill="#fff">attitudes</text><text x="525" y="115" fill="#fff">attentes</text><text x="525" y="140" fill="#fff">perceptions</text><text x="525" y="165" fill="#fff">comportements</text></g></svg>';
  SHContent.page("conduite.m1.p03", {
    subtitle: L("'What do I lose, what do I gain?': the question behind every reaction", "« Qu'est-ce que j'ai à perdre, à gagner ? » : la question derrière chaque réaction", "'شنوّة باش نخسر، شنوّة باش نربح؟': السؤال اللي ورا كل ردّة فعل <bdi dir=\"ltr\">(réaction)</bdi>"),
    blocks: [
      { t: "h2", text: L("1. The actors and their uncertainty zones", "1. Les acteurs et leurs zones d'incertitude", "1. الفاعلين ومناطق الشكّ متاعهم") },
      SL("cours_intro_p11.webp", 11, "Introduction", L("The actors of change management and the 'zones d'incertitude'.", "Les acteurs de la conduite du changement et les « zones d'incertitude ».", "فاعلين <bdi dir=\"ltr\">(acteurs)</bdi> قيادة التغيير و'مناطق الشكّ <bdi dir=\"ltr\">(zones d'incertitude)</bdi>'.")),
      { t: "p", text: L("Simple version: every person affected by a change asks two questions in their head: <b>'What do I have to lose? What do I have to gain?'</b> As long as they do not have a clear answer, they are in an <dfn data-g=\"zone_incert\">uncertainty zone</dfn>, and in uncertainty, people protect themselves.",
        "Version simple : chaque personne concernée par un changement se pose deux questions : <b>« Qu'est-ce que j'ai à perdre ? Qu'est-ce que j'ai à gagner ? »</b> Tant qu'elle n'a pas de réponse claire, elle est dans une <dfn data-g=\"zone_incert\">zone d'incertitude</dfn>, et dans l'incertitude, on se protège.",
        "النسخة الساهلة: كل واحد يمسّو التغيير يسأل روحو زوز أسئلة: <b>'شنوّة باش نخسر؟ شنوّة باش نربح؟'</b> ما دام ما عندوش جواب واضح، راهو في <dfn data-g=\"zone_incert\">منطقة شكّ</dfn>، وفي الشكّ الإنسان يحمي روحو.") },
      { t: "p", text: L("Deeper version: the course says these actors develop <b>strategic actions</b> to answer the question. This vocabulary comes from the sociology of organisations (Crozier and Friedberg): an actor who controls a zone of uncertainty (information only he has, a skill nobody else masters) has power. A change that removes that zone threatens his power, so he will act strategically: delay, negotiate, ally with others. The workshop chief with the secret paper notebook (module 0) is exactly this.",
        "Version approfondie : le cours dit que ces acteurs développent des <b>actions stratégiques</b> pour répondre à la question. Ce vocabulaire vient de la sociologie des organisations (Crozier et Friedberg) : un acteur qui maîtrise une zone d'incertitude (une information que lui seul a, une compétence que personne d'autre ne maîtrise) détient du pouvoir. Un changement qui supprime cette zone menace son pouvoir : il agira stratégiquement (retarder, négocier, s'allier). Le chef d'atelier au cahier secret (module 0), c'est exactement cela.",
        "النسخة المعمّقة: الكورس يقول إلّي الفاعلين هاذوما يعملو <b>أفعال استراتيجية</b> <bdi dir=\"ltr\">(actions stratégiques)</bdi> باش يجاوبو على السؤال. المفردات هاذي جاية من علم اجتماع المنظّمات (كروزيي وفريدبرغ): الفاعل <bdi dir=\"ltr\">(acteur)</bdi> اللي يتحكّم في منطقة شكّ (معلومة عندو هو برك، مهارة حتّى حدّ ما يعرفها) عندو سلطة <bdi dir=\"ltr\">(pouvoir)</bdi>. تغيير ينحّي المنطقة هاذي يهدّد السلطة متاعو، ياخي يتصرّف باستراتيجية: يأخّر، يتفاوض، يتحالف. الشاف متاع الورشة بالكرّاس المخبّي (الموديل 0) هو هذا بالضبط.") },
      { t: "callout", kind: "tip", title: L("The manager's job in one sentence", "Le rôle du management en une phrase", "دور الإدارة في جملة"),
        text: L("« Le management est là pour réduire ces zones afin de favoriser la mobilisation des acteurs. » And: « Manager le changement c'est accepter de passer d'une situation d'équilibre à une autre, en sachant gérer les phases de transition riches en incertitudes. »",
          "« Le management est là pour réduire ces zones afin de favoriser la mobilisation des acteurs dans la mise en place du changement. » Et : « Manager le changement c'est accepter de passer d'une situation d'équilibre à une autre, en sachant gérer les phases de transition riches en incertitudes. »",
          "« Le management est là pour réduire ces zones afin de favoriser la mobilisation des acteurs. » و: « Manager le changement c'est accepter de passer d'une situation d'équilibre à une autre, en sachant gérer les phases de transition riches en incertitudes. » يعني المدير ينقّص الشكّ باش الناس تتحرّك.") },
      { t: "h2", text: L("2. The manager's role: explain and convince", "2. Le rôle du manager : expliquer et convaincre", "2. دور المدير: يفسّر ويقنع") },
      SL("cours_intro_p12.webp", 12, "Introduction", L("The manager accompanies the change: 'Expliquer' and 'convaincre', five concrete tasks.", "Le manager accompagne le changement : « Expliquer » et « convaincre », cinq tâches concrètes.", "المدير يرافق التغيير: يفسّر ويقنع، خمسة مهام.")),
      { t: "p", text: L("Middle and front-line managers are responsible for <b>informing and training</b> the employees affected by the transformations, of which they are the guarantors. Their two verbs are <b>expliquer</b> and <b>convaincre</b>. To reduce resistance and anchor the change in reality, the manager must:",
        "L'encadrement est responsable de la <b>formation et de l'information</b> des salariés concernés par les transformations, dont il est garant. Ses deux verbes : <b>expliquer</b> et <b>convaincre</b>. Pour atténuer les résistances et ancrer les transformations dans la réalité, le manager doit :",
        "الإطارات <bdi dir=\"ltr\">(L'encadrement)</bdi> مسؤولين على <b>تكوين وإعلام</b> الخدّامة اللي يمسّهم التحوّل، وهوما الضامنين متاعو. الفعلين متاعهم: <b>يفسّر</b> و <b>يقنع</b>. باش ينقّص المقاومة <bdi dir=\"ltr\">(résistances)</bdi> ويرسّخ التغيير في الواقع، المدير لازم:") },
      { t: "table", head: [L("Task (slide 12)", "Tâche (diapositive 12)", "المهمّة (السلايد 12)"), L("In practice", "En pratique", "في الواقع")], rows: [
        [L("Develop the argumentation: why it is necessary to change", "Développer l'argumentation pour expliquer pourquoi il est nécessaire de changer", "يبني الحجج: علاش لازم نبدّلو"), L("figures, client feedback, what happens if we do nothing", "chiffres, retours clients, ce qui arrive si on ne fait rien", "أرقام، آراء الحرفاء، شنوّة يصير إذا ما عملنا شي")],
        [L("Map the expectations and skills of impacted teams", "Faire une cartographie des attentes et des compétences des équipes impactées", "يعمل خريطة للتطلّعات والكفاءات متاع الفرق المعنية"), L("who needs what training, who fears what", "qui a besoin de quelle formation, qui craint quoi", "شكون يستحقّ أنهو تكوين، شكون خايف من شنوّة")],
        [L("Have a medium and long-term vision of planning and production", "Avoir une vision à moyen et long terme sur les plannings et la production", "عندو رؤية على المدى المتوسّط والطويل للتخطيط والإنتاج"), L("do not launch training in the peak season", "ne pas lancer la formation en pleine saison haute", "ما يبداش التكوين في عزّ الموسم")],
        [L("Communicate the vision to encourage buy-in", "Communiquer la vision du changement pour favoriser l'adhésion", "يوصل رؤية التغيير باش الناس تنخرط"), L("a simple image of 'after', repeated", "une image simple de « l'après », répétée", "صورة ساهلة على 'بعد'، يعاودها")],
        [L("Treat resistances one by one to defuse obstacles", "Traiter les résistances indépendamment les unes des autres pour désamorcer les obstacles", "يعالج كل مقاومة وحدها باش يفكّك العوائق"), L("a fear of losing a job is not answered like a fear of a hard tool", "une peur de perdre son poste ne se traite pas comme une peur d'un outil complexe", "الخوف من خسارة الخدمة ما يتعالجش كيف الخوف من أداة صعيبة")]
      ] },
      {
 "t": "svg",
 "svg": {
  "en": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 320\" role=\"img\" aria-label=\"One answer per resistance\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"320\" rx=\"14\" fill=\"#F7F9FC\"/><text x=\"170\" y=\"38\" font-size=\"20\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">the resistance</text><text x=\"610\" y=\"38\" font-size=\"20\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">its own answer</text><rect x=\"30\" y=\"62\" width=\"290\" height=\"62\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"175\" y=\"99.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">I may lose my job</text><line x1=\"330\" y1=\"93\" x2=\"431\" y2=\"93\" stroke=\"#D55E00\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"450,93 431,103.5 431,82.5\" fill=\"#D55E00\"/><rect x=\"460\" y=\"62\" width=\"310\" height=\"62\" rx=\"10\" fill=\"#D55E00\"/><text x=\"615\" y=\"99.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">talk about the future position</text><rect x=\"30\" y=\"146\" width=\"290\" height=\"62\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><text x=\"175\" y=\"183.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">the tool looks complex</text><line x1=\"330\" y1=\"177\" x2=\"431\" y2=\"177\" stroke=\"#0072B2\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"450,177 431,187.5 431,166.5\" fill=\"#0072B2\"/><rect x=\"460\" y=\"146\" width=\"310\" height=\"62\" rx=\"10\" fill=\"#0072B2\"/><text x=\"615\" y=\"183.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">training and practice time</text><rect x=\"30\" y=\"230\" width=\"290\" height=\"62\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#7A5200\" stroke-width=\"2.5\"/><text x=\"175\" y=\"267.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">I have no time for it</text><line x1=\"330\" y1=\"261\" x2=\"431\" y2=\"261\" stroke=\"#7A5200\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"450,261 431,271.5 431,250.5\" fill=\"#7A5200\"/><rect x=\"460\" y=\"230\" width=\"310\" height=\"62\" rx=\"10\" fill=\"#7A5200\"/><text x=\"615\" y=\"267.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">adjust the schedule</text></svg>",
  "fr": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 320\" role=\"img\" aria-label=\"Une réponse par résistance\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"320\" rx=\"14\" fill=\"#F7F9FC\"/><text x=\"170\" y=\"38\" font-size=\"20\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">la résistance</text><text x=\"610\" y=\"38\" font-size=\"20\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">sa réponse propre</text><rect x=\"30\" y=\"62\" width=\"290\" height=\"62\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"175\" y=\"99.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">je peux perdre mon poste</text><line x1=\"330\" y1=\"93\" x2=\"431\" y2=\"93\" stroke=\"#D55E00\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"450,93 431,103.5 431,82.5\" fill=\"#D55E00\"/><rect x=\"460\" y=\"62\" width=\"310\" height=\"62\" rx=\"10\" fill=\"#D55E00\"/><text x=\"615\" y=\"99.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">parler du poste futur</text><rect x=\"30\" y=\"146\" width=\"290\" height=\"62\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><text x=\"175\" y=\"183.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">l'outil paraît complexe</text><line x1=\"330\" y1=\"177\" x2=\"431\" y2=\"177\" stroke=\"#0072B2\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"450,177 431,187.5 431,166.5\" fill=\"#0072B2\"/><rect x=\"460\" y=\"146\" width=\"310\" height=\"62\" rx=\"10\" fill=\"#0072B2\"/><text x=\"615\" y=\"183.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">formation et temps d'essai</text><rect x=\"30\" y=\"230\" width=\"290\" height=\"62\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#7A5200\" stroke-width=\"2.5\"/><text x=\"175\" y=\"267.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">je n'ai pas le temps</text><line x1=\"330\" y1=\"261\" x2=\"431\" y2=\"261\" stroke=\"#7A5200\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"450,261 431,271.5 431,250.5\" fill=\"#7A5200\"/><rect x=\"460\" y=\"230\" width=\"310\" height=\"62\" rx=\"10\" fill=\"#7A5200\"/><text x=\"615\" y=\"267.3\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">adapter le planning</text></svg>",
  "aeb": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 320\" role=\"img\" aria-label=\"جواب لكل مقاومة\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"320\" rx=\"14\" fill=\"#F7F9FC\"/><text x=\"170\" y=\"38\" font-size=\"20\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">المقاومة</text><text x=\"610\" y=\"38\" font-size=\"20\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">الجواب متاعها</text><rect x=\"30\" y=\"62\" width=\"290\" height=\"62\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#D55E00\" stroke-width=\"2.5\"/><text x=\"175\" y=\"99.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">ننجم نخسر خدمتي</text><line x1=\"330\" y1=\"93\" x2=\"431\" y2=\"93\" stroke=\"#D55E00\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"450,93 431,103.5 431,82.5\" fill=\"#D55E00\"/><rect x=\"460\" y=\"62\" width=\"310\" height=\"62\" rx=\"10\" fill=\"#D55E00\"/><text x=\"615\" y=\"99.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">نحكيو على البلاصة الجديدة</text><rect x=\"30\" y=\"146\" width=\"290\" height=\"62\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#0072B2\" stroke-width=\"2.5\"/><text x=\"175\" y=\"183.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">الأداة تظهر صعيبة</text><line x1=\"330\" y1=\"177\" x2=\"431\" y2=\"177\" stroke=\"#0072B2\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"450,177 431,187.5 431,166.5\" fill=\"#0072B2\"/><rect x=\"460\" y=\"146\" width=\"310\" height=\"62\" rx=\"10\" fill=\"#0072B2\"/><text x=\"615\" y=\"183.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">تكوين ووقت للتجربة</text><rect x=\"30\" y=\"230\" width=\"290\" height=\"62\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#7A5200\" stroke-width=\"2.5\"/><text x=\"175\" y=\"267.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">ما عنديش وقت</text><line x1=\"330\" y1=\"261\" x2=\"431\" y2=\"261\" stroke=\"#7A5200\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"450,261 431,271.5 431,250.5\" fill=\"#7A5200\"/><rect x=\"460\" y=\"230\" width=\"310\" height=\"62\" rx=\"10\" fill=\"#7A5200\"/><text x=\"615\" y=\"267.3\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">نبدّلو البلانينغ</text></svg>"
 },
 "caption": {
  "en": "Treat resistances one by one: the fear of losing a job does not call for the same answer as the fear of a complex tool.",
  "fr": "Traiter les résistances une par une : la peur de perdre son poste n'appelle pas la même réponse que la peur d'un outil complexe.",
  "aeb": "كل مقاومة نعالجوها وحدها: الخوف على الخدمة ما عندوش نفس الجواب متاع الخوف من أداة صعيبة."
 }
},
      { t: "h2", text: L("3. Three change points for the manager", "3. Trois points de changement pour le manager", "3. ثلاثة نقاط تغيير للمدير") },
      SL("cours_intro_p13.webp", 13, "Introduction", L("Structure, technology, personnel.", "Structure, technologie, personnel.", "هيكلة <bdi dir=\"ltr\">(Structure)</bdi>، تكنولوجيا <bdi dir=\"ltr\">(technologie)</bdi>، أفراد <bdi dir=\"ltr\">(personnel)</bdi>.")),
      { t: "svg", svg: svg3, caption: L("The three levers the manager can act on, with their content.", "Les trois leviers sur lesquels le manager peut agir, avec leur contenu.", "الثلاثة روافع <bdi dir=\"ltr\">(leviers)</bdi> اللي المدير ينجم يخدم عليهم.") },
      { t: "callout", kind: "tip", label: L("Intuition", "Intuition", "باش تفهم"), title: L("Hardware, software, people", "Matériel, logiciel, humain", "الهيكل، الأدوات، البشر"),
        text: L("As a telecom engineer, map it like this: <b>structure</b> is the network topology (who reports to whom, how nodes coordinate), <b>technology</b> is the protocol stack and equipment (processes, methods, tools), <b>personnel</b> is the traffic itself, alive and unpredictable (attitudes, expectations, perceptions, behaviours). Upgrading equipment without considering the traffic creates congestion.",
          "En ingénieur télécom, voyez-le ainsi : la <b>structure</b> est la topologie du réseau (qui dépend de qui, comment les nœuds se coordonnent), la <b>technologie</b> est la pile protocolaire et l'équipement (processus, méthodes, outils), le <b>personnel</b> est le trafic lui-même, vivant et imprévisible (attitudes, attentes, perceptions, comportements). Mettre à jour l'équipement sans penser au trafic crée de la congestion.",
          "كمهندس اتصالات، شوفها هكّا: <b>الهيكلة</b> <bdi dir=\"ltr\">(structure)</bdi> هي طوبولوجيا الشبكة (شكون يتبع شكون، كيفاش العُقد تتنسّق)، <b>التكنولوجيا</b> <bdi dir=\"ltr\">(technologie)</bdi> هي البروتوكولات والمعدّات، <b>الأفراد</b> <bdi dir=\"ltr\">(personnel)</bdi> هوما الترافيك بيدّو، حيّ وما تنجمش تتوقّعو. تبدّل المعدّات بلا ما تحسب للترافيك يعمل زحمة <bdi dir=\"ltr\">(congestion)</bdi>.") },
      { t: "quiz", title: CHK, items: [
        { q: L("'Attitudes, expectations, perceptions, behaviours' belong to which change point?", "« Attitudes, attentes, perceptions, comportements » relèvent de quel point de changement ?", "'المواقف، التطلّعات، الإدراك، السلوك' يرجعو لأنهو نقطة تغيير؟"),
          options: [L("personnel", "personnel", "الأفراد"), L("structure", "structure", "الهيكلة"), L("technology", "technologie", "التكنولوجيا")], answer: 0,
          why: [L("Correct.", "Exact.", "صحيح."), L("Structure = authority, job redesign, coordination.", "Structure = autorité, refonte de postes, coordination.", "الهيكلة = سلطة، إعادة تصميم المناصب، تنسيق."), L("Technology = processes, methods, equipment.", "Technologie = processus, méthodes, équipement.", "التكنولوجيا = إجراءات، طرق، معدّات.")],
          explain: L("Personnel = the human side.", "Personnel = le côté humain.", "الأفراد = الجانب البشري.") },
        { q: L("What do uncertainty zones come from?", "D'où viennent les zones d'incertitude ?", "منين تجي مناطق الشكّ؟"),
          options: [L("Actors asking what they will lose or gain", "Des acteurs qui se demandent ce qu'ils ont à perdre ou à gagner", "من الفاعلين اللي يسألو شنوّة باش يخسرو ولّا يربحو"), L("Bugs in the new software", "Des bugs du nouveau logiciel", "من البوغ في اللوجيسيال الجديد"), L("The company's financial statements", "Des états financiers de l'entreprise", "من الحسابات المالية")], answer: 0,
          why: [L("Yes, slide 11.", "Oui, diapositive 11.", "إيه، السلايد 11."), L("Technical problems can add uncertainty, but the concept is about actors.", "Les problèmes techniques peuvent en ajouter, mais le concept concerne les acteurs.", "المشاكل التقنية تنجم تزيد، أما المفهوم يخصّ الفاعلين."), L("Unrelated.", "Sans rapport.", "ما عندهاش علاقة.")],
          explain: L("Management must reduce these zones.", "Le management doit réduire ces zones.", "الإدارة لازم تنقّص المناطق هاذي.") },
        { q: L("Which two verbs summarise the manager's role in accompanying change?", "Quels deux verbes résument le rôle du manager dans l'accompagnement ?", "شنوّة الفعلين اللي يلخّصو دور المدير في المرافقة؟"),
          options: [L("explain and convince", "expliquer et convaincre", "يفسّر ويقنع"), L("control and sanction", "contrôler et sanctionner", "يراقب ويعاقب"), L("delegate and wait", "déléguer et attendre", "يفوّض ويستنّى")], answer: 0,
          why: [L("Written in quotes on slide 12.", "Écrits entre guillemets sur la diapositive 12.", "مكتوبين بين ظفرين في السلايد 12."), L("Imposing increases resistance.", "Imposer augmente la résistance.", "الفرض يزيد المقاومة."), L("The manager must be active.", "Le manager doit être actif.", "المدير لازم يكون فاعل.")],
          explain: L("Expliquer, convaincre.", "Expliquer, convaincre.", "يفسّر، يقنع.") }
      ] }
    ]
  });

  /* ---------------- p04 lesson: objective, sub-objectives, failure ---------------- */
  var svgPyr = '<svg viewBox="0 0 640 240" role="img" aria-label="three sub objectives"><defs><marker id="ar1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#555"/></marker></defs>' +
    '<g font-size="15" text-anchor="middle" font-weight="700"><rect x="20" y="80" width="170" height="80" rx="14" fill="#56B4E9"/><text x="105" y="115" fill="#fff">ADHÉRER</text><text x="105" y="138" fill="#fff" font-size="12" font-weight="400">individus</text>' +
    '<rect x="235" y="80" width="170" height="80" rx="14" fill="#0072B2"/><text x="320" y="115" fill="#fff">TRANSFORMER</text><text x="320" y="138" fill="#fff" font-size="12" font-weight="400">groupe de personnes</text>' +
    '<rect x="450" y="80" width="170" height="80" rx="14" fill="#009E73"/><text x="535" y="115" fill="#fff">ÉVOLUER</text><text x="535" y="138" fill="#fff" font-size="12" font-weight="400">entreprise, moyen/long terme</text></g>' +
    '<g stroke="#555" stroke-width="3"><line x1="192" y1="120" x2="230" y2="120" marker-end="url(#ar1)"/><line x1="407" y1="120" x2="445" y2="120" marker-end="url(#ar1)"/></g>' +
    '<text x="320" y="200" text-anchor="middle" font-size="13" fill="#555">chaque niveau dépend du précédent</text></svg>';
  SHContent.page("conduite.m1.p04", {
    subtitle: L("What change management aims at, and the eight ways it usually fails", "Ce que vise la CC, et les huit façons dont elle échoue d'habitude", "شنوّة تهدف قيادة التغيير <bdi dir=\"ltr\">(conduite du changement)</bdi>، والثمنية طرق اللي عادة تفشل بيهم"),
    blocks: [
      { t: "h2", text: L("1. The main objective", "1. L'objectif principal", "1. الهدف الرئيسي") },
      SL("cours_intro_p14.webp", 14, "Introduction", L("Main objective of change management.", "Objectif principal de la conduite du changement.", "الهدف الرئيسي متاع قيادة التغيير <bdi dir=\"ltr\">(conduite du changement)</bdi>.")),
      { t: "callout", kind: "tip", title: L("Learn it", "À retenir", "احفظها"), text: L("« Préparer les salariés au changement pour que le <b>temps d'apprentissage</b> soit le plus <b>bref</b> possible et pour que les <b>effets</b> du changement se fassent ressentir le plus <b>tôt</b> possible. »", "« Préparer les salariés au changement pour que le <b>temps d'apprentissage</b> soit le plus <b>bref</b> possible et pour que les <b>effets</b> du changement se fassent ressentir le plus <b>tôt</b> possible. »", "« Préparer les salariés au changement pour que le <b>temps d'apprentissage</b> soit le plus <b>bref</b> possible et pour que les <b>effets</b> du changement se fassent ressentir le plus <b>tôt</b> possible. » يعني: نقصّرو وقت التعلّم ونقرّبو وقت النتائج.") },
      { t: "p", text: L("Two measurable ideas: shorten the learning time, and bring the benefits forward. In the curve explorer of module 2 you will see it visually: good accompaniment makes the dip shallower and shorter, and the curve climbs back earlier.",
        "Deux idées mesurables : raccourcir le temps d'apprentissage et avancer les bénéfices. Dans l'explorateur de courbe du module 2, vous le verrez visuellement : un bon accompagnement rend le creux moins profond et plus court, et la courbe remonte plus tôt.",
        "زوز أفكار تنجم تتقاس: نقصّرو وقت التعلّم <bdi dir=\"ltr\">(temps d'apprentissage)</bdi> ونقدّمو الفوايد. في المحاكي متاع المنحنى في الموديل 2 باش تشوفها بعينيك: المرافقة الباهية تخلّي القاع أقلّ عمق وأقصر، والمنحنى يطلع بكري.") },
      { t: "h2", text: L("2. Three sub-objectives in a chain", "2. Trois sous-objectifs en chaîne", "2. ثلاثة أهداف فرعية مربوطين") },
      SL("cours_intro_p15.webp", 15, "Introduction", L("ADHÉRER (individuals), TRANSFORMER (group), ÉVOLUER (company).", "ADHÉRER (individus), TRANSFORMER (groupe), ÉVOLUER (entreprise).", "الانخراط (الأفراد)، التحويل (المجموعة)، التطوّر (الشركة).")),
      { t: "svg", svg: svgPyr, caption: L("Buy-in leads to transformation, which leads to evolution.", "L'adhésion mène à la transformation, qui mène à l'évolution.", "الانخراط يوصّل للتحويل، والتحويل يوصّل للتطوّر.") },
      { t: "table", head: [L("Sub-objective", "Sous-objectif", "الهدف الفرعي"), L("Level", "Niveau", "المستوى"), L("What the slide says", "Ce que dit la diapositive", "شنوّة تقول السلايد")], rows: [
        [L("<dfn data-g=\"adhesion\">ADHÉRER</dfn>", "<dfn data-g=\"adhesion\">ADHÉRER</dfn>", "<dfn data-g=\"adhesion\">الانخراط</dfn>"), L("individuals", "individus", "الأفراد"), L("buy-in of the main actors: do not impose but explain, communicate, train and support", "l'adhésion des principaux acteurs : ne pas imposer mais expliquer, communiquer, former et accompagner", "انخراط الفاعلين الرئيسيين: ما نفرضوش، نفسّرو، نتواصلو، نكوّنو ونرافقو")],
        [L("TRANSFORMER", "TRANSFORMER", "التحويل"), L("group of people", "groupe de personnes", "مجموعة ناس"), L("depends on the first: when individuals adhere, they get into production mode, build diagnostics of the existing, imagine solutions, set up innovative practices", "dépend du premier : quand les individus adhèrent, ils se mettent en situation de production, bâtissent des diagnostics de l'existant, envisagent des solutions et mettent en place des pratiques innovantes", "يتبع الأوّل: كي الأفراد ينخرطو، يدخلو في الإنتاج، يشخّصو الموجود، يقترحو حلول ويطبّقو ممارسات جديدة")],
        [L("ÉVOLUER", "ÉVOLUER", "التطوّر"), L("company", "entreprise", "الشركة"), L("medium and long-term consequence of transformation: a new way of working, and even of thinking", "conséquence à moyen et long terme de la transformation : une nouvelle manière de travailler et même de penser", "نتيجة على المدى المتوسّط والطويل: طريقة جديدة في الخدمة وحتّى في التفكير")]
      ] },
      { t: "callout", kind: "warning", title: L("Exam trap", "Piège d'examen", "فخّ الامتحان"), text: L("Do not mix the levels: ADHÉRER is individual, TRANSFORMER is collective (group), ÉVOLUER is organisational and long term. And the order is not optional: without buy-in, no real transformation.", "Ne mélangez pas les niveaux : ADHÉRER est individuel, TRANSFORMER est collectif (groupe), ÉVOLUER est organisationnel et à long terme. Et l'ordre n'est pas optionnel : sans adhésion, pas de vraie transformation.", "ما تخلطش المستويات: الانخراط فردي، التحويل جماعي، التطوّر متاع الشركة وعلى المدى الطويل. والترتيب موش اختياري: بلا انخراط ما فمّاش تحويل حقيقي.") },
      { t: "h2", text: L("3. Eight failure factors", "3. Huit facteurs d'échec", "3. ثمنية أسباب فشل") },
      SL("cours_intro_p16.webp", 16, "Introduction", L("Failure factors of a change project.", "Facteurs d'échec d'un projet de changement.", "أسباب فشل <bdi dir=\"ltr\">(Facteurs d'échec)</bdi> مشروع تغيير.")),
      { t: "table", head: [L("Failure factor", "Facteur d'échec", "سبب الفشل"), L("Antidote", "Antidote", "الدواء")], rows: [
        [L("Main actors do not adhere", "Non adhésion des principaux acteurs", "الفاعلين الرئيسيين ما انخرطوش"), L("involve them early, stakeholder map", "les impliquer tôt, carte des acteurs", "ندخّلوهم بكري، خريطة الفاعلين <bdi dir=\"ltr\">(carte des acteurs)</bdi>")],
        [L("Stakeholders do not understand what is expected", "Non compréhension de ce qui est attendu par les parties prenantes", "الأطراف <bdi dir=\"ltr\">(parties prenantes)</bdi> ما فهموش شنوّة مطلوب منهم"), L("clear messages, QQOQCP", "messages clairs, QQOQCP", "رسائل واضحة، " + B("QQOQCP"))],
        [L("Poorly formalised deliverables", "Mauvaise formalisation des livrables", "المخرجات <bdi dir=\"ltr\">(livrables)</bdi> موش مكتوبة كيف لازم"), L("written roles and deliverables per party", "rôles et livrables écrits pour chaque partie", "أدوار <bdi dir=\"ltr\">(rôles)</bdi> ومخرجات <bdi dir=\"ltr\">(livrables)</bdi> مكتوبة لكل طرف")],
        [L("Lack of information on how the project will be carried out", "Manque d'information sur les modalités de réalisation", "نقص معلومات على كيفاش باش يتنفّذ المشروع <bdi dir=\"ltr\">(modalités de réalisation)</bdi>"), L("communication plan with a calendar", "plan de communication avec calendrier", "مخطط تواصل <bdi dir=\"ltr\">(plan de communication)</bdi> بروزنامة <bdi dir=\"ltr\">(calendrier)</bdi>")],
        [L("Underestimating the inertia of structures", "Ne pas tenir compte de l'inertie des structures", "ما نحسبوش لجمود الهياكل <bdi dir=\"ltr\">(inertie des structures)</bdi>"), L("realistic timing, adapt procedures and structure", "calendrier réaliste, adapter procédures et structure", "وقت واقعي <bdi dir=\"ltr\">(calendrier réaliste)</bdi>، نأقلمو الإجراءات <bdi dir=\"ltr\">(procédures)</bdi> والهيكلة <bdi dir=\"ltr\">(structure)</bdi>")],
        [L("Not seeing problems and not solving them", "Ne pas voir les problèmes qui se posent et les résoudre", "ما نشوفوش المشاكل وما نحلّوهاش"), L("listening circles, feedback loops", "cercles d'écoute, retours terrain", "حلقات استماع <bdi dir=\"ltr\">(cercles d'écoute)</bdi>، ردود الميدان <bdi dir=\"ltr\">(retours terrain)</bdi>")],
        [L("Not taking time to train people", "Ne pas prendre le temps de former", "ما ناخذوش وقت للتكوين"), L("training plan on work time", "plan de formation sur le temps de travail", "مخطط تكوين <bdi dir=\"ltr\">(plan de formation)</bdi> في وقت الخدمة")],
        [L("No steering tools for understanding and acceptance", "Ne pas avoir d'outils de pilotage (compréhension, acceptation)", "ما فمّاش أدوات قيادة <bdi dir=\"ltr\">(outils de pilotage)</bdi> للفهم والقبول"), L("indicators: usage rate, surveys, incidents", "indicateurs : taux d'usage, enquêtes, incidents", "مؤشّرات <bdi dir=\"ltr\">(indicateurs)</bdi>: نسبة الاستعمال <bdi dir=\"ltr\">(taux d'usage)</bdi>، استبيانات <bdi dir=\"ltr\">(enquêtes)</bdi>، حوادث <bdi dir=\"ltr\">(incidents)</bdi>")]
      ] },
      { t: "h2", text: L("4. Conclusion of the chapter", "4. Conclusion du chapitre", "4. خاتمة الفصل") },
      SL("cours_intro_p17.webp", 17, "Introduction", L("Conclusion: leaving the existing for an uncertain future invites mistrust.", "Conclusion : délaisser un existant pour un avenir incertain invite à la méfiance.", "الخاتمة: تخلّي الموجود لمستقبل موش واضح يولّد الشكّ.")),
      { t: "p", text: L("Leaving what exists for an uncertain future invites <b>mistrust and resistance, in proportion to the perceived risk</b>. The key is the ability to build an approach and actions aiming at the <b>buy-in and participation</b> of the main actors. That approach, called change management, frames the scope, deploys communication, training and support, and measures the change continuously.",
        "Délaisser un existant pour un avenir incertain invite à la <b>méfiance et à la résistance selon le niveau de risque perçu</b>. La clé réside dans la capacité à construire une démarche et des actions visant l'<b>adhésion et la participation</b> des principaux acteurs. Ce dispositif, appelé conduite du changement, réalise un cadrage du périmètre, déploie communication, formation et accompagnement, et mesure en permanence la réalisation du changement.",
        "كي تخلّي الموجود لمستقبل موش واضح يولّد <b>الشكّ والمقاومة <bdi dir=\"ltr\">(résistance)</bdi> على قدّ الخطر اللي الناس يحسّو بيه</b>. المفتاح هو إنّك تبني منهجية وأفعال هدفها <b>الانخراط <bdi dir=\"ltr\">(adhésion)</bdi> والمشاركة</b> <bdi dir=\"ltr\">(participation)</bdi> متاع الفاعلين الرئيسيين. الجهاز هذا اسمو قيادة التغيير <bdi dir=\"ltr\">(conduite du changement)</bdi>: يأطّر المجال، يطلق التواصل والتكوين والمرافقة <bdi dir=\"ltr\">(accompagnement)</bdi>، ويقيس التغيير ديما.") },
      { t: "callout", kind: "example", title: L("Worked case: diagnose a failure", "Cas résolu : diagnostiquer un échec", "حالة محلولة: نشخّصو فشل"),
        text: L("An e-learning platform was imposed in a training centre in Sfax. Teachers received a login by email, no training, no timetable change. After a semester, 10 percent use it. Failure factors present: non-adhesion (not consulted), lack of information on the modalities, no training time, no steering tool (nobody measured usage before the end). Sub-objective missed: ADHÉRER, so TRANSFORMER and ÉVOLUER could not follow.",
          "Une plateforme d'e-learning a été imposée dans un centre de formation à Sfax. Les enseignants ont reçu un identifiant par e-mail, aucune formation, aucun aménagement d'emploi du temps. Après un semestre, 10 % l'utilisent. Facteurs d'échec présents : non-adhésion (pas consultés), manque d'information sur les modalités, pas de temps de formation, pas d'outil de pilotage (personne n'a mesuré l'usage avant la fin). Sous-objectif manqué : ADHÉRER, donc TRANSFORMER et ÉVOLUER n'ont pas pu suivre.",
          "منصّة تعليم عن بعد <bdi dir=\"ltr\">(plateforme d'e-learning)</bdi> تفرضت في مركز تكوين في صفاقس. الأساتذة وصلهم كود بالإيميل، بلا تكوين، بلا تبديل في التوقيت. بعد سداسي، 10 بالمية برك يستعملوها. أسباب الفشل: ما انخرطوش (ما تشاوروش)، نقص معلومات، ما فمّاش وقت تكوين، ما فمّاش أداة قيادة (حتّى حدّ ما قاس الاستعمال قبل الآخر). الهدف اللي فات: الانخراط، ياخي التحويل والتطوّر ما نجموش يجيو.") },
      { t: "quiz", title: CHK, items: [
        { q: L("Which sub-objective concerns the group of people?", "Quel sous-objectif concerne le groupe de personnes ?", "أنهو هدف فرعي يخصّ مجموعة الناس؟"),
          options: [L("TRANSFORMER", "TRANSFORMER", "التحويل"), L("ADHÉRER", "ADHÉRER", "الانخراط"), L("ÉVOLUER", "ÉVOLUER", "التطوّر")], answer: 0,
          why: [L("Yes.", "Oui.", "إيه."), L("ADHÉRER = individuals.", "ADHÉRER = individus.", "الانخراط = الأفراد."), L("ÉVOLUER = company.", "ÉVOLUER = entreprise.", "التطوّر = الشركة.")],
          explain: L("Individuals, group, company.", "Individus, groupe, entreprise.", "أفراد، مجموعة، شركة.") },
        { q: L("The main objective of change management is to make...", "L'objectif principal de la CC est de rendre...", "الهدف الرئيسي هو باش..."),
          options: [L("learning time as short as possible and effects felt as early as possible", "le temps d'apprentissage le plus bref possible et les effets ressentis le plus tôt possible", "وقت التعلّم أقصر ما يمكن والنتائج تبان أبكر ما يمكن"), L("the project as cheap as possible", "le projet le moins cher possible", "المشروع أرخص ما يمكن"), L("resistance disappear completely", "la résistance disparaître complètement", "المقاومة تتنحّى نهائيا")], answer: 0,
          why: [L("Exact wording of slide 14.", "Formulation de la diapositive 14.", "كلام السلايد 14."), L("Cost is a constraint, not the stated objective.", "Le coût est une contrainte, pas l'objectif.", "الكلفة قيد موش هدف."), L("Resistance is normal; we reduce it, we do not erase it.", "La résistance est normale ; on la réduit, on ne l'efface pas.", "المقاومة طبيعية؛ ننقّصوها موش نمحيوها.")],
          explain: L("Short learning, early effects.", "Apprentissage bref, effets précoces.", "تعلّم قصير، نتائج بكري.") },
        { type: "tf", q: L("'Not taking the time to train the people concerned' is one of the failure factors on slide 16.", "« Ne pas prendre le temps de former les personnes concernées » est un des facteurs d'échec de la diapositive 16.", "'ما ناخذوش وقت باش نكوّنو الناس' من أسباب الفشل في السلايد 16."), answer: true,
          explain: L("True.", "Vrai.", "صحيح.") }
      ] }
    ]
  });

  /* ---------------- p05 QCM ---------------- */
  function q(qq, opts, a, why, ex) { return { q: qq, options: opts, answer: a, why: why, explain: ex }; }
  SHContent.page("conduite.m1.p05", {
    subtitle: L("12 questions on stakes, actors and the manager", "12 questions sur les enjeux, les acteurs et le manager", "12 سؤال على الرهانات <bdi dir=\"ltr\">(enjeux)</bdi> والفاعلين <bdi dir=\"ltr\">(acteurs)</bdi> والمدير"),
    blocks: [{ t: "quiz", graded: true, title: L("QCM: stakes and actors", "QCM : enjeux et acteurs", "QCM: الرهانات والفاعلين"), items: [
      q(L("What share of change programmes fail on average, according to the course?", "Quelle part des programmes de changement échoue en moyenne selon le cours ?", "قدّاش من برامج التغيير تفشل في المعدّل حسب الكورس؟"), [L("70 %", "70 %", "70 بالمية"), L("30 %", "30 %", "30 بالمية"), L("50 %", "50 %", "50 بالمية"), L("90 %", "90 %", "90 بالمية")], 0,
        [L("Slide 9.", "Diapositive 9.", "السلايد 9."), L("That is roughly the success rate.", "C'est à peu près le taux de réussite.", "هاذي تقريبا نسبة النجاح."), L("Not the course figure.", "Pas le chiffre du cours.", "موش رقم الكورس."), L("Too high.", "Trop élevé.", "عالي برشا.")], L("70 percent fail.", "70 % échouent.", "70 بالمية تفشل.")),
      q(L("The resistance chapter adds: 70 percent of projects fail for lack of...", "Le chapitre résistances ajoute : 70 % des projets échouent faute de...", "فصل المقاومة يزيد: 70 بالمية من المشاريع تفشل بسبب نقص..."), [L("accompaniment", "accompagnement", "المرافقة"), L("budget", "budget", "الميزانية"), L("technology", "technologie", "التكنولوجيا")], 0,
        [L("Yes: the human factor.", "Oui : le facteur humain.", "إيه: العامل البشري."), L("Budget is not the cause cited.", "Le budget n'est pas la cause citée.", "الميزانية موش السبب المذكور."), L("The opposite: technology is rarely the cause.", "Au contraire : la technologie est rarement la cause.", "بالعكس: التكنولوجيا نادرا ما تكون السبب.")], L("Lack of accompaniment.", "Manque d'accompagnement.", "نقص المرافقة.")),
      q(L("Change management consists first in getting employees to accept prescriptions...", "La CC consiste d'abord à faire accepter des prescriptions...", "قيادة التغيير قبل كل شي هي باش الناس يقبلو قرارات..."), [L("they did not choose and cannot modify", "qu'ils n'ont pas choisies et ne peuvent pas modifier", "ما اختاروهاش وما ينجموش يبدّلوها"), L("they wrote themselves", "qu'ils ont rédigées eux-mêmes", "كتبوها هوما"), L("that are optional", "facultatives", "اختيارية")], 0,
        [L("Slide 10.", "Diapositive 10.", "السلايد 10."), L("Then acceptance would be easy.", "Alors l'acceptation serait facile.", "ساعتها القبول يكون ساهل."), L("They are prescriptions, not options.", "Ce sont des prescriptions, pas des options.", "هاذي قرارات موش اختيارات.")], L("No choice, no power to modify.", "Pas choisies, pas de pouvoir de modification.", "ما اختاروهاش وما عندهمش سلطة يبدّلوها.")),
      q(L("The 'zones d'incertitude' must be... by management.", "Les « zones d'incertitude » doivent être... par le management.", "مناطق الشكّ لازم الإدارة..."), [L("reduced", "réduites", "تنقّصها"), L("ignored", "ignorées", "تتجاهلها"), L("increased", "augmentées", "تزيدها")], 0,
        [L("To favour mobilisation.", "Pour favoriser la mobilisation.", "باش تحرّك الناس."), L("Ignoring them feeds rumours.", "Les ignorer nourrit les rumeurs.", "تجاهلها يكبّر الإشاعات."), L("More uncertainty means more resistance.", "Plus d'incertitude, plus de résistance.", "شكّ أكثر مقاومة أكثر.")], L("Reduce to mobilise.", "Réduire pour mobiliser.", "ننقّصو باش نحرّكو.")),
      q(L("Which is NOT one of the manager's tasks on slide 12?", "Laquelle n'est PAS une tâche du manager de la diapositive 12 ?", "أنهو موش من مهام المدير في السلايد 12؟"), [L("Impose the change without discussion to save time", "Imposer le changement sans discussion pour gagner du temps", "يفرض التغيير بلا نقاش باش يربح الوقت"), L("Map expectations and skills", "Cartographier attentes et compétences", "خريطة التطلّعات والكفاءات"), L("Communicate the vision", "Communiquer la vision", "يوصل الرؤية"), L("Treat resistances one by one", "Traiter les résistances une par une", "يعالج المقاومة وحدة بوحدة")], 0,
        [L("Correct: it contradicts 'expliquer et convaincre'.", "Exact : contraire à « expliquer et convaincre ».", "صحيح: عكس 'يفسّر ويقنع'."), L("It is a task.", "C'est une tâche.", "هاذي مهمّة."), L("It is a task.", "C'est une tâche.", "هاذي مهمّة."), L("It is a task.", "C'est une tâche.", "هاذي مهمّة.")], L("Five tasks: argue, map, vision, communicate, treat resistances.", "Cinq tâches : argumenter, cartographier, vision, communiquer, traiter les résistances.", "خمسة مهام.")),
      q(L("'Relation d'autorité, refonte de postes, coordination' is which change point?", "« Relation d'autorité, refonte de postes, coordination » : quel point ?", "'علاقة السلطة، إعادة تصميم المناصب، التنسيق' أنهو نقطة؟"), [L("structure", "structure", "الهيكلة"), L("technology", "technologie", "التكنولوجيا"), L("personnel", "personnel", "الأفراد")], 0,
        [L("Yes.", "Oui.", "إيه."), L("Technology = processes, methods, equipment.", "Technologie = processus, méthodes, équipement.", "التكنولوجيا = إجراءات وطرق ومعدّات."), L("Personnel = attitudes, perceptions...", "Personnel = attitudes, perceptions...", "الأفراد = مواقف وإدراك.")], L("Structure.", "Structure.", "الهيكلة.")),
      q(L("TRANSFORMER depends on...", "TRANSFORMER dépend de...", "التحويل يتبع..."), [L("ADHÉRER", "ADHÉRER", "الانخراط"), L("ÉVOLUER", "ÉVOLUER", "التطوّر"), L("nothing", "rien", "حتّى شي")], 0,
        [L("'Elle dépend du premier objectif'.", "« Elle dépend du premier objectif ».", "'تتبع الهدف الأوّل'."), L("ÉVOLUER is the consequence, not the condition.", "ÉVOLUER est la conséquence, pas la condition.", "التطوّر نتيجة موش شرط."), L("It is explicitly dependent.", "Elle est explicitement dépendante.", "مكتوب إلّي تتبع.")], L("Chain: adhere, transform, evolve.", "Chaîne : adhérer, transformer, évoluer.", "سلسلة: انخراط، تحويل، تطوّر.")),
      q(L("ÉVOLUER is described as a consequence...", "ÉVOLUER est décrit comme une conséquence...", "التطوّر موصوف كنتيجة..."), [L("in the medium and long term", "à moyen et long terme", "على المدى المتوسّط والطويل"), L("immediate", "immédiate", "فورية"), L("optional", "facultative", "اختيارية")], 0,
        [L("Yes.", "Oui.", "إيه."), L("No: it takes time.", "Non : cela prend du temps.", "لا: تاخذ وقت."), L("Not in the slide.", "Pas dans la diapositive.", "موش في السلايد.")], L("New way of working and thinking.", "Nouvelle manière de travailler et de penser.", "طريقة جديدة في الخدمة والتفكير.")),
      { type: "tf", q: L("According to the conclusion, mistrust grows with the level of perceived risk.", "Selon la conclusion, la méfiance augmente avec le niveau de risque perçu.", "حسب الخاتمة، الشكّ يكبر مع الخطر اللي الناس يحسّو بيه."), answer: true, explain: L("True: 'selon le niveau de risque perçu'.", "Vrai : « selon le niveau de risque perçu ».", "صحيح.") },
      q(L("Which pair is a failure factor?", "Lequel est un facteur d'échec ?", "أنهو سبب فشل؟"), [L("Not having steering tools for understanding and acceptance", "Ne pas avoir d'outils de pilotage en termes de compréhension et d'acceptation", "ما عندناش أدوات قيادة للفهم والقبول"), L("Training people on work time", "Former les personnes sur le temps de travail", "نكوّنو الناس في وقت الخدمة"), L("Communicating a calendar", "Communiquer un calendrier", "نعلنو روزنامة")], 0,
        [L("Slide 16.", "Diapositive 16.", "السلايد 16."), L("That is an antidote.", "C'est un antidote.", "هذا دواء."), L("That is an antidote.", "C'est un antidote.", "هذا دواء.")], L("Measure acceptance, not only deployment.", "Mesurer l'acceptation, pas seulement le déploiement.", "نقيسو القبول موش النشر برك.")),
      q(L("Managing change means accepting to go from one... to another.", "Manager le changement, c'est accepter de passer d'une situation d'... à une autre.", "التصرّف في التغيير يعني تقبل تتعدّى من ... لأخرى."), [L("equilibrium", "équilibre", "توازن"), L("crisis", "crise", "أزمة"), L("department", "service", "قسم")], 0,
        [L("Slide 11.", "Diapositive 11.", "السلايد 11."), L("Not the course wording.", "Pas la formulation du cours.", "موش كلام الكورس."), L("Not the course wording.", "Pas la formulation du cours.", "موش كلام الكورس.")], L("Equilibrium to equilibrium, through uncertain transitions.", "D'un équilibre à un autre, à travers des transitions incertaines.", "من توازن لتوازن عبر انتقالات فيها شكّ.")),
      q(L("The change management 'dispositif' does NOT include...", "Le dispositif de CC n'inclut PAS...", "جهاز قيادة التغيير ما فيهش..."), [L("choosing the company's shareholders", "le choix des actionnaires", "اختيار المساهمين"), L("framing the scope", "le cadrage du périmètre", "تأطير المجال"), L("training and support", "formation et accompagnement", "التكوين والمرافقة"), L("continuous measurement", "la mesure en permanence", "القيس الدائم")], 0,
        [L("Correct.", "Exact.", "صحيح."), L("Included.", "Inclus.", "موجود."), L("Included.", "Inclus.", "موجود."), L("Included.", "Inclus.", "موجود.")], L("Frame, communicate, train/support, measure.", "Cadrer, communiquer, former/accompagner, mesurer.", "نأطّرو، نتواصلو، نكوّنو، نقيسو."))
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
   "id": "conduite-m1-f01",
   "q": {
    "en": "What share of change programmes fails, according to the course?",
    "fr": "Quelle part des programmes de changement échoue selon le cours ?"
   },
   "a": {
    "en": "70% on average.",
    "fr": "70 % en moyenne."
   }
  },
  {
   "id": "conduite-m1-f02",
   "q": {
    "en": "When and why did change management appear?",
    "fr": "Quand et pourquoi la conduite du changement est-elle apparue ?"
   },
   "a": {
    "en": "In the 1990s, with the large IT projects, so that the new information systems would be used well.",
    "fr": "Dans les années 90, avec les grands projets informatiques, pour une bonne utilisation des nouveaux SI."
   }
  },
  {
   "id": "conduite-m1-f03",
   "q": {
    "en": "What did the expression cover at the beginning?",
    "fr": "Que regroupait l'appellation au début ?"
   },
   "a": {
    "en": "Only communication and training.",
    "fr": "Uniquement la communication et la formation."
   }
  },
  {
   "id": "conduite-m1-f04",
   "q": {
    "en": "What is a zone of uncertainty?",
    "fr": "Qu'est-ce qu'une zone d'incertitude ?"
   },
   "a": {
    "en": "The state of a person who does not know what he or she will lose or gain with the change.",
    "fr": "La situation d'une personne qui ne sait pas ce qu'elle va perdre ou gagner avec le changement."
   }
  },
  {
   "id": "conduite-m1-f05",
   "q": {
    "en": "What are the manager's two verbs during a change?",
    "fr": "Quels sont les deux verbes du manager pendant un changement ?"
   },
   "a": {
    "en": "Explain and convince.",
    "fr": "Expliquer et convaincre."
   }
  },
  {
   "id": "conduite-m1-f06",
   "q": {
    "en": "On which three points can the manager act?",
    "fr": "Sur quels trois points le manager peut-il agir ?"
   },
   "a": {
    "en": "The structure, the technology and the staff.",
    "fr": "La structure, la technologie et le personnel."
   }
  },
  {
   "id": "conduite-m1-f07",
   "q": {
    "en": "What is the main objective of change management?",
    "fr": "Quel est l'objectif principal de la conduite du changement ?"
   },
   "a": {
    "en": "Prepare employees so that the learning time is as short as possible and the effects are felt as early as possible.",
    "fr": "Préparer les salariés pour que le temps d'apprentissage soit le plus bref possible et que les effets se fassent ressentir le plus tôt possible."
   }
  },
  {
   "id": "conduite-m1-f08",
   "q": {
    "en": "What are the three sub-objectives and their levels?",
    "fr": "Quels sont les trois sous-objectifs et leurs niveaux ?"
   },
   "a": {
    "en": "ADHÉRER (individuals), TRANSFORMER (group), ÉVOLUER (company), in this order.",
    "fr": "ADHÉRER (individus), TRANSFORMER (groupe), ÉVOLUER (entreprise), dans cet ordre."
   }
  },
  {
   "id": "conduite-m1-f09",
   "q": {
    "en": "Name four of the eight failure factors.",
    "fr": "Citez quatre des huit facteurs d'échec."
   },
   "a": {
    "en": "For example: main actors do not adhere, expectations not understood, no time taken to train, no steering tools.",
    "fr": "Par exemple : non-adhésion des principaux acteurs, attentes non comprises, pas de temps pour former, pas d'outils de pilotage."
   }
  },
  {
   "id": "conduite-m1-f10",
   "q": {
    "en": "Which three things does a change management system do (slide 17)?",
    "fr": "Que fait un dispositif de conduite du changement (diapositive 17) ?"
   },
   "a": {
    "en": "It frames the perimeter, deploys communication, training and support, and measures progress permanently.",
    "fr": "Il cadre le périmètre, déploie communication, formation et accompagnement, et mesure en permanence la réalisation."
   }
  }
 ]
}]
  });

  /* ---------------- p06 exam ALPHATECH ---------------- */
  var src26 = L("Exam 2026, session principale, 06/01/2026, Part 2, case 1", "Examen 2026, session principale, 06/01/2026, Partie 2, cas 1", "امتحان 2026، الدورة الرئيسية، الجزء 2، الحالة 1");
  SHContent.page("conduite.m1.p06", {
    subtitle: L("A real exam case: a digital tool designed without the people who will use it", "Un vrai cas d'examen : un outil numérique conçu sans ceux qui vont l'utiliser", "حالة امتحان حقيقية: أداة رقمية <bdi dir=\"ltr\">(outil numérique)</bdi> تصمّمت بلا الناس اللي باش يستعملوها"),
    blocks: [
      {
 "t": "callout",
 "kind": "warning",
 "title": {
  "en": "Exam format and answers",
  "fr": "Format et réponses",
  "aeb": "شكل الامتحان والأجوبة"
 },
 "text": {
  "en": "Part 2 has five independent cases (24 points of 30). MCQs are answered on a grid (page 8), with one or several answers possible per question; some questions are open. <b>No official correction was found</b>: the answers are proposed. The photo of page 8 is very blurred and only shows columns A to D, although Q2 has an option e.",
  "fr": "La partie 2 comporte cinq cas indépendants (24 points sur 30). On répond aux QCM sur un tableau (page 8), une ou plusieurs réponses possibles par question ; certaines questions sont ouvertes. <b>Aucune correction officielle trouvée</b> : les réponses sont proposées. La photo de la page 8 est très floue et ne montre que les colonnes A à D, alors que Q2 a une option e.",
  "aeb": "الجزء 2 فيه خمسة حالات مستقلّة (24 نقطة على 30). نجاوبو على الـ <bdi dir=\"ltr\">(QCM)</bdi> في جدول، وينجم يكون فمّا أكثر من جواب. <b>ما لقيناش تصحيح رسمي</b>: الأجوبة مقترحة. تصويرة الصفحة 8 مضبّبة وتظهر كان الأعمدة من A لـ D، أما Q2 فيها اختيار e."
 }
},
      { t: "exercise", title: L("Case 1: ALPHATECH", "Cas 1 : ALPHATECH", "الحالة 1: ALPHATECH"), source: src26, points: {
 "en": "QCM",
 "fr": "QCM"
}, scan: S + "e2026_cas1a.webp",
        statement: {
 "en": "<b>Case 1:</b> The company <b>ALPHATECH</b>, specialised in industrial services, employs 420 people spread over three sites. For several years, management has noted a drop in operational performance linked to long validation circuits, a strong dependence on paper and a growing number of errors in the transmission of information. General management has decided to deploy a <b>new digital tool to manage internal processes</b> (purchase requests, HR validation, project tracking). This project was designed by the IT department and approved by management without prior consultation of the operational teams. Middle managers were informed late about the project. Some see it as an opportunity to modernise, others fear a loss of control or an administrative overload. The operational teams, for their part, express worries about the complexity of the tool and about the impact of the change on their daily organisation. The deployment is planned within 4 months.<br><br><b>Q1.</b> What type of change is mainly at work in this situation?<br>a. Cultural change<br>b. Organisational change<br>c. Technological change with an organisational impact<br>d. Strategic change<br><br><b>Q2.</b> Among the following elements, which should have been analysed during the <b>initial diagnostic</b><br>a. The current uses of the internal processes<br>b. The digital skills of the teams<br>c. The development cost of the tool only<br>d. The role of the middle managers<br>e. The impacts on the daily workflows<br><br><b>Q3.</b> Identify <b>two key actors</b> of the change in this case and state their main role.<br><br><b>Q4.</b> Among the following actions, which should have <b>priority before the deployment</b><br>a. User training<br>b. Communication on the objectives and benefits<br>c. Post-project financial evaluation<br>d. Setting up control indicators",
 "fr": "<b>Cas 1 :</b> L'entreprise <b>ALPHATECH</b>, spécialisée dans les services industriels, emploie 420 salariés répartis sur trois sites. Depuis plusieurs années, la direction constate une baisse de performance opérationnelle liée à des circuits de validation longs, une forte dépendance au papier et une multiplication des erreurs de transmission d'information. La direction générale a décidé de déployer un <b>nouvel outil numérique de gestion des processus internes</b> (demandes d'achat, validation RH, suivi des projets). Ce projet a été conçu par le service informatique et validé par la direction sans concertation préalable avec les équipes opérationnelles. Les managers intermédiaires ont été informés tardivement du projet. Certains y voient une opportunité de modernisation, d'autres craignent une perte de contrôle ou une surcharge administrative. Les équipes opérationnelles, quant à elles, expriment des inquiétudes sur la complexité de l'outil et sur l'impact du changement sur leur organisation quotidienne. Le déploiement est prévu dans un délai de 4 mois.<br><br><b>Q1.</b> Quel type de changement est principalement à l'œuvre dans cette situation ?<br>a. Changement culturel<br>b. Changement organisationnel<br>c. Changement technologique avec impact organisationnel<br>d. Changement stratégique<br><br><b>Q2.</b> Parmi les éléments suivants, lesquels auraient dû être analysés lors du <b>diagnostic initial</b><br>a. Les usages actuels des processus internes<br>b. Les compétences numériques des équipes<br>c. Le coût de développement de l'outil uniquement<br>d. Le rôle des managers intermédiaires<br>e. Les impacts sur les flux de travail quotidiens<br><br><b>Q3.</b> Identifiez <b>deux acteurs clés</b> du changement dans ce cas et précisez leur rôle principal.<br><br><b>Q4.</b> Parmi les actions suivantes, lesquelles devraient être <b>prioritaires avant le déploiement</b><br>a. Formation des utilisateurs<br>b. Communication sur les objectifs et les bénéfices<br>c. Évaluation financière post-projet<br>d. Mise en place d'indicateurs de contrôle"
},
        blocks: [{ t: "slide", src: S + "e2026_cas1b.webp", ref: "Examen 2026 · Cas 1 · Q2 à Q4", caption: L("Questions 2 to 4 as printed.", "Questions 2 à 4 telles qu'imprimées.", "الأسئلة 2 لـ 4 كيف مطبوعين.") }],
        hint: L("Underline the facts in the text: 'outil numérique', 'trois sites', 'sans concertation', 'informés tardivement', 'perte de contrôle', 'complexité'. Each fact points to an answer.", "Soulignez les faits du texte : « outil numérique », « trois sites », « sans concertation », « informés tardivement », « perte de contrôle », « complexité ». Chaque fait pointe vers une réponse.", "سطّر على المعلومات في النصّ: 'أداة رقمية'، 'ثلاثة مواقع'، 'بلا تشاور'، 'تعلمو متأخّر'، 'فقدان السيطرة'، 'التعقيد'. كل معلومة توجّهك لجواب."),
        official: false,
        solution: {
 "blocks": [
  {
   "t": "quiz",
   "title": {
    "en": "Q1 and Q2: try them first",
    "fr": "Q1 et Q2 : essayez d'abord"
   },
   "items": [
    {
     "q": {
      "en": "Q1. What type of change is mainly at work in this situation?",
      "fr": "Q1. Quel type de changement est principalement à l'œuvre dans cette situation ?"
     },
     "options": [
      {
       "en": "a. Cultural change",
       "fr": "a. Changement culturel"
      },
      {
       "en": "b. Organisational change",
       "fr": "b. Changement organisationnel"
      },
      {
       "en": "c. Technological change with an organisational impact",
       "fr": "c. Changement technologique avec impact organisationnel"
      },
      {
       "en": "d. Strategic change",
       "fr": "d. Changement stratégique"
      }
     ],
     "answer": 2,
     "why": [
      {
       "en": "Values are not the subject of the project.",
       "fr": "Les valeurs ne sont pas l'objet du projet."
      },
      {
       "en": "Partly true but incomplete: the project starts from a digital tool.",
       "fr": "En partie vrai mais incomplet : le projet part d'un outil numérique."
      },
      {
       "en": "Yes: a new information system changes validation circuits and daily work.",
       "fr": "Oui : un nouveau système d'information modifie les circuits de validation et le travail quotidien."
      },
      {
       "en": "The core business does not change.",
       "fr": "Le cœur de métier ne change pas."
      }
     ],
     "explain": {
      "en": "Proposed: c. Source: Introduction, slide 5 (factor Technology: \"modification d'un SI\"; Strategy: \"changement d'un cœur de métier\") and slide 13 (technology: processes and work methods).",
      "fr": "Proposé : c. Source : Introduction, diapositive 5 (facteur Technologie : « modification d'un SI » ; Stratégie : « changement d'un cœur de métier ») et diapositive 13 (technologie : processus et méthodes de travail)."
     }
    },
    {
     "q": {
      "en": "Q2. Which elements should have been analysed during the initial diagnostic? (letters of the statement)",
      "fr": "Q2. Quels éléments auraient dû être analysés lors du diagnostic initial ? (lettres de l'énoncé)"
     },
     "options": [
      {
       "en": "a, b, d and e",
       "fr": "a, b, d et e"
      },
      {
       "en": "c only",
       "fr": "c seulement"
      },
      {
       "en": "a and e only",
       "fr": "a et e seulement"
      },
      {
       "en": "a, b, c, d and e",
       "fr": "a, b, c, d et e"
      }
     ],
     "answer": 0,
     "why": [
      {
       "en": "Yes: uses, skills, managers' role and daily impacts.",
       "fr": "Oui : usages, compétences, rôle des managers et impacts quotidiens."
      },
      {
       "en": "The word \"uniquement\" reduces the diagnostic to a cost study.",
       "fr": "Le mot « uniquement » réduit le diagnostic à une étude de coût."
      },
      {
       "en": "Skills (b) and the managers' role (d) are missing.",
       "fr": "Il manque les compétences (b) et le rôle des managers (d)."
      },
      {
       "en": "c is wrong because of \"uniquement\".",
       "fr": "c est faux à cause de « uniquement »."
      }
     ],
     "explain": {
      "en": "Proposed: a, b, d, e. Source: Introduction, slide 12 (map of the teams' expectations and skills); Résistances, slide 17 (impacts on skills, processes, behaviour); Chapter 3 Gérer le changement (2024-25), slide 5 (impact study on staff, processes, jobs).",
      "fr": "Proposé : a, b, d, e. Source : Introduction, diapositive 12 (cartographie des attentes et des compétences) ; Résistances, diapositive 17 (impacts sur compétences, processus, comportement) ; chapitre 3 Gérer le changement (2024-25), diapositive 5 (étude d'impact sur collaborateurs, processus, métiers)."
     }
    }
   ]
  },
  {
   "t": "h3",
   "text": {
    "en": "Q3. Two key actors and their main role (open question)",
    "fr": "Q3. Deux acteurs clés et leur rôle principal (question ouverte)"
   }
  },
  {
   "t": "list",
   "items": [
    {
     "en": "<b>Middle managers</b>: relays of the change. They translate the project for their teams, pass information both ways and support the teams. Informed late, they are a risk today; involved, they become the main lever.",
     "fr": "<b>Les managers intermédiaires</b> : relais du changement. Ils traduisent le projet pour leurs équipes, font circuler l'information dans les deux sens et accompagnent leurs équipes. Informés tardivement, ils sont aujourd'hui un risque ; impliqués, ils deviennent le principal levier."
    },
    {
     "en": "<b>General management</b>: sponsor and pilot. It explains why (long circuits, paper, errors), carries the vision and gives the means and the time for training.",
     "fr": "<b>La direction générale</b> : sponsor et pilote. Elle explique le pourquoi (circuits longs, papier, erreurs), porte la vision et donne les moyens et le temps de formation."
    },
    {
     "en": "Also acceptable: the IT department (designer, technical support) or the operational teams (users to involve in the tests).",
     "fr": "Aussi acceptable : le service informatique (concepteur, support technique) ou les équipes opérationnelles (utilisateurs à associer aux tests)."
    }
   ]
  },
  {
   "t": "p",
   "text": {
    "en": "<b>Source:</b> Les modèles de changement, slide 7 (managers as relays and translators); Introduction, slides 11 and 12 (actors, role of the manager); Résistances, slide 21 (leadership: visionary, communicator, support, coach).",
    "fr": "<b>Source :</b> Les modèles de changement, diapositive 7 (managers relais et traducteurs) ; Introduction, diapositives 11 et 12 (acteurs, rôle du manager) ; Résistances, diapositive 21 (leadership : visionnaire, communicant, soutien, coach)."
   }
  },
  {
   "t": "h3",
   "text": {
    "en": "Q4. Priority actions before the deployment",
    "fr": "Q4. Actions prioritaires avant le déploiement"
   }
  },
  {
   "t": "p",
   "text": {
    "en": "<b>Proposed: a and b</b> (user training; communication on the objectives and benefits). They answer the two problems of the text: fear of complexity and no consultation. <b>Not c</b>: a post-project evaluation comes after. <b>d is debatable</b>: indicators help to steer the project, and no source settles whether the teacher counted them as a priority before the deployment.",
    "fr": "<b>Proposé : a et b</b> (formation des utilisateurs ; communication sur les objectifs et les bénéfices). Elles répondent aux deux problèmes du texte : la peur de la complexité et l'absence de concertation. <b>Pas c</b> : une évaluation post-projet se fait après. <b>d est discutable</b> : les indicateurs aident au pilotage, et aucune source ne permet de savoir si l'enseignante les comptait comme prioritaires avant le déploiement."
   }
  },
  {
   "t": "p",
   "text": {
    "en": "<b>Source:</b> Introduction, slide 16 (failure factors: not taking the time to train, lack of information; it also cites the lack of steering tools, hence the doubt on d); Résistances, slides 9 and 11.",
    "fr": "<b>Source :</b> Introduction, diapositive 16 (facteurs d'échec : ne pas prendre le temps de former, manque d'information ; elle cite aussi l'absence d'outils de pilotage, d'où le doute sur d) ; Résistances, diapositives 9 et 11."
   }
  }
 ]
} }
    ]
  });
})();
