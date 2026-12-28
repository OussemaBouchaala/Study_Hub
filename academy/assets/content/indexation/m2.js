/* indexation m2: Video Compression: MJPEG and MPEG */
(function () {
  var FA = function (s, noPre) {
    if (typeof s !== "string") return s;
    var parts = s.split(/(<bdi[^>]*>[\s\S]*?<\/bdi>|<[^>]+>|\$\$[\s\S]*?\$\$|\$[^$]*\$)/);
    for (var i = 0; i < parts.length; i += 2) parts[i] = parts[i].replace(/[A-Za-z][A-Za-z0-9.\/=+·\-−×√²³^_]*(?:[ ]+[A-Za-z0-9.\/=+·\-−×√²³^_]+)*/g, function (m) { return '<bdi dir="ltr">(' + m + ')</bdi>'; });
    s = parts.join("");
    if (!noPre && !/^[\u0600-\u06FF]/.test(s)) s = "يعني " + s;
    return s;
  };
  var X = function (a, noPre) { if (!Array.isArray(a)) return a; if (a[0] === a[1] && a[1] === a[2]) return a[0]; return { en: a[0], fr: a[1], aeb: FA(a[2], noPre === true) }; };
  var XO = function (a) { return X(a, true); };
  var P = function (a) { return { t: "p", text: X(a) }; };
  var H = function (a) { return { t: "h2", text: X(a) }; };
  var C = function (k, ti, tx) { return { t: "callout", kind: k, title: X(ti), text: X(tx) }; };
  var M = function (tex, cap) { return { t: "math", tex: tex, caption: cap ? X(cap) : undefined }; };
  var LI = function (items, o) { return { t: "list", ordered: !!o, items: items.map(X) }; };
  var ST = function (items) { return { t: "steps", items: items.map(function (s) { return { text: X(s[0]), tex: s[1] }; }) }; };
  var TB = function (head, rows, cap) { return { t: "table", head: head.map(X), rows: rows.map(function (r) { return r.map(X); }), caption: cap ? X(cap) : undefined }; };
  var SV = function (svg, cap) { return { t: "svg", svg: svg, caption: X(cap) }; };
  var SL = function (deck, file, ref, cap) { return { t: "slide", src: "assets/img/cours/indexation/" + deck + "/" + file, ref: ref, caption: X(cap) }; };
  var Q = function (title, items, graded) {
    return { t: "quiz", title: X(title), graded: !!graded, items: items.map(function (it) {
      if (it.tf != null) return { type: "tf", q: X(it.q), answer: it.tf, explain: X(it.e) };
      return { q: X(it.q), options: it.o.map(XO), answer: it.a, why: it.w.map(X), explain: X(it.e) };
    }) };
  };
  var OK = ["Correct.", "Correct.", "صحيح."];
  /* narrated video kit start */
  /* ---------- narrated video: drawing kit (viewBox 0 0 800 450) ---------- */
  var VK = (function () {
    var K = { ink: "#1B2430", soft: "#8794A5", line: "#C9D3DF", b: "#0072B2", o: "#B87800", g: "#00805F", v: "#C44F00", p: "#A3487C", lb: "#CFE3F1", lo: "#FBE6BE", lg: "#CDE9E0", lv: "#F5D9C8", lp: "#F0DAE6", w: "#FFFFFF" };
    K.T = function (x, y, s, c, z, a) { return '<text x="' + x + '" y="' + y + '" font-family="Segoe UI, Arial, sans-serif" font-size="' + (z || 20) + '" font-weight="600" fill="' + (c || K.ink) + '" text-anchor="' + (a || "middle") + '"' + (!a && /[\u0600-\u06FF]/.test(s) ? ' direction="rtl"' : "") + '>' + s + "</text>"; };
    K.R = function (x, y, w, h, f, st, r, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 8 : r) + '" fill="' + f + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (sw || 2.5) + '"' : "") + "/>"; };
    K.C = function (x, y, r, f, st, sw) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (sw || 2.5) + '"' : "") + "/>"; };
    K.L = function (d, c, w, dash, cl) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : "") + (cl ? ' class="' + cl + '"' : "") + "/>"; };
    K.A = function (x1, y1, x2, y2, c, w, cl) {
      var a = Math.atan2(y2 - y1, x2 - x1), f = function (r, d) { return (x2 - r * Math.cos(a + d)).toFixed(1) + " " + (y2 - r * Math.sin(a + d)).toFixed(1); };
      return K.L("M" + x1 + " " + y1 + "L" + f(10, 0), c, w, null, cl) + '<polygon points="' + x2 + " " + y2 + " " + f(16, 0.42) + " " + f(16, -0.42) + '" fill="' + c + '"/>';
    };
    K.B = function (x, y, w, h, s, f, st, z, c) { return K.R(x, y, w, h, f, st) + K.T(x + w / 2, y + h / 2 + (z || 20) * 0.35, s, c, z); };
    /* travels along a path for ever */
    K.M = function (path, c, dur, r, begin) { return '<circle r="' + (r || 8) + '" fill="' + c + '" stroke="#FFFFFF" stroke-width="2"><animateMotion dur="' + (dur || 2.5) + 's" begin="-' + (begin || 0) + 's" repeatCount="indefinite" path="' + path + '"/></circle>'; };
    /* a new object appears softly and stays (d: delay in seconds) */
    K.N = function (s, d) { return "<g>" + '<animate attributeName="opacity" values="0.35;0.35;1" keyTimes="0;' + (d ? (d / (d + 0.8)).toFixed(3) : 0) + ';1" dur="' + ((d || 0) + 0.8) + 's" fill="freeze"/>' + s + "</g>"; };
    /* slides from (dx, dy) to its place */
    K.S = function (s, dx, dy, dur) { return '<g><animateTransform attributeName="transform" type="translate" from="' + dx + " " + dy + '" to="0 0" dur="' + (dur || 1.6) + 's" fill="freeze"/>' + s + "</g>"; };
    K.G = function (s, o) { return '<g opacity="' + (o || 0.25) + '">' + s + "</g>"; };
    K.H = function (x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="none" stroke="' + c + '" stroke-width="4"><animate attributeName="stroke-width" values="3;8;3" dur="1.6s" repeatCount="indefinite"/></rect>'; };
    K.X = function (x, y, s, c) { return K.L("M" + (x - s) + " " + (y - s) + "L" + (x + s) + " " + (y + s) + "M" + (x + s) + " " + (y - s) + "L" + (x - s) + " " + (y + s), c, 6); };
    K.V = function (x, y, s, c) { return K.L("M" + (x - s) + " " + y + "L" + (x - s * 0.25) + " " + (y + s * 0.75) + "L" + (x + s) + " " + (y - s * 0.75), c, 6); };
    /* title [en, fr, aeb]; draw(n, L): frame n from 1, L([en, fr, aeb]) picks the language; says: [[en, fr, aeb], ...] */
    K.film = function (title, draw, says) {
      var split = function (s) { return s.replace(/>([^<>]+)</g, function (m, t) { return ">" + t.replace(/[A-Za-z]{3,}/g, function (w) { return w.replace(/(..)(?=.)/g, "$1<tspan></tspan>"); }) + "<"; }); };
      return { title: { en: title[0], fr: title[1], aeb: title[2] }, frames: says.map(function (y, k) {
        var s = [0, 1, 2].map(function (i) { var o = '<svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg"><desc>' + title[i].replace(/<[^>]+>/g, "") + '</desc><rect width="800" height="450" rx="14" fill="#F7F9FC"/>' + draw(k + 1, function (a) { return Array.isArray(a) ? a[i] : a; }) + "</svg>"; return i === 2 ? split(o) : o; });
        return { svg: { en: s[0], fr: s[1], aeb: s[2] }, say: { en: y[0], fr: y[1], aeb: y[2] }, ms: Math.max(6500, y[1].length * 72) };
      }) };
    };
    return K;
  })();
  /* narrated video kit end */
  /* narrated video p03 start */
  var VID_p03 = VK.film(["MPEG: why is the P frame sent before the B frames?", "MPEG : pourquoi envoyer P avant les B ?", "الفيديو: علاش نبعثو P قبل B؟"], function (n, L) {
    var K = VK, s = "", i, X = [28, 220, 412, 604], ty = ["I", "B", "B", "P"], fc = { I: K.lv, B: K.lb, P: K.lg }, sc = { I: K.v, B: K.b, P: K.g };
    var pic = function (x, y, i, t) {
      var tx = x + 12 + i * 30, g = K.R(x, y, 168, 104, "#DDEBF5", t ? sc[t] : K.ink, 6, t ? 5 : 3) + K.R(x + 104, y + 24, 44, 50, K.lo, K.o, 2, 2) + K.L("M" + (x + 3) + " " + (y + 82) + "H" + (x + 165), K.soft, 3);
      return g + K.R(tx, y + 54, 46, 24, K.v, null, 5) + K.R(tx + 6, y + 59, 12, 8, K.w, null, 1) + K.R(tx + 26, y + 59, 12, 8, K.w, null, 1);
    };
    var known = n === 1 ? 0 : n === 2 ? 1 : n === 3 ? 2 : 3;
    for (i = 0; i < 4; i++) {
      var on = known === 0 || known === 3 || (i === 0) || (known === 2 && i === 3), t = known === 0 ? null : on ? ty[i] : null, g = pic(X[i], 36, i, t);
      s += on ? g : K.G(g, 0.3);
      if (t) s += K.T(X[i] + 84, 172, ty[i] + i, sc[ty[i]], 26);
    }
    if (n === 1) s += K.L("M40 238H760", K.soft, 3) + "<g>" + '<animateTransform attributeName="transform" type="translate" values="0 0;600 0" dur="5s" repeatCount="indefinite"/>' + K.R(50, 202, 74, 32, K.v, null, 6) + K.R(58, 209, 18, 11, K.w, null, 1) + K.R(82, 209, 18, 11, K.w, null, 1) + "</g>" + K.T(400, 290, L(["only the tram moves", "seul le tram bouge", "كان الترام يتحرّك"]), K.v, 28) + K.T(400, 345, L(["the rest is the same", "le reste est identique", "الباقي هو بيدو"]), K.o, 24);
    // sizes
    if (n >= 2 && n <= 4) {
      s += K.L("M28 420H772", K.line, 2) + K.T(772, 444, L(["size", "taille", "الحجم"]), K.soft, 20, "end");
      s += K.R(X[0] + 54, 212, 60, 208, K.lv, K.v, 4) + K.T(X[0] + 84, 322, "1", K.v, 26);
      if (n >= 3) s += (n === 3 ? K.N : String)(K.R(X[3] + 54, 368, 60, 52, K.lg, K.g, 4) + K.T(X[3] + 84, 356, "1/4", K.g, 24));
      if (n >= 4) for (i = 1; i < 3; i++) s += K.N(K.R(X[i] + 54, 394, 60, 26, K.lb, K.b, 4) + K.T(X[i] + 84, 382, "1/8", K.b, 24), 0.6);
    }
    if (n === 3) s += K.L("M688 182C600 262 260 262 124 186", K.g, 4, null, "flow") + '<polygon points="112,180 130,180 120,196" fill="' + K.g + '"/>' + K.T(400, 280, L(["motion + difference", "mouvement + différence", "الحركة + الفرق"]), K.g, 22);
    if (n === 4) s += K.L("M290 182C250 226 180 226 128 186", K.b, 4, null, "flow") + K.L("M318 182C400 240 580 240 672 186", K.b, 4, null, "flow") + K.L("M480 182C400 262 200 262 122 190", K.b, 3, null, "flow") + K.L("M510 182C550 222 620 222 676 184", K.b, 3, null, "flow");
    if (n === 5) s += K.H(X[1] - 6, 30, 180, 116, K.v) + K.A(330, 190, 640, 190, K.v, 5, "flow") + '<g class="pulse">' + K.T(400, 300, "B1 ... P3 ?", K.v, 48) + "</g>" + K.T(400, 360, L(["P3 is not here yet", "P3 n'est pas encore là", "P3 ما زالت ما وصلتش"]), K.ink, 24);
    if (n === 6 || n === 10) {
      var ord = [0, 3, 1, 2];
      s += K.T(28, 236, L(["sending order", "ordre d'envoi", "ترتيب البعث"]), K.ink, 22, "start");
      ord.forEach(function (o, j) { var g = K.B(X[j], 256, 168, 74, ty[o] + o, fc[ty[o]], sc[ty[o]], 32); s += n === 6 ? K.S(g, X[o] - X[j], -90, 2.4) : g; if (j < 3) s += K.A(X[j] + 170, 293, X[j + 1] - 2, 293, K.ink, 4); });
      s += K.M("M28 372H772", K.o, 3, 9) + K.L("M28 372H772", K.line, 2) + K.T(400, 418, L(["the decoder puts them back in order", "le décodeur les remet en ordre", "الديكودور يرجّعهم للترتيب"]), K.o, 22);
    }
    if (n >= 7 && n <= 9) {
      var gop = "IBBPBBPBBPBB", w = n === 7 ? 56 : 28, y = 226;
      var str = function (x, y, w, d) { return gop.split("").map(function (q, i) { var g = K.B(x + i * w, y, w - 4, 50, q, fc[q], sc[q], w > 40 ? 24 : 18); return d ? K.N(g, i * 0.25) : g; }).join(""); };
      if (n === 7) s += str(50, y, 56, true) + K.B(722, y, 52, 50, "I", K.lv, K.v, 24).replace("<rect", '<rect opacity="0.35"') + K.L("M50 292V304H718V292", K.ink, 3) + K.T(384, 334, "GOP = 12", K.ink, 28) + K.T(384, 392, "1 I + 3 P + 8 B", K.b, 28);
      if (n === 8) s += str(60, y, 28) + str(404, y, 28) + K.L("M60 292V304H736V292", K.ink, 3) + K.T(400, 336, L(["1 second = 24 frames", "1 seconde = 24 images", "ثانية = 24 صورة"]), K.ink, 24) + K.B(140, 362, 140, 56, "2 I", K.lv, K.v, 30) + K.B(330, 362, 140, 56, "6 P", K.lg, K.g, 30) + K.B(520, 362, 140, 56, "16 B", K.lb, K.b, 30);
      if (n === 9) { var lg = "IPPPPPPPPPPPI".split(""); s += lg.map(function (q, i) { return K.B(50 + i * 54, y, 50, 50, q, i > 3 && i < 12 ? K.lv : fc[q], i > 3 && i < 12 ? K.v : sc[q], 24); }).join("") + K.X(50 + 3 * 54 + 25, 305, 14, K.v) + K.A(240, 305, 690, 305, K.v, 5, "flow") + K.T(460, 344, L(["the error spreads", "l'erreur se propage", "الغلطة تتنقّل"]), K.v, 24) + K.T(400, 404, L(["smaller file, lower quality", "fichier plus petit, qualité moindre", "ملف أصغر، جودة أقل"]), K.ink, 24); }
    }
    return s;
  }, [
    ["A tram crosses the screen. From one frame to the next, only the tram has moved. Must we really send the whole scenery again each time?", "Un tram traverse l'écran. D'une image à la suivante, seul le tram a bougé. Faut-il vraiment renvoyer tout le décor à chaque fois ?", "ترام يعدّي في الشاشة. من تصويرة للّي بعدها، كان الترام تحرّك. بالحق يلزم كل مرّة نعاودو نبعثو الديكور الكل؟"],
    ["The first frame, called I, is coded all alone, like a JPEG photo. It is heavy, but it depends on nobody. So reading can start here.", "La première image, appelée I, est codée toute seule, comme une photo JPEG. Elle est lourde, mais elle ne dépend de personne. On peut donc commencer la lecture ici.", "التصويرة الأولى، نسمّيوها I، تتكودى وحدها، كيما تصويرة JPEG. ثقيلة، أما ما تعتمد على حد. يعني نجّمو نبداو القراية منها."],
    ["The P frame looks back. It only says: the tram has moved by so much, and here is the small difference. It weighs about four times less.", "L'image P regarde en arrière. Elle dit seulement : le tram a avancé de tant, et voici la petite différence. Elle pèse environ quatre fois moins.", "التصويرة P تشوف لتالي. تقول كان: الترام تقدّم بقدّاش، وهذا الفرق الصغير. توزن تقريب أربعة مرّات أقل."],
    ["Between the two, the B frames look on both sides, towards the past and towards the future. They are the lightest: about one eighth of the I frame.", "Entre les deux, les images B regardent des deux côtés, vers le passé et vers le futur. Ce sont les plus légères : environ un huitième de l'image I.", "بيناتهم، التصاور B تشوف من الزوز جيهات، للماضي وللمستقبل. هوما الأخف: تقريب الثمن متاع التصويرة I."],
    ["But there is a problem. To decode the first B, we already need the P that is shown after it. If we send in the display order, the decoder is stuck.", "Mais il y a un problème. Pour décoder la première B, il faut déjà avoir la P, qui s'affiche après elle. Si on envoie dans l'ordre d'affichage, le décodeur est bloqué.", "أما فمّا مشكلة. باش نفكّو أوّل B، يلزم تكون عندنا الـ P اللي تظهر من بعدها. كان نبعثو بترتيب العرض <bdi dir=\"ltr\">(ordre d'affichage)</bdi>، الديكودور يحصل."],
    ["So the sending order changes: first I, then P, and only after that the two B frames. The decoder puts them back in order before showing them.", "Alors on change l'ordre d'envoi : d'abord I, ensuite P, et seulement après les deux B. Le décodeur les remet dans l'ordre avant de les montrer.", "على هذاكا نبدّلو ترتيب البعث <bdi dir=\"ltr\">(ordre d'envoi)</bdi>: الأوّل I، من بعد P، ومن بعدهم الزوز B. الديكودور يرجّعهم للترتيب قبل ما يورّيهم."],
    ["The pattern repeats. From an I frame up to the one just before the next I, that is a GOP. Here it has twelve frames: one I, three P and eight B.", "Le motif se répète. D'une image I jusqu'à celle qui précède la I suivante, c'est un GOP. Ici, il compte douze images : une I, trois P et huit B.", "الموتيف يتعاود. من تصويرة I حتى للّي قبل الـ I الجاية، هذا GOP. هوني فيه اثناش تصويرة: وحدة I، ثلاثة P وثمانية B."],
    ["At twenty-four frames per second, two GOPs go by every second. So two I, six P and sixteen B. This is exactly the calculation asked in the exam.", "À vingt-quatre images par seconde, il passe deux GOP chaque seconde. Donc deux I, six P et seize B. C'est exactement le calcul demandé à l'examen.", "بأربعة وعشرين تصويرة في الثانية، يعدّيو زوز GOP كل ثانية. يعني زوز I، ستة P وستّاش B. هذا بالضبط الحساب اللي يطلبوه في الامتحان."],
    ["And with more P and fewer I? The size goes down, but the quality too: an error is copied from frame to frame, until the next I frame.", "Et avec plus de P et moins de I ? La taille baisse, mais la qualité aussi : une erreur se recopie d'image en image, jusqu'à la prochaine image I.", "وكان نزيدو في P وننقّصو من I؟ الحجم ينقص، أما الجودة زادة: الغلطة تتنقّل من تصويرة لتصويرة، حتى توصل الـ I الجاية."],
    ["Remember: I depends on nobody, P looks at the past, B looks on both sides. That is why P leaves before the B frames.", "Retiens : I ne dépend de personne, P regarde le passé, B regarde des deux côtés. C'est pour cela que P part avant les B.", "احفظ: الـ I ما تعتمد على حد، الـ P تشوف كان الماضي، والـ B تشوف الزوز جيهات. على هذاكا الـ P تخرج قبل الـ B."]
  ]);
  /* narrated video p03 end */
  var pg = function (id, sub, blocks, video) { SHContent.page("indexation.m2." + id, { subtitle: X(sub), video: video, blocks: blocks }); };
  var EXR = function (o) { return { t: "exercise", title: X(o.title), source: o.source, points: o.points, scan: o.scan, scanCaption: o.scanCaption ? X(o.scanCaption) : undefined, statement: X(o.statement), blocks: o.blocks, hint: o.hint ? X(o.hint) : undefined, solution: { blocks: o.sol }, official: o.official }; };

  /* ---------- p01 story ---------- */
  pg("p01", ["395 GB for a two-hour film: why video needs temporal compression", "395 Go pour un film de deux heures : pourquoi la vidéo exige la compression temporelle", "395 جيغا لفيلم متاع ساعتين: علاش الفيديو يستحق الضغط الزماني"], [
    { t: "hero", src: "assets/img/schem/indexation/m2_hero.svg", title: X(["Video Compression: MJPEG and MPEG", "Compression vidéo : MJPEG et MPEG", "ضغط الفيديو: MJPEG و MPEG"]), text: X(["Instead of re-sending the entire background 25 times per second, MPEG sends one reference frame and only what moved.", "Au lieu de renvoyer tout le décor 25 fois par seconde, MPEG envoie une image clé puis uniquement ce qui a bougé.", "عوض ما نعاودو نبعثو الديكور الكامل 25 مرّة في الثانية، MPEG يبعث صورة مرجعية وبعد يبعث كان اللي تحرّك."]) },
    { t: "comic", panels: [
      { who: "youssef", say: X(["Dr. Karim, Slide 5 says a raw 2-hour movie at 1024x768 and 25 fps takes 395.5 GB! Even if I compress every single frame with JPEG (MJPEG), it is still huge.", "Dr. Karim, la slide 5 montre qu'un film brut de 2h en 1024x768 à 25 im/s pèse 395,5 Go ! Même avec JPEG image par image (MJPEG), ça reste énorme.", "دكتور كريم، السلايد 5 تقول فيلم خام متاع ساعتين بـ 25 صورة في الثانية ياخو 395.5 جيغا! وحتّى كان نضغط كل صورة وحدها بـ MJPEG مازال كبير."]) },
      { who: "karim", say: X(["Because MJPEG ignores the biggest secret of video: two consecutive frames taken 40 ms apart are 95% identical! Only the moving tram changed; the Tunis buildings did not.", "Parce que MJPEG ignore le plus grand secret de la vidéo : deux images à 40 ms d'écart sont identiques à 95 % ! Seul le métro bouge, pas les immeubles.", "خاطر MJPEG ينسى أكبر سرّ في الفيديو: زوز صور ورا بعضهم بـ 40 ميلي ثانية متشابهين بـ 95%! كان الميترو تحرّك، البنايات ما تبدّلوش."]) },
      { who: "youssef", say: X(["So MPEG only encodes the difference between frames?", "Donc MPEG ne code que la différence entre images ?", "يعني MPEG يشفّر كان الفرق بين الصور؟"]) },
      { who: "karim", say: X(["Even smarter: it estimates where each 16x16 macroblock moved (motion vectors) and encodes only the motion vectors plus the tiny prediction residual!", "Encore plus malin : il estime le déplacement de chaque macrobloc 16x16 (vecteurs de mouvement) et ne code que ces vecteurs plus la petite erreur résiduelle !", "أذكى من هكّا: يقدّر وين تحرّك كل بلوك 16x16 (متّجهات الحركة) ويشفّر كان الحركة والفرق الصغير اللي بقى!"]) },
      { who: "youssef", say: X(["Wait: if a packet gets lost, wouldn't the error ruin the rest of the movie?", "Attends : si un paquet se perd, l'erreur ne va-t-elle pas casser tout le reste du film ?", "استنّى: كان ضاع باكي في الشبكة، موش الخطأ يفسد بقية الفيلم الكل؟"]) },
      { who: "karim", say: X(["That is exactly why MPEG restarts every ~12-15 frames with a self-contained Intra (I) frame! That repeating group (I, P, B) is called a GOP.", "C'est exactement pour ça que MPEG repart toutes les 12 à 15 images avec une image Intra (I) autonome ! Ce groupe qui se répète s'appelle un GOP.", "داكا علاش بالضبط MPEG يعاود كل 12 ولا 15 صورة بصورة مستقلة I! والمجموعة هاذي اللي تتعاود تتسمّى GOP."]) }
    ] },
    C("exam", ["Guaranteed exam favorite", "Sujet quasi systématique à l'examen", "موضوع ديما يطيح في الامتحان"], ["Both Wided Miled 2017 exams (Principale Q2-Q5 + Ex 2B, and Contrôle Ex 3) and TD2 Parts B & C ask for GOP length, I/P/B counts per second, bit-budget calculations, and MJPEG vs MPEG comparisons.", "Les deux examens de Wided Miled 2017 (Principale Q2-Q5 + Ex 2B, Contrôle Ex 3) et le TD2 Parties B-C portent sur la longueur du GOP, le calcul du nombre de I/P/B par seconde, la taille vidéo et la comparaison MJPEG vs MPEG.", "امتحانات وديد ميلاد 2017 الزوز والـ TD2 يسألو على طول GOP، عدد صور I و P و B في الثانية، حجم الفيديو ومقارنة MJPEG و MPEG."])
  ]);

  /* ---------- p02 Spatial vs Temporal & MJPEG ---------- */
  pg("p02", ["Why uncompressed video is impossible, spatial vs temporal redundancy, and MJPEG", "Pourquoi la vidéo brute est impossible, redondances spatiale/temporelle et MJPEG", "علاش الفيديو الخام مستحيل، التكرار المكاني والزماني و MJPEG"], [
    H(["1. The raw video bitrate shock (Slide 5)", "1. Le choc du débit vidéo brut (Slide 5)", "1. صدمة حجم الفيديو الخام (السلايد 5)"]),
    P(["A digital video is a sequence of images displayed at a fixed frame rate (24, 25, or 30 fps). Uncompressed 1024x768 RGB video at 25 fps needs 1024 * 768 * 3 bytes = 2.25 MB per frame, which is 56.25 MB/s (450 Mbps!) and 395.5 GB for a 2-hour movie. Compression is mandatory.", "Une vidéo numérique est une suite d'images à une cadence fixe (24, 25 ou 30 im/s). En 1024x768 RVB à 25 im/s : 2,25 Mo/image, soit 56,25 Mo/s et 395,5 Go pour 2 heures. La compression est indispensable.", "الفيديو الرقمي هو سلسلة صور بسرعة ثابتة (24، 25 أو 30 صورة في الثانية). فيديو 1024x768 خام بـ 25 صورة في الثانية ياخو 56.25 ميغا في الثانية يعني 395.5 جيغا لساعتين!"]),
    SL("comp_mpeg", "p005_1.webp", "Partie I · Compression MPEG · Slide 5", ["Slide 5: Raw video size calculation (395.5 GB for 2 hours).", "Slide 5 : Calcul de taille d'une vidéo brute (395,5 Go pour 2h).", "السلايد 5: حساب حجم فيديو خام <bdi dir=\"ltr\">(vidéo brute)</bdi> متاع ساعتين."]),
    H(["2. Spatial vs Temporal redundancy and MJPEG", "2. Redondances spatiale et temporelle, et codage MJPEG", "2. التكرار المكاني والزماني وترميز MJPEG"]),
    P(["Video has two redundancies: spatial redundancy (neighboring pixels inside ONE frame are similar) and temporal redundancy (consecutive frames are very similar). MJPEG (Motion JPEG) compresses every frame independently using JPEG — exploiting ONLY spatial redundancy (intra-coding). Pros: fast, simple, random access to any frame (great for video editing studios). Con: low compression efficiency because it ignores temporal redundancy.", "La vidéo possède deux redondances : spatiale (pixels voisins dans une même image) et temporelle (images successives très proches). MJPEG compresse chaque image indépendamment en JPEG (codage intra seul). Atouts : rapide, accès aléatoire idéal pour le montage. Limite : peu efficace car il ignore la redondance temporelle.", "الفيديو فيه زوز تكرارات: مكاني (داخل نفس الصورة) وزماني (بين الصور المتتابعة). ترميز MJPEG يضغط كل صورة وحدها بـ JPEG (يعني مكاني برك). ميزتو سريع وباهي للمونتاج، وعيبه يضغط أقل برشا خاطر ينسى التكرار الزماني."]),
    SL("comp_mpeg", "p010_1.webp", "Partie I · Compression MPEG · Slide 10", ["Slide 10: Motion JPEG (MJPEG) applies JPEG independently to each frame.", "Slide 10 : Motion JPEG (MJPEG) applique JPEG à chaque image.", "السلايد 10: مبدأ MJPEG بضغط كل صورة وحدها."]),
    SV('<svg viewBox="0 0 540 140" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor"><rect x="15" y="30" width="90" height="60" rx="6" fill="#D55E0033" stroke="#D55E00"/><text x="38" y="65">JPEG 1</text><rect x="130" y="30" width="90" height="60" rx="6" fill="#D55E0033" stroke="#D55E00"/><text x="153" y="65">JPEG 2</text><rect x="245" y="30" width="90" height="60" rx="6" fill="#D55E0033" stroke="#D55E00"/><text x="268" y="65">JPEG 3</text><rect x="360" y="30" width="160" height="60" rx="6" fill="#56B4E922" stroke="#0072B2"/><text x="372" y="55">No links between frames!</text><text x="372" y="75">Spatial only (Intra)</text><text x="15" y="118">Easy editing / random access, but large file size.</text></g></svg>', ["MJPEG encodes every frame independently as a standalone JPEG.", "MJPEG code chaque image indépendamment comme un JPEG.", "ترميز MJPEG يعالج كل صورة وحدها بلا ربط بيناتهم."]),
    C("intuition", ["Why MJPEG is like sending 30 full photos per second on WhatsApp", "Analogie : MJPEG c'est envoyer 30 photos complètes par seconde", "تشبيه: MJPEG كيف تبعث 30 تصويرة كاملة في الثانية"], ["Imagine filming a lecture where the whiteboard barely changes. MJPEG resends the whole classroom 30 times every second. MPEG sends the classroom once, then sends only the teacher's moving hand!", "Imagine filmer un cours : MJPEG renvoie toute la salle 30 fois par seconde ; MPEG envoie la salle une fois puis seulement la main qui bouge.", "تخيّل تصوّر قاعة درس: MJPEG يبعث القاعة كاملة 30 مرّة في الثانية؛ MPEG يبعثها مرّة وبعد يبعث كان اللي يتحرّك."]),
    C("example", ["Worked example: 1 minute of MJPEG at 25 fps, 40 KB/frame", "Exemple : 1 minute en MJPEG à 25 im/s, 40 Ko/image", "مثال: دقيقة وحدة MJPEG بـ 25 صورة/ثانية و 40 Ko للصورة"], ["60 s * 25 fps = 1,500 frames. Total size = 1,500 * 40 KB = 60,000 KB = 60 MB for just one minute!", "60 s x 25 im/s = 1 500 images. Taille = 1 500 x 40 Ko = 60 000 Ko = 60 Mo pour 1 minute !", "دقيقة فيها 1500 صورة، يعني 1500 x 40 = 60000 Ko = 60 ميغا لدقيقة برك!"]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["Which redundancy does MJPEG exploit?", "Quelle redondance MJPEG exploite-t-il ?", "أما تكرار يستغلو MJPEG؟"], o: [["Spatial redundancy only", "Redondance spatiale uniquement", "التكرار المكاني برك"], ["Temporal redundancy only", "Redondance temporelle uniquement", "التكرار الزماني برك"], ["Both spatial and temporal", "Spatiale et temporelle", "المكاني والزماني"]], a: 0, w: [OK, ["No inter-frame prediction in MJPEG.", "Pas de prédiction inter-images en MJPEG.", "ما فمّاش توقّع بين الصور في MJPEG."], ["That is MPEG, not MJPEG.", "Ça c'est MPEG, pas MJPEG.", "هذاك متاع MPEG."]], e: ["MJPEG compresses each frame independently with JPEG (intra-coding only).", "MJPEG compresse chaque image indépendamment (intra seul).", "الـ MJPEG يضغط كل صورة وحدها (مكاني برك)."] },
      { tf: true, q: ["MJPEG allows easy random access to any frame for video editing.", "MJPEG permet un accès aléatoire facile à n'importe quelle image pour le montage.", "ترميز MJPEG يسهّل الوصول المباشر لأي صورة في المونتاج."], e: ["Because every frame is self-contained, no neighbor frames are needed to decode it.", "Chaque image est autonome, sans dépendance aux voisines.", "خاطر كل صورة مستقلة على اللي قبلها وبعدها."] }
    ])
  ]);

  /* ---------- p03 MPEG GOP and I, P, B ---------- */
  pg("p03", ["MPEG Group Of Pictures (GOP) and the three frame types: I, P, B", "Structure GOP en MPEG et les trois types d'images : I, P, B", "بنية GOP في MPEG وأنواع الصور الثلاثة I و P و B"], [
    H(["1. What is a GOP (Group Of Pictures)?", "1. Définition d'un GOP (Group Of Pictures)", "1. تعريف الـ GOP"]),
    P(["MPEG exploits BOTH spatial and temporal redundancy by organizing the video stream into repeating <dfn data-g=\"gop\">GOPs (Groups Of Pictures)</dfn>. A GOP always starts with an Intra (I) frame and contains all subsequent Predicted (P) and Bidirectional (B) frames up to (but not including) the next I frame. Typical GOP length is 12 to 15 frames (about 2 I-frames per second), allowing random seek and stopping transmission errors from propagating forever.", "MPEG exploite les redondances spatiale ET temporelle en découpant le flux en GOP (Group Of Pictures) : une suite prédéfinie commençant par une image I suivie d'images P et B jusqu'à la prochaine image I. Longueur typique : 12 à 15 images, pour limiter la propagation d'erreurs et permettre l'accès aléatoire.", "معيار MPEG يستغل التكرار المكاني والزماني بتقسيم الفيديو لمجموعات متكرّرة اسمها GOP: ديما تبدا بصورة I وبعدها صور P و B حتّى الصورة I الجاية. طولها عادة 12 لـ 15 صورة باش نمنعو انتشار الأخطاء ونسمحو بالتقديم والترجيع."]),
    SL("comp_mpeg", "p014_1.webp", "Partie I · Compression MPEG · Slide 14", ["Slide 14: GOP definition and 16x16 luminance / 8x8 chrominance macroblocks.", "Slide 14 : Définition du GOP et macroblocs 16x16.", "السلايد 14: تعريف الـ GOP والماكروبلوك 16x16."]),
    H(["2. The three frame types: I, P and B", "2. Les trois types d'images : I, P et B", "2. أنواع الصور الثلاثة: I و P و B"]),
    SL("comp_mpeg", "p032_1.webp", "Partie I · Compression MPEG · Slide 32", ["Slide 32: Summary of I (Intra), P (Predicted), and B (Bidirectional) frames.", "Slide 32 : Résumé des images I, P et B.", "السلايد 32: ملخّص صور I و P و B."]),
    TB([["Type", "Type", "النوع"], ["Coding & Reference", "Codage et référence", "الترميز <bdi dir=\"ltr\">(Codage)</bdi> والمرجع <bdi dir=\"ltr\">(référence)</bdi>"], ["Relative Size", "Taille relative", "الحجم النسبي <bdi dir=\"ltr\">(Taille relative)</bdi>"], ["Role", "Rôle", "الدور"]], [
      ["I (Intra)", ["Self-contained (JPEG-like spatial only)", "Autonome (spatial seul, type JPEG)", "مستقلة وحدها (كيف JPEG)"], ["Largest (1x)", "La plus grande (1x)", "الأكبر (1x)"], ["Random access anchor; stops error drift", "Point d'entrée ; stoppe les erreurs", "نقطة بداية <bdi dir=\"ltr\">(Point d'entrée)</bdi> وتوقف الأخطاء"]],
      ["P (Predicted)", ["Inter-coded from PREVIOUS I or P frame", "Inter-codée depuis I ou P PRÉCÉDENTE", "متوقّعة من I ولا P اللي قبلها"], ["Medium (~1/4 of I)", "Moyenne (~1/4 de I)", "متوسّطة (تقريبا ربع I)"], ["Forward motion compensation", "Prédiction avant (mouvement)", "توقّع للأمام <bdi dir=\"ltr\">(Prédiction avant)</bdi>"]],
      ["B (Bidirectional)", ["Inter-coded from BOTH past AND future I/P", "Inter-codée depuis I/P passée ET future", "متوقّعة <bdi dir=\"ltr\">(Inter-codée)</bdi> من الماضي والمستقبل"], ["Smallest (~1/8 of I)", "La plus petite (~1/8 de I)", "الأصغر (تقريبا ثمن I)"], ["Highest compression; never used as ref", "Compression maximale ; pas de référence", "أعلى ضغط <bdi dir=\"ltr\">(Compression)</bdi>؛ ما تتستعملش كمرجع"]]
    ], ["Comparison of I, P and B frames in MPEG.", "Comparaison des images I, P et B en MPEG.", "مقارنة صور I و P و B في MPEG."]),
    SV('<svg viewBox="0 0 560 150" xmlns="http://www.w3.org/2000/svg"><g font-size="13" font-weight="bold" text-anchor="middle"><rect x="15" y="55" width="46" height="44" rx="6" fill="#D55E00" /><text x="38" y="82" fill="#fff">I0</text><rect x="75" y="55" width="46" height="44" rx="6" fill="#009E73"/><text x="98" y="82" fill="#fff">B1</text><rect x="135" y="55" width="46" height="44" rx="6" fill="#009E73"/><text x="158" y="82" fill="#fff">B2</text><rect x="195" y="55" width="46" height="44" rx="6" fill="#0072B2"/><text x="218" y="82" fill="#fff">P3</text><rect x="255" y="55" width="46" height="44" rx="6" fill="#009E73"/><text x="278" y="82" fill="#fff">B4</text><rect x="315" y="55" width="46" height="44" rx="6" fill="#009E73"/><text x="338" y="82" fill="#fff">B5</text><rect x="375" y="55" width="46" height="44" rx="6" fill="#0072B2"/><text x="398" y="82" fill="#fff">P6</text><rect x="445" y="55" width="46" height="44" rx="6" fill="#D55E00" opacity="0.45"/><text x="468" y="82" fill="#fff">I...</text></g><g stroke="#0072B2" stroke-width="1.8" fill="none"><path d="M38 55 Q128 12 218 55"/><path d="M218 55 Q308 12 398 55"/></g><g stroke="#009E73" stroke-width="1.5" fill="none" stroke-dasharray="4 3"><path d="M38 99 Q68 128 98 99"/><path d="M218 99 Q188 128 158 99"/></g><text x="15" y="142" font-size="11" fill="currentColor">Transmission order differs from display order: I0, P3, B1, B2, P6, B4, B5...</text></svg>', ["MPEG GOP prediction dependencies: P uses previous I/P; B uses both past and future I/P.", "Dépendances dans un GOP : P prédit depuis I/P précédent ; B depuis passé et futur.", "علاقات التوقّع داخل GOP: صور P من السابق و B من السابق والجاي."]),
    C("intuition", ["Why transmission order != display order", "Pourquoi l'ordre de transmission diffère de l'ordre d'affichage", "علاش ترتيب الإرسال موش كيف ترتيب العرض"], ["Because B1 and B2 need P3 to be decoded, the encoder must transmit P3 BEFORE B1 and B2! Display order: I0, B1, B2, P3 -> Transmission order: I0, P3, B1, B2.", "Comme B1 et B2 ont besoin de P3 pour être décodées, P3 est transmise AVANT B1 et B2 ! Ordre d'affichage : I0, B1, B2, P3 -> Ordre de transmission : I0, P3, B1, B2.", "خاطر B1 و B2 يستحقّو P3 باش يتفكّو، المشفّر يبعث P3 قبل B1 و B2!"]),
    C("example", ["Worked example: counting I, P, B per second", "Exemple : compter I, P et B par seconde", "مثال: حساب عدد I و P و B في الثانية"], ["GOP = I B B P B B P B B P B B (length 12: 1 I, 3 P, 8 B). At 24 fps, there are 24 / 12 = 2 GOPs/second -> 2 I, 6 P, and 16 B frames every second.", "GOP = I B B P B B P B B P B B (longueur 12 : 1 I, 3 P, 8 B). À 24 im/s, il y a 2 GOP/s -> 2 I, 6 P et 16 B par seconde.", "في GOP طولو 12 (1 I، 3 P، 8 B) وبسرعة 24 صورة/ثانية، عندنا 2 GOP في الثانية يعني 2 I و 6 P و 16 B."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["Which frame type achieves the highest compression (smallest size)?", "Quel type d'image atteint la plus forte compression (taille minimale) ?", "أما نوع صورة عندو أصغر حجم وأعلى ضغط؟"], o: [["I frame", "Image I", "صورة I"], ["P frame", "Image P", "صورة P"], ["B frame", "Image B", "صورة B"]], a: 2, w: [["I is the largest (full intra frame).", "I est la plus grosse.", "صورة I هي الأكبر."], ["P uses only past reference.", "P n'utilise que le passé.", "صورة P تستعمل الماضي برك."], OK], e: ["B frames interpolate from both past and future references, yielding the smallest residual.", "Les images B prédisent depuis le passé et le futur, donnant l'erreur minimale.", "صور B تستعمل الماضي والمستقبل يعني أصغر فرق وأصغر حجم."] },
      { tf: false, q: ["An MPEG video sequence can start directly with a B frame.", "Une séquence vidéo MPEG peut commencer directement par une image B.", "سلسلة فيديو MPEG تنجّم تبدا طول بصورة B."], e: ["A GOP must always start with an independent Intra (I) frame.", "Un GOP commence toujours par une image Intra (I).", "السلسلة ديما تبدا بصورة I مستقلة."] }
    ])
  ], VID_p03);

  /* ---------- p04 Motion estimation & MPEG standards ---------- */
  pg("p04", ["Motion estimation (Block Matching) and the MPEG family", "Estimation de mouvement (Block Matching) et famille MPEG", "تقدير الحركة (Block Matching) وعائلة معايير MPEG"], [
    H(["1. Motion estimation and compensation (Block Matching)", "1. Estimation et compensation de mouvement (Block Matching)", "1. تقدير وتعويض الحركة"]),
    P(["To encode a P frame from a reference frame I_R, MPEG splits the current frame into 16x16 macroblocks. For each macroblock, the encoder searches a window in I_R to find the closest matching block (Block Matching, minimizing SAD or MSE). The shift (dx, dy) is the motion vector. The predicted frame is I_C(x, y) = I_R(x - dx, y - dy), and MPEG encodes only the motion vectors plus the prediction error (residual) I_current - I_C (via DCT + quantization).", "Pour coder une image P depuis une référence I_R, MPEG découpe en macroblocs 16x16 et cherche le bloc le plus proche dans une fenêtre de I_R (Block Matching). Le décalage (dx, dy) est le vecteur de mouvement. MPEG ne transmet que ce vecteur et l'erreur de prédiction résiduelle I - I_C.", "باش نشفّرو صورة P من المرجع، MPEG يقسمها لماكروبلوكات 16x16 ويلوّج على أقرب بلوك في الصورة المرجعية (Block Matching). الإزاحة (dx, dy) هي متّجه الحركة، والمشفّر يبعث كان متّجهات الحركة والفرق الصغير المتبقّي."]),
    SL("comp_mpeg", "p018_1.webp", "Partie I · Compression MPEG · Slide 18", ["Slide 18: Motion estimation methods (Block Matching, Gradient, Phase correlation).", "Slide 18 : Méthodes d'estimation de mouvement (Block Matching, gradients, phase).", "السلايد 18: طرق تقدير الحركة وأهمّها Block Matching."]),
    M("I_C(x,y) = I_R(x - d_x, y - d_y), \\qquad E(x,y) = I_{\\text{curr}}(x,y) - I_C(x,y)", ["Motion-compensated prediction I_C and residual error E.", "Image compensée en mouvement I_C et erreur de prédiction E.", "الصورة المعوّضة بالحركة <bdi dir=\"ltr\">(Image compensée en mouvement)</bdi> وخطأ التوقّع <bdi dir=\"ltr\">(erreur de prédiction)</bdi>."]),
    H(["2. Evolution of the MPEG family", "2. Évolution de la norme MPEG", "2. تطوّر معايير MPEG"]),
    SL("comp_mpeg", "p034_1.webp", "Partie I · Compression MPEG · Slide 34", ["Slide 34: MPEG-1 (CD-ROM, 1.5 Mbps) and MPEG-2 (DVD, HDTV).", "Slide 34 : MPEG-1 (CD-ROM) et MPEG-2 (DVD, TV HD).", "السلايد 34: معايير MPEG-1 و MPEG-2."]),
    TB([["Standard", "Norme", "المعيار"], ["Target & Bitrate", "Cible et débit", "الاستعمال والصبيب <bdi dir=\"ltr\">(débit)</bdi>"], ["Key feature", "Particularité", "الميزة الأساسية"]], [
      ["MPEG-1", ["CD-ROM storage, ~1.5 Mbps (352x288)", "Stockage CD-ROM, ~1,5 Mbit/s", "التخزين على CD-ROM"], ["Random access, MP3 audio", "Accès aléatoire, audio MP3", "وصول عشوائي وصوت MP3"]],
      ["MPEG-2", ["DVD, broadcast TV, HDTV", "DVD, télévision numérique, HDTV", "الـ DVD والتلفزة الرقمية"], ["Interlaced video support", "Vidéo entrelacée", "دعم البثّ التلفزي"]],
      ["MPEG-4 (H.264)", ["Mobile multimedia, videoconferencing (5 kbps - 5 Mbps)", "Visioconférence, mobile", "الهواتف والأنترنات"], ["Object-oriented scene coding", "Codage orienté objets", "ترميز موجّه للأجسام <bdi dir=\"ltr\">(Codage orienté objets)</bdi>"]],
      ["MPEG-7", ["Multimedia content description (NOT a codec!)", "Description de contenu (PAS un codec !)", "وصف المحتوى <bdi dir=\"ltr\">(Description de contenu)</bdi> والبحث (موش ضغط!)"], ["Standard descriptors (color, texture, shape) for CBIR!", "Descripteurs standard (couleur, texture, forme) pour CBIR", "معيار الواصفات البصرية <bdi dir=\"ltr\">(Descripteurs)</bdi> للبحث في الصور"]]
    ], ["MPEG standards from Slides 34-36. Note MPEG-7 bridges directly to Module 3 (CBIR)!", "Normes MPEG (Slides 34-36). MPEG-7 fait le lien direct avec l'indexation !", "معايير MPEG؛ لاحظ إنّو MPEG-7 يربطنا طول بالموديل 3 متاع الفهرسة!"]),
    C("intuition", ["Exam trap: MPEG-7 is NOT a video compression algorithm!", "Piège d'examen : MPEG-7 n'est PAS un algorithme de compression !", "فخّ امتحان: MPEG-7 موش خوارزمية ضغط!"], ["MPEG-1, 2 and 4 compress video/audio bitstreams. MPEG-7 standardizes metadata and visual descriptors (like Color Layout!) to search and index multimedia databases.", "MPEG-1, 2 et 4 compressent la vidéo ; MPEG-7 normalise la description du contenu (dont Color Layout) pour la recherche multimédia.", "معايير MPEG-1 و 2 و 4 للضغط، أما MPEG-7 فهو معيار لوصف وفهرسة المحتوى البصري!"]),
    SV('<svg viewBox="0 0 540 140" xmlns="http://www.w3.org/2000/svg"><g font-size="12" fill="currentColor"><rect x="15" y="25" width="130" height="80" rx="6" fill="#56B4E922" stroke="#0072B2"/><text x="26" y="48">Reference I_R</text><rect x="35" y="58" width="26" height="26" fill="#E69F0066" stroke="#E69F00"/><rect x="195" y="25" width="130" height="80" rx="6" fill="#8E6C8A22" stroke="#8E6C8A"/><text x="206" y="48">Current I_curr</text><rect x="245" y="68" width="26" height="26" fill="#E69F0066" stroke="#E69F00"/><path class="flow" d="M61 71 L245 81" stroke="#D55E00" stroke-width="2" fill="none"/><text x="112" y="122" fill="#D55E00">Motion vector (dx, dy)</text><rect x="365" y="35" width="160" height="60" rx="6" fill="#009E7322" stroke="#009E73"/><text x="376" y="60">Transmit ONLY:</text><text x="376" y="80">(dx, dy) + small residual E</text></g></svg>', ["Block matching finds the motion vector (dx, dy) so only a tiny residual needs coding.", "Le block matching trouve (dx, dy) : seule une faible erreur résiduelle est codée.", "البحث عن البلوك يعطينا متّجه الحركة (dx, dy) والفرق الصغير."]),
    C("example", ["Worked example: static vs moving macroblock", "Exemple : macrobloc fixe vs en mouvement", "مثال: ماكروبلوك ثابت ضدّ متحرّك"], ["For a static background wall, (dx, dy) = (0, 0) and residual E = 0 -> almost 0 bits! For a car moving 6 pixels right, (dx, dy) = (6, 0) and E is tiny -> huge savings compared to re-encoding 256 pixels.", "Sur un mur fixe, (dx, dy) = (0, 0) et E = 0 -> presque 0 bit ! Sur une voiture décalée de 6 px, (dx, dy) = (6, 0) et E est minime.", "لحيط ثابت، الحركة (0,0) والفرق صفر! لكرهبة تحرّكت 6 بكسلات، نبعثو (6,0) وفرق صغير برك."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["What is the size of a luminance macroblock in MPEG?", "Quelle est la taille d'un macrobloc de luminance en MPEG ?", "قدّاش حجم الماكروبلوك في الإضاءة في MPEG؟"], o: [["4x4 pixels", "4x4 pixels", "مقاس 4x4 بكسلات"], ["8x8 pixels", "8x8 pixels", "مقاس 8x8 بكسلات"], ["16x16 pixels", "16x16 pixels", "مقاس 16x16 بكسل"]], a: 2, w: [["Too small.", "Trop petit.", "صغير برشا."], ["8x8 is a DCT block (and chrominance macroblock).", "8x8 est un bloc DCT (et chrominance).", "8x8 هو بلوك DCT."], OK], e: ["A macroblock covers 16x16 pixels in Y (four 8x8 blocks) and 8x8 in Cb, Cr.", "Un macrobloc couvre 16x16 en luminance Y et 8x8 en chrominance.", "الماكروبلوك 16x16 في الإضاءة Y و 8x8 في اللون."] },
      { q: ["Which MPEG standard is dedicated to multimedia content description and search?", "Quelle norme MPEG est dédiée à la description et la recherche multimédia ?", "أما معيار MPEG مخصّص لوصف والبحث في الملتيميديا؟"], o: [["MPEG-2", "MPEG-2", "MPEG-2"], ["MPEG-4", "MPEG-4", "MPEG-4"], ["MPEG-7", "MPEG-7", "MPEG-7"]], a: 2, w: [["MPEG-2 is DVD/TV video compression.", "MPEG-2 sert au DVD et à la TV.", "هذاك للبثّ التلفزي."], ["MPEG-4 is object-based video compression.", "MPEG-4 compresse la vidéo mobile.", "هذاك لضغط الفيديو."], OK], e: ["MPEG-7 defines standard visual descriptors (color, texture, shape, motion).", "MPEG-7 normalise les descripteurs visuels.", "معيار MPEG-7 يوحّد الواصفات البصرية للبحث."] }
    ])
  ]);

  /* ---------- p05 quiz ---------- */
  pg("p05", ["Graded QCM: Video compression (MJPEG & MPEG)", "QCM noté : Compression vidéo (MJPEG et MPEG)", "أسئلة اختيار منقّطة: ضغط الفيديو <bdi dir=\"ltr\">(Compression vidéo)</bdi>"], [
    Q(["Module 2 Graded Quiz", "QCM noté : Vidéo", "اختبار الموديل 2: ضغط الفيديو"], [
      { q: ["MPEG exploits:", "MPEG exploite :", "معيار MPEG يستغل:"], o: [["Spatial redundancy only", "La redondance spatiale seule", "التكرار المكاني برك"], ["Temporal redundancy only", "La redondance temporelle seule", "التكرار الزماني برك"], ["Both spatial and temporal redundancy", "Les redondances spatiale et temporelle", "التكرار المكاني والزماني مع بعضهم"]], a: 2, w: [["That is MJPEG.", "C'est MJPEG.", "هذاك MJPEG."], ["I frames use spatial compression.", "Les images I utilisent le spatial.", "صور I تستعمل الضغط المكاني."], OK], e: ["I frames exploit spatial redundancy; P and B frames also exploit temporal redundancy.", "I exploite le spatial ; P et B exploitent aussi le temporel.", "صور I للمكاني و P و B للزماني."] },
      { q: ["What is the GOP length of: I B B P B B P B B P B B I B B... ?", "Quelle est la longueur du GOP : I B B P B B P B B P B B I B B... ?", "قدّاش طول الـ GOP في السلسلة I B B P B B P B B P B B I...؟"], o: [["3", "3", "3"], ["12", "12", "12"], ["15", "15", "15"]], a: 1, w: [["3 is the distance between I/P anchor frames (M=3).", "3 est la distance entre références (M=3).", "3 هي المسافة بين I و P."], OK, ["Count from first I to last B before next I: 1 + 3 + 8 = 12.", "De I jusqu'au dernier B avant le I suivant : 12.", "احسب من I الأوّل لآخر B قبل I الجاي: 12."]], e: ["1 I + 3 P + 8 B = 12 frames.", "1 I + 3 P + 8 B = 12 images.", "المجموع 1 + 3 + 8 = 12 صورة."] },
      { q: ["Why does MPEG insert an I frame periodically (e.g. every 12-15 frames)?", "Pourquoi MPEG insère-t-il périodiquement une image I ?", "علاش MPEG يحطّ صورة I كل 12 ولا 15 صورة؟"], o: [["To allow random access and stop error propagation", "Pour permettre l'accès aléatoire et stopper la propagation des erreurs", "باش يسمح بالوصول العشوائي ويوقف انتشار الأخطاء"], ["Because I frames are the smallest", "Parce que les images I sont les plus petites", "خاطر صور I هي الأصغر"], ["To remove audio", "Pour supprimer l'audio", "باش ينحّي الصوت"]], a: 0, w: [OK, ["I frames are the LARGEST.", "Les images I sont les plus GROSSES.", "صور I هي الأكبر."], ["Unrelated to audio.", "Sans rapport avec l'audio.", "ما عندوش علاقة بالصوت."]], e: ["I frames reset prediction dependencies.", "Les images I réinitialisent les dépendances.", "صور I تعيد البداية من الصفر وتوقف الأخطاء."] },
      { q: ["If you increase the ratio of P frames to I frames in a GOP:", "Si on augmente le nombre d'images P par rapport aux I dans un GOP :", "كان نزيدو عدد صور P مقارنة بـ I في نفس الـ GOP:"], o: [["File size increases and quality improves", "La taille augmente et la qualité s'améliore", "الحجم يكبر والجودة تتحسّن"], ["File size decreases and quality slightly degrades", "La taille diminue et la qualité est légèrement moins bonne", "الحجم ينقص والجودة تنقص شويّة"], ["Both size and quality stay identical", "Taille et qualité restent identiques", "يبقاو كيف ما هوما"]], a: 1, w: [["P frames are smaller than I frames.", "P est plus petite que I.", "صور P أصغر من I."], OK, ["Trade-off between bitrate and quality.", "Compromis débit/qualité.", "مقايضة بين الحجم والجودة."]], e: ["Exam Jan 2017 Q5: smaller size, slightly lower quality.", "Examen jan 2017 Q5 : taille réduite, qualité légèrement moindre.", "امتحان جانفي 2017 Q5: الحجم ينقص والجودة تنقص شويّة."] },
      { q: ["A B frame is predicted from:", "Une image B est prédite à partir de :", "صورة B تتوقّع انطلاقا من:"], o: [["No other frame", "Aucune autre image", "حتّى صورة أخرى"], ["Previous I/P frame only", "L'image I/P précédente uniquement", "الصورة السابقة برك"], ["Both past and future I/P frames", "Les images I/P passée ET future", "الصورة السابقة والجاية مع بعضهم"]], a: 2, w: [["That is an I frame.", "C'est une image I.", "هذيك صورة I."], ["That is a P frame.", "C'est une image P.", "هذيك صورة P."], OK], e: ["B stands for Bidirectional.", "B signifie Bidirectionnelle.", "الحرف B معناه ثنائية الاتجاه."] },
      { q: ["Which two criteria are used to evaluate a video compression algorithm (Exam Feb 2017 Ex 3)?", "Quels sont les deux critères d'évaluation d'un algorithme de compression vidéo ?", "شنوّة المعيارين الأساسيين لتقييم ضغط الفيديو؟"], o: [["Compression ratio (bitrate) and visual quality (distortion)", "Taux de compression (débit) et qualité visuelle (distorsion)", "نسبة الضغط (الصبيب) والجودة البصرية"], ["Color space and filename", "Espace couleur et nom du fichier", "فضاء الألوان واسم الملف"], ["Frame height and width only", "Hauteur et largeur uniquement", "الطول والعرض برك"]], a: 0, w: [OK, ["Not performance metrics.", "Pas des critères de performance.", "موش مقاييس أداء."], ["Resolution is an input.", "La résolution est une donnée d'entrée.", "الدقّة معطى موش مقياس."]], e: ["Rate-distortion trade-off: bitrate/compression ratio vs quality (plus complexity/robustness).", "Compromis débit-distorsion : taux de compression et qualité.", "المقايضة بين نسبة الضغط والجودة."] },
      { tf: true, q: ["In MPEG, transmission order can differ from chronological display order when B frames are used.", "En MPEG, l'ordre de transmission diffère de l'ordre d'affichage en présence d'images B.", "في MPEG، ترتيب الإرسال يتبدّل على ترتيب العرض كي نستعملو صور B."], e: ["The future reference P/I frame must arrive before the B frames that depend on it.", "L'image de référence future doit être reçue avant les B qui en dépendent.", "المرجع الجاي لازم يوصل قبل صور B."] },
      { q: ["Block matching searches for:", "Le block matching cherche :", "خوارزمية Block Matching تلوّج على:"], o: [["The best matching 16x16 macroblock in the reference frame to get a motion vector", "Le macrobloc 16x16 le plus proche dans l'image de référence (vecteur de mouvement)", "أقرب ماكروبلوك 16x16 في الصورة المرجعية باش تلقى متّجه الحركة"], ["The Huffman tree of the frame", "L'arbre de Huffman de l'image", "شجرة هوفمان"], ["The RGB histogram", "L'histogramme RVB", "الهيستوغرام"]], a: 0, w: [OK, ["Huffman is entropy coding.", "Huffman est du codage entropique.", "هوفمان للترميز الإنتروبي."], ["Histograms are used in CBIR.", "Les histogrammes servent en CBIR.", "الهيستوغرام متاع البحث."]], e: ["Motion estimation produces (dx, dy) motion vectors per macroblock.", "L'estimation de mouvement fournit le vecteur (dx, dy).", "تقدير الحركة يعطي متّجه الحركة لكل ماكروبلوك."] }
    ], true),
    { t: "h2", text: { en: "Flashcards", fr: "Cartes de révision", aeb: "بطاقات المراجعة" } },
    {
      t: "flash",
      cards: [
        {
          id: "m2f1",
          q: { en: "MJPEG or MPEG?", fr: "MJPEG ou MPEG ?" },
          a: { en: "MJPEG compresses each frame alone (spatial redundancy). MPEG also uses the likeness between frames (temporal).",
            fr: "MJPEG compresse chaque image seule (redondance spatiale). MPEG utilise aussi la ressemblance entre images (temporelle)." }
        },
        {
          id: "m2f2",
          q: { en: "One advantage of MJPEG?", fr: "Un avantage de MJPEG ?" },
          a: { en: "Each frame can be reached and edited directly, because none depends on another.",
            fr: "On accède à chaque image et on la modifie directement, car aucune ne dépend d'une autre." }
        },
        {
          id: "m2f3",
          q: { en: "I, P, B: who refers to whom?", fr: "I, P, B : qui fait référence à qui ?" },
          a: { en: "I: nobody. P: the previous I or P. B: the previous and the next I or P.",
            fr: "I : personne. P : l'image I ou P précédente. B : l'image I ou P précédente et la suivante." }
        },
        {
          id: "m2f4",
          q: { en: "Order the sizes of I, P and B.", fr: "Classe les tailles de I, P et B." },
          a: { en: "I is the largest, then P, then B, which is the smallest.", fr: "I est la plus grande, puis P, puis B, la plus petite." }
        },
        {
          id: "m2f5",
          q: { en: "What is a GOP?", fr: "Qu'est-ce qu'un GOP ?" },
          a: { en: "The frames from one I frame up to the one before the next I. Often 12 to 15 frames.",
            fr: "Les images depuis une image I jusqu'à celle qui précède la I suivante. Souvent 12 à 15 images." }
        },
        {
          id: "m2f6",
          q: { en: "Display order I B B P. In which order are they sent?", fr: "Ordre d'affichage I B B P. Dans quel ordre sont-elles transmises ?" },
          a: { en: "I P B B: the B frames need the P that follows them.", fr: "I P B B : les images B ont besoin de la P qui les suit." }
        },
        {
          id: "m2f7",
          q: { en: "IBBPBBPBBPBB at 24 frames per second: how many of each type per second?",
            fr: "IBBPBBPBBPBB à 24 images par seconde : combien de chaque type par seconde ?" },
          a: { en: "Two GOPs per second: 2 I, 6 P, 16 B.", fr: "Deux GOP par seconde : 2 I, 6 P, 16 B." }
        },
        {
          id: "m2f8",
          q: { en: "What does block matching search for?", fr: "Que cherche le block matching ?" },
          a: { en: "For a 16x16 macroblock, the closest block in the reference frame. The shift is the motion vector.",
            fr: "Pour un macrobloc 16x16, le bloc le plus proche dans l'image de référence. Le décalage est le vecteur de mouvement." }
        },
        {
          id: "m2f9",
          q: { en: "What is really coded for a P frame?", fr: "Que code-t-on vraiment pour une image P ?" },
          a: { en: "The motion vectors and the prediction error (DCT and quantisation).",
            fr: "Les vecteurs de mouvement et l'erreur de prédiction (DCT et quantification)." }
        },
        {
          id: "m2f10",
          q: { en: "Is MPEG-7 a codec?", fr: "MPEG-7 est-il un codec ?" },
          a: { en: "No. It describes the content (colour, texture, shape) to search for it. MPEG-1, 2 and 4 compress.",
            fr: "Non. Il décrit le contenu (couleur, texture, forme) pour le rechercher. MPEG-1, 2 et 4 compressent." }
        }
      ]
    }
  ]);

  /* ---------- p06 exam Jan 2017 Ex 2B ---------- */
  pg("p06", ["Past exam: Wided Miled Jan 2017 — Exercise 2 Part B (MPEG GOP)", "Examen : Wided Miled jan 2017 — Exercice 2 Partie B (GOP MPEG)", "امتحان جانفي 2017 — التمرين 2 الجزء ب (MPEG GOP)"], [
    {
      t: "callout",
      kind: "warning",
      title: { en: "No official correction for this exam", fr: "Pas de corrigé officiel pour cet examen", aeb: "ما فمّاش إصلاح رسمي للامتحان هذا" },
      text: { en: "This is Part B of the exam of 04/01/2017 (W. Miled); Part A is in module 1. The paper prints no marks and we have no official correction: the answers are proposed. The duration of 15 minutes given in the text is not used by any question of the paper.",
        fr: "Ceci est la partie B de l'examen du 04/01/2017 (W. Miled) ; la partie A est dans le module 1. Le sujet n'indique aucun barème et nous n'avons pas de corrigé officiel : les réponses sont proposées. La durée de 15 minutes donnée dans l'énoncé ne sert à aucune question du sujet.",
        aeb: "هذا الجزء <bdi dir=\"ltr\">B</bdi> من امتحان 04/01/2017 (<bdi dir=\"ltr\">W. Miled</bdi>)؛ الجزء <bdi dir=\"ltr\">A</bdi> في الموديول 1. الورقة ما فيهاش الأعداد وما عندناش إصلاح رسمي: الأجوبة مقترحة. المدّة 15 دقيقة اللي في النصّ ما يستعملها حتّى سؤال." }
    },
    EXR({
      title: ["Exam Jan 2017 (Principale) - Exercise 2 Part B (MPEG)", "Examen janvier 2017 (Principale) - Exercice 2 Partie B (MPEG)", "امتحان جانفي 2017 - التمرين 2 الجزء ب (MPEG)"],
      source: "Examen Wided Miled · 04/01/2017 (Principale) · Exercice 2 Partie B",
      scan: "assets/img/exams/indexation/miled_2017_ex2b.webp",
      scanCaption: ["Original scan of Exercise 2 Part B (04/01/2017).", "Scan original de l'Exercice 2 Partie B (04/01/2017).", "الصورة الأصلية للجزء ب من التمرين 2."],
      statement: [
        "Translation:\nPart B: It is decided to adopt the MPEG algorithm to compress a video sequence of 15 minutes at 24 images/seconds.\n7. Recall the objective of this compression method.\nLet a sequence of the video stream be subdivided into GOPs (Group Of Pictures) according to the principle of MPEG:\nI B B P B B P B B P B B I B B P B B...\n8. Give the definition of a GOP then state the length of the GOP for this stream.\n9. Define the characteristics of the three types of pictures (I, B, P) contained in a GOP.\n10. Compute the number of I, P and B pictures contained in one second of this video",
        "Partie B : On décide d'adopter l'algorithme MPEG pour compresser une séquence vidéo de 15 minutes à 24 images/secondes.\n7. Rappeler l'objectif de cette méthode de compression.\nSoit une séquence du flux vidéo subdivisée en GOPs (Group Of Pictures) selon le principe de MPEG :\nI B B P B B P B B P B B I B B P B B...\n8. Donner la définition d'un GOP puis préciser la longueur du GOP relatif à ce flux.\n9. Définir les caractéristiques des trois types d'images (I, B, P) contenues dans un GOP.\n10. Calculer le nombre d'images I, P et B contenues dans une seconde de cette vidéo",
        "ترجمة بالتونسي للنصّ الأصلي (النصّ الرسمي هو الفرنسي):\nالجزء ب: قرّرنا نعتمدو الخوارزمية <bdi dir=\"ltr\">(MPEG)</bdi> باش نضغطو سلسلة فيديو طولها 15 دقيقة بـ 24 تصويرة في الثانية.\nالسؤال 7. فكّر بالهدف متاع طريقة الضغط هاذي.\nعندنا سلسلة من تدفّق الفيديو مقسومة لـ <bdi dir=\"ltr\">GOPs (Group Of Pictures)</bdi> حسب مبدأ <bdi dir=\"ltr\">MPEG</bdi>:\nالسلسلة <bdi dir=\"ltr\">I B B P B B P B B P B B I B B P B B...</bdi>\nالسؤال 8. اعطي تعريف <bdi dir=\"ltr\">GOP</bdi> وبعد حدّد طول <bdi dir=\"ltr\">GOP</bdi> متاع التدفّق هذا.\nالسؤال 9. عرّف خصائص الأنواع الثلاثة متاع التصاور <bdi dir=\"ltr\">(I, B, P)</bdi> اللي موجودين في <bdi dir=\"ltr\">GOP</bdi>.\nالسؤال 10. احسب عدد التصاور <bdi dir=\"ltr\">I</bdi> و <bdi dir=\"ltr\">P</bdi> و <bdi dir=\"ltr\">B</bdi> اللي موجودين في ثانية وحدة من الفيديو هذا"
      ],
      official: false,
      sol: [
        ST([
          [["7. Objective of MPEG: reduce video bitrate dramatically by exploiting BOTH spatial redundancy (within each frame, like JPEG) and temporal redundancy (between consecutive frames via motion estimation/compensation), without perceptible loss.", "7. Objectif de MPEG : réduire fortement le débit vidéo en exploitant à la fois la redondance spatiale (intra) et temporelle (inter, estimation de mouvement).", "7. هدف MPEG: تقليص حجم الفيديو باستغلال التكرار المكاني والزماني مع بعضهم."], ""],
          [["8. GOP definition & length: a Group Of Pictures is a repeating pattern starting with an I frame up to the next I frame. Counting: I(1) B(2) B(3) P(4) B(5) B(6) P(7) B(8) B(9) P(10) B(11) B(12) -> GOP length = 12 frames (1 I, 3 P, 8 B).", "8. GOP : séquence répétitive débutant par une image I jusqu'à la suivante. Longueur = 12 images (1 I, 3 P, 8 B).", "8. طول الـ GOP هو 12 صورة (1 I، 3 P، 8 B)."], "L_{\\text{GOP}} = 1 + 3 + 8 = 12\\text{ images}"],
          [["9. Characteristics: I (Intra) = full reference frame coded spatially (JPEG-like), largest, enables random access; P (Predicted) = coded relative to previous I/P via forward motion compensation; B (Bidirectional) = coded relative to both past and future I/P, smallest size, highest compression.", "9. I (Intra) : autonome, type JPEG, point d'accès ; P (Prédite) : prédite depuis I/P précédente ; B (Bidirectionnelle) : prédite depuis passée et future, la plus compacte.", "9. صورة I كاملة ومستقلة، صورة P من السابق، وصورة B من السابق والجاي وهي الأصغر."], ""],
          [["10. Frames per second at 24 fps: number of GOPs per second = 24 / 12 = 2 GOPs/s.", "10. À 24 im/s : 24 / 12 = 2 GOP par seconde.", "10. بسرعة 24 صورة/ثانية عندنا 24 / 12 = 2 GOP في الثانية:"], "\\text{I/s} = 2 \\times 1 = 2,\\quad \\text{P/s} = 2 \\times 3 = 6,\\quad \\text{B/s} = 2 \\times 8 = 16 \\quad (2+6+16=24)"]
        ]),
        {
          t: "p",
          text: { en: "<b>9, what each type needs.</b> I: coded alone like a JPEG image, the heaviest, entry point and barrier against errors. P: motion vectors + error with respect to the previous I or P. B: motion vectors + error with respect to the previous and the next I or P, the lightest; it is transmitted after the future image it needs, so the transmission order differs from the display order.",
            fr: "<b>9, ce dont chaque type a besoin.</b> I : codée seule comme une image JPEG, la plus lourde, point d'entrée et barrière contre les erreurs. P : vecteurs de mouvement + erreur par rapport à l'image I ou P précédente. B : vecteurs de mouvement + erreur par rapport aux images I ou P précédente et suivante, la plus légère ; elle est transmise après l'image future dont elle a besoin, donc l'ordre de transmission diffère de l'ordre d'affichage." }
        },
        {
          t: "table",
          head: [
            { en: "Question", fr: "Question" },
            { en: "Why this is right, and where the course says it", fr: "Pourquoi c'est juste, et où le cours le dit" }
          ],
          rows: [
            [
              "7",
              { en: "Compress the two kinds of redundancy and store only what changes from one image to the next (Compression MPEG, slide 12).",
                fr: "Compresser les deux types de redondances et ne stocker que ce qui change d'une image à l'autre (Compression MPEG, slide 12)." }
            ],
            [
              "8",
              { en: "From an I image to the next I image (Compression MPEG, slide 14). In I BB P BB P BB P BB | I there are 12 images before the second I.",
                fr: "D'une image I jusqu'à la prochaine image I (Compression MPEG, slide 14). Dans I BB P BB P BB P BB | I, il y a 12 images avant la deuxième I." }
            ],
            [
              "9",
              { en: "Compression MPEG, slides 15, 16, 32 and 33.", fr: "Compression MPEG, slides 15, 16, 32 et 33." }
            ],
            [
              "10",
              { en: "24 images per second / 12 images per GOP = 2 GOPs per second. Slide 15 also announces 2 to 3 I images per second.",
                fr: "24 images par seconde / 12 images par GOP = 2 GOP par seconde. La slide 15 annonce aussi 2 à 3 images I par seconde." }
            ]
          ]
        }
      ]
    })
  ]);

  /* ---------- p07 exam Feb 2017 Ex 3 ---------- */
  pg("p07", ["Past exam: Wided Miled Feb 2017 (Contrôle) — Exercise 3 (MJPEG vs MPEG)", "Examen : Wided Miled fév 2017 (Contrôle) — Exercice 3 (MJPEG vs MPEG)", "امتحان فيفري 2017 (تدارك) — التمرين 3 (MJPEG ضدّ MPEG)"], [
    {
      t: "callout",
      kind: "warning",
      title: { en: "No official correction for this exam", fr: "Pas de corrigé officiel pour cet examen", aeb: "ما فمّاش إصلاح رسمي للامتحان هذا" },
      text: { en: "Exercise 3 of the resit exam of 06/02/2017 (W. Miled); Exercises 1 and 2 are in module 0. No marks are printed and we have no official correction: the answers are proposed.",
        fr: "Exercice 3 de l'examen de contrôle du 06/02/2017 (W. Miled) ; les exercices 1 et 2 sont dans le module 0. Aucun barème n'est imprimé et nous n'avons pas de corrigé officiel : les réponses sont proposées.",
        aeb: "التمرين 3 من امتحان التدارك 06/02/2017 (<bdi dir=\"ltr\">W. Miled</bdi>)؛ التمرين 1 و 2 في الموديول 0. ما فمّاش أعداد مكتوبة وما عندناش إصلاح رسمي: الأجوبة مقترحة." }
    },
    EXR({
      title: ["Exam Feb 2017 (Contrôle) - Exercise 3: MJPEG vs MPEG", "Examen février 2017 (Contrôle) - Exercice 3 : MJPEG vs MPEG", "امتحان فيفري 2017 (تدارك) - التمرين 3"],
      source: "Examen Wided Miled · 06/02/2017 (Contrôle) · Exercice 3",
      scan: "assets/img/exams/indexation/miled_2017c_ex3.webp",
      scanCaption: ["Original scan of Exercise 3 (Wided Miled, 06/02/2017).", "Scan original de l'Exercice 3 (Wided Miled, 06/02/2017).", "الصورة الأصلية للتمرين 3."],
      statement: [
        "Translation:\nExercise 3:\n1. What are the two criteria for evaluating the performance of a video compression algorithm. Explain.\n2. Give the principle of the MJPEG compression algorithm.\n3. Give the principle of the MPEG compression algorithm.\n4. Compare the two algorithms MJPEG and MPEG. Justify",
        "Exercice3:\n1. Quels sont les deux critères d'évaluation des performances d'un algorithme de compression vidéo. Expliquer.\n2. Donner le principe de l'algorithme de compression MJPEG.\n3. Donner le principe de l'algorithme de compression MPEG.\n4. Comparer les deux algorithmes MJPEG et MPEG. Justifier",
        "ترجمة بالتونسي للنصّ الأصلي (النصّ الرسمي هو الفرنسي):\nالتمرين 3:\nالسؤال 1. شنوّة هوما المعيارين متاع تقييم أداء خوارزمية ضغط فيديو؟ فسّر.\nالسؤال 2. اعطي مبدأ خوارزمية الضغط <bdi dir=\"ltr\">(MJPEG)</bdi>.\nالسؤال 3. اعطي مبدأ خوارزمية الضغط <bdi dir=\"ltr\">(MPEG)</bdi>.\nالسؤال 4. قارن بين الخوارزميتين <bdi dir=\"ltr\">MJPEG</bdi> و <bdi dir=\"ltr\">MPEG</bdi>. علّل"
      ],
      official: false,
      sol: [
        LI([
          ["1. Two main criteria: (a) Compression ratio / bitrate (how much the video volume/bandwidth is reduced) and (b) Visual quality / distortion (fidelity of reconstructed frames, measured objectively by MSE/PSNR or subjectively by human viewers). Both are in trade-off (plus complexity/latency).", "1. Deux critères majeurs : (a) Taux de compression / débit (réduction du volume) et (b) Qualité visuelle / distorsion (PSNR ou perception humaine). Compromis débit-qualité.", "1. المعيارين هوما نسبة الضغط (الصبيب) والجودة البصرية (التشويه بـ PSNR ولا العين)."],
          ["2. MJPEG (Motion JPEG): compresses every frame of the video independently as a still JPEG image (8x8 DCT, quantization, zig-zag, RLE, Huffman). Uses ONLY intra-frame (spatial) coding.", "2. MJPEG : compresse chaque image indépendamment selon JPEG (codage intra / spatial uniquement).", "2. مبدأ MJPEG: يضغط كل صورة وحدها بـ JPEG (تكرار مكاني برك)."],
          ["3. MPEG: divides the stream into GOPs (I, P, B frames). I frames use spatial intra-coding; P and B frames use temporal inter-coding via motion estimation/compensation (block matching) on 16x16 macroblocks + coding of motion vectors and residual error.", "3. MPEG : organise le flux en GOP (images I, P, B) combinant codage spatial (I) et codage temporel par estimation/compensation de mouvement (P, B).", "3. مبدأ MPEG: يقسم الفيديو لـ GOP (صور I و P و B) ويستغل التكرار المكاني والزماني بتقدير الحركة."],
          ["4. Comparison: MPEG achieves a much higher compression ratio (3x to 10x smaller files than MJPEG at equal quality) because it exploits temporal redundancy, making it ideal for streaming, DVD and TV. MJPEG is simpler, faster, has lower latency and instant random access to every frame (no inter-frame dependency), making it preferred in video editing studios.", "4. Comparaison : MPEG offre un taux de compression nettement supérieur (streaming, TV, stockage) grâce à la redondance temporelle. MJPEG est plus simple, plus rapide et permet un accès aléatoire immédiat (montage vidéo).", "4. المقارنة: MPEG يضغط أكثر برشا وباهي للبثّ والتخزين، أما MJPEG أبسط وأسرع وباهي للمونتاج خاطر كل صورة مستقلة."]
        ]),
        {
          t: "table",
          head: [{ en: "Criterion", fr: "Critère" }, "MJPEG", "MPEG"],
          rows: [
            [
              { en: "Redundancy used", fr: "Redondance exploitée" },
              { en: "spatial only", fr: "spatiale seulement" },
              { en: "spatial and temporal", fr: "spatiale et temporelle" }
            ],
            [
              { en: "Images", fr: "Images" },
              { en: "I only", fr: "I seulement" },
              { en: "I, P, B in GOPs", fr: "I, P, B en GOP" }
            ],
            [
              { en: "Size at equal quality", fr: "Taille à qualité égale" },
              { en: "large", fr: "grande" },
              { en: "much smaller", fr: "bien plus petite" }
            ],
            [
              { en: "Computation", fr: "Calcul" },
              { en: "light, fast coding", fr: "léger, codage rapide" },
              { en: "heavy: motion estimation", fr: "lourd : estimation de mouvement" }
            ],
            [
              { en: "Random access", fr: "Accès aléatoire" },
              { en: "every image", fr: "à chaque image" },
              { en: "at the I images", fr: "aux images I" }
            ],
            [
              { en: "Lost data", fr: "Donnée perdue" },
              { en: "one image damaged", fr: "une image abîmée" },
              { en: "spreads until the next I", fr: "se propage jusqu'à la I suivante" }
            ],
            [
              { en: "Use", fr: "Usage" },
              { en: "editing studios", fr: "studios de montage" },
              { en: "broadcast, DVD, storage", fr: "diffusion, DVD, stockage" }
            ]
          ]
        },
        {
          t: "p",
          text: { en: "Number to remember, from TD2: 15 minutes at 30 images per second take 1 215 000 Kbytes in MJPEG and 263 250 Kbytes in MPEG, 4.6 times less.",
            fr: "Chiffre à retenir, tiré du TD2 : 15 minutes à 30 images par seconde font 1 215 000 Koctets en MJPEG et 263 250 Koctets en MPEG, soit 4,6 fois moins." }
        },
        {
          t: "table",
          head: [
            { en: "Question", fr: "Question" },
            { en: "Why this is right, and where the course says it", fr: "Pourquoi c'est juste, et où le cours le dit" }
          ],
          rows: [
            [
              "1",
              { en: "Compression rate, and quality or distortion, are the first criteria of the list on slide 8 of Généralités-Compression avec et sans pertes; the list also gives speed and complexity. Slide 13 states the compromise: lower rate, higher quality.",
                fr: "Le taux de compression, et la qualité ou distorsion, sont les premiers critères de la liste de la slide 8 de Généralités-Compression avec et sans pertes ; elle cite aussi la vitesse et la complexité. La slide 13 énonce le compromis : débit plus bas, qualité plus haute." }
            ],
            ["2", { en: "Compression MPEG, slides 10 and 11.", fr: "Compression MPEG, slides 10 et 11." }],
            [
              "3",
              { en: "Compression MPEG, slides 12 to 16, 32 and 33.", fr: "Compression MPEG, slides 12 à 16, 32 et 33." }
            ],
            [
              "4",
              { en: "Advantages and limits of MJPEG on slide 11, role of the I images on slide 15, MPEG-2 for television and DVD on slide 34.",
                fr: "Avantages et limites de MJPEG slide 11, rôle des images I slide 15, MPEG-2 pour la télévision et le DVD slide 34." }
            ]
          ]
        }
      ]
    })
  ]);

  /* ---------- p08 TD2 Parts B & C ---------- */
  pg("p08", ["TD2 Parts B & C solved: 15-minute video at 30 fps — MJPEG vs MPEG", "TD2 Parties B et C corrigées : vidéo 15 min à 30 im/s — MJPEG vs MPEG", "الأشغال المسيرة 2 الجزء ب وج: مقارنة حجم MJPEG و MPEG"], [
    {
      t: "callout",
      kind: "warning",
      title: { en: "No official correction for this TD", fr: "Pas de corrigé officiel pour ce TD", aeb: "ما فمّاش إصلاح رسمي لـ <bdi dir=\"ltr\">TD</bdi> هذا" },
      text: { en: "The TD sheet is complete but its correction is missing: the answers are proposed.",
        fr: "La feuille de TD est complète mais sa correction manque : les réponses sont proposées.",
        aeb: "ورقة الـ <bdi dir=\"ltr\">TD</bdi> كاملة أما الإصلاح <bdi dir=\"ltr\">(correction)</bdi> متاعها ناقص: الأجوبة مقترحة." }
    },
    {
      t: "exercise",
      title: { en: "TD2 - Parts B and C: MJPEG and MPEG video", fr: "TD2 - Parties B et C : vidéo MJPEG et MPEG" },
      source: "TD 2 Compression avec perte.pdf · Compression de données multimédia · Parties B et C",
      official: false,
      statement: { en: "Translation:\nPart B: MJPEG video compression\nWe decide to adopt the MJPEG algorithm to compress a video sequence of 15 minutes at 30 images/second.\nB.1. Recall the principle of the MJPEG technique.\nB.2. The size of a JPEG image is 45 Kbytes. Compute the size of this video.\nPart C: MPEG video compression\nThe 15-minute video sequence is divided into GOPs (Group Of Pictures) according to the MPEG principle:\nC.1. Recall the objective of this compression method.\nConsider a sequence of the video stream divided into GOPs:\nI B B P B B P B B P B B P B B I B B P B B P B B . . .\nC.2. Give the definition of a GOP, then state the length of the GOP of this stream.\nC.3. Define the characteristics of the three types of images (I, B, P) contained in a GOP.\nC.4. Compute the number of I, P and B images contained in one second of this video.\nConsidering that:\n- An I image has a size of 45 Kbytes,\n- A P image has a size which corresponds to a quarter (1/4) of the size of an I image\n- A B image has a size which corresponds to an eighth (1/8) of the size of an I image:\nC.5. Compute the size of 15 minutes of this video.\nC.6. Compare the performance of the two methods MPEG and MJPEG, justifying your answer.",
        fr: "Partie B : La compression vidéo MJPEG\nOn décide d'adopter l'algorithme MJPEG pour compresser une séquence vidéo de 15 minutes à 30 images/secondes.\nB.1. Rappeler le principe de la technique MJPEG.\nB.2. La taille d'une image JPEG est de 45 Koctets. Calculer la taille de cette vidéo.\nPartie C : La compression vidéo MPEG\nLa séquence vidéo de 15 minutes est subdivisée en GOPs (Group Of Pictures) selon le principe de MPEG :\nC.1. Rappeler l'objectif de cette méthode de compression.\nSoit une séquence du flux vidéo subdivisée en GOP :\nI B B P B B P B B P B B P B B I B B P B B P B B . . .\nC.2. Donner la définition d'un GOP puis préciser la longueur du GOP relatif à ce flux.\nC.3. Définir les caractéristiques des trois types d'images (I, B, P) contenues dans un GOP.\nC.4. Calculer le nombre d'images I, P et B contenues dans une seconde de cette vidéo\nEn considérant que :\n- Une image de type I a une taille de 45 Koctets,\n- Une image de type P a une taille qui correspond au quart (1/4) de la taille d'une image I\n- Une image B a une taille qui correspond au huitième (1/8) de la taille d'une image I :\nC.5. Calculer la taille de 15 minutes de cette vidéo.\nC.6. Comparez les performances des deux méthodes MPEG et MJPEG en justifiant votre réponse." },
      solution: {
        blocks: [
          {
            t: "p",
            text: { en: "<b>B.1.</b> Each image of the video is compressed alone, as a JPEG image (8x8 blocks, DCT, quantisation, RLE and Huffman). Only the spatial redundancy is used.",
              fr: "<b>B.1.</b> Chaque image de la vidéo est compressée seule, comme une image JPEG (blocs 8x8, DCT, quantification, RLE et Huffman). Seule la redondance spatiale est exploitée." }
          },
          {
            t: "p",
            text: { en: "<b>B.2.</b> 15 min = 900 s; 900 x 30 = 27 000 images; 27 000 x 45 = <b>1 215 000 Kbytes</b> = 1186.5 Mbytes = 1.16 Gbytes (divided by 1024 each time).",
              fr: "<b>B.2.</b> 15 min = 900 s ; 900 x 30 = 27 000 images ; 27 000 x 45 = <b>1 215 000 Koctets</b> = 1186,5 Mo = 1,16 Go (en divisant par 1024 à chaque fois)." }
          },
          {
            t: "p",
            text: { en: "<b>C.1.</b> Compress both redundancies, spatial and temporal, and store only what is modified from one image to the next.",
              fr: "<b>C.1.</b> Compresser les deux redondances, spatiale et temporelle, et ne stocker que ce qui est modifié d'une image à l'autre." }
          },
          {
            t: "p",
            text: { en: "<b>C.2.</b> A GOP is the sequence of images that starts with an I image and stops just before the next I image. Here: I BB P BB P BB P BB P BB = <b>15 images</b> (1 I, 4 P, 10 B).",
              fr: "<b>C.2.</b> Un GOP est la suite d'images qui commence par une image I et s'arrête juste avant la prochaine image I. Ici : I BB P BB P BB P BB P BB = <b>15 images</b> (1 I, 4 P, 10 B)." }
          },
          {
            t: "table",
            head: [
              "C.3",
              { en: "Coded with respect to", fr: "Codée par rapport à" },
              { en: "Role", fr: "Rôle" },
              { en: "Size", fr: "Taille" }
            ],
            rows: [
              [
                "I",
                { en: "itself (JPEG)", fr: "elle-même (JPEG)" },
                { en: "reference, random access, stops errors", fr: "référence, accès aléatoire, arrête les erreurs" },
                "45"
              ],
              [
                "P",
                { en: "the previous I or P", fr: "l'image I ou P précédente" },
                { en: "motion + prediction error, also a reference", fr: "mouvement + erreur de prédiction, sert aussi de référence" },
                "45/4 = 11.25"
              ],
              [
                "B",
                { en: "the previous and the next I or P", fr: "les images I ou P précédente et suivante" },
                { en: "the most compact, needs reordering", fr: "la plus compacte, demande un réordonnancement" },
                "45/8 = 5.625"
              ]
            ],
            caption: { en: "Sizes in Kbytes, from the statement.", fr: "Tailles en Koctets, d'après l'énoncé." }
          },
          {
            t: "p",
            text: { en: "<b>C.4.</b> 30 / 15 = 2 GOPs per second: <b>2 I, 8 P and 20 B</b> (total 30).",
              fr: "<b>C.4.</b> 30 / 15 = 2 GOP par seconde : <b>2 I, 8 P et 20 B</b> (total 30)." }
          },
          {
            t: "p",
            text: { en: "<b>C.5.</b> One GOP: 45 + 4 x 11.25 + 10 x 5.625 = 45 + 45 + 56.25 = 146.25 Kbytes. 900 s x 2 = 1800 GOPs. 1800 x 146.25 = <b>263 250 Kbytes</b> = 257.1 Mbytes.",
              fr: "<b>C.5.</b> Un GOP : 45 + 4 x 11,25 + 10 x 5,625 = 45 + 45 + 56,25 = 146,25 Koctets. 900 s x 2 = 1800 GOP. 1800 x 146,25 = <b>263 250 Koctets</b> = 257,1 Mo." }
          },
          {
            t: "p",
            text: { en: "<b>C.6.</b> 1 215 000 / 263 250 = <b>4.6</b>: MPEG is 4.6 times smaller, a saving of 78.3 %, because successive images look alike. Bit rate: 1350 Kbytes/s against 292.5 Kbytes/s. MJPEG keeps three advantages: fast coding, access to any image, and an error that stays in one image. So MJPEG for editing, MPEG for storage and broadcast.",
              fr: "<b>C.6.</b> 1 215 000 / 263 250 = <b>4,6</b> : MPEG est 4,6 fois plus petit, soit 78,3 % économisés, parce que les images successives se ressemblent. Débit : 1350 Koctets/s contre 292,5 Koctets/s. MJPEG garde trois avantages : codage rapide, accès à n'importe quelle image, et une erreur qui reste dans une seule image. Donc MJPEG pour le montage, MPEG pour le stockage et la diffusion." }
          },
          {
            t: "p",
            text: { en: "<i><b>Source:</b> Compression MPEG: slides 10 and 11 (B.1, C.6), slide 5 (size = images x size of one image), slide 12 (C.1), slide 14 (C.2), slides 15, 16, 32 and 33 (C.3). C.4 and C.5 are direct calculations.</i>",
              fr: "<i><b>Source :</b> Compression MPEG : slides 10 et 11 (B.1, C.6), slide 5 (taille = nombre d'images x taille d'une image), slide 12 (C.1), slide 14 (C.2), slides 15, 16, 32 et 33 (C.3). C.4 et C.5 sont des calculs directs.</i>" }
          }
        ]
      }
    }
  ]);
})();
