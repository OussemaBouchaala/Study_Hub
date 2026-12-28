/* Compression, indexation et tatouage des images (RT5, INSAT) - Wided Miled - exam 2027-01-07 */
(function () {
  function T(en, fr, aeb) { return { en: en, fr: fr, aeb: aeb }; }
  function P(id, type, min, en, fr, aeb) { return { id: id, type: type, min: min, title: T(en, fr, aeb) }; }
  SHCurriculum.subject({
    id: "indexation", code: "CIT", accent: "#8E6C8A", exam: "2027-01-07", teacher: "Wided Miled",
    photo: "assets/img/gen/indexation/hero.webp",
    title: T("Image Compression, Indexing and Watermarking", "Compression, indexation et tatouage des images", "ضغط وفهرسة وتوسيم الصور"),
    summary: T(
      "From raw pixels to smart search and copyright protection: entropy, RLE, Huffman, LZ77 and LZW; YCbCr, 2D DCT, quantization and JPEG; MJPEG and MPEG GOPs; CBIR architecture, global descriptors (color, GLCM, Gabor, Freeman, EOH), local descriptors (Harris, SIFT), Deep CBIR and Precision-Recall; cryptography and spatial/DCT watermarking. Includes past exams of Wided Miled and F. Chaieb plus TD1, TD2 and SIFT TP solved step by step.",
      "Des pixels bruts à la recherche intelligente et la protection des droits : entropie, RLE, Huffman, LZ77 et LZW ; YCbCr, DCT 2D, quantification et JPEG ; MJPEG et GOP MPEG ; architecture CBIR, descripteurs globaux (couleur, GLCM, Gabor, Freeman, EOH), locaux (Harris, SIFT), Deep CBIR et Précision-Rappel ; cryptographie et tatouage spatial/DCT. Examens de Wided Miled et F. Chaieb, TD1, TD2 et TP SIFT corrigés pas à pas.",
      "من البكسلات الخام <bdi dir=\"ltr\">(pixels bruts)</bdi> للبحث الذكي وحماية حقوق الملكية <bdi dir=\"ltr\">(protection des droits)</bdi>: الإنتروبيا <bdi dir=\"ltr\">(entropie)</bdi> و <bdi dir=\"ltr\">(RLE)</bdi> و <bdi dir=\"ltr\">(Huffman)</bdi> و <bdi dir=\"ltr\">(LZ77)</bdi> و <bdi dir=\"ltr\">(LZW)</bdi>؛ <bdi dir=\"ltr\">(YCbCr)</bdi> و <bdi dir=\"ltr\">(DCT 2D)</bdi> و <bdi dir=\"ltr\">(JPEG)</bdi>؛ <bdi dir=\"ltr\">(MJPEG)</bdi> و <bdi dir=\"ltr\">(MPEG GOP)</bdi>؛ معمارية <bdi dir=\"ltr\">(CBIR)</bdi> والواصفات الشاملة والمحلية (<bdi dir=\"ltr\">(GLCM)</bdi>، <bdi dir=\"ltr\">(Gabor)</bdi>، <bdi dir=\"ltr\">(Harris)</bdi>، <bdi dir=\"ltr\">(SIFT)</bdi>، <bdi dir=\"ltr\">(Deep CBIR)</bdi>)؛ التشفير <bdi dir=\"ltr\">(cryptographie)</bdi> والعلامة المائية (<bdi dir=\"ltr\">(LSB)</bdi>، <bdi dir=\"ltr\">(Patchwork)</bdi>، <bdi dir=\"ltr\">(DCT)</bdi>). مع امتحانات وديد ميلاد وف. شايب و <bdi dir=\"ltr\">(TD1)</bdi> و <bdi dir=\"ltr\">(TD2)</bdi> محلولة خطوة بخطوة."),
    modules: [
      { id: "m0", title: T("Foundations and Lossless Compression", "Fondations et compression sans pertes", "الأساسيات والضغط بلا خسارة"), pages: [
        P("p01", "story", 6, "Why raw images break the network", "Pourquoi les images brutes saturent le réseau", "علاش الصور الخام تبلوكي الشبكة"),
        P("p02", "lesson", 14, "Compression fundamentals, redundancy, MSE and PSNR", "Généralités sur la compression, redondances, MSE et PSNR", "أساسيات الضغط، التكرار، <bdi dir=\"ltr\">(MSE)</bdi> و <bdi dir=\"ltr\">(PSNR)</bdi>"),
        P("p03", "lesson", 14, "Information theory and Shannon entropy", "Théorie de l'information et entropie de Shannon", "نظرية المعلومات وإنتروبيا شانون"),
        P("p04", "lesson", 16, "RLE and Huffman coding", "Codage RLE et codage de Huffman", "الترميز <bdi dir=\"ltr\">(RLE)</bdi> وترميز <bdi dir=\"ltr\">(Huffman)</bdi>"),
        P("p05", "lesson", 16, "Dictionary coding: LZ77, LZ78 and LZW", "Codage par dictionnaire : LZ77, LZ78 et LZW", "الترميز بالقاموس: <bdi dir=\"ltr\">(LZ77)</bdi> و <bdi dir=\"ltr\">(LZ78)</bdi> و <bdi dir=\"ltr\">(LZW)</bdi>"),
        P("p06", "lab", 12, "Lab: Entropy and Huffman coder", "Lab : Entropie et codeur de Huffman", "مخبر: الإنتروبيا وترميز <bdi dir=\"ltr\">(Huffman)</bdi>"),
        P("p07", "quiz", 14, "QCM: Lossless compression", "QCM : Compression sans pertes", "أسئلة اختيار: الضغط بلا خسارة"),
        P("p08", "exam", 20, "Exam Feb 2017 (Contrôle), Exercise 1: Huffman", "Examen février 2017 (Contrôle), Exercice 1 : Huffman", "امتحان فيفري 2017 (تدارك)، التمرين 1: <bdi dir=\"ltr\">(Huffman)</bdi>"),
        P("p09", "exam", 20, "Exam Feb 2017 (Contrôle), Exercise 2: Entropy and image choice", "Examen février 2017 (Contrôle), Exercice 2 : Entropie et choix", "امتحان فيفري 2017 (تدارك)، التمرين 2: الإنتروبيا واختيار الخوارزمية"),
        P("p10", "td", 25, "TD1: Lossless compression (Huffman, LZW, LZ77)", "TD1 : Compression sans pertes (Huffman, LZW, LZ77)", "الأشغال المسيرة 1: الضغط بلا خسارة")
      ] },
      { id: "m1", title: T("Lossy Compression and JPEG", "Compression avec pertes et JPEG", "الضغط بالخسارة ومعيار <bdi dir=\"ltr\">(JPEG)</bdi>"), pages: [
        P("p01", "story", 6, "Shrinking a photo by 20x without fooling the eye", "Réduire une photo par 20 sans tromper l'œil", "كيفاش نصغّرو تصويرة 20 مرّة بلا ما تحسّ العين"),
        P("p02", "lesson", 15, "Human Visual System, YCbCr and chroma subsampling", "Système visuel humain, YCbCr et sous-échantillonnage", "النظام البصري للإنسان، <bdi dir=\"ltr\">(YCbCr)</bdi> والتقطيع اللوني"),
        P("p03", "lesson", 16, "The 2D DCT on 8x8 blocks", "La DCT 2D par blocs 8x8", "التحويل <bdi dir=\"ltr\">(DCT 2D)</bdi> على بلوكات 8x8"),
        P("p04", "lesson", 16, "Quantization, zig-zag, DPCM and RLE/Huffman", "Quantification, zig-zag, DPCM et RLE/Huffman", "التكميم، مسار الزقزاق، <bdi dir=\"ltr\">(DPCM)</bdi> و <bdi dir=\"ltr\">(RLE/Huffman)</bdi>"),
        P("p05", "lesson", 14, "JPEG blocking artifacts and JPEG 2000 wavelets", "Effets de bloc JPEG et ondelettes JPEG 2000", "أثر البلوكات في <bdi dir=\"ltr\">(JPEG)</bdi> والمويجات في <bdi dir=\"ltr\">(JPEG 2000)</bdi>"),
        P("p06", "lab", 12, "Lab: JPEG 8x8 DCT, quantization and PSNR", "Lab : DCT 8x8, quantification JPEG et PSNR", "مخبر: <bdi dir=\"ltr\">(DCT 8x8)</bdi> وتكميم <bdi dir=\"ltr\">(JPEG)</bdi>"),
        P("p07", "quiz", 14, "QCM: Lossy compression and JPEG", "QCM : Compression avec pertes et JPEG", "أسئلة اختيار: الضغط بالخسارة و <bdi dir=\"ltr\">(JPEG)</bdi>"),
        P("p08", "exam", 25, "Exam Jan 2017 (Principale), Ex 1 (QCM) and Ex 2A (JPEG)", "Examen janvier 2017 (Principale), Ex 1 (QCM) et Ex 2A (JPEG)", "امتحان جانفي 2017 (رئيسية)، التمرين 1 و 2أ (<bdi dir=\"ltr\">(JPEG)</bdi>)"),
        P("p09", "td", 25, "TD2 Part A: JPEG 864x625 with 4:2:2 subsampling", "TD2 Partie A : JPEG 864x625 en 4:2:2", "الأشغال المسيرة 2 الجزء أ: <bdi dir=\"ltr\">(JPEG)</bdi>")
      ] },
      { id: "m2", title: T("Video Compression: MJPEG and MPEG", "Compression vidéo : MJPEG et MPEG", "ضغط الفيديو: <bdi dir=\"ltr\">(MJPEG)</bdi> و <bdi dir=\"ltr\">(MPEG)</bdi>"), pages: [
        P("p01", "story", 6, "395 GB for a two-hour movie", "395 Go pour un film de deux heures", "395 جيغا لفيلم متاع ساعتين"),
        P("p02", "lesson", 14, "Spatial vs temporal redundancy and MJPEG", "Redondances spatiale et temporelle, codage MJPEG", "التكرار المكاني والزماني وترميز <bdi dir=\"ltr\">(MJPEG)</bdi>"),
        P("p03", "lesson", 16, "MPEG GOP structure and I, P, B frames", "Structure GOP MPEG et images I, P, B", "بنية <bdi dir=\"ltr\">(GOP)</bdi> وأنواع الصور <bdi dir=\"ltr\">(I, P, B)</bdi>"),
        P("p04", "lesson", 15, "Motion estimation (block matching) and MPEG standards", "Estimation de mouvement (block matching) et normes MPEG", "تقدير الحركة ومعايير <bdi dir=\"ltr\">(MPEG)</bdi>"),
        P("p05", "quiz", 12, "QCM: Video compression", "QCM : Compression vidéo", "أسئلة اختيار: ضغط الفيديو"),
        P("p06", "exam", 20, "Exam Jan 2017 (Principale), Ex 2B: MPEG GOP", "Examen janvier 2017 (Principale), Ex 2B : GOP MPEG", "امتحان جانفي 2017 (رئيسية)، التمرين 2ب: <bdi dir=\"ltr\">(MPEG)</bdi>"),
        P("p07", "exam", 18, "Exam Feb 2017 (Contrôle), Exercise 3: MJPEG vs MPEG", "Examen février 2017 (Contrôle), Exercice 3 : MJPEG vs MPEG", "امتحان فيفري 2017 (تدارك)، التمرين 3: <bdi dir=\"ltr\">(MJPEG)</bdi> ضدّ <bdi dir=\"ltr\">(MPEG)</bdi>"),
        P("p08", "td", 25, "TD2 Parts B and C: MJPEG vs MPEG bit-budget", "TD2 Parties B et C : comparaison MJPEG et MPEG", "الأشغال المسيرة 2 الجزء ب وج: مقارنة <bdi dir=\"ltr\">(MJPEG)</bdi> و <bdi dir=\"ltr\">(MPEG)</bdi>")
      ] },
      { id: "m3", title: T("Image Indexing and CBIR Architecture", "Indexation et architecture CBIR", "فهرسة الصور ومعمارية <bdi dir=\"ltr\">(CBIR)</bdi>"), pages: [
        P("p01", "story", 6, "Finding one photo in a million without keywords", "Retrouver une photo parmi un million sans mots-clés", "كيفاش تلقى تصويرة في وسط مليون بلا كلمات مفتاحية"),
        P("p02", "lesson", 14, "Multimedia databases, semantic gap and scalability", "BDMM, fossé sémantique et passage à l'échelle", "قواعد البيانات، الفجوة الدلالية والتوسّع"),
        P("p03", "lesson", 14, "Textual vs visual indexing and query types", "Indexation textuelle vs visuelle et types de requêtes", "الفهرسة النصية ضدّ البصرية وأنواع الاستعلامات"),
        P("p04", "lesson", 15, "CBIR architecture, visual cues and global vs local", "Architecture CBIR, indices visuels et global vs local", "معمارية <bdi dir=\"ltr\">(CBIR)</bdi> والمؤشرات البصرية"),
        P("p05", "quiz", 12, "QCM: Indexing and CBIR", "QCM : Indexation et CBIR", "أسئلة اختيار: الفهرسة و <bdi dir=\"ltr\">(CBIR)</bdi>"),
        P("p06", "exam", 20, "Exam F. Chaieb Jan 2017, Exercise 1: CBIR and descriptor properties", "Examen F. Chaieb janvier 2017, Exercice 1 : CBIR et propriétés", "امتحان ف. شايب جانفي 2017، التمرين 1: <bdi dir=\"ltr\">(CBIR)</bdi>")
      ] },
      { id: "m4", title: T("Global Descriptors: Color, Texture and Shape", "Descripteurs globaux : couleur, texture et forme", "الواصفات الشاملة: اللون والملمس والشكل"), pages: [
        P("p01", "story", 6, "When a red apple looks like a Ferrari to the computer", "Quand une pomme rouge ressemble à une Ferrari pour la machine", "وقت التفّاحة الحمراء تشبه الفيراري عند الكمبيوتر"),
        P("p02", "lesson", 16, "Color spaces (RGB, HSV, Lab), moments and histograms", "Espaces couleur (RGB, HSV, Lab), moments et histogrammes", "فضاءات الألوان، العزوم والهيستوغرام"),
        P("p03", "lesson", 15, "Spatial color: weighted histograms, Color Layout and correlogram", "Couleur spatiale : histogramme pondéré, Color Layout, corrélogramme", "المعلومة المكانية في اللون: التخطيط اللوني والـ <bdi dir=\"ltr\">(Correlogram)</bdi>"),
        P("p04", "lesson", 16, "Texture: GLCM (Haralick), Fourier and Gabor filters", "Texture : matrice de cooccurrence (GLCM), Fourier et Gabor", "الملمس: مصفوفة <bdi dir=\"ltr\">(GLCM)</bdi> وفورييه وفلاتر <bdi dir=\"ltr\">(Gabor)</bdi>"),
        P("p05", "lesson", 16, "Shape: regions, Freeman chain code, Fourier descriptors and EOH", "Forme : régions, codage de Freeman, descripteurs de Fourier et EOH", "الشكل: المناطق، ترميز <bdi dir=\"ltr\">(Freeman)</bdi> وفورييه و <bdi dir=\"ltr\">(EOH)</bdi>"),
        P("p06", "quiz", 14, "QCM: Global descriptors", "QCM : Descripteurs globaux", "أسئلة اختيار: الواصفات الشاملة"),
        P("p07", "exam", 25, "Exam F. Chaieb Jan 2017, Exercise 2: Contours, FD and CSS", "Examen F. Chaieb janvier 2017, Exercice 2 : Contours, DF et CSS", "امتحان ف. شايب جانفي 2017، التمرين 2: المحيطات و <bdi dir=\"ltr\">(DF)</bdi> و <bdi dir=\"ltr\">(CSS)</bdi>")
      ] },
      { id: "m5", title: T("Local Descriptors, Deep CBIR and Evaluation", "Descripteurs locaux, Deep CBIR et évaluation", "الواصفات المحلية، البحث العميق والتقييم"), pages: [
        P("p01", "story", 6, "Recognizing a building half-hidden behind a bus", "Reconnaître un monument caché à moitié derrière un bus", "كيفاش تتعرّف على معلم نصّو مخبّي ورا كار"),
        P("p02", "lesson", 15, "Interest points: Harris-Stephens corner detector", "Points d'intérêt : détecteur de coins de Harris-Stephens", "نقاط الاهتمام: كاشف الزوايا <bdi dir=\"ltr\">(Harris-Stephens)</bdi>"),
        P("p03", "lesson", 16, "SIFT (DoG + 128-D descriptor) and reciprocal matching", "SIFT (DoG + descripteur 128-D) et appariement réciproque", "خوارزمية <bdi dir=\"ltr\">(SIFT)</bdi> والمطابقة المتبادلة"),
        P("p04", "lesson", 15, "Deep CBIR: pre-trained CNNs, 3 reuse schemes and autoencoders", "Deep CBIR : CNN pré-entraînés, 3 schémas et autoencodeurs", "البحث العميق: <bdi dir=\"ltr\">(CNN)</bdi> والـ <bdi dir=\"ltr\">(Autoencoders)</bdi>"),
        P("p05", "lesson", 16, "Similarity distances, relevance feedback and Precision-Recall", "Distances de similarité, retour de pertinence et Précision-Rappel", "مسافات التشابه ومنحنى الدقّة والاستدعاء"),
        P("p06", "lab", 12, "Lab: CBIR histogram distances and Precision-Recall", "Lab : Distances d'histogrammes et Précision-Rappel", "مخبر: مسافات الهيستوغرام والدقّة والاستدعاء"),
        P("p07", "quiz", 14, "QCM: Local descriptors, Deep CBIR and evaluation", "QCM : Descripteurs locaux, Deep CBIR et évaluation", "أسئلة اختيار: الواصفات المحلية والبحث العميق والتقييم"),
        P("p08", "td", 20, "TP: SIFT local search engine and similarity matrix", "TP : Moteur de recherche SIFT et matrice de similarité", "الأشغال التطبيقية: محرّك بحث بـ <bdi dir=\"ltr\">(SIFT)</bdi>")
      ] },
      { id: "m6", title: T("Cryptography and Image Watermarking", "Cryptographie et tatouage d'images", "التشفير والعلامة المائية للصور"), pages: [
        P("p01", "story", 6, "Proving ownership of a stolen photo online", "Prouver la propriété d'une photo volée en ligne", "كيفاش تثبت ملكية تصويرة تسرقت في الأنترنات"),
        P("p02", "lesson", 15, "Cryptography, steganography and watermarking (Caesar, RSA, hash)", "Cryptographie, stéganographie et tatouage (César, RSA, hachage)", "التشفير والإخفاء والعلامة المائية"),
        P("p03", "lesson", 15, "Watermarking properties, classification and metrics (PSNR, BER, BCR)", "Propriétés, classification et métriques du tatouage (PSNR, BER, BCR)", "خصائص وتصنيف ومقاييس العلامة المائية <bdi dir=\"ltr\">(tatouage)</bdi>"),
        P("p04", "lesson", 16, "Spatial watermarking: LSB, random pixels and Patchwork", "Tatouage spatial : LSB, pixels aléatoires et Patchwork", "العلامة المائية المكانية: <bdi dir=\"ltr\">(LSB)</bdi> و <bdi dir=\"ltr\">(Patchwork)</bdi>"),
        P("p05", "lesson", 16, "Frequency watermarking: 8x8 DCT mid-band (c1 vs c2)", "Tatouage fréquentiel : DCT 8x8 en moyennes fréquences (c1 vs c2)", "العلامة المائية الترددية: <bdi dir=\"ltr\">(DCT)</bdi> في الترددات المتوسطة"),
        P("p06", "lab", 12, "Lab: LSB and Patchwork watermarking under attacks", "Lab : Tatouage LSB et Patchwork face aux attaques", "مخبر: العلامة المائية <bdi dir=\"ltr\">(LSB)</bdi> و <bdi dir=\"ltr\">(Patchwork)</bdi> تحت الهجمات"),
        P("p07", "quiz", 14, "QCM: Cryptography and watermarking", "QCM : Cryptographie et tatouage", "أسئلة اختيار: التشفير والعلامة المائية")
      ] }
    ]
  });
})();
