/* devops cheat sheet */
(function () {
  var X = function (en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; };
  var B = function (t) { return '<bdi dir="ltr">(' + t + ')</bdi>'; };
  var H = function (en, fr, aeb) { return { t: "h2", text: X(en, fr, aeb) }; };
  var TB = function (head, rows, cap) {
    return { t: "table", head: head.map(function (h) { return X(h[0], h[1], h[2]); }), rows: rows.map(function (r) { return r.map(function (c) { return X(c[0], c[1], c[2]); }); }), caption: cap ? X(cap[0], cap[1], cap[2]) : undefined };
  };
  window.SHCheat = window.SHCheat || {};
  SHCheat.devops = [
    H("Culture, CAMS and DORA", "Culture, CAMS et DORA", "الثقافة ونموذج " + B("CAMS") + " ومؤشّرات " + B("DORA")),
    { t: "list", items: [
      X("**CAMS**: Culture, Automation, Measurement, Sharing. **CALMS** adds **Lean** (small batches, reduce waste).", "**CAMS** : Culture, Automatisation, Mesure, Partage. **CALMS** ajoute **Lean**.", "نموذج " + B("CAMS") + ": الثقافة، الأتمتة، القياس، المشاركة. ونموذج " + B("CALMS") + " يزيد " + B("Lean") + "."),
      X("**4 DORA metrics**: Deployment Frequency, Lead Time for Changes, MTTR (Mean Time To Recovery), Change Failure Rate.", "**4 métriques DORA** : fréquence de déploiement, lead time, MTTR, taux d'échec des changements.", "أربعة مؤشّرات " + B("DORA") + ": تكرار النشر، وقت التغيير، وقت الاسترجاع " + B("MTTR") + "، ونسبة فشل التغييرات."),
      X("**SRE**: prescriptive implementation of DevOps using **SLI** (measured metric), **SLO** (target), and **Error Budget** (100% minus SLO).", "**SRE** : implémentation concrète de DevOps via **SLI**, **SLO** et **budget d'erreur** (100% moins SLO).", "هندسة " + B("SRE") + " تطبّق الديفوبس بـ " + B("SLI") + " و " + B("SLO") + " وميزانية الأخطاء.")
    ] },
    H("CI/CD and Code Quality", "CI/CD et qualité du code", "خطوط " + B("CI/CD") + " وجودة الكود"),
    { t: "list", items: [
      X("**CI** (Continuous Integration): automatic build + tests on every commit. **Continuous Delivery**: always releasable, manual approval. **Continuous Deployment**: automatic push to production.", "**CI** : build et tests automatiques à chaque commit. **Livraison continue** : toujours prêt, validation manuelle. **Déploiement continu** : mise en production automatique.", "التكامل المستمر " + B("CI") + " يبني ويجرّب بعد كل " + B("commit") + "؛ التسليم المستمر بموافقة يدوية؛ النشر المستمر أوتوماتيكي للإنتاج."),
      X("**Jenkins**: huge plugin ecosystem, pipelines in `Jenkinsfile`. **GitHub Actions**: YAML workflows in `.github/workflows/`. **GitLab CI**: `.gitlab-ci.yml`, built-in pipeline visualization.", "**Jenkins** : vaste écosystème de plugins, `Jenkinsfile`. **GitHub Actions** : workflows YAML. **GitLab CI** : visualisation intégrée des pipelines.", "أداة " + B("Jenkins") + " غنيّة بالـ " + B("Plugins") + " وتستعمل " + B("Jenkinsfile") + "؛ و " + B("GitHub Actions") + " بملفات " + B("YAML") + "؛ و " + B("GitLab CI") + " تعرض الـ " + B("Pipelines") + " بوضوح."),
      X("**SonarQube**: **static analysis** (SAST) of source code to detect bugs, vulnerabilities and compliance defects.", "**SonarQube** : **analyse statique** du code source pour détecter défauts et problèmes de conformité.", "أداة " + B("SonarQube") + " تعمل تحليل ثابت " + B("Static Analysis") + " باش تلقى العيوب ومشاكل المطابقة في الكود.")
    ] },
    H("Docker essentials", "Essentiel Docker", "أساسيات " + B("Docker")),
    { t: "list", items: [
      X("**VM vs Container**: VM uses a hypervisor + full guest OS (heavy, slow boot); container shares the **host OS kernel** via Linux **namespaces** (isolation) and **cgroups** (resource limits).", "**VM vs Conteneur** : la VM utilise un hyperviseur et un OS invité ; le conteneur partage le **noyau hôte** via **namespaces** et **cgroups**.", "الآلة الافتراضية فيها " + B("Hypervisor") + " ونظام ضيف كامل؛ الحاوية تشارك نواة المضيف بـ " + B("Namespaces") + " و " + B("Cgroups") + "."),
      X("Commands: `docker build -t img:1.0 .`, `docker run -d -p 8090:80 --name web nginx` (`HOST:CONTAINER`), `docker ps -a`, `docker exec -it web bash`, `docker logs web`, `docker compose up -d` / `down`.", "Commandes : `docker build -t img:1.0 .`, `docker run -d -p 8090:80 --name web nginx` (`HÔTE:CONTENEUR`), `docker ps -a`, `docker exec -it web bash`, `docker logs web`, `docker compose up -d` / `down`.", "أوامر مهمّة: " + B("docker build") + "، " + B("docker run -p HOST:CONTAINER") + "، " + B("docker exec -it") + "، و " + B("docker compose up -d") + ".")
    ] },
    H("Kubernetes and Helm", "Kubernetes et Helm", "منسّق الحاويات " + B("Kubernetes") + " و " + B("Helm")),
    { t: "list", items: [
      X("**Master (Control Plane)**: `kube-apiserver` (entry point), `etcd` (key-value cluster state), `kube-scheduler` (places Pods on nodes), `kube-controller-manager` (reconciles desired state).", "**Master (Control Plane)** : `kube-apiserver` (entrée), `etcd` (état du cluster), `kube-scheduler` (placement), `kube-controller-manager` (réconciliation).", "العقدة الرئيسية فيها: " + B("API Server") + "، " + B("etcd") + "، " + B("Scheduler") + "، و " + B("Controller Manager") + "."),
      X("**Worker Node**: `kubelet` (agent managing containers on the node), container runtime (`containerd`/Docker), `kube-proxy` (networking).", "**Worker Node** : `kubelet` (agent local), runtime de conteneurs, `kube-proxy` (réseau).", "عقدة العمل فيها: " + B("kubelet") + "، مشغّل الحاويات، و " + B("kube-proxy") + "."),
      X("**Services**: `ClusterIP` (internal only), `NodePort` (static port 30000-32767 on every node), `LoadBalancer` (external cloud IP). **Helm**: Kubernetes package manager, main chart file `Chart.yaml` + `values.yaml`.", "**Services** : `ClusterIP` (interne), `NodePort` (port statique sur chaque nœud), `LoadBalancer` (IP externe). **Helm** : gestionnaire de paquets, fichier principal `Chart.yaml` + `values.yaml`.", "الخدمات: " + B("ClusterIP") + " داخلي، " + B("NodePort") + " على بورت العقدة، و " + B("LoadBalancer") + " خارجي. ومدير الحزم " + B("Helm") + " ملفّو الرئيسي " + B("Chart.yaml") + ".")
    ] },
    H("Deployment strategies", "Stratégies de déploiement", "استراتيجيات النشر"),
    TB(
      [["Strategy", "Stratégie", "الاستراتيجية"], ["Downtime", "Coupure", "الانقطاع"], ["Extra cost", "Surcoût", "التكلفة الزايدة"], ["Rollback", "Rollback", "الرجوع"]],
      [
        [["Recreate", "Recreate", "إعادة الإنشاء " + B("Recreate")], ["Yes", "Oui", "نعم"], ["None", "Aucun", "لا شيء"], ["Redeploy", "Redéployer", "إعادة نشر"]],
        [["Rolling Update", "Rolling Update", "تدريجي " + B("Rolling")], ["No", "Non", "لا"], ["Low", "Faible", "ضعيفة"], ["Gradual (rollout undo)", "Progressif", "تدريجي"]],
        [["Blue-Green", "Blue-Green", "أزرق-أخضر " + B("Blue-Green")], ["No", "Non", "لا"], ["Double (2x)", "Double (2x)", "مضاعفة 2x"], ["Instant switch", "Instantané", "فوري"]],
        [["Canary", "Canary", "كناري " + B("Canary")], ["No", "Non", "لا"], ["Low", "Faible", "ضعيفة"], ["Fast (shift %)", "Rapide", "سريع"]],
        [["A/B Testing", "Test A/B", "اختبار " + B("A/B")], ["No", "Non", "لا"], ["Low", "Faible", "ضعيفة"], ["Feature flag off", "Désactiver flag", "إغلاق الميزة"]],
        [["Shadow", "Shadow", "الظلّ " + B("Shadow")], ["No", "Non", "لا"], ["High (2x traffic)", "Élevé", "عالية"], ["No user impact", "Aucun impact", "بلا تأثير"]]
      ],
      ["Comparison of the 6 deployment strategies", "Comparaison des 6 stratégies de déploiement", "مقارنة استراتيجيات النشر الستّة"]
    ),
    H("IaC: Declarative, Idempotence, Terraform & Ansible", "IaC : Déclaratif, Idempotence, Terraform et Ansible", "البنية ككود " + B("IaC") + ": " + B("Terraform") + " و " + B("Ansible")),
    { t: "list", items: [
      X("**Declarative** = describe WHAT desired end state you want (reproducible, idempotent, drift-detectable). **Imperative** = describe HOW step by step (order-dependent).", "**Déclaratif** = décrire QUOI (état final, idempotent). **Impératif** = décrire COMMENT étape par étape.", "التصرّيحي يصف شنوّة تحبّ توصلّو (قابل للتكرار و " + B("Idempotent") + ")، والأمري يصف الخطوات بالترتيب."),
      X("**Terraform** (HashiCorp, **HCL**, agentless, provisioning): `terraform init` (plugins), `terraform plan` (preview diff vs **state**), `terraform apply` (provision), `terraform destroy`.", "**Terraform** (HashiCorp, **HCL**, sans agent, provisionnement) : `init`, `plan` (aperçu vs **state**), `apply`, `destroy`.", "أداة " + B("Terraform") + " تبني البنية بلغة " + B("HCL") + " وبأوامر " + B("init -> plan -> apply -> destroy") + "."),
      X("**Ansible** (Red Hat, **YAML**, **agentless** via SSH/WinRM, configuration management & app deploy): Inventory + Playbooks + Modules + Roles + **Vault** (secrets) + **Galaxy** (sharing).", "**Ansible** (**YAML**, **sans agent** via SSH/WinRM, gestion de configuration) : Inventaire, Playbooks, Modules, **Vault**, **Galaxy**.", "أداة " + B("Ansible") + " تسيّر الإعدادات بلا " + B("Agent") + " عبر " + B("SSH/WinRM") + " وتستعمل " + B("Playbooks") + " و " + B("Vault") + ".")
    ] },
    H("GitOps (ArgoCD) and Observability", "GitOps (ArgoCD) et Observabilité", "الـ " + B("GitOps") + " و " + B("ArgoCD") + " والمراقبة"),
    { t: "list", items: [
      X("**GitOps**: Git = Single Source of Truth; **pull-based CD** (ArgoCD inside cluster pulls from Git, no cluster credentials in CI); **selfHeal** reverts manual drift.", "**GitOps** : Git = source de vérité ; CD en mode **pull** (ArgoCD dans le cluster) ; **selfHeal** corrige la dérive.", "في " + B("GitOps") + " يكون " + B("Git") + " مصدر الحقيقة الوحيد، و " + B("ArgoCD") + " يسحب من داخل الكلاستر ويصلّح الانحراف تلقائيا."),
      X("**Sync vs Health**: `Synced` / `OutOfSync` compares cluster vs Git; `Healthy` / `Degraded` checks live pods. A bad image tag in Git gives **Synced + Degraded**.", "**Sync vs Health** : `Synced`/`OutOfSync` compare le cluster à Git ; `Healthy`/`Degraded` vérifie les pods réels. Une mauvaise image dans Git donne **Synced + Degraded**.", "حالة " + B("Sync") + " تقارن الكلاستر بـ " + B("Git") + "، وحالة " + B("Health") + " تقيس صحّة الـ " + B("Pods") + " الحقيقية."),
      X("**Observability**: **Prometheus** scrapes `/metrics` via `ServiceMonitor`, queried with **PromQL**; **Grafana** visualizes dashboards; **Alertmanager** fires alerts (e.g. Degraded > 2m or `ImagePullBackOff`).", "**Observabilité** : **Prometheus** collecte `/metrics` via `ServiceMonitor` (requêtes **PromQL**) ; **Grafana** affiche les tableaux de bord ; **Alertmanager** déclenche les alertes.", "المراقبة: " + B("Prometheus") + " يجمع المؤشّرات بـ " + B("ServiceMonitor") + " و " + B("PromQL") + "، و " + B("Grafana") + " يعرض اللوحات والتنبيهات.")
    ] }
  ];
})();
