/* mobiles cheat sheet */
(function () {
  var X = function (en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; };
  var B = function (t) { return '<bdi dir="ltr">(' + t + ')</bdi>'; };
  var H = function (en, fr, aeb) { return { t: "h2", text: X(en, fr, aeb) }; };
  var M = function (tex, en, fr, aeb) { return { t: "math", tex: tex, caption: X(en, fr, aeb) }; };
  window.SHCheat = window.SHCheat || {};
  SHCheat.mobiles = [
    H("4G LTE, EPC & Scheduling", "4G LTE, EPC et ordonnancement", "شبكة 4G و EPC والتجدول"),
    { t: "list", items: [
      X("E-UTRAN = eNodeBs linked by X2; connected to EPC via S1 (S1-MME control, S1-U user).", "E-UTRAN = eNodeB reliés par X2 ; connectés à l'EPC via S1 (S1-MME contrôle, S1-U usager).", "الشبكة " + B("E-UTRAN") + " فيها " + B("eNodeB") + " مربوطة بـ " + B("X2") + " وبالقلب عبر " + B("S1") + "."),
      X("NAS = EMM (mobility, auth, attach) + ESM (sessions). ECM = RRC (radio) + S1 signalling.", "NAS = EMM (mobilité, auth, attachement) + ESM (sessions). ECM = RRC (radio) + signalisation S1.", "الطبقة " + B("NAS") + " فيها " + B("EMM") + " و " + B("ESM") + "، والربط " + B("ECM = RRC + S1") + "."),
      X("PDCP in LTE: always used (ciphering + integrity + IP header compression), unlike UMTS.", "PDCP en LTE : systématique (chiffrement + intégrité + compression d'en-tête), contrairement à l'UMTS.", "الـ " + B("PDCP") + " في " + B("LTE") + " إجباري للتشفير والسلامة، عكس " + B("UMTS") + "."),
      X("Scheduler in eNodeB MAC (TTI = 1 ms): RR (fair, low throughput), Max-CQI (high throughput, starves edge), PF (trade-off).", "Ordonnanceur dans MAC de l'eNodeB (TTI = 1 ms) : RR (équitable), Max-CQI (débit max, bordure privée), PF (compromis).", "المجدول في " + B("MAC") + " كل 1 " + B("ms") + ": " + B("RR") + " عادل، " + B("Max-CQI") + " أعلى صبّ، و " + B("PF") + " توازن.")
    ] },
    M("M_i(t) = \\frac{R_i(t)}{\\overline{R}_i(t)}", "Proportional Fair metric: instantaneous achievable rate over past average rate", "Métrique Proportional Fair : débit instantané atteignable divisé par débit moyen passé", "معادلة " + B("Proportional Fair") + ": الصبّ اللحظي على الصبّ المعدّل"),
    H("5G NR KPIs, Numerology & Spectrum", "KPI 5G NR, numérologie et spectre", "مؤشّرات 5G والترقيم الطيفي والطيف"),
    M("\\Delta f = 2^{\\mu}\\times 15\\text{ kHz},\\qquad T_{\\text{slot}} = \\frac{1}{2^{\\mu}}\\text{ ms},\\qquad \\mu \\in \\{0,1,2,3,4\\}", "5G NR scalable OFDM numerology: 15, 30, 60, 120, 240 kHz; 14 OFDM symbols per slot; 1 PRB = 12 subcarriers", "Numérologie OFDM 5G NR : 15, 30, 60, 120, 240 kHz ; 14 symboles OFDM par slot ; 1 PRB = 12 sous-porteuses", "الترقيم الطيفي في " + B("5G NR") + ": من 15 لـ 240 " + B("kHz") + "، وكل " + B("slot") + " فيه 14 رمز"),
    { t: "list", items: [
      X("Three pillars (IMT-2020): eMBB (10 Gbps peak, 50 Mbps min, 4 ms UP, 500 km/h), URLLC (0.5-1 ms UP, 99.999%), mMTC (100x density, 10-year battery).", "Trois piliers : eMBB (10 Gbit/s crête, 4 ms UP, 500 km/h), URLLC (0,5-1 ms UP, 99,999 %), mMTC (100x densité, 10 ans batterie).", "الأعمدة الثلاثة: " + B("eMBB") + " للصبّ العالي، " + B("URLLC") + " لزمن الاستجابة 1 " + B("ms") + "، و " + B("mMTC") + " للـ " + B("IoT") + "."),
      X("Channel coding (Rel-15): LDPC for data channels (replaces LTE Turbo codes), Polar codes for control channels.", "Codage canal (Rel-15) : LDPC pour les données (remplace Turbo-codes LTE), codes polaires pour le contrôle.", "الترميز في " + B("5G") + ": " + B("LDPC") + " للبيانات و " + B("Polar codes") + " للتحكّم."),
      X("Spectrum: FR1 Sub-6 GHz (Sub-3 + C-band 3.4-3.8 GHz, UL decoupling 1.8 GHz), FR2 mmWave (24.25-52.6 GHz, Rel-17 up to 71 GHz).", "Spectre : FR1 Sub-6 GHz (Sub-3 + bande C 3,4-3,8 GHz, découplage UL 1,8 GHz), FR2 mmWave (24,25-52,6 GHz, Rel-17 jusqu'à 71 GHz).", "الطيف: " + B("FR1") + " تحت 6 " + B("GHz") + " (حزمة " + B("C 3.5 GHz") + ") و " + B("FR2 mmWave") + " فوق 24 " + B("GHz") + ".")
    ] },
    H("5G Core (SBA), Migration & 4G Mapping", "Coeur 5G (SBA), migration et correspondance 4G", "قلب 5G و SBA والانتقال ومكافئات 4G"),
    { t: "table", head: [X("5G NF (NGC)", "NF 5G (NGC)", "الوظيفة <bdi dir=\"ltr\">(NF)</bdi> في 5G"), X("Role", "Rôle", "الدور"), X("4G EPC Equivalent", "Équivalent 4G EPC", "المكافئ في 4G")], rows: [
      ["AMF", X("Access & mobility, slice selection, N1/N2", "Accès et mobilité, sélection de tranche, N1/N2", "النفاذ <bdi dir=\"ltr\">(Accès)</bdi> والتنقّل <bdi dir=\"ltr\">(mobilité)</bdi> واختيار الشريحة <bdi dir=\"ltr\">(sélection de tranche)</bdi>"), "MME (mobility part)"],
      ["SMF", X("PDU session management, IP, UPF control (N4)", "Gestion de session PDU, IP, contrôle UPF (N4)", "تسيير الجلسات <bdi dir=\"ltr\">(Gestion de session)</bdi> والتحكّم في UPF"), "MME (session) + S/P-GW-C"],
      ["UPF", X("User-plane routing & forwarding (N3/N6)", "Routage et transfert plan usager (N3/N6)", "توجيه <bdi dir=\"ltr\">(Routage)</bdi> ونقل <bdi dir=\"ltr\">(transfert)</bdi> بيانات المستعمل <bdi dir=\"ltr\">(plan usager)</bdi>"), "S-GW-U + P-GW-U"],
      ["AUSF", X("Authentication server", "Serveur d'authentification", "خادم التوثيق <bdi dir=\"ltr\">(Serveur d'authentification)</bdi>"), "MME (authentication)"],
      ["UDM", X("Unified subscriber profiles (fixed + mobile)", "Profils abonnés unifiés (fixe + mobile)", "بيانات المشتركين الموحّدة <bdi dir=\"ltr\">(Profils abonnés unifiés)</bdi>"), "HSS"],
      ["PCF", X("Policy control, slicing, roaming rules", "Contrôle de politique, slicing, itinérance", "قواعد السياسة <bdi dir=\"ltr\">(Contrôle de politique)</bdi> والتقطيع <bdi dir=\"ltr\">(slicing)</bdi>"), "PCRF"],
      ["NRF / NSSF / NEF", X("NF discovery / Slice selection / API exposure", "Découverte NF / Sélection tranche / Exposition API", "اكتشاف الوظائف <bdi dir=\"ltr\">(Découverte NF)</bdi> / اختيار الشريحة <bdi dir=\"ltr\">(Sélection tranche)</bdi> / كشف <bdi dir=\"ltr\">(Exposition)</bdi> API"), X("New in 5G SBA", "Nouveaux en 5G SBA", "جديد في 5G SBA")]
    ] },
    H("C-RAN, gNB Split & O-RAN", "C-RAN, découpage gNB et O-RAN", "بنية C-RAN وتقسيم gNB و O-RAN"),
    { t: "list", items: [
      X("gNB split (Rel-15 Option 2): gNB-CU = RRC / SDAP / PDCP; gNB-DU = RLC / MAC / PHY; RRH = RF chain.", "Découpage gNB (Rel-15) : gNB-CU = RRC / SDAP / PDCP ; gNB-DU = RLC / MAC / PHY ; RRH = chaîne RF.", "تقسيم " + B("gNB") + ": وحدة " + B("CU") + " فيها " + B("RRC/SDAP/PDCP") + "، ووحدة " + B("DU") + " فيها " + B("RLC/MAC/PHY") + "."),
      X("C-RAN = RRH + Fronthaul (CPRI or eCPRI over Ethernet) + centralised BBU pool (10 to 1000 RRH).", "C-RAN = RRH + Fronthaul (CPRI ou eCPRI sur Ethernet) + pool BBU centralisé (10 à 1000 RRH).", "بنية " + B("C-RAN") + " تتكوّن من " + B("RRH") + " و " + B("Fronthaul") + " ومجمّع " + B("BBU pool") + "."),
      X("O-RAN: Non-RT RIC (SLA, slice lifecycle via MANO/ONAP) + Near-RT RIC (RRM control between CU and DU).", "O-RAN : RIC non-RT (SLA, cycle de vie via MANO/ONAP) + RIC near-RT (contrôle RRM entre CU et DU).", "في " + B("O-RAN") + ": المتحكّم " + B("Non-RT RIC") + " للـ " + B("SLA") + " و " + B("Near-RT RIC") + " للـ " + B("RRM") + ".")
    ] }
  ];
})();
