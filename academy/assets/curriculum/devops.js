/* DevOps (RT5, INSAT) - Saloua Ben Yahia - exam 2027-01-12 */
(function () {
  function T(en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; }
  function P(id, type, min, en, fr, aeb) { return { id: id, type: type, min: min, title: T(en, fr, aeb) }; }
  SHCurriculum.subject({
    id: "devops", code: "DVO", accent: "#B5651D", exam: "2027-01-12", teacher: "Saloua Ben Yahia",
    photo: "assets/img/gen/devops/hero.webp",
    title: T("DevOps", "DevOps", "ثقافة وممارسات الديفوبس"),
    summary: T(
      "From zero to exam: DevOps culture (CAMS, CALMS, DORA, SRE), Git and CI/CD pipelines (Jenkins, GitHub Actions, GitLab CI, SonarQube), Docker containers and Compose, Kubernetes orchestration and Helm, deployment strategies (Recreate, Rolling, Blue-Green, Canary, A/B, Shadow), Infrastructure as Code (declarative vs imperative, idempotence, Terraform, Ansible), GitOps with ArgoCD and observability with Prometheus and Grafana. Past exams 2024 and 2025 solved step by step.",
      "De zéro à l'examen : culture DevOps (CAMS, CALMS, DORA, SRE), Git et pipelines CI/CD (Jenkins, GitHub Actions, GitLab CI, SonarQube), conteneurs Docker et Compose, orchestration Kubernetes et Helm, stratégies de déploiement (Recreate, Rolling, Blue-Green, Canary, A/B, Shadow), Infrastructure as Code (déclaratif vs impératif, idempotence, Terraform, Ansible), GitOps avec ArgoCD et observabilité avec Prometheus et Grafana. Examens 2024 et 2025 corrigés pas à pas.",
      "من الصفر للامتحان: ثقافة <bdi dir=\"ltr\">(DevOps)</bdi> ونموذج <bdi dir=\"ltr\">(CAMS)</bdi> ومؤشّرات <bdi dir=\"ltr\">(DORA)</bdi>، خطوط <bdi dir=\"ltr\">(CI/CD)</bdi> و <bdi dir=\"ltr\">(SonarQube)</bdi>، الحاويات مع <bdi dir=\"ltr\">(Docker)</bdi>، تنسيق <bdi dir=\"ltr\">(Kubernetes)</bdi>، استراتيجيات النشر، البنية التحتية ككود <bdi dir=\"ltr\">(IaC)</bdi> مع التصرّيحي مقابل الأمري والـ <bdi dir=\"ltr\">(Idempotence)</bdi> و <bdi dir=\"ltr\">(Terraform)</bdi> و <bdi dir=\"ltr\">(Ansible)</bdi>، و <bdi dir=\"ltr\">(GitOps)</bdi> مع <bdi dir=\"ltr\">(ArgoCD)</bdi> والمراقبة مع <bdi dir=\"ltr\">(Prometheus)</bdi> و <bdi dir=\"ltr\">(Grafana)</bdi>. امتحانات 2024 و 2025 محلولة خطوة بخطوة."),
    modules: [
      { id: "m0", title: T("DevOps culture, CAMS and SRE", "Culture DevOps, CAMS et SRE", "ثقافة الديفوبس و <bdi dir=\"ltr\">(CAMS)</bdi> و <bdi dir=\"ltr\">(SRE)</bdi>"), pages: [
        P("p01", "story", 6, "The Wall of Confusion", "Le mur de la confusion", "حيط الحيرة بين التطوير والتشغيل"),
        P("p02", "lesson", 12, "Why DevOps exists: traditional release vs DevOps", "Pourquoi DevOps existe : livraison classique vs DevOps", "علاش ظهر <bdi dir=\"ltr\">(DevOps)</bdi>: النشر التقليدي مقابل <bdi dir=\"ltr\">(DevOps)</bdi>"),
        P("p03", "lesson", 14, "The CAMS / CALMS model and DORA metrics", "Le modèle CAMS / CALMS et les métriques DORA", "نموذج <bdi dir=\"ltr\">(CAMS / CALMS)</bdi> ومؤشّرات <bdi dir=\"ltr\">(DORA)</bdi>"),
        P("p04", "lesson", 12, "DevOps Engineer vs SRE: speed and reliability", "Ingénieur DevOps vs SRE : vitesse et fiabilité", "مهندس <bdi dir=\"ltr\">(DevOps)</bdi> مقابل <bdi dir=\"ltr\">(SRE)</bdi>: السرعة والموثوقية"),
        P("p05", "quiz", 12, "QCM: DevOps culture, CAMS and SRE", "QCM : culture DevOps, CAMS et SRE", "أسئلة اختيار: ثقافة الديفوبس و <bdi dir=\"ltr\">(CAMS)</bdi>"),
        P("p06", "exam", 15, "Exams 2024 & 2025: DevOps culture, roles and DORA", "Examens 2024 et 2025 : culture DevOps, rôles et DORA", "امتحانات 2024 و 2025: ثقافة الديفوبس والأدوار")
      ] },
      { id: "m1", title: T("Git, CI/CD pipelines and code quality", "Git, pipelines CI/CD et qualité du code", "التكامل والتسليم المستمر <bdi dir=\"ltr\">(CI/CD)</bdi> وجودة الكود"), pages: [
        P("p01", "story", 6, "Friday 5 PM manual deployment", "Le déploiement manuel du vendredi à 17 h", "نشر يدوي نهار الجمعة مع الخمسة"),
        P("p02", "lesson", 12, "Git and GitHub workflows in DevOps", "Flux Git et GitHub en DevOps", "العمل بـ <bdi dir=\"ltr\">(Git)</bdi> و <bdi dir=\"ltr\">(GitHub)</bdi> في الديفوبس"),
        P("p03", "lesson", 14, "CI, Continuous Delivery and Continuous Deployment", "CI, livraison continue et déploiement continu", "التكامل المستمر، التسليم المستمر والنشر المستمر"),
        P("p04", "lesson", 14, "CI/CD tools: Jenkins, GitHub Actions, GitLab CI and SonarQube", "Outils CI/CD : Jenkins, GitHub Actions, GitLab CI et SonarQube", "أدوات <bdi dir=\"ltr\">(CI/CD)</bdi> و <bdi dir=\"ltr\">(SonarQube)</bdi>"),
        P("p05", "quiz", 12, "QCM: Git, CI/CD and SonarQube", "QCM : Git, CI/CD et SonarQube", "أسئلة اختيار: <bdi dir=\"ltr\">(Git)</bdi> و <bdi dir=\"ltr\">(CI/CD)</bdi> و <bdi dir=\"ltr\">(SonarQube)</bdi>"),
        P("p06", "exam", 18, "Exam 2024: CI/CD and artifacts", "Examen 2024 : CI/CD et artefacts", "امتحان 2024: <bdi dir=\"ltr\">(CI/CD)</bdi> والـ <bdi dir=\"ltr\">(Artifacts)</bdi>"),
        P("p07", "exam", 18, "Exam 2025: CD, SonarQube and CI/CD tools", "Examen 2025 : CD, SonarQube et outils CI/CD", "امتحان 2025: النشر المستمر و <bdi dir=\"ltr\">(SonarQube)</bdi> وأدوات <bdi dir=\"ltr\">(CI/CD)</bdi>")
      ] },
      { id: "m2", title: T("Containers and Docker", "Conteneurs et Docker", "الحاويات و <bdi dir=\"ltr\">(Docker)</bdi>"), pages: [
        P("p01", "story", 6, "It works on my machine!", "Ça marche sur ma machine !", "تخدم على حاسوبي وما تخدمش في السيرفر!"),
        P("p02", "lesson", 14, "Containers vs Virtual Machines: namespaces and cgroups", "Conteneurs vs machines virtuelles : namespaces et cgroups", "الحاويات مقابل الآلات الافتراضية: <bdi dir=\"ltr\">(Namespaces)</bdi> و <bdi dir=\"ltr\">(Cgroups)</bdi>"),
        P("p03", "lesson", 14, "Docker images, layers, Dockerfile and registries", "Images Docker, couches, Dockerfile et registres", "صور <bdi dir=\"ltr\">(Docker)</bdi> والطبقات و <bdi dir=\"ltr\">(Dockerfile)</bdi>"),
        P("p04", "lesson", 14, "Docker Compose, networking, volumes and security", "Docker Compose, réseau, volumes et sécurité", "تطبيقات متعددة الحاويات بـ <bdi dir=\"ltr\">(Docker Compose)</bdi> والأمن"),
        P("p05", "quiz", 12, "QCM: Containers and Docker", "QCM : conteneurs et Docker", "أسئلة اختيار: الحاويات و <bdi dir=\"ltr\">(Docker)</bdi>"),
        P("p06", "exam", 10, "Exam 2024: Docker vs Virtual Machines", "Examen 2024 : Docker vs machines virtuelles", "امتحان 2024: <bdi dir=\"ltr\">(Docker)</bdi> مقابل الآلات الافتراضية"),
        P("p07", "td", 20, "TP1 Docker: Spring Boot, MongoDB and Docker Compose", "TP1 Docker : Spring Boot, MongoDB et Docker Compose", "الأشغال التطبيقية 1: <bdi dir=\"ltr\">(Spring Boot)</bdi> و <bdi dir=\"ltr\">(MongoDB)</bdi> مع <bdi dir=\"ltr\">(Docker)</bdi>")
      ] },
      { id: "m3", title: T("Kubernetes orchestration", "Orchestration Kubernetes", "تنسيق الحاويات بـ <bdi dir=\"ltr\">(Kubernetes)</bdi>"), pages: [
        P("p01", "story", 6, "100 containers and a dead server at 2 AM", "100 conteneurs et un serveur en panne à 2 h du matin", "100 حاوية وسيرفر طاح في نصّ الليل"),
        P("p02", "lesson", 14, "Kubernetes architecture: control plane and worker nodes", "Architecture Kubernetes : control plane et worker nodes", "معمارية <bdi dir=\"ltr\">(Kubernetes)</bdi>: العقدة الرئيسية وعقد العمل"),
        P("p03", "lesson", 14, "Pods, ReplicaSets, Deployments and self-healing", "Pods, ReplicaSets, Deployments et auto-réparation", "الـ <bdi dir=\"ltr\">(Pods)</bdi> و <bdi dir=\"ltr\">(Deployments)</bdi> والإصلاح الذاتي"),
        P("p04", "lesson", 14, "Services (ClusterIP, NodePort, LoadBalancer), Ingress and storage", "Services (ClusterIP, NodePort, LoadBalancer), Ingress et stockage", "الخدمات <bdi dir=\"ltr\">(Services)</bdi> و <bdi dir=\"ltr\">(Ingress)</bdi> والتخزين"),
        P("p05", "lesson", 14, "Helm charts, scaling (HPA) and kubectl essentials", "Charts Helm, mise à l'échelle (HPA) et commandes kubectl", "حزم <bdi dir=\"ltr\">(Helm)</bdi> والتوسّع التلقائي <bdi dir=\"ltr\">(HPA)</bdi>"),
        P("p06", "lab", 12, "Lab: Kubernetes ReplicaSet, self-healing and HPA simulator", "Lab : simulateur ReplicaSet, auto-réparation et HPA", "مخبر: محاكي الإصلاح الذاتي والتوسّع في <bdi dir=\"ltr\">(Kubernetes)</bdi>"),
        P("p07", "quiz", 12, "QCM: Kubernetes and Helm", "QCM : Kubernetes et Helm", "أسئلة اختيار: <bdi dir=\"ltr\">(Kubernetes)</bdi> و <bdi dir=\"ltr\">(Helm)</bdi>"),
        P("p08", "exam", 18, "Exams 2024 & 2025: Kubernetes and Helm", "Examens 2024 et 2025 : Kubernetes et Helm", "امتحانات 2024 و 2025: <bdi dir=\"ltr\">(Kubernetes)</bdi> و <bdi dir=\"ltr\">(Helm)</bdi>"),
        P("p09", "td", 20, "TP2 Kubernetes: deploy, scale, expose and update Node.js", "TP2 Kubernetes : déployer, scaler, exposer et mettre à jour Node.js", "الأشغال التطبيقية 2: نشر وتوسيع وتحديث تطبيق على <bdi dir=\"ltr\">(Kubernetes)</bdi>")
      ] },
      { id: "m4", title: T("Deployment strategies", "Stratégies de déploiement", "استراتيجيات النشر"), pages: [
        P("p01", "story", 6, "Shipping v2 during the Eid peak", "Livrer la v2 pendant le pic de l'Aïd", "نشر النسخة الجديدة وقت ذروة العيد"),
        P("p02", "lesson", 14, "Recreate and Rolling Update (maxSurge, maxUnavailable)", "Recreate et Rolling Update (maxSurge, maxUnavailable)", "إعادة الإنشاء <bdi dir=\"ltr\">(Recreate)</bdi> والتحديث التدريجي <bdi dir=\"ltr\">(Rolling Update)</bdi>"),
        P("p03", "lesson", 14, "Blue-Green and Canary deployments (plus rollback)", "Déploiements Blue-Green et Canary (et rollback)", "النشر <bdi dir=\"ltr\">(Blue-Green)</bdi> والكناري <bdi dir=\"ltr\">(Canary)</bdi> والرجوع للخلف"),
        P("p04", "lesson", 14, "A/B testing, Shadow, Feature Flags and Istio", "Tests A/B, Shadow, Feature Flags et Istio", "اختبار <bdi dir=\"ltr\">(A/B)</bdi> والظلّ <bdi dir=\"ltr\">(Shadow)</bdi> و <bdi dir=\"ltr\">(Istio)</bdi>"),
        P("p05", "lab", 12, "Lab: Deployment strategies and error-rate rollback simulator", "Lab : simulateur de stratégies de déploiement et rollback", "مخبر: محاكي استراتيجيات النشر والرجوع التلقائي"),
        P("p06", "quiz", 12, "QCM: Deployment strategies", "QCM : stratégies de déploiement", "أسئلة اختيار: استراتيجيات النشر"),
        P("p07", "exam", 15, "Exam 2025: Canary, Blue-Green and Rollback", "Examen 2025 : Canary, Blue-Green et Rollback", "امتحان 2025: الكناري و <bdi dir=\"ltr\">(Blue-Green)</bdi> والـ <bdi dir=\"ltr\">(Rollback)</bdi>")
      ] },
      { id: "m5", title: T("Infrastructure as Code: declarative, idempotence, Terraform and Ansible", "Infrastructure as Code : déclaratif, idempotence, Terraform et Ansible", "البنية التحتية ككود <bdi dir=\"ltr\">(IaC)</bdi>: <bdi dir=\"ltr\">(Terraform)</bdi> و <bdi dir=\"ltr\">(Ansible)</bdi>"), pages: [
        P("p01", "story", 6, "Rebuilding 30 servers after an outage", "Reconstruire 30 serveurs après une panne", "إعادة بناء 30 سيرفر بعد عطب كبير"),
        P("p02", "lesson", 16, "Why IaC? Configuration drift, Declarative vs Imperative and Idempotence", "Pourquoi l'IaC ? Dérive, Déclaratif vs Impératif et Idempotence", "علاش <bdi dir=\"ltr\">(IaC)</bdi>؟ الانحراف، التصرّيحي مقابل الأمري والـ <bdi dir=\"ltr\">(Idempotence)</bdi>"),
        P("p03", "lesson", 14, "Provisioning with Terraform (HCL, State, workflow) and CloudFormation", "Provisionnement avec Terraform (HCL, State, flux) et CloudFormation", "توفير البنية مع <bdi dir=\"ltr\">(Terraform)</bdi> و <bdi dir=\"ltr\">(CloudFormation)</bdi>"),
        P("p04", "lesson", 14, "Configuration management with Ansible (SSH/WinRM, Playbooks, Vault)", "Gestion de configuration avec Ansible (SSH/WinRM, Playbooks, Vault)", "تسيير الإعدادات مع <bdi dir=\"ltr\">(Ansible)</bdi> و <bdi dir=\"ltr\">(Playbooks)</bdi> و <bdi dir=\"ltr\">(Vault)</bdi>"),
        P("p05", "quiz", 12, "QCM: IaC, Declarative, Idempotence, Terraform and Ansible", "QCM : IaC, Déclaratif, Idempotence, Terraform et Ansible", "أسئلة اختيار: <bdi dir=\"ltr\">(IaC)</bdi> و <bdi dir=\"ltr\">(Terraform)</bdi> و <bdi dir=\"ltr\">(Ansible)</bdi>"),
        P("p06", "exam", 18, "Exam 2025: IaC and Terraform", "Examen 2025 : IaC et Terraform", "امتحان 2025: <bdi dir=\"ltr\">(IaC)</bdi> و <bdi dir=\"ltr\">(Terraform)</bdi>"),
        P("p07", "exam", 12, "Exams 2024 & 2025: Ansible", "Examens 2024 et 2025 : Ansible", "امتحانات 2024 و 2025: <bdi dir=\"ltr\">(Ansible)</bdi>")
      ] },
      { id: "m6", title: T("GitOps (ArgoCD) and Observability (Prometheus & Grafana)", "GitOps (ArgoCD) et Observabilité (Prometheus et Grafana)", "الـ <bdi dir=\"ltr\">(GitOps)</bdi> مع <bdi dir=\"ltr\">(ArgoCD)</bdi> والمراقبة مع <bdi dir=\"ltr\">(Prometheus)</bdi>"), pages: [
        P("p01", "story", 6, "Someone ran kubectl edit in production!", "Quelqu'un a lancé kubectl edit en production !", "شكون بدّل الإنتاج باليد بـ <bdi dir=\"ltr\">(kubectl edit)</bdi>؟"),
        P("p02", "lesson", 14, "GitOps principles and ArgoCD (Pull CD, Drift, Sync vs Health)", "Principes GitOps et ArgoCD (Pull CD, dérive, Sync vs Health)", "مبادئ <bdi dir=\"ltr\">(GitOps)</bdi> و <bdi dir=\"ltr\">(ArgoCD)</bdi>: السحب، الانحراف و <bdi dir=\"ltr\">(Sync vs Health)</bdi>"),
        P("p03", "lesson", 14, "Observability: Prometheus, Grafana, PromQL and Alerting", "Observabilité : Prometheus, Grafana, PromQL et alertes", "المراقبة: <bdi dir=\"ltr\">(Prometheus)</bdi> و <bdi dir=\"ltr\">(Grafana)</bdi> و <bdi dir=\"ltr\">(PromQL)</bdi> والتنبيهات"),
        P("p04", "quiz", 12, "QCM: GitOps, ArgoCD and Observability", "QCM : GitOps, ArgoCD et Observabilité", "أسئلة اختيار: <bdi dir=\"ltr\">(GitOps)</bdi> و <bdi dir=\"ltr\">(ArgoCD)</bdi> والمراقبة"),
        P("p05", "exam", 18, "Exam 2025: GitOps, ArgoCD and Observability", "Examen 2025 : GitOps, ArgoCD et Observabilité", "امتحان 2025: <bdi dir=\"ltr\">(GitOps)</bdi> و <bdi dir=\"ltr\">(ArgoCD)</bdi> والمراقبة"),
        P("p06", "td", 20, "TP4: GitOps, ArgoCD and Prometheus/Grafana live scenarios", "TP4 : scénarios GitOps, ArgoCD et Prometheus/Grafana", "الأشغال التطبيقية 4: سيناريوهات <bdi dir=\"ltr\">(ArgoCD)</bdi> و <bdi dir=\"ltr\">(Prometheus)</bdi>")
      ] }
    ]
  });
})();
