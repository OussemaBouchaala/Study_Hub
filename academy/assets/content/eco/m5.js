/* devops m5: Infrastructure as Code (Declarative vs Imperative, Idempotence, Terraform & Ansible) */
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
  var pg = function (id, sub, blocks) { SHContent.page("devops.m5." + id, { subtitle: X(sub), blocks: blocks }); };

  /* ---------- p01 story ---------- */
  pg("p01", ["Why clicking in a cloud console collapses at 30 servers", "Pourquoi cliquer dans une console cloud échoue à 30 serveurs", "علاش النقر اليدوي في السحابة <bdi dir=\"ltr\">(cloud)</bdi> يفشل مع 30 سيرفر"], [
    { t: "hero", src: "assets/img/gen/devops/m5_hero.webp", title: X(["Infrastructure as Code (IaC)", "Infrastructure as Code (IaC)", "البنية التحتية ككود IaC"]), text: X(["Same source code -> same binary. Same IaC code -> identical servers, networks and configuration every single time.", "Même code source -> même binaire. Même code IaC -> même infrastructure à chaque exécution.", "نفس الكود يخرج نفس البرنامج؛ ونفس كود IaC يبني نفس البنية التحتية بالضبط في كل مرّة."]) },
    { t: "comic", panels: [
      { who: "youssef", say: X(["Dr. Karim, a cloud region had an outage and we had to rebuild 30 servers, load balancers and firewall rules from scratch. Nobody remembered all the buttons we clicked last year!", "Dr. Karim, une région cloud est tombée et il a fallu recréer 30 serveurs, load balancers et pare-feux. Personne ne se souvenait des clics de l'an dernier !", "دكتور كريم، منطقة سحابية <bdi dir=\"ltr\">(région cloud)</bdi> طاحت ولازم نعاودو نبنيو 30 سيرفر وقواعد حماية <bdi dir=\"ltr\">(pare-feux)</bdi> من الصفر. حتّى حد ما تفكّر الإعدادات اللي عملناها العام اللي فات!"]) },
      { who: "karim", say: X(["That is the classic failure of manual infrastructure: slow, error-prone, inconsistent, and impossible to recover. Infrastructure as Code (IaC) solves it by storing your entire infrastructure in versioned code files.", "C'est l'échec classique du manuel : lent, risqué, incohérent. L'Infrastructure as Code (IaC) résout cela en décrivant toute l'infrastructure dans du code versionné.", "هذا فشل العمل اليدوي: بطيء ومليان أخطاء وموش قابل للتكرار. الحلّ هو IaC: نكتبو البنية التحتية الكل في ملفات كود في Git."]) },
      { who: "youssef", say: X(["Wait — why not just write a Bash script that creates the VMs step by step?", "Pourquoi ne pas juste écrire un script Bash qui crée les VM étape par étape ?", "علاش ما نكتبوش مجرّد سكريبت Bash يعمل السيرفرات خطوة بخطوة؟"]) },
      { who: "karim", say: X(["If you run a naive Bash script twice, it creates 60 VMs instead of 30! That is the difference between Imperative scripts and Declarative, Idempotent IaC.", "Si tu relances un script Bash naïf, il crée 60 VM au lieu de 30 ! C'est toute la différence entre Impératif et Déclaratif + Idempotent.", "كان تعاود تشغّل سكريبت Bash مرّتين يعملّك 60 سيرفر عوض 30! هذا هو الفرق بين الأمري والتصرّيحي والـ Idempotence."]) },
      { who: "youssef", say: X(["And why do companies use BOTH Terraform and Ansible?", "Et pourquoi les entreprises utilisent-elles à la fois Terraform et Ansible ?", "وعلاش الشركات تستعمل Terraform و Ansible مع بعضهم؟"]) },
      { who: "karim", say: X(["Terraform builds the house (provisions VMs, VPCs, DNS via cloud APIs); Ansible furnishes it (installs packages, configures Apache, deploys apps agentlessly over SSH or WinRM).", "Terraform construit la maison (provisionne VM, réseaux, DNS) ; Ansible la meuble (configure les serveurs et déploie les apps sans agent via SSH/WinRM).", "أداة Terraform تبني الدار (السيرفرات والشبكة)، و Ansible تفرّشها (تنصّب البرامج وتضبط الإعدادات عبر SSH)."]) }
    ] },
    C("exam", ["Major DS & Exam module: 14 real exam questions!", "Module majeur du DS et de l'examen : 14 vraies questions !", "موديل مهم برشا في الفرض والامتحان: 14 سؤال حقيقي!"], ["Exam 2025 had 10 questions on IaC & Terraform (Q13, Q16-Q24) plus 2 on Ansible (Q1-Q2, repeated from 2024 Q31-Q32). And the DS specifically tests: Declarative vs Imperative, Idempotence, and Configuration Drift.", "L'examen 2025 contenait 10 questions sur IaC/Terraform (Q13, Q16-Q24) et 2 sur Ansible (Q1-Q2). Le DS insiste aussi sur Déclaratif vs Impératif, Idempotence et dérive.", "امتحان 2025 فيه 10 أسئلة على IaC و Terraform وزوز على Ansible، والفرض يركّز على التصرّيحي مقابل الأمري والـ Idempotence."])
  ]);

  /* ---------- p02 Declarative vs Imperative & Idempotence ---------- */
  pg("p02", ["Configuration drift, Declarative vs Imperative, and Idempotence from first principles", "Dérive de configuration, Déclaratif vs Impératif et Idempotence", "انحراف الإعدادات، التصرّيحي مقابل الأمري، والـ Idempotence"], [
    H(["1. What is Infrastructure as Code (IaC) and Configuration Drift?", "1. Qu'est-ce que l'IaC et la dérive de configuration ?", "1. شنوّة IaC وانحراف الإعدادات؟"]),
    P(["<dfn data-g=\"iac\">Infrastructure as Code (IaC)</dfn> manages and provisions servers, networks and cloud services through **versioned, machine-readable code files** (HCL, YAML, JSON) rather than manual clicks. Its core principles are **declarative definition, immutability, testability, repeatability, traceability and collaboration**. Its main enemy is <dfn data-g=\"drift\">configuration drift</dfn>: when someone modifies a live server manually outside the code so reality diverges from Git.", "<dfn data-g=\"iac\">Infrastructure as Code (IaC)</dfn> gère l'infrastructure de manière programmable via du code versionné. Principes fondamentaux : **déclaratif, immutabilité, testabilité** ; avantages : **répétabilité, traçabilité, collaboration**. Son ennemi est la <dfn data-g=\"drift\">dérive de configuration</dfn> (écart entre le réel et le code).", "البنية التحتية ككود <dfn data-g=\"iac\">IaC</dfn> هي إدارة السيرفرات والشبكات بالكود عوض العمل اليدوي. مبادئها الأساسية: التصرّيحي، الثبات، قابلية الاختبار، التكرار والتتبّع. وعدوّها هو <dfn data-g=\"drift\">انحراف الإعدادات</dfn> كي شكون يبدّل السيرفر باليد."]),
    SL("assets/img/cours/devops/what/p008_4.webp", "What is DevOps · Slide 8", ["Slide 8: Without IaC, replicating a server's exact state after a failure is nearly impossible.", "Slide 8 : Sans IaC, reproduire l'état exact d'un serveur après panne est presque impossible.", "الشريحة 8: بلا IaC، صعيب برشا ترجّع حالة السيرفر بعد عطب."]),
    { t: "figure", src: "assets/img/gen/devops/m5_datacenter.webp", caption: X(["Identical environments (Dev, Staging, Production) generated from one versioned IaC repository.", "Environnements identiques (Dev, Staging, Prod) générés depuis un même dépôt IaC.", "بيئات متطابقة تتبنى الكل من نفس كود IaC."]) },
    H(["2. Declarative vs Imperative", "2. Déclaratif vs Impératif", "2. التصرّيحي مقابل الأمري"]),
    P(["<dfn data-g=\"declarative\">Declarative vs Imperative</dfn> is a foundational distinction in DevOps, Kubernetes, Terraform and Ansible:", "La distinction <dfn data-g=\"declarative\">Déclaratif vs Impératif</dfn> est fondamentale en DevOps, Kubernetes, Terraform et Ansible :", "التفرقة بين <dfn data-g=\"declarative\">التصرّيحي والأمري</dfn> أساسية برشا في DevOps و Kubernetes و Terraform و Ansible:"]),
    TB(
      [["Criterion", "Critère", "المعيار"], ["Imperative (HOW)", "Impératif (COMMENT)", "الأمري (كيفاش)"], ["Declarative (WHAT)", "Déclaratif (QUOI)", "التصرّيحي (شنوّة)"]],
      [
        [["What you write", "Ce qu'on écrit", "شنوّة تكتب"], ["Step-by-step commands in exact order", "Instructions étape par étape dans l'ordre", "أوامر وخطوات بالترتيب"], ["Desired final end state", "État final désiré", "الحالة النهائية المطلوبة <bdi dir=\"ltr\">(État final désiré)</bdi>"]],
        [["GPS analogy", "Analogie GPS", "تشبيه الطريق"], ["'Go straight 1 km, turn right, 2 km, turn left'", "« Tout droit 1 km, tourne à droite, 2 km... »", "امشي 1 كم، دور يمين، امشي 2 كم..."], ["'Take me to INSAT' (engine computes path)", "« Emmène-moi à l'INSAT » (le moteur calcule)", "هزّني لـ INSAT والمحرّك يحسب الطريق"]],
        [["Starting state", "État de départ", "حالة البداية"], ["Matters! Different start = script breaks", "Important ! Si le départ change, le script échoue", "مهمّة برشا، كان تبدّلت يفشل السكريبت"], ["Does not matter; engine computes the diff", "Peu importe ; l'outil calcule le diff", "ما يهمّش، الأداة تحسب الفرق وحدها"]],
        [["Drawbacks / Strengths", "Limites / Forces", "نقاط الضعف والقوّة"], ["Complex, order-dependent, hard to audit/repeat", "Complexe, dépendant de l'ordre, peu réutilisable", "معقّد ومربوط بالترتيب وصعيب للتكرار"], ["Simple, reproducible, drift-detectable, idempotent", "Simple, reproductible, détecte la dérive, idempotent", "بسيط، قابل للتكرار <bdi dir=\"ltr\">(reproductible)</bdi>، ويكشف الانحراف <bdi dir=\"ltr\">(dérive)</bdi>"]]
      ],
      ["Declarative vs Imperative — classic DS comparison question", "Déclaratif vs Impératif — question classique de DS", "التصرّيحي <bdi dir=\"ltr\">(Déclaratif)</bdi> مقابل الأمري <bdi dir=\"ltr\">(Impératif)</bdi> — سؤال كلاسيكي في الفرض"]
    ),
    H(["3. Idempotence: running it 1 time or 100 times gives the exact same state", "3. Idempotence : exécuter 1 ou 100 fois donne exactement le même état", "3. خاصية Idempotence: نفس النتيجة مهما عاودت التشغيل"]),
    P(["Mathematically, an operation $f$ is <dfn data-g=\"idempotence\">idempotent</dfn> if $f(f(x)) = f(x)$. In DevOps (Terraform, Ansible, `kubectl apply`), idempotence means running the same IaC configuration once, twice, or ten times produces the **exact same desired state** without creating duplicate servers or crashing because a package is already installed.", "Mathématiquement, $f$ est <dfn data-g=\"idempotence\">idempotente</dfn> si $f(f(x)) = f(x)$. En DevOps, appliquer une configuration une ou dix fois produit **exactement le même état final** sans doublons ni erreurs.", "رياضيا الدالّة تكون <dfn data-g=\"idempotence\">Idempotent</dfn> كان $f(f(x)) = f(x)$. في الديفوبس معناها تشغّل نفس ملف Terraform ولا Ansible مرّة ولا عشرة، توصل لنفس الحالة بالضبط بلا تكرار سيرفرات ولا أخطاء."]),
    SV('<svg viewBox="0 0 580 145" xmlns="http://www.w3.org/2000/svg"><g font-size="11" fill="currentColor"><rect x="10" y="15" width="265" height="115" rx="8" fill="#D55E0015" stroke="#D55E00"/><text x="22" y="36" font-weight="bold">Non-idempotent script (Imperative)</text><text x="22" y="60">Run 1: create_vm() -> 1 VM</text><text x="22" y="84">Run 2: create_vm() -> 2 VMs (BUG!)</text><text x="22" y="108">Run 3: create_vm() -> 3 VMs!</text><rect x="300" y="15" width="270" height="115" rx="8" fill="#009E7315" stroke="#009E73"/><text x="312" y="36" font-weight="bold">Idempotent IaC (Declarative)</text><text x="312" y="60">Run 1: count=1 -> creates 1 VM (changed)</text><text x="312" y="84">Run 2: count=1 -> 0 changes (ok)</text><text x="312" y="108">Run 3: count=1 -> 0 changes (ok)</text></g></svg>', ["Idempotence in action: safe to re-run in any CI/CD pipeline.", "L'idempotence en action : ré-exécutable sans risque dans tout pipeline CI/CD.", "الـ Idempotence في الواقع: تنجّم تعاود تشغّلو في أي خطّ CI/CD بأمان."]),
    C("intuition", ["Elevator button = idempotent; light toggle = NOT idempotent", "Bouton d'ascenseur = idempotent ; interrupteur = NON idempotent", "زرّ المصعد Idempotent؛ قاطع الضوء موش Idempotent"], ["Pressing the 'call elevator' button 5 times still calls 1 elevator (idempotent). Flipping a light switch twice turns it on then off (NOT idempotent).", "Appuyer 5 fois sur le bouton d'ascenseur appelle toujours 1 seul ascenseur (idempotent). Basculer un interrupteur deux fois change l'état (non idempotent).", "كي تنزل على زرّ المصعد 5 مرّات يجي مصعد واحد (Idempotent). أمّا قاطع الضوء كل مرّة يبدّل الحالة (موش Idempotent)."]),
    C("example", ["Worked example: idempotent vs non-idempotent Ansible task", "Exemple : tâche Ansible idempotente vs non idempotente", "مثال: مهمة Ansible فيها Idempotence مقابل لا"], ["Idempotent: `apt: name=nginx state=present` (Run 1 installs nginx -> `changed`; Run 2 sees nginx already present -> `ok`, nothing modified). Non-idempotent: `shell: echo 'export PATH=...' >> /etc/profile` (Run 2 appends a duplicate line!).", "Idempotent : `apt: name=nginx state=present` (1er passage : installé ; 2e passage : déjà là, 0 changement). Non idempotent : `shell: echo ... >> file` (duplique la ligne).", "التعليمة `state: present` تشوف هل الحزمة موجودة قبل ما تنصّب؛ أمّا `echo >> file` تزيد نفس السطر كل مرّة وتعمل تكرار."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["What are the fundamental principles of IaC (Exam 2025 Q19)?", "Quels sont les principes fondamentaux de l'IaC (Examen 2025 Q19) ?", "شنوّة المبادئ الأساسية لـ IaC؟"],
        o: [["Declarative, immutability and testability", "Déclaratif, immutabilité et testabilité", "التصرّيحي، الثبات وقابلية الاختبار"], ["Manual clicks and ad-hoc SSH edits", "Clics manuels et SSH", "النقر اليدوي"], ["Deleting version control", "Supprimer Git", "فسخ Git"]],
        a: 0, w: [OK, ["Opposite of IaC.", "L'opposé de l'IaC.", "عكس IaC."], ["IaC requires version control.", "L'IaC exige le versionnage.", "يستحق حفظ النسخ."]],
        e: ["Exam 2025 Q19 exact answer: [C] Déclaratif, immutabilité et testabilité.", "Examen 2025 Q19 : [C].", "امتحان 2025 السؤال 19: الجواب C."] },
      { q: ["What does 'idempotence' mean in IaC?", "Que signifie « idempotence » en IaC ?", "شنوّة تعني خاصية Idempotence في IaC؟"],
        o: [["Running the same configuration multiple times always yields the exact same final state", "Appliquer la même configuration plusieurs fois produit exactement le même état final", "تشغيل نفس الملف عدّة مرّات يعطي نفس النتيجة بالضبط"], ["Every run doubles the number of servers", "Chaque exécution double les serveurs", "كل تشغيل يضاعف السيرفرات"], ["Code can only be executed once", "Le code ne tourne qu'une fois", "يخدم مرّة وحدة برك"]],
        a: 0, w: [OK, ["That is non-idempotent!", "C'est non idempotent !", "هذاك عكسها!"], ["Idempotent configs are safely repeatable.", "Ré-exécutable en sécurité.", "قابل لإعادة التشغيل بأمان."]],
        e: ["f(f(x)) = f(x).", "f(f(x)) = f(x).", "تعاودو قدّ ما تحبّ تبقى نفس الحالة."] },
      { tf: true, q: ["Configuration drift occurs when live infrastructure diverges from the state declared in IaC code.", "La dérive de configuration survient quand l'infrastructure réelle diverge de l'état déclaré dans le code.", "انحراف الإعدادات يصير كي الواقع متاع السيرفر يبعد على اللي مكتوب في كود IaC."],
        e: ["True.", "Vrai.", "صحيح."] }
    ])
  ]);

  /* ---------- p03 Terraform & CloudFormation ---------- */
  pg("p03", ["Provisioning cloud infrastructure with Terraform (HCL, State, workflow)", "Provisionner le cloud avec Terraform (HCL, State, flux)", "توفير البنية التحتية مع Terraform و CloudFormation"], [
    H(["1. Provisioning tools: Terraform and AWS CloudFormation", "1. Outils de provisionnement : Terraform et AWS CloudFormation", "1. أدوات توفير البنية: Terraform و CloudFormation"]),
    P(["IaC tools split into two complementary families: **Provisioning tools** (create VMs, VPCs, load balancers, DNS) and **Configuration Management tools** (install software and configure OS inside servers). **AWS CloudFormation** is AWS-native (templates provisioning AWS resources in dependency order). <dfn data-g=\"terraform\">Terraform</dfn> (HashiCorp, open source) is **multi-cloud, declarative, agentless**, and uses **HCL (HashiCorp Configuration Language)** with provider plugins for AWS, Azure, GCP and Kubernetes.", "Les outils IaC se divisent en **provisionnement** (créer VM, réseaux) et **gestion de configuration**. **CloudFormation** est natif AWS. <dfn data-g=\"terraform\">Terraform</dfn> (HashiCorp) est **multi-cloud, déclaratif, sans agent**, écrit en **HCL** et utilise des **plugins (providers)** pour chaque cloud.", "أدوات IaC تنقسم لزوز عائلات: توفير البنية التحتية وتسيير الإعدادات. أداة <dfn data-g=\"terraform\">Terraform</dfn> مفتوحة المصدر، تخدم على عدّة سحابات، بلا Agent، وتستعمل لغة HCL وإضافات Providers."]),
    SL("assets/img/cours/devops/what/p012_1.webp", "What is DevOps · Slide 12", ["Slide 12: Infrastructure as Code (Terraform / CloudFormation) inside the DevOps Engineer's toolkit.", "Slide 12 : L'IaC (Terraform / CloudFormation) dans la boîte à outils DevOps.", "الشريحة 12: أدوات البنية التحتية ككود <bdi dir=\"ltr\">(Infrastructure as Code)</bdi> في عدّة مهندس الديفوبس <bdi dir=\"ltr\">(DevOps)</bdi>."]),
    H(["2. The Terraform workflow (IPAD) and State file", "2. Le workflow Terraform (IPAD) et le fichier State", "2. مسار عمل Terraform وملف الحالة State"]),
    SV('<svg viewBox="0 0 580 155" xmlns="http://www.w3.org/2000/svg"><g font-size="11" fill="currentColor"><rect x="10" y="25" width="115" height="58" rx="6" fill="#0072B222" stroke="#0072B2"/><text x="20" y="50" font-weight="bold">1. init</text><text x="20" y="70">download plugins</text><rect x="150" y="25" width="115" height="58" rx="6" fill="#E69F0022" stroke="#E69F00"/><text x="160" y="50" font-weight="bold">2. plan</text><text x="160" y="70">preview diff</text><rect x="290" y="25" width="115" height="58" rx="6" fill="#009E7322" stroke="#009E73"/><text x="300" y="50" font-weight="bold">3. apply</text><text x="300" y="70">create infra</text><rect x="435" y="25" width="130" height="58" rx="6" fill="#D55E0022" stroke="#D55E00"/><text x="448" y="50" font-weight="bold">4. destroy</text><text x="448" y="70">clean teardown</text><rect x="150" y="106" width="255" height="36" rx="6" fill="#B5651D22" stroke="#B5651D"/><text x="165" y="129" font-weight="bold">terraform.tfstate (local or remote S3)</text></g><g stroke="#B5651D" stroke-width="2" fill="none"><path class="flow" d="M125 54 L150 54"/><path class="flow" d="M265 54 L290 54"/><path class="flow" d="M405 54 L435 54"/><path class="flow" d="M208 106 L208 83"/><path class="flow" d="M348 83 L348 106"/></g></svg>', ["Terraform lifecycle (IPAD): Init -> Plan -> Apply -> Destroy, anchored by the State file.", "Cycle Terraform (IPAD) : Init -> Plan -> Apply -> Destroy, appuyé sur le fichier State.", "دورة عمل Terraform: التهيئة init، المعاينة plan، التطبيق apply، والهدم destroy، مع ملف الحالة State."]),
    LI([
      ["`terraform init`: initializes the project directory and downloads the required cloud **provider plugins**.", "`terraform init` : initialise le projet et télécharge les plugins providers.", "الأمر `terraform init`: يهيّئ المشروع ويحمّل إضافات المزوّدين."],
      ["`terraform plan`: compares your `.tf` HCL files against the **State file** and previews changes before executing them.", "`terraform plan` : compare le code `.tf` au fichier **State** et prévisualise les changements sans rien modifier.", "الأمر `terraform plan`: يورّيك شنوّة بش يتبدّل قبل ما ينفّذ."],
      ["`terraform apply`: calls cloud APIs to provision/update resources and updates `terraform.tfstate`.", "`terraform apply` : applique les changements via les API cloud et met à jour le state.", "الأمر `terraform apply`: يبني البنية التحتية ويحدّث ملف الحالة."],
      ["`terraform destroy`: cleanly deletes all managed resources.", "`terraform destroy` : supprime proprement toutes les ressources gérées.", "الأمر `terraform destroy`: يفسخ الموارد الكل بنظافة."]
    ], true),
    CODE("hcl", "provider \"aws\" {\n  region = var.aws_region\n}\n\nresource \"aws_instance\" \"web\" {\n  ami           = \"ami-0c55b159cbfafe1f0\"\n  instance_type = var.instance_type\n}", ["Terraform HCL example: AWS provider + EC2 instance resource", "Exemple HCL Terraform : provider AWS + ressource EC2", "مثال كود HCL في Terraform لبناء خادم EC2"]),
    C("intuition", ["Why Terraform needs a State file (and remote S3 for teams)", "Pourquoi Terraform a besoin du State (et S3 en équipe)", "علاش Terraform يستحق ملف State (و S3 للفرق)"], ["Think of `terraform.tfstate` as Terraform's memory of what it already created. On your laptop (local state), only you see it. In a team, store the state remotely (e.g. AWS S3 bucket with locking) so two engineers never overwrite each other's infrastructure!", "Le fichier `tfstate` est la mémoire de Terraform. En solo, il reste local ; en équipe, on le stocke en **remote (S3)** avec verrouillage pour éviter les conflits.", "ملف State هو ذاكرة Terraform. وحدك تخليه محلي؛ مع فريق تحطّو في S3 باش ما يصيرش تضارب بين الزملاء."]),
    C("example", ["Worked example: safe preview with terraform plan", "Exemple : prévisualisation sûre avec terraform plan", "مثال: المعاينة قبل التنفيذ بـ terraform plan"], ["You change `instance_type` from `t2.micro` to `t3.small`. Running `terraform plan` outputs: `Plan: 0 to add, 1 to change, 0 to destroy`. You verify nothing destructive will happen, then run `terraform apply`.", "En passant de `t2.micro` à `t3.small`, `terraform plan` affiche : `0 to add, 1 to change, 0 to destroy`. Tu valides l'aperçu avant `terraform apply`.", "كي تبدّل نوع السيرفر، `terraform plan` يقلّك بالضبط قدّاش بش يتزاد ولا يتبدّل ولا يتفسخ قبل ما تطبّق."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["Which language is used to write Terraform configuration files?", "Quel langage est utilisé pour écrire les fichiers de configuration Terraform ?", "أما لغة نكتبو بيها ملفات Terraform؟"],
        o: [["YAML", "YAML", "لغة YAML"], ["HCL (HashiCorp Configuration Language)", "HCL (HashiCorp Configuration Language)", "لغة HCL"], ["SQL", "SQL", "لغة SQL"]],
        a: 1, w: [["YAML is used by Ansible and K8s.", "YAML est utilisé par Ansible et K8s.", "هذيكة لـ Ansible و K8s."], OK, ["SQL is for databases.", "SQL est pour les BDD.", "هذيكة لقواعد البيانات."]],
        e: ["Exam 2025 Q21 exact answer: [C] HCL.", "Examen 2025 Q21 : [C] HCL.", "امتحان 2025 السؤال 21: الجواب C."] },
      { q: ["Which command initializes a Terraform project and downloads providers?", "Quelle commande initialise un projet Terraform ?", "أما أمر يهيّئ مشروع Terraform؟"],
        o: [["terraform plan", "terraform plan", "الأمر terraform plan"], ["terraform apply", "terraform apply", "الأمر terraform apply"], ["terraform init", "terraform init", "الأمر terraform init"]],
        a: 2, w: [["plan previews changes.", "plan prévisualise.", "هذا للمعاينة."], ["apply executes changes.", "apply exécute.", "هذا للتنفيذ."], OK],
        e: ["Exam 2025 Q23 exact answer: [C] terraform init.", "Examen 2025 Q23 : [C] terraform init.", "امتحان 2025 السؤال 23."] },
      { q: ["How do you preview Terraform's planned changes before applying them?", "Comment vérifier les changements planifiés par Terraform avant de les exécuter ?", "كيفاش تشوف التغييرات المخطّطة في Terraform قبل التنفيذ؟"],
        o: [["terraform plan", "terraform plan", "الأمر terraform plan"], ["terraform apply", "terraform apply", "الأمر terraform apply"], ["terraform destroy", "terraform destroy", "الأمر terraform destroy"]],
        a: 0, w: [OK, ["apply executes immediately.", "apply exécute directement.", "هذا ينفّذ مباشرة."], ["destroy deletes everything.", "destroy supprime tout.", "هذا يفسخ الكل."]],
        e: ["Exam 2025 Q24 exact answer: [A] terraform plan.", "Examen 2025 Q24 : [A] terraform plan.", "امتحان 2025 السؤال 24."] }
    ])
  ]);

  /* ---------- p04 Ansible ---------- */
  pg("p04", ["Agentless configuration management and app deployment with Ansible", "Gestion de configuration et déploiement sans agent avec Ansible", "تسيير الإعدادات والنشر بلا Agent مع Ansible"], [
    H(["1. What is Ansible and why is 'agentless' a superpower?", "1. Qu'est-ce qu'Ansible et pourquoi « sans agent » est un atout majeur ?", "1. شنوّة Ansible وعلاش بلا Agent ميزة كبيرة؟"]),
    P(["<dfn data-g=\"ansible\">Ansible</dfn> is an open-source **configuration management and application deployment** tool. Unlike Puppet or Chef, Ansible is **agentless**: you install **nothing extra** on the target servers! The Control Node connects directly over **SSH** (for Linux/Unix) or **WinRM** (for Windows), pushes small Python modules, executes tasks in parallel, and removes temporary files.", "<dfn data-g=\"ansible\">Ansible</dfn> est un outil de **gestion de configuration et de déploiement d'applications**. Contrairement à Puppet/Chef, Ansible est **sans agent** : aucune dépendance supplémentaire à installer sur les serveurs cibles ! Il utilise **SSH** (Linux) ou **WinRM** (Windows).", "أداة <dfn data-g=\"ansible\">Ansible</dfn> هي أداة لتسيير الإعدادات ونشر التطبيقات. ميزتها الكبرى إنّها **بلا Agent** يعني ما تستحقّش تنصّب حتّى برنامج زايد على السيرفرات: تخدم مباشرة عبر SSH على لينكس ولا WinRM على ويندوز."]),
    SL("assets/img/cours/devops/what/p009_1.webp", "What is DevOps · Slide 9", ["Slide 9: Removing manual, error-prone server configuration through repeatable automation (Ansible).", "Slide 9 : Supprimer les configurations manuelles grâce à l'automatisation reproductible (Ansible).", "الشريحة 9: التخلّص من الإعداد اليدوي بالأتمتة القابلة للتكرار <bdi dir=\"ltr\">(automatisation reproductible)</bdi>."]),
    SV('<svg viewBox="0 0 580 155" xmlns="http://www.w3.org/2000/svg"><g font-size="11" fill="currentColor"><rect x="10" y="32" width="155" height="92" rx="8" fill="#B5651D22" stroke="#B5651D"/><text x="24" y="55" font-weight="bold">Control Node</text><text x="24" y="75">Playbooks (.yml)</text><text x="24" y="95">Inventory + Vault</text><text x="24" y="114">SSH / WinRM push</text><rect x="230" y="52" width="115" height="50" rx="6" fill="#E69F0022" stroke="#E69F00"/><text x="242" y="74">No agent on</text><text x="242" y="92">target hosts!</text><rect x="405" y="14" width="160" height="36" rx="6" fill="#0072B222" stroke="#0072B2"/><text x="418" y="37">Web1 (192.168.1.10)</text><rect x="405" y="60" width="160" height="36" rx="6" fill="#0072B222" stroke="#0072B2"/><text x="418" y="83">Web2 (192.168.1.11)</text><rect x="405" y="106" width="160" height="36" rx="6" fill="#009E7322" stroke="#009E73"/><text x="418" y="129">DB1 (192.168.1.20)</text></g><g stroke="#B5651D" stroke-width="2" fill="none"><path class="flow" d="M165 77 L230 77"/><path class="flow" d="M345 77 L405 32"/><path class="flow" d="M345 77 L405 78"/><path class="flow" d="M345 77 L405 124"/></g></svg>', ["Ansible push architecture: Control Node -> SSH/WinRM in parallel -> Managed Nodes.", "Architecture push d'Ansible : Control Node -> SSH/WinRM en parallèle -> Managed Nodes.", "معمارية Ansible: عقدة التحكّم تبعث الأوامر بالتوازي عبر SSH للسيرفرات بلا Agent."]),
    H(["2. Key Ansible concepts: Inventory, Playbook, Ad-hoc, Vault, Galaxy", "2. Concepts clés : Inventaire, Playbook, Ad-hoc, Vault, Galaxy", "2. المفاهيم الأساسية في Ansible"]),
    LI([
      ["Inventory: list of managed hosts grouped by role (`[webservers]`, `[databases]`), in INI, YAML or dynamic cloud format.", "Inventaire : liste des serveurs cibles par groupes (INI, YAML ou dynamique).", "الجرد Inventory: قائمة السيرفرات المجمّعة حسب الدور."],
      ["Playbook: declarative YAML file defining plays and **idempotent** tasks (`apt`, `service`, `copy`).", "Playbook : fichier YAML déclaratif décrivant les tâches **idempotentes**.", "ملف Playbook: ملف YAML فيه المهام القابلة للتكرار بلا أخطاء."],
      ["Ad-hoc command: one-off task without writing a playbook, e.g. `ansible webservers -m command -a \"df -h\"`.", "Commande ad-hoc : tâche ponctuelle sans playbook.", "أمر Ad-hoc: مهمّة سريعة مرّة وحدة بلا ملف Playbook."],
      ["Ansible Vault: encrypts sensitive passwords and API keys inside Git. Ansible Galaxy: community hub for sharing reusable Roles.", "Ansible Vault : chiffre les secrets ; Ansible Galaxy : partage de rôles réutilisables.", "أداة Vault لتشفير كلمات السرّ، و Galaxy لمشاركة الأدوار الجاهزة."]
    ]),
    CODE("yaml", "- name: Configure Apache web servers\n  hosts: webservers\n  become: yes\n  tasks:\n    - name: Install Apache2\n      apt:\n        name: apache2\n        state: present\n      when: ansible_os_family == \"Debian\"\n    - name: Start and enable Apache2\n      service:\n        name: apache2\n        state: started\n        enabled: yes", ["Idempotent Ansible playbook: become: yes runs as root; state: present & started", "Playbook Ansible idempotent : become: yes (root), state: present et started", "ملف Playbook متاع Ansible لتنصيب وتشغيل Apache"]),
    C("intuition", ["Terraform vs Ansible in 6 words", "Terraform vs Ansible en 6 mots", "الفرق بين Terraform و Ansible في جملة"], ["Terraform **builds the house** (cloud infrastructure); Ansible **furnishes it** (OS packages, configs, apps). They work best together!", "Terraform **construit la maison** (infra cloud) ; Ansible **la meuble** (config, apps). Ils se complètent !", "أداة Terraform تبني الدار (السيرفرات والشبكة)، و Ansible تفرّشها (البرامج والإعدادات)."]),
    C("example", ["Worked example: Terraform + Ansible end-to-end", "Exemple : chaîne complète Terraform + Ansible", "مثال: عمل Terraform و Ansible مع بعضهم"], ["Step 1: `terraform apply` creates 3 Ubuntu EC2 instances and outputs their IPs. Step 2: `ansible-playbook -i inventory.ini site.yml` connects over SSH, installs Docker and Apache, pulls your container image, and starts the service on all 3 servers simultaneously.", "Étape 1 : `terraform apply` crée 3 EC2 Ubuntu. Étape 2 : `ansible-playbook` s'y connecte en SSH, installe les paquets et démarre l'app sur les 3 serveurs en parallèle.", "أوّلا Terraform يخلق 3 سيرفرات، وثانيا Ansible يدخل عليهم بـ SSH بالتوازي وينصّب البرامج ويشغّل التطبيق."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["What is Ansible (Exam 2024 Q31 & Exam 2025 Q1)?", "Qu'est-ce qu'Ansible (Examen 2024 Q31 et 2025 Q1) ?", "شنوّة Ansible؟"],
        o: [["A configuration management tool", "Un outil de gestion de configuration", "أداة لتسيير الإعدادات"], ["A server monitoring tool", "Un outil de surveillance de serveurs", "أداة مراقبة سيرفرات"], ["A programming language", "Un langage de programmation", "لغة برمجة"]],
        a: 0, w: [OK, ["Monitoring is Prometheus/Nagios.", "La surveillance c'est Prometheus/Nagios.", "المراقبة هي Prometheus."], ["Not a programming language.", "Pas un langage.", "موش لغة برمجة."]],
        e: ["Exam 2024 Q31 & Exam 2025 Q1: [A] Un outil de gestion de configuration.", "Examen 2024 Q31 et 2025 Q1 : [A].", "امتحان 2024 و 2025: الجواب A."] },
      { q: ["What is the key advantage of Ansible for deploying applications (Exam 2025 Q2)?", "Quel est l'avantage d'Ansible pour le déploiement d'applications (Examen 2025 Q2) ?", "شنوّة ميزة Ansible في نشر التطبيقات؟"],
        o: [["It deploys without requiring extra dependencies/agents on target servers", "Il permet de déployer sans nécessiter de dépendances supplémentaires sur les serveurs", "ينشر بلا ما يطلب برامج ولا Agents زايدة على السيرفرات"], ["It only works with a GUI", "Il utilise uniquement une interface graphique", "يخدم بالواجهة برك"], ["It replaces the Linux kernel", "Il remplace le noyau Linux", "يعوّض نواة لينكس"]],
        a: 0, w: [OK, ["Ansible is CLI/YAML based.", "Basé sur CLI/YAML.", "يخدم بملفات YAML."], ["False.", "Faux.", "غالط."]],
        e: ["Agentless architecture over SSH/WinRM is Ansible's hallmark.", "L'architecture sans agent via SSH/WinRM est la force d'Ansible.", "العمل بلا Agent هو أقوى ميزة في Ansible."] },
      { tf: true, q: ["Ansible Vault is used to encrypt sensitive data like passwords and API keys.", "Ansible Vault sert à chiffrer les données sensibles comme les mots de passe et clés API.", "أداة Ansible Vault تشفّر كلمات السرّ والمفاتيح الحسّاسة."],
        e: ["True.", "Vrai.", "صحيح."] }
    ])
  ]);

  /* ---------- p05 graded QCM ---------- */
  pg("p05", ["Graded QCM on IaC, Declarative vs Imperative, Idempotence, Terraform and Ansible", "QCM noté sur IaC, Déclaratif, Idempotence, Terraform et Ansible", "اختبار مقيّم حول IaC و Terraform و Ansible"], [
    Q(["Graded QCM: IaC, Declarative, Idempotence, Terraform & Ansible", "QCM noté : IaC, Déclaratif, Idempotence, Terraform et Ansible", "اختبار مقيّم: IaC و Terraform و Ansible"], [
      { q: ["What is Infrastructure as Code (IaC)?", "Qu'est-ce que l'Infrastructure as Code (IaC) ?", "شنوّة البنية التحتية ككود IaC؟"],
        o: [["Managing and provisioning infrastructure programmatically using code", "Une pratique qui consiste à gérer l'infrastructure de manière programmable avec du code", "إدارة وتوفير البنية التحتية بطريقة مبرمجة عبر الكود"], ["Storing user photos in the cloud", "Stocker des données dans le cloud", "تخزين المعطيات في السحابة"], ["Manually configuring servers via GUI", "Configurer manuellement les serveurs", "إعداد يدوي للسيرفرات"]],
        a: 0, w: [OK, ["Not storage.", "Pas du stockage.", "موش تخزين."], ["Manual is the opposite of IaC.", "Le manuel est l'opposé.", "عكس IaC."]],
        e: ["Exam 2025 Q13 & Q16.", "Examen 2025 Q13 et Q16.", "امتحان 2025 السؤال 13 و 16."] },
      { q: ["What are the main benefits of IaC?", "Quels sont les avantages de l'IaC ?", "شنوّة فوائد IaC؟"],
        o: [["Repeatability, traceability and collaboration", "Répétabilité, traçabilité et collaboration", "قابلية التكرار، التتبّع، والتعاون"], ["Eliminating physical servers worldwide", "Éliminer les serveurs physiques", "إلغاء السيرفرات الفيزيائية"], ["Replacing Git", "Remplacer Git", "تعويض Git"]],
        a: 0, w: [OK, ["Cloud still runs on physical servers.", "Le cloud repose sur des serveurs physiques.", "السحابة فيها سيرفرات حقيقية."], ["IaC uses Git.", "L'IaC utilise Git.", "يعتمد على Git."]],
        e: ["Exam 2025 Q17 exact answer: [A].", "Examen 2025 Q17 : [A].", "امتحان 2025 السؤال 17."] },
      { q: ["Which popular tool is specifically used for IaC provisioning in DevOps?", "Quel outil populaire est utilisé pour l'IaC dans l'écosystème DevOps ?", "أما أداة مشهورة تتستعمل لـ IaC في الديفوبس؟"],
        o: [["Docker", "Docker", "أداة Docker"], ["Jenkins", "Jenkins", "أداة Jenkins"], ["Terraform", "Terraform", "أداة Terraform"]],
        a: 2, w: [["Docker is for containers.", "Docker est pour les conteneurs.", "للحاويات."], ["Jenkins is for CI/CD.", "Jenkins est pour CI/CD.", "لـ CI/CD."], OK],
        e: ["Exam 2025 Q18 exact answer: [C] Terraform.", "Examen 2025 Q18 : [C] Terraform.", "امتحان 2025 السؤال 18."] },
      { q: ["Which approach describes the desired end state ('what') rather than step-by-step instructions ('how')?", "Quelle approche décrit l'état final souhaité (« quoi ») plutôt que les étapes (« comment ») ?", "أما مقاربة توصف النتيجة النهائية عوض الخطوات بالترتيب؟"],
        o: [["Imperative", "Impérative", "المقاربة الأمرية"], ["Declarative", "Déclarative", "المقاربة التصرّيحية"], ["Manual", "Manuelle", "اليدوية"]],
        a: 1, w: [["Imperative specifies steps (how).", "Impérative décrit comment.", "الأمرية تكتب الخطوات."], OK, ["Manual is not IaC.", "Pas IaC.", "موش IaC."]],
        e: ["Declarative = what; Imperative = how.", "Déclaratif = quoi ; Impératif = comment.", "التصرّيحي يوصف النتيجة النهائية."] },
      { q: ["Which Terraform file tracks the real resources currently managed by Terraform?", "Quel fichier Terraform suit les ressources actuellement créées ?", "أما ملف في Terraform يحفظ حالة الموارد المنشأة؟"],
        o: [["terraform.tfstate", "terraform.tfstate", "ملف terraform.tfstate"], ["Dockerfile", "Dockerfile", "ملف Dockerfile"], ["Jenkinsfile", "Jenkinsfile", "ملف Jenkinsfile"]],
        a: 0, w: [OK, ["Docker file.", "Fichier Docker.", "متاع Docker."], ["Jenkins file.", "Fichier Jenkins.", "متاع Jenkins."]],
        e: ["The State file lets `terraform plan` compute diffs.", "Le fichier state permet à `plan` de calculer les écarts.", "ملف State يخلّي plan يحسب الفرق."] },
      { q: ["In an Ansible playbook, what does `become: yes` do?", "Dans un playbook Ansible, que fait `become: yes` ?", "في Ansible Playbook، شنوّة تعمل `become: yes`؟"],
        o: [["Executes tasks with elevated root/sudo privileges", "Exécute les tâches avec privilèges root (sudo)", "تشغّل المهام بصلاحيات الجذر root"], ["Encrypts the inventory", "Chiffre l'inventaire", "تشفّر الجرد"], ["Deletes the server", "Supprime le serveur", "تفسخ السيرفر"]],
        a: 0, w: [OK, ["That is Vault.", "C'est Vault.", "هذا Vault."], ["False.", "Faux.", "غالط."]],
        e: ["`become: yes` enables privilege escalation (sudo).", "`become: yes` active l'élévation de privilèges.", "تفعّل صلاحيات root."] },
      { q: ["How does Ansible connect to Windows managed nodes?", "Comment Ansible se connecte-t-il aux serveurs Windows ?", "كيفاش Ansible يتّصل بسيرفرات ويندوز؟"],
        o: [["WinRM", "WinRM", "بروتوكول WinRM"], ["FTP", "FTP", "بروتوكول FTP"], ["SMTP", "SMTP", "بروتوكول SMTP"]],
        a: 0, w: [OK, ["Not FTP.", "Pas FTP.", "موش FTP."], ["SMTP is email.", "SMTP est pour les mails.", "هذا للإيميل."]],
        e: ["SSH for Linux/Unix; WinRM for Windows.", "SSH pour Linux ; WinRM pour Windows.", "بروتوكول SSH للينكس و WinRM لويندوز."] },
      { q: ["Which command is an Ansible ad-hoc command?", "Quelle commande est une commande ad-hoc Ansible ?", "أما أمر هو أمر Ad-hoc متاع Ansible؟"],
        o: [["ansible webservers -m command -a \"df -h\"", "ansible webservers -m command -a \"df -h\"", "الأمر ansible webservers -m command -a \"df -h\""], ["terraform init", "terraform init", "الأمر terraform init"], ["kubectl get pods", "kubectl get pods", "الأمر kubectl get pods"]],
        a: 0, w: [OK, ["Terraform.", "Terraform.", "هذا Terraform."], ["Kubernetes.", "Kubernetes.", "هذا Kubernetes."]],
        e: ["Ad-hoc runs a single module directly without a playbook.", "Ad-hoc exécute un module directement sans playbook.", "يشغّل مهمة سريعة بلا Playbook."] },
      { tf: false, q: ["Terraform requires installing a daemon agent on every cloud virtual machine.", "Terraform nécessite l'installation d'un agent sur chaque machine virtuelle cloud.", "أداة Terraform تطلب تنصيب Agent على كل سيرفر سحابي."],
        e: ["False: Terraform is agentless and communicates via cloud provider APIs.", "Faux : Terraform est sans agent et parle aux API des providers.", "غلط: Terraform يخدم بلا Agent عبر واجهات API."] },
      { tf: true, q: ["Using Terraform for provisioning and Ansible for OS/app configuration is a standard complementary DevOps pattern.", "Utiliser Terraform pour le provisionnement et Ansible pour la configuration est une combinaison DevOps classique.", "استعمال Terraform لبناء السيرفرات و Ansible لضبط الإعدادات هو نمط متكامل ومعروف."],
        e: ["True.", "Vrai.", "صحيح."] }
    ], true)
  ]);

  /* ---------- p06 Exam 2025 IaC & Terraform ---------- */
  pg("p06", ["Exam DevOps Janvier 2025: IaC and Terraform (10 real questions)", "Examen DevOps Janvier 2025 : IaC et Terraform (10 vraies questions)", "امتحان جانفي 2025: 10 أسئلة حول IaC و Terraform"], [
    {
      t: "exercise",
      title: X(["Exam 2025 (Q13, Q16-Q24): Infrastructure as Code & Terraform", "Examen 2025 (Q13, Q16-Q24) : Infrastructure as Code et Terraform", "امتحان 2025 (الأسئلة 13، 16-24): IaC و Terraform"]),
      source: "Examen DevOps RT5 (Saloua Ben Yahia) · Janvier 2025 (p.3-4)",
      points: "0.5 pt / question",
      scan: "assets/img/exams/devops/exam2025_p3.webp",
      scanCaption: X(["Original scan of Exam DevOps Janvier 2025, page 3 (Questions 13 to 22; Q23-Q24 on p.4).", "Scan original de l'examen DevOps Janvier 2025, page 3 (Questions 13 à 22 ; Q23-Q24 p.4).", "صورة أصلية من امتحان جانفي 2025، الصفحة 3."]),
      statement: X([
        "Exact statements (French original, INSAT RT5 Janvier 2025):\n- Q13: Qu'est-ce que l'Infrastructure as Code (IaC) ? [A] Une pratique qui consiste à gérer l'infrastructure de manière programmable. [B] Langage spécifique. [C] Modèle de conteneurs.\n- Q16: Définir l'IAC (Infrastructure as Code) ? [A] Déployer manuellement [B] Un concept pour gérer l'infrastructure en utilisant du code [C] Stocker données.\n- Q17: Quels sont les avantages de l'IAC ? [A] Répétabilité, traçabilité et collaboration [B] Performances app [C] Éliminer serveurs physiques.\n- Q18: Quel outil populaire est utilisé pour l'IAC dans l'écosystème DevOps ? [A] Docker [B] Jenkins [C] Terraform.\n- Q19: Quels sont les principes fondamentaux de l'IAC ? [A] Automatisation, provisionnement et supervision [B] Versionnage, déploiement continu et scalabilité [C] Déclaratif, immutabilité et testabilité.\n- Q20: Qu'est-ce que Terraform ? [A] Un outil pour gérer l'infrastructure en utilisant du code [B] Langage web [C] Déployer apps.\n- Q21: Quel est le langage utilisé pour écrire les fichiers de configuration Terraform ? [A] YAML [B] JSON [C] HCL (HashiCorp Configuration Language).\n- Q22: Comment Terraform automatise-t-il la gestion de l'infrastructure ? [A] Grâce à des commandes en ligne pour déployer les ressources spécifiées dans les fichiers de configuration [B] Scripts shell [C] En utilisant des plugins pour gérer les ressources dans différents fournisseurs cloud.\n- Q23 (p.4): Quelle est la commande Terraform utilisée pour initialiser un projet ? [A] terraform plan [B] terraform apply [C] terraform init.\n- Q24 (p.4): Comment vérifiez-vous les changements planifiés par Terraform avant de les exécuter ? [A] terraform plan [B] terraform apply [C] terraform destroy.",
        "Énoncés exacts (INSAT RT5, Janvier 2025) : Questions 13 et 16 à 24 sur l'IaC et Terraform.",
        "الأسئلة الحقيقية من امتحان جانفي 2025 (13 و 16 حتّى 24) حول IaC و Terraform."
      ]),
      hint: X(["Note on Q22: Terraform uses BOTH CLI commands (`init/plan/apply`, [A]) and Provider plugins ([C]); in the course QCM key, [A] is the primary highlighted answer, and knowing both mechanisms is great for written answers.", "Note sur Q22 : Terraform utilise la CLI ([A]) et des plugins providers ([C]) ; [A] est la réponse retenue sur la copie.", "ملاحظة على سؤال 22: Terraform يستعمل أوامر CLI (A) وإضافات Providers (C)، والجواب A هو المختار في الورقة."]),
      official: false,
      solution: {
        blocks: [
          LI([
            ["Q13 -> [A]: Managing infrastructure programmatically.", "Q13 -> [A] : Gérer l'infrastructure de manière programmable.", "سؤال 13: الجواب A."],
            ["Q16 -> [B]: Concept for managing infrastructure using code.", "Q16 -> [B] : Gérer l'infrastructure en utilisant du code.", "سؤال 16: الجواب B."],
            ["Q17 -> [A]: Repeatability, traceability and collaboration.", "Q17 -> [A] : Répétabilité, traçabilité et collaboration.", "سؤال 17: الجواب A."],
            ["Q18 -> [C]: Terraform.", "Q18 -> [C] : Terraform.", "سؤال 18: الجواب C."],
            ["Q19 -> [C]: Declarative, immutability and testability.", "Q19 -> [C] : Déclaratif, immutabilité et testabilité.", "سؤال 19: الجواب C."],
            ["Q20 -> [A]: A tool to manage infrastructure using code.", "Q20 -> [A] : Un outil pour gérer l'infrastructure en utilisant du code.", "سؤال 20: الجواب A."],
            ["Q21 -> [C]: HCL (HashiCorp Configuration Language).", "Q21 -> [C] : HCL.", "سؤال 21: الجواب C."],
            ["Q22 -> [A] (CLI deploying resources from config files; note [C] provider plugins are also how Terraform talks to each cloud).", "Q22 -> [A] (via commandes CLI sur les fichiers de config ; les plugins [C] assurent l'interface multi-cloud).", "سؤال 22: الجواب A."],
            ["Q23 -> [C]: `terraform init`.", "Q23 -> [C] : `terraform init`.", "سؤال 23: الجواب C."],
            ["Q24 -> [A]: `terraform plan`.", "Q24 -> [A] : `terraform plan`.", "سؤال 24: الجواب A."]
          ])
        ]
      }
    }
  ]);

  /* ---------- p07 Exam 2024 & 2025 Ansible ---------- */
  pg("p07", ["Exams 2024 (Q31-Q32) & 2025 (Q1-Q2): Ansible", "Examens 2024 (Q31-Q32) et 2025 (Q1-Q2) : Ansible", "امتحانات 2024 و 2025: أسئلة Ansible"], [
    {
      t: "exercise",
      title: X(["Exams 2024 (Q31-Q32) & 2025 (Q1-Q2): Ansible", "Examens 2024 (Q31-Q32) et 2025 (Q1-Q2) : Ansible", "امتحانات 2024 و 2025: Ansible"]),
      source: "Examen DevOps RT5 (Saloua Ben Yahia) · Janvier 2024 (p.5) & Janvier 2025 (p.1)",
      points: "0.5 pt / question",
      scan: "assets/img/exams/devops/exam2025_p1.webp",
      scanCaption: X(["Original scan of Exam DevOps Janvier 2025, page 1 (Questions 1 and 2 at bottom).", "Scan original de l'examen DevOps Janvier 2025, page 1 (Questions 1 et 2).", "صورة أصلية من امتحان جانفي 2025، الصفحة 1."]),
      statement: X([
        "Exact statements (French original, INSAT RT5 Janvier 2024 Q31-Q32 & Janvier 2025 Q1-Q2):\n- Q1 (2025) / Q31 (2024): Qu'est-ce qu'Ansible ? [A] Un outil de gestion de configuration [B] Un outil de déploiement d'application [C] Un outil de surveillance de serveurs [D] Un langage de programmation.\n- Q2 (2025) / Q32 (2024): Quel est l'avantage d'utiliser Ansible en tant qu'outil de déploiement d'application ? [A] Il permet de déployer une application sur plusieurs serveurs en même temps [B] Il permet de déployer une application sans nécessiter de dépendances supplémentaires sur les serveurs [C] Il permet de déployer une application de manière plus rapide qu'avec d'autres outils [D] Il permet de déployer une application en utilisant une interface graphique conviviale.",
        "Énoncés exacts (INSAT RT5, Janvier 2024 et Janvier 2025) : Questions 1 et 2 sur Ansible.",
        "الأسئلة الحقيقية من امتحانات 2024 و 2025 حول Ansible."
      ]),
      hint: X(["These exact two questions opened Exam 2025 after appearing at the end of Exam 2024!", "Ces deux questions exactes ont ouvert l'examen 2025 après avoir figuré à la fin de 2024 !", "نفس السؤالين تعاودو حرفيا في 2024 و 2025!"]),
      official: false,
      solution: {
        blocks: [
          LI([
            ["Q1 (2025) / Q31 (2024) -> [A]: Configuration management tool (Ansible can also deploy apps, but its canonical category is configuration management).", "Q1 / Q31 -> [A] : Un outil de gestion de configuration.", "سؤال 1: الجواب A (أداة لتسيير الإعدادات)."],
            ["Q2 (2025) / Q32 (2024) -> [B]: Agentless — deploys without requiring extra dependencies/agents installed on target servers (note [A] parallel deployment is also true of Ansible, but [B] is its unique architectural advantage over Puppet/Chef).", "Q2 / Q32 -> [B] : Sans nécessiter de dépendances supplémentaires sur les serveurs (architecture sans agent, avantage clé face à Puppet/Chef).", "سؤال 2: الجواب B (بلا برامج ولا Agents زايدة على السيرفرات)."]
          ])
        ]
      }
    }
  ]);
})();
