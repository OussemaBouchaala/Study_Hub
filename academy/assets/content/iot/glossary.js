/* Glossary: IoT Technologies and Protocols (keys used with <dfn data-g="key">) */
(function () {
  var b = function (x) { return '<bdi dir="ltr">(' + x + ')</bdi>'; };
  var g = {};
  function G(k, te, tf, ta, de, df, da) { g[k] = { term: { en: te, fr: tf, aeb: ta }, def: { en: de, fr: df, aeb: da } }; }

  G("iot", "Internet of Things (IoT)", "Internet des objets (IoT)", "إنترنت الأشياء " + b("IoT"),
    "Physical objects (sensors, actuators, machines) connected to networks so they report what they sense and can be controlled remotely.",
    "Objets physiques (capteurs, actionneurs, machines) connectés aux réseaux pour remonter ce qu'ils mesurent et être pilotés à distance.",
    "أشياء حقيقية <bdi dir=\"ltr\">(Objets physiques)</bdi> كيما الكابتورات <bdi dir=\"ltr\">(capteurs)</bdi> والمحرّكات <bdi dir=\"ltr\">(actionneurs)</bdi> متّصلة بالشبكة، تبعث شنوّة تقيس ونجّمو نتحكّمو فيها من بعيد.");
  G("m2m", "Machine to machine (M2M)", "Machine à machine (M2M)", "ماشينة لماشينة " + b("M2M"),
    "Direct data exchange between devices (sensor, controller, actuator) without a human in the loop.",
    "Échange direct de données entre équipements (capteur, contrôleur, actionneur) sans intervention humaine.",
    "تبادل معطيات مباشر بين الأجهزة بلاش ما يتدخّل إنسان.");
  G("fog", "Fog computing", "Fog computing", "الـ " + b("Fog Computing"),
    "Processing in the local network of the devices (controllers, gateways) so data does not need to travel to the cloud.",
    "Traitement dans le réseau local des objets (contrôleurs, passerelles) pour que les données n'aient pas à monter au cloud.",
    "معالجة <bdi dir=\"ltr\">(Traitement)</bdi> في الشبكة المحلية <bdi dir=\"ltr\">(réseau local)</bdi> متاع الأجهزة، باش المعطيات ما تستحقش تطلع للكلاود.");
  G("edge", "Edge computing", "Edge computing", "الـ " + b("Edge Computing"),
    "Moving computation and storage close to where data is produced, at the edge of the network, to cut latency and bandwidth.",
    "Rapprocher le calcul et le stockage de la source des données, en bordure du réseau, pour réduire latence et bande passante.",
    "نقرّبو الحساب <bdi dir=\"ltr\">(calcul)</bdi> والتخزين <bdi dir=\"ltr\">(stockage)</bdi> من بلاصة ما تتولّد المعطيات، في طرف الشبكة <bdi dir=\"ltr\">(bordure du réseau)</bdi>، باش ينقص التأخير <bdi dir=\"ltr\">(latence)</bdi> والترافيك <bdi dir=\"ltr\">(bande passante)</bdi>.");
  G("cloud", "Cloud computing", "Cloud computing", "الكلاود " + b("Cloud"),
    "Remote data centres offering compute, storage and services on demand (IaaS, PaaS, SaaS).",
    "Centres de données distants offrant calcul, stockage et services à la demande (IaaS, PaaS, SaaS).",
    "داتا سنترات بعيدة تعطيك حساب وتخزين وخدمات كي تحب " + b("IaaS, PaaS, SaaS") + ".");
  G("iotwf", "IoT World Forum reference model", "Modèle de référence de l'IoT World Forum", "نموذج " + b("IoT World Forum"),
    "Simplified IoT architecture with four communication models: device-to-device, device-to-cloud, device-to-gateway-to-cloud (fog), device-to-gateway-to-cloud-to-application.",
    "Architecture IoT simplifiée avec quatre modèles : device-to-device, device-to-cloud, device-to-gateway-to-cloud (fog), device-to-gateway-to-cloud-to-application.",
    "معمارية مبسّطة فيها أربعة نماذج اتصال: من جهاز لجهاز، من جهاز للكلاود، عبر " + b("Gateway") + "، وعبر " + b("Gateway") + " والكلاود والتطبيقة.");
  G("gateway", "Gateway", "Passerelle (gateway)", "الـ " + b("Gateway"),
    "Device that sits between two networks (for example ZigBee and IP), relays data and can translate protocols, filter and secure.",
    "Équipement entre deux réseaux (par exemple ZigBee et IP) qui relaie les données et peut traduire les protocoles, filtrer et sécuriser.",
    "جهاز بين شبكتين، يعدّي المعطيات ونجّم يترجم البروتوكولات <bdi dir=\"ltr\">(traduire les protocoles)</bdi> ويصفّي <bdi dir=\"ltr\">(filtrer)</bdi> ويأمّن <bdi dir=\"ltr\">(sécuriser)</bdi>.");
  G("broker", "MQTT broker", "Broker MQTT", "الـ " + b("Broker"),
    "Central server of MQTT: receives every published message and forwards it to the clients subscribed to its topic.",
    "Serveur central de MQTT : reçoit chaque message publié et le transmet aux clients abonnés à son topic.",
    "السرفور المركزي في " + b("MQTT") + ": يقبل كل ميساج منشور ويبعثو للي مشتركين في الـ " + b("Topic") + " متاعو.");
  G("topic", "Topic", "Topic", "الـ " + b("Topic"),
    "Hierarchical UTF-8 string such as farm/zone1/temp used by the broker to route messages; levels are separated by /.",
    "Chaîne hiérarchique UTF-8 comme farm/zone1/temp utilisée par le broker pour router les messages ; niveaux séparés par /.",
    "سلسلة كيما " + b("farm/zone1/temp") + " يستعملها الـ " + b("Broker") + " باش يوجّه الميساجات، والمستويات مفصولة بـ " + b("/") + ".");
  G("wildcard", "Wildcard (+ and #)", "Wildcard (+ et #)", "الـ " + b("Wildcard"),
    "Subscription patterns: + matches exactly one level, # matches all remaining levels (only at the end). Not allowed when publishing.",
    "Motifs d'abonnement : + remplace exactement un niveau, # tous les niveaux restants (uniquement à la fin). Interdits à la publication.",
    "رموز في الاشتراك: " + b("+") + " تعوّض مستوى واحد، و " + b("#") + " تعوّض المستويات الكل اللي بقات. ممنوعين في النشر.");
  G("qos", "Quality of Service (QoS) in MQTT", "Qualité de service (QoS) MQTT", "الـ " + b("QoS") + " في " + b("MQTT"),
    "Delivery guarantee per hop: 0 at most once, 1 at least once (PUBACK), 2 exactly once (PUBREC, PUBREL, PUBCOMP).",
    "Garantie de livraison par saut : 0 au plus une fois, 1 au moins une fois (PUBACK), 2 exactement une fois (PUBREC, PUBREL, PUBCOMP).",
    "ضمان الوصول <bdi dir=\"ltr\">(Garantie de livraison)</bdi> في كل قفزة <bdi dir=\"ltr\">(saut)</bdi>: 0 مرّة على الأكثر <bdi dir=\"ltr\">(au plus une fois)</bdi>، 1 مرّة على الأقل <bdi dir=\"ltr\">(au moins une fois)</bdi>، 2 مرّة وحدة بالضبط <bdi dir=\"ltr\">(exactement une fois)</bdi>.");
  G("retain", "Retained message", "Message retenu (retain)", "الميساج المحفوظ " + b("Retain"),
    "Last message of a topic that the broker keeps and sends immediately to any new subscriber.",
    "Dernier message d'un topic conservé par le broker et envoyé immédiatement à tout nouvel abonné.",
    "آخر ميساج في " + b("Topic") + " يخبّيه الـ " + b("Broker") + " ويبعثو طول لأي مشترك جديد.");
  G("lastwill", "Last Will and Testament", "Last Will (testament)", "الوصيّة " + b("Last Will"),
    "Message registered at CONNECT that the broker publishes if the client disconnects unexpectedly.",
    "Message déclaré au CONNECT que le broker publie si le client se déconnecte de façon inattendue.",
    "ميساج يتسجّل وقت " + b("CONNECT") + " والـ " + b("Broker") + " ينشرو كان الكليان يتقطع فجأة.");
  G("cleansession", "Clean session / persistent session", "Clean session / session persistante", b("Clean Session"),
    "Flag of CONNECT: true means a fresh session; false means the broker keeps subscriptions and queued QoS 1/2 messages while the client is offline.",
    "Drapeau du CONNECT : true donne une session neuve ; false fait garder par le broker les abonnements et messages QoS 1/2 pendant l'absence du client.",
    "فلاغ في " + b("CONNECT") + ": " + b("true") + " جلسة جديدة، " + b("false") + " الـ " + b("Broker") + " يحفظ الاشتراكات والميساجات وقت الكليان غايب.");
  G("keepalive", "Keep alive", "Keep alive", "الـ " + b("Keep Alive"),
    "Maximum silence in seconds; the client sends PINGREQ and the broker answers PINGRESP to prove the link is alive.",
    "Silence maximal en secondes ; le client envoie PINGREQ et le broker répond PINGRESP pour prouver que le lien vit.",
    "أقصى سكات بالثواني، الكليان يبعث " + b("PINGREQ") + " والـ " + b("Broker") + " يجاوب " + b("PINGRESP") + ".");
  G("mqtt", "MQTT", "MQTT", b("MQTT"),
    "Message Queuing Telemetry Transport: lightweight publish/subscribe protocol over TCP (port 1883, 8883 with TLS) through a broker.",
    "Message Queuing Telemetry Transport : protocole publish/subscribe léger sur TCP (port 1883, 8883 avec TLS) via un broker.",
    "بروتوكول نشر/اشتراك خفيف فوق " + b("TCP") + " يعدّي عبر " + b("Broker") + "، البور 1883.");
  G("mqttsn", "MQTT-SN", "MQTT-SN", b("MQTT-SN"),
    "MQTT for Sensor Networks: runs over UDP, ZigBee or other datagram links, uses 2-byte topic IDs and a gateway to reach a normal MQTT broker.",
    "MQTT pour réseaux de capteurs : fonctionne sur UDP, ZigBee ou autres liens datagramme, utilise des topic ID de 2 octets et une passerelle vers un broker MQTT.",
    "نسخة " + b("MQTT") + " لشبكات الكابتورات، تخدم فوق " + b("UDP") + " ولا " + b("ZigBee") + " وتستعمل " + b("Topic ID") + " و " + b("Gateway") + ".");
  G("coap", "CoAP", "CoAP", b("CoAP"),
    "Constrained Application Protocol: RESTful protocol over UDP (port 5683) with GET, POST, PUT, DELETE, a 4-byte header and confirmable messages.",
    "Constrained Application Protocol : protocole REST sur UDP (port 5683) avec GET, POST, PUT, DELETE, en-tête de 4 octets et messages confirmables.",
    "بروتوكول " + b("REST") + " فوق " + b("UDP") + " للأجهزة الضعيفة، هيدر 4 بايت وميساجات " + b("CON") + ".");
  G("rest", "REST", "REST", b("REST"),
    "Architectural style for web APIs: resources named by URIs and handled with stateless HTTP methods GET, POST, PUT, DELETE.",
    "Style d'architecture d'API web : ressources nommées par des URI et manipulées par des méthodes HTTP sans état GET, POST, PUT, DELETE.",
    "طريقة تصميم " + b("API") + ": موارد بأسامي " + b("URI") + " ونخدمو عليها بـ " + b("GET, POST, PUT, DELETE") + ".");
  G("http", "HTTP", "HTTP", b("HTTP"),
    "Hypertext Transfer Protocol: text request/response protocol over TCP (port 80, 443 with TLS).",
    "Hypertext Transfer Protocol : protocole texte requête/réponse sur TCP (port 80, 443 avec TLS).",
    "بروتوكول طلب/ردّ نصّي فوق " + b("TCP") + "، البور 80 ولا 443.");
  G("uri", "URI", "URI", b("URI"),
    "Uniform Resource Identifier, the name of a resource such as coap://node/temp or http://host/api/temp.",
    "Uniform Resource Identifier, le nom d'une ressource comme coap://node/temp ou http://host/api/temp.",
    "الاسم متاع المورد، كيما " + b("coap://node/temp") + ".");
  G("json", "JSON", "JSON", b("JSON"),
    "JavaScript Object Notation: text format of key/value pairs, e.g. {\"temp\": 22.5}.",
    "JavaScript Object Notation : format texte de paires clé/valeur, par ex. {\"temp\": 22.5}.",
    "فورما نصّي فيه مفاتيح وقيم كيما " + b("{\"temp\": 22.5}") + ".");
  G("tcp", "TCP", "TCP", b("TCP"),
    "Connection-oriented transport: handshake, acknowledgements, retransmission and ordering. Reliable but heavier.",
    "Transport orienté connexion : poignée de main, acquittements, retransmission et ordre. Fiable mais plus lourd.",
    "نقل بالكونيكسيون <bdi dir=\"ltr\">(Transport orienté connexion)</bdi>: مصافحة <bdi dir=\"ltr\">(handshake)</bdi>، تأكيدات <bdi dir=\"ltr\">(acquittements)</bdi>، إعادة إرسال <bdi dir=\"ltr\">(retransmission)</bdi> وترتيب <bdi dir=\"ltr\">(ordre)</bdi>. مضمون <bdi dir=\"ltr\">(Fiable)</bdi> أما أثقل.");
  G("udp", "UDP", "UDP", b("UDP"),
    "Connectionless transport: independent datagrams, no delivery or order guarantee, very light.",
    "Transport sans connexion : datagrammes indépendants, sans garantie de livraison ni d'ordre, très léger.",
    "نقل بلاش كونيكسيون <bdi dir=\"ltr\">(Transport sans connexion)</bdi>: باكيات مستقلّة <bdi dir=\"ltr\">(datagrammes indépendants)</bdi>، ما فماش ضمان وصول <bdi dir=\"ltr\">(garantie de livraison)</bdi> ولا ترتيب <bdi dir=\"ltr\">(ordre)</bdi>، خفيف برشا.");
  G("port", "Port", "Port", "البور " + b("Port"),
    "16-bit number that identifies an application on a host: MQTT 1883, MQTT/TLS 8883, CoAP 5683, HTTP 80, HTTPS 443.",
    "Numéro de 16 bits qui identifie une application sur une machine : MQTT 1883, MQTT/TLS 8883, CoAP 5683, HTTP 80, HTTPS 443.",
    "رقم يعرّف التطبيقة في الماشينة: " + b("MQTT 1883, CoAP 5683, HTTP 80") + ".");
  G("latency", "Latency", "Latence", "التأخير " + b("Latency"),
    "Time for data to go from source to destination (one way) or there and back (round-trip time, RTT).",
    "Temps pour aller de la source à la destination (aller simple) ou aller-retour (RTT).",
    "الوقت اللي تاخذو المعطيات باش توصل، ولا تمشي وترجع " + b("RTT") + ".");
  G("bandwidth", "Bandwidth", "Bande passante", "عرض النطاق " + b("Bandwidth"),
    "Maximum data rate a link can carry, in bit/s.",
    "Débit maximal qu'un lien peut transporter, en bit/s.",
    "أقصى ديبي ينجّم يهزّو الرابط، بالـ " + b("bit/s") + ".");
  G("throughput", "Throughput", "Débit utile", "الديبي الفعلي " + b("Throughput"),
    "Data rate actually achieved, always at most the bandwidth.",
    "Débit réellement obtenu, toujours au plus égal à la bande passante.",
    "الديبي اللي وصل بالحق، ديما أقل ولا يساوي عرض النطاق <bdi dir=\"ltr\">(bande passante)</bdi>.");
  G("amqp", "AMQP", "AMQP", b("AMQP"),
    "Advanced Message Queuing Protocol: message-oriented middleware with exchanges, queues and bindings, over TCP.",
    "Advanced Message Queuing Protocol : middleware orienté messages avec exchanges, files et bindings, sur TCP.",
    "بروتوكول ميساجات فيه " + b("Exchanges") + " وطوابير و " + b("Bindings") + " فوق " + b("TCP") + ".");
  G("dds", "DDS", "DDS", b("DDS"),
    "Data Distribution Service (OMG): brokerless, data-centric publish/subscribe with rich QoS, used in industrial and real-time systems.",
    "Data Distribution Service (OMG) : publish/subscribe centré données, sans broker, avec QoS riches, pour l'industriel et le temps réel.",
    "نشر/اشتراك بلاش " + b("Broker") + "، مركّز على المعطيات، يستعمل في الصناعة والوقت الحقيقي.");
  G("observe", "CoAP Observe", "CoAP Observe", b("Observe"),
    "CoAP option (RFC 7641): a client registers once on a resource and the server pushes a notification at each change.",
    "Option CoAP (RFC 7641) : un client s'enregistre une fois sur une ressource et le serveur pousse une notification à chaque changement.",
    "أوبسيون في " + b("CoAP") + ": الكليان يتسجّل مرّة والسرفور يبعثلو كل ما تتبدّل القيمة.");
  G("con", "Confirmable message (CON)", "Message confirmable (CON)", "ميساج " + b("CON"),
    "CoAP message that must be acknowledged with an ACK; retransmitted with exponential back-off otherwise. NON messages need no ACK.",
    "Message CoAP qui doit être acquitté par un ACK, sinon retransmis avec back-off exponentiel. Les messages NON n'ont pas d'ACK.",
    "ميساج " + b("CoAP") + " لازم يجيه " + b("ACK") + "، وإلا يتعاود بوقت انتظار يكبر.");
  G("piggyback", "Piggybacked response", "Réponse piggybacked", "الردّ " + b("Piggybacked"),
    "CoAP response carried directly inside the ACK of a confirmable request; a separate response comes later in its own message.",
    "Réponse CoAP portée directement dans l'ACK d'une requête confirmable ; une réponse séparée arrive plus tard dans son propre message.",
    "الردّ يجي مباشرة داخل الـ " + b("ACK") + "، والردّ " + b("Separate") + " يجي من بعد وحدو.");
  G("zigbee", "ZigBee", "ZigBee", b("ZigBee"),
    "Low-power mesh networking stack built on IEEE 802.15.4 (250 kbit/s at 2.4 GHz, years of battery life).",
    "Pile réseau maillée basse consommation construite sur IEEE 802.15.4 (250 kbit/s à 2,4 GHz, des années sur pile).",
    "شبكة " + b("Mesh") + " ما تاكلش طاقة، مبنية على " + b("IEEE 802.15.4") + "، 250 " + b("kbit/s") + ".");
  G("ieee802154", "IEEE 802.15.4", "IEEE 802.15.4", b("IEEE 802.15.4"),
    "Standard defining PHY and MAC for low-rate wireless personal area networks: 127-byte frames, CSMA/CA, 64-bit and 16-bit addresses.",
    "Norme qui définit PHY et MAC des réseaux personnels sans fil bas débit : trames de 127 octets, CSMA/CA, adresses 64 et 16 bits.",
    "نورم يعرّف الـ " + b("PHY") + " والـ " + b("MAC") + " للشبكات اللاسلكية الضعيفة: ترامة 127 بايت و " + b("CSMA/CA") + ".");
  G("ffd", "Full Function Device (FFD)", "Full Function Device (FFD)", b("FFD"),
    "802.15.4 node that can route and be a coordinator; a Reduced Function Device (RFD) is a simple end device.",
    "Nœud 802.15.4 capable de router et d'être coordinateur ; un Reduced Function Device (RFD) est un simple terminal.",
    "عقدة تنجّم تعمل " + b("Routage") + " وتكون " + b("Coordinator") + "، والـ " + b("RFD") + " جهاز بسيط في الطرف.");
  G("csmaca", "CSMA/CA", "CSMA/CA", b("CSMA/CA"),
    "Carrier Sense Multiple Access with Collision Avoidance: wait a random back-off, sense the channel, send only if it is free.",
    "Accès multiple avec écoute de porteuse et évitement de collision : attendre un back-off aléatoire, écouter le canal, émettre s'il est libre.",
    "تستنّى وقت عشوائي <bdi dir=\"ltr\">(back-off aléatoire)</bdi>، تسمع القناة <bdi dir=\"ltr\">(canal)</bdi>، وتبعث كان فارغة.");
  G("sixlowpan", "6LoWPAN", "6LoWPAN", b("6LoWPAN"),
    "IPv6 over Low-power Wireless Personal Area Networks: adaptation layer that compresses IPv6/UDP headers and fragments packets to fit 802.15.4 frames.",
    "IPv6 sur réseaux personnels sans fil basse consommation : couche d'adaptation qui compresse les en-têtes IPv6/UDP et fragmente pour tenir dans les trames 802.15.4.",
    "طبقة تكيّف تضغط هيدرات " + b("IPv6/UDP") + " وتقسّم الباكيات باش تدخل في ترامات " + b("802.15.4") + ".");
  G("rpl", "RPL", "RPL", b("RPL"),
    "IPv6 Routing Protocol for Low-power and Lossy Networks: distance-vector protocol that builds a DODAG towards a root.",
    "Protocole de routage IPv6 pour réseaux basse consommation et à pertes : protocole à vecteur de distance qui construit un DODAG vers une racine.",
    "بروتوكول راوتينغ " + b("IPv6") + " للشبكات الضعيفة، يبني " + b("DODAG") + " لجهة الجذر.");
  G("dodag", "DODAG", "DODAG", b("DODAG"),
    "Destination Oriented Directed Acyclic Graph: tree-like graph without cycles where every node has a path towards the root (LBR).",
    "Graphe orienté acyclique orienté vers la destination : graphe sans cycle où chaque nœud a un chemin vers la racine (LBR).",
    "غراف موجّه بلاش دوائر، كل عقدة عندها طريق للجذر " + b("LBR") + ".");
  G("dio", "DIO, DIS, DAO", "DIO, DIS, DAO", b("DIO, DIS, DAO"),
    "RPL ICMPv6 control messages: DIO announces the DODAG and rank, DIS asks for a DIO, DAO advertises a destination upward.",
    "Messages de contrôle ICMPv6 de RPL : DIO annonce le DODAG et le rang, DIS sollicite un DIO, DAO annonce une destination vers le haut.",
    "ميساجات " + b("RPL") + ": " + b("DIO") + " يعلن الغراف والرتبة، " + b("DIS") + " يطلب " + b("DIO") + "، " + b("DAO") + " يطلّع الوجهات للفوق.");
  G("rank", "Rank (RPL)", "Rang (RPL)", "الرتبة " + b("Rank"),
    "Position of a node relative to the root in the DODAG; it strictly increases going down, which prevents loops.",
    "Position d'un nœud par rapport à la racine dans le DODAG ; il croît strictement en descendant, ce qui évite les boucles.",
    "بلاصة العقدة <bdi dir=\"ltr\">(nœud)</bdi> بالنسبة للجذر، تكبر ديما كي نهبطو، وهكّا ما فماش دوائر <bdi dir=\"ltr\">(boucles)</bdi>.");
  G("lpwan", "LPWAN", "LPWAN", b("LPWAN"),
    "Low-Power Wide-Area Network: long range (5 to 40 km), very low data rate, years of battery life. Examples: Sigfox, LoRaWAN, NB-IoT.",
    "Réseau étendu basse consommation : longue portée (5 à 40 km), très faible débit, des années sur pile. Ex. : Sigfox, LoRaWAN, NB-IoT.",
    "شبكة بعيدة المدى <bdi dir=\"ltr\">(Réseau étendu)</bdi> من 5 لـ 40 كم، ديبي صغير برشا <bdi dir=\"ltr\">(très faible débit)</bdi>، والبطارية تدوم سنين.");
  G("sigfox", "Sigfox", "Sigfox", b("Sigfox"),
    "French proprietary LPWAN operator: ultra narrow band (100 Hz) at 868 MHz in Europe, up to 140 uplink messages of 12 bytes per day, D-BPSK up and GFSK down.",
    "Opérateur LPWAN propriétaire français : ultra narrow band (100 Hz) à 868 MHz en Europe, jusqu'à 140 messages montants de 12 octets par jour, D-BPSK montant et GFSK descendant.",
    "مشغّل " + b("LPWAN") + " فرنسي، نطاق ضيّق برشا 100 " + b("Hz") + "، 140 ميساج في النهار بـ 12 بايت.");
  G("unb", "Ultra Narrow Band (UNB)", "Ultra Narrow Band (UNB)", b("UNB"),
    "Modulation that concentrates the transmit power in a very narrow band (high power spectral density), which gives very long range and good noise immunity.",
    "Modulation qui concentre la puissance d'émission dans une bande très étroite (forte densité spectrale), d'où une très longue portée et une bonne immunité au bruit.",
    "تجمّع الطاقة <bdi dir=\"ltr\">(puissance d'émission)</bdi> في نطاق ضيّق برشا <bdi dir=\"ltr\">(bande très étroite)</bdi>، وهكّا توصل بعيد وتقاوم الضجيج <bdi dir=\"ltr\">(immunité au bruit)</bdi>.");
  G("lora", "LoRa", "LoRa", b("LoRa"),
    "Semtech patented physical layer using chirp spread spectrum in ISM bands (868 MHz in Europe).",
    "Couche physique brevetée par Semtech, à étalement de spectre par chirp, dans les bandes ISM (868 MHz en Europe).",
    "طبقة فيزيائية متاع " + b("Semtech") + " تستعمل " + b("CSS") + " في نطاقات " + b("ISM") + ".");
  G("lorawan", "LoRaWAN", "LoRaWAN", b("LoRaWAN"),
    "Open MAC protocol (LoRa Alliance) on top of LoRa: star of stars topology with end devices, gateways, network server and application server.",
    "Protocole MAC ouvert (LoRa Alliance) au-dessus de LoRa : topologie étoile d'étoiles avec terminaux, passerelles, serveur réseau et serveur d'application.",
    "بروتوكول " + b("MAC") + " مفتوح فوق " + b("LoRa") + ": أجهزة، " + b("Gateways") + "، " + b("Network Server") + " و " + b("Application Server") + ".");
  G("css", "Chirp Spread Spectrum (CSS)", "Chirp Spread Spectrum (CSS)", b("CSS"),
    "Modulation where the frequency of the signal increases (upchirp) or decreases (downchirp) linearly in time across the bandwidth.",
    "Modulation où la fréquence du signal croît (upchirp) ou décroît (downchirp) linéairement dans le temps sur toute la bande.",
    "مودولاسيون فيها الفريكونس تطلع " + b("Upchirp") + " ولا تهبط " + b("Downchirp") + " بطريقة خطّية مع الوقت.");
  G("sf", "Spreading factor (SF)", "Spreading factor (SF)", b("Spreading Factor"),
    "LoRa parameter from SF7 to SF12: each step doubles the symbol time, halves the data rate, improves the sensitivity and the range.",
    "Paramètre LoRa de SF7 à SF12 : chaque cran double la durée de symbole, divise le débit par deux, améliore la sensibilité et la portée.",
    "بارامتر " + b("LoRa") + " من " + b("SF7") + " لـ " + b("SF12") + ": كل درجة تضاعف وقت الرمز، تقسم الديبي على 2 وتزيد المدى.");
  G("nbiot", "NB-IoT", "NB-IoT", b("NB-IoT"),
    "Narrowband IoT: 3GPP Release 13 cellular LPWAN in licensed spectrum (200 kHz carrier), for small, infrequent data in hard-to-reach places.",
    "Narrowband IoT : LPWAN cellulaire 3GPP Release 13 en bande licenciée (porteuse de 200 kHz), pour peu de données, rarement, dans des endroits difficiles.",
    b("LPWAN") + " خلوي متاع " + b("3GPP") + " في طيف مرخّص، لمعطيات قليلة في بلايص صعيبة.");
  G("ltem", "LTE-M (Cat M1, eMTC)", "LTE-M (Cat M1, eMTC)", b("LTE-M"),
    "3GPP Release 13 cellular IoT on LTE with 1.4 MHz bandwidth, higher rate than NB-IoT, mobility and voice support.",
    "IoT cellulaire 3GPP Release 13 sur LTE avec 1,4 MHz de bande, débit plus élevé que NB-IoT, mobilité et voix.",
    b("IoT") + " خلوي على " + b("LTE") + " بـ 1.4 " + b("MHz") + "، أسرع من " + b("NB-IoT") + " ويقبل الحركة.");
  G("otaa", "OTAA and ABP", "OTAA et ABP", b("OTAA/ABP"),
    "LoRaWAN activation: Over-The-Air Activation uses a join request with DevEUI, AppEUI and AppKey; Activation By Personalization hard-codes DevAddr and session keys.",
    "Activation LoRaWAN : OTAA utilise une join request avec DevEUI, AppEUI et AppKey ; ABP fige DevAddr et les clés de session dans l'équipement.",
    "تفعيل " + b("LoRaWAN") + ": " + b("OTAA") + " بطلب " + b("Join") + "، و " + b("ABP") + " المفاتيح مكتوبة مسبقاً في الجهاز.");
  G("classa", "LoRaWAN classes A, B, C", "Classes LoRaWAN A, B, C", "كلاسات " + b("LoRaWAN"),
    "A: two short receive windows after each uplink (lowest energy). B: extra scheduled windows synchronised by beacons. C: receiver almost always on (lowest latency, highest energy).",
    "A : deux courtes fenêtres de réception après chaque émission (énergie minimale). B : fenêtres programmées synchronisées par beacons. C : récepteur presque toujours ouvert (latence minimale, énergie maximale).",
    b("A") + ": جوج فتحات استقبال بعد كل إرسال، " + b("B") + ": فتحات مبرمجة بالـ " + b("Beacons") + "، " + b("C") + ": يسمع ديما.");
  G("linkbudget", "Link budget and sensitivity", "Bilan de liaison et sensibilité", "الـ " + b("Link Budget") + " والحساسية",
    "Received power = transmitted power + gains - losses; the link works while the received power stays above the receiver sensitivity (in dBm).",
    "Puissance reçue = puissance émise + gains - pertes ; la liaison marche tant que la puissance reçue reste au-dessus de la sensibilité du récepteur (en dBm).",
    "القوّة المقبولة <bdi dir=\"ltr\">(puissance reçue)</bdi> = المبعوثة <bdi dir=\"ltr\">(puissance émise)</bdi> + الأرباح <bdi dir=\"ltr\">(gains)</bdi> - الخسائر <bdi dir=\"ltr\">(pertes)</bdi>، والرابط <bdi dir=\"ltr\">(liaison)</bdi> يخدم ما دامها فوق حساسية الريسيبتور <bdi dir=\"ltr\">(sensibilité du récepteur)</bdi>.");
  G("dutycycle", "Duty cycle", "Duty cycle", "الـ " + b("Duty Cycle"),
    "Fraction of time a radio transmits (active time over total time); limited to 1 % in the European 868 MHz band.",
    "Fraction du temps où la radio émet (temps actif sur temps total) ; limitée à 1 % dans la bande européenne 868 MHz.",
    "نسبة الوقت اللي الراديو يبعث فيه، محدودة بـ 1 % في أوروبا.");
  G("ism", "ISM bands", "Bandes ISM", "نطاقات " + b("ISM"),
    "Licence-free Industrial, Scientific and Medical frequency bands (433 MHz, 868 MHz in Europe, 915 MHz in the USA, 2.4 GHz).",
    "Bandes de fréquences libres Industrielles, Scientifiques et Médicales (433 MHz, 868 MHz en Europe, 915 MHz aux USA, 2,4 GHz).",
    "نطاقات فريكونس بلاش رخصة: 433، 868، 915 " + b("MHz") + " و 2.4 " + b("GHz") + ".");
  G("awsiot", "AWS IoT Core", "AWS IoT Core", b("AWS IoT Core"),
    "Amazon managed service: device gateway (MQTT, HTTPS, WebSockets), registry, device shadows, rules engine, X.509 authentication and policies.",
    "Service managé d'Amazon : passerelle (MQTT, HTTPS, WebSockets), registre, device shadows, moteur de règles, authentification X.509 et politiques.",
    "خدمة " + b("Amazon") + " فيها " + b("Gateway") + " و " + b("Registry") + " و " + b("Shadow") + " و " + b("Rules Engine") + " وشهادات " + b("X.509") + ".");
  G("shadow", "Device shadow", "Device shadow", "الـ " + b("Device Shadow"),
    "JSON document in the cloud that stores the reported and desired state of a device, even while it is offline.",
    "Document JSON dans le cloud qui garde l'état reporté et l'état désiré d'un objet, même hors ligne.",
    "ملف " + b("JSON") + " في الكلاود يحفظ الحالة " + b("Reported") + " و " + b("Desired") + " متاع الجهاز حتّى كي يكون مقطوع.");
  G("rulesengine", "Rules engine", "Moteur de règles", "الـ " + b("Rules Engine"),
    "AWS IoT service that filters incoming messages with an SQL-like SELECT and triggers actions (Lambda, DynamoDB, S3, Kinesis, SNS).",
    "Service AWS IoT qui filtre les messages entrants avec un SELECT de type SQL et déclenche des actions (Lambda, DynamoDB, S3, Kinesis, SNS).",
    "خدمة تصفّي الميساجات بـ " + b("SELECT") + " وتطلق أفعال كيما " + b("Lambda") + " و " + b("DynamoDB") + ".");
  G("iothub", "Azure IoT Hub", "Azure IoT Hub", b("Azure IoT Hub"),
    "Microsoft managed hub, the bridge between devices and their cloud solutions; supports MQTT, AMQP and HTTPS, per-device identities.",
    "Hub managé de Microsoft, pont entre les objets et leurs solutions cloud ; supporte MQTT, AMQP et HTTPS, identité par objet.",
    "خدمة " + b("Microsoft") + " هي الجسر بين الأجهزة والكلاود، تقبل " + b("MQTT, AMQP, HTTPS") + ".");
  G("x509", "X.509 certificate", "Certificat X.509", "شهادة " + b("X.509"),
    "Public-key certificate used for mutual TLS authentication between devices and the cloud.",
    "Certificat à clé publique utilisé pour l'authentification TLS mutuelle entre objets et cloud.",
    "شهادة مفتاح عمومي تستعمل باش الجهاز والكلاود يعرفو بعضهم في " + b("TLS") + ".");
  G("mec", "Multi-access Edge Computing (MEC)", "Multi-access Edge Computing (MEC)", b("MEC"),
    "ETSI standard that offers cloud-computing capabilities and an IT service environment at the edge of the operator network.",
    "Norme ETSI qui offre des capacités de cloud computing et un environnement de services IT en bordure du réseau de l'opérateur.",
    "نورم " + b("ETSI") + " يعطي قدرات كلاود في طرف شبكة المشغّل.");
  G("etsi", "ETSI", "ETSI", b("ETSI"),
    "European Telecommunications Standards Institute, author of the MEC and NFV standards.",
    "Institut européen des normes de télécommunications, auteur des normes MEC et NFV.",
    "المعهد الأوروبي لمعايير الاتصالات، هو اللي كتب " + b("MEC") + " و " + b("NFV") + ".");
  G("v2x", "V2X", "V2X", b("V2X"),
    "Vehicle-to-everything communication (vehicles, infrastructure, pedestrians, network) for cooperative perception and safety.",
    "Communication véhicule vers tout (véhicules, infrastructure, piétons, réseau) pour la perception coopérative et la sécurité.",
    "اتصال الكرهبة مع كل شي <bdi dir=\"ltr\">(vehicle-to-everything)</bdi>: كراهب، بنية تحتية <bdi dir=\"ltr\">(infrastructure)</bdi>، مترجّلين <bdi dir=\"ltr\">(piétons)</bdi> وشبكة.");
  G("edgeai", "Edge AI", "Edge AI", b("Edge AI"),
    "Running machine-learning inference (and sometimes training) on edge devices close to the data source.",
    "Exécuter l'inférence (et parfois l'entraînement) d'apprentissage automatique sur des équipements edge près des données.",
    "تشغيل الذكاء الاصطناعي على أجهزة الـ " + b("Edge") + " قريب من المعطيات.");
  G("container", "Container", "Conteneur", "الكونتونار " + b("Container"),
    "Isolated process with its own filesystem built from an image; shares the host kernel, so it starts in milliseconds.",
    "Processus isolé avec son propre système de fichiers issu d'une image ; partage le noyau de l'hôte, donc démarre en millisecondes.",
    "بروسيسوس معزول عندو الفيشيات متاعو من " + b("Image") + "، يقسم الكيرنال مع الماشينة ويقوم في ميليسكوندات.");
  G("image", "Container image", "Image de conteneur", "الـ " + b("Image"),
    "Read-only template (layers of files and metadata) from which containers are started, e.g. eclipse-mosquitto:2.",
    "Modèle en lecture seule (couches de fichiers et métadonnées) à partir duquel on lance des conteneurs, ex. eclipse-mosquitto:2.",
    "قالب للقراية برك منو نخرجو كونتونارات، كيما " + b("eclipse-mosquitto:2") + ".");
  G("vm", "Virtual machine", "Machine virtuelle", "الماشينة الافتراضية " + b("VM"),
    "Full guest operating system running on a hypervisor; heavier and slower to start than a container.",
    "Système d'exploitation invité complet sur un hyperviseur ; plus lourd et plus lent à démarrer qu'un conteneur.",
    "سيستام كامل يدور فوق " + b("Hyperviseur") + "، أثقل وأبطأ من الكونتونار.");
  G("pod", "Pod", "Pod", "الـ " + b("Pod"),
    "Smallest Kubernetes unit: one or more containers sharing one cluster IP address and storage, scheduled together on one node.",
    "Plus petite unité Kubernetes : un ou plusieurs conteneurs partageant une adresse IP du cluster et du stockage, placés ensemble sur un nœud.",
    "أصغر وحدة في " + b("Kubernetes") + ": كونتونار ولا أكثر يقسمو نفس الـ " + b("IP") + " ويخدمو على نفس الـ " + b("Node") + ".");
  G("node", "Node", "Nœud", "الـ " + b("Node"),
    "Physical or virtual machine of the cluster that runs pods through the kubelet and kube-proxy.",
    "Machine physique ou virtuelle du cluster qui exécute les pods via kubelet et kube-proxy.",
    "ماشينة في الكلاستر تدوّر الـ " + b("Pods") + " بالـ " + b("kubelet") + " و " + b("kube-proxy") + ".");
  G("controlplane", "Control plane", "Control plane", "الـ " + b("Control Plane"),
    "Brain of Kubernetes: kube-apiserver, etcd, kube-scheduler and kube-controller-manager.",
    "Cerveau de Kubernetes : kube-apiserver, etcd, kube-scheduler et kube-controller-manager.",
    "مخّ " + b("Kubernetes") + ": " + b("apiserver, etcd, scheduler, controller-manager") + ".");
  G("kubelet", "kubelet", "kubelet", b("kubelet"),
    "Agent on every node that receives pod specs and makes sure their containers run.",
    "Agent sur chaque nœud qui reçoit les spécifications des pods et s'assure que leurs conteneurs tournent.",
    "عون على كل " + b("Node") + " يقبل وصف الـ " + b("Pods") + " ويثبّت اللي الكونتونارات دايرين.");
  G("kubeproxy", "kube-proxy", "kube-proxy", b("kube-proxy"),
    "Network proxy on each node that redirects traffic to the right pods according to the Service rules.",
    "Proxy réseau sur chaque nœud qui redirige le trafic vers les bons pods selon les règles des Services.",
    "بروكسي على كل " + b("Node") + " يوجّه الترافيك للـ " + b("Pods") + " الصحاح حسب الـ " + b("Services") + ".");
  G("scheduler", "kube-scheduler", "kube-scheduler", b("kube-scheduler"),
    "Watches newly created pods with no node assigned and chooses the best node for each one.",
    "Surveille les pods créés sans nœud assigné et choisit le meilleur nœud pour chacun.",
    "يراقب الـ " + b("Pods") + " الجدد اللي ما عندهمش " + b("Node") + " ويختار لكل واحد أحسن " + b("Node") + ".");
  G("etcd", "etcd", "etcd", b("etcd"),
    "Consistent key-value store that holds the whole cluster state.",
    "Base clé-valeur cohérente qui contient tout l'état du cluster.",
    "قاعدة مفتاح/قيمة <bdi dir=\"ltr\">(base clé-valeur)</bdi> فيها حالة الكلاستر <bdi dir=\"ltr\">(cluster)</bdi> الكل.");
  G("deployment", "Deployment", "Deployment", "الـ " + b("Deployment"),
    "Kubernetes object that declares a desired number of identical pod replicas and manages rolling updates and rollbacks; managed by the controller manager.",
    "Objet Kubernetes qui déclare un nombre voulu de répliques identiques et gère les mises à jour progressives et les retours arrière ; géré par le controller manager.",
    "أوبجي يقول قدّاش نسخة من الـ " + b("Pod") + " نحبّو، ويتصرّف في التحديث والرجوع.");
  G("service", "Service", "Service", "الـ " + b("Service"),
    "Stable virtual IP and DNS name in front of a set of pods, with load balancing (ClusterIP, NodePort, LoadBalancer).",
    "IP virtuelle et nom DNS stables devant un ensemble de pods, avec répartition de charge (ClusterIP, NodePort, LoadBalancer).",
    b("IP") + " ثابتة واسم " + b("DNS") + " قدّام مجموعة " + b("Pods") + " ويقسم عليهم الحمل.");
  G("k3s", "K3s", "K3s", b("K3s"),
    "Lightweight CNCF-certified Kubernetes by Rancher, a single binary with k3s-server and k3s-agent roles; minimum 512 MB of RAM.",
    "Kubernetes léger certifié CNCF de Rancher, un seul binaire avec les rôles k3s-server et k3s-agent ; 512 Mo de RAM minimum.",
    b("Kubernetes") + " خفيف متاع " + b("Rancher") + "، بيناري واحد بدورين " + b("server") + " و " + b("agent") + "، يكفيه 512 " + b("Mo") + ".");
  G("flannel", "Flannel", "Flannel", b("Flannel"),
    "Simple layer-3 network fabric (CNI) for Kubernetes; its flanneld daemon writes routes so that pods talk across nodes without NAT.",
    "Réseau de niveau 3 simple (CNI) pour Kubernetes ; son démon flanneld écrit des routes pour que les pods communiquent entre nœuds sans NAT.",
    "شبكة طبقة 3 بسيطة لـ " + b("Kubernetes") + "، الـ " + b("flanneld") + " يكتب روتات باش الـ " + b("Pods") + " يحكيو بلاش " + b("NAT") + ".");
  G("kubeedge", "KubeEdge", "KubeEdge", b("KubeEdge"),
    "CNCF project that extends Kubernetes to edge nodes: CloudCore in the cloud, EdgeCore on the edge, connected by WebSocket; about 70 MB of memory on the edge.",
    "Projet CNCF qui étend Kubernetes aux nœuds edge : CloudCore dans le cloud, EdgeCore à l'edge, reliés par WebSocket ; environ 70 Mo de mémoire à l'edge.",
    "مشروع يمدّ " + b("Kubernetes") + " للـ " + b("Edge") + ": " + b("CloudCore") + " في الكلاود و " + b("EdgeCore") + " في الطرف.");
  G("microk8s", "MicroK8s", "MicroK8s", b("MicroK8s"),
    "Canonical lightweight Kubernetes with immutable containers and self-healing high-availability clusters.",
    "Kubernetes léger de Canonical avec conteneurs immuables et clusters haute disponibilité autoréparables.",
    b("Kubernetes") + " خفيف متاع " + b("Canonical") + " يصلّح روحو وحدو.");
  G("offloading", "Computation offloading", "Offloading de calcul", "الـ " + b("Offloading"),
    "Deciding dynamically whether a task runs locally on the IoT device or is sent to an edge (MEC) or cloud server.",
    "Décider dynamiquement si une tâche s'exécute localement sur l'objet IoT ou est envoyée vers un serveur edge (MEC) ou cloud.",
    "نقرّرو كل مرّة التاسك تخدم في الجهاز ولا تتبعث للـ " + b("Edge") + " ولا للكلاود.");
  G("rl", "Reinforcement learning (RL)", "Apprentissage par renforcement (RL)", "التعلّم بالتعزيز " + b("RL"),
    "Learning by interaction: an agent observes a state, takes an action, receives a reward, and learns a policy that maximises the cumulative reward.",
    "Apprentissage par interaction : un agent observe un état, agit, reçoit une récompense et apprend une politique qui maximise la récompense cumulée.",
    "تعلّم بالتجربة: الـ " + b("Agent") + " يشوف الحالة، يعمل فعل، ياخذ مكافأة، ويتعلّم سياسة تكبّر المجموع.");
  G("qlearning", "Q-learning", "Q-learning", b("Q-Learning"),
    "Tabular RL that learns Q(s,a), the expected cumulative reward of action a in state s, with the Bellman update.",
    "RL tabulaire qui apprend Q(s,a), la récompense cumulée espérée de l'action a dans l'état s, par la mise à jour de Bellman.",
    b("RL") + " بجدول يتعلّم " + b("Q(s,a)") + "، المكافأة المنتظرة كي نعمل الفعل في الحالة.");
  G("dqn", "Deep Q-Network (DQN)", "Deep Q-Network (DQN)", b("DQN"),
    "Neural network that approximates Q(s,a) when the state space is too large for a table; trained with experience replay and a target network.",
    "Réseau de neurones qui approxime Q(s,a) quand l'espace d'états est trop grand pour une table ; entraîné avec experience replay et réseau cible.",
    "شبكة عصبية تقرّب " + b("Q(s,a)") + " كي الحالات برشا على جدول.");
  G("replay", "Experience replay", "Experience replay", "الـ " + b("Experience Replay"),
    "Buffer of past transitions (state, action, reward, next state) sampled at random to train the DQN, which breaks temporal correlations.",
    "Mémoire de transitions passées (état, action, récompense, état suivant) échantillonnées au hasard pour entraîner le DQN, ce qui casse les corrélations temporelles.",
    "ذاكرة فيها التجارب القديمة <bdi dir=\"ltr\">(transitions passées)</bdi>، ناخذو منها بالصدفة <bdi dir=\"ltr\">(échantillonnées au hasard)</bdi> باش ندرّبو، وهكّا نكسرو الترابط في الوقت <bdi dir=\"ltr\">(corrélations temporelles)</bdi>.");
  G("epsilon", "Epsilon-greedy policy", "Politique epsilon-greedy", "سياسة " + b("ε-greedy"),
    "Choose a random action with probability epsilon (exploration) and the best known action with probability 1 - epsilon (exploitation).",
    "Choisir une action aléatoire avec la probabilité epsilon (exploration) et la meilleure action connue avec 1 - epsilon (exploitation).",
    "بالاحتمال " + b("ε") + " تجرّب فعل عشوائي، وإلا تاخذ أحسن فعل تعرفو.");
  G("reward", "Reward", "Récompense", "المكافأة " + b("Reward"),
    "Scalar signal returned by the environment after each action; in offloading it typically penalises latency and energy.",
    "Signal scalaire renvoyé par l'environnement après chaque action ; en offloading il pénalise typiquement latence et énergie.",
    "رقم ترجّعو البيئة بعد كل فعل، في الـ " + b("Offloading") + " يعاقب التأخير والطاقة.");
  G("bellman", "Bellman equation", "Équation de Bellman", "معادلة " + b("Bellman"),
    "Recursive definition Q(s,a) = r + gamma max Q(s',a'): value now equals reward now plus discounted best value next.",
    "Définition récursive Q(s,a) = r + gamma max Q(s',a') : la valeur maintenant égale la récompense immédiate plus la meilleure valeur suivante actualisée.",
    "تعريف تراجعي: القيمة توّا = المكافأة توّا + أحسن قيمة جاية مضروبة في " + b("γ") + ".");
  G("mm1", "M/M/1 queue", "File M/M/1", "الطابور " + b("M/M/1"),
    "Queue with Poisson arrivals (rate lambda), exponential service (rate mu) and one server; mean time in system 1/(mu - lambda).",
    "File avec arrivées de Poisson (taux lambda), service exponentiel (taux mu) et un serveur ; temps moyen dans le système 1/(mu - lambda).",
    "طابور بوصول " + b("Poisson") + " وخدمة أسية وسرفور واحد، الوقت المتوسط " + b("1/(μ-λ)") + ".");
  G("lstm", "LSTM", "LSTM", b("LSTM"),
    "Long Short-Term Memory: recurrent neural network with gates that keep long-range information, used to forecast time series such as ECG.",
    "Long Short-Term Memory : réseau récurrent à portes qui garde l'information à long terme, utilisé pour prévoir des séries temporelles comme l'ECG.",
    "شبكة عصبية متكرّرة بـ " + b("Gates") + " تحفظ المعلومة مدّة طويلة، نستعملوها للتنبّؤ بالسلاسل الزمنية.");
  G("ecg", "Electrocardiogram (ECG)", "Électrocardiogramme (ECG)", "تخطيط القلب " + b("ECG"),
    "Recording of the electrical activity of the heart (P wave, QRS complex, T wave), sampled for example at 125 or 360 Hz.",
    "Enregistrement de l'activité électrique du cœur (onde P, complexe QRS, onde T), échantillonné par exemple à 125 ou 360 Hz.",
    "تسجيل النشاط الكهربائي متاع القلب " + b("P, QRS, T") + ".");
  G("poisson", "Poisson process", "Processus de Poisson", "عملية " + b("Poisson"),
    "Random arrivals with constant average rate lambda; the gaps between arrivals are exponential with mean 1/lambda.",
    "Arrivées aléatoires de taux moyen constant lambda ; les intervalles entre arrivées sont exponentiels de moyenne 1/lambda.",
    "وصول عشوائي بمعدّل ثابت " + b("λ") + "، والوقت بين وصول ووصول أسّي متوسّطو " + b("1/λ") + ".");
  G("slidingwindow", "Sliding window filter", "Filtre à fenêtre glissante", "فيلتر النافذة المنزلقة",
    "Filter that computes a statistic (mean, max) over the last N samples and moves by one sample each time.",
    "Filtre qui calcule une statistique (moyenne, max) sur les N derniers échantillons et avance d'un échantillon à chaque fois.",
    "فيلتر يحسب المتوسّط ولا الماكس على آخر " + b("N") + " قيم ويتقدّم بقيمة كل مرّة.");
  G("raspberrypi", "Raspberry Pi", "Raspberry Pi", b("Raspberry Pi"),
    "Low-cost single-board computer running Linux (Raspberry Pi OS) with GPIO pins; the edge node of the TPs.",
    "Ordinateur monocarte bon marché sous Linux (Raspberry Pi OS) avec broches GPIO ; le nœud edge des TP.",
    "كمبيوتر صغير رخيص يدور بـ " + b("Linux") + " وعندو " + b("GPIO") + "، هو الـ " + b("Edge") + " في الـ TP.");
  G("gpio", "GPIO", "GPIO", b("GPIO"),
    "General Purpose Input/Output pins that read buttons and sensors or drive LEDs and relays.",
    "Broches d'entrée/sortie à usage général qui lisent boutons et capteurs ou commandent LED et relais.",
    "سبابط دخول/خروج نقراو بيهم كابتورات ولا نشعلو بيهم " + b("LED") + ".");
  G("mosquitto", "Mosquitto", "Mosquitto", b("Mosquitto"),
    "Open-source Eclipse MQTT broker, with the command-line clients mosquitto_pub and mosquitto_sub.",
    "Broker MQTT open source d'Eclipse, avec les clients en ligne de commande mosquitto_pub et mosquitto_sub.",
    b("Broker MQTT") + " مفتوح المصدر متاع " + b("Eclipse") + " مع " + b("mosquitto_pub") + " و " + b("mosquitto_sub") + ".");
  G("paho", "Eclipse Paho", "Eclipse Paho", b("Eclipse Paho"),
    "Family of MQTT client libraries; paho-mqtt is the Python one (Client, connect, publish, subscribe, loop_forever, loop_start).",
    "Famille de bibliothèques clientes MQTT ; paho-mqtt est celle de Python (Client, connect, publish, subscribe, loop_forever, loop_start).",
    "مكتبات كليان " + b("MQTT") + "، و " + b("paho-mqtt") + " هي متاع البايثون.");
  G("wsn", "Wireless sensor network (WSN)", "Réseau de capteurs sans fil (WSN)", "شبكة كابتورات لاسلكية " + b("WSN"),
    "Many small battery-powered sensor nodes that measure and relay data, often in multi-hop, towards a sink.",
    "Nombreux petits nœuds capteurs sur pile qui mesurent et relaient les données, souvent en multi-saut, vers un puits (sink).",
    "برشا كابتورات صغار بالبطارية يقيسو ويعدّيو المعطيات قفزة بقفزة لين يوصلو للـ " + b("Sink") + ".");

  window.SHGlossary = window.SHGlossary || {};
  window.SHGlossary.iot = g;
})();
