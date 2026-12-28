/* devops m2: Containers and Docker */
(function () {
  var FA = function (s, noPre) {
    if (typeof s !== "string") return s;
    var parts = s.split(/(<bdi[^>]*>[\s\S]*?<\/bdi>|<[^>]+>)/);
    for (var i = 0; i < parts.length; i += 2) {
      parts[i] = parts[i].replace(/[A-Za-z][A-Za-z0-9.\/=+·\-_]*(?:[ ]+[A-Za-z0-9.\/=+·\-_]+)*/g, function (m) {
        return '<bdi dir="ltr">(' + m + ')</bdi>';
      });
    }
    s = parts.join("");
    if (!noPre && !/^[\u0600-\u06FF]/.test(s)) s = "يعني " + s;
    return s;
  };
  var X = function (a, noPre) { if (!Array.isArray(a)) return a; return { en: a[0], fr: a[1], aeb: FA(a[2], noPre === true) }; };
  var XO = function (a) { return X(a, true); };
  var P = function (a) { return { t: "p", text: X(a) }; };
  var H = function (a) { return { t: "h2", text: X(a) }; };
  var C = function (k, ti, tx) { return { t: "callout", kind: k, title: X(ti), text: X(tx) }; };
  var LI = function (items, o) { return { t: "list", ordered: !!o, items: items.map(X) }; };
  var TB = function (head, rows, cap) { return { t: "table", head: head.map(X), rows: rows.map(function (r) { return r.map(X); }), caption: cap ? X(cap) : undefined }; };
  var SV = function (svg, cap) { return { t: "svg", svg: svg, caption: X(cap) }; };
  var SL = function (src, ref, cap) { return { t: "slide", src: src, ref: ref, caption: X(cap) }; };
  var CODE = function (lang, code, cap) { return { t: "code", lang: lang, code: code, caption: X(cap) }; };
  var Q = function (title, items, graded) {
    return {
      t: "quiz", title: X(title), graded: !!graded,
      items: items.map(function (it) {
        if (it.tf != null) return { type: "tf", q: X(it.q), answer: it.tf, explain: X(it.e) };
        return { q: X(it.q), options: it.o.map(XO), answer: it.a, why: it.w.map(X), explain: X(it.e) };
      })
    };
  };
  var OK = ["Correct.", "Correct.", "صحيح."];
  var pg = function (id, sub, blocks) { SHContent.page("devops.m2." + id, { subtitle: X(sub), blocks: blocks }); };

  /* ---------- p01 story ---------- */
  pg("p01", ["Ending 'it works on my machine' forever", "Mettre fin à « ça marche sur ma machine »", "نهاية جملة تخدم على حاسوبي وما تخدمش في السيرفر"], [
    { t: "hero", src: "assets/img/gen/devops/m2_hero.webp", title: X(["Containers and Docker", "Conteneurs et Docker", "الحاويات و Docker"]), text: X(["Like standardized shipping containers at Rades port: package once, run identically on any laptop, CI runner or cloud server.", "Comme les conteneurs standardisés du port de Radès : empaqueter une fois, exécuter à l'identique partout.", "كيف حاويات ميناء رادس: نغلّفو التطبيق مرّة وحدة ويخدم بنفس الطريقة على أي حاسوب ولا سيرفر."]) },
    { t: "comic", panels: [
      { who: "youssef", say: X(["Dr. Karim, my Spring Boot app worked with Java 17 and MongoDB 6 on my Windows laptop, but crashed on the INSAT Linux lab server which had Java 11!", "Dr. Karim, mon app Spring Boot marchait avec Java 17 et MongoDB 6 sur mon PC, mais a planté sur le serveur Linux qui avait Java 11 !", "دكتور كريم، تطبيق Spring Boot متاعي خدم بـ Java 17 على حاسوبي، أمّا طاح على سيرفر المخبر خاطر فيه Java 11!"]) },
      { who: "karim", say: X(["Classic dependency mismatch. You shipped only your JAR, not the runtime environment it depends on.", "Classique conflit de dépendances. Tu n'as livré que ton JAR, pas l'environnement d'exécution dont il dépend.", "تضارب تبعيات كلاسيكي. بعثت ملف JAR برك وما بعثتش البيئة اللي يخدم فيها."]) },
      { who: "youssef", say: X(["Could we just ship a full Virtual Machine with Ubuntu + Java 17 + our app?", "On pourrait livrer une machine virtuelle complète avec Ubuntu + Java 17 + notre app ?", "نجمو نبعثو آلة افتراضية كاملة فيها Ubuntu و Java 17 والتطبيق؟"]) },
      { who: "karim", say: X(["A VM carries an entire guest OS (gigabytes of RAM and disk, minutes to boot). A Docker container shares the host OS kernel directly: megabytes in size, milliseconds to start!", "Une VM embarque un OS invité complet (des Go de RAM/disque, minutes au démarrage). Un conteneur Docker partage le noyau de l'hôte : quelques Mo, démarrage en millisecondes !", "الآلة الافتراضية تهزّ نظام تشغيل كامل وثقيلة برشا. حاوية Docker تشارك نواة المضيف مباشرة: حجمها صغير وتشتعل في أجزاء من الثانية!"]) },
      { who: "youssef", say: X(["And when we need both Spring Boot and MongoDB talking together?", "Et quand il faut faire communiquer Spring Boot et MongoDB ensemble ?", "وكي نستحقّو Spring Boot و MongoDB يحكيو مع بعضهم؟"]) },
      { who: "karim", say: X(["Docker Compose describes both services, their shared virtual network and persistent volume in a single YAML file. One command: `docker compose up -d`.", "Docker Compose décrit les deux services, leur réseau virtuel commun et le volume persistant dans un seul fichier YAML : `docker compose up -d`.", "أداة Docker Compose تكتب فيها الزوز خدمات والشبكة والـ Volume في ملف YAML واحد وتخدمهم بأمر واحد."]) }
    ] },
    C("exam", ["What the exam tests on Docker", "Ce que l'examen teste sur Docker", "شنوّة يطيح في الامتحان على Docker"], ["Know: Docker definition (application virtualization / containerization), the exact difference between a VM (hypervisor + guest OS) and a Container (host OS kernel + namespaces/cgroups), Dockerfile layers & caching, `-p HOST:CONTAINER`, and Docker Compose.", "Retiens : la définition de Docker, la différence exacte VM (hyperviseur + OS invité) vs Conteneur (noyau hôte + namespaces/cgroups), les couches Dockerfile, `-p HÔTE:CONTENEUR` et Docker Compose.", "احفظ بالباهي: تعريف Docker، الفرق بين الآلة الافتراضية والحاوية (نواة المضيف)، طبقات Dockerfile، الربط `-p HOST:CONTAINER`، و Docker Compose."])
  ]);

  /* ---------- p02 Containers vs VMs ---------- */
  pg("p02", ["How Linux namespaces and cgroups make containers lightweight", "Comment namespaces et cgroups Linux rendent les conteneurs légers", "كيفاش Namespaces و Cgroups يخلّيو الحاويات خفاف"], [
    H(["1. Virtual Machine vs Container", "1. Machine virtuelle vs Conteneur", "1. الآلة الافتراضية مقابل الحاوية"]),
    P(["A **Virtual Machine (VM)** uses a **hypervisor** (VMware, KVM, VirtualBox) to virtualize physical hardware and boots a full **guest operating system** for every VM. A <dfn data-g=\"container\">container</dfn> has **no guest OS**: it is simply an isolated Linux process running directly on the **host OS kernel**.", "Une **machine virtuelle (VM)** utilise un **hyperviseur** et démarre un **système d'exploitation invité** complet. Un <dfn data-g=\"container\">conteneur</dfn> n'a **pas d'OS invité** : c'est un processus isolé qui utilise directement le **noyau (kernel) de l'hôte**.", "الآلة الافتراضية تستعمل Hypervisor وتخدم نظام تشغيل ضيف كامل. أمّا <dfn data-g=\"container\">الحاوية</dfn> ما فيهاش نظام تشغيل ضيف: هي عملية معزولة تستعمل مباشرة نواة نظام المضيف."]),
    SL("assets/img/cours/devops/k8s101/p004_1.webp", "Kubernetes 101 · Slide 4", ["Slide 4: No guest OS — containers share the host kernel directly; a container is just an isolated process.", "Slide 4 : Pas d'OS invité — on utilise directement le kernel de l'hôte ; c'est juste un processus.", "الشريحة 4: ما فمّاش نظام تشغيل ضيف، الحاوية تستعمل نواة المضيف مباشرة."]),
    { t: "figure", src: "assets/img/gen/devops/m2_containers.webp", caption: X(["Analogy: VMs are separate houses with duplicate plumbing; containers are apartments sharing one foundation.", "Analogie : les VM sont des maisons séparées ; les conteneurs sont des appartements partageant les mêmes fondations.", "تشبيه: الآلات الافتراضية كيف ديار منفصلة، والحاويات كيف شقق في عمارة وحدة بنفس الأساس."]) },
    TB(
      [["Criterion", "Critère", "المعيار"], ["Virtual Machine (VM)", "Machine Virtuelle (VM)", "الآلة الافتراضية VM"], ["Docker Container", "Conteneur Docker", "حاوية Docker"]],
      [
        [["Isolation engine", "Moteur d'isolation", "محرّك العزل"], ["Hypervisor (hardware virtualization)", "Hyperviseur (virtualisation matérielle)", "مشرف افتراضي Hypervisor"], ["Host OS kernel (Namespaces + Cgroups)", "Noyau hôte (Namespaces + Cgroups)", "نواة المضيف عبر Namespaces و Cgroups"]],
        [["Guest OS", "OS invité", "نظام التشغيل الضيف"], ["Full OS per VM (GBs)", "OS complet par VM (plusieurs Go)", "نظام كامل لكل آلة (جيغابايت)"], ["None (shares host kernel, MBs)", "Aucun (partage le noyau hôte, quelques Mo)", "لا يوجد (تشارك نواة المضيف، ميغابايت)"]],
        [["Boot time", "Temps de démarrage", "وقت التشغيل"], ["Minutes", "Minutes", "دقايق"], ["Milliseconds to seconds", "Millisecondes à secondes", "أجزاء من الثانية"]],
        [["Isolation strength", "Niveau d'isolation", "قوّة العزل"], ["Stronger (hardware-level)", "Plus forte (niveau matériel)", "أقوى (على مستوى العتاد)"], ["Process-level (shared kernel)", "Niveau processus (noyau partagé)", "على مستوى العملية (نواة مشتركة)"]]
      ],
      ["Core exam comparison: VM vs Docker container (Exam 2024 Q30)", "Comparaison clé d'examen : VM vs conteneur Docker (Examen 2024 Q30)", "مقارنة مهمّة للامتحان: الآلة الافتراضية مقابل حاوية Docker"]
    ),
    H(["2. Under the hood: Namespaces and Cgroups", "2. Sous le capot : Namespaces et Cgroups", "2. من الداخل: Namespaces و Cgroups"]),
    SL("assets/img/cours/devops/k8s101/p005_1.webp", "Kubernetes 101 · Slide 5", ["Slide 5: Linux kernel features powering containers — Cgroups (limits) and Namespaces (isolation).", "Slide 5 : Fonctionnalités du noyau Linux — Cgroups (ressources) et Namespaces (visibilité/isolation).", "الشريحة 5: ميزات نواة لينكس: Cgroups للحدود و Namespaces للعزل."]),
    LI([
      ["Namespaces (what a process can SEE): isolate PID tree, network stack, filesystem mount points, users and hostname so each container thinks it is alone.", "Namespaces (ce que le processus peut VOIR) : isolent les PID, le réseau, les fichiers et le nom d'hôte.", "ميزة Namespaces تحدّد شنوّة تنجّم تشوف العملية: عزل العمليات والشبكة والملفات."],
      ["Cgroups - Control Groups (what a process can CONSUME): limit and meter CPU, RAM, and disk I/O so one noisy container cannot starve others.", "Cgroups (ce que le processus peut CONSOMMER) : limitent CPU, mémoire RAM et entrées/sorties disque.", "ميزة Cgroups تحدّد قدّاش تنجّم تستهلك العملية من معالج وذاكرة باش ما تخنقش غيرها."]
    ]),
    SV('<svg viewBox="0 0 580 185" xmlns="http://www.w3.org/2000/svg"><g font-size="11" fill="currentColor"><rect x="10" y="135" width="260" height="36" rx="4" fill="#88888833" stroke="#666"/><text x="95" y="158">Hardware + Hypervisor</text><rect x="15" y="88" width="120" height="42" rx="4" fill="#D55E0022" stroke="#D55E00"/><text x="45" y="113">Guest OS 1</text><rect x="145" y="88" width="120" height="42" rx="4" fill="#D55E0022" stroke="#D55E00"/><text x="175" y="113">Guest OS 2</text><rect x="15" y="38" width="120" height="44" rx="4" fill="#0072B222" stroke="#0072B2"/><text x="48" y="65">App A + libs</text><rect x="145" y="38" width="120" height="44" rx="4" fill="#0072B222" stroke="#0072B2"/><text x="178" y="65">App B + libs</text><text x="90" y="22" font-weight="bold">Virtual Machines</text><rect x="310" y="135" width="260" height="36" rx="4" fill="#009E7333" stroke="#009E73"/><text x="372" y="158">Host OS Kernel + Docker</text><rect x="315" y="55" width="120" height="72" rx="4" fill="#B5651D22" stroke="#B5651D"/><text x="342" y="82">Container A</text><text x="332" y="102">App A + libs</text><rect x="445" y="55" width="120" height="72" rx="4" fill="#B5651D22" stroke="#B5651D"/><text x="472" y="82">Container B</text><text x="462" y="102">App B + libs</text><text x="385" y="22" font-weight="bold">Containers (shared kernel)</text></g></svg>', ["Architecture comparison: VMs duplicate the OS kernel; containers share the host kernel.", "Comparaison d'architecture : les VM dupliquent le noyau OS ; les conteneurs partagent le noyau hôte.", "مقارنة المعمارية: الآلات الافتراضية تكرّر نظام التشغيل والحاويات تشارك نواة المضيف."]),
    C("intuition", ["Remember Namespaces vs Cgroups in 4 words", "Retenir Namespaces vs Cgroups en 4 mots", "تذكّر الفرق بين Namespaces و Cgroups ببساطة"], ["Namespaces = walls (visibility). Cgroups = budget (CPU/RAM limits).", "Namespaces = murs (visibilité). Cgroups = budget (limites CPU/RAM).", "الـ Namespaces هما الحيوط (العزل)، والـ Cgroups هما السقف (حدود المعالج والذاكرة)."]),
    C("example", ["Worked example: density on a 16 GB RAM server", "Exemple : densité sur un serveur 16 Go de RAM", "مثال: السعة على سيرفر فيه 16 Go RAM"], ["If each VM needs 2 GB just for its guest OS + 500 MB for the app, a 16 GB server fits at most ~6 VMs. With Docker sharing one host OS (1 GB) and 500 MB per container, the exact same server runs ~30 containers!", "Si chaque VM consomme 2 Go d'OS invité + 500 Mo d'app, un serveur 16 Go héberge ~6 VM. Avec Docker partageant le noyau (1 Go) + 500 Mo par conteneur, le même serveur fait tourner ~30 conteneurs !", "كان كل آلة افتراضية تاخذ 2 Go لنظامها و 500 Mo للتطبيق، سيرفر 16 Go يهزّ 6 آلات برك. مع Docker، نفس السيرفر يشغّل قريب 30 حاوية!"]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["What is the main difference between a VM and a Docker container?", "Quelle est la principale différence entre une VM et un conteneur Docker ?", "شنوّة الفرق الرئيسي بين الآلة الافتراضية وحاوية Docker؟"],
        o: [["A VM uses a hypervisor and guest OS; a Docker container shares the host OS kernel", "Une VM utilise un hyperviseur ; un conteneur Docker utilise le noyau de l'OS hôte", "الآلة الافتراضية تستعمل Hypervisor ونظام ضيف، والحاوية تشارك نواة المضيف"], ["A VM is lighter than a container", "Une VM est plus légère qu'un conteneur", "الآلة الافتراضية أخفّ من الحاوية"], ["Docker can only run on x86 while VMs run on ARM", "Docker ne tourne que sur x86", "أداة Docker تخدم على x86 برك"]],
        a: 0, w: [OK, ["Containers are much lighter.", "Les conteneurs sont beaucoup plus légers.", "الحاويات أخفّ برشا."], ["False.", "Faux.", "غالط."]],
        e: ["Exam 2024 Q30 exact answer: [A].", "Examen 2024 Q30 : réponse [A].", "نفس جواب امتحان 2024 السؤال 30."] },
      { q: ["Which Linux kernel feature limits how much CPU and RAM a container can consume?", "Quelle fonctionnalité Linux limite le CPU et la RAM consommés par un conteneur ?", "أما ميزة في نواة لينكس تحدّد استهلاك المعالج والذاكرة للحاوية؟"],
        o: [["Namespaces", "Namespaces", "ميزة Namespaces"], ["Cgroups", "Cgroups", "ميزة Cgroups"], ["Ingress", "Ingress", "ميزة Ingress"]],
        a: 1, w: [["Namespaces control visibility/isolation.", "Les namespaces gèrent l'isolation/visibilité.", "هذيكة للعزل والرؤية."], OK, ["Ingress is Kubernetes HTTP routing.", "Ingress est un objet réseau Kubernetes.", "هذا لتوجيه الحركة في Kubernetes."]],
        e: ["Slide 5: Cgroups = consumption limits; Namespaces = visibility.", "Slide 5 : Cgroups = limites de consommation ; Namespaces = visibilité.", "الشريحة 5: Cgroups للحدود و Namespaces للعزل."] },
      { tf: true, q: ["Docker is an application virtualization (containerization) platform.", "Docker est un système de virtualisation d'applications (conteneurisation).", "أداة Docker هي نظام لافتراضية التطبيقات عبر الحاويات."],
        e: ["True: Exam 2024 Q29 exact answer [A].", "Vrai : Examen 2024 Q29 réponse [A].", "صحيح: جواب امتحان 2024 السؤال 29."] }
    ])
  ]);

  /* ---------- p03 Images, Layers, Dockerfile ---------- */
  pg("p03", ["Read-only layered images, writable containers, and Dockerfile caching", "Images en couches lecture seule, conteneurs et cache Dockerfile", "صور Docker والطبقات والـ Dockerfile"], [
    H(["1. Image vs Container vs Registry", "1. Image vs Conteneur vs Registre", "1. الفرق بين الصورة والحاوية والمستودع"]),
    LI([
      ["Image: an immutable, read-only template built from stacked filesystem **layers** (base OS + runtime + dependencies + app code).", "Image : modèle immuable en lecture seule composé de **couches** empilées (OS minimal + runtime + code).", "الصورة Image: قالب ثابت للقراءة فقط متكوّن من طبقات فوق بعضها."],
      ["Container: a **running instance** of an image, adding one thin writable layer on top. Multiple containers can share the exact same underlying image layers.", "Conteneur : **instance en cours d'exécution** d'une image, avec une fine couche modifiable au sommet.", "الحاوية Container: نسخة شغّالة من الصورة تزيد عليها طبقة كتابة خفيفة."],
      ["Registry (e.g. Docker Hub): central repository where images are pushed (`docker push`) and pulled (`docker pull`).", "Registre (ex. Docker Hub) : dépôt central pour stocker et distribuer les images (`push` / `pull`).", "المستودع Registry كيف Docker Hub: بلاصة نبعثو ليها الصور ونجبدو منها."]
    ]),
    SL("assets/img/cours/devops/docker/p001_1.webp", "TP Docker · Page 1", ["TP1 Docker: running nginx containers on ports 8090/8091, building a Spring Boot Dockerfile and exploring layers.", "TP1 Docker : conteneurs nginx sur 8090/8091, Dockerfile Spring Boot et couches d'image.", "الأشغال التطبيقية 1: تشغيل حاويات nginx وبناء Dockerfile لتطبيق Spring Boot."]),
    H(["2. Writing a Dockerfile and optimizing layer cache", "2. Écrire un Dockerfile et optimiser le cache des couches", "2. كتابة Dockerfile واستغلال الكاش متاع الطبقات"]),
    CODE("dockerfile", "FROM eclipse-temurin:17-jre-alpine\nWORKDIR /app\nCOPY target/shop-1.0.jar app.jar\nEXPOSE 8080\nUSER 1001\nENTRYPOINT [\"java\", \"-jar\", \"app.jar\"]", ["Spring Boot Dockerfile: minimal Alpine base, non-root user, clean layer order", "Dockerfile Spring Boot : base Alpine légère, utilisateur non-root, ordre optimal", "مثال Dockerfile لتطبيق Spring Boot"]),
    SV('<svg viewBox="0 0 560 175" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor"><rect x="40" y="130" width="260" height="32" rx="4" fill="#0072B233" stroke="#0072B2"/><text x="55" y="151">Layer 1: FROM temurin:17-jre (cached)</text><rect x="40" y="94" width="260" height="32" rx="4" fill="#0072B222" stroke="#0072B2"/><text x="55" y="115">Layer 2: WORKDIR /app (cached)</text><rect x="40" y="58" width="260" height="32" rx="4" fill="#E69F0033" stroke="#E69F00"/><text x="55" y="79">Layer 3: COPY app.jar (rebuilt if code changes)</text><rect x="40" y="16" width="260" height="34" rx="4" fill="#009E7333" stroke="#009E73" stroke-dasharray="5,3"/><text x="55" y="37">Container writable R/W layer (ephemeral)</text><rect x="350" y="45" width="195" height="90" rx="8" fill="#B5651D22" stroke="#B5651D"/><text x="364" y="70" font-weight="bold">Cache rule:</text><text x="364" y="92">Put rarely changing steps</text><text x="364" y="112">FIRST, code COPY LAST!</text></g><g stroke="#B5651D" stroke-width="2" fill="none"><path class="flow" d="M300 74 L350 85"/></g></svg>', ["Docker image layers are read-only and cached; put volatile steps (COPY code) near the bottom.", "Les couches d'image sont en lecture seule et mises en cache ; place COPY du code en bas.", "طبقات الصورة مخزّنة في الكاش: حطّ الخطوات اللي ما تتبدّلش الأوّل ونسخ الكود في الآخر."]),
    C("intuition", ["Why port mapping is -p HOST:CONTAINER", "Pourquoi le mapping de port est -p HÔTE:CONTENEUR", "علاش ربط البورت هو -p HOST:CONTAINER"], ["Think left-to-right from the outside world going in: `docker run -d -p 8090:80 --name web1 nginx` means external traffic arriving on host port **8090** is forwarded into container port **80** where nginx listens. That lets you run `web1` on 8090 and `web2` on 8091 simultaneously!", "Lis de gauche à droite de l'extérieur vers l'intérieur : `-p 8090:80` redirige le port **8090** de ta machine vers le port **80** d'nginx dans le conteneur. Ainsi `web1` (8090) et `web2` (8091) tournent en parallèle.", "اقراها من اليسار لليمين: `-p 8090:80` يعني الطلب اللي يجي لبورت 8090 في حاسوبك يتعدّى لبورت 80 داخل الحاوية. هكّا تنجّم تشغّل زوز nginx على 8090 و 8091 في نفس الوقت."]),
    C("example", ["Worked example: essential Docker CLI commands", "Exemple : commandes Docker CLI essentielles", "مثال: أهم أوامر Docker"], ["1) `docker build -t user/app:1.0 .` builds the image from `./Dockerfile`. 2) `docker run -d -p 8080:8080 --name myapi user/app:1.0` starts it detached. 3) `docker ps` lists running containers (`-a` for all). 4) `docker exec -it myapi sh` opens an interactive shell inside. 5) `docker logs -f myapi` streams logs.", "1) `docker build -t user/app:1.0 .` construit l'image. 2) `docker run -d -p 8080:8080 --name myapi user/app:1.0` lance le conteneur. 3) `docker ps -a` liste tout. 4) `docker exec -it myapi sh` ouvre un shell. 5) `docker logs -f myapi` suit les logs.", "الأوامر الأساسية: build للبناء، run للتشغيل، ps لعرض الحاويات، exec للدخول داخل حاوية شغّالة، و logs لقراءة السجلات."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["In `docker run -d -p 8091:80 nginx`, which port do you open in your browser on the host?", "Dans `docker run -d -p 8091:80 nginx`, quel port ouvres-tu sur la machine hôte ?", "في الأمر `docker run -d -p 8091:80 nginx`، أما بورت تفتح في المتصفّح؟"],
        o: [["80", "80", "البورت 80"], ["8091", "8091", "البورت 8091"], ["443", "443", "البورت 443"]],
        a: 1, w: [["80 is the internal container port.", "80 est le port interne du conteneur.", "80 هو البورت الداخلي."], OK, ["Not mapped.", "Non mappé.", "غير مربوط."]],
        e: ["Syntax is always `-p HOST:CONTAINER`.", "La syntaxe est toujours `-p HÔTE:CONTENEUR`.", "الترتيب ديما HOST:CONTAINER."] },
      { q: ["Which command opens an interactive terminal inside an already running container?", "Quelle commande ouvre un terminal dans un conteneur déjà en cours d'exécution ?", "أما أمر يفتح طرفية داخل حاوية شغّالة؟"],
        o: [["docker exec -it <name> bash", "docker exec -it <nom> bash", "الأمر docker exec -it"], ["docker build -it", "docker build -it", "الأمر docker build -it"], ["docker pull -it", "docker pull -it", "الأمر docker pull -it"]],
        a: 0, w: [OK, ["build creates an image.", "build crée une image.", "هذا يبني صورة."], ["pull downloads an image.", "pull télécharge une image.", "هذا يجبد صورة."]],
        e: ["`docker exec -it` executes a command inside a running container.", "`docker exec -it` exécute une commande dans un conteneur actif.", "الأمر exec يشغّل طرفية داخل حاوية شغّالة."] },
      { tf: true, q: ["Ordering rarely changing Dockerfile instructions first improves build speed thanks to layer caching.", "Placer en premier les instructions Dockerfile qui changent rarement accélère le build grâce au cache de couches.", "وضع خطوات Dockerfile اللي ما تتبدّلش الأوّل يسرّع البناء بفضل كاش الطبقات."],
        e: ["True: Docker reuses cached layers until the first modified instruction.", "Vrai : Docker réutilise le cache jusqu'à la première instruction modifiée.", "صحيح: Docker يعاود يستعمل الطبقات المخزّنة حتّى أوّل سطر تبدّل."] }
    ])
  ]);

  /* ---------- p04 Docker Compose & Security ---------- */
  pg("p04", ["Multi-container orchestration locally with Docker Compose and container security", "Applications multi-conteneurs avec Docker Compose et sécurité Docker", "تطبيقات متعددة الحاويات بـ Docker Compose وأمن الحاويات"], [
    H(["1. Why Docker Compose?", "1. Pourquoi Docker Compose ?", "1. علاش نستعملو Docker Compose؟"]),
    P(["Real applications rarely run as a single container: a web API needs a database (MongoDB, Postgres) and maybe a cache (Redis). Running multiple `docker run` commands with manual networks and volumes is error-prone. <dfn data-g=\"compose\">Docker Compose</dfn> defines all services, networks and volumes in one `docker-compose.yml` file and starts the entire stack with `docker compose up -d`.", "Une vraie application combine souvent API + base de données + cache. <dfn data-g=\"compose\">Docker Compose</dfn> décrit tous les services, réseaux et volumes dans un seul `docker-compose.yml` et démarre l'ensemble via `docker compose up -d`.", "التطبيقات الحقيقية فيها أكثر من حاوية (تطبيق + قاعدة بيانات). أداة <dfn data-g=\"compose\">Docker Compose</dfn> تلمّ الخدمات والشبكات والـ Volumes في ملف YAML واحد وتشغّلهم بأمر واحد."]),
    SL("assets/img/cours/devops/docker/p002_1.webp", "TP Docker · Page 2", ["TP1 Docker p.2: linking Spring Boot and MongoDB containers on a shared network and persisting data.", "TP1 Docker p.2 : relier Spring Boot et MongoDB sur un réseau partagé.", "الأشغال التطبيقية 1 الصفحة 2: ربط حاوية Spring Boot مع MongoDB."]),
    CODE("yaml", "services:\n  mongo:\n    image: mongo:6\n    volumes:\n      - mongo-data:/data/db\n  app:\n    build: .\n    ports:\n      - \"8081:8080\"\n    environment:\n      - SPRING_DATA_MONGODB_HOST=mongo\n    depends_on:\n      - mongo\nvolumes:\n  mongo-data:", ["Complete docker-compose.yml for Spring Boot + MongoDB (note service-name DNS 'mongo')", "Fichier docker-compose.yml complet pour Spring Boot + MongoDB (DNS par nom de service)", "ملف docker-compose.yml كامل لـ Spring Boot و MongoDB"]),
    SV('<svg viewBox="0 0 580 155" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor"><rect x="10" y="45" width="110" height="60" rx="8" fill="#E69F0022" stroke="#E69F00"/><text x="24" y="72">Client /</text><text x="24" y="90">Postman</text><rect x="165" y="15" width="400" height="125" rx="10" fill="#0072B211" stroke="#0072B2" stroke-dasharray="6,3"/><text x="180" y="34" font-weight="bold">Compose virtual network (internal DNS)</text><rect x="185" y="48" width="150" height="62" rx="8" fill="#B5651D22" stroke="#B5651D"/><text x="200" y="74" font-weight="bold">app (:8080)</text><text x="200" y="94">host: mongo</text><rect x="390" y="48" width="155" height="62" rx="8" fill="#009E7322" stroke="#009E73"/><text x="405" y="74" font-weight="bold">mongo (:27017)</text><text x="405" y="94">vol: mongo-data</text></g><g stroke="#B5651D" stroke-width="2" fill="none"><path class="flow" d="M120 75 L185 75"/><path class="flow" d="M335 75 L390 75"/></g></svg>', ["Service discovery in Compose: 'app' reaches 'mongo' by service name, NEVER localhost!", "Résolution DNS dans Compose : 'app' joint 'mongo' par son nom de service, jamais par localhost !", "التواصل في Compose يصير باسم الخدمة mongo وموش بـ localhost!"]),
    C("intuition", ["The #1 Docker beginner bug: using localhost between containers", "L'erreur n°1 des débutants : utiliser localhost entre deux conteneurs", "أشهر غلطة للمبتدئين: استعمال localhost بين زوز حاويات"], ["Inside the `app` container, `localhost` means the `app` container itself — not MongoDB! Because Compose puts both containers on a shared bridge network with built-in DNS, `app` connects to `mongo:27017`.", "Dans le conteneur `app`, `localhost` désigne `app` lui-même, pas MongoDB ! Grâce au DNS interne du réseau Compose, `app` contacte `mongo:27017`.", "داخل حاوية app، كلمة localhost تعني حاوية app نفسها موش MongoDB! على شبكة Compose، الربط يصير باسم الخدمة mongo:27017."]),
    H(["2. Docker security best practices", "2. Bonnes pratiques de sécurité Docker", "2. أفضل ممارسات أمن Docker"]),
    LI([
      ["Use minimal, official, pinned base images (e.g. `eclipse-temurin:17-jre-alpine`, avoid `:latest`).", "Utiliser des images officielles, minimales et versionnées (éviter `:latest`).", "استعمل صور رسمية وخفيفة وبرقم نسخة محدّد وابعد على :latest."],
      ["Never bake secrets (passwords, API keys) into a Dockerfile or image layer — inject them at runtime via environment variables or secrets.", "Ne jamais inclure de secrets dans le Dockerfile ou l'image — les injecter à l'exécution.", "عمرك ما تحطّ كلمات سرّ داخل Dockerfile أو الصورة."],
      ["Run processes as a **non-root user** (`USER 1001`), scan images for CVEs (Trivy), and set CPU/RAM limits.", "Exécuter en **non-root** (`USER`), scanner les vulnérabilités (Trivy) et limiter CPU/RAM.", "شغّل التطبيق بمستعمل غير root، افحص الثغرات وحدّد استهلاك المعالج والذاكرة."]
    ]),
    C("example", ["Worked example: why volumes matter for databases", "Exemple : pourquoi un volume est vital pour MongoDB", "مثال: علاش الـ Volume ضروري لقاعدة البيانات"], ["If you run `docker compose down` without a named volume (`mongo-data:/data/db`), the container's writable layer is destroyed and all database records vanish. With a volume, data persists safely on the host even when you recreate or upgrade the MongoDB container.", "Sans volume (`mongo-data:/data/db`), `docker compose down` détruit la couche modifiable et efface toute la base. Avec un volume, les données survivent aux redémarrages et mises à jour.", "بلا Volume، كي توقّف وتفسخ حاوية MongoDB تضيع المعطيات الكل. بالـ Volume، المعطيات تبقى محفوظة حتّى كي تبدّل الحاوية."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["Inside a Docker Compose stack with services `app` and `mongo`, how should `app` connect to MongoDB?", "Dans un Docker Compose contenant `app` et `mongo`, comment `app` contacte-t-il MongoDB ?", "في Docker Compose فيه app و mongo، كيفاش app يتّصل بـ MongoDB؟"],
        o: [["Using hostname `localhost`", "Avec l'hôte `localhost`", "باسم localhost"], ["Using the service name `mongo`", "Avec le nom de service `mongo`", "باسم الخدمة mongo"], ["By hardcoding the host laptop MAC address", "Avec l'adresse MAC du PC", "بعنوان MAC متاع الحاسوب"]],
        a: 1, w: [["localhost points to `app` itself.", "localhost pointe sur `app` lui-même.", "هذيكة تشير لحاوية app نفسها."], OK, ["MAC addresses are not used for TCP connections.", "Non utilisé ici.", "ما يتستعملش هوني."]],
        e: ["Compose provides automatic internal DNS resolving each service name.", "Compose fournit un DNS interne résolvant chaque nom de service.", "شبكة Compose فيها DNS داخلي يحلّ اسم كل خدمة."] },
      { q: ["Which Docker practice is a security vulnerability?", "Quelle pratique Docker constitue une faille de sécurité ?", "أما ممارسة في Docker تعتبر ثغرة أمنية؟"],
        o: [["Running the app as a non-root USER", "Exécuter l'app en non-root", "التشغيل بمستعمل غير root"], ["Hardcoding database passwords inside the Dockerfile", "Écrire les mots de passe en dur dans le Dockerfile", "كتابة كلمات السرّ داخل Dockerfile"], ["Using an Alpine minimal image", "Utiliser une image Alpine minimale", "استعمال صورة Alpine خفيفة"]],
        a: 1, w: [["Non-root is a best practice.", "Non-root est recommandé.", "ممارسة باهية."], OK, ["Minimal images reduce attack surface.", "Réduit la surface d'attaque.", "تنقّص مساحة الهجوم."]],
        e: ["Secrets baked into layers remain visible in image history.", "Les secrets dans les couches restent visibles dans l'historique.", "كلمات السرّ في الطبقات تبقى مكشوفة في تاريخ الصورة."] },
      { tf: true, q: ["A Docker Volume keeps database files safe even if the container is stopped and removed.", "Un volume Docker conserve les fichiers de base de données même si le conteneur est supprimé.", "الـ Volume يحفظ ملفات قاعدة البيانات حتّى لو نفسخو الحاوية."],
        e: ["True: container writable layers are ephemeral, volumes are persistent.", "Vrai : la couche conteneur est éphémère, le volume est persistant.", "صحيح: طبقة الحاوية مؤقّتة أمّا الـ Volume دائم."] }
    ])
  ]);

  /* ---------- p05 graded QCM ---------- */
  pg("p05", ["Graded QCM on Containers, Virtual Machines, Dockerfile and Compose", "QCM noté sur Conteneurs, VM, Dockerfile et Compose", "اختبار مقيّم حول الحاويات و Docker"], [
    Q(["Graded QCM: Containers and Docker", "QCM noté : Conteneurs et Docker", "اختبار مقيّم: الحاويات و Docker"], [
      { q: ["What is Docker?", "Qu'est-ce que Docker ?", "شنوّة Docker؟"],
        o: [["An application virtualization (containerization) system", "Un système de virtualisation d'applications", "نظام لافتراضية التطبيقات"], ["An operating system", "Un système d'exploitation", "نظام تشغيل"], ["A database engine", "Un moteur de base de données", "محرّك قواعد بيانات"]],
        a: 0, w: [OK, ["Docker runs on top of an OS.", "Docker tourne sur un OS.", "يخدم فوق نظام تشغيل."], ["Not a database.", "Pas une BDD.", "موش قاعدة بيانات."]],
        e: ["Exam 2024 Q29 exact answer.", "Examen 2024 Q29.", "امتحان 2024 السؤال 29."] },
      { q: ["How does a Docker container differ from a Virtual Machine?", "Quelle différence entre une VM et un conteneur Docker ?", "شنوّة الفرق بين الآلة الافتراضية وحاوية Docker؟"],
        o: [["VM uses a hypervisor + guest OS; container uses the host OS kernel", "La VM utilise un hyperviseur ; le conteneur utilise le noyau de l'OS hôte", "الآلة الافتراضية تستعمل Hypervisor والحاوية تستعمل نواة المضيف"], ["VM boots faster than a container", "La VM démarre plus vite", "الآلة الافتراضية أسرع"], ["Containers require a hypervisor per app", "Les conteneurs exigent un hyperviseur", "الحاويات تطلب Hypervisor"]],
        a: 0, w: [OK, ["Containers boot in ms/s.", "Les conteneurs démarrent bien plus vite.", "الحاويات أسرع برشا."], ["No hypervisor needed.", "Pas d'hyperviseur.", "بلا Hypervisor."]],
        e: ["Exam 2024 Q30 exact answer.", "Examen 2024 Q30.", "امتحان 2024 السؤال 30."] },
      { q: ["Which Linux kernel mechanism isolates what a container can see (PIDs, network, filesystem)?", "Quel mécanisme Linux isole ce qu'un conteneur peut voir ?", "أما آلية في لينكس تعزل ما تراه الحاوية؟"],
        o: [["Namespaces", "Namespaces", "ميزة Namespaces"], ["Cgroups", "Cgroups", "ميزة Cgroups"], ["Cron", "Cron", "أداة Cron"]],
        a: 0, w: [OK, ["Cgroups limit resources.", "Cgroups limitent les ressources.", "هذا لتحديد الموارد."], ["Cron schedules jobs.", "Cron planifie des tâches.", "هذا للجدولة."]],
        e: ["Namespaces = isolation; Cgroups = resource limits.", "Namespaces = isolation ; Cgroups = limites.", "الـ Namespaces للعزل والـ Cgroups للحدود."] },
      { q: ["Which Dockerfile instruction specifies the base image?", "Quelle instruction Dockerfile définit l'image de base ?", "أما تعليمة في Dockerfile تحدّد الصورة الأساسية؟"],
        o: [["BASE", "BASE", "تعليمة BASE"], ["FROM", "FROM", "تعليمة FROM"], ["RUN", "RUN", "تعليمة RUN"]],
        a: 1, w: [["Invalid keyword.", "Mot-clé invalide.", "كلمة غالطة."], OK, ["RUN executes build commands.", "RUN exécute des commandes au build.", "تشغّل أوامر وقت البناء."]],
        e: ["Every Dockerfile begins with `FROM`.", "Tout Dockerfile commence par `FROM`.", "كل Dockerfile يبدا بـ FROM."] },
      { q: ["What does `docker ps -a` display?", "Qu'affiche `docker ps -a` ?", "شنوّة يعرض الأمر `docker ps -a`؟"],
        o: [["Only running containers", "Uniquement les conteneurs actifs", "الحاويات الشغّالة برك"], ["All containers (running and stopped)", "Tous les conteneurs (actifs et arrêtés)", "كل الحاويات الشغّالة والمتوقّفة"], ["All local images", "Toutes les images locales", "كل الصور المحلية"]],
        a: 1, w: [["That is `docker ps` without `-a`.", "C'est `docker ps` sans `-a`.", "هذا بلا -a."], OK, ["Images are listed by `docker images`.", "Les images via `docker images`.", "الصور بـ docker images."]],
        e: ["`-a` = all containers.", "`-a` = tous les conteneurs.", "الخيار -a يعرض الكل."] },
      { q: ["What is the purpose of `docker-compose.yml`?", "À quoi sert `docker-compose.yml` ?", "لشنوّة يصلح ملف `docker-compose.yml`؟"],
        o: [["Define and run multi-container applications with networks and volumes", "Définir et lancer des applications multi-conteneurs avec réseaux et volumes", "تعريف وتشغيل تطبيقات متعددة الحاويات بشبكاتها و Volumes"], ["Compile Java bytecode", "Compiler du code Java", "تجميع كود Java"], ["Replace Git", "Remplacer Git", "تعويض Git"]],
        a: 0, w: [OK, ["Maven/Gradle compile Java.", "Maven/Gradle compilent Java.", "هذا دور Maven."], ["Compose files are stored inside Git.", "Il est versionné dans Git.", "الملف يتخزّن في Git."]],
        e: ["Compose manages multi-container stacks cleanly.", "Compose gère les piles multi-conteneurs.", "يدير التطبيقات متعددة الحاويات."] },
      { q: ["Which command stops and removes containers created by Docker Compose?", "Quelle commande arrête et supprime les conteneurs créés par Compose ?", "أما أمر يوقّف ويفسخ حاويات Docker Compose؟"],
        o: [["docker compose down", "docker compose down", "الأمر docker compose down"], ["docker compose kill-all", "docker compose kill-all", "الأمر docker compose kill-all"], ["docker rm compose", "docker rm compose", "الأمر docker rm compose"]],
        a: 0, w: [OK, ["Invalid command.", "Commande invalide.", "أمر غالط."], ["Invalid command.", "Commande invalide.", "أمر غالط."]],
        e: ["`docker compose up -d` starts; `docker compose down` stops and cleans up.", "`up -d` démarre ; `down` arrête et nettoie.", "الأمر up يشغّل و down يوقّف وينظّف."] },
      { q: ["Why are Docker images portable across dev, CI and production?", "Pourquoi les images Docker sont-elles portables entre dev, CI et prod ?", "علاش صور Docker تخدم بنفس الطريقة في كل البيئات؟"],
        o: [["They package the application together with its runtime and libraries", "Elles embarquent l'application avec son runtime et ses dépendances", "خاطر تلمّ التطبيق مع المكتبات وبيئة التشغيل متاعو"], ["They rewrite code in C automatically", "Elles réécrivent le code en C", "تبدّل الكود لـ C"], ["They require internet during execution", "Elles exigent Internet à l'exécution", "تطلب إنترنت وقت التشغيل"]],
        a: 0, w: [OK, ["False.", "Faux.", "غالط."], ["Once pulled, images run offline.", "Une fois téléchargées, elles tournent hors ligne.", "تخدم بلا إنترنت بعد التحميل."]],
        e: ["Self-contained artifacts eliminate environment drift.", "L'artefact autonome élimine les écarts d'environnement.", "التغليف الكامل يمنع اختلاف البيئات."] },
      { tf: false, q: ["Data written inside a container's writable layer survives permanently after `docker rm`.", "Les données écrites dans la couche modifiable d'un conteneur survivent après `docker rm`.", "المعطيات المكتوبة داخل الحاوية تبقى بعد ما نفسخوها بـ `docker rm`."],
        e: ["False: you need a Docker Volume or bind mount for persistence.", "Faux : il faut un Volume Docker pour la persistance.", "غلط: لازم Volume باش تبقى المعطيات."] },
      { tf: true, q: ["Two containers from the same `nginx` image can run simultaneously on host ports 8090 and 8091.", "Deux conteneurs issus de la même image `nginx` peuvent tourner en même temps sur les ports hôtes 8090 et 8091.", "زوز حاويات من نفس صورة `nginx` ينجّمو يخدمو مع بعضهم على البورت 8090 و 8091."],
        e: ["True: each container has its own isolated network namespace and distinct host port mapping.", "Vrai : chaque conteneur a son propre namespace réseau.", "صحيح: كل حاوية معزولة ومربوطة ببورت مختلف على المضيف."] }
    ], true)
  ]);

  /* ---------- p06 Exam 2024 Docker ---------- */
  pg("p06", ["Exam DevOps Janvier 2024: Docker and Virtual Machines", "Examen DevOps Janvier 2024 : Docker et Machines Virtuelles", "امتحان جانفي 2024: Docker والآلات الافتراضية"], [
    {
      t: "exercise",
      title: X(["Exam 2024 (Q29-Q30): Docker vs Virtual Machines", "Examen 2024 (Q29-Q30) : Docker vs Machines Virtuelles", "امتحان 2024 (الأسئلة 29-30): Docker مقابل الآلات الافتراضية"]),
      source: "Examen DevOps RT5 (Saloua Ben Yahia) · Janvier 2024 (p.4-5)",
      points: "0.5 pt / question",
      scan: "assets/img/exams/devops/exam2024_p6.webp",
      scanCaption: X(["Original scan of Exam DevOps Janvier 2024, page 5 (Question 30 at top).", "Scan original de l'examen DevOps Janvier 2024, page 5 (Question 30 en haut).", "صورة أصلية من امتحان جانفي 2024، الصفحة 5."]),
      statement: X([
        "Translation: English rendering of the French original, question by question and option by option.\n<p><b>2024 Q29.</b> What is Docker?<br>[A]. An application virtualization system<br>[B]. An operating system<br>[C]. A tool for managing databases<br>[D]. A programming language<br>[E]. [left blank in the original]</p><p><b>2024 Q30.</b> What is the main difference between a virtual machine and a Docker container?<br>[A]. A virtual machine uses a hypervisor, whereas a Docker container uses the kernel of the host operating system.<br>[B]. A virtual machine is lighter than a Docker container.<br>[C]. A virtual machine relies on an x86 architecture, whereas a Docker container can be used on any architecture.<br>[D]. A virtual machine makes it possible to virtualize several physical machines, whereas a Docker container can only virtualize a single machine.</p>",
        "<p><b>2024 Q29.</b> Qu'est-ce que Docker ?<br>[A]. Un système de virtualisation d'applications<br>[B]. Un système d'exploitation<br>[C]. Un outil pour gérer des bases de données<br>[D]. Un langage de programmation<br>[E].</p><p><b>2024 Q30.</b> Quelle est la principale différence entre une machine virtuelle et un conteneur Docker ?<br>[A]. Une machine virtuelle utilise un hyperviseur, tandis qu'un conteneur Docker utilise le noyau du système d'exploitation hôte.<br>[B]. Une machine virtuelle est plus légère qu'un conteneur Docker.<br>[C]. Une machine virtuelle repose sur une architecture x86, tandis qu'un conteneur Docker peut être utilisé sur n'importe quelle architecture.<br>[D]. Une machine virtuelle permet de virtualiser plusieurs machines physiques, tandis qu'un conteneur Docker ne peut virtualiser qu'une seule machine.</p>",
        "ترجمة بالتونسي للنص الأصلي بالفرنسي، سؤال بسؤال واختيار باختيار:<p><b>السؤال 29 (2024):</b> شنوّة هو <bdi dir=\"ltr\">(Docker)</bdi> بالضبط؟<br><bdi dir=\"ltr\">[A].</bdi> نظام افتراضية <bdi dir=\"ltr\">(Virtualization)</bdi> على مستوى التطبيقات<br><bdi dir=\"ltr\">[B].</bdi> نظام تشغيل<br><bdi dir=\"ltr\">[C].</bdi> أداة لتسيير قواعد البيانات<br><bdi dir=\"ltr\">[D].</bdi> لغة برمجة<br><bdi dir=\"ltr\">[E].</bdi> [فارغ في الورقة الأصلية]</p><p><b>السؤال 30 (2024):</b> شنوّة الفرق الرئيسي بين آلة افتراضية <bdi dir=\"ltr\">(VM)</bdi> وحاوية <bdi dir=\"ltr\">(Docker)</bdi>؟<br><bdi dir=\"ltr\">[A].</bdi> الآلة الافتراضية تستعمل <bdi dir=\"ltr\">(Hypervisor)</bdi>، أمّا حاوية <bdi dir=\"ltr\">(Docker)</bdi> تستعمل نواة <bdi dir=\"ltr\">(Kernel)</bdi> نظام التشغيل المضيف.<br><bdi dir=\"ltr\">[B].</bdi> الآلة الافتراضية أخفّ من حاوية <bdi dir=\"ltr\">(Docker)</bdi>.<br><bdi dir=\"ltr\">[C].</bdi> الآلة الافتراضية مبنية على معمارية <bdi dir=\"ltr\">(x86)</bdi>، أمّا حاوية <bdi dir=\"ltr\">(Docker)</bdi> تنجم تخدم على أي معمارية.<br><bdi dir=\"ltr\">[D].</bdi> الآلة الافتراضية تخلّيك تعمل افتراضية لبرشا آلات فيزيائية، أمّا حاوية <bdi dir=\"ltr\">(Docker)</bdi> ما تنجم تعمل كان لآلة وحدة.</p>"
      ], true),
      hint: X(["Focus on the kernel: VM = hypervisor + guest OS; Container = host OS kernel.", "Retiens le noyau : VM = hyperviseur + OS invité ; Conteneur = noyau hôte.", "ركّز على النواة: الآلة الافتراضية بالـ Hypervisor والحاوية بنواة المضيف."]),
      official: false,
      solution: {
        blocks: [
          LI([
            ["<b>2024 Q29: [A].</b> Docker packages an application with its dependencies in an isolated container: virtualization at the application level, sharing the host kernel. It is not an OS [B], not a DBMS tool [C], not a language [D]. Option [E] is printed empty.", "<b>2024 Q29 : [A].</b> Docker empaquette une application et ses dépendances dans un conteneur isolé : une virtualisation au niveau applicatif, qui partage le noyau de l'hôte. Ce n'est ni un OS [B], ni un outil de bases de données [C], ni un langage [D]. L'option [E] est imprimée vide.", "السؤال 29 (2024) الجواب <bdi dir=\"ltr\">[A]</bdi>: <bdi dir=\"ltr\">(Docker)</bdi> يعلّب التطبيق مع الـ <bdi dir=\"ltr\">(Dependencies)</bdi> متاعو في حاوية معزولة، يعني افتراضية على مستوى التطبيق. الاختيار <bdi dir=\"ltr\">(E)</bdi> فارغ في الورقة."],
            ["<b>2024 Q30: [A].</b> A VM runs a full guest OS on a hypervisor; a container is an isolated process (namespaces, cgroups) sharing the host kernel. [B] is reversed (containers are lighter), [C] is false (images are architecture-specific, and VMs exist on ARM), [D] makes no sense.", "<b>2024 Q30 : [A].</b> Une VM exécute un OS invité complet sur un hyperviseur ; un conteneur est un processus isolé (namespaces, cgroups) qui partage le noyau de l'hôte. [B] est inversé (le conteneur est plus léger), [C] est faux (les images dépendent de l'architecture, et il existe des VM sur ARM), [D] n'a pas de sens.", "السؤال 30 (2024) الجواب <bdi dir=\"ltr\">[A]</bdi>: الـ <bdi dir=\"ltr\">(VM)</bdi> فيها نظام تشغيل كامل فوق <bdi dir=\"ltr\">(Hypervisor)</bdi>، والحاوية عملية معزولة تقسم نواة المضيف. <bdi dir=\"ltr\">(B)</bdi> بالمقلوب، <bdi dir=\"ltr\">(C)</bdi> غالط، و <bdi dir=\"ltr\">(D)</bdi> ما عندوش معنى."]
          ])
        ]
      }
    }
  ]);

  /* ---------- p07 TP1 Docker ---------- */
  pg("p07", ["Walkthrough of INSAT TP1: nginx, Spring Boot Dockerfile, MongoDB and Compose", "Corrigé guidé du TP1 INSAT : nginx, Dockerfile Spring Boot, MongoDB et Compose", "شرح الأشغال التطبيقية 1: nginx و Spring Boot و MongoDB و Compose"], [
    {
      t: "exercise",
      title: X(["TP1 Docker: Containerizing Spring Boot + MongoDB with Docker Compose", "TP1 Docker : Conteneuriser Spring Boot + MongoDB avec Docker Compose", "الأشغال التطبيقية 1: حاويات Spring Boot و MongoDB بـ Docker Compose"]),
      source: "TP1 DevOps · Introduction à Docker Dans un Contexte DevOps (INSAT RT5)",
      points: "Lab walkthrough",
      statement: X([
        "1) Launch two nginx containers on host ports 8090 and 8091 and inspect them.\n2) Write a Dockerfile for a Spring Boot application (`target/app.jar`, port 8080), build and push the image to Docker Hub.\n3) Connect the Spring Boot container to an official `mongo` container using a `docker-compose.yml` file with persistent data storage, and explain how Jenkins automates pull -> build -> push.",
        "1) Lancer deux conteneurs nginx sur les ports hôtes 8090 et 8091 et les inspecter.\n2) Écrire le Dockerfile d'une application Spring Boot (`target/app.jar`, port 8080), construire et pousser l'image sur Docker Hub.\n3) Relier l'application Spring Boot à un conteneur officiel `mongo` via `docker-compose.yml` avec stockage persistant, et expliquer le pipeline Jenkins (pull -> build -> push).",
        "المطلوب في TP1: تشغيل زوز حاويات nginx على 8090 و 8091، كتابة Dockerfile لتطبيق Spring Boot، ربطو مع MongoDB بـ docker-compose.yml، وشرح خطّ Jenkins."
      ]),
      hint: X(["Use `-p 8090:80` and `-p 8091:80`, set `SPRING_DATA_MONGODB_HOST=mongo`, and add a named volume for `/data/db`.", "Utilise `-p 8090:80` et `-p 8091:80`, configure `SPRING_DATA_MONGODB_HOST=mongo` et monte un volume sur `/data/db`.", "استعمل 8090:80 و 8091:80، وحطّ اسم الخدمة mongo مع Volume لـ /data/db."]),
      official: false,
      solution: {
        blocks: [
          CODE("bash", "# 1. Two nginx containers on distinct host ports\ndocker run -d --name web1 -p 8090:80 nginx\ndocker run -d --name web2 -p 8091:80 nginx\ndocker ps\ndocker exec -it web1 bash\n\n# 2. Build & push Spring Boot image\ndocker build -t myuser/springboot-app:1.0 .\ndocker push myuser/springboot-app:1.0\n\n# 3. Start multi-container stack\ndocker compose up -d\ndocker compose logs -f app", ["Step-by-step TP1 commands", "Commandes pas à pas du TP1", "أوامر TP1 خطوة بخطوة"]),
          P(["In the Jenkins CI pipeline of TP1, a `Jenkinsfile` automates: (1) Checkout from GitHub (`git pull`), (2) `mvn clean test package` to produce the JAR, (3) `docker build`, and (4) `docker push` to Docker Hub so Kubernetes or Ansible can deploy the verified image.", "Dans le pipeline Jenkins du TP1, le `Jenkinsfile` automatise : Checkout GitHub -> `mvn test package` -> `docker build` -> `docker push` sur Docker Hub, prêt pour le déploiement.", "في خطّ Jenkins متاع TP1، الملف يأتمت السحب من GitHub، البناء والاختبار بـ Maven، بناء الصورة وبعثها لـ Docker Hub."])
        ]
      }
    }
  ]);
})();
