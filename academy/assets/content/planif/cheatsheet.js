/* planif cheat sheet */
(function () {
  var X = function (en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; };
  var B = function (t) { return '<bdi dir="ltr">(' + t + ')</bdi>'; };
  var H = function (en, fr, aeb) { return { t: "h2", text: X(en, fr, aeb) }; };
  var M = function (tex, en, fr, aeb) { return { t: "math", tex: tex, caption: X(en, fr, aeb) }; };
  window.SHCheat = window.SHCheat || {};
  SHCheat.planif = [
    H("Foundations", "Fondations", "الأساسيات"),
    M("P(N(t)=k)=\\frac{(\\lambda t)^k}{k!}e^{-\\lambda t}\\qquad P(T>t)=e^{-t/\\tau}", "Poisson arrivals, exponential durations", "Arrivées de Poisson, durées exponentielles", "وصول بواسون <bdi dir=\"ltr\">(Arrivées de Poisson)</bdi> ومدّة أسّية <bdi dir=\"ltr\">(durées exponentielles)</bdi>"),
    M("P_{dBm}=10\\log_{10}(P/1\\,mW)\\qquad P_{dBW}=P_{dBm}-30\\qquad 2W=33,\\ 8W=39,\\ 20W=43,\\ 30W=44.8,\\ 32W=45.1\\ dBm", "Decibels", "Décibels", "الديسيبل"),
    M("S_{hex}=\\frac{3\\sqrt3}{2}R^2\\qquad U=\\sqrt3\\,R\\qquad S_{cluster}=\\frac{\\sqrt3}{2}D^2", "Hexagon", "Hexagone", "السداسي <bdi dir=\"ltr\">(Hexagone)</bdi>"),
    H("Frequency reuse", "Réutilisation", "إعادة الاستعمال"),
    M("K=i^2+ij+j^2\\qquad D=\\sqrt{3K}\\,R\\qquad q=\\frac{D}{R}=\\sqrt{3K}", "K = 1, 3, 4, 7, 9, 12, 13, 16, 19, 21; practice 3, 4, 7, 12, 21, 27; 9 = 3x3, 12 = 4x3, 21 = 7x3", "K = 1, 3, 4, 7, 9, 12, 13, 16, 19, 21 ; en pratique 3, 4, 7, 12, 21, 27 ; 9 = 3x3, 12 = 4x3, 21 = 7x3", "القيم الممكنة متاع " + B("K") + " والموتيفات العملية"),
    M("\\frac{C}{I}=\\frac{1}{\\sum_{k=1}^{K_1}(q-1)^{-\\alpha}}\\approx\\frac{1}{6\\,(q-1)^{-\\alpha}}", "Co-channel C/I, first ring of 6 interferers; FDMA 18 dB, GSM 9 dB (K = 7 or 9), 3 dB (K = 3 or 4); ACIPR: A 9 dB below C", "C/I co-canal, première couronne de 6 brouilleurs ; FDMA 18 dB, GSM 9 dB (K = 7 ou 9), 3 dB (K = 3 ou 4) ; ACIPR : A inférieur de 9 dB à C", "النسبة " + B("C/I") + " مع الحلقة الأولى، و " + B("GSM") + " يستحق 9 " + B("dB")),
    M("C_{int}=\\frac{n}{K\\cdot B}\\qquad C=\\frac{n\\,\\eta}{K\\cdot B\\cdot\\pi R^2}\\ \\mathrm{Er/Hz/km^2}", "Capacity; GSM n = 8, B = 0.4 MHz duplex, K = 9 gives 2.2 channels/cell/MHz", "Capacité ; GSM n = 8, B = 0,4 MHz duplex, K = 9 donne 2,2 canaux/cellule/MHz", "السعة <bdi dir=\"ltr\">(Capacité)</bdi>"),
    H("Link budget", "Bilan de liaison", "ميزانية الوصلة"),
    M("Pr_{MS}=Pe_{BTS}-Lc_{BTS}-Lf_{BTS}+Ga_{BTS}-L_p+G_{MS}-Lf_{MS}", "Downlink", "Liaison descendante", "الاتجاه النازل <bdi dir=\"ltr\">(Liaison descendante)</bdi>"),
    M("Pr_{BTS}=Pe_{MS}-Lf_{MS}+G_{MS}-L_p+Gd_{BTS}+Ga_{BTS}-Lf_{BTS}", "Uplink", "Liaison montante", "الاتجاه الطالع <bdi dir=\"ltr\">(Liaison montante)</bdi>"),
    M("Pe_{BTS}=Pr_{MS}+Pe_{MS}+Gd_{BTS}+Lc_{BTS}-Pr_{BTS}\\qquad \\mathrm{PIRE}=Pe-Lc-Lf+Ga\\qquad L_p=\\mathrm{PIRE}-E", "Balance; gap UL/DL 3 to 5 dB satisfactory, always under 10 dB; Pr ≥ Sens + Mfad + Mshad", "Équilibre ; écart UL/DL de 3 à 5 dB satisfaisant, toujours < 10 dB ; Pr ≥ Sens + Mfad + Mshad", "التوازن: الفرق بين 3 و 5 " + B("dB") + " مقبول"),
    H("Frequency hopping", "Saut de fréquence", "القفز الترددي"),
    M("f_t=\\mathrm{MALIST}\\big[(s_t-1+\\mathrm{MAIO})\\bmod N\\big]", "Course example (slide 59): MALIST 838..883, HSN 15 sequence 2 1 2 3 3 5 9 4..., MAIO 0 gives 841 838 841 844...; MAIO in [0, N−1]; HSN 0 cyclic, 1-63 pseudo-random, collision 1/N; TRX1 (BCCH on TS0) never hops", "Exemple du cours (slide 59) : MALIST 838..883, HSN 15, séquence 2 1 2 3 3 5 9 4..., MAIO 0 donne 841 838 841 844... ; MAIO dans [0, N−1] ; HSN 0 cyclique, 1-63 pseudo-aléatoire ; le TRX1 (BCCH sur IT0) ne saute pas", "مثال الدرس: " + B("MAIO 0") + " يعطي 841 838 841 844، و " + B("TRX1") + " ما يقفزش"),
    H("Traffic and Erlang", "Trafic et Erlang", "الحركة وإرلانغ"),
    M("A=\\lambda\\tau=\\frac{n\\,T}{3600}\\qquad E_N(A)=\\frac{A^N/N!}{\\sum_{i=0}^{N}A^i/i!}\\qquad E_N=\\frac{A\\,E_{N-1}}{N+A\\,E_{N-1}}", "Erlang unit, Erlang B and its recursion (E_0 = 1); Rigault: N = A + k√A with k = −log10(PB)", "Erlang, Erlang B et sa récurrence (E_0 = 1) ; Rigault : N = A + k√A avec k = −log10(PB)", "الإرلانغ وقانون " + B("Erlang B") + " والتكرار"),
    M("P_D=\\frac{\\frac{\\rho^c}{c!}}{\\frac{\\rho^c}{c!}+(1-\\frac{\\rho}{c})\\sum_{i=0}^{c-1}\\frac{\\rho^i}{i!}}\\qquad \\langle T\\rangle=P_D\\frac{\\tau}{c-\\rho}\\qquad \\hat\\rho_{sys}=\\sum\\rho_i+k\\sqrt{\\sum\\sigma_i^2}", "Erlang C, mean wait, peak load of user groups (k about 1.5)", "Erlang C, attente moyenne, charge maximale des groupes (k environ 1,5)", "قانون " + B("Erlang C") + " والانتظار والحمل الأقصى"),
    H("GSM dimensioning", "Dimensionnement GSM", "تحجيم GSM"),
    { t: "list", items: [
      X("1 carrier = 8 timeslots; 1 TS = 1 TCH or 8 SDCCH; TS0 of TRX1 = BCCH.", "1 porteuse = 8 IT ; 1 IT = 1 TCH ou 8 SDCCH ; IT0 du TRX1 = BCCH.", "حامل واحد فيه 8 " + B("TS") + "، و " + B("TS") + " واحد فيه " + B("TCH") + " ولا 8 " + B("SDCCH") + "."),
      X("Burst 0.577 ms, frame 4.615 ms, 114 data bits per burst: 24.7 kbit/s per TS.", "Burst 0,577 ms, trame 4,615 ms, 114 bits utiles par burst : 24,7 kbit/s par IT.", "الـ " + B("burst") + " 0.577 ms والتراما 4.615 ms، يعني 24.7 " + B("kbit/s") + " لكل " + B("TS") + "."),
      X("Abis: 4 radio TS = one 64 kbit/s PCM timeslot; a radio frame needs 2 PCM TS.", "Abis : 4 IT radio = un IT MIC à 64 kbit/s ; une trame radio occupe 2 IT MIC.", "في " + B("Abis") + " كل 4 " + B("TS") + " راديو ياخذو " + B("TS MIC") + " واحد."),
      X("Blocking: urban 2 to 5 %, rural 2 %; SDCCH usually 1 %.", "Blocage : urbain 2 à 5 %, rural 2 % ; SDCCH souvent 1 %.", "الحجب <bdi dir=\"ltr\">(Blocage)</bdi> في المدينة من 2 لـ 5 %، وفي الريف 2 %."),
      X("RXLEV: deep indoor above −65, indoor −75 to −65, incar −85 to −75, outdoor −95 to −85, carkit −110 to −95 dBm.", "RXLEV : deep indoor au-dessus de −65, indoor −75 à −65, incar −85 à −75, outdoor −95 à −85, carkit −110 à −95 dBm.", "مستويات " + B("RXLEV") + " حسب البلاصة.")
    ] }
  ];
})();
