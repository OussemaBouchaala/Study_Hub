/* Techniques d'apprentissage avancees (RT5 Option IVA, INSAT) - Dorsaf Sebai - exam 2027-01-11 */
(function () {
  function T(en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; }
  function P(id, type, min, en, fr, aeb) { return { id: id, type: type, min: min, title: T(en, fr, aeb) }; }
  SHCurriculum.subject({
    id: "apprentissage", code: "TAA", accent: "#6A994E", exam: "2027-01-11", teacher: "Dorsaf Sebai",
    photo: "assets/img/gen/apprentissage/hero.webp",
    title: T("Advanced Learning Techniques", "Techniques d'apprentissage avancées", "تقنيات التعلّم المتقدّمة"),
    summary: T(
      "From image compression to deep generative codecs: lossless and lossy compression (JPEG, JPEG 2000, HEVC, VVC), R-D metrics, neural networks and backpropagation, Gaussian and KL divergence, CNNs (hyperparameters, Softmax vs Sigmoid, transfer learning), Autoencoders and VAEs, semantic variable-rate compression (YOTO, SIVP 2022), deep correlation style features, 3D depth compression, U-Net and Attention U-Net. Includes the 2026 exam solved step by step.",
      "De la compression d'images aux codecs profonds : compression sans et avec perte (JPEG, JPEG 2000, HEVC, VVC), métriques R-D, réseaux de neurones et rétropropagation, loi normale et divergence KL, CNN (hyperparamètres, Softmax vs Sigmoid, transfer learning), Autoencodeurs et VAE, compression sémantique à débit variable (YOTO, SIVP 2022), classification de style par corrélations profondes, compression 3D et cartes de profondeur, U-Net et Attention U-Net. Inclut l'examen 2026 corrigé.",
      "من ضغط الصور <bdi dir=\"ltr\">(compression d'images)</bdi> للـ <bdi dir=\"ltr\">(Deep Learning)</bdi> : الضغط بلا خسارة <bdi dir=\"ltr\">(compression sans perte)</bdi> وبالخسارة <bdi dir=\"ltr\">(JPEG, JPEG 2000, HEVC, VVC)</bdi>، مقاييس الجودة <bdi dir=\"ltr\">(métriques R-D)</bdi>، الشبكات العصبية <bdi dir=\"ltr\">(réseaux de neurones)</bdi>، التوزيع الطبيعي <bdi dir=\"ltr\">(loi normale)</bdi> و <bdi dir=\"ltr\">(KL Divergence)</bdi>، شبكات <bdi dir=\"ltr\">(CNN)</bdi>، الـ <bdi dir=\"ltr\">(Autoencoders)</bdi> و <bdi dir=\"ltr\">(VAE)</bdi>، الضغط الدلالي متغيّر الصبيب <bdi dir=\"ltr\">(YOTO, SIVP 2022)</bdi>، تصنيف الستايل، ضغط الفيديو ثلاثي الأبعاد <bdi dir=\"ltr\">(compression 3D)</bdi>، و <bdi dir=\"ltr\">(U-Net)</bdi>. مع إصلاح امتحان 2026 كامل."),
    modules: [
      { id: "m0", title: T("Compression Foundations & Metrics", "Fondements de la compression et métriques", "أساسيات الضغط ومقاييس الجودة"), pages: [
        P("p01", "story", 6, "Why compress images and videos?", "Pourquoi compresser images et vidéos ?", "علاش نضغطو الصور والفيديوهات؟"),
        P("p02", "lesson", 14, "Redundancies, lossless (RLE, DPCM) and lossy coding", "Redondances, codage sans perte (RLE, DPCM) et avec perte", "التكرار، الضغط بلا خسارة <bdi dir=\"ltr\">(RLE, DPCM)</bdi> وبالخسارة"),
        P("p03", "lesson", 16, "JPEG (DCT, quantization, zigzag) and JPEG 2000 (DWT)", "JPEG (DCT, quantification, zigzag) et JPEG 2000 (DWT)", "معيار <bdi dir=\"ltr\">(JPEG)</bdi> ومعيار <bdi dir=\"ltr\">(JPEG 2000)</bdi>"),
        P("p04", "lesson", 14, "Video standards (H.264, HEVC, VVC) and R-D metrics", "Normes vidéo (H.264, HEVC, VVC) et métriques R-D", "معايير الفيديو ومقاييس الصبيب والتشويه"),
        P("p05", "quiz", 12, "QCM: Compression foundations", "QCM : Fondements de la compression", "أسئلة اختيار: أساسيات الضغط"),
        P("p06", "exam", 20, "Exam 2026, Questions 1-3: JPEG limits, Starfish and AIoT", "Examen 2026, Questions 1-3 : limites JPEG, Starfish et AIoT", "امتحان 2026، الأسئلة 1-3: حدود <bdi dir=\"ltr\">(JPEG)</bdi> و <bdi dir=\"ltr\">(Starfish)</bdi> و <bdi dir=\"ltr\">(AIoT)</bdi>")] },
      { id: "m1", title: T("Deep Learning & Probability Foundations", "Fondations Deep Learning et probabilités", "أساسيات التعلّم العميق والاحتمالات"), pages: [
        P("p01", "story", 6, "From hand-crafted transforms to neural networks", "Des transformées manuelles aux réseaux de neurones", "من التحويلات اليدوية للشبكات العصبية"),
        P("p02", "lesson", 14, "AI vs ML vs DL, ANN, weights, biases and activations", "IA vs ML vs DL, ANN, poids, biais et activations", "الشبكات العصبية: الأوزان، الانحياز ودوال التفعيل"),
        P("p03", "lesson", 16, "Backpropagation, learning rate, batch size and epochs", "Rétropropagation, learning rate, batch size et epochs", "الانتشار الخلفي، خطوة التعلّم، الـ <bdi dir=\"ltr\">(Batch)</bdi> والـ <bdi dir=\"ltr\">(Epoch)</bdi>"),
        P("p04", "lesson", 14, "Normal distribution and Kullback-Leibler divergence", "Distribution normale et divergence de Kullback-Leibler", "التوزيع الطبيعي وتباعد <bdi dir=\"ltr\">(KL)</bdi>"),
        P("p05", "lab", 12, "Lab: Gradient descent, learning rate and activations", "Lab : Descente de gradient, learning rate et activations", "مخبر: نزول التدرّج وخطوة التعلّم ودوال التفعيل"),
        P("p06", "quiz", 12, "QCM: Deep Learning foundations", "QCM : Fondations Deep Learning", "أسئلة اختيار: أساسيات التعلّم العميق")] },
      { id: "m2", title: T("Convolutional Neural Networks (CNN)", "Réseaux de neurones convolutifs (CNN)", "الشبكات العصبية الالتفافية <bdi dir=\"ltr\">(CNN)</bdi>"), pages: [
        P("p01", "story", 6, "Seeing like the visual cortex", "Voir comme le cortex visuel", "كيفاش تشوف الشبكة كيف القشرة البصرية"),
        P("p02", "lesson", 16, "CNN principle: hierarchical features, Conv, ReLU, Pool, FC", "Principe CNN : hiérarchie, Conv, ReLU, Pool, FC", "مبدأ <bdi dir=\"ltr\">(CNN)</bdi>: الالتفاف، التفعيل، التجميع والربط الكامل"),
        P("p03", "lesson", 18, "CNN hyperparameters: output volume size and parameters", "Hyperparamètres CNN : taille de sortie et nombre de paramètres", "معايير <bdi dir=\"ltr\">(CNN)</bdi>: حجم الخرج وعدد الأوزان"),
        P("p04", "lesson", 16, "Softmax vs Sigmoid: multi-class and multi-label losses", "Softmax vs Sigmoid : pertes multi-classes et multi-labels", "الفرق بين <bdi dir=\"ltr\">(Softmax)</bdi> و <bdi dir=\"ltr\">(Sigmoid)</bdi> ودوال الخسارة"),
        P("p05", "lesson", 14, "Transfer learning, pre-trained CNNs and complex tasks", "Transfer learning, CNN pré-entraînés et tâches complexes", "نقل التعلّم والشبكات المدرّبة مسبقا"),
        P("p06", "lab", 12, "Lab: CNN convolution and volume calculator", "Lab : Calculateur de convolution et volumes CNN", "مخبر: حاسبة الالتفاف وأحجام <bdi dir=\"ltr\">(CNN)</bdi>"),
        P("p07", "quiz", 12, "QCM: Convolutional Neural Networks", "QCM : Réseaux de neurones convolutifs", "أسئلة اختيار: الشبكات الالتفافية")] },
      { id: "m3", title: T("Autoencoders, CAE & Variational Autoencoders", "Autoencodeurs, CAE et VAE", "المشفّرات الذاتية <bdi dir=\"ltr\">(AE, CAE, VAE)</bdi>"), pages: [
        P("p01", "story", 6, "Squeezing an image through a neural bottleneck", "Comprimer une image dans un goulot neuronal", "عصر الصورة في عنق الزجاجة العصبي"),
        P("p02", "lesson", 16, "Autoencoder principle, equations and PCA comparison", "Principe des autoencodeurs, équations et comparaison PCA", "مبدأ المشفّر الذاتي والمعادلات ومقارنته بـ <bdi dir=\"ltr\">(PCA)</bdi>"),
        P("p03", "lesson", 14, "Autoencoder taxonomy and Convolutional Autoencoders (CAE)", "Types d'autoencodeurs et Autoencodeurs Convolutifs (CAE)", "أنواع المشفّرات الذاتية <bdi dir=\"ltr\">(autoencodeurs)</bdi> والمشفّر الالتفافي <bdi dir=\"ltr\">(CAE)</bdi>"),
        P("p04", "lesson", 16, "Variational Autoencoders (VAE): latent space and KL loss", "Autoencodeurs variationnels (VAE) : espace latent et perte KL", "المشفّر التغايري <bdi dir=\"ltr\">(VAE)</bdi>: الفضاء الكامن وخسارة <bdi dir=\"ltr\">(KL)</bdi>"),
        P("p05", "lab", 12, "Lab: Rate-Distortion, quantization and VAE KL trade-off", "Lab : Débit-Distorsion, quantification et compromis KL", "مخبر: الصبيب والتشويه وتباعد <bdi dir=\"ltr\">(KL)</bdi>"),
        P("p06", "quiz", 12, "QCM: Autoencoders and VAE", "QCM : Autoencodeurs et VAE", "أسئلة اختيار: المشفّرات الذاتية"),
        P("p07", "td", 20, "Homework (TP): Implementing and evaluating Autoencoders", "Travail à rendre : Implémentation et discussion d'AutoEncodeurs", "العمل التطبيقي: برمجة ومقارنة المشفّرات الذاتية <bdi dir=\"ltr\">(Autoencodeurs)</bdi>")] },
      { id: "m4", title: T("Variable-Rate, Style & 3D Depth Compression", "Débit variable, style et compression 3D", "الصبيب المتغيّر، تصنيف الستايل وضغط 3D"), pages: [
        P("p01", "story", 6, "One neural codec for every bitrate and every style", "Un seul codec neuronal pour tous les débits et styles", "كوديك عصبي واحد لكل الصبيب والستايلات"),
        P("p02", "lesson", 16, "Fixed-rate vs variable-rate compression and YOTO", "Méthodes à débit fixe vs débit variable et YOTO", "الضغط ثابت الصبيب مقابل متغيّر الصبيب و <bdi dir=\"ltr\">(YOTO)</bdi>"),
        P("p03", "lesson", 16, "Semantic compression (SIVP 2022): VGG-16, SI-SSIM and bitwidth", "Compression sémantique (SIVP 2022) : VGG-16, SI-SSIM et bitwidth", "الضغط الدلالي <bdi dir=\"ltr\">(SIVP 2022)</bdi>: <bdi dir=\"ltr\">(SI-SSIM)</bdi> وتعديل الدقّة"),
        P("p04", "lesson", 16, "Image style classification (Gram, LDCF) and WeLDCFNet", "Classification de style (Gram, LDCF) et WeLDCFNet", "تصنيف الستايل بمصفوفة <bdi dir=\"ltr\">(Gram)</bdi> و <bdi dir=\"ltr\">(WeLDCFNet)</bdi>"),
        P("p05", "lesson", 16, "3D video compression, depth maps, DIBR and 3D-HEVC", "Compression vidéo 3D, cartes de profondeur, DIBR et 3D-HEVC", "ضغط الفيديو 3D، خرائط العمق و <bdi dir=\"ltr\">(3D-HEVC)</bdi>"),
        P("p06", "quiz", 12, "QCM: Variable-rate, style and 3D compression", "QCM : Débit variable, style et compression 3D", "أسئلة اختيار: الصبيب المتغيّر والستايل و 3D"),
        P("p07", "exam", 25, "Exam 2026, Questions 4-6: Variable-rate CAE and style", "Examen 2026, Questions 4-6 : CAE débit variable et style", "امتحان 2026، الأسئلة 4-6: الصبيب المتغيّر وتصنيف الستايل")] },
      { id: "m5", title: T("Advanced IVA Architectures & Exam 2026", "Architectures IVA avancées et Examen 2026", "معماريات <bdi dir=\"ltr\">(IVA)</bdi> المتقدّمة وامتحان 2026"), pages: [
        P("p01", "story", 6, "From segmentation to tracking and foundation models", "De la segmentation au suivi et aux modèles de fondation", "من التقطيع للتتبّع والنماذج التأسيسية"),
        P("p02", "lesson", 16, "U-Net, skip connections, Attention U-Net and depth", "U-Net, connexions résiduelles, Attention U-Net et profondeur", "معمارية <bdi dir=\"ltr\">(U-Net)</bdi> وبوابات الانتباه والعمق"),
        P("p03", "lesson", 14, "LSTM loss extrapolation, Starfish and AIoT DNN efficiency", "Extrapolation de perte par LSTM, Starfish et DNN sur AIoT", "توقّع منحنى الخسارة بـ <bdi dir=\"ltr\">(LSTM)</bdi> وكفاءة <bdi dir=\"ltr\">(AIoT)</bdi>"),
        P("p04", "lesson", 14, "Re-identification, satellite water data and pose foundation models", "Ré-identification, eau par satellite et modèles de pose", "إعادة التعرّف، صور الأقمار للماء ونماذج الوضعية"),
        P("p05", "quiz", 12, "QCM: Advanced IVA and Exam 2026", "QCM : IVA avancé et Examen 2026", "أسئلة اختيار: معماريات <bdi dir=\"ltr\">(IVA)</bdi> المتقدّمة"),
        P("p06", "exam", 25, "Exam 2026, Questions 7-11: LSTM and U-Net / Attention U-Net", "Examen 2026, Questions 7-11 : LSTM et U-Net / Attention U-Net", "امتحان 2026، الأسئلة 7-11: <bdi dir=\"ltr\">(LSTM)</bdi> و <bdi dir=\"ltr\">(U-Net)</bdi>"),
        P("p07", "exam", 20, "Exam 2026, Questions 12-14: Re-ID, satellite water and pose", "Examen 2026, Questions 12-14 : Re-ID, eau satellite et pose", "امتحان 2026، الأسئلة 12-14: إعادة التعرّف والماء والوضعية")] }
    ]
  });
})();
