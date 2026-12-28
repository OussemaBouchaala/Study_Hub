/* Technologies et protocoles pour l'IoT (RT5, INSAT) - Dr. Eng. Sofiane Ouni - exam 2027-01-05 */
(function () {
  function T(en, fr, aeb) { if (typeof aeb === "string" && aeb.indexOf("<bdi") === 0) aeb = "الـ " + aeb; return { en: en, fr: fr, aeb: aeb }; }
  function P(id, type, min, en, fr, aeb) { return { id: id, type: type, min: min, title: T(en, fr, aeb) }; }
  var b = function (x) { return '<bdi dir="ltr">(' + x + ')</bdi>'; };
  SHCurriculum.subject({
    id: "iot", code: "IOT", accent: "#009E73", exam: "2027-01-05", teacher: "Dr. Eng. Sofiane Ouni",
    photo: "assets/img/gen/iot/hero.webp",
    title: T("IoT Technologies and Protocols", "Technologies et protocoles pour l'IoT", "تكنولوجيات وبروتوكولات " + b("IoT")),
    summary: T(
      "From zero to exam: IoT architecture and the IoT World Forum models, MQTT (QoS, retain, last will, MQTT-SN), REST and CoAP, AMQP and DDS, ZigBee, 6LoWPAN and RPL, LPWAN (Sigfox, LoRa, LoRaWAN, NB-IoT), IoT cloud platforms (AWS IoT, Azure IoT Hub), edge and fog computing, ETSI MEC, Kubernetes, K3s and KubeEdge, data filtering at the edge, task offloading with deep reinforcement learning, and the four TPs. Every past exam of Dr. Ouni (DS 2022, 2024, 2025, 2026) solved step by step.",
      "De zéro à l'examen : architecture IoT et modèles de l'IoT World Forum, MQTT (QoS, retain, last will, MQTT-SN), REST et CoAP, AMQP et DDS, ZigBee, 6LoWPAN et RPL, LPWAN (Sigfox, LoRa, LoRaWAN, NB-IoT), plateformes cloud IoT (AWS IoT, Azure IoT Hub), edge et fog computing, ETSI MEC, Kubernetes, K3s et KubeEdge, filtrage de données à l'edge, offloading de tâches par apprentissage par renforcement profond, et les quatre TP. Tous les examens de Dr. Ouni (DS 2022, 2024, 2025, 2026) corrigés pas à pas.",
      "من الصفر للامتحان: معمارية " + b("IoT") + " ونماذج " + b("IoT World Forum") + "، " + b("MQTT") + " بالـ " + b("QoS") + " و " + b("Retain") + " و " + b("Last Will") + "، " + b("REST") + " و " + b("CoAP") + "، " + b("ZigBee") + " و " + b("6LoWPAN") + " و " + b("RPL") + "، شبكات " + b("LPWAN") + " كيما " + b("Sigfox, LoRaWAN, NB-IoT") + "، منصّات الكلاود، " + b("Edge/Fog") + " و " + b("MEC") + "، " + b("Kubernetes, K3s, KubeEdge") + "، تصفية المعطيات في الـ " + b("Edge") + "، و " + b("Offloading") + " بالتعلّم بالتعزيز. وكل امتحانات الأستاذ من 2022 لتوّا محلولة خطوة بخطوة."),
    modules: [
      { id: "m0", title: T("Foundations from zero", "Fondations à partir de zéro", "الأساسيات من الصفر"), pages: [
        P("p01", "story", 6, "Why a farm in Kairouan needs protocols", "Pourquoi une ferme à Kairouan a besoin de protocoles", "علاش غابة في القيروان تستحق بروتوكولات"),
        P("p02", "lesson", 14, "Client/server versus publish/subscribe", "Client/serveur contre publication/abonnement", "كليان/سرفور مقابل نشر/اشتراك"),
        P("p03", "lesson", 14, "TCP, UDP, ports and sockets", "TCP, UDP, ports et sockets", b("TCP") + " و " + b("UDP") + " والبورات"),
        P("p04", "lesson", 14, "HTTP, REST, URIs and JSON", "HTTP, REST, URI et JSON", b("HTTP") + " و " + b("REST") + " و " + b("JSON")),
        P("p05", "lesson", 14, "Latency, bandwidth and throughput", "Latence, bande passante et débit", "التأخير وعرض النطاق والدّيبي"),
        P("p06", "lesson", 14, "Containers, images and virtual machines", "Conteneurs, images et machines virtuelles", "الكونتونار والإيماج والماشينات الافتراضية"),
        P("p07", "lesson", 14, "Raspberry Pi, Linux shell and sensors", "Raspberry Pi, shell Linux et capteurs", b("Raspberry Pi") + " والشال والكابتورات"),
        P("p08", "lab", 12, "Lab: edge or cloud, feel the delay", "Labo : edge ou cloud, sentir le délai", "مخبر: " + b("Edge") + " ولا كلاود، حسّ بالتأخير"),
        P("p09", "quiz", 15, "QCM: foundations", "QCM : fondations", "QCM: الأساسيات")
      ] },
      { id: "m1", title: T("IoT introduction and architecture", "Introduction et architecture de l'IoT", "مدخل ومعمارية الـ " + b("IoT")), pages: [
        P("p01", "story", 6, "A smart pole on Avenue Bourguiba", "Un poteau intelligent avenue Bourguiba", "عمود ذكي في شارع بورقيبة"),
        P("p02", "lesson", 14, "Why the IoT matters: impact and domains", "Pourquoi l'IoT compte : impact et domaines", "علاش الـ " + b("IoT") + " مهم: الأثر والمجالات"),
        P("p03", "lesson", 14, "Case studies: RFID fish, logistics, cold chain, smart city", "Études de cas : poisson RFID, logistique, chaîne du froid, ville intelligente", "أمثلة حقيقية: حوت بالـ " + b("RFID") + "، لوجستيك، سلسلة التبريد، مدينة ذكية"),
        P("p04", "lesson", 14, "IoT layers: from sensors to the cloud", "Les couches IoT : des capteurs au cloud", "طبقات الـ " + b("IoT") + ": من الكابتور للكلاود"),
        P("p05", "lesson", 14, "Fog computing and M2M: the smart traffic light", "Fog computing et M2M : le feu tricolore intelligent", b("Fog") + " و " + b("M2M") + ": الضوء الذكي"),
        P("p06", "lesson", 16, "The IoT World Forum communication models", "Les modèles de communication de l'IoT World Forum", "نماذج الاتصال متاع " + b("IoT World Forum")),
        P("p07", "lesson", 14, "IoT devices and their constraints", "Les objets IoT et leurs contraintes", "أجهزة الـ " + b("IoT") + " وقيودها"),
        P("p08", "lesson", 16, "Network connections: constrained links, ZigBee, Wi-Fi, Bluetooth, LPWAN", "Connexions réseau : liens contraints, ZigBee, Wi-Fi, Bluetooth, LPWAN", "الاتصالات: الروابط المحدودة، " + b("ZigBee") + "، " + b("Wi-Fi") + "، " + b("Bluetooth") + "، " + b("LPWAN")),
        P("p09", "quiz", 15, "QCM: IoT architecture", "QCM : architecture IoT", "QCM: معمارية الـ " + b("IoT")),
        P("p10", "exam", 15, "Past exams: IoT World Forum QCM questions", "Examens : questions QCM sur l'IoT World Forum", "امتحانات: أسئلة QCM على " + b("IoT World Forum"))
      ] },
      { id: "m2", title: T("MQTT in depth", "MQTT en profondeur", b("MQTT") + " بالتفصيل"), pages: [
        P("p01", "story", 6, "Drones over Sidi Bou Said", "Des drones au-dessus de Sidi Bou Saïd", "درونات فوق سيدي بوسعيد"),
        P("p02", "lesson", 14, "The broker: publish/subscribe versus message queues", "Le broker : publish/subscribe contre files de messages", "الـ " + b("Broker") + ": نشر/اشتراك مقابل الطوابير"),
        P("p03", "lesson", 14, "Topics, levels and wildcards", "Topics, niveaux et wildcards", "الـ " + b("Topics") + " والمستويات والـ " + b("Wildcards")),
        P("p04", "lesson", 16, "MQTT packets: CONNECT, PUBLISH, SUBSCRIBE and the fixed header", "Paquets MQTT : CONNECT, PUBLISH, SUBSCRIBE et l'en-tête fixe", "باكيات " + b("MQTT") + ": " + b("CONNECT, PUBLISH, SUBSCRIBE")),
        P("p05", "lesson", 16, "QoS 0, 1 and 2", "QoS 0, 1 et 2", "الـ " + b("QoS") + " 0 و 1 و 2"),
        P("p06", "lesson", 14, "Retained messages, persistent sessions and last will", "Messages retenus, sessions persistantes et last will", b("Retain") + " و " + b("Clean Session") + " و " + b("Last Will")),
        P("p07", "lesson", 14, "Mosquitto: install, passwords, TLS and WebSockets", "Mosquitto : installation, mots de passe, TLS et WebSockets", b("Mosquitto") + ": التنصيب، الباسوورد، " + b("TLS") + " و " + b("WebSockets")),
        P("p08", "lesson", 16, "Python paho-mqtt step by step", "Python paho-mqtt pas à pas", b("paho-mqtt") + " بالبايثون خطوة بخطوة"),
        P("p09", "lesson", 14, "MQTT-SN: MQTT for sensor networks", "MQTT-SN : MQTT pour les réseaux de capteurs", b("MQTT-SN") + ": " + b("MQTT") + " لشبكات الكابتورات"),
        P("p10", "lab", 14, "Lab: broker, topics and QoS under packet loss", "Labo : broker, topics et QoS avec pertes", "مخبر: الـ " + b("Broker") + " والـ " + b("QoS") + " كي يضيعو الباكيات"),
        P("p11", "quiz", 15, "QCM: MQTT", "QCM : MQTT", "QCM: " + b("MQTT")),
        P("p12", "exam", 25, "DS 2022, exercise 2: drones over MQTT, then REST", "DS 2022, exercice 2 : drones sur MQTT puis REST", "DS 2022، تمرين 2: الدرونات بالـ " + b("MQTT") + " ومن بعد " + b("REST"))
      ] },
      { id: "m3", title: T("REST, CoAP and the other IoT protocols", "REST, CoAP et les autres protocoles IoT", b("REST") + " و " + b("CoAP") + " والبروتوكولات الأخرى"), pages: [
        P("p01", "story", 6, "A greenhouse sensor that cannot afford TCP", "Un capteur de serre qui ne peut pas se payer TCP", "كابتور في سرّة ما ينجّمش يخلّص " + b("TCP")),
        P("p02", "lesson", 14, "Web services: HTTP requests, SOAP and REST", "Services web : requêtes HTTP, SOAP et REST", "الخدمات الويب: " + b("HTTP") + " و " + b("SOAP") + " و " + b("REST")),
        P("p03", "lesson", 14, "CoAP: design and the 4-byte header", "CoAP : conception et en-tête de 4 octets", b("CoAP") + ": التصميم والهيدر متاع 4 بايت"),
        P("p04", "lesson", 16, "CoAP messages: CON, NON, ACK, RST, piggybacked and separate responses", "Messages CoAP : CON, NON, ACK, RST, réponses piggybacked et séparées", "ميساجات " + b("CoAP") + ": " + b("CON, NON, ACK, RST")),
        P("p05", "lesson", 14, "CoAP observe, block transfer, caching and discovery", "CoAP observe, transfert par blocs, cache et découverte", b("Observe") + " و " + b("Block") + " والكاش والاكتشاف"),
        P("p06", "lesson", 14, "AMQP: exchanges, queues and bindings", "AMQP : exchanges, files et bindings", b("AMQP") + ": " + b("Exchanges") + " والطوابير"),
        P("p07", "lesson", 14, "DDS and industrial IoT standards", "DDS et standards de l'IoT industriel", b("DDS") + " ومعايير الـ " + b("IIoT")),
        P("p08", "lesson", 14, "Other protocols and the big comparison", "Autres protocoles et la grande comparaison", "بروتوكولات أخرى والمقارنة الكبيرة"),
        P("p09", "lab", 12, "Lab: CoAP confirmable messages over a lossy link", "Labo : messages CoAP confirmables sur un lien avec pertes", "مخبر: ميساجات " + b("CON") + " على رابط يضيّع"),
        P("p10", "quiz", 15, "QCM: REST, CoAP, AMQP, DDS", "QCM : REST, CoAP, AMQP, DDS", "QCM: " + b("REST, CoAP, AMQP, DDS")),
        P("p11", "exam", 25, "DS 2022, exercise 1: MQTT, CoAP, REST and MQTT-SN", "DS 2022, exercice 1 : MQTT, CoAP, REST et MQTT-SN", "DS 2022، تمرين 1: " + b("MQTT, CoAP, REST, MQTT-SN")),
        P("p12", "exam", 10, "Exam 2024, exercise 1 question 1: MQTT versus CoAP", "Examen 2024, exercice 1 question 1 : MQTT contre CoAP", "امتحان 2024، تمرين 1 سؤال 1: " + b("MQTT") + " مقابل " + b("CoAP"))
      ] },
      { id: "m4", title: T("Wireless sensor networks: ZigBee, 6LoWPAN and RPL", "Réseaux de capteurs sans fil : ZigBee, 6LoWPAN et RPL", "شبكات الكابتورات: " + b("ZigBee") + " و " + b("6LoWPAN") + " و " + b("RPL")), pages: [
        P("p01", "story", 6, "Olive grove sensors that talk in a mesh", "Des capteurs d'oliveraie qui parlent en maillage", "كابتورات في غابة زيتون تحكي في " + b("Mesh")),
        P("p02", "lesson", 14, "WSN applications and architecture", "Applications et architecture des WSN", "تطبيقات ومعمارية الـ " + b("WSN")),
        P("p03", "lesson", 16, "IEEE 802.15.4: PHY, MAC, CSMA/CA and beacons", "IEEE 802.15.4 : PHY, MAC, CSMA/CA et beacons", b("IEEE 802.15.4") + ": " + b("PHY, MAC, CSMA/CA")),
        P("p04", "lesson", 14, "ZigBee devices and topologies", "Équipements et topologies ZigBee", "أجهزة " + b("ZigBee") + " والطوبولوجيات"),
        P("p05", "lesson", 14, "6LoWPAN: IPv6 over 802.15.4", "6LoWPAN : IPv6 sur 802.15.4", b("6LoWPAN") + ": " + b("IPv6") + " على " + b("802.15.4")),
        P("p06", "lesson", 16, "RPL and the DODAG: DIO, DIS, DAO and rank", "RPL et le DODAG : DIO, DIS, DAO et rang", b("RPL") + " و " + b("DODAG") + ": " + b("DIO, DIS, DAO") + " والرتبة"),
        P("p07", "lab", 12, "Lab: build a DODAG from any graph", "Labo : construire un DODAG à partir d'un graphe", "مخبر: ابني " + b("DODAG") + " من أي غراف"),
        P("p08", "quiz", 15, "QCM: ZigBee, 6LoWPAN, RPL", "QCM : ZigBee, 6LoWPAN, RPL", "QCM: " + b("ZigBee, 6LoWPAN, RPL")),
        P("p09", "exam", 25, "Exam 2024, exercise 2: 6LoWPAN and the RPL DODAG", "Examen 2024, exercice 2 : 6LoWPAN et le DODAG RPL", "امتحان 2024، تمرين 2: " + b("6LoWPAN") + " و " + b("DODAG"))
      ] },
      { id: "m5", title: T("LPWAN: Sigfox, LoRa, LoRaWAN and NB-IoT", "LPWAN : Sigfox, LoRa, LoRaWAN et NB-IoT", b("LPWAN") + ": " + b("Sigfox, LoRa, LoRaWAN, NB-IoT")), pages: [
        P("p01", "story", 6, "A water meter in the Tataouine desert", "Un compteur d'eau dans le désert de Tataouine", "كونتور ماء في صحراء تطاوين"),
        P("p02", "lesson", 14, "Why LPWAN: needs, performance and architecture", "Pourquoi le LPWAN : besoins, performances et architecture", "علاش " + b("LPWAN") + ": الحاجيات والأداء والمعمارية"),
        P("p03", "lesson", 14, "Cellular IoT: LTE-M, NB-IoT, EC-GSM and 5G mMTC", "IoT cellulaire : LTE-M, NB-IoT, EC-GSM et 5G mMTC", "الـ " + b("IoT") + " الخلوي: " + b("LTE-M, NB-IoT, EC-GSM, mMTC")),
        P("p04", "lesson", 16, "Sigfox: ultra narrow band", "Sigfox : bande ultra étroite", b("Sigfox") + ": النطاق الضيّق برشا"),
        P("p05", "lesson", 16, "LoRa: chirp spread spectrum and the spreading factor", "LoRa : chirp spread spectrum et spreading factor", b("LoRa") + ": " + b("CSS") + " و " + b("Spreading Factor")),
        P("p06", "lesson", 14, "LoRaWAN architecture and frames", "Architecture et trames LoRaWAN", "معمارية وترامات " + b("LoRaWAN")),
        P("p07", "lesson", 14, "LoRaWAN classes A, B, C and activation (OTAA, ABP)", "Classes LoRaWAN A, B, C et activation (OTAA, ABP)", "كلاسات " + b("LoRaWAN") + " والتفعيل " + b("OTAA/ABP")),
        P("p08", "lesson", 16, "Link budget, range, data rate and battery life", "Bilan de liaison, portée, débit et autonomie", "الـ " + b("Link Budget") + " والمدى والديبي وعمر البطارية"),
        P("p09", "lab", 12, "Lab: play with the spreading factor", "Labo : jouer avec le spreading factor", "مخبر: العب بالـ " + b("SF")),
        P("p10", "quiz", 15, "QCM: LPWAN", "QCM : LPWAN", "QCM: " + b("LPWAN")),
        P("p11", "exam", 25, "Exam 2025, exercise 2: LoRa range, data rate and energy", "Examen 2025, exercice 2 : portée, débit et énergie LoRa", "امتحان 2025، تمرين 2: المدى والديبي والطاقة في " + b("LoRa")),
        P("p12", "exam", 15, "Exam 2024, exercise 1 questions 4 and 5: LPWAN and the LoRaWAN stack", "Examen 2024, exercice 1 questions 4 et 5 : LPWAN et pile LoRaWAN", "امتحان 2024، تمرين 1 سؤال 4 و 5: " + b("LPWAN") + " و " + b("LoRaWAN")),
        P("p13", "exam", 15, "Exam 2025 QCM: Sigfox, LoRa and LoRaWAN questions", "Examen 2025 QCM : questions Sigfox, LoRa et LoRaWAN", "امتحان 2025 QCM: أسئلة " + b("Sigfox") + " و " + b("LoRa"))
      ] },
      { id: "m6", title: T("IoT cloud platforms", "Plateformes cloud IoT", "منصّات الكلاود للـ " + b("IoT")), pages: [
        P("p01", "story", 6, "A cold chain from Sfax to Tunis in the cloud", "Une chaîne du froid de Sfax à Tunis dans le cloud", "سلسلة تبريد من صفاقس لتونس في الكلاود"),
        P("p02", "lesson", 14, "IoT and the cloud: SaaS, PaaS, IaaS and the data pipeline", "IoT et cloud : SaaS, PaaS, IaaS et la chaîne de données", "الـ " + b("IoT") + " والكلاود: " + b("SaaS, PaaS, IaaS")),
        P("p03", "lesson", 14, "Analytics architectures: Google, AWS and Azure", "Architectures d'analytique : Google, AWS et Azure", "معماريات التحليل: " + b("Google, AWS, Azure")),
        P("p04", "lesson", 14, "Azure IoT Hub and the device SDK", "Azure IoT Hub et le SDK device", b("Azure IoT Hub") + " والـ " + b("SDK")),
        P("p05", "lesson", 16, "AWS IoT Core: gateway, registry, security and policies", "AWS IoT Core : passerelle, registre, sécurité et politiques", b("AWS IoT Core") + ": الـ " + b("Gateway") + " والأمان"),
        P("p06", "lesson", 16, "AWS rules engine and device shadows", "Moteur de règles AWS et device shadows", b("Rules Engine") + " و " + b("Device Shadow")),
        P("p07", "lesson", 14, "IBM Watson, oneM2M and open-source platforms", "IBM Watson, oneM2M et plateformes open source", b("IBM Watson") + " و " + b("oneM2M") + " والمنصّات المفتوحة"),
        P("p08", "quiz", 15, "QCM: IoT cloud platforms", "QCM : plateformes cloud IoT", "QCM: منصّات الكلاود"),
        P("p09", "exam", 15, "Past exams: Azure and AWS IoT questions", "Examens : questions Azure et AWS IoT", "امتحانات: أسئلة " + b("Azure") + " و " + b("AWS IoT"))
      ] },
      { id: "m7", title: T("Edge, fog and multi-access edge computing", "Edge, fog et multi-access edge computing", b("Edge") + " و " + b("Fog") + " و " + b("MEC")), pages: [
        P("p01", "story", 6, "When 250 ms is too slow: a car on the A1 motorway", "Quand 250 ms c'est trop lent : une voiture sur l'autoroute A1", "كي 250 ms تولّي برشا: كرهبة في الأوتوروت A1"),
        P("p02", "lesson", 14, "What edge computing is and why it exists", "Ce qu'est l'edge computing et pourquoi il existe", "شنوّة الـ " + b("Edge Computing") + " وعلاش موجود"),
        P("p03", "lesson", 14, "Use cases and enabling technologies", "Cas d'usage et technologies support", "الاستعمالات والتكنولوجيات اللي تخدمو"),
        P("p04", "lesson", 14, "Edge AI: machine learning close to the data", "Edge AI : l'apprentissage automatique près des données", b("Edge AI") + ": التعلّم الآلي قريب من المعطيات"),
        P("p05", "lesson", 14, "The cloud, fog and edge continuum and edge products", "Le continuum cloud, fog et edge et les produits edge", "السلسلة كلاود، " + b("Fog") + "، " + b("Edge") + " والمنتوجات"),
        P("p06", "lesson", 16, "ETSI MEC: needs, architecture and federation", "ETSI MEC : besoins, architecture et fédération", b("ETSI MEC") + ": الحاجيات والمعمارية والفيدرالية"),
        P("p07", "lesson", 14, "Edge native applications and V2X", "Applications edge native et V2X", "تطبيقات " + b("Edge Native") + " و " + b("V2X")),
        P("p08", "lesson", 14, "The intelligent edge: pre-processing, filtering and edge analytics", "L'edge intelligent : prétraitement, filtrage et edge analytics", "الـ " + b("Edge") + " الذكي: المعالجة المسبقة والتصفية"),
        P("p09", "lab", 12, "Lab: the latency and bandwidth trade-off", "Labo : le compromis latence et bande passante", "مخبر: التوازن بين التأخير وعرض النطاق"),
        P("p10", "quiz", 15, "QCM: edge, fog and MEC", "QCM : edge, fog et MEC", "QCM: " + b("Edge, Fog, MEC")),
        P("p11", "exam", 15, "Past exams: edge computing QCM questions", "Examens : questions QCM sur l'edge computing", "امتحانات: أسئلة QCM على الـ " + b("Edge")),
        P("p12", "exam", 10, "Exam 2024, exercise 1 question 2: functions of an edge", "Examen 2024, exercice 1 question 2 : fonctions d'un edge", "امتحان 2024، تمرين 1 سؤال 2: وظائف الـ " + b("Edge"))
      ] },
      { id: "m8", title: T("Edge data filtering: TP1 and TP2", "Filtrage de données à l'edge : TP1 et TP2", "تصفية المعطيات في الـ " + b("Edge") + ": TP1 و TP2"), pages: [
        P("p01", "story", 6, "A factory in Ben Arous drowning in sensor data", "Une usine à Ben Arous noyée sous les données", "معمل في بن عروس غارق في المعطيات"),
        P("p02", "td", 20, "TP1 part 1: Mosquitto, MQTT clients and MQTT.fx", "TP1 partie 1 : Mosquitto, clients MQTT et MQTT.fx", "TP1 جزء 1: " + b("Mosquitto") + " و " + b("MQTT.fx")),
        P("p03", "td", 20, "TP1 part 2: Raspberry Pi as an edge node, Sense HAT and GPIO", "TP1 partie 2 : Raspberry Pi comme nœud edge, Sense HAT et GPIO", "TP1 جزء 2: " + b("Raspberry Pi") + " كـ " + b("Edge") + " و " + b("GPIO")),
        P("p04", "lesson", 14, "Data reduction at the edge: filtering, fusion and aggregation", "Réduction de données à l'edge : filtrage, fusion et agrégation", "تنقيص المعطيات في الـ " + b("Edge") + ": تصفية ودمج وتجميع"),
        P("p05", "lesson", 16, "Generating realistic sensor traffic: normal values and Poisson arrivals", "Générer un trafic réaliste : valeurs normales et arrivées de Poisson", "توليد ترافيك واقعي: قيم " + b("Normal") + " ووصول " + b("Poisson")),
        P("p06", "td", 20, "TP2 part 1: generating and publishing sensor data", "TP2 partie 1 : générer et publier les données capteurs", "TP2 جزء 1: توليد ونشر معطيات الكابتورات"),
        P("p07", "td", 20, "TP2 part 2: filtering at the edge and measuring the throughput", "TP2 partie 2 : filtrer à l'edge et mesurer le débit", "TP2 جزء 2: التصفية في الـ " + b("Edge") + " وقيس الديبي"),
        P("p08", "lab", 12, "Lab: how much traffic does each filter save?", "Labo : combien de trafic chaque filtre économise ?", "مخبر: قدّاش كل فيلتر يوفّر ترافيك؟"),
        P("p09", "quiz", 15, "QCM: TP1, TP2 and edge filtering", "QCM : TP1, TP2 et filtrage edge", "QCM: TP1 و TP2 والتصفية")
      ] },
      { id: "m9", title: T("Kubernetes, K3s and KubeEdge at the edge", "Kubernetes, K3s et KubeEdge à l'edge", b("Kubernetes, K3s, KubeEdge") + " في الـ " + b("Edge")), pages: [
        P("p01", "story", 6, "Three Raspberry Pis, one cluster", "Trois Raspberry Pi, un cluster", "ثلاثة " + b("Raspberry Pi") + " وكلاستر واحد"),
        P("p02", "lesson", 14, "Kubernetes at the edge: the three layers", "Kubernetes à l'edge : les trois couches", b("Kubernetes") + " في الـ " + b("Edge") + ": الثلاث طبقات"),
        P("p03", "lesson", 16, "Pods, nodes and the control plane", "Pods, nœuds et control plane", "الـ " + b("Pods") + " والـ " + b("Nodes") + " والـ " + b("Control Plane")),
        P("p04", "lesson", 14, "Pod startup and scheduling", "Démarrage et ordonnancement des pods", "تشغيل وجدولة الـ " + b("Pods")),
        P("p05", "lesson", 16, "What Kubernetes provides, with YAML manifests", "Ce que fournit Kubernetes, avec des manifestes YAML", "شنوّة يعطيك " + b("Kubernetes") + " مع ملفات " + b("YAML")),
        P("p06", "lesson", 14, "IoT edge challenges and how Kubernetes helps", "Défis de l'IoT edge et apport de Kubernetes", "تحدّيات الـ " + b("IoT Edge") + " وكيفاش يعاون " + b("Kubernetes")),
        P("p07", "lesson", 14, "Lighter alternatives: MicroK8s, K3s, KubeEdge and managed services", "Alternatives légères : MicroK8s, K3s, KubeEdge et services managés", "البدائل الخفيفة: " + b("MicroK8s, K3s, KubeEdge")),
        P("p08", "lesson", 16, "K3s architecture, Flannel and high availability", "Architecture K3s, Flannel et haute disponibilité", "معمارية " + b("K3s") + " و " + b("Flannel") + " و " + b("HA")),
        P("p09", "lesson", 16, "KubeEdge: CloudCore, EdgeCore, Kuiper and Sedna", "KubeEdge : CloudCore, EdgeCore, Kuiper et Sedna", b("KubeEdge") + ": " + b("CloudCore, EdgeCore, Kuiper, Sedna")),
        P("p10", "td", 20, "TP Kubernetes part 1: building the K3s cluster", "TP Kubernetes partie 1 : construire le cluster K3s", "TP " + b("Kubernetes") + " جزء 1: نبنيو الكلاستر"),
        P("p11", "td", 20, "TP Kubernetes part 2: deploying IoT services on the edge", "TP Kubernetes partie 2 : déployer des services IoT à l'edge", "TP " + b("Kubernetes") + " جزء 2: ننشرو خدمات " + b("IoT")),
        P("p12", "lab", 12, "Lab: schedule pods on Raspberry nodes", "Labo : ordonnancer des pods sur des nœuds Raspberry", "مخبر: جدول " + b("Pods") + " على " + b("Raspberry")),
        P("p13", "quiz", 15, "QCM: Kubernetes, K3s and KubeEdge", "QCM : Kubernetes, K3s et KubeEdge", "QCM: " + b("Kubernetes, K3s, KubeEdge")),
        P("p14", "exam", 25, "Exam 2024, exercise 3: daemon load balancing with MQTT and Kubernetes", "Examen 2024, exercice 3 : load balancing de démons avec MQTT et Kubernetes", "امتحان 2024، تمرين 3: " + b("Load Balancing") + " بالـ " + b("MQTT") + " و " + b("Kubernetes")),
        P("p15", "exam", 15, "Past exams: Kubernetes and KubeEdge QCM questions", "Examens : questions QCM Kubernetes et KubeEdge", "امتحانات: أسئلة QCM على " + b("Kubernetes"))
      ] },
      { id: "m10", title: T("Edge intelligence: offloading, reinforcement learning and the ECG TP", "Intelligence edge : offloading, apprentissage par renforcement et TP ECG", "ذكاء الـ " + b("Edge") + ": " + b("Offloading") + " والتعلّم بالتعزيز و TP ECG"), pages: [
        P("p01", "story", 6, "Should the car compute, or ask the roadside unit?", "La voiture doit-elle calculer ou demander à l'unité de bord de route ?", "الكرهبة تحسب وحدها ولا تسأل الـ " + b("RSU") + "؟"),
        P("p02", "lesson", 14, "The task offloading problem and vehicular edge computing", "Le problème d'offloading et le vehicular edge computing", "مشكل الـ " + b("Offloading") + " و " + b("VEC")),
        P("p03", "lesson", 16, "Formulating offloading: location, capacity and latency", "Formuler l'offloading : localisation, capacité et latence", "صياغة الـ " + b("Offloading") + ": البلاصة والسعة والتأخير"),
        P("p04", "lesson", 16, "Computation and communication models", "Modèles de calcul et de communication", "نماذج الحساب والاتصال"),
        P("p05", "lesson", 16, "Reinforcement learning and Q-learning", "Apprentissage par renforcement et Q-learning", "التعلّم بالتعزيز و " + b("Q-Learning")),
        P("p06", "lesson", 16, "Deep Q-networks, experience replay and double DQN", "Deep Q-networks, experience replay et double DQN", b("DQN") + " و " + b("Experience Replay") + " و " + b("Double DQN")),
        P("p07", "lesson", 14, "The DQL offloading model: state, action, reward", "Le modèle DQL d'offloading : état, action, récompense", "نموذج " + b("DQL") + ": الحالة، الفعل، المكافأة"),
        P("p08", "lesson", 14, "Queueing models for edge and fog", "Modèles de files d'attente pour l'edge et le fog", "نماذج الطوابير للـ " + b("Edge") + " و " + b("Fog")),
        P("p09", "lesson", 12, "Scheduling Kubernetes pods with reinforcement learning", "Ordonnancer les pods Kubernetes par renforcement", "جدولة الـ " + b("Pods") + " بالتعلّم بالتعزيز"),
        P("p10", "lab", 14, "Lab: train a Q-learning offloading agent", "Labo : entraîner un agent Q-learning d'offloading", "مخبر: درّب " + b("Agent Q-Learning")),
        P("p11", "td", 20, "TP ECG part 1: the ECG signal, the dataset and the LSTM", "TP ECG partie 1 : le signal ECG, le dataset et le LSTM", "TP ECG جزء 1: الإشارة والداتا والـ " + b("LSTM")),
        P("p12", "td", 20, "TP ECG part 2: forecasting at the edge over MQTT", "TP ECG partie 2 : prévision à l'edge via MQTT", "TP ECG جزء 2: التنبّؤ في الـ " + b("Edge") + " بالـ " + b("MQTT")),
        P("p13", "quiz", 15, "QCM: offloading, RL and edge AI", "QCM : offloading, RL et edge AI", "QCM: " + b("Offloading, RL, Edge AI")),
        P("p14", "exam", 25, "Exam 2025, exercise 3: offloading formulation and DQL reward", "Examen 2025, exercice 3 : formulation de l'offloading et récompense DQL", "امتحان 2025، تمرين 3: صياغة الـ " + b("Offloading") + " والمكافأة"),
        P("p15", "exam", 15, "Exam 2026 QCM: offloading and deep reinforcement learning", "Examen 2026 QCM : offloading et apprentissage par renforcement profond", "امتحان 2026 QCM: الـ " + b("Offloading") + " والـ " + b("DRL"))
      ] }
    ]
  });
})();
