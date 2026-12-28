/* mobiles m1: Radio Resource Scheduling & ICIC */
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
  var pg = function (id, sub, blocks) { SHContent.page("mobiles.m1." + id, { subtitle: X(sub), blocks: blocks }); };
  /* exam pages: per-question justification (English and French only) */
  var JU = function (items) { return [{ t: "h2", text: { en: "Justification, question by question", fr: "Justification, question par question" } }, { t: "list", items: items.map(function (a) { return { en: a[0], fr: a[1] }; }) }]; };
  var EXR = function (o) { return { t: "exercise", title: X(o.title), source: o.source, points: o.points, scan: o.scan, statement: X(o.statement), blocks: o.blocks, hint: X(o.hint), solution: { blocks: o.just ? o.sol.concat(JU(o.just)) : o.sol }, official: o.official }; };

  /* ---------- p01 story ---------- */
  pg("p01", ["Sharing a limited radio grid among dozens of users every millisecond", "Partager une grille radio limitée entre des dizaines d'usagers chaque milliseconde", "كيفاش نقسمو الموارد الراديو <bdi dir=\"ltr\">(Grille radio)</bdi> بين عشرات التليفونات كل ميلي-ثانية"], [
    { t: "hero", src: "assets/img/schem/mobiles/m1_hero.svg",
      title: X(["Radio Scheduling and ICIC", "Ordonnancement radio et ICIC", "تجدول الموارد الراديو و ICIC"]),
      text: X(["Every 1 ms, the eNodeB MAC scheduler decides who transmits, on which PRBs, with which MIMO beam, and how to avoid colliding with neighbouring cells.", "Toutes les 1 ms, l'ordonnanceur MAC de l'eNodeB décide qui émet, sur quels PRB, avec quel faisceau MIMO, et comment éviter les collisions intercellulaires.", "كل 1 ms، مجدول الـ MAC في المحطّة يقرّر شكون يبعث، على أينا PRB، بأينا شعاع MIMO، وكيفاش نتفاداو التداخل مع الخلايا المجاورة."]) },
    { t: "comic", panels: [
      { who: "youssef", say: X(["Dr. Karim, I am standing right next to a 4G tower on Habib Bourguiba Avenue with 5 bars, while my friend is in a basement cafe at the cell edge. Who should the tower serve first?", "Dr. Karim, je suis juste sous une antenne 4G avenue Habib Bourguiba avec 5 barres, tandis que mon ami est dans un café en bordure de cellule. Qui l'antenne doit-elle servir ?", "دكتور كريم، أنا واقف تحت برج 4G في شارع الحبيب بورقيبة وعندي 5 شرطات، وصاحبي في قهوة في حافة الخلية. شكون تخدمو المحطّة الأوّل؟"]) },
      { who: "karim", say: X(["That is the exact dilemma of radio scheduling! If the scheduler only cares about total cell throughput (Max-CQI), it gives everything to you and starves your friend forever.", "C'est exactement le dilemme de l'ordonnancement ! Si l'ordonnanceur maximise le débit total (Max-CQI), il te donne tout et prive ton ami à jamais.", "هاذي بالضبط معضلة التجدول! كان المجدول يهمّو كان الصبّ الجملي (Max-CQI)، يعطيك إنت الكل وصاحبك ما ياخذ شي."]) },
      { who: "youssef", say: X(["Then why not just take turns equally with Round Robin?", "Alors pourquoi ne pas passer à tour de rôle avec Round Robin ?", "مالة علاش ما نتعدّاو بالدور بالـ Round Robin؟"]) },
      { who: "karim", say: X(["Round Robin is fair, yes, but it wastes spectrum by giving blocks to users currently in a deep fade. Proportional Fair finds the sweet spot: serve the user whose current channel is best relative to their own average!", "Round Robin est équitable, mais gaspille le spectre sur les utilisateurs en évanouissement. Proportional Fair trouve le compromis : servir l'UE dont le canal actuel est le meilleur par rapport à sa moyenne.", "الـ Round Robin عادل، أمّا يضيّع الطيف كي يعطي موارد لتليفون في خفوت عميق. أمّا Proportional Fair يلقى الحلّ الوسط: يخدم التليفون اللي قناتو توّا باهية مقارنة بمعدّلو."]) },
      { who: "youssef", say: X(["And why is my friend's signal so noisy at the cell edge anyway?", "Et pourquoi le signal de mon ami est-il si bruité en bordure de cellule ?", "وعلاش إشارة <bdi dir=\"ltr\">(Signal)</bdi> صاحبي في حافة الخلية <bdi dir=\"ltr\">(Bordure de cellule)</bdi> فيها برشا تشويش <bdi dir=\"ltr\">(Bruité)</bdi>؟"]) },
      { who: "karim", say: X(["Because LTE uses a frequency reuse factor of 1: every neighbouring cell transmits on the exact same frequencies! Without ICIC (Inter-Cell Interference Coordination), edge users collide head-on with neighbouring towers.", "Parce que le LTE utilise un motif de réutilisation unité (K=1) : les cellules voisines utilisent les mêmes fréquences ! Sans ICIC, les usagers en bordure subissent de plein fouet les collisions des cellules voisines.", "خاطر LTE يستعمل معامل إعادة استعمال 1: الخلايا الجيران الكل تستعمل نفس الترددات! بلا تنسيق ICIC، اللي في حافة الخلية يتصادمو مباشرة مع الأبراج المجاورة."]) }
    ] },
    C("exam", ["Why this module matters", "Pourquoi ce module compte", "علاش الموديل هذا مهم"], [
      "Scheduling (3 dimensions, RR/Max-CQI/PF, UL/DL inputs like CQI/PMI/RI/PHR/BSR/OI/HII/RNTP) and ICIC (reuse-1 vs GSM, static/semi-static/dynamic, FFR vs Soft Reuse) are prime QCM targets and reappear in Part 3 C-RAN RRM challenges (Slide 137).",
      "L'ordonnancement (3 dimensions, RR/Max-CQI/PF, entrées CQI/PMI/RI/PHR/BSR/OI/HII/RNTP) et l'ICIC (motif unité, statique/semi-statique/dynamique, FFR vs Soft Reuse) sont des cibles majeures de QCM et reviennent en Partie 3 dans les défis RRM du C-RAN (Slide 137).",
      "التجدول (الأبعاد الثلاثة والخوارزميات والمدخلات) و ICIC (FFR و Soft Reuse) يطيحو برشا في الـ QCM ويرجعو في الجزء الثالث في تحدّيات C-RAN (slide 137)."
    ])
  ]);

  /* ---------- p02 lesson: 3 dimensions of scheduling ---------- */
  var svgGrid = '<svg viewBox="0 0 580 215" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor" font-family="system-ui,sans-serif">'
    + '<text x="15" y="20" font-weight="bold">OFDMA Time-Frequency Grid (TTI = 1 ms) + Spatial MIMO</text>'
    + '<text x="15" y="110" transform="rotate(-90 15 110)">Frequency (PRBs)</text>'
    + '<text x="180" y="202">Time (TTI = 1 ms subframes)</text>'
    + '<rect x="45" y="34" width="60" height="34" fill="#56B4E955" stroke="#0072B2"/><text x="60" y="55">UE 1</text>'
    + '<rect x="105" y="34" width="60" height="34" fill="#009E7355" stroke="#009E73"/><text x="120" y="55">UE 2</text>'
    + '<rect x="165" y="34" width="60" height="34" fill="#56B4E955" stroke="#0072B2"/><text x="180" y="55">UE 1</text>'
    + '<rect x="225" y="34" width="60" height="34" fill="#E69F0055" stroke="#E69F00"/><text x="240" y="55">UE 3</text>'
    + '<rect x="45" y="68" width="60" height="34" fill="#009E7355" stroke="#009E73"/><text x="60" y="89">UE 2</text>'
    + '<rect x="105" y="68" width="60" height="34" fill="#E69F0055" stroke="#E69F00"/><text x="120" y="89">UE 3</text>'
    + '<rect x="165" y="68" width="60" height="34" fill="#009E7355" stroke="#009E73"/><text x="180" y="89">UE 2</text>'
    + '<rect x="225" y="68" width="60" height="34" fill="#56B4E955" stroke="#0072B2"/><text x="240" y="89">UE 1</text>'
    + '<rect x="45" y="102" width="60" height="34" fill="#E69F0055" stroke="#E69F00"/><text x="60" y="123">UE 3</text>'
    + '<rect x="105" y="102" width="60" height="34" fill="#56B4E955" stroke="#0072B2"/><text x="120" y="123">UE 1</text>'
    + '<rect x="165" y="102" width="60" height="34" fill="#CC79A755" stroke="#CC79A7"/><text x="178" y="123">UE 4</text>'
    + '<rect x="225" y="102" width="60" height="34" fill="#009E7355" stroke="#009E73"/><text x="240" y="123">UE 2</text>'
    + '<rect x="45" y="136" width="60" height="34" fill="#CC79A755" stroke="#CC79A7"/><text x="58" y="157">UE 4</text>'
    + '<rect x="105" y="136" width="60" height="34" fill="#CC79A755" stroke="#CC79A7"/><text x="118" y="157">UE 4</text>'
    + '<rect x="165" y="136" width="60" height="34" fill="#E69F0055" stroke="#E69F00"/><text x="180" y="157">UE 3</text>'
    + '<rect x="225" y="136" width="60" height="34" fill="#CC79A755" stroke="#CC79A7"/><text x="238" y="157">UE 4</text>'
    + '<rect x="330" y="42" width="235" height="120" rx="8" fill="#56B4E918" stroke="#0072B2"/>'
    + '<text x="344" y="66" font-weight="bold">3 Dimensions Exploited:</text>'
    + '<text x="344" y="90">1. Time: 1 ms TTI (tracks fast fading)</text>'
    + '<text x="344" y="114">2. Freq: per-subband CQI (PRBs)</text>'
    + '<text x="344" y="138">3. Space: MIMO precoding / beams</text>'
    + '</g></svg>';

  pg("p02", ["How the eNodeB MAC scheduler performs cross-layer optimisation across time, frequency and space", "Comment l'ordonnanceur MAC de l'eNodeB optimise en temps, fréquence et espace", "كيفاش المجدول في طبقة MAC يحسّن الأداء في الزمن والتردّد والفضاء"], [
    H(["1. Intuition: a cross-layer air-traffic controller", "1. Intuition : un contrôleur aérien intercouches", "1. الفكرة: مراقب جوي بين الطبقات"]),
    C("intuition", ["Why MAC listens to PHY", "Pourquoi MAC écoute PHY", "علاش طبقة MAC تسمع للـ PHY"], [
      "In classic OSI networking, layers stay blind to one another. In LTE/5G, that would be disastrous: the radio channel fades up and down in milliseconds. So the scheduler lives in the MAC layer of the eNodeB, but constantly reads Physical-layer (PHY) measurements (CQI from UEs in DL, eNodeB measurements in UL). That is cross-layer optimisation.",
      "Dans le modèle OSI classique, les couches s'ignorent. En LTE/5G, le canal radio varie à la milliseconde : l'ordonnanceur réside donc dans la couche MAC de l'eNodeB mais exploite en permanence les mesures de la couche physique (CQI). C'est une optimisation intercouches.",
      "في نموذج OSI الكلاسيكي، الطبقات ما يعرفوش بعضهم. في LTE/5G القناة الراديو تتبدّل في الميلي-ثانية، داكا علاش المجدول في طبقة MAC متاع المحطّة يقرأ ديما قياسات الطبقة الفيزيائية (CQI). هذا يتسمّى تحسين بين الطبقات (cross-layer)."
    ]),
    SL("g1/p012_1.webp", "Futurs Réseaux Mobiles Part 1 · Slide 23", ["Slide 23: the four decisions the scheduler makes at every TTI.", "Slide 23 : les quatre décisions que l'ordonnanceur prend à chaque TTI.", "الـ slide 23: الأربعة قرارات اللي ياخذهم المجدول في كل TTI."]),
    LI([
      ["Which UEs to serve at each TTI (Transmission Time Interval = 1 ms subframe in LTE)?", "Quels UE servir à chaque TTI (1 sous-trame = 1 ms en LTE) ?", "أينا تليفونات نخدمو في كل TTI (1 ms في LTE)؟"],
      ["Which frequency resources (PRB: Physical Resource Blocks) to allocate: how many and which positions?", "Quelles ressources en fréquence (PRB) allouer : nombre et position ?", "أينا موارد ترددية (PRB) نعطيو: العدد والبلاصة؟"],
      ["Which spatial processing (MIMO layers and precoding beam) to apply?", "Quel traitement spatial appliquer dans le cadre du MIMO ?", "أينا معالجة فضائية (MIMO) نطبّقو؟"],
      ["Which transmission power to apply, mainly on the uplink (UL)?", "Quelle puissance appliquer, principalement en voie montante ?", "أينا قوّة إرسال <bdi dir=\"ltr\">(Puissance)</bdi> نستعملو، خاصّة في الاتجاه الطالع <bdi dir=\"ltr\">(Uplink)</bdi>؟"]
    ], true),
    SV(svgGrid, ["The scheduler fills the OFDMA PRB grid every 1 ms using time, frequency and spatial diversity.", "L'ordonnanceur remplit la grille OFDMA chaque 1 ms en exploitant temps, fréquence et espace.", "المجدول يعبّي شبكة الـ PRB كل 1 ms باستغلال الزمن والتردّد والفضاء."]),
    H(["2. The three scheduling dimensions", "2. Les trois dimensions de l'ordonnancement", "2. الأبعاد الثلاثة للتجدول"]),
    SL("g1/p013_1.webp", "Futurs Réseaux Mobiles Part 1 · Slide 25", ["Slide 25: frequency-selective scheduling using per-subband CQI.", "Slide 25 : ordonnancement sélectif en fréquence grâce au CQI par sous-bande.", "الـ slide 25: التجدول الانتقائي في التردّد باستعمال CQI لكل حزمة فرعية."]),
    TB([["Dimension", "Dimension", "البعد <bdi dir=\"ltr\">(Dimension)</bdi>"], ["Mechanism", "Mécanisme", "الآلية <bdi dir=\"ltr\">(Mécanisme)</bdi>"], ["What it exploits", "Ce qu'il exploite", "شنوّة يستغلّ <bdi dir=\"ltr\">(Exploite)</bdi>"]], [
      [["Time", "Temporelle", "الزمن <bdi dir=\"ltr\">(Temporelle)</bdi>"], ["TTI = 1 ms subframe; UE reports CQI", "TTI = 1 ms ; remontée de CQI", "كل 1 ms؛ التليفون يبعث CQI"], ["Fast fading peaks: transmit when the user's channel is momentarily strong.", "Pics de fast fading : émettre quand le canal de l'UE est favorable.", "قمم الخفوت السريع (Fast Fading): نبعثو وقت القناة تكون قوية."]],
      [["Frequency", "Fréquentielle", "التردّد <bdi dir=\"ltr\">(Fréquentielle)</bdi>"], ["Per-subband CQI; frequency-selective PRB allocation", "CQI par sous-bande ; allocation sélective de PRB", "مؤشّر CQI لكل حزمة فرعية"], ["Frequency selectivity: UE 1 may have a fade on PRB 1-5 while UE 2 has a peak there; also enables ICIC.", "Sélectivité fréquentielle : chaque UE reçoit ses meilleurs PRB ; permet aussi l'ICIC.", "تغيّر القناة حسب التردّد: كل تليفون ياخذ أحسن PRB ليه، ويمكن زادة الـ ICIC."]],
      [["Space", "Spatiale", "الفضاء <bdi dir=\"ltr\">(Spatiale)</bdi>"], ["MIMO spatial precoding (beamforming) and multi-antenna reception", "Précodage spatial MIMO (faisceaux) et réception multi-antennes", "التشكيل الفضائي MIMO والأشعة"], ["Spatial multiplexing: send multiple layers on the exact same time-frequency PRBs.", "Multiplexage spatial : transmettre plusieurs flux sur les mêmes PRB temps-fréquence.", "إرسال عدّة تدفّقات <bdi dir=\"ltr\">(Multiplexage spatial)</bdi> على نفس موارد <bdi dir=\"ltr\">(PRB)</bdi> الزمن والتردّد."]]
    ]),
    C("example", ["Worked example: why frequency-selective scheduling wins", "Exemple : pourquoi l'ordonnancement sélectif en fréquence gagne", "مثال: علاش التجدول الانتقائي في التردّد يربح"], [
      "Suppose Band A gives UE1 a CQI of 12 (high rate) and UE2 a CQI of 3 (deep fade), while Band B gives UE1 a CQI of 4 and UE2 a CQI of 13. A blind scheduler that gives both users random bands gets mediocre rates. A frequency-selective LTE scheduler reads per-subband CQI and gives Band A to UE1 and Band B to UE2: both users get top speed simultaneously!",
      "Supposons que la bande A donne CQI=12 à UE1 et CQI=3 à UE2, tandis que la bande B donne CQI=4 à UE1 et CQI=13 à UE2. Grâce au CQI par sous-bande, l'ordonnanceur attribue A à UE1 et B à UE2 : les deux obtiennent un débit maximal en même temps !",
      "افترض الحزمة A تعطي CQI=12 لـ UE1 و 3 لـ UE2، والحزمة B تعطي 4 لـ UE1 و 13 لـ UE2. المجدول الانتقائي يقرأ CQI لكل حزمة فرعية ويعطي A للأوّل و B للثاني: الزوز ياخذو أعلى صبّ في نفس الوقت!"
    ]),
    Q(["Quick check: scheduling dimensions", "Vérification rapide : dimensions de l'ordonnancement", "تثبّت بسرعة: أبعاد التجدول"], [
      { q: ["Where is the LTE scheduling function hosted?", "Où est hébergée la fonction d'ordonnancement en LTE ?", "وين موجودة وظيفة التجدول في LTE؟"],
        o: [["In the MME", "Dans le MME", "في الـ MME"], ["In the MAC layer of the eNodeB", "Dans la couche MAC de l'eNodeB", "في طبقة MAC متاع eNodeB"], ["In the PDCP layer of the UE", "Dans la couche PDCP de l'UE", "في طبقة PDCP متاع التليفون"]], a: 1,
        w: [["MME is in the core network and too slow for 1 ms radio decisions.", "Le MME est au coeur, bien trop loin pour des décisions à 1 ms.", "الـ MME في قلب الشبكة وبعيد برشا على قرارات 1 ms."], OK, ["The eNodeB controls shared channel allocation, not the UE.", "C'est l'eNodeB qui gère les canaux partagés.", "المحطّة هي اللي تقرّر موش التليفون."]],
        e: ["Slide 24: hosted by the MAC layer of the eNodeB using PHY measurements (cross-layer optimisation).", "Slide 24 : hébergée par la couche MAC de l'eNodeB (optimisation intercouches).", "الـ slide 24: في طبقة MAC متاع المحطّة."] },
      { q: ["What is the time granularity (TTI) of LTE resource allocation?", "Quelle est la granularité temporelle (TTI) de l'allocation en LTE ?", "قدّاش المدّة الزمنية TTI لتوزيع الموارد في LTE؟"],
        o: [["10 ms (one radio frame)", "10 ms (une trame)", "10 ميلي-ثانية"], ["1 ms (one subframe)", "1 ms (une sous-trame)", "1 ميلي-ثانية (تحت-إطار)"], ["20 ms", "20 ms", "20 ميلي-ثانية"]], a: 1,
        w: [["10 ms is too slow to follow fast fading.", "10 ms est trop lent pour suivre le fast fading.", "10 ms بطيئة برشا على الخفوت السريع."], OK, ["20 ms is typical for voice frames, not LTE TTI.", "20 ms est typique d'une trame voix.", "20 ms متاع الصوت موش TTI."]],
        e: ["Slide 24: TTI = 1 subframe = 1 ms in LTE.", "Slide 24 : TTI = 1 sous-trame de 1 ms en LTE.", "الـ slide 24: المدّة 1 ms."] }
    ])
  ]);

  /* ---------- p03 lesson: RR, Max-CQI, PF & I/O ---------- */
  var svgSchedIO = '<svg viewBox="0 0 580 225" xmlns="http://www.w3.org/2000/svg"><g font-size="11.5" fill="currentColor" font-family="system-ui,sans-serif">'
    + '<rect x="10" y="16" width="185" height="92" rx="7" fill="#56B4E922" stroke="#0072B2"/><text x="20" y="34" font-weight="bold">UL Inputs</text>'
    + '<text x="20" y="52">UE: PHR (power), BSR (buffer)</text><text x="20" y="70">Neighbours: OI, HII</text><text x="20" y="88">Internal eNodeB metrics</text>'
    + '<rect x="10" y="118" width="185" height="92" rx="7" fill="#009E7322" stroke="#009E73"/><text x="20" y="136" font-weight="bold">DL Inputs</text>'
    + '<text x="20" y="154">UE: CQI, PMI, RI</text><text x="20" y="172">Neighbours: RNTP (Tx power)</text><text x="20" y="190">Internal eNodeB buffers/QoS</text>'
    + '<rect x="235" y="72" width="120" height="80" rx="10" fill="#E69F0033" stroke="#E69F00" stroke-width="2"/><text x="255" y="108" font-weight="bold">eNodeB MAC</text><text x="260" y="128">Scheduler</text>'
    + '<rect x="395" y="36" width="175" height="150" rx="7" fill="#CC79A722" stroke="#CC79A7"/><text x="405" y="56" font-weight="bold">Decisions (Outputs)</text>'
    + '<text x="405" y="78">- UE to serve + data flow</text><text x="405" y="98">- HARQ process</text><text x="405" y="118">- PRBs to use</text><text x="405" y="138">- Layers + precoding (DL)</text><text x="405" y="158">- Transmit power</text>'
    + '</g><g fill="none" stroke="currentColor" stroke-width="2"><path class="flow" d="M195 62 L235 96"/><path class="flow" d="M195 164 L235 128"/><path class="flow" d="M355 112 L395 112"/></g></svg>';

  pg("p03", ["Reference scheduling algorithms and all UL/DL inputs and outputs", "Algorithmes d'ordonnancement de référence et entrées-sorties UL/DL", "خوارزميات التجدول <bdi dir=\"ltr\">(Algorithmes d'ordonnancement)</bdi> المرجعية وكل المدخلات والمخرجات <bdi dir=\"ltr\">(Entrées-sorties)</bdi>"], [
    H(["1. Three reference algorithms (not standardised!)", "1. Trois algorithmes de référence (non normalisés !)", "1. الخوارزميات الثلاثة المرجعية (موش موحّدة بالمعيار)"]),
    P([
      "Slide 28 notes an important design fact: the scheduling algorithm itself is NOT standardised by 3GPP, because it does not require interoperability between different vendors' base stations. Equipment makers compete on the smartness of their scheduler!",
      "La slide 28 rappelle un fait clé : l'algorithme d'ordonnancement n'est PAS normalisé par le 3GPP car il ne requiert pas d'interfonctionnement entre équipements. Chaque équipementier optimise le sien.",
      "الـ slide 28 تذكر حاجة مهمّة: خوارزمية التجدول موش مفروضة من 3GPP خاطر ما تستحقش توافق بين مصنّعين مختلفين، وكل مصنّع يتنافس بالخوارزمية متاعو."
    ]),
    SL("g1/p014_2.webp", "Futurs Réseaux Mobiles Part 1 · Slide 28", ["Slide 28: Round Robin (RR), Max-CQI and Proportional Fair (PF).", "Slide 28 : Round Robin (RR), Max-CQI et Proportional Fair (PF).", "الـ slide 28: مقارنة RR و Max-CQI و Proportional Fair."]),
    TB([["Algorithm", "Algorithme", "الخوارزمية <bdi dir=\"ltr\">(Algorithme)</bdi>"], ["Rule", "Règle", "القاعدة"], ["Throughput vs Fairness", "Débit vs Équité", "الصبّ <bdi dir=\"ltr\">(Débit)</bdi> مقابل العدالة <bdi dir=\"ltr\">(Équité)</bdi>"]], [
      ["Round Robin (RR)", ["Serve UEs strictly in turn, ignoring radio conditions.", "À tour de rôle sans tenir compte du canal.", "بالدور بلا اعتبار لجودة القناة <bdi dir=\"ltr\">(canal)</bdi>."], ["Fair in time, but low total cell throughput.", "Équitable mais peu efficace en débit total.", "عادل في الوقت أمّا صبّ الخلية <bdi dir=\"ltr\">(débit total)</bdi> ضعيف."]],
      ["Max-CQI", ["Always pick the UE with the highest instantaneous channel quality.", "Alloue aux UE ayant les meilleures conditions radio.", "ديما يختار التليفون اللي عندو أحسن CQI."], ["Maximises total throughput, but unfair: cell-edge UEs starve.", "Maximise le débit total mais non équitable : bordure jamais servie.", "أعلى صبّ جملي <bdi dir=\"ltr\">(débit total)</bdi> أمّا ظالم: حافة الخلية <bdi dir=\"ltr\">(bordure)</bdi> ما تتخدمش."]],
      ["Proportional Fair (PF)", ["Pick the UE maximising instantaneous rate divided by past average rate.", "Maximise débit instantané atteignable / débit moyen passé.", "يختار أعلى نسبة: الصبّ اللحظي <bdi dir=\"ltr\">(débit instantané)</bdi> على الصبّ المعدّل <bdi dir=\"ltr\">(débit moyen passé)</bdi>."], ["Best trade-off: exploits radio peaks AND guarantees fairness.", "Compromis entre RR et Max-CQI : canal et équité.", "أحسن توازن بين جودة القناة <bdi dir=\"ltr\">(canal)</bdi> والعدالة <bdi dir=\"ltr\">(équité)</bdi>."]]
    ]),
    M("i^*(t) = \\arg\\max_i \\frac{R_i(t)}{\\overline{R}_i(t)}", ["Proportional Fair selection rule: same average rate -> best instant channel wins; same instant channel -> least-served UE wins (Slide 29).", "Règle Proportional Fair : à débits moyens égaux -> meilleur canal instantané ; à canaux égaux -> UE le moins servi (Slide 29).", "قاعدة Proportional Fair: نفس المعدّل -> أحسن قناة لحظية؛ نفس القناة -> اللي خذا أقلّ قبل."]),
    C("intuition", ["Why PF never starves a cell-edge user", "Pourquoi PF n'affame jamais la bordure", "علاش PF ما يحرمش حافة الخلية"], [
      "If a cell-edge user is not served for several milliseconds, its past average throughput in the denominator shrinks toward zero. That makes its ratio explode upward until it beats the cell-centre user and gets a turn right at its own local fading peak!",
      "Si un UE en bordure attend plusieurs millisecondes, son débit moyen au dénominateur diminue, faisant grimper son ratio jusqu'à ce qu'il passe devant et soit servi sur son propre pic de canal !",
      "كان تليفون في حافة الخلية <bdi dir=\"ltr\">(bordure)</bdi> يستنّى شويّة ميلي-ثواني، المعدّل <bdi dir=\"ltr\">(débit moyen)</bdi> متاعو في المقام يصغار، فالنسبة متاعو تكبر حتّى يفوت تليفون المركز ويتخدم في أحسن لحظة ليه."
    ]),
    H(["2. Scheduler inputs and outputs (Slides 30-31)", "2. Entrées et sorties de l'ordonnanceur (Slides 30-31)", "2. مدخلات ومخرجات المجدول"]),
    SL("g1/p015_2.webp", "Futurs Réseaux Mobiles Part 1 · Slide 30", ["Slide 30: exact UL and DL inputs (memorise the acronyms!).", "Slide 30 : entrées UL et DL exactes (acronymes à maîtriser !).", "الـ slide 30: كل مدخلات الاتجاه الطالع والنازل."]),
    SV(svgSchedIO, ["Inputs from UEs and neighbouring eNodeBs feed the MAC scheduler, which outputs per-TTI allocations.", "Les entrées UE et eNodeB voisins alimentent l'ordonnanceur MAC qui produit les décisions à chaque TTI.", "المدخلات من التليفونات والمحطّات الجيران تغذّي المجدول اللي يخرج القرارات كل TTI."]),
    C("example", ["Worked numeric example: Proportional Fair in action", "Exemple numérique : Proportional Fair en action", "مثال بالأرقام: حساب Proportional Fair"], [
      "Two UEs compete for a PRB. UE1 (near tower) has instant rate R1 = 40 Mbps and past average 20 Mbps -> PF metric = 40/20 = 2.0. UE2 (cell edge) has instant rate R2 = 10 Mbps and past average 4 Mbps -> PF metric = 10/4 = 2.5. Even though Max-CQI would pick UE1 (40 > 10), Proportional Fair picks UE2 because 2.5 > 2.0!",
      "Deux UE se disputent un PRB. UE1 (centre) : R1 = 40 Mbit/s, moyenne 20 Mbit/s -> métrique PF = 40/20 = 2,0. UE2 (bordure) : R2 = 10 Mbit/s, moyenne 4 Mbit/s -> métrique PF = 10/4 = 2,5. Max-CQI choisirait UE1, mais PF choisit UE2 car 2,5 > 2,0 !",
      "زوز تليفونات يتنافسو على PRB. الأوّل في المركز: 40 على 20 يعطي 2.0. الثاني في الحافة: 10 على 4 يعطي 2.5. خوارزمية Max-CQI تختار الأوّل، أمّا Proportional Fair تختار الثاني خاطر 2.5 أكبر من 2.0!"
    ]),
    Q(["Quick check: algorithms and I/O", "Vérification rapide : algorithmes et entrées-sorties", "تثبّت بسرعة: الخوارزميات والمدخلات"], [
      { q: ["Which three indicators are reported by the UE for Downlink scheduling (Slide 30)?", "Quels trois indicateurs sont remontés par l'UE pour la voie descendante (Slide 30) ?", "شنوّة الثلاثة مؤشّرات اللي يبعثهم التليفون للاتجاه النازل؟"],
        o: [["PHR, BSR, OI", "PHR, BSR, OI", "المؤشّرات PHR و BSR و OI"], ["CQI, PMI, RI", "CQI, PMI, RI", "المؤشّرات CQI و PMI و RI"], ["RNTP, HII, OI", "RNTP, HII, OI", "المؤشّرات RNTP و HII و OI"]], a: 1,
        w: [["PHR and BSR are UL UE reports; OI is from neighbouring eNodeBs.", "PHR et BSR sont en UL ; OI vient des eNodeB voisins.", "الـ PHR و BSR متاع الاتجاه الطالع."], OK, ["RNTP, HII and OI come from neighbouring eNodeBs, not the UE.", "RNTP, HII et OI proviennent des eNodeB voisins.", "هاذم يجيو من المحطّات الجيران."]],
        e: ["Slide 30: DL UE feedback = CQI (channel quality), PMI (preferred precoding matrix), RI (rank indicator / spatial layers).", "Slide 30 : DL UE = CQI, PMI (précodage), RI (nombre de couches spatiales).", "الـ slide 30: في النازل التليفون يبعث CQI و PMI و RI."] },
      { q: ["Which indicator is exchanged between neighbouring eNodeBs for Downlink interference coordination?", "Quel indicateur est reçu des eNodeB voisins pour la voie descendante ?", "شكون المؤشّر اللي يجي من المحطّات الجيران في الاتجاه النازل؟"],
        o: [["BSR (Buffer Status Report)", "BSR (Buffer Status Report)", "مؤشّر BSR"], ["RNTP (Relative Narrowband Tx Power)", "RNTP (Relative Narrowband Tx Power)", "مؤشّر RNTP"], ["PHR (Power Headroom Report)", "PHR (Power Headroom Report)", "مؤشّر PHR"]], a: 1,
        w: [["BSR is sent by the UE for UL scheduling.", "BSR est envoyé par l'UE pour l'UL.", "الـ BSR يبعثو التليفون في الطالع."], OK, ["PHR is sent by the UE for UL power.", "PHR est envoyé par l'UE pour l'UL.", "الـ PHR يبعثو التليفون في الطالع."]],
        e: ["Slide 30: RNTP (per PRB) for DL; OI (Overload Indication) and HII (High Interference Indicator) for UL.", "Slide 30 : RNTP en DL ; OI et HII en UL.", "الـ slide 30: في النازل RNTP وفي الطالع OI و HII."] }
    ])
  ]);

  /* ---------- p04 lesson: ICIC ---------- */
  var svgIcic = '<svg viewBox="0 0 580 205" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor" font-family="system-ui,sans-serif">'
    + '<text x="20" y="22" font-weight="bold" fill="#0072B2">1. FFR (Fractional Frequency Reuse)</text>'
    + '<text x="310" y="22" font-weight="bold" fill="#009E73">2. Soft Frequency Reuse (SFR)</text>'
    + '<rect x="20" y="45" width="70" height="80" fill="#56B4E944" stroke="#0072B2"/><text x="34" y="90">Cell 1</text><text x="32" y="106">Edge</text>'
    + '<rect x="90" y="110" width="70" height="15" fill="none" stroke="#999" stroke-dasharray="3 2"/><text x="98" y="104" font-size="10">0 W (banned)</text>'
    + '<rect x="160" y="75" width="90" height="50" fill="#0072B233" stroke="#0072B2"/><text x="174" y="105">Centre (all)</text>'
    + '<line x1="20" y1="125" x2="260" y2="125" stroke="currentColor" stroke-width="2"/><text x="110" y="145">Frequency</text>'
    + '<rect x="310" y="38" width="75" height="87" fill="#D55E0044" stroke="#D55E00" stroke-width="2"/><text x="320" y="75">High Power</text><text x="326" y="92">(Edge)</text>'
    + '<rect x="385" y="82" width="165" height="43" fill="#009E7333" stroke="#009E73" stroke-width="2"/><text x="415" y="108">Lower Power (Centre)</text>'
    + '<line x1="310" y1="125" x2="560" y2="125" stroke="currentColor" stroke-width="2"/><text x="410" y="145">Frequency</text>'
    + '<text x="20" y="178">FFR forbids neighbours from using the protected sub-band; Soft Reuse uses all bands with higher power on edge sub-bands.</text>'
    + '</g></svg>';

  pg("p04", ["Protecting cell-edge users under frequency reuse 1: static, semi-static, dynamic ICIC, FFR and Soft Reuse", "Protéger les UE en bordure en motif unité : ICIC statique, semi-statique, dynamique, FFR et Soft Reuse", "حماية حافة الخلية في معامل إعادة 1: أنواع ICIC و FFR و Soft Reuse"], [
    H(["1. Intuition: why LTE needs ICIC instead of GSM clusters", "1. Intuition : pourquoi le LTE utilise l'ICIC au lieu des motifs GSM", "1. الفكرة: علاش LTE يستعمل ICIC عوض موتيفات GSM"]),
    C("intuition", ["Sharing the whole spectrum without shouting over your neighbour", "Partager tout le spectre sans crier sur son voisin", "تقاسم الطيف الكل بلا ما تشوّش على جارك"], [
      "In GSM, neighbouring cells never used the same frequencies (cluster K = 7 or 9), which cut interference but wasted 6/7 of the band per cell. In UMTS/HSPA, reuse factor 1 worked thanks to robust spreading codes. In LTE OFDMA, reuse factor is also 1, so inter-cell interference is a direct collision between Resource Blocks (PRBs). ICIC fixes this cleanly: keep the full band for cell-centre users (who have strong signal) and coordinate protected low-interference PRBs for cell-edge users!",
      "En GSM, le motif de réutilisation (K=7 ou 9) évitait les collisions mais divisait le spectre par K. En UMTS/HSPA, la réutilisation unité reposait sur des codes robustes. En LTE OFDMA (motif unité), l'interférence est une collision de PRB. L'ICIC protège des ressources coordonnées pour les UE en bordure tout en laissant le reste aux UE du centre.",
      "في GSM كنا نقسمو الترددات بموتيف K=7 باش ما يصيرش تداخل، أمّا هذا يضيّع الطيف. في LTE نستعملو كل الطيف في كل خلية (معامل 1)، فالتداخل يولّي تصادم بين كتل PRB. الـ ICIC يحلّ المشكل: يحمي موارد معيّنة بالتنسيق مع الجيران للتليفونات اللي في حافة الخلية، ويخلّي الباقي لتليفونات المركز."
    ]),
    SL("g1/p017_2.webp", "Futurs Réseaux Mobiles Part 1 · Slide 34", ["Slide 34: protected resources for cell-edge UEs, unprotected resources for cell-centre UEs.", "Slide 34 : ressources protégées pour la bordure de cellule, non protégées pour le centre.", "الـ slide 34: الموارد المحميّة لحافة الخلية وغير المحميّة للمركز."]),
    H(["2. Three time-scales of ICIC coordination (Slide 35)", "2. Les trois échelles de coordination ICIC (Slide 35)", "2. المستويات الثلاثة لتنسيق ICIC"]),
    SL("g1/p018_1.webp", "Futurs Réseaux Mobiles Part 1 · Slide 35", ["Slide 35: static, semi-static and dynamic coordination.", "Slide 35 : coordination statique, semi-statique et dynamique.", "الـ slide 35: التنسيق الساكن، شبه الساكن والديناميكي."]),
    TB([["Type", "Type", "النوع"], ["Update latency", "Latence d'échange", "زمن التحديث <bdi dir=\"ltr\">(Latence d'échange)</bdi>"], ["What it can track", "Ce qu'il peut suivre", "شنوّة ينجّم يتبّع"]], [
      [["Static", "Statique", "ساكن <bdi dir=\"ltr\">(Statique)</bdi>"], ["Fixed or ~1 day", "Fixe ou de l'ordre de la journée", "ثابت ولا مرّة في النهار"], ["Long-term average load only.", "Charge moyenne uniquement.", "الحمل المعدّل <bdi dir=\"ltr\">(Charge moyenne)</bdi> على المدى الطويل برك."]],
      [["Semi-static", "Semi-statique", "شبه ساكن <bdi dir=\"ltr\">(Semi-statique)</bdi>"], ["Tens to hundreds of ms", "Dizaine à centaine de ms", "عشرات لمئات الميلي-ثواني"], ["Adapts to traffic variations, NOT fast radio channel variations.", "S'adapte au trafic, mais PAS aux variations rapides du canal radio.", "يتأقلم مع تبدّل الحركة <bdi dir=\"ltr\">(trafic)</bdi>، أمّا ما يتبّعش تغيّرات القناة <bdi dir=\"ltr\">(canal radio)</bdi> السريعة."]],
      [["Dynamic", "Dynamique", "ديناميكي <bdi dir=\"ltr\">(Dynamique)</bdi>"], ["~1 ms", "De l'ordre de la milliseconde", "في حدود 1 ميلي-ثانية"], ["Follows fast radio channel variations in real time.", "Suit les variations rapides du canal radio.", "يتبّع تغيّرات القناة الراديو <bdi dir=\"ltr\">(canal radio)</bdi> لحظة بلحظة."]]
    ]),
    H(["3. Two ICIC families: FFR vs Soft Reuse (Slide 37)", "3. Deux familles d'ICIC : FFR et Soft Reuse (Slide 37)", "3. العائلتين متاع ICIC: FFR و Soft Reuse"]),
    SV(svgIcic, ["FFR bans neighbours from the protected sub-band; Soft Reuse keeps 100% spectrum active by boosting power on the edge sub-band and lowering it on the rest.", "FFR interdit la sous-bande protégée aux voisins ; Soft Reuse garde tout le spectre actif en augmentant la puissance sur les ressources protégées.", "في FFR نمنعو الجيران من الحزمة المحميّة؛ في Soft Reuse نعطيو قوّة أعلى للموارد المحميّة وقوّة أقلّ للباقي."]),
    C("example", ["Worked comparison: 3 neighbouring cells with 30 PRBs", "Exemple comparé : 3 cellules voisines avec 30 PRB", "مثال: 3 خلايا جيران عندهم 30 PRB"], [
      "Under FFR, we reserve 15 PRBs for cell centres (reuse 1) and split the remaining 15 PRBs into 3 disjoint groups of 5 PRBs (cell 1 gets PRBs 16-20, cell 2 gets 21-25, cell 3 gets 26-30; neighbours transmit 0 W on them). Under Soft Reuse, cell 1 transmits at high power on PRBs 1-10 (for its edge) and lower power on PRBs 11-30 (for its centre), while cell 2 uses high power on 11-20 and cell 3 on 21-30. Soft Reuse achieves higher peak spectral efficiency because no PRB is left completely unused.",
      "En FFR, on réserve 15 PRB au centre (réutilisation 1) et on partage les 15 autres en 3 groupes disjoints de 5 PRB interdits aux voisins. En Soft Reuse, la cellule 1 émet à forte puissance sur PRB 1-10 (bordure) et à faible puissance sur 11-30 (centre), et les voisines décalent leur bande haute puissance. Soft Reuse exploite 100 % du spectre.",
      "في FFR نخليو 15 PRB للمركز، ونقسمو الـ 15 الباقيين لـ 3 مجموعات من 5 PRB ممنوعين على الجيران. أمّا في Soft Reuse، الخلية 1 تبعث بقوّة عالية على 1-10 لحافتها وبقوّة منخفضة على 11-30 لمركزها، والجيران يبدّلو الحزمة عالية القوّة. هكّا الطيف الكل يخدم."
    ]),
    Q(["Quick check: ICIC", "Vérification rapide : ICIC", "تثبّت بسرعة: ICIC"], [
      { q: ["In LTE, ICIC is closely tied to which other radio function?", "En LTE, l'ICIC est étroitement lié à quelle autre fonction ?", "في LTE، الـ ICIC مربوط بشدّة بأينا وظيفة أخرى؟"],
        o: [["Authentication in HSS", "Authentification dans le HSS", "التوثيق في HSS"], ["Scheduling (the scheduler allocates protected PRBs to edge UEs)", "L'ordonnancement (le scheduler alloue les PRB protégés aux UE de bordure)", "التجدول (المجدول يعطي الموارد المحميّة لحافة الخلية)"], ["IP address allocation in P-GW", "Allocation IP dans la P-GW", "توزيع IP في P-GW"]], a: 1,
        w: [["HSS is in the core, unrelated to PRBs.", "Le HSS est au coeur.", "الـ HSS في القلب."], OK, ["P-GW has no visibility on radio PRBs.", "La P-GW ne voit pas les PRB radio.", "الـ P-GW ما تشوفش الـ PRB."]],
        e: ["Slide 37: the scheduler is responsible for allocating ICIC-protected resources to the UEs that need them.", "Slide 37 : il est de la responsabilité du scheduler d'allouer les ressources protégées -> ICIC est étroitement lié au scheduling.", "الـ slide 37: المجدول هو اللي يوزّع الموارد المحميّة."] },
      { q: ["Which ICIC technique creates protected resources by forbidding neighbouring cells from using a sub-band?", "Quelle technique ICIC crée une sous-bande protégée en interdisant aux cellules voisines de l'utiliser ?", "أينا تقنية ICIC تمنع الخلايا الجيران من استعمال حزمة فرعية محميّة؟"],
        o: [["Fractional Frequency Reuse (FFR)", "Réutilisation fractionnaire de fréquences (FFR)", "إعادة الاستعمال الجزئية FFR"], ["Soft Reuse", "Réutilisation souple (Soft Reuse)", "إعادة الاستعمال المرنة Soft Reuse"], ["Round Robin", "Round Robin", "خوارزمية Round Robin"]], a: 0,
        w: [OK, ["Soft Reuse assigns higher transmit power rather than forbidding neighbours.", "Soft Reuse assigne une puissance supérieure aux ressources protégées.", "في Soft Reuse نعطيو قوّة أعلى بلا منع كامل."], ["Round Robin is a scheduler, not an ICIC family.", "Round Robin est un ordonnanceur.", "الـ Round Robin مجدول موش ICIC."]],
        e: ["Slide 37: FFR forbids neighbours; Soft Reuse boosts power on protected resources.", "Slide 37 : FFR interdit aux voisines ; Soft Reuse assigne une puissance supérieure.", "الـ slide 37: الـ FFR تمنع الجيران و Soft Reuse ترفع القوّة."] }
    ])
  ]);

  /* ---------- p05 quiz (graded, 14 items) ---------- */
  pg("p05", ["Graded QCM covering Scheduling and ICIC (Part 1 slides 23-37)", "QCM noté couvrant l'ordonnancement et l'ICIC (slides 23 à 37)", "أسئلة اختيار منقّطة على التجدول و ICIC"], [
    Q(["Module 1 Graded QCM (14 questions)", "QCM noté Module 1 (14 questions)", "اختبار الموديل 1 (14 سؤال)"], [
      { q: ["Scheduling in LTE belongs to which design class?", "Dans quelle classe de fonctions entre l'ordonnancement en LTE ?", "في أينا صنف من التحسين يدخل التجدول في LTE؟"],
        o: [["Strict single-layer isolation", "Isolation stricte monocouche", "عزل طبقة وحدة"], ["Cross-layer optimisation (MAC using PHY measurements)", "Optimisation intercouches (MAC exploitant les mesures PHY)", "تحسين بين الطبقات (MAC يستعمل قياسات PHY)"], ["Application-layer routing", "Routage couche application", "توجيه طبقة التطبيق"]], a: 1,
        w: [["LTE breaks strict OSI isolation for radio efficiency.", "Le LTE dépasse l'isolation stricte.", "الـ LTE يعتمد على التعاون بين الطبقات."], OK, ["Scheduling is Layer 2/1, not Layer 7.", "L'ordonnancement est couche 2/1.", "التجدول في الطبقة 2 و 1."]],
        e: ["Slide 24: cross-layer optimisation is a strong characteristic of LTE.", "Slide 24 : optimisation intercouches, caractéristique forte du LTE.", "الـ slide 24: تحسين بين الطبقات."] },
      { q: ["Why is the LTE scheduling algorithm NOT standardised by 3GPP?", "Pourquoi l'algorithme d'ordonnancement LTE n'est-il pas normalisé par le 3GPP ?", "علاش خوارزمية التجدول موش مفروضة من 3GPP؟"],
        o: [["Because it does not require interoperability between different equipments", "Parce qu'il ne requiert pas d'interfonctionnement avec d'autres équipements", "خاطر ما تستحقش توافق بين تجهيزات مختلفة"], ["Because LTE does not use a scheduler", "Parce que le LTE n'a pas d'ordonnanceur", "خاطر LTE ما فيهوش مجدول"], ["Because scheduling is done manually", "Parce que c'est fait manuellement", "خاطر يتعمل باليد"]], a: 0,
        w: [OK, ["LTE relies heavily on dynamic scheduling.", "Le LTE repose sur l'ordonnancement dynamique.", "الـ LTE يرتكز على التجدول الديناميكي."], ["Decisions happen every 1 ms automatically.", "Les décisions se font toutes les 1 ms.", "القرار يتعمل كل 1 ms أوتوماتيكيا."]],
        e: ["Slide 28: not standardised because no inter-equipment interoperability is needed.", "Slide 28 : non normalisé car aucun interfonctionnement requis.", "الـ slide 28: ما تستحقش توافق بين تجهيزات."] },
      { q: ["Which scheduler maximises total cell throughput but starves cell-edge UEs?", "Quel ordonnanceur maximise le débit total mais prive les UE en bordure ?", "أينا مجدول يرفع الصبّ الجملي لأقصى حدّ أمّا يحرم حافة الخلية؟"],
        o: [["Round Robin", "Round Robin", "مجدول Round Robin"], ["Max-CQI", "Max-CQI", "مجدول Max-CQI"], ["Proportional Fair", "Proportional Fair", "مجدول Proportional Fair"]], a: 1,
        w: [["Round Robin is fair to edge UEs.", "Round Robin sert aussi la bordure.", "الـ Round Robin عادل."], OK, ["PF balances throughput and fairness.", "PF assure un compromis équitable.", "الـ PF يوازن بين الصبّ والعدالة."]],
        e: ["Slide 28: Max-CQI maximises system throughput but is unfair to poor-channel UEs.", "Slide 28 : Max-CQI maximise le débit total mais n'est pas équitable.", "الـ slide 28: Max-CQI يعطي أعلى صبّ بلا عدالة."] },
      { q: ["Under Proportional Fair, if two UEs have the SAME instantaneous channel quality, which one is served first?", "Avec Proportional Fair, à qualités instantanées similaires, quel UE est servi en priorité ?", "في Proportional Fair، كان زوز تليفونات عندهم نفس جودة القناة توّا، شكون يتخدم الأوّل؟"],
        o: [["The UE that has received the LOWEST average throughput so far", "L'UE ayant reçu le débit moyen le plus faible jusque-là", "التليفون اللي خذا أقلّ صبّ معدّل حتّى توّا"], ["The UE that has received the HIGHEST average throughput so far", "L'UE ayant reçu le débit moyen le plus élevé", "التليفون اللي خذا أعلى صبّ قبل"], ["Random choice", "Choix aléatoire", "اختيار عشوائي"]], a: 0,
        w: [OK, ["Higher past average makes the denominator larger, lowering the PF metric.", "Un débit moyen élevé diminue le ratio PF.", "معدّل كبير يصغّر النسبة."], ["PF is deterministic on the ratio R/R_avg.", "PF maximise R/R_moy.", "الـ PF يحسب النسبة بدقّة."]],
        e: ["Slide 29: smaller past average throughput -> larger R(t)/R_avg -> higher priority.", "Slide 29 : débit moyen plus faible -> ratio plus grand -> priorité.", "الـ slide 29: اللي خذا أقلّ قبل ياخذ الأولوية."] },
      { q: ["What does PHR stand for in UL scheduling inputs?", "Que signifie PHR dans les entrées d'ordonnancement UL ?", "شنوّة معنى PHR في مدخلات الاتجاه الطالع؟"],
        o: [["Packet Header Ratio", "Packet Header Ratio", "نسبة الترويسة"], ["Power Headroom Report (available UE power reserve)", "Power Headroom Report (réserve de puissance de l'UE)", "تقرير احتياطي القوّة المتوفّرة في التليفون"], ["Physical Hopping Rule", "Physical Hopping Rule", "قاعدة القفز"]], a: 1,
        w: [["Incorrect acronym.", "Mauvais acronyme.", "تفسير غالط."], OK, ["Incorrect acronym.", "Mauvais acronyme.", "تفسير غالط."]],
        e: ["Slide 30: PHR = Power Headroom Report, sent by the UE for UL scheduling.", "Slide 30 : PHR = réserve de puissance remontée par l'UE en UL.", "الـ slide 30: احتياطي القوّة متاع التليفون."] },
      { q: ["What does BSR report to the eNodeB?", "Qu'indique le BSR à l'eNodeB ?", "شنوّة يبلّغ الـ BSR للمحطّة؟"],
        o: [["The UE's buffer state (amount of UL data waiting to be sent)", "L'état des buffers de l'UE (données UL en attente)", "حالة الذاكرة المؤقّتة (قدّاش فمّا بيانات تستنّى في الطالع)"], ["The neighbour cell's interference", "L'interférence des voisins", "تداخل الخلايا الجيران"], ["The preferred MIMO precoder", "Le précodeur MIMO préféré", "التشكيل الفضائي المفضّل"]], a: 0,
        w: [OK, ["Neighbour UL interference is OI/HII.", "C'est OI/HII.", "هذاك OI و HII."], ["Preferred precoder is PMI.", "C'est le PMI.", "هذاك PMI."]],
        e: ["Slide 30: BSR = Buffer Status Report, reported by the UE for UL.", "Slide 30 : BSR = Buffer Status Report (état des buffers UE en UL).", "الـ slide 30: حالة الـ buffers في التليفون."] },
      { q: ["Which two indicators are received from neighbouring eNodeBs for UPLINK scheduling?", "Quels deux indicateurs sont reçus des eNodeB voisins pour la voie montante ?", "شنوّة الزوز مؤشّرات اللي يجيو من المحطّات الجيران في الاتجاه الطالع؟"],
        o: [["OI (Overload Indication) and HII (High Interference Indicator)", "OI (indicateur de surcharge) et HII (indicateur d'interférence élevée)", "مؤشّر الحمل الزائد OI ومؤشّر التداخل العالي HII"], ["CQI and RI", "CQI et RI", "المؤشّرين CQI و RI"], ["RNTP and PMI", "RNTP et PMI", "المؤشّرين RNTP و PMI"]], a: 0,
        w: [OK, ["CQI and RI come from the UE for DL.", "CQI et RI viennent de l'UE pour le DL.", "هاذم من التليفون في النازل."], ["RNTP is DL neighbour; PMI is DL UE.", "RNTP est DL voisin ; PMI est DL UE.", "هاذم متاع النازل."]],
        e: ["Slide 30: UL neighbour indicators = OI and HII.", "Slide 30 : entrées des eNodeB voisins en UL = OI et HII.", "الـ slide 30: في الطالع هما OI و HII."] },
      { q: ["In Scheduler outputs (Slide 31), which decision applies to DOWNLINK ONLY?", "Dans les décisions de l'ordonnanceur (Slide 31), laquelle s'applique au DL uniquement ?", "في مخرجات المجدول (slide 31)، أينا قرار يخصّ الاتجاه النازل برك؟"],
        o: [["UE to serve", "UE à servir", "التليفون المخدوم"], ["Number of spatial layers and precoding", "Nombre de couches et précodage", "عدد الطبقات الفضائية والتشكيل المسبق"], ["PRBs to use", "PRB à utiliser", "الـ PRB المستعملة"]], a: 1,
        w: [["Applies to both UL and DL.", "Valable en UL et DL.", "في الزوز."], OK, ["PRBs are allocated in both UL and DL.", "Les PRB sont alloués en UL et DL.", "الـ PRB في الزوز."]],
        e: ["Slide 31 explicitly notes: 'Nombre de couches et précodage (DL uniquement)'.", "Slide 31 : « Nombre de couches et précodage (DL uniquement) ».", "الـ slide 31 تذكرها صراحة للنازل برك."] },
      { q: ["In OFDMA (LTE), how is inter-cell interference modelled?", "En OFDMA (LTE), comment l'interférence intercellulaire est-elle considérée ?", "في OFDMA (LTE)، كيفاش نعتبرو التداخل بين الخلايا؟"],
        o: [["As a collision between Resource Blocks (PRBs) degrading SINR", "Comme une collision entre blocs de ressources dégradant le SINR", "كتصادم بين كتل الموارد ينقّص الـ SINR"], ["As thermal noise only", "Comme un simple bruit thermique", "كتشويش حراري برك"], ["It does not exist in LTE", "Elle n'existe pas en LTE", "ما فمّاش تداخل في LTE"]], a: 0,
        w: [OK, ["Thermal noise is distinct from co-channel RB collisions.", "Le bruit thermique est distinct des collisions de RB.", "التشويش الحراري حاجة أخرى."], ["With reuse factor 1, inter-cell interference is the main capacity limiter.", "En motif unité, c'est le principal facteur limitant.", "مع معامل 1 التداخل هو أكبر عائق للسعة."]],
        e: ["Slide 32: performance depends on collision probability and its impact on SINR.", "Slide 32 : probabilité de collision entre blocs de ressources et impact sur le SINR.", "الـ slide 32: تصادم بين كتل الموارد وتأثيرو على SINR."] },
      { q: ["What frequency reuse factor does LTE use?", "Quel motif de réutilisation de fréquences utilise le LTE ?", "شنوّة معامل إعادة استعمال الترددات في LTE؟"],
        o: [["K = 7 like GSM", "K = 7 comme le GSM", "معامل K = 7 كيف GSM"], ["Reuse factor 1 (all cells share the whole band) plus ICIC", "Motif de réutilisation unité (K = 1) complété par l'ICIC", "معامل إعادة استعمال 1 مع ICIC"], ["K = 12", "K = 12", "معامل K = 12"]], a: 1,
        w: [["K = 7 is GSM, not LTE.", "K = 7 est typique du GSM.", "هذا متاع GSM."], OK, ["K = 12 is not used in LTE.", "K = 12 n'est pas utilisé en LTE.", "موش مستعمل في LTE."]],
        e: ["Slide 33: LTE uses reuse factor 1 combined with ICIC.", "Slide 33 : déploiement selon un motif de réutilisation unité avec ICIC.", "الـ slide 33: معامل وحدة مع ICIC."] },
      { q: ["To which UEs are ICIC-protected resources allocated?", "À quels UE sont destinées les ressources protégées par l'ICIC ?", "لشكون نعطيو الموارد المحميّة بـ ICIC؟"],
        o: [["UEs in the cell centre", "Aux UE situés au centre de la cellule", "للتليفونات اللي في مركز الخلية"], ["UEs severely affected by interference, practically at the cell edge", "Aux UE sévèrement affectés par l'interférence, en bordure de cellule", "للتليفونات اللي في حافة الخلية وتعاني من التداخل"], ["Only idle UEs", "Uniquement aux UE en veille", "للتليفونات في حالة راحة برك"]], a: 1,
        w: [["Cell-centre UEs get unprotected resources.", "Les UE du centre reçoivent les ressources non protégées.", "المركز ياخذ الموارد غير المحميّة."], OK, ["Idle UEs do not receive data PRBs.", "Les UE en veille n'ont pas de PRB data.", "التليفون في الراحة ما ياخذش موارد بيانات."]],
        e: ["Slide 34: protected resources -> cell-edge UEs; unprotected -> cell-centre UEs.", "Slide 34 : ressources protégées -> bordure ; non protégées -> centre.", "الـ slide 34: المحميّة للحافة وغير المحميّة للمركز."] },
      { q: ["Semi-static ICIC exchanges coordination messages with a latency of tens to hundreds of ms. What can it adapt to?", "La coordination ICIC semi-statique (latence de dizaines à centaines de ms) permet de s'adapter à", "التنسيق شبه الساكن (عشرات لمئات ms) ينجّم يتأقلم مع"],
        o: [["Both traffic changes and fast radio fading", "Trafic et variations rapides du canal radio", "الحركة وتغيّرات القناة السريعة"], ["Traffic conditions, but NOT fast radio channel variations", "Aux conditions de trafic, mais pas aux variations rapides du canal radio", "ظروف الحركة، أمّا ما يتبّعش تغيّرات القناة السريعة"], ["Nothing, it is permanently fixed", "Rien, elle est fixe", "حتّى شي، ثابت"]], a: 1,
        w: [["Only dynamic ICIC (~1 ms) tracks fast channel variations.", "Seule l'ICIC dynamique (~1 ms) suit le canal radio.", "كان الديناميكي يتبّع القناة السريعة."], OK, ["Permanently fixed is static ICIC.", "Fixe correspond à l'ICIC statique.", "الثابت هو الساكن."]],
        e: ["Slide 35: semi-static adapts to traffic, dynamic (~1 ms) tracks radio channel variations.", "Slide 35 : semi-statique -> trafic ; dynamique (~1 ms) -> canal radio.", "الـ slide 35: شبه الساكن للحركة برك."] },
      { tf: true, q: ["Soft Reuse creates protected resources by assigning them a higher transmit power than other resources.", "La réutilisation souple (Soft Reuse) crée des ressources protégées en leur assignant une puissance supérieure aux autres.", "طريقة Soft Reuse تحمي الموارد بأنّها تعطيهم قوّة إرسال أعلى من الموارد الأخرى."],
        e: ["Slide 37: Soft Reuse boosts power on protected PRBs while FFR forbids neighbours from using them.", "Slide 37 : Soft Reuse assigne une puissance supérieure ; FFR interdit la sous-bande aux voisins.", "الـ slide 37: Soft Reuse ترفع القوّة على الموارد المحميّة."] },
      { q: ["Besides radio quality and fairness, which priorities must a real LTE scheduler handle (Slide 29)?", "Outre la qualité radio et l'équité, quelles priorités un ordonnanceur LTE doit-il intégrer (Slide 29) ?", "بخلاف الجودة والعدالة، أينا أولويات لازم يحترمها المجدول؟"],
        o: [["Guaranteed-rate/latency services (voice/streaming) vs best-effort (FTP/HTTP), HARQ retransmissions and emergency calls", "Services garantis (voix/streaming) vs best effort (FTP/HTTP), retransmissions HARQ et appels d'urgence", "الخدمات المضمونة مقابل best effort، إعادة إرسال HARQ ومكالمات الطوارئ"], ["Only FTP traffic", "Uniquement le trafic FTP", "حركة FTP برك"], ["Only billing plan price", "Uniquement le prix du forfait", "سوم الاشتراك برك"]], a: 0,
        w: [OK, ["FTP is best-effort, lower priority than voice/emergency.", "FTP est best effort, moins prioritaire.", "الـ FTP أولويتو أقلّ."], ["QoS classes and HARQ are technical priorities.", "QoS et HARQ sont les priorités techniques.", "الأولويات تقنية."]],
        e: ["Slide 29 lists QoS classes, initial vs HARQ retransmissions, emergency services and inter-cell ICIC requests.", "Slide 29 : classes de service, HARQ, urgences et requêtes ICIC.", "الـ slide 29 تعدّدهم الكل."] }
    ], true),
    { t: "h2", text: { en: "Flashcards", fr: "Cartes de révision", aeb: "بطاقات المراجعة" } },
    { t: "flash", cards: [
      { id: "m1-where", q: { en: "In which layer does the scheduler sit?", fr: "Dans quelle couche se trouve l'ordonnanceur ?" }, a: { en: "In the MAC layer of the eNodeB, but it uses measurements of the PHY layer.", fr: "Dans la couche MAC de l'eNodeB, mais il utilise des mesures de la couche PHY." } },
      { id: "m1-tti", q: { en: "How often does the LTE scheduler decide?", fr: "À quel rythme l'ordonnanceur LTE décide-t-il ?" }, a: { en: "Every TTI, that is every 1 ms.", fr: "À chaque TTI, donc toutes les 1 ms." } },
      { id: "m1-cqi", q: { en: "What does the CQI say?", fr: "Que dit le CQI ?" }, a: { en: "The quality of the radio channel measured by the phone. Higher is better.", fr: "La qualité du canal radio mesurée par le mobile. Plus il est haut, mieux c'est." } },
      { id: "m1-dims", q: { en: "What are the three dimensions of scheduling?", fr: "Quelles sont les trois dimensions de l'ordonnancement ?" }, a: { en: "Time, frequency, space (MIMO).", fr: "Temps, fréquence, espace (MIMO)." } },
      { id: "m1-rr", q: { en: "Round Robin: strong and weak point?", fr: "Round Robin : point fort et point faible ?" }, a: { en: "Fair in turns, but it ignores the channel, so total throughput is low.", fr: "Équitable en tours, mais il ignore le canal, donc le débit total est faible." } },
      { id: "m1-max", q: { en: "Max-CQI: strong and weak point?", fr: "Max-CQI : point fort et point faible ?" }, a: { en: "Best total throughput, but users at the cell edge may never be served.", fr: "Meilleur débit total, mais les usagers en bordure peuvent ne jamais être servis." } },
      { id: "m1-pf", q: { en: "Proportional Fair: which quantity is maximized?", fr: "Proportional Fair : quelle grandeur est maximisée ?" }, a: { en: "Possible rate now divided by average past rate.", fr: "Débit possible maintenant divisé par débit moyen passé." } },
      { id: "m1-pfcalc", q: { en: "UE1: 40 now, mean 20. UE2: 10 now, mean 4. Who wins with PF?", fr: "UE1 : 40 maintenant, moyenne 20. UE2 : 10 maintenant, moyenne 4. Qui gagne avec PF ?" }, a: { en: "UE2, because 10/4 = 2.5 and 40/20 = 2.", fr: "UE2, car 10/4 = 2,5 et 40/20 = 2." } },
      { id: "m1-std", q: { en: "Is the scheduling algorithm standardized by 3GPP?", fr: "L'algorithme d'ordonnancement est-il normalisé par le 3GPP ?" }, a: { en: "No. Each manufacturer chooses its own.", fr: "Non. Chaque constructeur choisit le sien." } },
      { id: "m1-icic", q: { en: "What is interference between cells in OFDMA?", fr: "Qu'est-ce que l'interférence entre cellules en OFDMA ?" }, a: { en: "A collision: two neighbours use the same resource block at the same time.", fr: "Une collision : deux voisines utilisent le même bloc de ressources en même temps." } },
      { id: "m1-scales", q: { en: "Static, semi-static, dynamic ICIC: which time scales?", fr: "ICIC statique, semi-statique, dynamique : quelles échelles de temps ?" }, a: { en: "About a day; tens to hundreds of ms; about one ms.", fr: "Environ la journée ; dizaines à centaines de ms ; environ la milliseconde." } },
      { id: "m1-ffr", q: { en: "FFR or Soft Reuse?", fr: "FFR ou Soft Reuse ?" }, a: { en: "FFR forbids the protected band to the neighbours. Soft Reuse keeps all the band and changes the power.", fr: "FFR interdit la bande protégée aux voisines. Soft Reuse garde toute la bande et change la puissance." } }
    ] }
  ]);

  /* ---------- p06 td reflection exercise ---------- */
  pg("p06", ["Numeric Proportional Fair trace and ICIC design reflection", "Trace numérique Proportional Fair et réflexion de conception ICIC", "حساب Proportional Fair وتفكير في تصميم ICIC"], [
    EXR({
      title: ["Reflection Exercise: Proportional Fair Trace & ICIC Trade-Off", "Exercice de réflexion : trace Proportional Fair et compromis ICIC", "تمرين تفكير: تتبّع Proportional Fair ومقارنة ICIC"],
      source: "Training Reflection · Part 1 (Slides 23-37)",
      points: 6,
      official: false,
      statement: [
        "1) Three UEs share 1 PRB over 2 consecutive TTIs (1 ms each). At TTI 1, their instantaneous achievable rates (Mbps) and past average rates (Mbps) are:\n- UE A: R = 60, R_avg = 30\n- UE B: R = 24, R_avg = 8\n- UE C: R = 15, R_avg = 6\nWhich UE is selected by (a) Max-CQI and (b) Proportional Fair? Show the calculation.\n2) Suppose UE A is at the cell centre and UE C is at the cell edge, and neighbouring eNodeBs transmit on the same frequencies. Explain why Max-CQI + no ICIC causes UE C to drop its session, and propose a concrete Soft Reuse + PF solution citing the inter-eNodeB indicator used in Downlink.",
        "1) Trois UE partagent 1 PRB. Au TTI 1, leurs débits instantanés atteignables et débits moyens passés (Mbit/s) sont :\n- UE A : R = 60, R_moy = 30\n- UE B : R = 24, R_moy = 8\n- UE C : R = 15, R_moy = 6\nQuel UE est choisi par (a) Max-CQI et (b) Proportional Fair ? Justifiez.\n2) Supposons UE A au centre et UE C en bordure, avec réutilisation unité. Expliquez pourquoi Max-CQI sans ICIC provoque la coupure d'UE C, et proposez une solution Soft Reuse + PF en citant l'indicateur inter-eNodeB utilisé en DL.",
        "1) ثلاثة تليفونات يتنافسو على PRB واحد. في TTI 1، الصبّ اللحظي والمعدّل السابق متاعهم بالـ Mbps:\n- UE A: R = 60, R_avg = 30\n- UE B: R = 24, R_avg = 8\n- UE C: R = 15, R_avg = 6\nشكون يختارو (a) Max-CQI و (b) Proportional Fair؟\n2) افترض UE A في المركز و UE C في حافة الخلية. فسّر علاش Max-CQI بلا ICIC يقصّ اتصال UE C، واقترح حلّ Soft Reuse + PF مع ذكر المؤشّر المتبادل بين المحطّات في النازل."
      ],
      hint: [
        "Compute R / R_avg for each UE. For Q2, remember RNTP is exchanged over X2 in Downlink.",
        "Calculez R / R_moy pour chaque UE. Pour Q2, rappelez-vous de RNTP échangé en DL entre eNodeB.",
        "احسب R على R_avg لكل تليفون، وفي السؤال الثاني تفكّر مؤشّر RNTP بين المحطّات في النازل."
      ],
      just: [
        ["**Question 1**: Futurs Réseauxmobiles 5G_FirstPart.pdf, slide 28 (Max-CQI takes the best instantaneous channel; Proportional Fair takes the best ratio between instantaneous rate and average rate). The numbers of the exercise are invented for training; the three divisions can be checked by hand: 60/30 = 2, 24/8 = 3, 15/6 = 2.5.",
         "**Question 1** : Futurs Réseauxmobiles 5G_FirstPart.pdf, slide 28 (Max-CQI prend le meilleur canal instantané ; Proportional Fair prend le meilleur rapport entre débit instantané et débit moyen). Les nombres de l'exercice sont inventés pour l'entraînement ; les trois divisions se vérifient à la main : 60/30 = 2, 24/8 = 3, 15/6 = 2,5."],
        ["**Question 2**: Futurs Réseauxmobiles 5G_FirstPart.pdf, slide 30 (RNTP exchanged on X2) and slides 32 to 37 (collisions of resource blocks, ICIC, Soft Reuse).",
         "**Question 2** : Futurs Réseauxmobiles 5G_FirstPart.pdf, slide 30 (RNTP échangé sur X2) et slides 32 à 37 (collisions de blocs de ressources, ICIC, Soft Reuse)."],
        ["This is a training exercise written for this site, not a past exam.",
         "C'est un exercice d'entraînement écrit pour ce site, pas un ancien examen."]
      ],
      sol: [
        H(["Question 1: Max-CQI vs Proportional Fair", "Question 1 : Max-CQI vs Proportional Fair", "السؤال 1: حساب Max-CQI و Proportional Fair"]),
        ST([
          [["(a) Max-CQI selects the largest instantaneous rate R: max(60, 24, 15) = 60 -> UE A wins.", "(a) Max-CQI choisit le plus grand R : max(60, 24, 15) = 60 -> UE A gagne.", "خوارزمية Max-CQI تختار أكبر صبّ لحظي: 60 يعني UE A يربح."], "i^*_{\\text{Max-CQI}} = \\text{UE A}"],
          [["(b) Proportional Fair computes M = R / R_avg for each UE:", "(b) Proportional Fair calcule M = R / R_moy pour chaque UE :", "خوارزمية Proportional Fair تحسب النسبة لكل تليفون:"], "M_A = \\frac{60}{30} = 2.0,\\quad M_B = \\frac{24}{8} = 3.0,\\quad M_C = \\frac{15}{6} = 2.5"],
          [["The maximum ratio is 3.0 -> Proportional Fair selects UE B (and UE C is already ahead of UE A at 2.5 > 2.0!).", "Le maximum est 3,0 -> Proportional Fair choisit UE B (et UE C devance déjà UE A : 2,5 > 2,0).", "أكبر نسبة هي 3.0 يعني Proportional Fair يختار UE B."] , "i^*_{\\text{PF}} = \\text{UE B}"]
        ]),
        H(["Question 2: Combining Soft Reuse ICIC and Proportional Fair", "Question 2 : Combiner Soft Reuse et Proportional Fair", "السؤال 2: دمج Soft Reuse مع Proportional Fair"]),
        P([
          "Without ICIC under frequency reuse 1, UE C at the cell edge suffers severe co-channel PRB collisions from neighbouring eNodeBs, crushing its SINR and CQI. Under Max-CQI, UE C's low CQI means it is never scheduled -> session timeout/drop. By deploying Soft Reuse ICIC, neighbouring eNodeBs exchange RNTP (Relative Narrowband Tx Power) over X2 to warn each other which PRBs carry high power. The serving eNodeB boosts power on a coordinated edge sub-band (where neighbours transmit at low power), raising UE C's SINR. Its MAC scheduler (using Proportional Fair + QoS priority) then allocates those protected PRBs to UE C while serving UE A on the remaining lower-power PRBs.",
          "Sans ICIC en motif unité, UE C en bordure subit les collisions de PRB des cellules voisines, ce qui effondre son SINR et son CQI : avec Max-CQI il n'est jamais servi. Avec Soft Reuse, les eNodeB voisins échangent l'indicateur RNTP (Relative Narrowband Tx Power) en DL pour signaler les PRB à forte puissance. L'eNodeB serveur attribue une puissance élevée à une sous-bande coordonnée (où les voisins émettent faiblement), améliore le SINR d'UE C, et l'ordonnanceur PF lui alloue ces PRB protégés tout en servant UE A sur les autres PRB.",
          "بلا ICIC ومع معامل 1، التليفون UE C في الحافة يتعرّض لتصادم PRB من الجيران فينهار الـ SINR والـ CQI متاعو، و Max-CQI ما يخدموش أبدا. بحلّ Soft Reuse، المحطّات الجيران تتبادل مؤشّر RNTP في النازل، والمحطّة ترفع القوّة على حزمة فرعية منسّقة للحافة (الجيران يخفضو القوّة عليها)، فالمجدول PF يعطي الموارد المحميّة لـ UE C ويخدم UE A على باقي الموارد."
        ])
      ]
    })
  ]);
})();
