/* mobiles m0: 4G LTE & LTE-Advanced */
(function () {
  var FA = function (s, noPre) {
    if (typeof s !== "string") return s;
    var parts = s.split(/(<bdi[^>]*>[\s\S]*?<\/bdi>|<[^>]+>)/);
    for (var i = 0; i < parts.length; i += 2) {
      parts[i] = parts[i].replace(/[A-Za-z][A-Za-z0-9.\/=+·\-×²³^_]*(?:[ ]+[A-Za-z0-9.\/=+·\-×²³^_]+)*/g, function (m) {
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
  var M = function (tex, cap) { return { t: "math", tex: tex, caption: cap ? X(cap) : undefined }; };
  var LI = function (items, o) { return { t: "list", ordered: !!o, items: items.map(X) }; };
  var ST = function (items) { return { t: "steps", items: items.map(function (s) { return { text: X(s[0]), tex: s[1] }; }) }; };
  var TB = function (head, rows, cap) { return { t: "table", head: head.map(X), rows: rows.map(function (r) { return r.map(X); }), caption: cap ? X(cap) : undefined }; };
  var SV = function (svg, cap) { return { t: "svg", svg: svg, caption: X(cap) }; };
  var SL = function (file, ref, cap) { return { t: "slide", src: "assets/img/cours/mobiles/" + file, ref: ref, caption: X(cap) }; };
  var Q = function (title, items, graded) {
    return { t: "quiz", title: X(title), graded: !!graded, items: items.map(function (it) {
      if (it.tf != null) return { type: "tf", q: X(it.q), answer: it.tf, explain: X(it.e) };
      return { q: X(it.q), options: it.o.map(XO), answer: it.a, why: it.w.map(X), explain: X(it.e) };
    }) };
  };
  var OK = ["Correct.", "Correct.", "صحيح."];
  var pg = function (id, sub, blocks) { SHContent.page("mobiles.m0." + id, { subtitle: X(sub), blocks: blocks }); };
  /* exam pages: per-question justification (English and French only) */
  var JU = function (items) { return [{ t: "h2", text: { en: "Justification, question by question", fr: "Justification, question par question" } }, { t: "list", items: items.map(function (a) { return { en: a[0], fr: a[1] }; }) }]; };
  var EXR = function (o) { return { t: "exercise", title: X(o.title), source: o.source, points: o.points, scan: o.scan, statement: X(o.statement), blocks: o.blocks, hint: X(o.hint), solution: { blocks: o.just ? o.sol.concat(JU(o.just)) : o.sol }, official: o.official }; };

  /* ---------- p01 story ---------- */
  pg("p01", ["Why 4G dropped circuit switching and separated signalling from data", "Pourquoi la 4G a abandonné le circuit et séparé signalisation et données", "علاش الـ 4G تخلّات على التحويل بالدائرة وفصلت الإشارة على البيانات"], [
    { t: "hero", src: "assets/img/schem/mobiles/m0_hero.svg",
      title: X(["4G LTE and LTE-Advanced", "4G LTE et LTE-Advanced", "شبكات 4G LTE و LTE-Advanced"]),
      text: X(["Before understanding 5G, we must master the all-IP foundation it evolved from: E-UTRAN, EPC, NAS, PDCP and LTE-Advanced.", "Avant de comprendre la 5G, il faut maîtriser la base tout-IP dont elle hérite : E-UTRAN, EPC, NAS, PDCP et LTE-Advanced.", "قبل ما نفهمو 5G، لازم نتقنو الأساس متاع Tout-IP اللي خرجت منو: E-UTRAN و EPC و NAS و PDCP و LTE-Advanced."]) },
    { t: "comic", panels: [
      { who: "youssef", say: X(["Dr. Karim, the course is called Future Mobile Networks. Why do we spend the first quarter on 4G LTE?", "Dr. Karim, le cours s'appelle Futurs Réseaux Mobiles. Pourquoi passe-t-on le premier quart sur la 4G LTE ?", "دكتور كريم، المادة اسمها شبكات المحمول المستقبلية. علاش نعدّيو الربع الأوّل في 4G LTE؟"]) },
      { who: "karim", say: X(["Because every 5G concept is defined by contrast with 4G! Even the 2024 and 2026 exams ask for the 4G EPC equivalents of every 5G network function.", "Parce que chaque concept 5G se définit par rapport à la 4G ! Même les examens 2024 et 2026 demandent les équivalents 4G EPC de chaque fonction 5G.", "خاطر كل فكرة في 5G تتعرّف بالمقارنة مع 4G! حتّى امتحانات 2024 و 2026 يسألو على المكافئ في 4G EPC لكل وظيفة 5G."]) },
      { who: "youssef", say: X(["So what was the big architectural break between 3G UMTS and 4G LTE?", "Quelle a été la grande rupture architecturale entre la 3G UMTS et la 4G LTE ?", "شنوّة كانت القطيعة الكبيرة بين 3G UMTS و 4G LTE؟"]) },
      { who: "karim", say: X(["Three breakthroughs: flat radio access without an RNC, a 100% packet-switched native IP core (EPC), and strict separation between signalling (Control Plane) and user traffic (User Plane).", "Trois ruptures : un accès radio plat sans RNC, un coeur natif IP à commutation de paquets (EPC), et une séparation nette entre signalisation (plan contrôle) et trafic (plan usager).", "ثلاث طفرات: نفاذ راديو مسطّح بلا RNC، قلب شبكة كلّو IP بتحويل الحزم (EPC)، وفصل واضح بين الإشارة (Control Plane) وبيانات المستعمل (User Plane)."]) },
      { who: "youssef", say: X(["And in 3G we had MSC for voice and SGSN for data. In 4G, all of that vanished?", "Et en 3G on avait MSC pour la voix et SGSN pour les données. En 4G, tout cela a disparu ?", "وفي 3G كان عندنا MSC للصوت و SGSN للبيانات. في 4G هاذم الكل تنحّاو؟"]) },
      { who: "karim", say: X(["Yes. The SAE (System Architecture Evolution) replaced the circuit domain with the EPC: MME for control, S-GW and P-GW for user packets, HSS for profiles and PCRF for policy.", "Oui. Le SAE (System Architecture Evolution) a remplacé le domaine circuit par l'EPC : MME pour le contrôle, S-GW et P-GW pour les paquets usager, HSS pour les profils et PCRF pour la politique.", "إي. البنية SAE بدّلت مجال الدوائر بالـ EPC: الـ MME للتحكّم، S-GW و P-GW لحزم البيانات، HSS لملفّات المشتركين و PCRF لقواعد السياسة."]) }
    ] },
    C("exam", ["Why this module matters for the exam", "Pourquoi ce module compte pour l'examen", "علاش الموديل هذا مهم للامتحان"], [
      "Both the 2024 and 2026 exams directly test 4G-to-5G mapping (MME, S-GW, P-GW, HSS, PCRF) and the separation of Control and User planes (C/U). The 5-point QCM also loves LTE protocol stack details (NAS = EMM + ESM, ECM = RRC + S1, PDCP in LTE vs UMTS).",
      "Les examens 2024 et 2026 testent directement la correspondance 4G/5G (MME, S-GW, P-GW, HSS, PCRF) et la séparation des plans contrôle/usager (C/U). Le QCM sur 5 points cible aussi la pile LTE (NAS = EMM + ESM, ECM = RRC + S1, PDCP LTE vs UMTS).",
      "امتحانات 2024 و 2026 يختبرو مباشرة المقابلة بين 4G و 5G (MME و S-GW و P-GW و HSS و PCRF) وفصل خطّة التحكّم والبيانات. وزادة أسئلة الاختيار تحبّ تفاصيل المكدّس كيف NAS و ECM و PDCP."
    ])
  ]);

  /* ---------- p02 lesson: E-UTRAN, SAE and EPC ---------- */
  var svgEpc = '<svg viewBox="0 0 600 240" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor" font-family="system-ui,sans-serif">'
    + '<rect x="12" y="90" width="60" height="46" rx="8" fill="#56B4E933" stroke="#0072B2" stroke-width="2"/><text x="32" y="118">UE</text>'
    + '<rect x="112" y="42" width="90" height="46" rx="8" fill="#56B4E944" stroke="#0072B2" stroke-width="2"/><text x="132" y="70">eNodeB 1</text>'
    + '<rect x="112" y="138" width="90" height="46" rx="8" fill="#56B4E944" stroke="#0072B2" stroke-width="2"/><text x="132" y="166">eNodeB 2</text>'
    + '<rect x="268" y="24" width="92" height="46" rx="8" fill="#E69F0033" stroke="#E69F00" stroke-width="2"/><text x="298" y="52">MME</text>'
    + '<rect x="400" y="24" width="84" height="46" rx="8" fill="#CC79A733" stroke="#CC79A7" stroke-width="2"/><text x="428" y="52">HSS</text>'
    + '<rect x="268" y="138" width="92" height="46" rx="8" fill="#009E7333" stroke="#009E73" stroke-width="2"/><text x="296" y="166">S-GW</text>'
    + '<rect x="400" y="138" width="88" height="46" rx="8" fill="#009E7333" stroke="#009E73" stroke-width="2"/><text x="425" y="166">P-GW</text>'
    + '<rect x="515" y="74" width="74" height="46" rx="8" fill="#CC79A733" stroke="#CC79A7" stroke-width="2"/><text x="534" y="102">PCRF</text>'
    + '<rect x="515" y="138" width="74" height="46" rx="8" fill="#99999933" stroke="#666" stroke-width="2"/><text x="538" y="166">PDN</text>'
    + '<text x="122" y="210" fill="#0072B2" font-weight="bold">E-UTRAN</text><text x="340" y="210" fill="#009E73" font-weight="bold">EPC (SAE Core)</text>'
    + '<text x="80" y="92">Uu</text><text x="164" y="118">X2</text><text x="215" y="50">S1-MME</text><text x="218" y="154">S1-U</text><text x="366" y="42">S6a</text><text x="320" y="110">S11</text><text x="368" y="156">S5</text><text x="492" y="156">SGi</text>'
    + '</g><g fill="none" stroke-width="2">'
    + '<path class="flow" stroke="#0072B2" d="M72 104 L112 72"/>'
    + '<path stroke="#0072B2" stroke-dasharray="4 3" d="M157 88 L157 138"/>'
    + '<path class="flow" stroke="#E69F00" stroke-dasharray="6 3" d="M202 58 L268 47"/>'
    + '<path stroke="#E69F00" stroke-dasharray="6 3" d="M360 47 L400 47"/>'
    + '<path stroke="#E69F00" stroke-dasharray="6 3" d="M314 70 L314 138"/>'
    + '<path class="flow" stroke="#009E73" d="M202 161 L268 161"/>'
    + '<path class="flow" stroke="#009E73" d="M360 161 L400 161"/>'
    + '<path class="flow" stroke="#009E73" d="M488 161 L515 161"/>'
    + '<path stroke="#CC79A7" stroke-dasharray="4 3" d="M444 138 L515 104"/>'
    + '</g></svg>';

  pg("p02", ["The flat radio access network and the five core entities of 4G", "Le réseau d'accès radio plat et les cinq entités du coeur 4G", "شبكة النفاذ المسطّحة والخمسة مكوّنات متاع قلب 4G"], [
    SV("<svg viewBox=\"0 0 640 250\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"640\" height=\"250\" rx=\"12\" fill=\"#F7F9FC\"/><path d=\"M320 20V240\" fill=\"none\" stroke=\"#C5CEDA\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 6\"/><text x=\"160\" y=\"34\" font-family=\"Segoe UI, Arial, sans-serif\" font-size=\"22\" font-weight=\"700\" fill=\"#C44F00\" text-anchor=\"middle\">3G</text><text x=\"480\" y=\"34\" font-family=\"Segoe UI, Arial, sans-serif\" font-size=\"22\" font-weight=\"700\" fill=\"#00805F\" text-anchor=\"middle\">4G</text><path d=\"M48 215L60 173L72 215M52 201H68\" fill=\"none\" stroke=\"#1B2430\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><rect x=\"51\" y=\"161\" width=\"5\" height=\"16\" rx=\"1\" fill=\"#0072B2\"/><rect x=\"57.5\" y=\"159\" width=\"5\" height=\"16\" rx=\"1\" fill=\"#0072B2\"/><rect x=\"64\" y=\"161\" width=\"5\" height=\"16\" rx=\"1\" fill=\"#0072B2\"/><path d=\"M118 215L130 173L142 215M122 201H138\" fill=\"none\" stroke=\"#1B2430\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><rect x=\"121\" y=\"161\" width=\"5\" height=\"16\" rx=\"1\" fill=\"#0072B2\"/><rect x=\"127.5\" y=\"159\" width=\"5\" height=\"16\" rx=\"1\" fill=\"#0072B2\"/><rect x=\"134\" y=\"161\" width=\"5\" height=\"16\" rx=\"1\" fill=\"#0072B2\"/><path d=\"M188 215L200 173L212 215M192 201H208\" fill=\"none\" stroke=\"#1B2430\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><rect x=\"191\" y=\"161\" width=\"5\" height=\"16\" rx=\"1\" fill=\"#0072B2\"/><rect x=\"197.5\" y=\"159\" width=\"5\" height=\"16\" rx=\"1\" fill=\"#0072B2\"/><rect x=\"204\" y=\"161\" width=\"5\" height=\"16\" rx=\"1\" fill=\"#0072B2\"/><path d=\"M253 215L265 173L277 215M257 201H273\" fill=\"none\" stroke=\"#1B2430\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><rect x=\"256\" y=\"161\" width=\"5\" height=\"16\" rx=\"1\" fill=\"#0072B2\"/><rect x=\"262.5\" y=\"159\" width=\"5\" height=\"16\" rx=\"1\" fill=\"#0072B2\"/><rect x=\"269\" y=\"161\" width=\"5\" height=\"16\" rx=\"1\" fill=\"#0072B2\"/><rect x=\"62\" y=\"112\" width=\"70\" height=\"32\" rx=\"6\" fill=\"#F5D9C8\" stroke=\"#C44F00\" stroke-width=\"2\"/><text x=\"97\" y=\"134\" font-family=\"Segoe UI, Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" fill=\"#C44F00\" text-anchor=\"middle\">RNC</text><rect x=\"196\" y=\"112\" width=\"70\" height=\"32\" rx=\"6\" fill=\"#F5D9C8\" stroke=\"#C44F00\" stroke-width=\"2\"/><text x=\"231\" y=\"134\" font-family=\"Segoe UI, Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" fill=\"#C44F00\" text-anchor=\"middle\">RNC</text><rect x=\"110\" y=\"52\" width=\"102\" height=\"32\" rx=\"6\" fill=\"#CFE3F1\" stroke=\"#0072B2\" stroke-width=\"2\"/><text x=\"161\" y=\"74\" font-family=\"Segoe UI, Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" fill=\"#0072B2\" text-anchor=\"middle\">CN</text><path d=\"M97 112L140 84M231 112L185 84\" fill=\"none\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M60 158L85 144M130 158L108 144M200 158L220 144M265 158L243 144\" fill=\"none\" stroke=\"#1B2430\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M378 215L390 173L402 215M382 201H398\" fill=\"none\" stroke=\"#1B2430\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><rect x=\"381\" y=\"161\" width=\"5\" height=\"16\" rx=\"1\" fill=\"#0072B2\"/><rect x=\"387.5\" y=\"159\" width=\"5\" height=\"16\" rx=\"1\" fill=\"#0072B2\"/><rect x=\"394\" y=\"161\" width=\"5\" height=\"16\" rx=\"1\" fill=\"#0072B2\"/><path d=\"M468 215L480 173L492 215M472 201H488\" fill=\"none\" stroke=\"#1B2430\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><rect x=\"471\" y=\"161\" width=\"5\" height=\"16\" rx=\"1\" fill=\"#0072B2\"/><rect x=\"477.5\" y=\"159\" width=\"5\" height=\"16\" rx=\"1\" fill=\"#0072B2\"/><rect x=\"484\" y=\"161\" width=\"5\" height=\"16\" rx=\"1\" fill=\"#0072B2\"/><path d=\"M558 215L570 173L582 215M562 201H578\" fill=\"none\" stroke=\"#1B2430\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><rect x=\"561\" y=\"161\" width=\"5\" height=\"16\" rx=\"1\" fill=\"#0072B2\"/><rect x=\"567.5\" y=\"159\" width=\"5\" height=\"16\" rx=\"1\" fill=\"#0072B2\"/><rect x=\"574\" y=\"161\" width=\"5\" height=\"16\" rx=\"1\" fill=\"#0072B2\"/><rect x=\"430\" y=\"52\" width=\"100\" height=\"32\" rx=\"6\" fill=\"#CDE9E0\" stroke=\"#00805F\" stroke-width=\"2\"/><text x=\"480\" y=\"74\" font-family=\"Segoe UI, Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" fill=\"#00805F\" text-anchor=\"middle\">EPC</text><path d=\"M390 156L450 86M480 154V88M570 156L510 86\" fill=\"none\" stroke=\"#00805F\" stroke-width=\"3\" stroke-linecap=\"round\" class=\"flow\" stroke-dasharray=\"7 6\"/><text x=\"408\" y=\"112\" font-family=\"Segoe UI, Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" fill=\"#00805F\" text-anchor=\"end\">S1</text><path d=\"M404 190H466M494 190H556\" fill=\"none\" stroke=\"#B87800\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"435\" y=\"182\" font-family=\"Segoe UI, Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" fill=\"#B87800\" text-anchor=\"middle\">X2</text><text x=\"525\" y=\"182\" font-family=\"Segoe UI, Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" fill=\"#B87800\" text-anchor=\"middle\">X2</text><text x=\"100\" y=\"236\" font-family=\"Segoe UI, Arial, sans-serif\" font-size=\"15\" font-weight=\"400\" fill=\"#1B2430\" text-anchor=\"middle\">NodeB</text><text x=\"480\" y=\"236\" font-family=\"Segoe UI, Arial, sans-serif\" font-size=\"15\" font-weight=\"400\" fill=\"#1B2430\" text-anchor=\"middle\">eNodeB</text></svg>", ["Left, 3G: every tower depends on a controller (RNC). Right, 4G: no controller; each eNodeB joins the EPC by S1 and its neighbours by X2.", "À gauche, la 3G : chaque antenne dépend d'un contrôleur (RNC). À droite, la 4G : plus de contrôleur ; chaque eNodeB rejoint l'EPC par S1 et ses voisins par X2.", "على اليسار 3G: كل برج تابع لكنترولور (RNC). على اليمين 4G: ما عادش كنترولور، كل eNodeB مربوط بالـ EPC بـ S1 وبجيرانو بـ X2."]),
    H(["1. Intuition: flattening the hierarchy", "1. Intuition : aplatir la hiérarchie", "1. الفكرة: علاش سطّحنا الشبكة"]),
    C("intuition", ["No more middleman between towers", "Plus d'intermédiaire entre les antennes", "ما عادش فمّا وسيط بين الأبراج"], [
      "In 2G (BTS -> BSC) and 3G (NodeB -> RNC), every radio tower depended on a central controller box to manage handovers and radio resources. That extra hop added latency. In 4G LTE, the controller intelligence moves directly into the base station (eNodeB), and neighbouring eNodeBs talk directly to each other over the X2 interface.",
      "En 2G (BTS -> BSC) et 3G (NodeB -> RNC), chaque antenne dépendait d'un contrôleur central pour gérer handovers et ressources radio, ajoutant de la latence. En 4G LTE, cette intelligence est intégrée dans la station de base (eNodeB), et les eNodeB voisins dialoguent directement via l'interface X2.",
      "في 2G و 3G، كل برج كان مربوط بمتحكّم مركزي (BSC ولا RNC) باش يسيّر الـ handover والموارد، وهذا كان يزيد في التأخير. في 4G LTE، الذكاء هذا دخل مباشرة في المحطّة eNodeB، والمحطّات الجيران ولاو يحكيو مع بعضهم مباشرة عبر واجهة X2."
    ]),
    SL("g1/p003_1.webp", "Futurs Réseaux Mobiles Part 1 · Slide 5", ["Slide 5: E-UTRAN consists of eNodeBs interconnected with each other (X2) and connected to the EPC via S1.", "Slide 5 : l'E-UTRAN est constitué des eNodeB interconnectés entre eux (X2) et reliés à l'EPC par l'interface S1.", "الـ slide 5: شبكة E-UTRAN فيها محطّات eNodeB مربوطة ببعضها وبالـ EPC عبر واجهة S1."]),
    H(["2. SAE and the Evolved Packet Core (EPC)", "2. SAE et le coeur EPC", "2. البنية SAE والقلب المتطوّر EPC"]),
    P([
      "Slide 6 highlights two defining traits of LTE: it is native IP (pure packet switching, no circuit-switched core) and it separates signalling from user traffic into a DATA transport network and a separate SIGNALLING transport network. The SAE (System Architecture Evolution) plays the equivalent role of the GPRS NSS, with the EPC (Evolved Packet Core) as its core.",
      "La slide 6 souligne deux spécificités du LTE : il est natif IP (commutation de paquets pure) et la signalisation est séparée du trafic (réseau de transport DATA et réseau de transport de signalisation séparés). Le SAE (System Architecture Evolution) a un rôle équivalent au NSS du GPRS, avec l'EPC comme élément principal.",
      "الـ slide 6 تبيّن زوز خصائص مهمّين في LTE: أوّلا هو IP أصلي ويخدم بتحويل الحزم برك، وثانيا الإشارة مفصولة على حركة البيانات. والـ SAE عندو دور مكافئ لـ NSS متاع GPRS، والقلب متاعو هو الـ EPC."
    ]),
    SL("g1/p004_1.webp", "Futurs Réseaux Mobiles Part 1 · Slide 7", ["Slide 7: the entities of LTE and EPC.", "Slide 7 : les entités du LTE et de l'EPC.", "الـ slide 7: مكوّنات LTE و EPC."]),
    SV(svgEpc, ["4G LTE architecture: dashed orange lines = Control Plane (S1-MME, S6a, S11), solid green lines = User Plane (S1-U, S5, SGi).", "Architecture 4G LTE : pointillés orange = plan contrôle (S1-MME, S6a, S11), traits pleins verts = plan usager (S1-U, S5, SGi).", "بنية 4G LTE: الخطوط المتقطّعة البرتقالية هي خطّة التحكّم، والخطوط الخضراء المتواصلة هي خطّة البيانات."]),
    TB([["Entity", "Entité", "الكيان"], ["Plane", "Plan", "الخطّة <bdi dir=\"ltr\">(Plan)</bdi>"], ["Exact role in 4G LTE / EPC", "Rôle exact en 4G LTE / EPC", "الدور بالضبط في 4G LTE"]], [
      ["eNodeB (eNB)", ["Radio (C + U)", "Radio (C + U)", "راديو (C + U)"], ["Terminates the Uu radio interface, hosts RRM, scheduling and handover; links to peers via X2 and to EPC via S1.", "Termine l'interface radio Uu, héberge RRM, ordonnancement et handover ; relié aux voisins par X2 et à l'EPC par S1.", "محطّة القاعدة، فيها الـ RRM والتجدول والـ handover، مربوطة بالجيران بـ X2 وبالقلب بـ S1."]],
      ["MME", ["Control", "Contrôle", "تحكّم <bdi dir=\"ltr\">(Contrôle)</bdi>"], ["Mobility Management Entity: handles UE attach, authentication (with HSS), idle-mode paging, tracking area updates and bearer setup.", "Gère l'attachement, l'authentification (avec HSS), le paging, la mobilité et l'établissement des bearers.", "يسيّر الربط، التوثيق مع HSS، التنقّل، وفتح الجلسات، وما يعدّيش بيانات المستعمل."]],
      ["S-GW", ["User (+ ctrl)", "Usager (+ ctrl)", "بيانات <bdi dir=\"ltr\">(Usager)</bdi>"], ["Serving Gateway: local mobility anchor for user-plane IP packets during inter-eNodeB handovers; connects to eNB via S1-U.", "Passerelle de desserte : point d'ancrage local des paquets IP usager lors des handovers inter-eNB (interface S1-U).", "بوابة الخدمة: نقطة ارتكاز محلية لحزم المستعمل وقت الـ handover، مربوطة بالمحطّة عبر S1-U."]],
      ["P-GW", ["User (+ ctrl)", "Usager (+ ctrl)", "بيانات <bdi dir=\"ltr\">(Usager)</bdi>"], ["PDN Gateway: allocates the UE IP address, connects EPC to external networks (Internet/PDN via SGi), enforces QoS and charging.", "Passerelle PDN : alloue l'adresse IP de l'UE, relie l'EPC aux réseaux externes (Internet via SGi), applique QoS et facturation.", "بوابة الشبكة الخارجية: تعطي عنوان IP للتليفون، تربط القلب بالأنترنت وتطبّق قواعد الجودة والفوترة."]],
      ["HSS", ["Control / Data", "Contrôle / Données", "تحكّم <bdi dir=\"ltr\">(Contrôle)</bdi> / بيانات <bdi dir=\"ltr\">(Données)</bdi>"], ["Home Subscriber Server: central database storing subscriber profiles, keys and authentication vectors (AuC).", "Base centrale stockant les profils abonnés, clés et vecteurs d'authentification.", "قاعدة بيانات المشتركين <bdi dir=\"ltr\">(Home Subscriber Server)</bdi> فيها الملفّات <bdi dir=\"ltr\">(Profils)</bdi> ومفاتيح التوثيق."]],
      ["PCRF", ["Control / Policy", "Contrôle / Politique", "تحكّم <bdi dir=\"ltr\">(Contrôle)</bdi> / سياسة <bdi dir=\"ltr\">(Politique)</bdi>"], ["Policy and Charging Rules Function: decides QoS rules and billing policies applied by the P-GW.", "Décide des règles de QoS et de facturation appliquées par la P-GW.", "يقرّر قواعد جودة الخدمة والفوترة اللي تطبّقهم الـ P-GW."]]
    ], ["Summary of 4G EPC entities (remember this table for the 5G mapping exam question!)", "Synthèse des entités EPC 4G (à retenir pour la question de correspondance 5G !)", "ملخّص مكوّنات EPC (احفظ الجدول هذا لسؤال المقابلة مع 5G!)"]),
    C("example", ["Worked trace: watching a YouTube video on 4G in Tunis", "Exemple tracé : regarder une vidéo YouTube en 4G à Tunis", "مثال: تتفرّج في فيديو YouTube بالـ 4G في تونس"], [
      "When you tap play, your phone's IP packets travel UE -> eNodeB (Uu) -> S-GW (S1-U) -> P-GW (S5) -> Internet (SGi). Notice that the MME is NOT on that data path! The MME only talked beforehand via S1-MME, S6a (to HSS) and S11 (to S-GW) to authenticate you and open the tunnel. If the MME is busy authenticating 1000 other phones, your video stream keeps flowing unhindered through S-GW and P-GW.",
      "Quand vous lancez la vidéo, vos paquets IP suivent UE -> eNodeB (Uu) -> S-GW (S1-U) -> P-GW (S5) -> Internet (SGi). Le MME n'est PAS sur ce chemin de données ! Il n'est intervenu qu'avant (S1-MME, S6a vers HSS, S11 vers S-GW) pour vous authentifier et ouvrir le tunnel. Si le MME est surchargé de signalisation, votre flux vidéo continue sans gêne.",
      "كي تحلّ الفيديو، حزم البيانات تمشي من UE لـ eNodeB عبر Uu، وبعد لـ S-GW عبر S1-U، وبعد لـ P-GW عبر S5، وبعد للأنترنت عبر SGi. لاحظ إلّي الـ MME ما يدخلش في طريق البيانات! هو خدم قبل في التحكّم برك باش يوثّقك ويفتح النفق."
    ]),
    Q(["Quick check: E-UTRAN and EPC", "Vérification rapide : E-UTRAN et EPC", "تثبّت بسرعة: E-UTRAN و EPC"], [
      { q: ["Which interface connects an eNodeB to the 4G EPC?", "Quelle interface relie un eNodeB à l'EPC 4G ?", "شنوّة الواجهة اللي تربط eNodeB بقلب الشبكة EPC؟"],
        o: [["X2", "X2", "الواجهة X2"], ["S1 (S1-MME and S1-U)", "S1 (S1-MME et S1-U)", "الواجهة S1 (S1-MME و S1-U)"], ["SGi", "SGi", "الواجهة SGi"]], a: 1,
        w: [["X2 links two neighbouring eNodeBs, not eNodeB to EPC.", "X2 relie deux eNodeB voisins, pas l'eNodeB à l'EPC.", "الواجهة X2 تربط زوز محطّات eNodeB جيران."], OK, ["SGi connects P-GW to the external PDN (Internet).", "SGi relie la P-GW au réseau externe (Internet).", "الواجهة SGi تربط P-GW بالأنترنت."]],
        e: ["Slide 5: eNodeBs connect to the EPC via S1 (split into S1-MME for control and S1-U for user data).", "Slide 5 : les eNodeB se connectent à l'EPC via S1 (S1-MME pour le contrôle, S1-U pour les données).", "الـ slide 5: المحطّات مربوطة بالـ EPC عبر S1."] },
      { q: ["Which EPC node assigns the UE's IP address and connects to external data networks?", "Quel noeud EPC alloue l'adresse IP de l'UE et connecte aux réseaux externes ?", "شكون المكوّن في EPC اللي يعطي عنوان IP للتليفون ويربط بالأنترنت؟"],
        o: [["MME", "MME", "الكيان MME"], ["S-GW", "S-GW", "البوابة S-GW"], ["P-GW (PDN GW)", "P-GW (PDN GW)", "البوابة P-GW"]], a: 2,
        w: [["MME handles control signalling only, never IP routing to Internet.", "Le MME ne gère que la signalisation, pas le routage IP externe.", "الـ MME للتحكّم برك."], ["S-GW is the local mobility anchor inside the EPC.", "La S-GW est l'ancre de mobilité locale dans l'EPC.", "الـ S-GW هي نقطة ارتكاز محلية داخل القلب."], OK],
        e: ["The PDN Gateway (P-GW) allocates the IP address and bridges EPC to the external PDN.", "La PDN GW (P-GW) alloue l'adresse IP et relie l'EPC au PDN externe.", "البوابة P-GW هي اللي تعطي عنوان IP وتربط بالشبكات الخارجية."] },
      { tf: true, q: ["In LTE, signalling and user data use separate transport planes.", "En LTE, la signalisation et le trafic usager utilisent des plans de transport séparés.", "في LTE، الإشارة وحركة البيانات يستعملو خطط نقل منفصلة."],
        e: ["Slide 6 explicitly states that LTE separates the DATA transport network from the SIGNALLING transport network.", "La slide 6 indique explicitement un réseau de transport DATA et un réseau de signalisation séparés.", "الـ slide 6 تذكر بالضبط فصل شبكة نقل البيانات على شبكة نقل الإشارة."] }
    ])
  ]);

  /* ---------- p03 lesson: LTE protocol stack & attach ---------- */
  var svgStack = '<svg viewBox="0 0 580 230" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor" font-family="system-ui,sans-serif">'
    + '<text x="60" y="20" font-weight="bold" fill="#E69F00">Control Plane (UE <-> eNB <-> MME)</text>'
    + '<text x="355" y="20" font-weight="bold" fill="#009E73">User Plane (UE <-> eNB)</text>'
    + '<rect x="30" y="32" width="220" height="28" rx="5" fill="#CC79A733" stroke="#CC79A7"/><text x="72" y="51">NAS (EMM / ESM) -> MME</text>'
    + '<rect x="30" y="66" width="220" height="28" rx="5" fill="#E69F0033" stroke="#E69F00"/><text x="86" y="85">RRC (Radio Control)</text>'
    + '<rect x="30" y="100" width="220" height="28" rx="5" fill="#56B4E933" stroke="#0072B2"/><text x="58" y="119">PDCP (cipher + integrity)</text>'
    + '<rect x="30" y="134" width="220" height="28" rx="5" fill="#56B4E922" stroke="#0072B2"/><text x="122" y="153">RLC</text>'
    + '<rect x="30" y="168" width="220" height="28" rx="5" fill="#56B4E922" stroke="#0072B2"/><text x="120" y="187">MAC</text>'
    + '<rect x="30" y="202" width="220" height="24" rx="5" fill="#0072B233" stroke="#0072B2"/><text x="122" y="219">PHY</text>'
    + '<rect x="320" y="32" width="220" height="62" rx="5" fill="#009E7322" stroke="#009E73"/><text x="385" y="68">IP User Packets</text>'
    + '<rect x="320" y="100" width="220" height="28" rx="5" fill="#56B4E933" stroke="#0072B2"/><text x="334" y="119">PDCP (header comp + cipher)</text>'
    + '<rect x="320" y="134" width="220" height="28" rx="5" fill="#56B4E922" stroke="#0072B2"/><text x="415" y="153">RLC</text>'
    + '<rect x="320" y="168" width="220" height="28" rx="5" fill="#56B4E922" stroke="#0072B2"/><text x="413" y="187">MAC</text>'
    + '<rect x="320" y="202" width="220" height="24" rx="5" fill="#0072B233" stroke="#0072B2"/><text x="415" y="219">PHY</text>'
    + '</g></svg>';

  pg("p03", ["NAS (EMM/ESM), ECM, Access Stratum (RRC, PDCP, RLC, MAC, PHY) and 4G attach", "NAS (EMM/ESM), ECM, Access Stratum (RRC, PDCP, RLC, MAC, PHY) et attachement 4G", "طبقة NAS و ECM و Access Stratum ومراحل الربط في 4G"], [
    H(["1. NAS vs Access Stratum: talking to the Core vs talking to the Tower", "1. NAS vs Access Stratum : parler au coeur ou à l'antenne", "1. الفرق بين NAS و Access Stratum"]),
    C("intuition", ["Two envelopes inside one another", "Deux enveloppes l'une dans l'autre", "زوز جوابات واحد وسط الآخر"], [
      "Think of NAS (Non-Access Stratum) as a sealed letter from your phone directly to the MME in the core network: it deals with authentication, attach and session setup, regardless of the radio technology. The eNodeB does not open that letter; it simply carries it inside an Access Stratum envelope (RRC + PDCP + RLC + MAC + PHY) across the air and forwards it over S1-MME.",
      "Imaginez le NAS (Non-Access Stratum) comme une lettre scellée de votre mobile vers le MME au coeur : elle gère authentification, attachement et sessions, quel que soit l'accès radio. L'eNodeB ne l'ouvre pas : il la transporte dans l'enveloppe Access Stratum (RRC, PDCP, RLC, MAC, PHY) puis la relaie sur S1-MME.",
      "تخيّل الـ NAS كيف جواب مسكّر من تليفونك مباشرة للـ MME في قلب الشبكة: فيه التوثيق والربط والجلسات بغضّ النظر على الراديو. المحطّة eNodeB ما تحلّش الجواب، تهزّو وسط غلاف الـ Access Stratum وتبعثو عبر S1-MME."
    ]),
    SL("g1/p005_2.webp", "Futurs Réseaux Mobiles Part 1 · Slide 10", ["Slide 10: the two essential roles of NAS (session management and mobility management).", "Slide 10 : les deux rôles essentiels de la couche NAS (gestion des sessions et de la mobilité).", "الـ slide 10: الدورين الأساسيين متاع طبقة NAS."]),
    LI([
      ["EMM (EPS Mobility Management): authentication, location updates (tracking area) and network attach.", "EMM (EPS Mobility Management) : authentification, mise à jour de localisation et attachement au réseau.", "بروتوكول EMM: التوثيق، تحديث الموقع والربط بالشبكة."],
      ["ESM (EPS Session Management): setting up, modifying and releasing EPS bearers (data sessions).", "ESM (EPS Session Management) : gestion des sessions (bearers EPS).", "بروتوكول ESM: تسيير جلسات البيانات."],
      ["ECM (EPS Connection Management): manages the EMM connection, which equals one RRC connection over radio PLUS one S1 signalling connection over S1-MME.", "ECM (EPS Connection Management) : gère la connexion EMM, composée d'une connexion RRC sur la radio ET d'une connexion S1 sur S1-MME.", "وظيفة ECM: تسيّر اتصال EMM، واللي هو اتصال RRC على الراديو زائد اتصال إشارة S1 على S1-MME."]
    ]),
    H(["2. Radio interface stack: shared lower trunk and the PDCP revolution", "2. Pile radio : tronc commun et révolution du PDCP", "2. مكدّس الواجهة الراديو ودور PDCP"]),
    SV(svgStack, ["Control Plane and User Plane share PDCP, RLC, MAC and PHY, but differ at the top (NAS/RRC vs IP) and inside PDCP.", "Les plans contrôle et usager partagent PDCP, RLC, MAC et PHY, mais diffèrent en haut (NAS/RRC vs IP) et dans PDCP.", "خطّة التحكّم والبيانات يشتركو في PDCP و RLC و MAC و PHY، ويختلفو الفوق وفي معالجة PDCP."]),
    SL("g1/p008_2.webp", "Futurs Réseaux Mobiles Part 1 · Slide 16", ["Slide 16: the key difference between UMTS and LTE lies in PDCP.", "Slide 16 : la principale différence entre UMTS et LTE réside dans la couche PDCP.", "الـ slide 16: الفرق الرئيسي بين UMTS و LTE هو دور طبقة PDCP."]),
    C("warning", ["Classic QCM trap: PDCP in UMTS vs LTE, and transparency of RLC/MAC/PHY", "Piège QCM classique : PDCP en UMTS vs LTE, et transparence de RLC/MAC/PHY", "فخّ امتحان معروف: PDCP في UMTS و LTE"], [
      "1) In UMTS, PDCP's ONLY role was IP header compression (almost unused in real networks). In LTE, PDCP is ALWAYS used because it provides Access Stratum security (ciphering and integrity protection) in addition to header compression. 2) RLC, MAC and PHY are transparent to the C/U distinction: they process packets according to RRC configuration without distinguishing control vs user data. Only PDCP treats them differently (integrity protection applies to control/RRC, header compression applies to user IP).",
      "1) En UMTS, l'unique rôle du PDCP était la compression d'en-tête IP (quasi inutilisé). En LTE, PDCP est systématique car il assure la sécurité de l'Access Stratum (chiffrement et intégrité). 2) RLC, MAC et PHY sont transparents à la notion de plan C/U ; seul PDCP adapte son traitement selon la nature des données (contrôle RRC vs IP usager).",
      "أوّلا في UMTS، دور PDCP الوحيد كان ضغط ترويسة IP وما كانش مستعمل برشا. في LTE ولا إجباري خاطر يعمل التشفير وسلامة البيانات. ثانيا الطبقات RLC و MAC و PHY ما تفرّقش بين تحكّم وبيانات؛ كان PDCP يبدّل المعالجة حسب نوع الحزمة."
    ]),
    H(["3. Five steps to set up a 4G data service", "3. Les cinq étapes d'établissement d'un service data 4G", "3. الخمسة مراحل باش تفتح خدمة أنترنت في 4G"]),
    SL("g1/p009_1.webp", "Futurs Réseaux Mobiles Part 1 · Slide 17", ["Slide 17: end-to-end 4G signalling flow from RRC Connection Request to Bearer Activation.", "Slide 17 : séquence complète de signalisation 4G de RRC Connection Request jusqu'à l'activation du bearer.", "الـ slide 17: تسلسل رسائل الإشارة في 4G من طلب RRC حتّى فتح الـ Bearer."]),
    ST([
      [["(1) Radio connection (4G-RRC): UE <-> eNodeB exchange RRC Connection Request, Setup, Complete.", "(1) Connexion radio (4G-RRC) : UE <-> eNodeB échangent RRC Connection Request, Setup, Complete.", "المرحلة 1: ربط راديو RRC بين التليفون والمحطّة."], "\\text{UE} \\leftrightarrow \\text{eNB}: \\text{RRC Setup}"],
      [["(2) Registration / Attach (4G-MM / NAS): UE sends Attach Request to the MME.", "(2) Enregistrement / Attach (4G-MM / NAS) : l'UE envoie Attach Request au MME.", "المرحلة 2: التسجيل Attach Request من التليفون للـ MME."], "\\text{UE} \\rightarrow \\text{MME}: \\text{Attach Request}"],
      [["(3) Authentication: MME queries HSS and runs Authentication Request/Response with the UE, then Attach Accept/Complete.", "(3) Authentification : le MME interroge le HSS et échange Authentication Request/Response avec l'UE, puis Attach Accept/Complete.", "المرحلة 3: التوثيق بين MME و HSS والتليفون."], "\\text{MME} \\leftrightarrow \\text{HSS} \\leftrightarrow \\text{UE}"],
      [["(4) Connectivity context (4G-CM / ESM): PDN Connectivity Request -> P-GW allocates IP (e.g. 192.168.0.199) and QoS -> Activate Bearer Context Request/Accept.", "(4) Contexte de connectivité (4G-CM / ESM) : PDN Connectivity Request -> la P-GW alloue l'IP et la QoS -> Activate Bearer Context.", "المرحلة 4: فتح سياق الربط، الـ P-GW تعطي IP وتفعّل الـ Bearer."], "\\text{ESM}: \\text{IP + Routing + QoS}"],
      [["(5) Data-plane delivery: user IP packets now flow directly through eNodeB -> S-GW -> P-GW -> PDN.", "(5) Livraison plan usager : les paquets IP circulent directement via eNodeB -> S-GW -> P-GW -> PDN.", "المرحلة 5: البيانات تبدا تمشي مباشرة عبر خطّة البيانات <bdi dir=\"ltr\">(Plan usager)</bdi>."], "\\text{UE} \\leftrightarrow \\text{eNB} \\leftrightarrow \\text{S-GW} \\leftrightarrow \\text{P-GW}"]
    ]),
    Q(["Quick check: LTE protocol stack", "Vérification rapide : pile protocolaire LTE", "تثبّت بسرعة: المكدّس البروتوكولي"], [
      { q: ["What are the two NAS protocols in LTE?", "Quels sont les deux protocoles NAS en LTE ?", "شنوّة البروتوكولين متاع NAS في LTE؟"],
        o: [["RRC and PDCP", "RRC et PDCP", "البروتوكولين RRC و PDCP"], ["EMM and ESM", "EMM et ESM", "البروتوكولين EMM و ESM"], ["RLC and MAC", "RLC et MAC", "البروتوكولين RLC و MAC"]], a: 1,
        w: [["RRC and PDCP belong to the Access Stratum (between UE and eNodeB).", "RRC et PDCP appartiennent à l'Access Stratum (UE <-> eNodeB).", "هاذم في Access Stratum بين التليفون والمحطّة."], OK, ["RLC and MAC are Layer-2 Access Stratum sublayers.", "RLC et MAC sont des sous-couches niveau 2 de l'Access Stratum.", "هاذم طبقات فرعية في Access Stratum."]],
        e: ["Slide 11: ESM (EPS Session Management) and EMM (EPS Mobility Management).", "Slide 11 : ESM (EPS Session Management) et EMM (EPS Mobility Management).", "الـ slide 11: هما EMM للتنقّل و ESM للجلسات."] },
      { q: ["An ECM connection consists of", "Une connexion ECM consiste en", "الاتصال ECM يتكوّن من"],
        o: [["an RRC connection on radio plus an S1 signalling connection on S1-MME", "une connexion RRC sur la radio plus une connexion S1 sur S1-MME", "اتصال RRC على الراديو زائد اتصال إشارة S1 على S1-MME"], ["an X2 connection plus an S5 tunnel", "une connexion X2 plus un tunnel S5", "اتصال X2 زائد نفق S5"], ["only a PDCP link", "uniquement un lien PDCP", "رابط PDCP برك"]], a: 0,
        w: [OK, ["X2 is inter-eNB and S5 is user/control between S-GW and P-GW.", "X2 est inter-eNB et S5 relie S-GW et P-GW.", "الـ X2 بين المحطّات و S5 بين S-GW و P-GW."], ["PDCP is only one radio sublayer.", "PDCP n'est qu'une sous-couche radio.", "الـ PDCP طبقة راديو برك."]],
        e: ["Slide 12: ECM = RRC connection (radio) + S1 signalling connection (S1-MME).", "Slide 12 : ECM = connexion RRC (radio) + connexion de signalisation S1 (S1-MME).", "الـ slide 12: اتصال ECM يجمع RRC و S1-MME."] },
      { q: ["Which layers are transparent to the Control Plane vs User Plane distinction?", "Quelles couches sont transparentes à la distinction plan contrôle / plan usager ?", "شكون الطبقات اللي ما تفرّقش بين خطّة التحكّم وخطّة البيانات؟"],
        o: [["NAS and RRC", "NAS et RRC", "الطبقات NAS و RRC"], ["PDCP only", "PDCP uniquement", "الطبقة PDCP برك"], ["RLC, MAC and PHY", "RLC, MAC et PHY", "الطبقات RLC و MAC و PHY"]], a: 2,
        w: [["NAS and RRC belong exclusively to the Control Plane.", "NAS et RRC sont exclusivement dans le plan contrôle.", "الـ NAS و RRC في التحكّم برك."], ["Slide 16 notes PDCP DOES differ depending on whether data is control or user.", "La slide 16 précise que PDCP traite différemment contrôle et usager.", "الـ slide 16 تقول إنّو PDCP يبدّل المعالجة حسب النوع."], OK],
        e: ["Slide 16: RLC, MAC and PHY process upper-layer data transparently according to RRC configuration.", "Slide 16 : RLC, MAC et PHY sont transparentes aux notions de plan contrôle et plan usager.", "الـ slide 16: RLC و MAC و PHY ما تفرّقش بيناتهم."] }
    ])
  ]);

  /* ---------- p04 lesson: LTE-Advanced ---------- */
  var svgCa = '<svg viewBox="0 0 560 185" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor" font-family="system-ui,sans-serif">'
    + '<text x="20" y="24" font-weight="bold">LTE Rel-8 (1 carrier = max 20 MHz)</text>'
    + '<rect x="20" y="34" width="95" height="34" rx="5" fill="#56B4E944" stroke="#0072B2" stroke-width="2"/><text x="42" y="55">20 MHz</text>'
    + '<text x="20" y="102" font-weight="bold" fill="#009E73">LTE-Advanced Rel-10 (Carrier Aggregation: up to 5 x 20 MHz = 100 MHz)</text>'
    + '<rect x="20" y="114" width="95" height="34" rx="5" fill="#009E7333" stroke="#009E73" stroke-width="2"/><text x="38" y="135">CC1 20M</text>'
    + '<rect x="122" y="114" width="95" height="34" rx="5" fill="#009E7333" stroke="#009E73" stroke-width="2"/><text x="140" y="135">CC2 20M</text>'
    + '<rect x="224" y="114" width="95" height="34" rx="5" fill="#009E7333" stroke="#009E73" stroke-width="2"/><text x="242" y="135">CC3 20M</text>'
    + '<rect x="326" y="114" width="95" height="34" rx="5" fill="#009E7333" stroke="#009E73" stroke-width="2"/><text x="344" y="135">CC4 20M</text>'
    + '<rect x="428" y="114" width="95" height="34" rx="5" fill="#009E7333" stroke="#009E73" stroke-width="2"/><text x="446" y="135">CC5 20M</text>'
    + '<text x="20" y="170">Backward compatible: a Rel-8 UE uses CC1 while a Rel-10 UE aggregates CC1..CC5.</text>'
    + '</g></svg>';

  pg("p04", ["Six key innovations of LTE-Advanced (3GPP Release 10) and IMT-Advanced", "Les six innovations clés du LTE-Advanced (3GPP Release 10) et IMT-Advanced", "الابتكارات الستّة في LTE-Advanced الإصدار 10"], [
    H(["1. Intuition: why LTE Release 8 was not yet true IMT-Advanced", "1. Intuition : pourquoi LTE Rel-8 n'était pas encore IMT-Advanced", "1. الفكرة: علاش احتجنا LTE-Advanced"]),
    C("intuition", ["Bundling lanes on a highway", "Assembler plusieurs voies sur une autoroute", "جمع مسالك في طريق سريعة"], [
      "LTE Release 8 topped out at 20 MHz per channel. To meet the ITU-R IMT-Advanced target (true 4G, 1 Gbit/s peak), engineers could not throw away existing Rel-8 phones. Instead, LTE-Advanced (Release 10) glued up to 5 carriers together (Carrier Aggregation) and multiplied antenna streams (8x8 MIMO), while keeping full backward compatibility.",
      "LTE Release 8 plafonnait à 20 MHz par canal. Pour atteindre les objectifs IMT-Advanced de l'UIT-R (vrai 4G), LTE-Advanced (Release 10) agrège jusqu'à 5 porteuses (Carrier Aggregation) et étend le MIMO à 8x8, tout en restant rétrocompatible avec les terminaux Rel-8.",
      "الـ LTE Rel-8 كان واقف في 20 MHz للقناة. باش نوصلو لأهداف IMT-Advanced بلا ما نرميو تليفونات Rel-8، الـ LTE-Advanced (Rel-10) جمع حتّى 5 حوامل مع بعضهم وزاد هوائيات MIMO لـ 8x8 مع الحفاظ على التوافق الرجعي."
    ]),
    SL("g1/p010_2.webp", "Futurs Réseaux Mobiles Part 1 · Slide 20", ["Slide 20: the six headline technologies of LTE-Advanced.", "Slide 20 : les six technologies phares du LTE-Advanced.", "الـ slide 20: التقنيات الستّة متاع LTE-Advanced."]),
    LI([
      ["Carrier Aggregation (CA): combining multiple component carriers (up to 100 MHz total) for higher peak user rates.", "Agrégation de porteuses : combiner plusieurs porteuses composantes pour des débits plus élevés.", "تجميع الحوامل (Carrier Aggregation): دمج عدّة حوامل باش يزيد الصبّ."],
      ["SU-MIMO in Uplink: Single-User MIMO introduced on the uplink direction.", "Introduction du SU-MIMO en voie montante.", "إدخال SU-MIMO في الاتجاه الطالع (UL)."],
      ["Extended MIMO in Downlink: 8x8 configuration and beyond in DL.", "Extension du MIMO : configuration 8x8 et plus en voie descendante.", "توسيع MIMO لـ 8x8 وأكثر في الاتجاه النازل (DL)."],
      ["Enhanced MU-MIMO in Downlink: serving multiple users simultaneously on the same time-frequency resources using spatial beams.", "Amélioration du MU-MIMO en voie descendante.", "تحسين MU-MIMO في الاتجاه النازل."],
      ["Relays: wireless relay nodes extending coverage and cell-edge throughput.", "Les relais : noeuds relais pour étendre couverture et débit en bordure.", "المكرّرات (Relays): لتقوية التغطية وحافة الخلية."],
      ["eICIC (Enhanced Inter-Cell Interference Coordination): time-domain interference coordination for heterogeneous networks (macro + pico/femto).", "L'eICIC : coordination d'interférence intercellulaire améliorée pour les réseaux hétérogènes.", "التنسيق المحسّن للتداخل (eICIC) للشبكات غير المتجانسة."]
    ]),
    SV(svgCa, ["Carrier Aggregation lets a Rel-10 terminal aggregate up to 5 carriers while Rel-8 terminals still work on a single 20 MHz carrier.", "L'agrégation de porteuses permet à un UE Rel-10 de cumuler 5 porteuses tout en restant compatible Rel-8.", "تجميع الحوامل يخلّي تليفون Rel-10 يجمع 5 حوامل، وتليفون Rel-8 يبقى يخدم عادي على حامل واحد."]),
    H(["2. Backward compatibility and new IMT-Advanced bands", "2. Rétrocompatibilité et nouvelles bandes IMT-Advanced", "2. التوافق الرجعي وحزم التردد الجديدة"]),
    SL("g1/p011_1.webp", "Futurs Réseaux Mobiles Part 1 · Slide 21", ["Slide 21: Rel-8 / Rel-10 compatibility and the two new ITU bands (800 MHz digital dividend and 3.5 GHz).", "Slide 21 : compatibilité Rel-8 / Rel-10 et nouvelles bandes UIT (800 MHz dividende numérique et 3,5 GHz).", "الـ slide 21: التوافق بين Rel-8 و Rel-10 والحزم الجديدة 800 MHz و 3.5 GHz."]),
    C("example", ["Worked example: backward compatibility in practice", "Exemple concret : la rétrocompatibilité en pratique", "مثال عملي على التوافق الرجعي"], [
      "Two students walk into INSAT: one has an older LTE Rel-8 handset, the other has an LTE-Advanced Rel-10 handset. Both connect to the exact same LTE-Advanced eNodeB! The Rel-8 handset sees a standard 20 MHz carrier and works normally; the Rel-10 handset aggregates 3 carriers (60 MHz) and enjoys 3x the peak rate. Conversely, a Rel-10 handset traveling to a rural area with only an LTE Rel-8 tower also works seamlessly.",
      "Deux étudiants entrent à l'INSAT : l'un a un terminal LTE Rel-8, l'autre un LTE-Advanced Rel-10. Les deux se connectent au même eNodeB LTE-Advanced ! Le Rel-8 voit une porteuse classique de 20 MHz ; le Rel-10 agrège 3 porteuses (60 MHz) pour tripler son débit. Inversement, un terminal Rel-10 fonctionne aussi dans un réseau Rel-8.",
      "زوز طلبة يدخلو للـ INSAT: واحد عندو تليفون LTE Rel-8 والآخر LTE-Advanced Rel-10. الزوز يتّصلو بنفس المحطّة! الأوّل يخدم على حامل واحد 20 MHz، والثاني يجمع 3 حوامل وياخذ صبّ مضاعف 3 مرّات. والعكس صحيح: تليفون Rel-10 يخدم عادي في شبكة Rel-8."
    ]),
    Q(["Quick check: LTE-Advanced", "Vérification rapide : LTE-Advanced", "تثبّت بسرعة: LTE-Advanced"], [
      { q: ["Which 3GPP Release introduced LTE-Advanced?", "Quelle Release 3GPP a introduit le LTE-Advanced ?", "أينا إصدار 3GPP جاب تقنية LTE-Advanced؟"],
        o: [["Release 8", "Release 8", "الإصدار Release 8"], ["Release 10", "Release 10", "الإصدار Release 10"], ["Release 15", "Release 15", "الإصدار Release 15"]], a: 1,
        w: [["Release 8 is the original LTE.", "Release 8 est le LTE initial.", "الإصدار 8 هو LTE الأوّل."], OK, ["Release 15 is 5G NR Phase 1.", "Release 15 est la 5G NR Phase 1.", "الإصدار 15 هو 5G NR."]],
        e: ["Slide 21: LTE is Release 8, LTE-Advanced is Release 10 (IMT-Advanced).", "Slide 21 : LTE = Release 8, LTE-Advanced = Release 10 (IMT-Advanced).", "الـ slide 21: تقنية LTE-Advanced هي Release 10."] },
      { q: ["Which two new frequency bands did ITU identify for IMT-Advanced (Slide 21)?", "Quelles deux nouvelles bandes de fréquences l'UIT a-t-elle identifiées pour IMT-Advanced (Slide 21) ?", "شنوّة الزوز حزم الجدد اللي خصّصتهم UIT للـ IMT-Advanced؟"],
        o: [["800 MHz (digital dividend) and 3.5 GHz", "800 MHz (dividende numérique) et 3,5 GHz", "حزمة 800 MHz (العائد الرقمي) وحزمة 3.5 GHz"], ["28 GHz and 60 GHz", "28 GHz et 60 GHz", "حزمة 28 GHz و 60 GHz"], ["900 MHz and 1800 MHz", "900 MHz et 1800 MHz", "حزمة 900 MHz و 1800 MHz"]], a: 0,
        w: [OK, ["28 GHz and 60 GHz are 5G mmWave (FR2) bands.", "28 GHz et 60 GHz sont des bandes 5G mmWave (FR2).", "هاذم موجات ميليمترية متاع 5G."], ["900 and 1800 MHz were GSM bands.", "900 et 1800 MHz sont des bandes GSM.", "هاذم حزم GSM القديمة."]],
        e: ["Slide 21: 800 MHz (freed by digital TV transition) and 3.5 GHz.", "Slide 21 : la bande 800 MHz (dividende numérique) et la bande 3,5 GHz.", "الـ slide 21: حزمة 800 MHz وحزمة 3.5 GHz."] }
    ])
  ]);

  /* ---------- p05 quiz (graded, 14 items) ---------- */
  pg("p05", ["Graded QCM covering Part 1 slides 1-22 (4G LTE, EPC, protocols, LTE-Advanced)", "QCM noté couvrant les slides 1 à 22 (4G LTE, EPC, protocoles, LTE-Advanced)", "أسئلة اختيار منقّطة على دروس 4G LTE و EPC والبروتوكولات"], [
    Q(["Module 0 Graded QCM (14 questions)", "QCM noté Module 0 (14 questions)", "اختبار الموديل 0 (14 سؤال)"], [
      { q: ["In LTE architecture, E-UTRAN is composed of", "Dans l'architecture LTE, l'E-UTRAN est constitué de", "في بنية LTE، شبكة E-UTRAN تتكوّن من"],
        o: [["NodeBs and RNCs", "NodeB et RNC", "محطّات NodeB و RNC"], ["eNodeBs interconnected with each other", "eNodeB interconnectés entre eux", "محطّات eNodeB مربوطة ببعضها"], ["MME, S-GW and P-GW", "MME, S-GW et P-GW", "المكوّنات MME و S-GW و P-GW"]], a: 1,
        w: [["NodeB + RNC is 3G UTRAN.", "NodeB + RNC correspond à l'UTRAN 3G.", "هاذم متاع 3G."], OK, ["Those are EPC core nodes, not E-UTRAN.", "Ce sont les noeuds du coeur EPC, pas de l'E-UTRAN.", "هاذم في قلب الشبكة EPC."]],
        e: ["Slide 5: E-UTRAN consists of eNodeBs linked by X2 and connected to EPC by S1.", "Slide 5 : l'E-UTRAN est formé d'eNodeB reliés par X2 et connectés à l'EPC via S1.", "الـ slide 5: شبكة E-UTRAN فيها eNodeB برك."] },
      { q: ["What does SAE stand for in 4G?", "Que signifie SAE en 4G ?", "شنوّة معنى SAE في 4G؟"],
        o: [["System Architecture Evolution", "System Architecture Evolution", "التطوّر المعماري System Architecture Evolution"], ["Service Access Entity", "Service Access Entity", "كيان Service Access Entity"], ["Spectrum Allocation Engine", "Spectrum Allocation Engine", "محرّك Spectrum Allocation Engine"]], a: 0,
        w: [OK, ["Invented acronym.", "Acronyme inventé.", "تسمية غالطة."], ["Invented acronym.", "Acronyme inventé.", "تسمية غالطة."]],
        e: ["Slide 6: SAE = System Architecture Evolution, whose core is the EPC.", "Slide 6 : SAE = System Architecture Evolution, dont l'élément principal est l'EPC.", "الـ slide 6: SAE هي System Architecture Evolution."] },
      { q: ["LTE is native IP and operates in", "Le réseau LTE est natif IP et fonctionne en", "شبكة LTE هي IP أصلية وتخدم بنظام"],
        o: [["circuit switching for voice and packet switching for data", "commutation de circuit pour la voix et de paquet pour les données", "تحويل الدائرة للصوت والحزم للبيانات"], ["packet switching only", "commutation de paquets uniquement", "تحويل الحزم برك"], ["ATM cell switching", "commutation de cellules ATM", "تحويل خلايا ATM"]], a: 1,
        w: [["That was 2.5G/3G, not LTE.", "C'était le cas en 2.5G/3G, pas en LTE.", "هذا كان في 3G موش في 4G."], OK, ["ATM was used in early 3G backhaul, not LTE core.", "ATM était utilisé au début de la 3G, pas dans l'EPC.", "الـ ATM كان قديم."]],
        e: ["Slide 6: LTE is native IP and pure packet-switched.", "Slide 6 : le réseau LTE est natif IP et fonctionne en commutation de paquets.", "الـ slide 6: كلّو تحويل حزم."] },
      { q: ["Which EPC entity is strictly a Control Plane node (no user IP traffic passes through it)?", "Quelle entité EPC appartient strictement au plan de contrôle ?", "شكون الكيان في EPC اللي في خطّة التحكّم برك؟"],
        o: [["S-GW", "S-GW", "البوابة S-GW"], ["P-GW", "P-GW", "البوابة P-GW"], ["MME", "MME", "الكيان MME"]], a: 2,
        w: [["S-GW forwards user-plane IP packets.", "La S-GW transfère les paquets IP usager.", "الـ S-GW تعدّي بيانات المستعمل."], ["P-GW routes user IP packets to external PDNs.", "La P-GW route les paquets IP vers les PDN externes.", "الـ P-GW تعدّي بيانات المستعمل للأنترنت."], OK],
        e: ["MME manages mobility, attach, authentication and bearer signalling only.", "Le MME gère uniquement la signalisation (mobilité, attachement, authentification, bearers).", "الـ MME يسيّر الإشارة والتحكّم برك."] },
      { q: ["What is the role of PCRF in 4G EPC?", "Quel est le rôle du PCRF dans l'EPC 4G ?", "شنوّة دور PCRF في 4G EPC؟"],
        o: [["Radio scheduling at the eNodeB", "Ordonnancement radio dans l'eNodeB", "التجدول الراديو في المحطّة"], ["Policy and charging rules decision", "Décision des règles de politique (QoS) et facturation", "قواعد السياسة وجودة الخدمة والفوترة"], ["Storing SIM authentication keys", "Stockage des clés d'authentification SIM", "تخزين مفاتيح شريحة SIM"]], a: 1,
        w: [["Scheduling is in eNodeB MAC.", "L'ordonnancement est dans le MAC de l'eNodeB.", "التجدول في eNodeB."], OK, ["Subscriber keys are stored in HSS.", "Les clés abonnés sont dans le HSS.", "المفاتيح في الـ HSS."]],
        e: ["PCRF = Policy and Charging Rules Function (later becomes PCF in 5G).", "PCRF = Policy and Charging Rules Function (devient PCF en 5G).", "الـ PCRF يقرّر قواعد الجودة والفوترة."] },
      { q: ["Between which two endpoints does the NAS protocol run?", "Entre quelles deux extrémités s'établit la couche NAS ?", "بين شكون وشكون يخدم بروتوكول NAS؟"],
        o: [["UE and eNodeB", "UE et eNodeB", "بين UE و eNodeB"], ["UE and Core Network (MME)", "UE et réseau coeur (MME)", "بين UE وقلب الشبكة (MME)"], ["eNodeB and P-GW", "eNodeB et P-GW", "بين eNodeB و P-GW"]], a: 1,
        w: [["UE <-> eNodeB is the Access Stratum (RRC).", "UE <-> eNodeB est l'Access Stratum (RRC).", "بين UE و eNodeB هو Access Stratum."], OK, ["NAS terminates at the UE and MME.", "Le NAS se termine à l'UE et au MME.", "الـ NAS ينتهي عند التليفون والـ MME."]],
        e: ["Slide 10: NAS runs between UE and the core network independently of radio access.", "Slide 10 : le NAS s'établit entre l'UE et le réseau coeur quel que soit l'accès radio.", "الـ slide 10: بين التليفون وقلب الشبكة."] },
      { q: ["Which NAS sub-protocol manages authentication, location updates and network attach?", "Quel sous-protocole NAS gère l'authentification, la localisation et l'attachement ?", "شكون البروتوكول الفرعي في NAS اللي يسيّر التوثيق والربط والتنقّل؟"],
        o: [["ESM", "ESM", "البروتوكول ESM"], ["EMM", "EMM", "البروتوكول EMM"], ["PDCP", "PDCP", "البروتوكول PDCP"]], a: 1,
        w: [["ESM manages sessions (bearers), not mobility/attach.", "ESM gère les sessions, pas la mobilité.", "الـ ESM للجلسات برك."], OK, ["PDCP is a Layer-2 Access Stratum protocol.", "PDCP est un protocole de niveau 2 Access Stratum.", "الـ PDCP طبقة راديو."]],
        e: ["Slides 10-11: EMM = EPS Mobility Management (auth, location update, attach).", "Slides 10-11 : EMM = EPS Mobility Management (authentification, localisation, attachement).", "الـ EMM هو اللي يسيّر التنقّل والتوثيق والربط."] },
      { q: ["Why is PDCP systematically used in LTE whereas it was almost unused in UMTS?", "Pourquoi PDCP est-il systématiquement utilisé en LTE alors qu'il ne l'était presque pas en UMTS ?", "علاش PDCP إجباري في LTE وموش مستعمل برشا في UMTS؟"],
        o: [["Because in LTE PDCP handles Access Stratum security (ciphering and integrity)", "Parce qu'en LTE PDCP assure la sécurité Access Stratum (chiffrement et intégrité)", "خاطر في LTE يعمل التشفير وسلامة البيانات"], ["Because LTE has no RLC layer", "Parce que le LTE n'a pas de couche RLC", "خاطر LTE ما فيهوش RLC"], ["Because PDCP replaces RRC in LTE", "Parce que PDCP remplace RRC en LTE", "خاطر PDCP يعوّض RRC"]], a: 0,
        w: [OK, ["LTE still has RLC below PDCP.", "Le LTE conserve bien la couche RLC.", "الـ LTE مازال فيه RLC."], ["RRC sits above PDCP in the control plane.", "RRC est au-dessus de PDCP dans le plan contrôle.", "الـ RRC فوق PDCP."]],
        e: ["Slide 16: in UMTS PDCP only did IP header compression; in LTE it is mandatory for ciphering and integrity.", "Slide 16 : en UMTS PDCP ne faisait que la compression d'en-tête ; en LTE il assure chiffrement et intégrité.", "الـ slide 16: في LTE يعمل التشفير والسلامة."] },
      { q: ["In the 4G data service setup sequence (Slide 17), what is the very first step?", "Dans la séquence d'établissement d'un service data 4G (Slide 17), quelle est la toute première étape ?", "في مراحل فتح خدمة 4G (slide 17)، شنوّة أوّل مرحلة؟"],
        o: [["Activate Bearer Context", "Activate Bearer Context", "تفعيل الـ Bearer"], ["RRC Connection Setup (radio connection)", "RRC Connection Setup (connexion radio)", "ربط الراديو RRC"], ["Authentication with HSS", "Authentification avec le HSS", "التوثيق مع HSS"]], a: 1,
        w: [["Bearer activation is step 4, after attach and authentication.", "L'activation du bearer est l'étape 4.", "تفعيل الـ Bearer هو المرحلة 4."], OK, ["Authentication is step 3, after RRC and Attach Request.", "L'authentification est l'étape 3.", "التوثيق هو المرحلة 3."]],
        e: ["Slide 17: (1) RRC radio setup -> (2) Attach -> (3) Authentication -> (4) Connectivity context -> (5) Data delivery.", "Slide 17 : (1) RRC -> (2) Attach -> (3) Authentification -> (4) Contexte de connectivité -> (5) Données.", "الـ slide 17: أوّلا ربط الراديو RRC."] },
      { q: ["Which MIMO configuration in Downlink was introduced as a hallmark of LTE-Advanced?", "Quelle configuration MIMO en voie descendante caractérise le LTE-Advanced ?", "أينا تشكيل MIMO في النازل يميّز LTE-Advanced؟"],
        o: [["2x2 only", "2x2 uniquement", "تشكيل 2x2 برك"], ["8x8 and beyond", "8x8 et plus", "تشكيل 8x8 وأكثر"], ["1x1 SISO", "1x1 SISO", "تشكيل 1x1 SISO"]], a: 1,
        w: [["2x2 already existed in basic LTE.", "2x2 existait déjà en LTE Rel-8.", "الـ 2x2 كان موجود قبل."], OK, ["SISO means no MIMO.", "SISO signifie absence de MIMO.", "الـ SISO بلا MIMO."]],
        e: ["Slide 20: LTE-Advanced extends DL MIMO to 8x8 and beyond, and adds UL SU-MIMO.", "Slide 20 : extension du MIMO à 8x8 et plus en DL, et SU-MIMO en UL.", "الـ slide 20: توسيع MIMO لـ 8x8 وأكثر في النازل."] },
      { q: ["What does eICIC stand for in LTE-Advanced?", "Que signifie eICIC en LTE-Advanced ?", "شنوّة معنى eICIC في LTE-Advanced؟"],
        o: [["Enhanced Inter-Cell Interference Coordination", "Enhanced Inter-Cell Interference Coordination", "تنسيق التداخل المحسّن Enhanced Inter-Cell Interference Coordination"], ["Evolved IP Core Interface Control", "Evolved IP Core Interface Control", "تحكّم واجهة القلب"], ["Extended Intra-Carrier Indexing Code", "Extended Intra-Carrier Indexing Code", "ترميز داخلي"]], a: 0,
        w: [OK, ["Incorrect expansion.", "Mauvais développement.", "تفسير غالط."], ["Incorrect expansion.", "Mauvais développement.", "تفسير غالط."]],
        e: ["Slide 20: eICIC = Enhanced Inter-Cell Interference Coordination.", "Slide 20 : eICIC = Enhanced Inter-Cell Interference Coordination.", "الـ slide 20: هو التنسيق المحسّن للتداخل بين الخلايا."] },
      { tf: true, q: ["An LTE Release 8 terminal can operate in an LTE-Advanced (Release 10) network.", "Un terminal LTE Release 8 peut fonctionner dans un réseau LTE-Advanced (Release 10).", "تليفون LTE Release 8 ينجّم يخدم في شبكة LTE-Advanced Release 10."],
        e: ["Slide 21: LTE-Advanced is fully backward and forward compatible with LTE Release 8.", "Slide 21 : le LTE-Advanced est compatible avec le LTE Release 8 dans les deux sens.", "الـ slide 21: فيه توافق تام في الاتجاهين."] },
      { tf: false, q: ["In LTE, the HSS is responsible for routing user IP packets to the Internet.", "En LTE, le HSS est chargé de router les paquets IP usager vers Internet.", "في LTE، الـ HSS هو اللي يوجّه حزم بيانات المستعمل للأنترنت."],
        e: ["HSS stores subscriber profiles and authentication data; P-GW routes user IP packets to external PDNs.", "Le HSS stocke les profils abonnés ; c'est la P-GW qui route les paquets IP vers Internet.", "الـ HSS قاعدة بيانات مشتركين؛ الـ P-GW هي اللي توجّه الحزم للأنترنت."] },
      { q: ["Which regulatory process gave LTE-Advanced its name?", "De quel processus réglementaire provient le nom LTE-Advanced ?", "من أينا مسار تنظيمي جا اسم LTE-Advanced؟"],
        o: [["IMT-2000", "IMT-2000", "مسار IMT-2000"], ["IMT-Advanced (ITU-R)", "IMT-Advanced (UIT-R)", "مسار IMT-Advanced متاع UIT-R"], ["IMT-2020", "IMT-2020", "مسار IMT-2020"]], a: 1,
        w: [["IMT-2000 was 3G.", "IMT-2000 concernait la 3G.", "الـ IMT-2000 متاع 3G."], OK, ["IMT-2020 is 5G.", "IMT-2020 correspond à la 5G.", "الـ IMT-2020 متاع 5G."]],
        e: ["Slide 21: IMT-Advanced (ITU-R) for 4G LTE-Advanced; IMT-2020 (WRC15) for 5G.", "Slide 21 : IMT-Advanced (UIT-R) pour 4G LTE-Advanced ; IMT-2020 pour la 5G.", "الـ slide 21: مسار IMT-Advanced للـ 4G."] }
    ], true),
    { t: "h2", text: { en: "Flashcards", fr: "Cartes de révision", aeb: "بطاقات المراجعة" } },
    { t: "flash", cards: [
      { id: "m0-flat", q: { en: "What disappears between 3G and 4G in the radio network?", fr: "Qu'est-ce qui disparaît entre la 3G et la 4G dans le réseau radio ?" }, a: { en: "The controller (RNC). The eNodeB takes over its work.", fr: "Le contrôleur (RNC). L'eNodeB reprend son travail." } },
      { id: "m0-x2", q: { en: "X2 and S1: what do they connect?", fr: "X2 et S1 : que relient-elles ?" }, a: { en: "X2: two eNodeBs. S1: an eNodeB and the EPC.", fr: "X2 : deux eNodeB. S1 : un eNodeB et l'EPC." } },
      { id: "m0-mme", q: { en: "Is the MME on the path of your video?", fr: "Le MME est-il sur le chemin de ta vidéo ?" }, a: { en: "No. It handles only signalling. Data go eNodeB, S-GW, P-GW, Internet.", fr: "Non. Il ne traite que la signalisation. Les données passent par eNodeB, S-GW, P-GW, Internet." } },
      { id: "m0-sgw", q: { en: "S-GW or P-GW?", fr: "S-GW ou P-GW ?" }, a: { en: "S-GW: local anchor during handover. P-GW: gives the IP address and leads to the outside networks.", fr: "S-GW : ancre locale pendant le handover. P-GW : donne l'adresse IP et ouvre sur les réseaux externes." } },
      { id: "m0-hss", q: { en: "What does the HSS store?", fr: "Que stocke le HSS ?" }, a: { en: "Subscriber profiles and authentication keys.", fr: "Les profils des abonnés et les clés d'authentification." } },
      { id: "m0-nas", q: { en: "Between whom does NAS run?", fr: "Entre qui circule le NAS ?" }, a: { en: "Between the phone and the MME. The eNodeB carries it without opening it.", fr: "Entre le mobile et le MME. L'eNodeB le transporte sans l'ouvrir." } },
      { id: "m0-emm", q: { en: "EMM or ESM?", fr: "EMM ou ESM ?" }, a: { en: "EMM: mobility and attach. ESM: sessions (bearers).", fr: "EMM : mobilité et attachement. ESM : sessions (bearers)." } },
      { id: "m0-pdcp", q: { en: "What did PDCP do in UMTS, and what is added in LTE?", fr: "Que faisait PDCP en UMTS, et qu'ajoute le LTE ?" }, a: { en: "UMTS: IP header compression only. LTE: also ciphering and integrity.", fr: "UMTS : seulement la compression d'en-tête IP. LTE : aussi le chiffrement et l'intégrité." } },
      { id: "m0-transp", q: { en: "Which radio layers ignore the control or user nature of data?", fr: "Quelles couches radio ignorent la nature contrôle ou usager des données ?" }, a: { en: "RLC, MAC and PHY. PDCP adapts its processing.", fr: "RLC, MAC et PHY. PDCP, lui, adapte son traitement." } },
      { id: "m0-ca", q: { en: "Carrier aggregation in Release 10: how many carriers at most?", fr: "Agrégation de porteuses en Release 10 : combien au maximum ?" }, a: { en: "5 carriers of 20 MHz, so 100 MHz.", fr: "5 porteuses de 20 MHz, soit 100 MHz." } },
      { id: "m0-compat", q: { en: "Does a Release 8 phone work in an LTE-Advanced cell?", fr: "Un mobile Release 8 marche-t-il dans une cellule LTE-Advanced ?" }, a: { en: "Yes, it sees one ordinary 20 MHz carrier.", fr: "Oui, il voit une porteuse ordinaire de 20 MHz." } }
    ] }
  ]);

  /* ---------- p06 td reflection exercise ---------- */
  pg("p06", ["Exam-style reflection on 4G architecture, C/U separation and protocol stacks", "Exercice de réflexion type examen sur l'architecture 4G, la séparation C/U et les piles", "تمرين تفكير على نمط الامتحان في بنية 4G والمكدّس البروتوكولي"], [
    EXR({
      title: ["Reflection Exercise: 4G EPC, C/U Split and Protocol Stack", "Exercice de réflexion : EPC 4G, séparation C/U et pile protocolaire", "تمرين تفكير: قلب 4G، فصل C/U والمكدّس البروتوكولي"],
      source: "Training Reflection · Part 1 (Slides 5-21)",
      points: 6,
      official: false,
      statement: [
        "1) Explain why separating the Control Plane (MME, S1-MME) from the User Plane (S-GW, P-GW, S1-U) in 4G EPC improves scalability and reliability compared to earlier coupled architectures.\n2) A smartphone powers on and starts a video stream. Trace the protocol layers crossed on the radio interface during (a) Attach Request and (b) IP video packet transfer. Specify which layer treats both differently.\n3) Why did LTE-Advanced (Rel-10) insist on backward compatibility with LTE Rel-8, and which two radio techniques most directly boost peak user throughput?",
        "1) Expliquez pourquoi la séparation du plan de contrôle (MME, S1-MME) et du plan usager (S-GW, P-GW, S1-U) dans l'EPC 4G améliore le passage à l'échelle et la fiabilité.\n2) Un smartphone s'allume puis lance un flux vidéo. Tracez les couches protocolaires traversées sur l'interface radio lors de (a) Attach Request et (b) transfert des paquets IP vidéo. Précisez quelle couche traite les deux différemment.\n3) Pourquoi le LTE-Advanced (Rel-10) impose-t-il la rétrocompatibilité avec LTE Rel-8, et quelles deux techniques radio augmentent le plus directement le débit crête ?",
        "1) فسّر علاش فصل خطّة التحكّم (MME) على خطّة البيانات (S-GW, P-GW) في 4G يحسّن قابلية التوسّع والموثوقية.\n2) تليفون يشعل ويحلّ فيديو. تتبّع الطبقات البروتوكولية على الواجهة الراديو وقت (a) Attach Request و (b) نقل حزم IP. وحدّد شكون الطبقة اللي تعاملهم بطريقة مختلفة.\n3) علاش LTE-Advanced فرض التوافق الرجعي مع Rel-8، وشنوّة الزوز تقنيات راديو اللي يرفعو الصبّ الأقصى مباشرة؟"
      ],
      hint: [
        "Think about independent scaling of signalling storms vs high-bandwidth video, PDCP's dual role (Slide 16), and Carrier Aggregation + 8x8 MIMO (Slide 20).",
        "Pensez au dimensionnement indépendant signalisation vs trafic vidéo, au double rôle de PDCP (Slide 16) et à l'agrégation de porteuses + MIMO 8x8 (Slide 20).",
        "خمّم في التوسّع المستقلّ للإشارة مقابل الفيديو، دور PDCP (slide 16)، وتجميع الحوامل مع MIMO 8x8 (slide 20)."
      ],
      just: [
        ["**Question 1**: Futurs Réseauxmobiles 5G_FirstPart.pdf, slide 6 (signalling and data separated). The link to CUPS in 5G: Futurs Réseauxmobiles 5G_SecondPart.pdf, slide 103 (edge user plane for URLLC). Capacity figures are not given in the course: the scaling argument is reasoning.",
         "**Question 1** : Futurs Réseauxmobiles 5G_FirstPart.pdf, slide 6 (signalisation et données séparées). Le lien avec CUPS en 5G : Futurs Réseauxmobiles 5G_SecondPart.pdf, slide 103 (plan usager en périphérie pour l'URLLC). Le cours ne donne pas de chiffres de capacité : l'argument du dimensionnement est un raisonnement."],
        ["**Question 2**: Futurs Réseauxmobiles 5G_FirstPart.pdf, slides 8 to 15 for the layers and slide 16 for PDCP (different work for the two planes).",
         "**Question 2** : Futurs Réseauxmobiles 5G_FirstPart.pdf, slides 8 à 15 pour les couches et slide 16 pour PDCP (travail différent selon le plan)."],
        ["**Question 3**: Futurs Réseauxmobiles 5G_FirstPart.pdf, slide 20 (carrier aggregation, extended MIMO) and slide 21 (compatibility with Release 8).",
         "**Question 3** : Futurs Réseauxmobiles 5G_FirstPart.pdf, slide 20 (agrégation de porteuses, MIMO étendu) et slide 21 (compatibilité avec la Release 8)."],
        ["This is a training exercise written for this site, not a past exam.",
         "C'est un exercice d'entraînement écrit pour ce site, pas un ancien examen."]
      ],
      sol: [
        H(["Question 1: Benefit of C/U separation in EPC", "Question 1 : Intérêt de la séparation C/U dans l'EPC", "السؤال 1: فائدة فصل خطّة التحكّم والبيانات"]),
        P([
          "Separating signalling (MME on S1-MME) from user traffic (S-GW/P-GW on S1-U) allows an operator to scale control capacity (for example, handling thousands of IoT attach/mobility events) independently from data-plane throughput (video streaming). It also prevents a signalling spike from saturating data forwarding paths, and prepares the ground for 5G CUPS (Control and User Plane Separation) where UPFs can be pushed to the network edge.",
          "Séparer la signalisation (MME sur S1-MME) du trafic usager (S-GW/P-GW sur S1-U) permet de dimensionner indépendamment la capacité de contrôle (pics d'attachements, mobilité) et la capacité de transport de données (vidéo). Un pic de signalisation ne congestionne pas le plan usager, et cette séparation prépare directement le concept CUPS de la 5G.",
          "فصل الإشارة (MME) على حركة البيانات (S-GW/P-GW) يخلّي المشغّل يكبّر سعة التحكّم (مثلا برشا طلبات ربط) بشكل مستقلّ على سعة البيانات (فيديو). وزادة يمنع ضغط الإشارة باش يخنق البيانات، ويمهّد مباشرة لمفهوم CUPS في 5G."
        ]),
        H(["Question 2: Radio protocol stack trace", "Question 2 : Trace des couches sur l'interface radio", "السؤال 2: تتبّع الطبقات البروتوكولية"]),
        LI([
          ["(a) Attach Request (Control Plane): NAS (EMM) -> RRC -> PDCP (ciphering + integrity protection) -> RLC -> MAC -> PHY -> eNodeB -> S1-MME -> MME.", "(a) Attach Request (plan contrôle) : NAS (EMM) -> RRC -> PDCP (chiffrement + intégrité) -> RLC -> MAC -> PHY -> eNodeB -> S1-MME -> MME.", "في Attach Request (تحكّم): يمشي من NAS لـ RRC لـ PDCP (تشفير وسلامة) لـ RLC لـ MAC لـ PHY وبعد عبر S1-MME للـ MME."],
          ["(b) Video IP packets (User Plane): IP -> PDCP (IP header compression + ciphering, no integrity) -> RLC -> MAC -> PHY -> eNodeB -> S1-U -> S-GW -> S5 -> P-GW -> PDN.", "(b) Paquets IP vidéo (plan usager) : IP -> PDCP (compression d'en-tête IP + chiffrement) -> RLC -> MAC -> PHY -> eNodeB -> S1-U -> S-GW -> S5 -> P-GW -> PDN.", "في حزم الفيديو (بيانات): يمشي من IP لـ PDCP (ضغط ترويسة وتشفير) لـ RLC لـ MAC لـ PHY وبعد عبر S1-U لـ S-GW و P-GW."],
          ["Key layer: PDCP treats the two planes differently, whereas RLC, MAC and PHY are transparent to the C/U distinction (Slide 16).", "Couche clé : PDCP adapte son traitement selon la nature des données, tandis que RLC, MAC et PHY sont transparentes à la distinction C/U (Slide 16).", "الطبقة الفاصلة هي PDCP، أمّا RLC و MAC و PHY ما يفرّقوش بيناتهم."]
        ]),
        H(["Question 3: LTE-Advanced compatibility and peak rate", "Question 3 : Rétrocompatibilité et débit crête LTE-Advanced", "السؤال 3: التوافق الرجعي ورفع الصبّ الأقصى"]),
        P([
          "Backward compatibility (Rel-8 UEs in Rel-10 networks and vice versa) protects operator CAPEX and prevents forcing millions of subscribers to replace their handsets overnight during network upgrades. The two main peak-throughput boosters are Carrier Aggregation (combining multiple carriers up to 100 MHz) and extended MIMO (8x8 DL MIMO + UL SU-MIMO + improved DL MU-MIMO).",
          "La rétrocompatibilité (UE Rel-8 dans un réseau Rel-10 et inversement) protège les investissements opérateurs et évite de rendre obsolètes des millions de terminaux. Les deux principaux leviers de débit crête sont l'agrégation de porteuses (jusqu'à 100 MHz) et l'extension du MIMO (8x8 en DL, SU-MIMO en UL, MU-MIMO amélioré).",
          "التوافق الرجعي يحمي استثمارات المشغّل وما يجبرش ملايين المشتركين يبدّلو تليفوناتهم في ليلة وحدة. والزوز تقنيات اللي يرفعو الصبّ مباشرة هما تجميع الحوامل (Carrier Aggregation) وتوسيع MIMO لـ 8x8 في النازل."
        ])
      ]
    })
  ]);
})();
