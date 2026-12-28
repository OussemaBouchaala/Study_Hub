/* Cheat sheet: IoT Technologies and Protocols (iot) */
(function () {
  function L(en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; }
  var B = function (x) { return '<bdi dir="ltr">(' + x + ')</bdi>'; };
  function H(en, fr, aeb) { return { t: "h2", text: L(en, fr, aeb) }; }
  function H3(en, fr, aeb) { return { t: "h3", text: L(en, fr, aeb) }; }
  var YES = L("yes", "oui", "إيه"), NO = L("no", "non", "لا");

  window.SHCheat = window.SHCheat || {};
  window.SHCheat.iot = [
    /* ---------------- protocols ---------------- */
    H("Application protocols at a glance", "Protocoles applicatifs en un coup d'œil", "البروتوكولات التطبيقية في لمحة"),
    { t: "table",
      head: [L("Protocol", "Protocole", "البروتوكول <bdi dir=\"ltr\">(Protocole)</bdi>"), L("Transport, port", "Transport, port", "النقل <bdi dir=\"ltr\">(Transport)</bdi> والبور"), L("Pattern", "Modèle", "النمط <bdi dir=\"ltr\">(Modèle)</bdi>"), L("Header", "En-tête", "الهيدر <bdi dir=\"ltr\">(En-tête)</bdi>"), L("Reliability", "Fiabilité", "الضمان <bdi dir=\"ltr\">(Fiabilité)</bdi>"), L("Security", "Sécurité", "الأمان <bdi dir=\"ltr\">(Sécurité)</bdi>")],
      rows: [
        ["MQTT", "TCP 1883, TLS 8883", L("publish/subscribe through a broker, many-to-many", "publish/subscribe via un broker, multipoint", "نشر/اشتراك عبر " + B("Broker") + "، برشا لبرشا"), L("2 bytes fixed header minimum", "2 octets d'en-tête fixe minimum", "2 بايت <bdi dir=\"ltr\">(octets)</bdi> على الأقل"), "QoS 0, 1, 2", "TLS, username/password, ACL"],
        ["MQTT-SN", L("UDP, ZigBee or other datagram links, through an MQTT-SN gateway", "UDP, ZigBee ou autres liens datagramme, via une passerelle MQTT-SN", B("UDP") + " ولا " + B("ZigBee") + " عبر " + B("Gateway")), L("publish/subscribe, 2-byte topic IDs", "publish/subscribe, topic ID de 2 octets", "نشر/اشتراك بـ " + B("Topic ID") + " على 2 بايت"), L("very small", "très petit", "صغير برشا"), L("QoS -1, 0, 1, 2", "QoS -1, 0, 1, 2", "QoS -1, 0, 1, 2"), "DTLS (optional)"],
        ["CoAP", "UDP 5683, DTLS 5684", L("REST request/response, one-to-one; Observe for push", "REST requête/réponse, point à point ; Observe pour le push", B("REST") + " طلب/ردّ، و " + B("Observe") + " للإشعارات"), L("4 bytes fixed header", "4 octets d'en-tête fixe", "4 بايت <bdi dir=\"ltr\">(octets)</bdi>"), L("CON + ACK with retransmission, or NON", "CON + ACK avec retransmission, ou NON", B("CON") + " و " + B("ACK") + " مع إعادة، ولا " + B("NON")), "DTLS"],
        ["HTTP / REST", "TCP 80, TLS 443", L("request/response, client/server, one-to-one", "requête/réponse, client/serveur, point à point", "طلب/ردّ <bdi dir=\"ltr\">(requête/réponse)</bdi>، كليان/سرفور <bdi dir=\"ltr\">(client/serveur)</bdi>"), L("text headers, hundreds of bytes", "en-têtes texte, centaines d'octets", "هيدرات نصّية <bdi dir=\"ltr\">(en-têtes texte)</bdi>، مئات البايتات <bdi dir=\"ltr\">(octets)</bdi>"), L("TCP reliability, no QoS levels", "fiabilité TCP, pas de niveaux de QoS", "ضمان " + B("TCP") + " برك"), "TLS (HTTPS), OAuth, tokens"],
        ["AMQP", "TCP 5672, TLS 5671", L("message queues: exchanges, queues, bindings", "files de messages : exchanges, queues, bindings", "طوابير: " + B("Exchanges, Queues, Bindings")), L("8-byte frame header", "en-tête de trame de 8 octets", "8 بايت <bdi dir=\"ltr\">(octets)</bdi>"), L("acknowledgements, durable queues, transactions", "acquittements, files durables, transactions", "تأكيدات <bdi dir=\"ltr\">(acquittements)</bdi> وطوابير دايمة <bdi dir=\"ltr\">(files durables)</bdi>"), "TLS, SASL"],
        ["DDS", L("UDP (RTPS wire protocol), multicast discovery", "UDP (protocole RTPS), découverte multicast", B("UDP RTPS") + " مع اكتشاف " + B("Multicast")), L("data-centric publish/subscribe, no broker", "publish/subscribe centré données, sans broker", "نشر/اشتراك بلاش " + B("Broker")), L("compact binary", "binaire compact", "ثنائي صغير <bdi dir=\"ltr\">(binaire compact)</bdi>"), L("more than 20 QoS policies (reliability, deadline, durability...)", "plus de 20 politiques QoS (fiabilité, deadline, durabilité...)", "أكثر من 20 سياسة " + B("QoS")), "DDS Security"]
      ],
      caption: L("Exam habit (DS 2022, exam 2024): compare TCP or UDP, communication type, point-to-point or multipoint, security, packet size and number of messages.",
        "Habitude d'examen (DS 2022, examen 2024) : comparer TCP ou UDP, type de communication, point à point ou multipoint, sécurité, taille des paquets et nombre de messages.",
        "في الامتحان (" + B("DS 2022") + " و 2024) يطلبو مقارنة: " + B("TCP/UDP") + "، نوع الاتصال، نقطة لنقطة ولا متعدّد، الأمان، حجم الباكيات وعدد الميساجات.") },

    /* ---------------- MQTT ---------------- */
    H("MQTT essentials", "L'essentiel de MQTT", "الأساسيات متاع " + B("MQTT")),
    { t: "table",
      head: [L("QoS", "QoS", "QoS"), L("Guarantee", "Garantie", "الضمان <bdi dir=\"ltr\">(Fiabilité)</bdi>"), L("Packets on one hop", "Paquets sur un saut", "الباكيات <bdi dir=\"ltr\">(Paquets)</bdi> في قفزة <bdi dir=\"ltr\">(saut)</bdi>"), L("Risk", "Risque", "الخطر")],
      rows: [
        ["0", L("at most once (fire and forget)", "au plus une fois (fire and forget)", "مرّة على الأكثر <bdi dir=\"ltr\">(au plus une fois)</bdi>"), "PUBLISH", L("message can be lost", "message peut être perdu", "الميساج ينجّم يضيع")],
        ["1", L("at least once", "au moins une fois", "مرّة على الأقل <bdi dir=\"ltr\">(au moins une fois)</bdi>"), "PUBLISH, PUBACK", L("duplicates (DUP flag on retry)", "doublons (drapeau DUP en retransmission)", "نسخ معاودة " + B("DUP"))],
        ["2", L("exactly once (four-step handshake)", "exactement une fois (poignée de main en 4 temps)", "مرّة وحدة بالضبط <bdi dir=\"ltr\">(exactement une fois)</bdi>، 4 مراحل <bdi dir=\"ltr\">(four-step handshake)</bdi>"), "PUBLISH, PUBREC, PUBREL, PUBCOMP", L("slowest, most overhead", "le plus lent, le plus coûteux", "الأبطأ والأثقل")]
      ],
      caption: L("QoS is negotiated per hop: publisher to broker uses the publish QoS, broker to subscriber uses min(publish QoS, subscription QoS). To be sure every subscriber received a message, subscribers must also subscribe with QoS 1 or 2 (the publisher alone cannot see the subscribers' acknowledgements).",
        "La QoS est négociée par saut : publisher vers broker utilise la QoS de publication, broker vers abonné utilise min(QoS de publication, QoS d'abonnement). Pour être sûr que chaque abonné a reçu, les abonnés doivent aussi s'abonner en QoS 1 ou 2 (le publisher seul ne voit pas les acquittements des abonnés).",
        "الـ " + B("QoS") + " تتفاهم في كل قفزة: من الناشر للـ " + B("Broker") + " بـ " + B("QoS") + " النشر، ومن الـ " + B("Broker") + " للمشترك بالأصغر بين الاثنين. باش تتأكّد اللي المشتركين الكل قبلو، لازم حتّى هوما يشتركو بـ " + B("QoS 1") + " ولا 2.") },
    { t: "list", items: [
      L("Control packets (MQTT 3.1.1): CONNECT, CONNACK, PUBLISH, PUBACK, PUBREC, PUBREL, PUBCOMP, SUBSCRIBE, SUBACK, UNSUBSCRIBE, UNSUBACK, PINGREQ, PINGRESP, DISCONNECT (MQTT 5 adds AUTH).",
        "Paquets de contrôle (MQTT 3.1.1) : CONNECT, CONNACK, PUBLISH, PUBACK, PUBREC, PUBREL, PUBCOMP, SUBSCRIBE, SUBACK, UNSUBSCRIBE, UNSUBACK, PINGREQ, PINGRESP, DISCONNECT (MQTT 5 ajoute AUTH).",
        "باكيات التحكّم: " + B("CONNECT, CONNACK, PUBLISH, PUBACK, PUBREC, PUBREL, PUBCOMP, SUBSCRIBE, SUBACK, UNSUBSCRIBE, UNSUBACK, PINGREQ, PINGRESP, DISCONNECT") + "، و " + B("MQTT 5") + " يزيد " + B("AUTH") + "."),
      L("Fixed header: byte 1 = packet type (4 bits) + flags (DUP, QoS 2 bits, RETAIN), then remaining length on 1 to 4 bytes.",
        "En-tête fixe : octet 1 = type de paquet (4 bits) + drapeaux (DUP, QoS 2 bits, RETAIN), puis longueur restante sur 1 à 4 octets.",
        "الهيدر الثابت: البايت الأوّل فيه النوع على 4 " + B("bits") + " والفلاغات " + B("DUP, QoS, RETAIN") + "، ومن بعد الطول من 1 لـ 4 بايت."),
      L("Wildcards only in SUBSCRIBE: + replaces exactly one level (farm/+/temp), # replaces all remaining levels and must be last (farm/#, which also matches farm). Topics starting with $ (such as $SYS) are not matched by a leading wildcard.",
        "Wildcards uniquement au SUBSCRIBE : + remplace exactement un niveau (farm/+/temp), # remplace tous les niveaux restants et doit être en dernier (farm/#, qui correspond aussi à farm). Les topics commençant par $ (comme $SYS) ne sont pas captés par un wildcard initial.",
        "الـ " + B("Wildcards") + " في الاشتراك برك: " + B("+") + " تعوّض مستوى واحد، و " + B("#") + " تعوّض الباقي الكل ولازم تكون في الآخر."),
      L("Retain: the broker keeps the last retained message of a topic and sends it at once to every new subscriber. Clean session false: the broker keeps subscriptions and queued QoS 1/2 messages while the client is offline. Last Will: message given in CONNECT, published by the broker if the client disappears without DISCONNECT. Keep alive: PINGREQ/PINGRESP; the broker closes the link after 1.5 x keep alive of silence.",
        "Retain : le broker garde le dernier message retenu d'un topic et l'envoie tout de suite à chaque nouvel abonné. Clean session à false : le broker garde abonnements et messages QoS 1/2 en attente pendant l'absence du client. Last Will : message donné au CONNECT, publié par le broker si le client disparaît sans DISCONNECT. Keep alive : PINGREQ/PINGRESP ; le broker ferme après 1,5 x keep alive de silence.",
        "الـ " + B("Retain") + ": آخر ميساج يتخبّى ويتبعث طول للمشترك الجديد. " + B("Clean Session = false") + ": الـ " + B("Broker") + " يحفظ الاشتراكات والميساجات. " + B("Last Will") + ": ميساج يتنشر كان الكليان طاح فجأة. " + B("Keep Alive") + ": بعد 1.5 مرّة من السكات الـ " + B("Broker") + " يسكّر.")
    ] },
    H3("Mosquitto on a Raspberry Pi", "Mosquitto sur un Raspberry Pi", B("Mosquitto") + " على " + B("Raspberry Pi")),
    { t: "code", lang: "bash", code:
      "sudo apt install -y mosquitto mosquitto-clients\n" +
      "sudo systemctl enable --now mosquitto\n" +
      "# subscribe (-v prints the topic, -d debug flags)\n" +
      "mosquitto_sub -h localhost -t \"sensors/machines/+/temperature/+\" -v -d\n" +
      "# publish (-q QoS, -r retain)\n" +
      "mosquitto_pub -h localhost -t \"sensor/room1/door\" -m \"open\" -q 1 -r\n" +
      "# several topics in one subscription\n" +
      "mosquitto_sub -h 192.168.1.10 -t \"/iod/uav1/commands\" -t \"/iod/uav2/commands\" -t \"/iod/uav3/commands\"\n" +
      "# users and passwords\n" +
      "sudo mosquitto_passwd -c /etc/mosquitto/passwd sammy\n" +
      "# /etc/mosquitto/conf.d/default.conf\n" +
      "#   allow_anonymous false\n" +
      "#   password_file /etc/mosquitto/passwd\n" +
      "#   listener 1883 localhost\n" +
      "#   listener 8883\n" +
      "#   certfile, cafile, keyfile for TLS\n" +
      "mosquitto_pub -h mqtt.example.com -p 8883 --capath /etc/ssl/certs/ -u sammy -P password -t test -m hello",
      caption: L("Commands from the course (chapter 2) and TP1.", "Commandes du cours (chapitre 2) et du TP1.", "أوامر من الكورس (الفصل 2) ومن " + B("TP1") + ".") },
    H3("paho-mqtt client skeleton (Python)", "Squelette de client paho-mqtt (Python)", "هيكل كليان " + B("paho-mqtt") + " بالبايثون"),
    { t: "code", lang: "python", code:
      "import json\n" +
      "import paho.mqtt.client as mqtt\n" +
      "import paho.mqtt.publish as publish\n" +
      "import paho.mqtt.subscribe as subscribe\n\n" +
      "def on_connect(client, userdata, flags, rc):\n" +
      "    print(\"connected, rc =\", rc)          # 0 means success\n" +
      "    client.subscribe(\"farm/+/temp\", qos=1)  # subscribe in on_connect: renewed after reconnect\n\n" +
      "def on_message(client, userdata, msg):\n" +
      "    print(msg.topic, msg.payload.decode())\n" +
      "    client.publish(\"farm/alerts\", json.dumps({\"t\": float(msg.payload)}), qos=1)\n\n" +
      "client = mqtt.Client(\"edge-gw-01\")      # paho 2.x: mqtt.Client(mqtt.CallbackAPIVersion.VERSION1, \"edge-gw-01\")\n" +
      "client.username_pw_set(\"sammy\", \"password\")\n" +
      "client.will_set(\"farm/gw/status\", \"offline\", qos=1, retain=True)\n" +
      "client.on_connect = on_connect\n" +
      "client.on_message = on_message\n" +
      "client.connect(\"127.0.0.1\", 1883, keepalive=60)\n" +
      "client.loop_forever()                    # or loop_start() to keep the main thread free\n\n" +
      "# one-shot helpers\n" +
      "publish.single(\"/iod/uav1/commands\", json.dumps({\"COMMAND\": \"TAKE_OFF\"}), hostname=\"localhost\")\n" +
      "msg = subscribe.simple(\"capteur1\", hostname=\"localhost\")   # blocks until one message arrives",
      caption: L("Same calls as the annex of the 2024 exam: Client, on_connect, on_message, connect, loop_forever, publish, subscribe.simple.",
        "Mêmes appels que l'annexe de l'examen 2024 : Client, on_connect, on_message, connect, loop_forever, publish, subscribe.simple.",
        "نفس الدوال اللي في ملحق امتحان 2024.") },

    /* ---------------- CoAP ---------------- */
    H("CoAP essentials", "L'essentiel de CoAP", "الأساسيات متاع " + B("CoAP")),
    { t: "table",
      head: [L("Item", "Élément", "العنصر"), L("Values", "Valeurs", "القيم")],
      rows: [
        [L("Header (4 bytes)", "En-tête (4 octets)", "الهيدر (4 بايت <bdi dir=\"ltr\">(octets)</bdi>)"), "Ver (2 bits) | T (2 bits) | TKL (4 bits) | Code (8 bits) | Message ID (16 bits), then Token (0-8 B), Options, 0xFF, Payload"],
        [L("Message types T", "Types de message T", "أنواع الميساجات <bdi dir=\"ltr\">(Types de message)</bdi>"), "CON = 0, NON = 1, ACK = 2, RST = 3"],
        [L("Method codes", "Codes de méthode", "كودات الطرق <bdi dir=\"ltr\">(Codes de méthode)</bdi>"), "0.01 GET, 0.02 POST, 0.03 PUT, 0.04 DELETE"],
        [L("Response codes", "Codes de réponse", "كودات الردّ <bdi dir=\"ltr\">(Codes de réponse)</bdi>"), "2.01 Created, 2.02 Deleted, 2.04 Changed, 2.05 Content, 4.00 Bad Request, 4.04 Not Found, 4.05 Method Not Allowed, 5.00 Internal Server Error"],
        [L("Responses", "Réponses", "الردود"), L("piggybacked in the ACK, or separate (empty ACK first, CON response later, matched by Token)", "piggybacked dans l'ACK, ou séparée (ACK vide d'abord, réponse CON plus tard, associée par le Token)", "داخل الـ " + B("ACK") + "، ولا وحدها: " + B("ACK") + " فارغ أوّلاً ومن بعد ردّ " + B("CON") + " بنفس الـ " + B("Token"))],
        [L("Retransmission", "Retransmission", "الإعادة <bdi dir=\"ltr\">(Retransmission)</bdi>"), L("ACK_TIMEOUT 2 s, ACK_RANDOM_FACTOR 1.5 (first timeout in [2, 3] s), doubled at each retry, MAX_RETRANSMIT 4", "ACK_TIMEOUT 2 s, ACK_RANDOM_FACTOR 1,5 (premier timeout dans [2, 3] s), doublé à chaque retransmission, MAX_RETRANSMIT 4", "أوّل " + B("Timeout") + " بين 2 و 3 ثواني ويتضاعف، وأقصى 4 إعادات")],
        [L("Options", "Options", "الأوبسيونات <bdi dir=\"ltr\">(Options)</bdi>"), "Uri-Host, Uri-Port, Uri-Path, Uri-Query, Content-Format (0 text/plain, 50 application/json), Max-Age (caching, default 60 s), ETag, Observe (6), Block1/Block2"],
        [L("Observe, Block, discovery", "Observe, Block, découverte", "Observe و Block والاكتشاف <bdi dir=\"ltr\">(découverte)</bdi>"), L("GET with Observe registers the client and the server pushes notifications; Block2 splits large payloads; GET /.well-known/core lists resources in CoRE Link Format", "GET avec Observe enregistre le client et le serveur pousse des notifications ; Block2 découpe les gros contenus ; GET /.well-known/core liste les ressources au format CoRE Link", B("Observe") + " للإشعارات، " + B("Block2") + " لتقسيم الحجم الكبير، و " + B("/.well-known/core") + " للاكتشاف")]
      ] },

    /* ---------------- WSN ---------------- */
    H("802.15.4, ZigBee, 6LoWPAN, RPL", "802.15.4, ZigBee, 6LoWPAN, RPL", B("802.15.4, ZigBee, 6LoWPAN, RPL")),
    { t: "list", items: [
      L("IEEE 802.15.4 (PHY + MAC): 2.4 GHz with 16 channels at 250 kbit/s, 868 MHz with 1 channel at 20 kbit/s, 915 MHz with 10 channels at 40 kbit/s; maximum frame 127 bytes; 64-bit extended and 16-bit short addresses; CSMA/CA; optional beacon mode with superframe and guaranteed time slots (GTS).",
        "IEEE 802.15.4 (PHY + MAC) : 2,4 GHz avec 16 canaux à 250 kbit/s, 868 MHz avec 1 canal à 20 kbit/s, 915 MHz avec 10 canaux à 40 kbit/s ; trame maximale 127 octets ; adresses étendues 64 bits et courtes 16 bits ; CSMA/CA ; mode beacon optionnel avec supertrame et créneaux garantis (GTS).",
        "الـ " + B("IEEE 802.15.4") + ": في 2.4 " + B("GHz") + " فما 16 قناة بـ 250 " + B("kbit/s") + "، الترامة أقصاها 127 بايت، عناوين 64 و 16 " + B("bits") + "، و " + B("CSMA/CA") + "."),
      L("Device types: FFD (full function, can coordinate and route) and RFD (reduced function, end device only). ZigBee roles: coordinator (one per network, forms it), router, end device. Topologies: star, mesh (peer-to-peer), cluster tree.",
        "Types d'équipements : FFD (fonction complète, peut coordonner et router) et RFD (fonction réduite, terminal seulement). Rôles ZigBee : coordinateur (un par réseau, le crée), routeur, terminal. Topologies : étoile, maillée (pair à pair), arbre de clusters.",
        "الأجهزة: " + B("FFD") + " ينجّم يوجّه ويكون " + B("Coordinator") + "، و " + B("RFD") + " جهاز طرفي برك. الطوبولوجيات: " + B("Star, Mesh, Cluster Tree") + "."),
      L("6LoWPAN: adaptation layer between IPv6 and 802.15.4. IPv6 needs an MTU of 1280 bytes but a frame carries 127, so 6LoWPAN fragments and compresses headers (IPHC: the 40-byte IPv6 header can shrink to 2 bytes). Main advantage: end-to-end IPv6 to tiny sensors. Typical stack: CoAP or MQTT-SN / UDP / IPv6 + ICMPv6 + RPL / 6LoWPAN / 802.15.4 (no TCP, no IPv4, no RIP or OSPF).",
        "6LoWPAN : couche d'adaptation entre IPv6 et 802.15.4. IPv6 exige un MTU de 1280 octets mais une trame porte 127, donc 6LoWPAN fragmente et compresse les en-têtes (IPHC : l'en-tête IPv6 de 40 octets peut tomber à 2 octets). Avantage principal : IPv6 de bout en bout jusqu'aux petits capteurs. Pile typique : CoAP ou MQTT-SN / UDP / IPv6 + ICMPv6 + RPL / 6LoWPAN / 802.15.4 (pas de TCP, ni IPv4, ni RIP ou OSPF).",
        "الـ " + B("6LoWPAN") + ": " + B("IPv6") + " يحب 1280 بايت والترامة فيها 127، وهكّا يقسّم ويضغط الهيدر (40 بايت تولّي 2). الفايدة: " + B("IPv6") + " من الطرف للطرف. الستاك: " + B("CoAP / UDP / IPv6 + ICMPv6 + RPL / 6LoWPAN / 802.15.4") + "."),
      L("RPL builds a DODAG rooted at the border router (LBR). DIO (from the root, downward) announces DODAG ID, version and rank; DIS asks a neighbour for a DIO; DAO (upward) advertises reachable destinations, DAO-ACK confirms. Rank grows away from the root; each node keeps a preferred parent with the lowest resulting rank (objective function OF0 hop count, or MRHOF with ETX). Modes: storing (routing tables in nodes) and non-storing (source routing from the root).",
        "RPL construit un DODAG enraciné au routeur de bordure (LBR). DIO (depuis la racine, vers le bas) annonce DODAG ID, version et rang ; DIS demande un DIO à un voisin ; DAO (vers le haut) annonce les destinations joignables, DAO-ACK confirme. Le rang croît en s'éloignant de la racine ; chaque nœud garde un parent préféré donnant le plus petit rang (fonction objectif OF0 nombre de sauts, ou MRHOF avec ETX). Modes : storing (tables dans les nœuds) et non-storing (routage par la source depuis la racine).",
        "الـ " + B("RPL") + " يبني " + B("DODAG") + " جذرو الـ " + B("LBR") + ". " + B("DIO") + " يهبط ويعلن الرتبة، " + B("DIS") + " يطلب " + B("DIO") + "، " + B("DAO") + " يطلع بالوجهات. الرتبة تكبر كي نبعدو، وكل عقدة تختار أب مفضّل يعطيها أصغر رتبة.")
    ] },

    /* ---------------- LPWAN ---------------- */
    H("LPWAN comparison", "Comparaison des LPWAN", "مقارنة شبكات " + B("LPWAN")),
    { t: "table",
      head: [L("Technology", "Technologie", "التكنولوجيا"), L("Spectrum", "Spectre", "الطيف <bdi dir=\"ltr\">(Spectre)</bdi>"), L("Modulation", "Modulation", "المودولاسيون <bdi dir=\"ltr\">(Modulation)</bdi>"), L("Data rate", "Débit", "الديبي <bdi dir=\"ltr\">(Débit)</bdi>"), L("Payload", "Charge utile", "الـ Payload"), L("Range", "Portée", "المدى <bdi dir=\"ltr\">(Portée)</bdi>"), L("Messages", "Messages", "الميساجات")],
      rows: [
        ["Sigfox", L("ISM unlicensed, 868 MHz (EU), 902 MHz (US)", "ISM libre, 868 MHz (UE), 902 MHz (USA)", B("ISM") + " حرّ، 868 " + B("MHz")), L("UNB 100 Hz, D-BPSK up, GFSK down", "UNB 100 Hz, D-BPSK montant, GFSK descendant", B("UNB, D-BPSK, GFSK")), "100 bit/s (EU)", L("12 bytes up, 8 bytes down", "12 octets montants, 8 descendants", "12 بايت <bdi dir=\"ltr\">(octets)</bdi> طالع <bdi dir=\"ltr\">(montants)</bdi>، 8 هابط <bdi dir=\"ltr\">(descendants)</bdi>"), L("10 km urban, 40 km rural", "10 km urbain, 40 km rural", "10 كم في المدينة، 40 في الريف"), L("140 up and 4 down per day", "140 montants et 4 descendants par jour", "140 طالع <bdi dir=\"ltr\">(montants)</bdi> و 4 هابط <bdi dir=\"ltr\">(descendants)</bdi> في النهار")],
        ["LoRaWAN", L("ISM unlicensed, 868 MHz (EU), 915 MHz (US)", "ISM libre, 868 MHz (UE), 915 MHz (USA)", B("ISM") + " حرّ، 868 " + B("MHz")), L("LoRa CSS, SF7 to SF12, BW 125/250/500 kHz", "LoRa CSS, SF7 à SF12, BW 125/250/500 kHz", B("CSS") + "، من " + B("SF7") + " لـ " + B("SF12")), "0.3 to 50 kbit/s", "51 to 222 bytes", L("2-5 km urban, up to 15 km rural", "2-5 km urbain, jusqu'à 15 km rural", "2 لـ 5 كم في المدينة، 15 في الريف"), L("limited by the 1 % duty cycle", "limités par le duty cycle de 1 %", "محدودة بالـ " + B("Duty Cycle") + " 1 %")],
        ["NB-IoT", L("licensed LTE bands, 200 kHz carrier", "bandes LTE licenciées, porteuse 200 kHz", "طيف " + B("LTE") + " مرخّص، 200 " + B("kHz")), "OFDMA down, SC-FDMA up", L("up to about 250 kbit/s", "jusqu'à environ 250 kbit/s", "لين 250 " + B("kbit/s") + " تقريباً"), L("up to 1600 bytes", "jusqu'à 1600 octets", "لين 1600 بايت <bdi dir=\"ltr\">(octets)</bdi>"), L("about 1-10 km, deep indoor (+20 dB)", "environ 1-10 km, intérieur profond (+20 dB)", "1 لـ 10 كم، وتدخل للداخل <bdi dir=\"ltr\">(intérieur profond)</bdi>"), L("unlimited (operator plan)", "illimités (forfait opérateur)", "حسب المشغّل")],
        ["LTE-M (Cat M1)", L("licensed LTE bands, 1.4 MHz", "bandes LTE licenciées, 1,4 MHz", "طيف " + B("LTE") + " مرخّص، 1.4 " + B("MHz")), "OFDMA / SC-FDMA", L("up to 1 Mbit/s", "jusqu'à 1 Mbit/s", "لين 1 " + B("Mbit/s")), L("IP packets", "paquets IP", "باكيات " + B("IP")), L("cellular, mobility and VoLTE", "cellulaire, mobilité et VoLTE", "خلوي <bdi dir=\"ltr\">(cellulaire)</bdi>، يقبل الحركة <bdi dir=\"ltr\">(mobilité)</bdi> والصوت <bdi dir=\"ltr\">(VoLTE)</bdi>"), L("unlimited (operator plan)", "illimités (forfait opérateur)", "حسب المشغّل")]
      ],
      caption: L("LoRa is the physical layer (Semtech, CSS); LoRaWAN is the open MAC protocol and architecture (LoRa Alliance); Sigfox is an operator with its own network; NB-IoT and LTE-M are 3GPP Release 13 cellular standards (5G mMTC continues them).",
        "LoRa est la couche physique (Semtech, CSS) ; LoRaWAN est le protocole MAC et l'architecture ouverts (LoRa Alliance) ; Sigfox est un opérateur avec son propre réseau ; NB-IoT et LTE-M sont des normes cellulaires 3GPP Release 13 (la 5G mMTC les prolonge).",
        "الـ " + B("LoRa") + " طبقة فيزيائية، والـ " + B("LoRaWAN") + " بروتوكول " + B("MAC") + " ومعمارية مفتوحة، والـ " + B("Sigfox") + " مشغّل عندو شبكتو، و " + B("NB-IoT, LTE-M") + " معايير " + B("3GPP") + " خلوية.") },
    H3("LoRa formulas and numbers", "Formules et chiffres LoRa", "معادلات وأرقام " + B("LoRa")),
    { t: "math", tex: "R_b = SF \\cdot \\frac{BW}{2^{SF}} \\cdot \\frac{4}{4+CR} \\qquad T_{sym} = \\frac{2^{SF}}{BW}",
      caption: L("Exam 2025 uses R = SF x BW / 2^SF (no coding rate): SF7 6836 bit/s, SF10 1221 bit/s, SF12 366 bit/s at 125 kHz.",
        "L'examen 2025 utilise R = SF x BW / 2^SF (sans taux de codage) : SF7 6836 bit/s, SF10 1221 bit/s, SF12 366 bit/s à 125 kHz.",
        "امتحان 2025 يستعمل " + B("R = SF x BW / 2^SF") + ": " + B("SF7") + " يعطي 6836، " + B("SF10") + " يعطي 1221، " + B("SF12") + " يعطي 366 " + B("bit/s") + ".") },
    { t: "table",
      head: ["SF", L("Chips per symbol", "Chips par symbole", "Chips في الرمز <bdi dir=\"ltr\">(symbole)</bdi>"), L("Symbol time at 125 kHz", "Durée de symbole à 125 kHz", "وقت الرمز <bdi dir=\"ltr\">(Durée de symbole)</bdi>"), L("Bit rate R (no CR)", "Débit R (sans CR)", "الديبي <bdi dir=\"ltr\">(Débit)</bdi> R"), L("Typical sensitivity", "Sensibilité typique", "الحساسية <bdi dir=\"ltr\">(Sensibilité)</bdi>")],
      rows: [
        ["7", "128", "1.02 ms", "6836 bit/s", "-123 dBm"], ["8", "256", "2.05 ms", "3906 bit/s", "-126 dBm"], ["9", "512", "4.10 ms", "2197 bit/s", "-129 dBm"],
        ["10", "1024", "8.19 ms", "1221 bit/s", "-132 dBm"], ["11", "2048", "16.38 ms", "671 bit/s", "-134.5 dBm"], ["12", "4096", "32.77 ms", "366 bit/s", "-137 dBm"]
      ],
      caption: L("Each SF step doubles the symbol time, halves the rate per chip, gains about 2.5-3 dB of sensitivity and so extends the range; the 2025 exam gives its own sensitivities (SF7 -108, SF10 -132, SF12 -137 dBm): always use the values of the statement.",
        "Chaque cran de SF double la durée de symbole, divise le débit, gagne environ 2,5-3 dB de sensibilité et augmente donc la portée ; l'examen 2025 donne ses propres sensibilités (SF7 -108, SF10 -132, SF12 -137 dBm) : utilisez toujours les valeurs de l'énoncé.",
        "كل درجة " + B("SF") + " تضاعف وقت الرمز وتنقّص الديبي وتربح حساسية وتزيد المدى. امتحان 2025 عطى أرقامو (" + B("SF7 -108, SF10 -132, SF12 -137 dBm") + ")، استعمل ديما أرقام السؤال.") },
    { t: "math", tex: "P_r = P_t + G_t + G_r - L(d) \\qquad L(d) = L(d_0) + 10\\,n\\,\\log_{10}\\frac{d}{d_0} \\qquad FSPL_{dB} = 32.44 + 20\\log_{10} f_{MHz} + 20\\log_{10} d_{km}",
      caption: L("The link works while Pr is at least the sensitivity plus the margin. Free space: n = 2, that is 20 dB per decade of distance.",
        "La liaison fonctionne tant que Pr est au moins égale à la sensibilité plus la marge. Espace libre : n = 2, soit 20 dB par décade de distance.",
        "الرابط يخدم ما دام " + B("Pr") + " فوق الحساسية زائد الهامش. في الفضاء الحرّ " + B("n = 2") + " يعني 20 " + B("dB") + " في كل عشرة أضعاف مسافة.") },
    { t: "math", tex: "E_{msg} = V \\cdot I \\cdot t \\qquad E_{day} = N_{day} \\cdot E_{msg} \\qquad E_{bat} = V \\cdot C \\qquad \\text{autonomy} = \\frac{E_{bat}}{E_{day}}",
      caption: L("Exam 2025 numbers: 3.7 V x 20 mA x (1/3600) h = 20.6 microWh per message; 144 messages per day (one every 10 min) = 2.96 mWh per day; battery 3.7 V x 1000 mAh = 3700 mWh; autonomy about 1250 days (sleep current ignored).",
        "Chiffres de l'examen 2025 : 3,7 V x 20 mA x (1/3600) h = 20,6 microWh par message ; 144 messages par jour (un toutes les 10 min) = 2,96 mWh par jour ; batterie 3,7 V x 1000 mAh = 3700 mWh ; autonomie environ 1250 jours (courant de veille négligé).",
        "أرقام امتحان 2025: 3.7 × 20 " + B("mA") + " × (1/3600) ساعة = 20.6 " + B("µWh") + " للميساج، 144 ميساج في النهار = 2.96 " + B("mWh") + "، البطارية 3700 " + B("mWh") + "، يعني قريب 1250 نهار.") },
    { t: "table",
      head: [L("LoRaWAN class", "Classe LoRaWAN", "الكلاس <bdi dir=\"ltr\">(Classe)</bdi>"), L("Downlink reception", "Réception descendante", "الاستقبال <bdi dir=\"ltr\">(Réception descendante)</bdi>"), L("Energy", "Énergie", "الطاقة <bdi dir=\"ltr\">(Énergie)</bdi>"), L("Downlink latency", "Latence descendante", "تأخير الهابط <bdi dir=\"ltr\">(Latence descendante)</bdi>")],
      rows: [
        ["A", L("two short windows RX1, RX2 after each uplink (all devices must support it)", "deux courtes fenêtres RX1, RX2 après chaque émission (obligatoire pour tous)", "جوج فتحات " + B("RX1, RX2") + " بعد كل إرسال"), L("lowest", "minimale", "الأقل"), L("highest (wait for the next uplink)", "maximale (attendre la prochaine émission)", "الأكبر")],
        ["B", L("class A + extra ping slots scheduled by gateway beacons", "classe A + ping slots programmés par les beacons des passerelles", B("A") + " زائد فتحات مبرمجة بالـ " + B("Beacons")), L("medium", "moyenne", "متوسّطة"), L("bounded by the ping period", "bornée par la période des ping slots", "محدود")],
        ["C", L("receiver open almost all the time except while transmitting", "récepteur ouvert presque tout le temps sauf en émission", "يسمع ديما كان موش يبعث"), L("highest (mains powered)", "maximale (alimentation secteur)", "الأكبر"), L("lowest", "minimale", "الأقل")]
      ],
      caption: L("Activation: OTAA (join request with DevEUI, AppEUI/JoinEUI, AppKey; session keys derived per join) or ABP (DevAddr, NwkSKey and AppSKey written in the device).",
        "Activation : OTAA (join request avec DevEUI, AppEUI/JoinEUI, AppKey ; clés de session dérivées à chaque join) ou ABP (DevAddr, NwkSKey et AppSKey écrits dans l'équipement).",
        "التفعيل: " + B("OTAA") + " بطلب " + B("Join") + " و " + B("DevEUI, AppEUI, AppKey") + "، ولا " + B("ABP") + " والمفاتيح مكتوبة في الجهاز.") },

    /* ---------------- cloud ---------------- */
    H("IoT cloud platforms", "Plateformes cloud IoT", "منصّات الكلاود للـ " + B("IoT")),
    { t: "table",
      head: [L("Platform", "Plateforme", "المنصّة <bdi dir=\"ltr\">(Plateforme)</bdi>"), L("Components", "Composants", "المكوّنات"), L("Protocols", "Protocoles", "البروتوكولات <bdi dir=\"ltr\">(Protocoles)</bdi>")],
      rows: [
        ["AWS IoT Core", L("device gateway and message broker, authentication and authorisation (X.509 certificates, IoT policies), thing registry, device shadow, rules engine (SQL SELECT ... FROM 'topic' WHERE ...) with actions to Lambda, DynamoDB, S3, Kinesis, SNS, SQS; Device SDKs; Greengrass at the edge",
          "passerelle et broker de messages, authentification et autorisation (certificats X.509, politiques IoT), registre des objets, device shadow, moteur de règles (SQL SELECT ... FROM 'topic' WHERE ...) avec actions vers Lambda, DynamoDB, S3, Kinesis, SNS, SQS ; Device SDK ; Greengrass à l'edge",
          B("Gateway") + " و " + B("Broker") + "، شهادات " + B("X.509") + " و " + B("Policies") + "، " + B("Registry") + "، " + B("Shadow") + "، " + B("Rules Engine") + " بـ " + B("SQL") + "، و " + B("Greengrass") + " في الـ " + B("Edge")), "MQTT, HTTPS, MQTT over WebSockets, LoRaWAN"],
        ["Azure IoT Hub", L("IoT Hub (bridge between devices and the cloud, one identity per device), Device Provisioning Service, device twins, message routing to Event Hubs, Stream Analytics, Cosmos DB, Power BI; IoT Edge runtime and modules",
          "IoT Hub (pont entre objets et cloud, une identité par objet), Device Provisioning Service, device twins, routage des messages vers Event Hubs, Stream Analytics, Cosmos DB, Power BI ; runtime et modules IoT Edge",
          B("IoT Hub") + " جسر بين الأجهزة والكلاود، " + B("DPS") + "، " + B("Device Twins") + "، توجيه لـ " + B("Event Hubs, Stream Analytics, Cosmos DB, Power BI") + "، و " + B("IoT Edge")), "MQTT, AMQP, HTTPS (and MQTT/AMQP over WebSockets)"],
        ["Google, IBM, Cisco", L("Google Cloud IoT Core (retired in 2023) with Pub/Sub; IBM Watson IoT Platform; Cisco Jasper Control Center for cellular connectivity management",
          "Google Cloud IoT Core (arrêté en 2023) avec Pub/Sub ; IBM Watson IoT Platform ; Cisco Jasper Control Center pour la gestion de la connectivité cellulaire",
          B("Google Cloud IoT Core") + " مع " + B("Pub/Sub") + "، " + B("IBM Watson IoT") + "، و " + B("Cisco Jasper") + " للشرائح الخلوية"), "MQTT, HTTP"],
        ["oneM2M", L("standard horizontal service layer: AE (application entity), CSE (common services entity), resources in a tree, Mca/Mcc reference points", "couche de services horizontale normalisée : AE (entité applicative), CSE (entité de services communs), ressources en arbre, points de référence Mca/Mcc", "طبقة خدمات موحّدة: " + B("AE, CSE") + " وموارد في شجرة"), "HTTP, CoAP, MQTT bindings"]
      ],
      caption: L("Azure configuration steps (exam 2024): create the IoT Hub, register the device identity (keys or X.509), copy its connection string into the device SDK, send telemetry, route and visualise.",
        "Étapes de configuration Azure (examen 2024) : créer l'IoT Hub, enregistrer l'identité de l'objet (clés ou X.509), copier sa chaîne de connexion dans le SDK de l'objet, envoyer la télémétrie, router et visualiser.",
        "مراحل " + B("Azure") + " (امتحان 2024): نعملو " + B("IoT Hub") + "، نسجّلو الجهاز، ناخذو الـ " + B("Connection String") + " للـ " + B("SDK") + "، نبعثو المعطيات، ونوجّهوها ونعرضوها.") },

    /* ---------------- edge ---------------- */
    H("Edge, fog and MEC", "Edge, fog et MEC", B("Edge, Fog, MEC")),
    { t: "list", items: [
      L("Edge computing moves compute and storage near the data source: lower latency, less bandwidth to the cloud, better confidentiality (raw data stays local), autonomy when the link breaks. The edge filters and analyses locally and sends only the essentials.",
        "L'edge computing rapproche calcul et stockage de la source : latence plus faible, moins de bande passante vers le cloud, meilleure confidentialité (les données brutes restent locales), autonomie si le lien tombe. L'edge filtre et analyse localement et n'envoie que l'essentiel.",
        "الـ " + B("Edge") + " يقرّب الحساب للمعطيات: تأخير أقل، ترافيك أقل للكلاود، سرّية خير، ويخدم حتّى كي الرابط يتقطع. يصفّي ويحلّل محلّياً ويبعث المهمّ برك."),
      L("Three layers: IoT devices, fog/edge nodes (regional nodes, gateways, MEC servers), central cloud. Fog = processing in the local network of the devices; edge = on or right next to the device.",
        "Trois couches : objets IoT, nœuds fog/edge (nœuds régionaux, passerelles, serveurs MEC), cloud central. Fog = traitement dans le réseau local des objets ; edge = sur l'objet ou juste à côté.",
        "ثلاث طبقات: الأجهزة، عقد " + B("Fog/Edge") + "، والكلاود المركزي."),
      L("Course numbers: an edge round trip below about 20 ms versus a cloud round trip up to about 250 ms; operators quote edge latencies of about 5 ms (CenturyLink) to 30 ms (Verizon); edge market from 11.6 billion dollars (2019) to 30.8 billion dollars (2025).",
        "Chiffres du cours : aller-retour edge sous environ 20 ms contre aller-retour cloud jusqu'à environ 250 ms ; les opérateurs annoncent des latences edge d'environ 5 ms (CenturyLink) à 30 ms (Verizon) ; marché de l'edge de 11,6 milliards de dollars (2019) à 30,8 milliards (2025).",
        "أرقام الكورس: الـ " + B("Edge") + " تحت 20 " + B("ms") + " تقريباً، والكلاود يوصل لـ 250 " + B("ms") + ". السوق من 11.6 مليار دولار (2019) لـ 30.8 مليار (2025)."),
      L("ETSI MEC: standard cloud capabilities at the edge of the operator network (MEC host with MEC platform and applications, MEC platform manager, MEC orchestrator, operations support system, federation between MEC systems). Use cases: V2X, video analytics, AR, industrial control.",
        "ETSI MEC : capacités cloud normalisées en bordure du réseau opérateur (hôte MEC avec plateforme et applications MEC, MEC platform manager, MEC orchestrator, OSS, fédération entre systèmes MEC). Cas d'usage : V2X, analyse vidéo, réalité augmentée, contrôle industriel.",
        "الـ " + B("ETSI MEC") + ": كلاود في طرف شبكة المشغّل، فيه " + B("MEC Host, Platform Manager, Orchestrator, OSS") + "، ويستعمل في " + B("V2X") + " والفيديو والصناعة.")
    ] },

    /* ---------------- Kubernetes ---------------- */
    H("Kubernetes, K3s and KubeEdge", "Kubernetes, K3s et KubeEdge", B("Kubernetes, K3s, KubeEdge")),
    { t: "table",
      head: [L("Component", "Composant", "المكوّن"), L("Where", "Où", "وين"), L("Role", "Rôle", "الدور")],
      rows: [
        ["kube-apiserver", "control plane", L("front door of the cluster, every kubectl call goes through it", "porte d'entrée du cluster, chaque appel kubectl passe par lui", "باب الكلاستر، كل أمر " + B("kubectl") + " يعدّي منّو")],
        ["etcd", "control plane", L("consistent key-value store of the whole cluster state", "base clé-valeur cohérente de tout l'état du cluster", "قاعدة <bdi dir=\"ltr\">(base clé-valeur)</bdi> فيها حالة الكلاستر <bdi dir=\"ltr\">(état du cluster)</bdi> الكل")],
        ["kube-scheduler", "control plane", L("chooses a node for each new pod (filter then score)", "choisit un nœud pour chaque nouveau pod (filtrage puis score)", "يختار " + B("Node") + " لكل " + B("Pod") + " جديد")],
        ["kube-controller-manager", "control plane", L("runs the controllers: Deployments, ReplicaSets, scaling, nodes (answer of exam 2025 Q8)", "exécute les contrôleurs : Deployments, ReplicaSets, mise à l'échelle, nœuds (réponse de l'examen 2025 Q8)", "يدوّر الـ " + B("Controllers") + ": " + B("Deployments, ReplicaSets, Scaling") + " (جواب امتحان 2025 سؤال 8)")],
        ["kubelet", "node", L("agent that starts the containers of the pods given to its node", "agent qui démarre les conteneurs des pods affectés à son nœud", "عون يشعل كونتونارات الـ " + B("Pods"))],
        ["kube-proxy", "node", L("network rules that send Service traffic to the right pods", "règles réseau qui envoient le trafic des Services vers les bons pods", "قواعد شبكة توجّه ترافيك الـ " + B("Service"))],
        ["containerd", "node", L("container runtime (K3s ships it)", "runtime de conteneurs (fourni avec K3s)", "الـ " + B("Runtime") + " متاع الكونتونارات")]
      ] },
    { t: "list", items: [
      L("K3s (Rancher, CNCF certified): single binary of about 50 MB, needs 512 MB of RAM, bundles containerd, CoreDNS, Flannel, Traefik, local storage; one process acts as k3s server or k3s agent; default datastore SQLite; HA with 3 servers and an embedded etcd (or external database) behind a load balancer such as HAProxy.",
        "K3s (Rancher, certifié CNCF) : binaire unique d'environ 50 Mo, 512 Mo de RAM, inclut containerd, CoreDNS, Flannel, Traefik, stockage local ; un seul processus joue serveur k3s ou agent k3s ; base par défaut SQLite ; haute disponibilité avec 3 serveurs et etcd intégré (ou base externe) derrière un répartiteur comme HAProxy.",
        "الـ " + B("K3s") + ": بيناري قريب 50 " + B("Mo") + "، يكفيه 512 " + B("Mo RAM") + "، فيه " + B("containerd, CoreDNS, Flannel, Traefik") + "، والقاعدة " + B("SQLite") + "، والـ " + B("HA") + " بثلاث سرفورات."),
      L("KubeEdge (CNCF): CloudCore in the cloud (CloudHub, EdgeController, DeviceController) and EdgeCore on the edge node (EdgeHub, Edged, MetaManager, DeviceTwin, EventBus), linked by WebSocket; EdgeCore needs about 70 MB of memory; keeps working offline thanks to local metadata; scales to 100,000 edge nodes and 1,000,000 pods versus 5,000 nodes and 150,000 pods for vanilla Kubernetes.",
        "KubeEdge (CNCF) : CloudCore dans le cloud (CloudHub, EdgeController, DeviceController) et EdgeCore sur le nœud edge (EdgeHub, Edged, MetaManager, DeviceTwin, EventBus), reliés par WebSocket ; EdgeCore demande environ 70 Mo de mémoire ; continue hors ligne grâce aux métadonnées locales ; monte à 100 000 nœuds edge et 1 000 000 de pods contre 5 000 nœuds et 150 000 pods pour Kubernetes standard.",
        "الـ " + B("KubeEdge") + ": " + B("CloudCore") + " في الكلاود و " + B("EdgeCore") + " في الطرف، مربوطين بـ " + B("WebSocket") + "، يحتاج قريب 70 " + B("Mo") + "، ويخدم حتّى بلاش كونيكسيون، ويوصل لـ 100000 " + B("Node") + " و 1000000 " + B("Pod") + ".")
    ] },
    { t: "code", lang: "bash", code:
      "# server (first Raspberry Pi)\n" +
      "curl -sfL https://get.k3s.io | sh -\n" +
      "sudo systemctl status k3s          # restart: sudo systemctl restart k3s\n" +
      "sudo kubectl get nodes -o wide\n" +
      "sudo cat /var/lib/rancher/k3s/server/node-token   # K3S_TOKEN for the agents\n" +
      "# agent (other Raspberry Pi)\n" +
      "curl -sfL https://get.k3s.io | K3S_URL=https://192.168.58.135:6443 K3S_TOKEN=<token> sh -\n" +
      "# kubeconfig: copy /etc/rancher/k3s/k3s.yaml and replace 127.0.0.1 by 192.168.58.135\n" +
      "kubectl config view\n" +
      "kubectl get pods -A\n" +
      "kubectl create deployment app-test --image=<image> --replicas=2\n" +
      "kubectl apply -f deployment.yaml\n" +
      "kubectl get deployments\n" +
      "kubectl get pods -o wide\n" +
      "kubectl scale deployment app-test --replicas=3\n" +
      "kubectl expose deployment app-test --port=80 --type=NodePort\n" +
      "kubectl describe service app-test\n" +
      "kubectl logs <pod>  ;  kubectl delete pod <pod>  ;  kubectl rollout status deployment/app-test",
      caption: L("Commands asked in the K3s TP (server IP 192.168.58.135 in the statement).", "Commandes demandées dans le TP K3s (IP du serveur 192.168.58.135 dans l'énoncé).", "الأوامر اللي في " + B("TP K3s") + ".") },
    { t: "code", lang: "yaml", code:
      "apiVersion: apps/v1\n" +
      "kind: Deployment\n" +
      "metadata:\n" +
      "  name: app-test\n" +
      "spec:\n" +
      "  replicas: 2\n" +
      "  selector:\n" +
      "    matchLabels: { app: app-test }\n" +
      "  template:\n" +
      "    metadata:\n" +
      "      labels: { app: app-test }\n" +
      "    spec:\n" +
      "      containers:\n" +
      "        - name: app-test\n" +
      "          image: node:18-alpine\n" +
      "          ports: [ { containerPort: 3000 } ]\n" +
      "          resources:\n" +
      "            requests: { cpu: 250m, memory: 128Mi }\n" +
      "            limits:   { cpu: 500m, memory: 256Mi }",
      caption: L("Minimal Deployment with two replicas, as in question 8 of the K3s TP.", "Deployment minimal à deux répliques, comme à la question 8 du TP K3s.", B("Deployment") + " بنسختين كيما السؤال 8 في الـ TP.") },

    /* ---------------- offloading and RL ---------------- */
    H("Offloading, reinforcement learning, queues", "Offloading, apprentissage par renforcement, files", B("Offloading") + " والتعلّم بالتعزيز والطوابير"),
    { t: "math", tex: "t_m^k = P_{local}\\, t^{local}_{k,m} + P_{edge}\\, t^{mec}_{k,m} + P_{cloud}\\, t^{cloud}_{k,m}, \\quad P_{local}+P_{edge}+P_{cloud}=1",
      caption: L("Decision variables P in {0, 1}; minimise the total time or cost of the Q tasks of the V vehicles subject to sum of x^E <= C (MEC computing) and sum of beta^E <= B (bandwidth).",
        "Variables de décision P dans {0, 1} ; minimiser le temps ou le coût total des Q tâches des V véhicules sous les contraintes somme des x^E <= C (calcul MEC) et somme des beta^E <= B (bande passante).",
        "متغيّرات القرار " + B("P") + " في {0، 1}، ونقلّلو الوقت ولا الكلفة تحت قيود " + B("C") + " (حساب الـ " + B("MEC") + ") و " + B("B") + " (عرض النطاق).") },
    { t: "math", tex: "t^{comp} = \\frac{c \\cdot d}{f} \\qquad r = w \\log_2\\left(1 + \\frac{p\\,h}{\\sigma^2}\\right) \\qquad t^{up} = \\frac{d}{r}",
      caption: L("Computation model: c cycles per bit, d bits, f CPU frequency (course example: 1000 cycles at f = 1 MHz gives 1 ms). Communication model: Shannon rate with sub-channel width w, transmit power p, channel gain h, noise sigma^2.",
        "Modèle de calcul : c cycles par bit, d bits, f fréquence CPU (exemple du cours : 1000 cycles à f = 1 MHz donnent 1 ms). Modèle de communication : débit de Shannon avec largeur de sous-canal w, puissance p, gain h, bruit sigma^2.",
        "نموذج الحساب: " + B("c") + " دورة لكل " + B("bit") + "، و " + B("f") + " فريكونس المعالج (1000 دورة بـ 1 " + B("MHz") + " تعطي 1 " + B("ms") + "). نموذج الاتصال: معادلة " + B("Shannon") + ".") },
    { t: "math", tex: "Q(s,a) \\leftarrow Q(s,a) + \\alpha\\left[r + \\gamma \\max_{a'} Q(s',a') - Q(s,a)\\right]",
      caption: L("Q-learning with epsilon-greedy exploration. DQN replaces the table by a neural network (state too large: dimension explosion), with experience replay (random mini-batches break temporal correlations) and a target network; double DQN separates action choice and evaluation to reduce over-estimation. Typical offloading reward: minus a weighted sum of latency and energy.",
        "Q-learning avec exploration epsilon-greedy. Le DQN remplace la table par un réseau de neurones (espace d'états trop grand : explosion de dimension), avec experience replay (mini-lots aléatoires qui cassent les corrélations temporelles) et réseau cible ; le double DQN sépare choix et évaluation de l'action pour réduire la surestimation. Récompense typique d'offloading : moins une somme pondérée de latence et d'énergie.",
        "الـ " + B("Q-Learning") + " مع " + B("ε-greedy") + ". الـ " + B("DQN") + " يعوّض الجدول بشبكة عصبية كي الحالات برشا، مع " + B("Experience Replay") + " و " + B("Target Network") + ". المكافأة عادة ناقص مجموع التأخير والطاقة.") },
    { t: "math", tex: "M/M/1:\\ \\rho = \\frac{\\lambda}{\\mu} < 1,\\quad L = \\frac{\\rho}{1-\\rho},\\quad W = \\frac{1}{\\mu - \\lambda},\\quad W_q = \\frac{\\rho}{\\mu-\\lambda}",
      caption: L("Little's law L = lambda W. In the course, fog nodes are modelled as M/M/N queues and the cloud as an M/M/R queue (several servers).",
        "Loi de Little L = lambda W. Dans le cours, les nœuds fog sont modélisés par des files M/M/N et le cloud par une file M/M/R (plusieurs serveurs).",
        "قانون " + B("Little") + ": " + B("L = λW") + ". في الكورس الـ " + B("Fog") + " طابور " + B("M/M/N") + " والكلاود " + B("M/M/R") + ".") }
  ];
})();
