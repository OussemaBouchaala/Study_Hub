/* devops m6: GitOps (ArgoCD) and Observability (Prometheus & Grafana) */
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
  var pg = function (id, sub, blocks) { SHContent.page("devops.m6." + id, { subtitle: X(sub), blocks: blocks }); };

  /* ---------- p01 story ---------- */
  pg("p01", ["Stopping secret production edits with GitOps and seeing everything with Prometheus", "Stopper les modifications manuelles avec GitOps et tout voir avec Prometheus", "كيفاش نمنعو التبديل اليدوي في الإنتاج بـ GitOps ونراقبو الكل بـ Prometheus"], [
    { t: "hero", src: "assets/img/gen/devops/m6_hero.webp", title: X(["GitOps (ArgoCD) and Observability", "GitOps (ArgoCD) et Observabilité", "منهجية GitOps و ArgoCD والمراقبة"]), text: X(["Git is the single source of truth; ArgoCD reconciles the cluster by pull; Prometheus and Grafana close the feedback loop.", "Git est l'unique source de vérité ; ArgoCD réconcilie le cluster en mode pull ; Prometheus et Grafana ferment la boucle.", "مستودع Git هو مصدر الحقيقة الوحيد، و ArgoCD يسحب التغييرات، و Prometheus و Grafana يراقبو كل شي."]) },
    { t: "comic", panels: [
      { who: "youssef", say: X(["Dr. Karim, someone ran `kubectl edit` directly in production to debug a bug and forgot to commit it to Git! Now nobody knows why staging behaves differently from prod.", "Dr. Karim, quelqu'un a lancé `kubectl edit` directement en production sans commiter dans Git ! Personne ne comprend pourquoi la pré-prod diffère de la prod.", "دكتور كريم، واحد بدّل الإنتاج باليد بـ kubectl edit وما سجّلوش في Git! توّا ما عادش نعرفو علاش الإنتاج مختلف على الاختبار."]) },
      { who: "karim", say: X(["Two problems at once: manual cluster access (security risk!) and silent configuration drift. GitOps eliminates both.", "Deux problèmes à la fois : accès manuel au cluster (risque sécurité !) et dérive silencieuse. GitOps élimine les deux.", "زوز مشاكل مع بعضهم: دخول يدوي للإنتاج (خطر أمني) وانحراف مخبّي. منهجية GitOps تقضي على الزوز."]) },
      { who: "youssef", say: X(["How does ArgoCD prevent manual edits from surviving?", "Comment ArgoCD empêche-t-il les éditions manuelles de survivre ?", "كيفاش ArgoCD يمنع التعديلات اليدوية باش ما تقعدش؟"]) },
      { who: "karim", say: X(["ArgoCD runs INSIDE the cluster and pulls the desired YAML from Git. With `selfHeal: true`, if anyone runs `kubectl delete` or `kubectl edit`, ArgoCD marks it OutOfSync and immediately restores Git's state!", "ArgoCD tourne DANS le cluster et tire l'état désiré depuis Git. Avec `selfHeal: true`, toute modification manuelle est détectée et annulée immédiatement !", "أداة ArgoCD تخدم داخل الكلاستر وتسحب الحالة من Git. مع selfHeal، أي تغيير يدوي يتصلّح تلقائيا ويرجع كيف ما في Git!"]) },
      { who: "youssef", say: X(["And if someone pushes a broken Docker image tag to Git?", "Et si quelqu'un pousse un tag d'image Docker cassé dans Git ?", "وكان شكون يبعث اسم صورة Docker غالط لـ Git؟"]) },
      { who: "karim", say: X(["Then ArgoCD shows Synced (cluster matches Git!) but Health = Degraded (ErrImagePull). And Prometheus + Alertmanager fire an alert within 2 minutes so you can roll back immediately!", "Alors ArgoCD affiche Synced (conforme à Git !) mais Health = Degraded (ErrImagePull). Et Prometheus + Alertmanager déclenchent une alerte pour revenir en arrière aussitôt !", "وقتها ArgoCD يورّي Synced (مطابق لـ Git) أمّا Health = Degraded، و Prometheus يبعث تنبيه فورا باش نرجعو للنسخة السليمة!"]) }
    ] },
    C("exam", ["Exam 2025 heavyweight: 8 direct questions + TP4 defense!", "Poids lourd de l'examen 2025 : 8 questions directes + soutenance TP4 !", "موضوع ثقيل في امتحان 2025: 8 أسئلة مباشرة زائد TP4!"], ["Exam 2025 Questions 27 to 34 tested GitOps definition, Git as source of truth, Observability's role, ArgoCD, GitOps security (no direct prod access for devs), IaC continuity, Pull Request collaboration, and GitOps pipelines!", "Les questions 27 à 34 de l'examen 2025 portaient toutes sur GitOps, ArgoCD et l'observabilité !", "الأسئلة 27 حتّى 34 في امتحان 2025 كانت الكل على GitOps و ArgoCD والمراقبة!"])
  ]);

  /* ---------- p02 GitOps & ArgoCD ---------- */
  pg("p02", ["Pull-based CD, Single Source of Truth, Drift self-healing, and Sync vs Health", "CD en mode pull, source de vérité, auto-réparation et Sync vs Health", "مبادئ GitOps و ArgoCD: السحب، الإصلاح الذاتي، و Sync مقابل Health"], [
    H(["1. The 5 GitOps principles", "1. Les 5 principes GitOps", "1. مبادئ GitOps الخمسة"]),
    P(["<dfn data-g=\"gitops\">GitOps</dfn> is an operational model for deploying and managing infrastructure and Kubernetes applications **through Git**, built on IaC. Unlike classic push-based CI (where Jenkins holds production cluster credentials and runs `kubectl apply`), GitOps is **pull-based**:", "<dfn data-g=\"gitops\">GitOps</dfn> est une approche de déploiement et de gestion des infrastructures via **Git**, s'appuyant sur l'IaC. Contrairement au mode push classique, GitOps fonctionne en **mode pull** :", "منهجية <dfn data-g=\"gitops\">GitOps</dfn> هي نشر وتسيير البنية التحتية والتطبيقات عبر Git بالاعتماد على IaC، وتخدم بمبدأ السحب Pull عوض الدفع Push:"]),
    LI([
      ["Single Source of Truth: the entire desired state (manifests structured with Kustomize or Helm) is declared in Git.", "Source de vérité unique : tout l'état désiré (Kustomize ou Helm) est déclaré dans Git.", "مصدر حقيقة وحيد: الحالة المطلوبة الكل مكتوبة في Git."],
      ["Pull-based CD (Security!): <dfn data-g=\"argocd\">ArgoCD</dfn> runs inside the cluster and pulls from Git — developers and CI servers **no longer need direct access/credentials to production**!", "CD en mode pull (Sécurité !) : <dfn data-g=\"argocd\">ArgoCD</dfn> dans le cluster tire depuis Git — plus besoin de donner un accès prod à chaque développeur !", "نشر بالسحب (أمان عالي): أداة <dfn data-g=\"argocd\">ArgoCD</dfn> داخل الكلاستر تسحب من Git، والمبرمجين ما عادش يستحقّو دخول مباشر للإنتاج."],
      ["Drift detection & Self-healing: manual edits (`kubectl edit`/`delete`) are detected (`OutOfSync`) and reverted automatically when `selfHeal: true`.", "Détection de dérive et auto-réparation (`selfHeal: true`) : tout écart manuel est annulé.", "كشف الانحراف والإصلاح الذاتي: أي تبديل يدوي يرجّعو ArgoCD كيف ما في Git."],
      ["Visibility & collaboration via Pull Requests: every production change is reviewed, audited and traced in Git.", "Collaboration et audit via Pull Requests : chaque changement est visible et audité.", "التعاون والتدقيق عبر Pull Requests: كل تغيير في الإنتاج موثّق ومراجع."],
      ["Instant Rollback & History: revert a Git commit or roll back to a previous revision in ArgoCD.", "Rollback et historique : retour rapide à une révision stable antérieure.", "رجوع سريع للخلف <bdi dir=\"ltr\">(rollback)</bdi> وتاريخ كامل للنسخ."]
    ]),
    SL("assets/img/cours/devops/tp4/p001_1.webp", "TP4 GitOps, ArgoCD & Observabilité · Page 1", ["TP4 p.1: GitOps principles — Single Source of Truth, Pull-based CD, Drift detection, Sync vs Health.", "TP4 p.1 : Principes GitOps — Source de vérité, mode pull, dérive, Sync vs Health.", "الأشغال التطبيقية 4 الصفحة 1: مبادئ GitOps و ArgoCD."]),
    SV('<svg viewBox="0 0 580 165" xmlns="http://www.w3.org/2000/svg"><g font-size="11" fill="currentColor"><rect x="10" y="45" width="115" height="68" rx="6" fill="#0072B222" stroke="#0072B2"/><text x="20" y="72" font-weight="bold">Dev + PR</text><text x="20" y="92">git push</text><rect x="165" y="45" width="135" height="68" rx="6" fill="#E69F0022" stroke="#E69F00"/><text x="178" y="70" font-weight="bold">Git Repo</text><text x="178" y="88">Source of Truth</text><text x="178" y="104">(Helm/Kustomize)</text><rect x="345" y="14" width="225" height="136" rx="8" fill="#009E7311" stroke="#009E73" stroke-dasharray="6,3"/><text x="360" y="34" font-weight="bold">Kubernetes Cluster</text><rect x="360" y="48" width="90" height="72" rx="6" fill="#B5651D22" stroke="#B5651D"/><text x="372" y="74" font-weight="bold">ArgoCD</text><text x="366" y="94">pull + heal</text><rect x="472" y="48" width="84" height="72" rx="6" fill="#009E7322" stroke="#009E73"/><text x="486" y="74" font-weight="bold">Pods</text><text x="480" y="94">live state</text></g><g stroke="#B5651D" stroke-width="2" fill="none"><path class="flow" d="M125 79 L165 79"/><path class="flow" d="M360 79 L300 79"/><path class="flow" d="M450 84 L472 84"/></g></svg>', ["Pull-based GitOps: ArgoCD lives inside the cluster and pulls from Git (arrow points right-to-left for pull).", "GitOps en mode pull : ArgoCD à l'intérieur du cluster tire depuis Git.", "نموذج السحب في GitOps: أداة ArgoCD داخل الكلاستر تسحب من Git."]),
    H(["2. Sync Status vs Health Status (Top Exam Trap!)", "2. Sync Status vs Health Status (Piège classique !)", "2. الفرق بين حالة Sync وحالة Health"]),
    TB(
      [["Scenario", "Scénario", "السيناريو"], ["Sync Status (vs Git)", "État Sync (vs Git)", "حالة المزامنة Sync"], ["Health Status (Live Pods)", "État Health (Pods réels)", "حالة الصحّة Health"]],
      [
        [["Everything normal", "Tout est normal", "كل شي عادي"], ["Synced", "Synced", "متزامن Synced"], ["Healthy", "Healthy", "سليم Healthy"]],
        [["Someone pushed a non-existent Docker image tag to Git", "Mauvais tag d'image poussé dans Git (`ErrImagePull`)", "إرسال اسم صورة غالط في Git"], ["Synced (cluster matches Git!)", "Synced (conforme à Git !)", "متزامن Synced (مطابق لـ Git)"], ["Degraded (Pods cannot start!)", "Degraded (Pods en erreur !)", "متدهور Degraded"]],
        [["Someone ran `kubectl scale` manually (auto-heal off)", "Modification manuelle sur le cluster (`selfHeal` off)", "تعديل يدوي في الكلاستر <bdi dir=\"ltr\">(cluster)</bdi>"], ["OutOfSync (differs from Git)", "OutOfSync (diffère de Git)", "غير متزامن OutOfSync"], ["Healthy (Pods still run)", "Healthy (les Pods tournent)", "سليم Healthy"]]
      ],
      ["Sync compares cluster vs Git; Health checks whether Pods actually work!", "Sync compare le cluster à Git ; Health vérifie si les Pods fonctionnent réellement !", "حالة Sync تقارن مع Git، وحالة Health تفحص هل الـ Pods شغّالين بالصح!"]
    ),
    C("intuition", ["Sync = 'did we obey Git?'; Health = 'is the patient alive?'", "Sync = « a-t-on obéi à Git ? » ; Health = « le patient est-il en vie ? »", "حالة Sync معناها هل طبّقنا Git، وحالة Health معناها هل التطبيق حيّ يخدم"], ["If Git tells ArgoCD to deploy `myapp:typo-999`, ArgoCD obeys faithfully (Synced!), yet the Pod crashes in `ImagePullBackOff` (Degraded!).", "Si Git demande `myapp:typo-999`, ArgoCD obéit (Synced !), mais le Pod échoue en `ImagePullBackOff` (Degraded !).", "كان Git يطلب صورة غالطة، ArgoCD يطبّقها (Synced)، أمّا الـ Pod ما يخدمش (Degraded)."]),
    C("example", ["Worked example: manual rollback in ArgoCD disables auto-sync", "Exemple : un rollback manuel dans ArgoCD désactive l'auto-sync", "مثال: الرجوع اليدوي في ArgoCD يوقّف المزامنة التلقائية"], ["When you click Rollback in ArgoCD's History tab to return to revision 2 while Git still has broken revision 3, ArgoCD automatically disables `auto-sync` — otherwise it would immediately re-apply broken revision 3! Fix Git (revert the commit), then re-enable auto-sync.", "Un rollback manuel dans ArgoCD désactive l'auto-sync, sinon ArgoCD ré-appliquerait aussitôt le mauvais commit Git ! Il faut corriger Git puis réactiver l'auto-sync.", "كي تعمل Rollback يدوي في ArgoCD، هو يوقّف المزامنة التلقائية باش ما يرجّعش الغلطة من Git؛ صلّح Git وبعد عاود فعّلها."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["What is the main difference between GitOps and traditional DevOps (Exam 2025 Q28)?", "Quelle est la principale différence entre GitOps et DevOps traditionnel (Examen 2025 Q28) ?", "شنوّة الفرق الرئيسي بين GitOps والديفوبس التقليدي؟"],
        o: [["GitOps relies on Git as the single source of truth for system state", "GitOps repose sur Git comme source de vérité pour l'état des systèmes", "يعتمد GitOps على Git كمصدر وحيد للحقيقة لحالة الأنظمة"], ["GitOps forbids CI", "GitOps interdit la CI", "يمنع التكامل المستمر"], ["GitOps uses no automation", "GitOps n'utilise aucune automatisation", "بلا أتمتة"]],
        a: 0, w: [OK, ["GitOps works together with CI.", "GitOps complète la CI.", "يكمّل الـ CI."], ["GitOps is highly automated.", "Très automatisé.", "مؤتمت بالكامل."]],
        e: ["Exam 2025 Q28 exact answer: b).", "Examen 2025 Q28 : b).", "امتحان 2025 السؤال 28: الجواب b."] },
      { q: ["A bad Docker image tag pushed to Git causes `ErrImagePull`. What does ArgoCD show?", "Un mauvais tag d'image dans Git provoque `ErrImagePull`. Qu'affiche ArgoCD ?", "اسم صورة غالط في Git يعمل ErrImagePull. شنوّة يورّي ArgoCD؟"],
        o: [["Synced / Degraded", "Synced / Degraded", "الحالة Synced و Degraded"], ["OutOfSync / Healthy", "OutOfSync / Healthy", "الحالة OutOfSync و Healthy"], ["Synced / Healthy", "Synced / Healthy", "الحالة Synced و Healthy"]],
        a: 0, w: [OK, ["Cluster matches Git, so it is Synced, and Pods failed.", "Le cluster suit Git donc Synced, et les Pods échouent.", "الكلاستر مطابق لـ Git أمّا الـ Pods طايحين."], ["Pods are failing, not Healthy.", "Les Pods sont en erreur.", "الـ Pods موش سالمين."]],
        e: ["Classic TP4 Scenario 3 trap.", "Piège classique du scénario 3 du TP4.", "فخّ معروف في السيناريو 3 متاع TP4."] },
      { tf: true, q: ["GitOps improves deployment security by removing the need for every developer to have direct access to production tools.", "GitOps améliore la sécurité en supprimant le besoin pour chaque développeur d'accéder directement aux outils de production.", "منهجية GitOps تقوّي الأمان خاطر ما عادش كل مبرمج يستحق دخول مباشر لأدوات الإنتاج."],
        e: ["True: Exam 2025 Q31 exact answer a).", "Vrai : Examen 2025 Q31 réponse a).", "صحيح: امتحان 2025 السؤال 31."] }
    ])
  ]);

  /* ---------- p03 Observability ---------- */
  pg("p03", ["Closing the feedback loop with Prometheus, Grafana, PromQL and Alerting", "Fermer la boucle avec Prometheus, Grafana, PromQL et Alertmanager", "المراقبة مع Prometheus و Grafana و PromQL والتنبيهات"], [
    H(["1. Why GitOps needs Observability", "1. Pourquoi GitOps a besoin de l'observabilité", "1. علاش GitOps يستحق المراقبة Observability"]),
    P(["Automating deployments makes shipping faster — which also means a bad change can propagate faster! **Observability** helps engineers **understand and monitor the real live state of applications and infrastructure** through three pillars: **Metrics** (Prometheus), **Logs** (Fluentd/ELK), and **Traces**.", "Automatiser accélère les livraisons mais peut aussi propager une anomalie plus vite. L'**observabilité** aide à **comprendre et surveiller l'état réel des applications et infrastructures** via Métriques (Prometheus), Logs et Traces.", "الأتمتة تسرّع النشر أمّا تنجّم تنشر غلطة بسرعة زادة! المراقبة Observability تعاونّا نفهمو ونراقبو الحالة الحقيقية للتطبيقات والبنية التحتية عبر المؤشّرات والسجلات والتتبّع."]),
    SL("assets/img/cours/devops/tp4/p003_1.webp", "TP4 GitOps, ArgoCD & Observabilité · Page 3", ["TP4 p.3: Part B — Observability of the GitOps pipeline and workloads using kube-prometheus-stack.", "TP4 p.3 : Partie B — Observabilité avec Prometheus et Grafana.", "الأشغال التطبيقية 4 الصفحة 3: المراقبة بـ Prometheus و Grafana."]),
    H(["2. Prometheus + ServiceMonitor + Grafana + Alertmanager", "2. Prometheus + ServiceMonitor + Grafana + Alertmanager", "2. سلسلة المراقبة: Prometheus و Grafana و Alertmanager"]),
    SV('<svg viewBox="0 0 580 155" xmlns="http://www.w3.org/2000/svg"><g font-size="11" fill="currentColor"><rect x="10" y="20" width="145" height="48" rx="6" fill="#0072B222" stroke="#0072B2"/><text x="20" y="42" font-weight="bold">ArgoCD /metrics</text><text x="20" y="58">argocd_app_info</text><rect x="10" y="86" width="145" height="48" rx="6" fill="#0072B222" stroke="#0072B2"/><text x="20" y="108" font-weight="bold">K8s / App Pods</text><text x="20" y="124">CPU, RAM, restarts</text><rect x="205" y="42" width="150" height="72" rx="8" fill="#B5651D22" stroke="#B5651D"/><text x="235" y="66" font-weight="bold">Prometheus</text><text x="218" y="85">Scrapes via</text><text x="218" y="103">ServiceMonitor</text><rect x="405" y="18" width="160" height="48" rx="6" fill="#009E7322" stroke="#009E73"/><text x="430" y="40" font-weight="bold">Grafana</text><text x="418" y="57">PromQL dashboards</text><rect x="405" y="88" width="160" height="48" rx="6" fill="#D55E0022" stroke="#D55E00"/><text x="425" y="110" font-weight="bold">Alertmanager</text><text x="416" y="127">Firing -> Normal</text></g><g stroke="#B5651D" stroke-width="2" fill="none"><path class="flow" d="M205 60 L155 44"/><path class="flow" d="M205 95 L155 110"/><path class="flow" d="M355 62 L405 42"/><path class="flow" d="M355 95 L405 112"/></g></svg>', ["Observability chain: Prometheus pulls (scrapes) metrics, Grafana visualizes via PromQL, Alertmanager notifies.", "Chaîne d'observabilité : Prometheus collecte (scrape) les métriques, Grafana visualise en PromQL, Alertmanager alerte.", "سلسلة المراقبة: Prometheus يجمع المؤشّرات، Grafana يعرضها بـ PromQL، و Alertmanager يبعث التنبيهات."]),
    LI([
      ["<dfn data-g=\"prometheus\">Prometheus</dfn>: time-series monitoring engine that **scrapes** HTTP `/metrics` endpoints periodically (configured in Kubernetes via `ServiceMonitor` / `PodMonitor`).", "<dfn data-g=\"prometheus\">Prometheus</dfn> : collecte (scrape) périodiquement les endpoints `/metrics` via `ServiceMonitor`.", "أداة <dfn data-g=\"prometheus\">Prometheus</dfn> تجمع المؤشّرات بصفة دورية عبر ServiceMonitor."],
      ["Key metrics in TP4: `argocd_app_info` (sync & health state), `argocd_app_sync_total` (sync counter), `kube-state-metrics` (desired vs available pods), container CPU/RAM and pod restarts.", "Métriques clés TP4 : `argocd_app_info`, `argocd_app_sync_total`, `kube-state-metrics` (pods désirés/disponibles), CPU/RAM et restarts.", "أهم المؤشّرات: حالة تطبيقات ArgoCD، عدد النسخ المتوفّرة، استهلاك المعالج والذاكرة وإعادة التشغيل."],
      ["PromQL & Grafana: **PromQL** is Prometheus's query language; **Grafana** turns PromQL queries into visual dashboards.", "PromQL et Grafana : **PromQL** interroge Prometheus ; **Grafana** crée les tableaux de bord visuels.", "لغة PromQL للاستعلام عن المؤشّرات، و Grafana للوحات العرض البيانية."],
      ["Alerting: rules fire when an anomaly persists (e.g. ArgoCD app `Degraded` or `OutOfSync` for > 2 minutes, or Pod stuck in `ImagePullBackOff` / `CrashLoopBackOff`).", "Alerting : alerte si une app reste `Degraded` / `OutOfSync` > 2 min ou Pod bloqué en `CrashLoopBackOff`.", "التنبيهات تشعل كي يبقى التطبيق في حالة خطأ أكثر من دقيقتين ولا Pod يطيح باستمرار."]
    ]),
    SL("assets/img/cours/devops/tp4/p004_1.webp", "TP4 GitOps, ArgoCD & Observabilité · Page 4", ["TP4 p.4: Alerting rules for Degraded/OutOfSync > 2 min and ImagePullBackOff/CrashLoopBackOff.", "TP4 p.4 : Règles d'alerte pour Degraded/OutOfSync > 2 min et CrashLoopBackOff.", "الأشغال التطبيقية 4 الصفحة 4: قواعد التنبيه <bdi dir=\"ltr\">(règles d'alerte)</bdi> للأعطاب الحرجة."]),
    C("intuition", ["Counter vs Gauge in Prometheus", "Counter vs Gauge dans Prometheus", "الفرق بين Counter و Gauge في Prometheus"], ["A **Counter** only ever goes UP (like a car odometer: total HTTP requests, total syncs `argocd_app_sync_total`). A **Gauge** goes UP and DOWN (like a speedometer: current CPU %, current active Pods).", "Un **Counter** ne fait que monter (total de requêtes). Une **Gauge** monte et descend (CPU actuel, nombre de Pods actifs).", "الـ Counter ديما يزيد برك (مجموع الطلبات)؛ والـ Gauge يطلع ويهبط (ضغط المعالج ولا عدد الـ Pods توّا)."]),
    C("example", ["Worked example: correlating GitOps + Prometheus + Alert", "Exemple : corrélation GitOps + Prometheus + Alerte", "مثال: الربط بين GitOps و Prometheus والتنبيه"], ["Push a bad image tag in Git -> ArgoCD syncs it (`argocd_app_sync_total` increments) -> Pod enters `ImagePullBackOff` -> `argocd_app_info{health_status=\"Degraded\"}` becomes 1 -> after 2 min Alertmanager transitions to **Firing** -> revert commit in Git -> alert returns to **Normal**.", "Push d'une mauvaise image -> ArgoCD synchronise -> `ImagePullBackOff` -> `argocd_app_info` passe Degraded -> alerte **Firing** après 2 min -> revert Git -> retour à **Normal**.", "تبعث صورة غالطة في Git -> ArgoCD يطبّقها -> الـ Pod يفشل -> بعد دقيقتين التنبيه يشعل -> ترجّع Git -> كل شي يرجع عادي."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["What role does observability play in a GitOps system (Exam 2025 Q29)?", "Quel rôle joue l'observabilité dans un système GitOps (Examen 2025 Q29) ?", "شنوّة دور المراقبة Observability في نظام GitOps؟"],
        o: [["It helps understand and monitor the real state of applications and infrastructure", "Elle aide à comprendre et à surveiller l'état réel des applications et infrastructures", "تعاونّا نفهمو ونراقبو الحالة الحقيقية للتطبيقات والبنية التحتية"], ["It replaces automated testing", "Elle remplace les tests automatisés", "تعوّض الاختبارات الآلية"], ["It directly modifies source code", "Elle modifie directement le code source", "تبدّل الكود مباشرة"]],
        a: 0, w: [OK, ["Tests and observability complement each other.", "Tests et observabilité se complètent.", "يكمّلو بعضهم."], ["Observability observes, it does not write code.", "Elle observe sans modifier le code.", "تراقب ما تكتبش كود."]],
        e: ["Exam 2025 Q29 exact answer: b).", "Examen 2025 Q29 : b).", "امتحان 2025 السؤال 29: الجواب b."] },
      { q: ["Which Kubernetes resource tells Prometheus which services to scrape?", "Quelle ressource Kubernetes indique à Prometheus quels services scraper ?", "أما كائن في Kubernetes يقول لـ Prometheus أما خدمات يجمع منها المؤشّرات؟"],
        o: [["ServiceMonitor", "ServiceMonitor", "الكائن ServiceMonitor"], ["Dockerfile", "Dockerfile", "ملف Dockerfile"], ["ConfigMap", "ConfigMap", "الكائن ConfigMap"]],
        a: 0, w: [OK, ["For Docker images.", "Pour Docker.", "متاع Docker."], ["For app config.", "Pour config.", "للإعدادات."]],
        e: ["Prometheus Operator uses ServiceMonitor / PodMonitor.", "Prometheus Operator utilise ServiceMonitor.", "يستعمل ServiceMonitor."] },
      { tf: true, q: ["PromQL is the query language used to query metrics stored in Prometheus.", "PromQL est le langage de requête permettant d'interroger le serveur Prometheus.", "لغة PromQL هي لغة الاستعلام على المؤشّرات في Prometheus."],
        e: ["True.", "Vrai.", "صحيح."] }
    ])
  ]);

  /* ---------- p04 graded QCM ---------- */
  pg("p04", ["Graded QCM on GitOps, ArgoCD, Prometheus and Grafana", "QCM noté sur GitOps, ArgoCD, Prometheus et Grafana", "اختبار مقيّم حول GitOps و ArgoCD والمراقبة"], [
    Q(["Graded QCM: GitOps, ArgoCD and Observability", "QCM noté : GitOps, ArgoCD et Observabilité", "اختبار مقيّم: GitOps و ArgoCD والمراقبة"], [
      { q: ["What is GitOps (Exam 2025 Q27)?", "Qu'est-ce que GitOps (Examen 2025 Q27) ?", "شنوّة GitOps؟"],
        o: [["An approach to deploying and managing infrastructure via Git", "Une approche de déploiement et de gestion des infrastructures via Git", "مقاربة لنشر وتسيير البنية التحتية عبر Git"], ["A programming language", "Un langage de programmation", "لغة برمجة"], ["An Agile meeting format", "Une réunion Agile", "اجتماع أجايل"]],
        a: 0, w: [OK, ["Not a language.", "Pas un langage.", "موش لغة."], ["Not a meeting.", "Pas une réunion.", "موش اجتماع."]],
        e: ["Exam 2025 Q27 exact answer: c).", "Examen 2025 Q27 : c).", "امتحان 2025 السؤال 27."] },
      { q: ["Which tool is commonly used to implement GitOps in Kubernetes (Exam 2025 Q30)?", "Quel outil est souvent utilisé pour implémenter GitOps dans Kubernetes ?", "أما أداة تتستعمل لتطبيق GitOps في Kubernetes؟"],
        o: [["Jenkins", "Jenkins", "أداة Jenkins"], ["Argo CD", "Argo CD", "أداة Argo CD"], ["Docker", "Docker", "أداة Docker"]],
        a: 1, w: [["Jenkins is classic push CI.", "Jenkins est CI push.", "هذا CI كلاسيكي."], OK, ["Docker builds containers.", "Docker crée les conteneurs.", "هذا للحاويات."]],
        e: ["Exam 2025 Q30 exact answer: b) Argo CD.", "Examen 2025 Q30 : b) Argo CD.", "امتحان 2025 السؤال 30."] },
      { q: ["Which concept does GitOps rely on to sustain system continuity (Exam 2025 Q32)?", "Quel concept GitOps utilise-t-il pour soutenir la continuité de fonctionnement des systèmes ?", "أما مفهوم يعتمد عليه GitOps لاستمرارية الأنظمة؟"],
        o: [["Infrastructure as Code (IaC)", "Infrastructure as Code (IaC)", "البنية التحتية ككود IaC"], ["REST APIs only", "API REST uniquement", "واجهات REST برك"], ["Manual SSH scripts", "Scripts SSH manuels", "سكريبتات يدوية"]],
        a: 0, w: [OK, ["Not the foundation of GitOps continuity.", "Pas le socle GitOps.", "موش أساس GitOps."], ["Opposite of GitOps.", "Opposé de GitOps.", "عكس GitOps."]],
        e: ["Exam 2025 Q32 exact answer: b) Infrastructure as Code (IaC).", "Examen 2025 Q32 : b) IaC.", "امتحان 2025 السؤال 32."] },
      { q: ["How does GitOps improve team collaboration (Exam 2025 Q33)?", "Comment GitOps améliore-t-il la collaboration au sein d'une équipe ?", "كيفاش GitOps يحسّن التعاون داخل الفريق؟"],
        o: [["By making changes visible and audited through Pull Requests", "En rendant les modifications visibles et auditées à travers des pull requests", "بجعل التغييرات واضحة ومدقّقة عبر Pull Requests"], ["By replacing all team meetings", "En remplaçant toutes les réunions", "بتعويض الاجتماعات"], ["By eliminating documentation", "En supprimant la documentation", "بإلغاء التوثيق"]],
        a: 0, w: [OK, ["Meetings still happen.", "Faux.", "غالط."], ["Git is living documentation.", "Git est la doc.", "Git نفسو توثيق."]],
        e: ["Exam 2025 Q33 exact answer: b).", "Examen 2025 Q33 : b).", "امتحان 2025 السؤال 33."] },
      { q: ["What is a 'GitOps pipeline' (Exam 2025 Q34)?", "Qu'est-ce qu'une « pipeline GitOps » ?", "شنوّة خطّ GitOps؟"],
        o: [["An automated series of steps that pull changes from Git to deploy applications", "Une série d'étapes automatisées qui tirent des modifications de Git pour déployer des applications", "سلسلة خطوات مؤتمتة تسحب التغييرات من Git لنشر التطبيقات"], ["A manual security audit", "Un audit sécurité manuel", "تدقيق يدوي"], ["A database backup", "Une sauvegarde BDD", "نسخ احتياطي"]],
        a: 0, w: [OK, ["Not just an audit.", "Pas un audit.", "موش تدقيق برك."], ["Not a backup.", "Pas une sauvegarde.", "موش نسخ احتياطي."]],
        e: ["Exam 2025 Q34 exact answer: b).", "Examen 2025 Q34 : b).", "امتحان 2025 السؤال 34."] },
      { q: ["What does `selfHeal: true` do in an ArgoCD Application?", "Que fait `selfHeal: true` dans une Application ArgoCD ?", "شنوّة يعمل `selfHeal: true` في ArgoCD؟"],
        o: [["Automatically reverts manual cluster changes back to the Git state", "Annule automatiquement les modifications manuelles pour revenir à l'état Git", "يرجّع أي تعديل يدوي في الكلاستر لحالة Git تلقائيا"], ["Deletes the Git repo", "Supprime le dépôt Git", "يفسخ مستودع Git"], ["Disables Prometheus", "Désactive Prometheus", "يوقّف Prometheus"]],
        a: 0, w: [OK, ["Never modifies Git.", "Ne touche pas Git.", "ما يمسّش Git."], ["Unrelated.", "Sans rapport.", "ما عندوش علاقة."]],
        e: ["Self-healing eliminates configuration drift.", "L'auto-réparation supprime la dérive.", "الإصلاح الذاتي يمنع الانحراف."] },
      { q: ["How does Prometheus collect metrics?", "Comment Prometheus collecte-t-il les métriques ?", "كيفاش Prometheus يجمع المؤشّرات؟"],
        o: [["By periodically scraping HTTP `/metrics` endpoints", "En interrogeant périodiquement (scraping) les endpoints `/metrics`", "بسحب المؤشّرات دوريا من روابط /metrics"], ["By reading emails", "En lisant des e-mails", "بقراءة الإيميلات"], ["Only manually via UI", "Manuellement via interface", "يدويا برك"]],
        a: 0, w: [OK, ["False.", "Faux.", "غالط."], ["Fully automated.", "Automatisé.", "مؤتمت بالكامل."]],
        e: ["Prometheus uses a pull/scrape model.", "Prometheus utilise le scraping (pull).", "يستعمل آلية الـ Scraping."] },
      { q: ["What is Grafana's primary role in an observability stack?", "Quelle est l'utilité principale de Grafana ?", "شنوّة الدور الرئيسي لـ Grafana؟"],
        o: [["Visualizing metrics and building interactive dashboards", "Visualisation des données et création de tableaux de bord", "عرض المؤشّرات وبناء لوحات قيادة تفاعلية"], ["Orchestrating containers", "Orchestrer les conteneurs", "تنسيق الحاويات"], ["Building Java JARs", "Compiler des JAR", "تجميع ملفات JAR"]],
        a: 0, w: [OK, ["That is Kubernetes.", "C'est Kubernetes.", "هذا Kubernetes."], ["That is Maven.", "C'est Maven.", "هذا Maven."]],
        e: ["Prometheus stores/queries; Grafana visualizes.", "Prometheus collecte/stocke ; Grafana visualise.", "أداة Grafana للعرض البياني."] },
      { tf: false, q: ["In GitOps, the external CI server must hold cluster admin credentials to run `kubectl apply` in production.", "En GitOps, le serveur CI externe doit détenir les clés admin du cluster pour lancer `kubectl apply`.", "في GitOps، خادم CI الخارجي لازم يكون عندو مفاتيح الإدارة باش يشغّل kubectl apply في الإنتاج."],
        e: ["False: that is push-based CD. GitOps is pull-based via ArgoCD inside the cluster.", "Faux : c'est le mode push. GitOps est en mode pull via ArgoCD.", "غلط: هذاك نموذج الدفع Push، أمّا GitOps يخدم بالسحب من داخل الكلاستر."] },
      { tf: true, q: ["`argocd_app_info` exposes both the Sync status and Health status of ArgoCD applications to Prometheus.", "`argocd_app_info` expose à Prometheus les états Sync et Health des applications ArgoCD.", "المؤشّر `argocd_app_info` يعطي لـ Prometheus حالة Sync وحالة Health متاع التطبيقات."],
        e: ["True: TP4 Part B key metric.", "Vrai : métrique clé de la Partie B du TP4.", "صحيح: مؤشّر أساسي في TP4."] }
    ], true)
  ]);

  /* ---------- p05 Exam 2025 GitOps & Observability ---------- */
  pg("p05", ["Exam DevOps Janvier 2025: GitOps, ArgoCD & Observability (Q27-Q34)", "Examen DevOps Janvier 2025 : GitOps, ArgoCD et Observabilité (Q27-Q34)", "امتحان جانفي 2025: 8 أسئلة حول GitOps و ArgoCD والمراقبة"], [
    {
      t: "exercise",
      title: X(["Exam 2025 (Q27-Q34): GitOps, ArgoCD & Observability", "Examen 2025 (Q27-Q34) : GitOps, ArgoCD et Observabilité", "امتحان 2025 (الأسئلة 27-34): GitOps و ArgoCD والمراقبة"]),
      source: "Examen DevOps RT5 (Saloua Ben Yahia) · Janvier 2025 (p.4-5)",
      points: "0.5 pt / question",
      scan: "assets/img/exams/devops/exam2025_p4.webp",
      scanCaption: X(["Original scan of Exam DevOps Janvier 2025, page 4 (Questions 23 to 31; Q32-Q34 on p.5).", "Scan original de l'examen DevOps Janvier 2025, page 4 (Questions 23 à 31 ; Q32-Q34 p.5).", "صورة أصلية من امتحان جانفي 2025، الصفحة 4."]),
      statement: X([
        "Exact statements (French original, INSAT RT5 Janvier 2025):\n- Q27: Qu'est-ce que GitOps ? a) Méthode agile b) Solution de gestion de versions c) Une approche de déploiement et de gestion des infrastructures via Git d) Langage.\n- Q28: Principale différence entre GitOps et pratiques DevOps traditionnelles ? a) Seulement open-source b) GitOps repose sur Git comme source de vérité pour l'état des systèmes c) DevOps sans automatisation d) Pas de CI.\n- Q29: Quel rôle joue l'observabilité dans un système GitOps ? a) Modifier directement l'état b) Elle aide à comprendre et à surveiller l'état réel des applications et des infrastructures c) Remplace tests d) Aucun.\n- Q30: Quel outil est souvent utilisé pour implémenter des stratégies GitOps dans Kubernetes ? a) Jenkins b) Argo CD c) GitLab d) Docker.\n- Q31: Comment GitOps favorise-t-il la sécurité des déploiements ? a) En supprimant le besoin de chaque développeur d'accéder aux outils de production b) Restreignant SSH c) Cryptant données d) Dépôts privés uniquement.\n- Q32 (p.5): Quel concept GitOps utilise-t-il pour soutenir la continuité de fonctionnement des systèmes ? a) Microservices b) Infrastructure as Code (IaC) c) Conteneurisation d) API RESTful.\n- Q33 (p.5): Comment GitOps peut-il améliorer la collaboration au sein d'une équipe ? a) Même env prod b) En rendant les modifications visibles et auditées à travers des pull requests c) Réduisant doc d) Remplaçant réunions.\n- Q34 (p.5): Qu'est-ce qu'une « pipeline GitOps » ? a) Modèle microservices b) Une série d'étapes automatisées qui tirent des modifications de Git pour déployer des applications c) Audit sécurité d) Aucune.",
        "Énoncés exacts (INSAT RT5, Janvier 2025) : Questions 27 à 34 sur GitOps, ArgoCD et l'observabilité.",
        "الأسئلة الحقيقية من امتحان جانفي 2025 (27 حتّى 34) حول GitOps و ArgoCD والمراقبة."
      ]),
      hint: X(["Every answer ties back to the 5 GitOps principles: Git = source of truth, pull-based via ArgoCD, IaC foundation, PR auditability, and observability.", "Chaque réponse correspond directement aux 5 principes GitOps vus dans le TP4.", "كل جواب مربوط مباشرة بمبادئ GitOps الخمسة اللي شفناها في TP4."]),
      official: false,
      solution: {
        blocks: [
          LI([
            ["Q27 -> c) Approach to deploying and managing infrastructure via Git.", "Q27 -> c) Approche de déploiement et de gestion des infrastructures via Git.", "سؤال 27: الجواب c."],
            ["Q28 -> b) Relies on Git as the single source of truth for system state.", "Q28 -> b) Repose sur Git comme source de vérité.", "سؤال 28: الجواب b."],
            ["Q29 -> b) Helps understand and monitor the real state of apps and infrastructure.", "Q29 -> b) Aide à comprendre et surveiller l'état réel.", "سؤال 29: الجواب b."],
            ["Q30 -> b) Argo CD.", "Q30 -> b) Argo CD.", "سؤال 30: الجواب b."],
            ["Q31 -> a) Removes the need for every developer to have direct access to production tools.", "Q31 -> a) Supprime le besoin d'accès direct en production.", "سؤال 31: الجواب a."],
            ["Q32 -> b) Infrastructure as Code (IaC).", "Q32 -> b) Infrastructure as Code (IaC).", "سؤال 32: الجواب b."],
            ["Q33 -> b) Makes changes visible and audited through pull requests.", "Q33 -> b) Modifications visibles et auditées via pull requests.", "سؤال 33: الجواب b."],
            ["Q34 -> b) Automated series of steps pulling changes from Git to deploy applications.", "Q34 -> b) Étapes automatisées qui tirent les modifications de Git.", "سؤال 34: الجواب b."]
          ])
        ]
      }
    }
  ]);

  /* ---------- p06 TP4 GitOps & Observability ---------- */
  pg("p06", ["Walkthrough of INSAT TP4: the 5 live ArgoCD + Prometheus/Grafana scenarios", "Corrigé guidé du TP4 INSAT : les 5 scénarios ArgoCD + Prometheus/Grafana", "شرح الأشغال التطبيقية 4: السيناريوهات الخمسة متاع ArgoCD و Prometheus"], [
    {
      t: "exercise",
      title: X(["TP4: GitOps with ArgoCD and Observability with Prometheus & Grafana", "TP4 : GitOps avec ArgoCD et Observabilité avec Prometheus et Grafana", "الأشغال التطبيقية 4: GitOps مع ArgoCD والمراقبة مع Prometheus و Grafana"]),
      source: "TP4 DevOps · GitOps, ArgoCD et Observabilité pour le Continuous Deployment (INSAT RT5)",
      points: "Lab defense (25% Arch, 30% ArgoCD, 30% Prom/Grafana, 15% Eng)",
      statement: X([
        "Prepare and explain the 5 live demo scenarios of TP4:\n1) Automated CD from Git (change replicas or image tag).\n2) Drift detection & self-healing (`kubectl delete deployment` or `kubectl edit`).\n3) Sync Status vs Health Status (push a non-existent image tag).\n4) History & Rollback (and its effect on auto-sync).\n5) Correlation GitOps + Prometheus/Grafana metrics + Alerting (Firing -> Normal).",
        "Préparer et expliquer les 5 scénarios de démonstration du TP4 : CD automatisé, dérive + selfHeal, Sync vs Health, historique + rollback, et corrélation Prometheus/Grafana + alerte.",
        "تحضير وشرح السيناريوهات الخمسة في TP4: النشر التلقائي، الانحراف والإصلاح الذاتي، Sync مقابل Health، الرجوع للخلف، والمراقبة والتنبيهات."
      ]),
      hint: X(["Deploy `kube-prometheus-stack` via ArgoCD itself (App-of-Apps pattern) and expose `argocd-metrics` via a `ServiceMonitor`.", "Déploie `kube-prometheus-stack` via ArgoCD (App-of-Apps) et ajoute les `ServiceMonitor`.", "انشر حزمة Prometheus عبر ArgoCD واستعمل ServiceMonitor لقراءة المؤشّرات."]),
      official: false,
      solution: {
        blocks: [
          CODE("yaml", "apiVersion: argoproj.io/v1alpha1\nkind: Application\nmetadata:\n  name: demo-app\n  namespace: argocd\nspec:\n  source:\n    repoURL: https://github.com/team/k8s-manifests.git\n    path: overlays/prod\n  destination:\n    server: https://kubernetes.default.svc\n    namespace: prod\n  syncPolicy:\n    automated:\n      prune: true\n      selfHeal: true", ["ArgoCD Application manifest with automated sync, prune and selfHeal", "Manifeste Application ArgoCD avec sync automatique, prune et selfHeal", "ملف تطبيق ArgoCD مع المزامنة والإصلاح الذاتي"]),
          LI([
            ["Scenario 1 (Automated CD): edit `replicas: 4` in Git -> commit & push -> ArgoCD detects new commit and scales cluster automatically.", "Scénario 1 : modifier `replicas: 4` dans Git -> ArgoCD met à jour le cluster sans action manuelle.", "السيناريو 1: تبديل العدد في Git يخلي ArgoCD يحدّث الكلاستر تلقائيا."],
            ["Scenario 2 (Drift + Self-heal): run `kubectl delete deployment demo-app` -> ArgoCD flags `OutOfSync` and recreates it within seconds.", "Scénario 2 : `kubectl delete deployment` -> ArgoCD détecte `OutOfSync` et recrée l'objet.", "السيناريو 2: تفسخ باليد -> ArgoCD يرجّعو في ثواني."],
            ["Scenario 3 (Sync vs Health): commit `image: myapp:does-not-exist` -> `Synced` (matches Git) + `Degraded` (`ErrImagePull`).", "Scénario 3 : image inexistante -> `Synced` + `Degraded` (`ErrImagePull`).", "السيناريو 3: صورة غير موجودة تعطي Synced و Degraded."],
            ["Scenario 4 (Rollback): rollback in History tab (disables auto-sync so Git does not overwrite it) -> then revert Git commit and re-enable auto-sync.", "Scénario 4 : rollback dans History (désactive auto-sync) -> corriger Git puis réactiver.", "السيناريو 4: الرجوع من التاريخ يوقّف auto-sync حتّى تصلّح Git."],
            ["Scenario 5 (Observability): watch `argocd_app_info`, `argocd_app_sync_total` and pod restarts on Grafana; alert fires after 2 min of Degraded and returns to Normal after Git fix.", "Scénario 5 : observer `argocd_app_info` et l'alerte passer à Firing puis Normal après correction Git.", "السيناريو 5: متابعة المؤشّرات في Grafana والتنبيه يشعل ويرجع عادي بعد الإصلاح."]
          ])
        ]
      }
    }
  ]);
})();
