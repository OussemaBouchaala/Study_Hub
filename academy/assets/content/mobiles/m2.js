/* mobiles m2: 5G NR Vision, Releases, Numerology & Spectrum */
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
  var pg = function (id, sub, blocks) { SHContent.page("mobiles.m2." + id, { subtitle: X(sub), blocks: blocks }); };

  /* ---------- p01 story ---------- */
  pg("p01", ["Why 5G is a disruptive innovation for industry, health and IoT, not just faster 4G", "Pourquoi la 5G est une innovation de rupture, pas juste une 4G plus rapide", "علاش 5G هي ثورة للصناعة والصحة و IoT موش مجرّد 4G أسرع"], [
    { t: "hero", src: "assets/img/schem/mobiles/m2_hero.svg",
      title: X(["5G NR Vision, Releases and Spectrum", "Vision 5G NR, Releases et spectre", "رؤية 5G NR والإصدارات والطيف"]),
      text: X(["From IMT-2020 KPIs to scalable OFDM numerology, LDPC/Polar codes, FR1/FR2 spectrum, 5G-Advanced (Rel-17/18) and the first steps toward 6G.", "Des KPI IMT-2020 à la numérologie OFDM évolutive, codes LDPC/polaires, spectre FR1/FR2, 5G-Advanced (Rel-17/18) et prémices de la 6G.", "من مؤشّرات IMT-2020 للترقيم الطيفي القابل للتغيير، ترميز LDPC و Polar، طيف FR1/FR2، و 5G-Advanced وبدايات 6G."]) },
    { t: "comic", panels: [
      { who: "youssef", say: X(["Dr. Karim, my friends say 5G is just 4G with faster downloads for TikTok. Is that true?", "Dr. Karim, mes amis disent que la 5G c'est juste de la 4G plus rapide pour TikTok. C'est vrai ?", "دكتور كريم، صحابي يقولو 5G هي كان 4G أسرع للتيكتوك. صحيح الكلام هذا؟"]) },
      { who: "karim", say: X(["Not at all! Slides 41 and 47 repeat a crucial phrase: 5G is a disruptive innovation designed from day one for B2B industry, massive IoT and mission-critical services.", "Pas du tout ! Les slides 41 et 47 répètent : la 5G est une innovation de rupture conçue dès le départ pour l'industrie B2B, l'IoT massif et les services critiques.", "أبدا! الـ slides 41 و 47 يكرّرو: 5G هي ابتكار قطيعة مصمّم من الأوّل للصناعة B2B و IoT الكثيف والخدمات الحرجة."]) },
      { who: "youssef", say: X(["Like remote surgery robots in a Tunis hospital or autonomous cranes at Rades port?", "Comme des robots chirurgicaux dans un hôpital de Tunis ou des grues autonomes au port de Radès ?", "كيف روبوتات الجراحة عن بعد في سبيطار تونس ولا رافعات ذاتية في مينا رادس؟"]) },
      { who: "karim", say: X(["Exactly! Those need 1 ms latency and 99.999% reliability (URLLC). Meanwhile, 100 000 soil sensors on a farm in Beja need 10-year battery life (mMTC), and a stadium needs 10 Gbit/s peak (eMBB).", "Exactement ! Cela exige 1 ms de latence et 99,999 % de fiabilité (URLLC). Pendant ce temps, 100 000 capteurs agricoles à Béja veulent 10 ans de batterie (mMTC), et un stade veut 10 Gbit/s (eMBB).", "بالضبط! هاذم يستحقو 1 ms وموثوقية 99.999% (URLLC). وفي نفس الوقت، 100 ألف مستشعر فلاحي في باجة يحبّو 10 سنين بطارية (mMTC)، وستاد يحبّ 10 Gbit/s (eMBB)."]) },
      { who: "youssef", say: X(["How can ONE radio standard handle 10-year tiny sensors AND 10 Gbit/s video AND 0.5 ms robots?", "Comment UNE seule norme radio peut-elle gérer des capteurs 10 ans, de la vidéo 10 Gbit/s ET des robots à 0,5 ms ?", "كيفاش معيار راديو واحد ينجّم يخدم مستشعرات 10 سنين وفيديو 10 Gbit/s وروبوتات بـ 0.5 ms؟"]) },
      { who: "karim", say: X(["By making the radio waveform elastic! 5G NR introduces scalable OFDM numerology (15 to 240 kHz), three spectrum layers (Sub-1 GHz, C-band 3.5 GHz, mmWave > 24 GHz), LDPC/Polar coding and Massive MIMO.", "En rendant la forme d'onde élastique ! 5G NR introduit la numérologie OFDM évolutive (15 à 240 kHz), trois couches de spectre (Sub-1 GHz, bande C 3,5 GHz, mmWave), codes LDPC/polaires et Massive MIMO.", "بجعل الموجة مرنة! تقنية 5G NR جابت ترقيم طيفي مرن (من 15 لـ 240 kHz)، وثلاث طبقات طيف، وترميز LDPC و Polar، و Massive MIMO."]) }
    ] },
    C("exam", ["Why this module matters", "Pourquoi ce module compte", "علاش الموديل هذا مهم"], [
      "The 3 pillars (eMBB, URLLC, mMTC) are the backbone of EVERY reflection exam (both Jan 2024 and Jan 2026 ask you to design a scenario combining all three!). The 5-point QCM loves exact numbers: 1 ms vs 50 ms, 4 ms / 0.5 ms / 10 s, LDPC vs Polar vs Turbo, FR1/FR2, C-band 3.5 GHz + 1.8 GHz UL decoupling, and 5G-Advanced Rel-17/18 (RedCap, 71 GHz, 6G RIS).",
      "Les 3 piliers (eMBB, URLLC, mMTC) sont la colonne vertébrale des exercices de réflexion (2024 et 2026). Le QCM adore les chiffres exacts : 1 ms vs 50 ms, 4 ms / 0,5 ms / 10 s, LDPC vs Polar vs Turbo, FR1/FR2, découplage UL 1,8 GHz, et 5G-Advanced Rel-17/18 (RedCap, 71 GHz, 6G RIS).",
      "الأعمدة الثلاثة (eMBB و URLLC و mMTC) هما أساس كل تمرين تفكير في الامتحانات (2024 و 2026). والـ QCM يحبّ الأرقام الدقيقة: LDPC و Polar، حزم FR1/FR2، فكّ ارتباط UL على 1.8 GHz، و 5G-Advanced Rel-17/18."
    ])
  ]);

  /* ---------- p02 lesson: IMT-2020 KPIs & 3 pillars ---------- */
  var svgTri = '<svg viewBox="0 0 560 225" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor" font-family="system-ui,sans-serif">'
    + '<polygon points="280,26 110,192 450,192" fill="#56B4E922" stroke="#0072B2" stroke-width="2.5"/>'
    + '<circle cx="280" cy="26" r="10" fill="#0072B2"/><text x="200" y="16" font-weight="bold" fill="#0072B2">eMBB (10 Gbps, 4 ms UP, 500 km/h)</text>'
    + '<circle cx="110" cy="192" r="10" fill="#009E73"/><text x="14" y="214" font-weight="bold" fill="#009E73">mMTC / MIoT (100x devices, 10 yr battery)</text>'
    + '<circle cx="450" cy="192" r="10" fill="#D55E00"/><text x="315" y="214" font-weight="bold" fill="#D55E00">URLLC (0.5-1 ms UP, 99.999%)</text>'
    + '<text x="228" y="112" font-weight="bold">5G IMT-2020</text><text x="218" y="130">Smart Industry</text><text x="210" y="148">Smart Cities / V2X</text>'
    + '</g></svg>';

  pg("p02", ["IMT-2020 targets (WRC15) and the three 5G usage families: eMBB, URLLC and mMTC", "Objectifs IMT-2020 (WRC15) et les trois piliers 5G : eMBB, URLLC et mMTC", "أهداف IMT-2020 والأعمدة الثلاثة: eMBB و URLLC و mMTC"], [
    H(["1. The IMT-2020 triangle and headline KPIs", "1. Le triangle IMT-2020 et les indicateurs clés", "1. مثلّث IMT-2020 والمؤشّرات الأساسية"]),
    C("intuition", ["Three extreme corners no previous generation could serve at once", "Trois extrêmes qu'aucune génération précédente ne pouvait servir ensemble", "ثلاثة أقصى متطلّبات ما نجمتش حتّى شبكة قبل تخدمهم مع بعضهم"], [
      "4G was built as a one-size-fits-all mobile broadband pipe (~50 ms latency). 5G (IMT-2020, defined at WRC15) splits requirements into three radically different corners: giant firehoses of data (eMBB), instant life-critical reflexes (URLLC), and millions of sleepy battery-powered sensors (mMTC).",
      "La 4G était un tuyau unique haut débit (~50 ms de latence). La 5G (IMT-2020, WRC15) vise trois extrêmes simultanés : très haut débit (eMBB), réflexes instantanés ultra-fiables (URLLC) et millions de capteurs basse consommation (mMTC).",
      "شبكة 4G كانت أنبوب واحد للناس الكل (قريب 50 ms). أمّا 5G (IMT-2020) تقسّم الحاجيات لثلاث أقطاب: صبّ هائل (eMBB)، ردّ فعل فوري ومضمون (URLLC)، وملايين المستشعرات ببطارية طويلة (mMTC)."
    ]),
    SL("g1/p023_1.webp", "Futurs Réseaux Mobiles Part 1 · Slide 45", ["Slide 45: the eight headline KPIs of 5G (memorise these exact figures!).", "Slide 45 : les huit indicateurs clés de la 5G (chiffres exacts à retenir !).", "الـ slide 45: الثمانية مؤشّرات الرئيسية متاع 5G."]),
    SV(svgTri, ["The 5G IMT-2020 usage triangle combining eMBB, URLLC and mMTC.", "Le triangle d'usage 5G IMT-2020 combinant eMBB, URLLC et mMTC.", "مثلّث استعمالات 5G اللي يجمع eMBB و URLLC و mMTC."]),
    TB([["KPI (Slides 45, 47, 57)", "KPI (Slides 45, 47, 57)", "المؤشّر <bdi dir=\"ltr\">(KPI)</bdi>"], ["5G Target", "Cible 5G", "هدف 5G"], ["Comparison vs 4G", "Comparaison vs 4G", "المقارنة مع 4G"]], [
      [["Peak data rate", "Débit de données crête", "الصبّ الأقصى <bdi dir=\"ltr\">(Débit de données crête)</bdi>"], ["Up to 10 Gbit/s (Rel-15: 5 -> 50 Gbit/s later)", "Jusqu'à 10 Gbit/s (5 -> 50 Gbit/s)", "حتّى 10 Gbit/s"], ["10x to 100x faster than 4G / 4.5G", "10 à 100 fois plus que 4G / 4.5G", "من 10 لـ 100 مرّة أسرع"]],
      [["Guaranteed average rate", "Débit moyen garanti", "الصبّ المعدّل المضمون <bdi dir=\"ltr\">(Débit moyen garanti)</bdi>"], ["50 Mbit/s minimum everywhere (incl. rural & high-speed trains)", "50 Mbit/s minimum partout (rural, TGV)", "50 Mbit/s على الأقل في كل بلاصة"], ["Consistent ubiquitous broadband", "Accès garanti sur tout site", "تغطية مضمونة حتّى في الريف"]],
      [["Latency", "Latence", "زمن الاستجابة <bdi dir=\"ltr\">(Latence)</bdi>"], ["1 ms (URLLC UP: 0.5 ms; eMBB UP: 4 ms; mMTC: 10 s)", "1 ms (URLLC UP : 0,5 ms ; eMBB : 4 ms ; mMTC : 10 s)", "1 ms (و 0.5 ms لـ URLLC و 4 ms لـ eMBB)"], ["Compared to ~50 ms in 4G systems", "Comparé aux 50 ms actuels", "مقارنة بـ 50 ms في 4G"]],
      [["Area capacity & device density", "Capacité et densité d'appareils", "السعة <bdi dir=\"ltr\">(Capacité)</bdi> وكثافة الأجهزة <bdi dir=\"ltr\">(densité d'appareils)</bdi>"], ["1000x bandwidth/area; 100x connected devices/area", "1000x bande passante/surface ; 100x appareils/surface", "1000 مرّة سعة و 100 مرّة أجهزة"], ["Enables Massive IoT (MIoT)", "Permet le Massive IoT (MIoT)", "يمكّن الـ Massive IoT"]],
      [["Availability & energy", "Disponibilité et énergie", "التوفّر <bdi dir=\"ltr\">(Disponibilité)</bdi> والطاقة"], ["99.999% availability, 90% network energy cut, 10-yr IoT battery", "99,999 % disponibilité, -90 % énergie réseau, 10 ans batterie IoT", "توفّر <bdi dir=\"ltr\">(disponibilité)</bdi> 99.999%، اقتصاد 90% طاقة و 10 سنين بطارية"], ["Mission-critical + green IoT", "Services essentiels + IoT durable", "خدمات حرجة و IoT اقتصادي"]]
    ]),
    H(["2. Six key enabling technologies of 5G (Slide 49)", "2. Six technologies clés de la 5G (Slide 49)", "2. التقنيات الستّة اللي تميّز 5G"]),
    SL("g1/p025_1.webp", "Futurs Réseaux Mobiles Part 1 · Slide 49", ["Slide 49: six technological pillars distinguishing 5G from earlier standards.", "Slide 49 : les six technologies clés distinguant la 5G des normes précédentes.", "الـ slide 49: التقنيات الستّة اللي تميّز 5G على الأجيال اللي قبلها."]),
    LI([
      ["Higher frequencies (mmWaves above 24 GHz) for huge bandwidth.", "Hautes fréquences (« mmWaves ») pour une très large bande.", "ترددات عالية (mmWaves) لعرض حزمة هائل."],
      ["Spectrum reuse and coexistence with LTE.", "Réutilisation du spectre électromagnétique.", "إعادة استعمال الطيف والتعايش مع LTE."],
      ["New generation of smart antennas (Massive MIMO & beamforming).", "Nouvelle génération d'antennes intelligentes (Massive MIMO, beamforming).", "هوائيات ذكية (Massive MIMO و Beamforming)."],
      ["Virtualised SDN/NFV networks (SBA, Slicing, C-RAN).", "Réseau virtuel de type SDN / NFV.", "شبكة افتراضية (SDN / NFV)."],
      ["Artificial Intelligence (AI) for dynamic radio and network optimisation.", "Utilisation de l'Intelligence Artificielle.", "الذكاء الاصطناعي <bdi dir=\"ltr\">(Intelligence Artificielle)</bdi> لتحسين الراديو والشبكة."],
      ["Modular and open-source architecture (e.g. O-RAN, ONAP).", "Architecture modulaire et open source.", "بنية معيارية <bdi dir=\"ltr\">(Architecture modulaire)</bdi> ومفتوحة المصدر <bdi dir=\"ltr\">(open source)</bdi>."]
    ]),
    C("example", ["Worked example: matching three Tunisian services to the three pillars", "Exemple concret : associer trois services tunisiens aux trois piliers", "مثال: ربط ثلاثة خدمات في تونس بالأعمدة الثلاثة"], [
      "1) Live 4K drone broadcast from Carthage amphitheatre -> eMBB (high bitrate, 4 ms UP latency is plenty). 2) Remote-controlled emergency surgical robot between Charles Nicolle hospital and a regional clinic -> URLLC (0.5-1 ms UP latency, 99.999% reliability). 3) 50 000 smart water meters across Greater Tunis sending 50 bytes once a day -> mMTC (massive density, 10 s latency acceptable, 10-year battery).",
      "1) Diffusion drone 4K depuis Carthage -> eMBB (haut débit, 4 ms suffisent). 2) Robot chirurgical télécommandé -> URLLC (0,5-1 ms, 99,999 %). 3) 50 000 compteurs d'eau intelligents -> mMTC (densité massive, 10 s acceptables, 10 ans de batterie).",
      "أوّلا بثّ مباشر 4K بدرون من قرطاج -> eMBB. ثانيا روبوت جراحة عن بعد في سبيطار شارل نيكول -> URLLC (0.5-1 ms وموثوقية 99.999%). ثالثا 50 ألف عدّاد ماء ذكي يبعثو بايتات صغيرة مرّة في النهار -> mMTC (بطارية 10 سنين)."
    ]),
    Q(["Quick check: IMT-2020 and 3 pillars", "Vérification rapide : IMT-2020 et 3 piliers", "تثبّت بسرعة: IMT-2020 والأعمدة الثلاثة"], [
      { q: ["In 3GPP Release 15 (Slide 57), what are the user-plane radio latency targets for eMBB, URLLC and mMTC?", "En 3GPP Release 15 (Slide 57), quelles sont les latences plan usager pour eMBB, URLLC et mMTC ?", "في Release 15 (slide 57)، شنوّة زمن الاستجابة لـ eMBB و URLLC و mMTC؟"],
        o: [["4 ms for eMBB, 0.5 ms for URLLC, 10 s for mMTC", "4 ms pour eMBB, 0,5 ms pour URLLC, 10 s pour mMTC", "قيمة 4 ms لـ eMBB، و 0.5 ms لـ URLLC، و 10 s لـ mMTC"], ["1 ms for all three", "1 ms pour les trois", "قيمة 1 ms للثلاثة الكل"], ["50 ms for eMBB, 10 ms for URLLC, 1 s for mMTC", "50 ms pour eMBB, 10 ms pour URLLC, 1 s pour mMTC", "قيم 50 ms و 10 ms و 1 s"]], a: 0,
        w: [OK, ["Each pillar has its own distinct latency target.", "Chaque pilier a sa cible propre.", "كل عمود عندو هدف مختلف."], ["50 ms is typical 4G latency, not 5G eMBB.", "50 ms est la latence 4G.", "50 ms متاع 4G."]],
        e: ["Slide 57: eMBB = 4 ms (up to 500 km/h), URLLC = 0.5 ms, mMTC = 10 s.", "Slide 57 : eMBB = 4 ms (jusqu'à 500 km/h), URLLC = 0,5 ms, mMTC = 10 s.", "الـ slide 57: 4 ms و 0.5 ms و 10 s."] },
      { q: ["Which conference defined 5G as IMT-2020?", "Quelle conférence a défini la 5G comme IMT-2020 ?", "أينا مؤتمر عرّف 5G باسم IMT-2020؟"],
        o: [["WRC15 (World Radio Communication Conference 2015)", "WRC15 (World Radio Communication Conference 2015)", "مؤتمر WRC15 سنة 2015"], ["IEEE 802.11", "IEEE 802.11", "لجنة IEEE 802.11"], ["IETF 2010", "IETF 2010", "مؤتمر IETF 2010"]], a: 0,
        w: [OK, ["IEEE 802.11 is Wi-Fi.", "IEEE 802.11 concerne le Wi-Fi.", "هذاك متاع Wi-Fi."], ["IETF standardises Internet protocols, not IMT spectrum.", "IETF normalise Internet.", "الـ IETF للأنترنت."]],
        e: ["Slide 42: 5G or IMT-2020, WRC15.", "Slide 42 : 5G ou IMT-2020 : WRC15.", "الـ slide 42: مؤتمر WRC15."] }
    ])
  ]);

  /* ---------- p03 lesson: 5G NR PHY (Rel-15 & Rel-16) ---------- */
  var svgNum = '<svg viewBox="0 0 580 195" xmlns="http://www.w3.org/2000/svg"><g font-size="11.5" fill="currentColor" font-family="system-ui,sans-serif">'
    + '<text x="15" y="18" font-weight="bold">Scalable OFDM Numerology: 1 ms subframe split into 2^mu slots</text>'
    + '<text x="15" y="48">mu=0 (15 kHz)</text><rect x="125" y="32" width="432" height="24" fill="#56B4E933" stroke="#0072B2"/><text x="295" y="48">1 slot = 1.000 ms (LTE compat)</text>'
    + '<text x="15" y="84">mu=1 (30 kHz)</text><rect x="125" y="68" width="216" height="24" fill="#009E7333" stroke="#009E73"/><rect x="341" y="68" width="216" height="24" fill="#009E7322" stroke="#009E73"/><text x="180" y="84">0.5 ms</text><text x="396" y="84">0.5 ms (C-band)</text>'
    + '<text x="15" y="120">mu=2 (60 kHz)</text><rect x="125" y="104" width="108" height="24" fill="#E69F0033" stroke="#E69F00"/><rect x="233" y="104" width="108" height="24" fill="#E69F0022" stroke="#E69F00"/><rect x="341" y="104" width="108" height="24" fill="#E69F0033" stroke="#E69F00"/><rect x="449" y="104" width="108" height="24" fill="#E69F0022" stroke="#E69F00"/><text x="152" y="120">0.25 ms</text><text x="475" y="120">4 slots</text>'
    + '<text x="15" y="156">mu=3 (120 kHz)</text><rect x="125" y="140" width="54" height="24" fill="#D55E0033" stroke="#D55E00"/><rect x="179" y="140" width="54" height="24" fill="#D55E0022" stroke="#D55E00"/><rect x="233" y="140" width="54" height="24" fill="#D55E0033" stroke="#D55E00"/><rect x="287" y="140" width="54" height="24" fill="#D55E0022" stroke="#D55E00"/><rect x="341" y="140" width="54" height="24" fill="#D55E0033" stroke="#D55E00"/><rect x="395" y="140" width="54" height="24" fill="#D55E0022" stroke="#D55E00"/><rect x="449" y="140" width="54" height="24" fill="#D55E0033" stroke="#D55E00"/><rect x="503" y="140" width="54" height="24" fill="#D55E0022" stroke="#D55E00"/><text x="132" y="182">8 slots of 0.125 ms -> ultra-low latency &amp; mmWave (up to 400 MHz per carrier!)</text>'
    + '</g></svg>';

  pg("p03", ["5G NR Phase 1 (Rel-15) and Phase 2 (Rel-16): numerology, LDPC, Polar codes, self-contained slots", "5G NR Phase 1 (Rel-15) et Phase 2 (Rel-16) : numérologie, LDPC, codes polaires, slots autonomes", "الطبقة الفيزيائية 5G NR في الإصدارين 15 و 16"], [
    H(["1. Scalable OFDM Numerology (Slide 59)", "1. Numérologie OFDM évolutive (Slide 59)", "1. الترقيم الطيفي المرن في OFDM"]),
    C("intuition", ["Wider frequency lanes mean shorter time slots", "Des voies en fréquence plus larges donnent des slots temporels plus courts", "توسيع التردّد يقصّر مدّة الخانة الزمنية"], [
      "In 4G LTE, OFDM subcarrier spacing was frozen at 15 kHz and a slot lasted 1 ms (subframe). In 5G NR, subcarrier spacing scales by powers of 2: 15, 30, 60, 120 or 240 kHz! Because time and frequency are inverse Fourier duals, doubling subcarrier spacing halves the slot duration — slashing latency for URLLC and fighting phase noise at mmWave frequencies.",
      "En 4G LTE, l'espacement des sous-porteuses était figé à 15 kHz. En 5G NR, il évolue en puissances de 2 (15, 30, 60, 120, 240 kHz) : doubler l'espacement divise par 2 la durée du slot, réduisant la latence pour l'URLLC et résistant au bruit de phase en mmWave.",
      "في 4G LTE، التباعد بين الحوامل الفرعية كان ثابت في 15 kHz. في 5G NR يضرب في قوى 2 (من 15 لـ 240 kHz): كل ما نضاعفو التباعد، مدّة الـ slot تتقسم على 2، وهذا ينقّص زمن الاستجابة لـ URLLC ويحمي من التشويش في mmWave."
    ]),
    M("\\Delta f = 2^{\\mu} \\times 15\\text{ kHz},\\qquad T_{\\text{slot}} = \\frac{1}{2^{\\mu}}\\text{ ms},\\qquad \\mu \\in \\{0, 1, 2, 3, 4\\}", ["5G NR numerology law: up to 400 MHz per component carrier and up to 16 NR carriers aggregated (~1 GHz total, Slide 59).", "Loi de numérologie 5G NR : jusqu'à 400 MHz par porteuse et 16 porteuses agrégées (~1 GHz au total, Slide 59).", "قانون الترقيم الطيفي: حتّى 400 MHz للحامل الواحد وتجميع حتّى 16 حامل (~1 GHz)."]),
    SV(svgNum, ["Doubling subcarrier spacing cuts slot duration in half, enabling sub-millisecond URLLC.", "Doubler l'espacement divise par deux la durée du slot pour l'URLLC.", "مضاعفة التباعد تقسم مدّة الـ slot على زوز للوصول لزمن استجابة تحت الميلي-ثانية."]),
    SL("g1/p030_2.webp", "Futurs Réseaux Mobiles Part 1 · Slide 60", ["Slide 60: LDPC for data, Polar codes for control, self-contained slots, PDCP/RLC split and slicing.", "Slide 60 : codes LDPC (données), codes polaires (contrôle), slots autonomes, découpage PDCP/RLC et slicing.", "الـ slide 60: ترميز LDPC و Polar، الـ slots المستقلّة، وتقسيم PDCP/RLC."]),
    H(["2. Channel Coding, Self-Contained Slots and Release 16 (Slides 58, 60, 61)", "2. Codage canal, slots autonomes et Release 16 (Slides 58, 60, 61)", "2. الترميز والـ Slots المستقلّة والإصدار 16"]),
    LI([
      ["Waveform & Duplex (Slide 58): OFDMA in both DL and UL (optional SC-FDMA in UL); FDD or TDD (TDD dominant in 5G); Massive MIMO where data, control AND broadcast channels are ALL beamformed.", "Forme d'onde (Slide 58) : OFDMA en DL et UL (SC-FDMA optionnel en UL) ; FDD ou TDD (TDD dominant) ; Massive MIMO où données, contrôle ET diffusion sont en faisceau (beamformed).", "الموجة (slide 58): تقنية OFDMA في النازل والطالع، هيمنة TDD، و Massive MIMO حيث قنوات البيانات والتحكّم والبثّ الكل بالأشعة."],
      ["Channel coding (Slide 60): LDPC (Low-Density Parity-Check) replaces LTE Turbo codes for DATA (more computationally efficient at high rates); Polar codes for CONTROL channels (channel polarisation).", "Codage canal (Slide 60) : LDPC pour les DONNÉES (plus efficace que les turbo-codes LTE à haut débit) ; codes polaires pour les canaux de CONTRÔLE.", "الترميز (slide 60): ترميز LDPC للبيانات (أنجع من Turbo-codes متاع 4G في الصبّ العالي) و Polar codes للتحكّم."],
      ["Self-contained integrated slots (Slide 60): combine scheduling grant, data AND ACK/NACK inside the SAME slot -> fast flexible TDD switching, lower latency and efficient Massive MIMO.", "Slots autonomes intégrés (Slide 60) : combinent ordonnancement, données et accusé de réception dans un même slot -> commutation TDD rapide et faible latence.", "الـ Self-contained slot (slide 60): يجمع التجدول والبيانات والإقرار ACK في نفس الـ slot باش يقلّل زمن الاستجابة."],
      ["5G Phase 2 / Release 16 (Slide 61): full URLLC, unlicensed spectrum < 7 GHz (LAA/Wi-Fi bands), IAB (Integrated Access & Backhaul), C-V2X (Cellular Vehicle-to-Everything), NTN (Non-Terrestrial Networks / satellites), bands > 52.6 GHz, UE power saving, and NOMA (Non-Orthogonal Multiple Access).", "5G Phase 2 / Release 16 (Slide 61) : URLLC complet, spectre sans licence < 7 GHz (LAA), IAB, C-V2X, réseaux non terrestres (satellites), bandes > 52,6 GHz, économie d'énergie UE et NOMA.", "الإصدار 16 (slide 61): تكملة URLLC، الطيف بلا رخصة تحت 7 GHz، C-V2X، الأقمار الصناعية NTN، فوق 52.6 GHz و NOMA."]
    ]),
    C("example", ["Worked example: computing slot duration for mu = 0 vs mu = 3", "Exemple : durée d'un slot pour mu = 0 vs mu = 3", "مثال: حساب مدّة الـ slot لـ mu = 0 مقابل mu = 3"], [
      "At mu = 0 (15 kHz, LTE-compatible): T_slot = 1 / 2^0 = 1 ms. At mu = 3 (120 kHz, mmWave): T_slot = 1 / 2^3 = 1/8 = 0.125 ms! With a self-contained slot (scheduling + data + ACK in one 0.125 ms slot), a round-trip transmission completes well below the 0.5 ms URLLC target.",
      "Pour mu = 0 (15 kHz) : T_slot = 1 ms. Pour mu = 3 (120 kHz, mmWave) : T_slot = 1/8 = 0,125 ms ! Avec un slot autonome (ordonnancement + données + ACK dans le même slot de 0,125 ms), on tient largement sous la cible URLLC de 0,5 ms.",
      "لـ mu = 0 (15 kHz): مدّة الـ slot هي 1 ms. ولـ mu = 3 (120 kHz): المدّة 0.125 ms برك! ومع الـ self-contained slot نجمو نكملو الإرسال والإقرار أقلّ من 0.5 ms متاع URLLC."
    ]),
    Q(["Quick check: 5G NR physical layer", "Vérification rapide : couche physique 5G NR", "تثبّت بسرعة: الطبقة الفيزيائية 5G NR"], [
      { q: ["Which error-correcting codes are used in 5G NR Release 15 for DATA vs CONTROL channels?", "Quels codes correcteurs sont utilisés en 5G NR Rel-15 pour les DONNÉES vs le CONTRÔLE ?", "أينا ترميز مستعمل في 5G NR للبيانات مقابل التحكّم؟"],
        o: [["Turbo codes for data, LDPC for control", "Turbo-codes pour données, LDPC pour contrôle", "ترميز Turbo للبيانات و LDPC للتحكّم"], ["LDPC for data, Polar codes for control", "LDPC pour données, codes polaires pour contrôle", "ترميز LDPC للبيانات و Polar codes للتحكّم"], ["Polar codes for data, Turbo codes for control", "Codes polaires pour données, turbo-codes pour contrôle", "ترميز Polar للبيانات و Turbo للتحكّم"]], a: 1,
        w: [["Turbo codes were used in 4G LTE, replaced by LDPC in 5G.", "Les turbo-codes étaient en 4G LTE.", "الـ Turbo كان في 4G."], OK, ["Reversed: LDPC is for data, Polar is for control.", "Inversé : LDPC = données, polaires = contrôle.", "بالعكس: LDPC للبيانات و Polar للتحكّم."]],
        e: ["Slide 60: LDPC for data (faster at high throughput than LTE Turbo codes), Polar codes for control.", "Slide 60 : LDPC pour les données, codes polaires pour le contrôle.", "الـ slide 60: LDPC للبيانات و Polar للتحكّم."] },
      { q: ["What does a self-contained slot in 5G NR combine inside one slot?", "Que combine un slot autonome (self-contained) en 5G NR ?", "شنوّة يجمع الـ self-contained slot في 5G NR؟"],
        o: [["Scheduling, data and acknowledgement (ACK)", "Ordonnancement, données et accusé de réception", "التجدول والبيانات والإقرار بالوصول"], ["Only broadcast channels", "Uniquement les canaux de diffusion", "قنوات البثّ برك"], ["Only authentication keys", "Uniquement les clés d'authentification", "مفاتيح التوثيق برك"]], a: 0,
        w: [OK, ["Broadcast is separate.", "La diffusion est distincte.", "البثّ وحدو."], ["Authentication is NAS/AUSF.", "L'authentification est NAS/AUSF.", "التوثيق في القلب."]],
        e: ["Slide 60: scheduling + data + ACK inside one slot -> fast TDD switching and low latency.", "Slide 60 : ordonnancement, données et accusé de réception -> faible latence et TDD flexible.", "الـ slide 60: يجمع الثلاثة مع بعضهم لتقليل التأخير."] }
    ])
  ]);

  /* ---------- p04 lesson: Spectrum, Triple-Layer & Beyond 5G/6G ---------- */
  var svgSpec = '<svg viewBox="0 0 580 205" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor" font-family="system-ui,sans-serif">'
    + '<text x="15" y="20" font-weight="bold">5G Triple-Layer Spectrum Strategy (Slides 62-68)</text>'
    + '<rect x="20" y="34" width="540" height="44" rx="8" fill="#009E7322" stroke="#009E73" stroke-width="2"/>'
    + '<text x="34" y="54" font-weight="bold" fill="#009E73">Coverage Layer (&lt; 2 GHz: 600, 700, 800, 900 MHz, 1.8 GHz UL)</text>'
    + '<text x="34" y="70">Wide area, deep indoor penetration, rural coverage and mMTC / IoT</text>'
    + '<rect x="70" y="88" width="440" height="44" rx="8" fill="#56B4E933" stroke="#0072B2" stroke-width="2"/>'
    + '<text x="84" y="108" font-weight="bold" fill="#0072B2">Coverage + Capacity Layer (2 - 6 GHz: C-band 3.4 - 3.8 GHz)</text>'
    + '<text x="84" y="124">Base band for 5G (3.5 GHz): sweet spot of urban coverage and high bitrate</text>'
    + '<rect x="140" y="142" width="300" height="46" rx="8" fill="#D55E0022" stroke="#D55E00" stroke-width="2"/>'
    + '<text x="154" y="162" font-weight="bold" fill="#D55E00">Super Data Layer (FR2 mmWave &gt; 24 GHz)</text>'
    + '<text x="154" y="179">26/28 GHz, 39 GHz, 60-71 GHz: extreme hotspots</text>'
    + '</g></svg>';

  pg("p04", ["FR1 Sub-6 GHz, C-band UL decoupling, FR2 mmWave, Triple-Layer and 5G-Advanced / 6G", "FR1 Sub-6 GHz, découplage UL bande C, FR2 mmWave, Triple-Layer et 5G-Advanced / 6G", "حزم FR1 و FR2، فكّ ارتباط UL، الطبقات الثلاث و 5G-Advanced و 6G"], [
    { t: "photo", src: "assets/img/photo/mobiles/m2_mmwave_pole.webp", credit: "Daderot, CC0, Wikimedia Commons (cropped)", caption: X(["Real 5G mmWave antennas (the grey boxes) on a utility pole in Arlington, USA. The cell is small, so the antennas go down to street level.", "De vraies antennes 5G mmWave (les boîtiers gris) sur un poteau à Arlington, États-Unis. La cellule est petite, donc les antennes descendent au niveau de la rue.", "هوائيات 5G mmWave حقيقية (الصناديق الرمادية) على عمود في Arlington في أمريكا. الخلية صغيرة، على هذاكا الهوائيات تهبط لمستوى الشارع."]) },
    H(["1. FR1 (Sub-6 GHz) vs FR2 (mmWave) and the C-band trick", "1. FR1 (Sub-6 GHz) vs FR2 (mmWave) et l'astuce bande C", "1. الفرق بين FR1 و FR2 وحيلة حزمة C"]),
    C("intuition", ["Low frequencies travel far; high frequencies carry huge data", "Les basses fréquences portent loin ; les hautes fréquences portent beaucoup", "الترددات الواطية توصل بعيد والعالية تهزّ برشا بيانات"], [
      "Physics forces a trade-off: a 700 MHz wave passes straight through thick concrete walls and covers kilometres, but the band is narrow. A 28 GHz mmWave offers 400 MHz of continuous spectrum for multi-gigabit speeds, but a single tree or wall attenuates it sharply. That is why 5G combines three layers at once (Triple-Layer concept, Slide 68).",
      "La physique impose un compromis : à 700 MHz, l'onde traverse les murs et couvre des kilomètres mais la bande est étroite ; à 28 GHz (mmWave), la bande est immense mais la portée très courte. La 5G combine donc trois couches (Triple-Layer, Slide 68).",
      "الفيزياء تفرض توازن: تردّد 700 MHz يخترق الحيوط ويغطّي كيلومترات أمّا الحزمة ضيّقة. أمّا 28 GHz (mmWave) يعطي عرض حزمة هائل أمّا مداه قصير. داكا علاش 5G تستعمل ثلاث طبقات مع بعضهم (Triple-Layer)."
    ]),
    SL("g1/p031_2.webp", "Futurs Réseaux Mobiles Part 1 · Slide 62", ["Slide 62: FR1 (Sub-3 + C-band 3.4-3.6 GHz), FR2 mmWave (24.25-86 GHz) and C-band UL/DL decoupling.", "Slide 62 : FR1 (Sub-3 + bande C 3,4-3,6 GHz), FR2 mmWave et découplage UL/DL en bande C.", "الـ slide 62: نطاقات FR1 و FR2 وفكّ الارتباط في حزمة C."]),
    SV(svgSpec, ["The Triple-Layer 5G spectrum strategy: low bands for coverage/IoT, C-band 3.5 GHz as the workhorse, mmWave for hotspots.", "Stratégie Triple-Layer : bandes basses pour couverture/IoT, bande C 3,5 GHz comme socle, mmWave pour hotspots.", "استراتيجية الطبقات الثلاث للطيف في 5G."]),
    C("warning", ["Exam detail (Slide 62): C-band DL/UL decoupling", "Détail d'examen (Slide 62) : découplage DL/UL en bande C", "تفصيلة مهمّة (slide 62): فكّ ارتباط DL و UL في حزمة C"], [
      "The 3.5 GHz C-band (3.4-3.8 GHz in Europe) is the primary base band for 5G. However, Slide 62 notes that interference and uplink coverage limits occur in C-band TDD, so operators decouple DL and UL: Downlink stays on 3.5 GHz while Uplink uses the lower 1.8 GHz band (Supplementary Uplink) for better propagation!",
      "La bande C (3,5 GHz : 3,4-3,8 GHz en Europe) est la bande de base de la 5G. La slide 62 précise qu'une interférence DL/UL peut survenir en bande C, d'où le découplage des deux liens : on utilise la bande 1,8 GHz pour le sens ascendant (UL) !",
      "حزمة C (3.5 GHz) هي الحزمة الأساسية للـ 5G، أمّا الـ slide 62 تبيّن إنّو ينجّم يصير تداخل بين DL و UL، داكا علاش نفصلوهم ونختارو 1.8 GHz للاتجاه الطالع UL!"
    ]),
    H(["2. Beyond 5G: 5G-Advanced (Rel-17 & 18) and the Road to 6G (Rel-19 & 20)", "2. Beyond 5G : 5G-Advanced (Rel-17 et 18) et prémices de la 6G", "2. ما بعد 5G: 5G-Advanced وبدايات 6G"]),
    SL("g1/p027_1.webp", "Futurs Réseaux Mobiles Part 1 · Slide 53", ["Slide 53: 2026/2027 course update on 5G-Advanced (Rel-17/18), RedCap, native AI in RAN, 71 GHz and 6G (Rel-19/20).", "Slide 53 : mise à jour 2026/2027 sur 5G-Advanced (Rel-17/18), RedCap, IA native RAN, 71 GHz et 6G (Rel-19/20).", "الـ slide 53: آخر التطوّرات في 5G-Advanced (Rel-17/18) و RedCap والذكاء الاصطناعي و 6G."]),
    LI([
      ["5G-Advanced (Releases 17 & 18): frozen standard forming the heart of 'Beyond 5G'.", "5G-Advanced (Releases 17 et 18) : coeur de la partie « Beyond 5G ».", "تطوير 5G-Advanced (Rel-17 و 18): قلب جزء Beyond 5G."],
      ["5G RedCap (Reduced Capability, Rel-17): mid-tier IoT (wearables, industrial sensors) replacing the heavier initial mMTC profile.", "5G RedCap (Rel-17) : IoT de milieu de gamme (wearables, capteurs industriels), remplaçant avantageusement le mMTC initial trop lourd.", "تقنية 5G RedCap (Rel-17): للـ IoT المتوسّط (ساعات ذكية، مستشعرات صناعية) أخفّ من mMTC الأوّل."],
      ["Native AI in the RAN (Rel-18): dynamically optimises beamforming and energy efficiency.", "IA native dans le RAN (Rel-18) : optimise dynamiquement beamforming et efficacité énergétique.", "الذكاء الاصطناعي الأصلي في RAN (Rel-18): يحسّن الـ Beamforming والطاقة."],
      ["Spectrum extension (Rel-17): extends 5G NR up to 71 GHz (FR2-2 band), including the unlicensed 60 GHz band.", "Extension du spectre (Rel-17) : jusqu'à 71 GHz (FR2-2), incluant la bande sans licence 60 GHz.", "توسيع الطيف (Rel-17): حتّى 71 GHz (FR2-2) بما فيها 60 GHz بلا رخصة."],
      ["First steps of 6G (Rel-19 & 20): RIS (Reconfigurable Intelligent Surfaces), Terahertz (THz) communications, and ISAC (Integrated Sensing and Communication).", "Prémices de la 6G (Rel-19 et 20) : Surfaces Intelligentes Réfléchissantes (RIS), communications térahertz et détection/communication intégrées.", "بدايات 6G (Rel-19 و 20): الأسطح الذكية العاكسة RIS، اتصالات التيراهرتز، والاستشعار والاتصال المدمجين."]
    ]),
    Q(["Quick check: spectrum and Beyond 5G", "Vérification rapide : spectre et Beyond 5G", "تثبّت بسرعة: الطيف وما بعد 5G"], [
      { q: ["Which frequency band is considered the primary base band for 5G (Slide 65)?", "Quelle bande de fréquences est la bande de base pour la 5G (Slide 65) ?", "أينا حزمة تردّد تعتبر الحزمة الأساسية للـ 5G؟"],
        o: [["3.5 GHz (C-band)", "3,5 GHz (bande C)", "حزمة 3.5 GHz (حزمة C)"], ["900 MHz", "900 MHz", "حزمة 900 MHz"], ["60 GHz", "60 GHz", "حزمة 60 GHz"]], a: 0,
        w: [OK, ["900 MHz is a low coverage layer band.", "900 MHz est une bande basse de couverture.", "900 MHz للتغطية الواسعة."], ["60 GHz is a short-range unlicensed mmWave band.", "60 GHz est une bande mmWave sans licence.", "60 GHz موجات ميليمترية قصيرة المدى."]],
        e: ["Slide 65: 3.5 GHz (C-band) is the base band for 5G.", "Slide 65 : la bande 3,5 GHz (bande C) est la bande de base pour la 5G.", "الـ slide 65: حزمة 3.5 GHz هي الأساس."] },
      { q: ["What is 5G RedCap (Release 17, Slide 53) designed for?", "À quoi sert 5G RedCap (Release 17, Slide 53) ?", "لشنوّة مصمّمة تقنية 5G RedCap؟"],
        o: [["Mid-tier IoT (wearables, industrial sensors) lighter than initial mMTC", "L'IoT de milieu de gamme (wearables, capteurs industriels)", "الـ IoT متوسّط المدى (ساعات ذكية ومستشعرات صناعية)"], ["Terahertz 6G backhaul", "Le backhaul térahertz 6G", "ربط التيراهرتز 6G"], ["Replacing the 5G Core", "Remplacer le coeur 5G", "تعويض قلب 5G"]], a: 0,
        w: [OK, ["THz is Rel-19/20 6G research.", "THz concerne la 6G Rel-19/20.", "التيراهرتز متاع 6G."], ["RedCap is a radio UE capability class, not a core.", "RedCap est une classe de terminal radio.", "الـ RedCap خاصّة بالأجهزة الراديو."]],
        e: ["Slide 53: 5G RedCap (Reduced Capability) in Rel-17 targets wearables and industrial sensors.", "Slide 53 : 5G RedCap (Rel-17) cible wearables et capteurs industriels.", "الـ slide 53: تستهدف الأجهزة القابلة للارتداء والمستشعرات الصناعية."] }
    ])
  ]);

  /* ---------- p05 lab: 5G NR Numerology & Throughput Simulator ---------- */
  pg("p05", ["Experiment with 5G NR numerology (mu = 0..4), bandwidth, MIMO and TDD to feel the latency vs throughput trade-off", "Expérimentez la numérologie 5G NR (mu = 0..4), la bande, le MIMO et le TDD pour sentir le compromis latence/débit", "جرّب بنفسك الترقيم الطيفي وعرض الحزمة و MIMO وشوف العلاقة بين الصبّ وزمن الاستجابة"], [
    P([
      "Use the presets below to compare a C-band eMBB carrier (mu=1, 100 MHz), a URLLC low-latency slot (mu=3, 0.125 ms), a peak FR2 mmWave 400 MHz carrier, and a failure mode where mu=0 on 400 MHz exceeds the 3GPP 275-PRB limit.",
      "Utilisez les préréglages pour comparer une porteuse eMBB bande C (mu=1, 100 MHz), un slot URLLC (mu=3, 0,125 ms), une porteuse FR2 mmWave 400 MHz et un cas limite où mu=0 sur 400 MHz dépasse la limite 3GPP de 275 PRB.",
      "استعمل الأزرار الجاهزة باش تقارن بين حزمة C للـ eMBB، وحالة URLLC بـ 0.125 ms، وحالة الذروة mmWave 400 MHz، وحالة الخطأ كي تفوت حدّ 275 PRB."
    ]),
    { t: "sim", id: "mobiles_numerology", title: X(["5G NR Numerology, Slot Grid & Peak Throughput", "Numérologie 5G NR, grille de slots et débit crête", "محاكي الترقيم الطيفي والصبّ في 5G NR"]) },
    C("tip", ["What to observe in the simulator", "Ce qu'il faut observer", "شنوّة تلاحظ في المحاكي"], [
      "1) Moving mu from 0 to 3 shrinks the slot from 1 ms to 0.125 ms (8x faster scheduling!). 2) Notice why 400 MHz REQUIRES mu >= 3: at mu=0 (15 kHz), 400 MHz would need over 2000 PRBs, far above the 3GPP 275 PRB limit. 3) Inside each slot, green = Polar-coded control, blue = LDPC data, orange = self-contained UL ACK.",
      "1) Passer de mu=0 à mu=3 réduit le slot de 1 ms à 0,125 ms (8x plus rapide). 2) Une bande de 400 MHz impose mu >= 3 pour rester sous la limite 3GPP de 275 PRB. 3) Dans chaque slot : vert = contrôle (Polar), bleu = données (LDPC), orange = ACK autonome.",
      "أوّلا كي تزيد mu من 0 لـ 3، مدّة الـ slot تصغار من 1 ms لـ 0.125 ms. ثانيا 400 MHz تفرض mu >= 3 باش ما نفوتوش حدّ 275 PRB. ثالثا داخل كل slot: الأخضر تحكّم (Polar)، الأزرق بيانات (LDPC)، والبرتقالي إقرار (ACK)."
    ])
  ]);

  /* ---------- p06 quiz (graded, 15 items) ---------- */
  pg("p06", ["Graded QCM covering 5G NR vision, KPIs, Rel-15/16/17/18, numerology and spectrum", "QCM noté couvrant la vision 5G NR, KPI, Rel-15/16/17/18, numérologie et spectre", "أسئلة اختيار منقّطة على رؤية 5G NR والإصدارات والطيف"], [
    Q(["Module 2 Graded QCM (15 questions)", "QCM noté Module 2 (15 questions)", "اختبار الموديل 2 (15 سؤال)"], [
      { q: ["What are the three main challenges of 5G (IMT-2020, Slide 42)?", "Quels sont les trois principaux défis de la 5G (Slide 42) ?", "شنوّة التحدّيات الثلاثة الرئيسية متاع 5G؟"],
        o: [["Very high throughput (eMBB), massive connections (mMTC), very low latency (URLLC)", "Très haut débit (eMBB), connexions massives (mMTC), très faible latence (URLLC)", "صبّ عالي برشا (eMBB)، اتصالات كثيفة (mMTC)، زمن استجابة ضعيف برشا (URLLC)"], ["Voice only, SMS, MMS", "Voix, SMS, MMS", "صوت ورسائل برك"], ["Circuit switching, GSM reuse, ATM", "Commutation circuit, motif GSM, ATM", "تحويل الدائرة و GSM"]], a: 0,
        w: [OK, ["2G legacy services.", "Services 2G.", "خدمات 2G قديمة."], ["Legacy telecom technologies.", "Technologies anciennes.", "تقنيات قديمة."]],
        e: ["Slide 42: 1. Très Haut Débit, 2. Connexions massives, 3. Très faible latence.", "Slide 42 : 1. Très Haut Débit, 2. Connexions massives, 3. Très faible latence.", "الـ slide 42: الأعمدة الثلاثة."] },
      { q: ["What is the target network energy reduction and IoT battery life in 5G (Slide 45)?", "Quelles sont les cibles d'économie d'énergie réseau et d'autonomie batterie IoT en 5G (Slide 45) ?", "قدّاش هدف اقتصاد الطاقة وعمر بطارية IoT في 5G؟"],
        o: [["10% energy reduction, 1-year battery", "10 % de réduction, 1 an de batterie", "10% اقتصاد وبطارية عام"], ["90% network energy reduction, up to 10 years IoT battery life", "90 % de réduction d'énergie réseau, jusqu'à 10 ans de batterie IoT", "90% اقتصاد في طاقة الشبكة وبطارية حتّى 10 سنين"], ["50% reduction, 2-year battery", "50 % de réduction, 2 ans de batterie", "50% وبطارية عامين"]], a: 1,
        w: [["Too low.", "Trop faible.", "ضعيف برشا."], OK, ["Too low.", "Trop faible.", "أقلّ من الهدف."]],
        e: ["Slide 45: 90% network energy reduction and up to 10 years battery life for low-power IoT.", "Slide 45 : 90 % de réduction d'énergie réseau et jusqu'à 10 ans de batterie IoT.", "الـ slide 45: 90% اقتصاد و 10 سنين بطارية."] },
      { q: ["What maximum mobility speed does 5G eMBB support (Slide 57)?", "Quelle vitesse maximale de mobilité supporte 5G eMBB (Slide 57) ?", "قدّاش أقصى سرعة تنقّل يدعمها 5G eMBB؟"],
        o: [["120 km/h", "120 km/h", "120 كم/س"], ["500 km/h (high-speed trains)", "500 km/h (trains à grande vitesse)", "500 كم/س (القطارات السريعة)"], ["50 km/h", "50 km/h", "50 كم/س"]], a: 1,
        w: [["Too low for high-speed rail.", "Trop bas pour les TGV.", "شويّة على القطار السريع."], OK, ["Urban speed only.", "Vitesse urbaine.", "سرعة مدينة برك."]],
        e: ["Slide 57: eMBB supports mobility up to 500 km/h.", "Slide 57 : eMBB supporte jusqu'à 500 km/h.", "الـ slide 57: حتّى 500 كم/س."] },
      { q: ["What is the 5G NR subcarrier spacing formula (Slide 59)?", "Quelle est la formule d'espacement des sous-porteuses en 5G NR (Slide 59) ?", "شنوّة قانون التباعد بين الحوامل الفرعية في 5G NR؟"],
        o: [["2^mu x 15 kHz (up to 120 or 240 kHz)", "2^mu x 15 kHz (jusqu'à 120 ou 240 kHz)", "القانون 2^mu x 15 kHz (حتّى 120 ولا 240 kHz)"], ["Fixed 15 kHz only", "Fixe à 15 kHz uniquement", "ثابت 15 kHz برك"], ["Fixed 200 kHz", "Fixe à 200 kHz", "ثابت 200 kHz"]], a: 0,
        w: [OK, ["Fixed 15 kHz was 4G LTE.", "15 kHz fixe était la 4G LTE.", "هذاك متاع 4G."], ["200 kHz was GSM carrier width.", "200 kHz était la porteuse GSM.", "هذاك متاع GSM."]],
        e: ["Slide 59: 2^N x 15 kHz up to 120 kHz or 240 kHz.", "Slide 59 : 2^N x 15 kHz jusqu'à 120 kHz ou 240 kHz.", "الـ slide 59: يتضاعف بقوى 2."] },
      { q: ["What is the maximum single component carrier bandwidth in 5G NR Release 15 (Slide 59)?", "Quelle est la largeur de bande maximale par porteuse composante en 5G NR Rel-15 ?", "قدّاش أقصى عرض حزمة لحامل واحد في 5G NR Rel-15؟"],
        o: [["20 MHz", "20 MHz", "عرض 20 MHz"], ["100 MHz", "100 MHz", "عرض 100 MHz"], ["400 MHz (and up to ~1 GHz aggregating up to 16 NR carriers)", "400 MHz (et jusqu'à ~1 GHz en agrégeant jusqu'à 16 porteuses)", "عرض 400 MHz (وحتّى 1 GHz بتجميع 16 حامل)"]], a: 2,
        w: [["20 MHz is LTE Rel-8.", "20 MHz est LTE Rel-8.", "هذا متاع 4G."], ["100 MHz is the FR1 max, not the overall NR max.", "100 MHz est le max FR1, pas FR2.", "100 MHz في FR1 برك."], OK],
        e: ["Slide 59: from 1 MHz up to 400 MHz per carrier, and up to 16 NR carriers (~1 GHz).", "Slide 59 : jusqu'à 400 MHz par porteuse et 16 porteuses (~1 GHz).", "الـ slide 59: حتّى 400 MHz للحامل."] },
      { q: ["Why did 5G NR adopt LDPC instead of LTE Turbo codes for data channels?", "Pourquoi 5G NR adopte-t-il LDPC au lieu des turbo-codes LTE pour les données ?", "علاش 5G NR اختارت LDPC عوض Turbo-codes متاع LTE؟"],
        o: [["More computationally efficient at very high data rates", "Plus efficaces sur le plan informatique à très hauts débits", "أنجع في الحساب في الصبّ العالي برشا"], ["Because LDPC only works on 2G", "Parce que LDPC ne marche qu'en 2G", "خاطر يخدم كان في 2G"], ["Because Turbo codes cannot be decoded", "Parce que les turbo-codes sont indécodables", "خاطر Turbo ما يتفكّش"]], a: 0,
        w: [OK, ["LDPC is modern high-speed coding.", "LDPC est un codage haut débit moderne.", "الـ LDPC حديث."], ["Turbo codes worked fine in 3G/4G but scale poorly to multi-Gbps.", "Les turbo-codes passent mal à l'échelle multi-Gbit/s.", "الـ Turbo يثقل في الصبّ العالي."]],
        e: ["Slide 60: LDPC is computationally more efficient than Turbo codes at high bitrates.", "Slide 60 : LDPC plus efficace informatiquement à hauts débits.", "الـ slide 60: أنجع حسابيا في الصبّ العالي."] },
      { q: ["Which duplex mode is expected to dominate in 5G bands (Slide 58)?", "Quel mode duplex est dominant dans les bandes 5G (Slide 58) ?", "أينا نظام إرسال واستقبال يهيمن في حزم 5G؟"],
        o: [["TDD (Time Division Duplex)", "TDD (Time Division Duplex)", "نظام TDD بالتقسيم الزمني"], ["Half-duplex FDD only", "FDD half-duplex uniquement", "نظام FDD نصف مزدوج"], ["Simplex", "Simplex", "اتجاه واحد برك"]], a: 0,
        w: [OK, ["Both FDD and TDD are supported, with TDD dominant.", "FDD et TDD sont supportés, TDD dominant.", "الـ TDD هو المهيمن."], ["Mobile networks are bidirectional.", "Les réseaux mobiles sont bidirectionnels.", "الشبكات المحمولة ثنائية الاتجاه."]],
        e: ["Slide 58: supports FDD or TDD, with TDD dominant.", "Slide 58 : FDD ou TDD, TDD dominant.", "الـ slide 58: هيمنة TDD."] },
      { q: ["Which features belong to 5G Phase 2 (Release 16, Slide 61)?", "Quelles fonctionnalités appartiennent à la 5G Phase 2 (Release 16, Slide 61) ?", "شنوّة المزايا اللي جات في 5G Phase 2 (Release 16)؟"],
        o: [["URLLC, C-V2X, NTN (satellites), IAB, unlicensed < 7 GHz, NOMA", "URLLC, C-V2X, NTN (satellites), IAB, spectre sans licence < 7 GHz, NOMA", "مزايا URLLC و C-V2X والأقمار NTN و IAB و NOMA"], ["Only GSM voice", "Uniquement la voix GSM", "صوت GSM برك"], ["Only LTE Release 8", "Uniquement LTE Release 8", "مزايا LTE Rel-8 برك"]], a: 0,
        w: [OK, ["Unrelated.", "Sans rapport.", "ما عندوش علاقة."], ["Unrelated.", "Sans rapport.", "ما عندوش علاقة."]],
        e: ["Slide 61 lists all Release 16 extensions.", "La slide 61 énumère toutes les extensions de la Release 16.", "الـ slide 61 تذكرهم الكل."] },
      { q: ["In 5G spectrum classification (Slide 62), what is FR1 vs FR2?", "Dans le spectre 5G (Slide 62), que représentent FR1 et FR2 ?", "في طيف 5G، شنوّة الفرق بين FR1 و FR2؟"],
        o: [["FR1 = Sub-6 GHz (Sub-3 + C-band); FR2 = mmWave (> 24 GHz)", "FR1 = Sub-6 GHz (Sub-3 + bande C) ; FR2 = ondes millimétriques (> 24 GHz)", "نطاق FR1 تحت 6 GHz، ونطاق FR2 موجات ميليمترية فوق 24 GHz"], ["FR1 = mmWave; FR2 = Sub-1 GHz", "FR1 = mmWave ; FR2 = Sub-1 GHz", "بالعكس"], ["FR1 = Wi-Fi; FR2 = Bluetooth", "FR1 = Wi-Fi ; FR2 = Bluetooth", "واي فاي وبلوتوث"]], a: 0,
        w: [OK, ["Reversed.", "Inversé.", "مقلوبين."], ["Both are 3GPP 5G NR bands.", "Ce sont des bandes 5G NR 3GPP.", "الزوز حزم 5G NR."]],
        e: ["Slide 62: FR1 = Sub-6 GHz (Sub-3 + C-band 3.4-3.6 GHz), FR2 = mmWave (24.25-86 GHz).", "Slide 62 : FR1 = Sub-6 GHz, FR2 = mmWave.", "الـ slide 62: FR1 تحت 6 GHz و FR2 موجات ميليمترية."] },
      { q: ["To avoid DL/UL interference in C-band (3.5 GHz), which band is chosen for Uplink decoupling (Slide 62)?", "Pour éviter les interférences DL/UL en bande C, quelle bande est choisie pour le sens ascendant (Slide 62) ?", "باش نتفاداو التداخل في حزمة C، أينا حزمة نختاروها للاتجاه الطالع UL؟"],
        o: [["1.8 GHz", "1,8 GHz", "حزمة 1.8 GHz"], ["60 GHz", "60 GHz", "حزمة 60 GHz"], ["28 GHz", "28 GHz", "حزمة 28 GHz"]], a: 0,
        w: [OK, ["Higher frequency worsens UL coverage.", "Une fréquence plus haute dégrade la portée UL.", "تردّد أعلى يضعّف التغطية في الطالع."], ["28 GHz is industrial mmWave.", "28 GHz est une bande mmWave.", "28 GHz موجات ميليمترية."]],
        e: ["Slide 62: UL/DL decoupling uses 1.8 GHz for the uplink.", "Slide 62 : découplage DL/UL avec choix de la bande 1,8 GHz pour l'UL.", "الـ slide 62: نختارو 1.8 GHz للاتجاه الطالع."] },
      { q: ["In the Triple-Layer concept (Slide 68), what is the role of Sub-1 GHz bands (600/700/800 MHz)?", "Dans le concept Triple-Layer, quel est le rôle des bandes basses (< 1 GHz) ?", "في مفهوم الطبقات الثلاث، شنوّة دور الترددات الواطية تحت 1 GHz؟"],
        o: [["Wide-area and deep indoor coverage (rural, IoT/mMTC)", "Couverture étendue et intérieure profonde (rural, IoT/mMTC)", "التغطية الواسعة وداخل البنايات والـ IoT"], ["Multi-gigabit stadium hotspots only", "Uniquement les hotspots multi-Gbit/s", "الصبّ الخارق في الملاعب برك"], ["Replacing optical fibre", "Remplacer la fibre optique", "تعويض الألياف البصرية"]], a: 0,
        w: [OK, ["Hotspots use FR2 mmWave.", "Les hotspots utilisent mmWave.", "الملاعب تستعمل mmWave."], ["Sub-1 GHz has narrow bandwidth.", "Les bandes basses ont une bande étroite.", "الحزمة الواطية ضيّقة."]],
        e: ["Slides 67-68: low bands deliver broad coverage and indoor penetration for IoT and rural areas.", "Slides 67-68 : couverture étendue et IoT.", "الـ slides 67-68: للتغطية الواسعة و IoT."] },
      { q: ["Which 3GPP Releases define 5G-Advanced (Slide 53)?", "Quelles Releases 3GPP définissent la 5G-Advanced (Slide 53) ?", "أينا إصدارات 3GPP تعرّف 5G-Advanced؟"],
        o: [["Releases 17 and 18", "Releases 17 et 18", "الإصدارين 17 و 18"], ["Releases 8 and 10", "Releases 8 et 10", "الإصدارين 8 و 10"], ["Releases 15 and 16", "Releases 15 et 16", "الإصدارين 15 و 16"]], a: 0,
        w: [OK, ["Rel-8/10 are 4G LTE / LTE-Advanced.", "Rel-8/10 sont 4G.", "هاذم 4G."], ["Rel-15/16 are initial 5G Phase 1 & 2.", "Rel-15/16 sont la 5G initiale.", "هاذم 5G الأولى."]],
        e: ["Slide 53: 5G-Advanced = Releases 17 & 18 (heart of Beyond 5G).", "Slide 53 : 5G-Advanced = Releases 17 et 18.", "الـ slide 53: الإصدارين 17 و 18."] },
      { q: ["Up to what frequency did Release 17 extend 5G NR (FR2-2, Slide 53)?", "Jusqu'à quelle fréquence la Release 17 a-t-elle étendu la 5G NR (Slide 53) ?", "حتّى قدّاش وسّع الإصدار 17 ترددات 5G NR؟"],
        o: [["71 GHz (including unlicensed 60 GHz)", "71 GHz (incluant les 60 GHz sans licence)", "حتّى 71 GHz (بما فيها 60 GHz بلا رخصة)"], ["6 GHz", "6 GHz", "حتّى 6 GHz"], ["3.5 GHz", "3,5 GHz", "حتّى 3.5 GHz"]], a: 0,
        w: [OK, ["6 GHz is FR1.", "6 GHz est FR1.", "6 GHz هو FR1."], ["3.5 GHz is C-band.", "3,5 GHz est la bande C.", "3.5 GHz حزمة C."]],
        e: ["Slide 53: Rel-17 extends NR up to 71 GHz (FR2-2).", "Slide 53 : Rel-17 étend la 5G NR jusqu'à 71 GHz.", "الـ slide 53: حتّى 71 GHz."] },
      { q: ["Which emerging technologies belong to the 6G studies in Releases 19 & 20 (Slide 53)?", "Quelles technologies appartiennent aux prémices de la 6G (Rel-19 et 20, Slide 53) ?", "شنوّة التقنيات اللي تأسّس للـ 6G في Rel-19 و 20؟"],
        o: [["RIS (Reconfigurable Intelligent Surfaces), Terahertz communications, integrated sensing and communication", "Surfaces Intelligentes Réfléchissantes (RIS), térahertz, détection et communication intégrées", "الأسطح الذكية RIS، التيراهرتز، والاستشعار والاتصال المدمجين"], ["GSM frequency hopping and GPRS", "Saut de fréquence GSM et GPRS", "قفز الترددات GSM"], ["3G UMTS RNC", "RNC UMTS 3G", "شبكة 3G"]], a: 0,
        w: [OK, ["2G technologies.", "Technologies 2G.", "تقنيات 2G."], ["3G technology.", "Technologie 3G.", "تقنية 3G."]],
        e: ["Slide 53: Rel-19 & 20 lay the groundwork for 6G (RIS, THz, ISAC).", "Slide 53 : Rel-19 et 20 posent les bases de la 6G (RIS, THz, détection intégrée).", "الـ slide 53: RIS و THz والاستشعار المدمج."] },
      { tf: true, q: ["In 5G NR Massive MIMO, data, control AND broadcast channels are all beamformed (Slide 58).", "En Massive MIMO 5G NR, les canaux de données, de contrôle et de diffusion sont tous en faisceau (Slide 58).", "في 5G NR Massive MIMO، قنوات البيانات والتحكّم والبثّ الكل يخدمو بالأشعة (beamformed)."],
        e: ["Slide 58 explicitly notes that data, control and broadcast channels are all beamformed.", "Slide 58 : les canaux de données, de contrôle et de diffusion sont tous en faisceau.", "الـ slide 58 تذكرها صراحة."] }
    ], true),
    { t: "h2", text: { en: "Flashcards", fr: "Cartes de révision", aeb: "بطاقات المراجعة" } },
    { t: "flash", cards: [
      { id: "m2-three", q: { en: "What are the three families of 5G use?", fr: "Quelles sont les trois familles d'usages 5G ?" }, a: { en: "eMBB (high rate), URLLC (very short and reliable), mMTC (very many objects).", fr: "eMBB (haut débit), URLLC (très court et fiable), mMTC (très nombreux objets)." } },
      { id: "m2-lat", q: { en: "User plane latency targets for the three families?", fr: "Cibles de latence du plan usager pour les trois familles ?" }, a: { en: "URLLC 0.5 ms, eMBB 4 ms, mMTC 10 s.", fr: "URLLC 0,5 ms, eMBB 4 ms, mMTC 10 s." } },
      { id: "m2-avail", q: { en: "Which availability does 5G aim for?", fr: "Quelle disponibilité vise la 5G ?" }, a: { en: "99.999 %.", fr: "99,999 %." } },
      { id: "m2-num", q: { en: "Subcarrier spacing for $\\mu = 2$?", fr: "Espacement des sous-porteuses pour $\\mu = 2$ ?" }, a: { en: "$2^2 \\times 15 = 60$ kHz.", fr: "$2^2 \\times 15 = 60$ kHz." } },
      { id: "m2-slot", q: { en: "What happens to the slot when the spacing doubles?", fr: "Que devient le slot quand l'espacement double ?" }, a: { en: "Its duration is divided by 2: 1 ms at 15 kHz, 0.5 ms at 30 kHz.", fr: "Sa durée est divisée par 2 : 1 ms à 15 kHz, 0,5 ms à 30 kHz." } },
      { id: "m2-code", q: { en: "LDPC or polar codes?", fr: "LDPC ou codes polaires ?" }, a: { en: "LDPC for data, polar codes for control channels.", fr: "LDPC pour les données, codes polaires pour les canaux de contrôle." } },
      { id: "m2-self", q: { en: "What is a self-contained slot?", fr: "Qu'est-ce qu'un slot autonome ?" }, a: { en: "Scheduling, data and acknowledgement in the same slot, so less waiting.", fr: "Ordonnancement, données et acquittement dans le même slot, donc moins d'attente." } },
      { id: "m2-fr", q: { en: "FR1 or FR2?", fr: "FR1 ou FR2 ?" }, a: { en: "FR1: below 6 GHz, good coverage. FR2: millimetre waves, huge band but short range.", fr: "FR1 : sous 6 GHz, bonne couverture. FR2 : ondes millimétriques, bande énorme mais courte portée." } },
      { id: "m2-cband", q: { en: "Which band is the base band of 5G?", fr: "Quelle est la bande de base de la 5G ?" }, a: { en: "The C-band, around 3.5 GHz.", fr: "La bande C, autour de 3,5 GHz." } },
      { id: "m2-dec", q: { en: "Why is the uplink moved to 1.8 GHz?", fr: "Pourquoi déplacer la voie montante à 1,8 GHz ?" }, a: { en: "The phone is weak: a lower frequency reaches the antenna better than 3.5 GHz.", fr: "Le mobile émet peu : une fréquence plus basse atteint mieux l'antenne que 3,5 GHz." } },
      { id: "m2-rel", q: { en: "Release 15 and Release 16?", fr: "Release 15 et Release 16 ?" }, a: { en: "Release 15: phase 1 of 5G. Release 16: phase 2, with full URLLC, C-V2X, unlicensed bands.", fr: "Release 15 : phase 1 de la 5G. Release 16 : phase 2, avec URLLC complet, C-V2X, bandes sans licence." } }
    ] }
  ]);
})();
