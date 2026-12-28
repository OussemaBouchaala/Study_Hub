/* apprentissage m5: Advanced IVA Architectures & Exam 2026 Synthesis */
(function () {
  var FA = function (s, noPre) {
    if (typeof s !== "string") return s;
    var parts = s.split(/(<bdi[^>]*>[\s\S]*?<\/bdi>|<[^>]+>|\$\$[\s\S]*?\$\$|\$[^$]*\$)/);
    for (var i = 0; i < parts.length; i += 2) {
      parts[i] = parts[i].replace(/[A-Za-z][A-Za-z0-9.\/=+·\-×²³^_]*(?:[ ]+[A-Za-z0-9.\/=+·\-×²³^_]+)*/g, function (m) {
        return '<bdi dir="ltr">(' + m + ')</bdi>';
      });
    }
    s = parts.join("");
    if (!noPre && !/^[\u0600-\u06FF]/.test(s)) s = "يعني " + s;
    return s;
  };
  var X = function (a, noPre) { if (!Array.isArray(a)) return a; if (a[0] === a[1] && a[1] === a[2]) return a[0]; return { en: a[0], fr: a[1], aeb: FA(a[2], noPre === true) }; };
  var XO = function (a) { return X(a, true); };
  var Bd = function (t) { return '<bdi dir="ltr">(' + t + ')</bdi>'; };
  var P = function (a) { return { t: "p", text: X(a) }; };
  var H = function (a) { return { t: "h2", text: X(a) }; };
  var C = function (k, ti, tx) { return { t: "callout", kind: k, title: X(ti), text: X(tx) }; };
  var M = function (tex, cap) { return { t: "math", tex: tex, caption: cap ? X(cap) : undefined }; };
  var LI = function (items, o) { return { t: "list", ordered: !!o, items: items.map(X) }; };
  var ST = function (items) { return { t: "steps", items: items.map(function (s) { return { text: X(s[0]), tex: s[1] }; }) }; };
  var TB = function (head, rows, cap) { return { t: "table", head: head.map(X), rows: rows.map(function (r) { return r.map(X); }), caption: cap ? X(cap) : undefined }; };
  var SV = function (svg, cap) { return { t: "svg", svg: svg, caption: X(cap) }; };
  var SL = function (folder, file, ref, cap) { return { t: "slide", src: "assets/img/cours/apprentissage/" + folder + "/" + file, ref: ref, caption: X(cap) }; };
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
  /* narrated video p02 start */
  var VID_p02 = VK.film(["U-Net: find the exact outline again", "U-Net : retrouver le contour exact", "يو نات: نرجّعو الحدود بالضبط"], function (n, L) {
    var K = VK, s = "", i, sz = [92, 66, 46, 32, 24], cy = [70, 163, 244, 312, 372], ex = [70, 150, 220, 285, 400], px = [256, 128, 64, 32, 16], ch = [64, 128, 256, 512, 1024], grid = [0, 12, 7, 4, 2];
    var inside = function (u, v) { var a = Math.atan2(v - 0.52, u - 0.5), d = Math.hypot(u - 0.5, v - 0.52); return d < 0.27 + 0.06 * Math.sin(3 * a) + 0.03 * Math.cos(5 * a); };
    var smooth = function (x, y, w) { var p = ""; for (var k = 0; k < 40; k++) { var a = k / 40 * 6.2832, d = 0.27 + 0.06 * Math.sin(3 * a) + 0.03 * Math.cos(5 * a); p += (k ? "L" : "M") + (x + w * (0.5 + d * Math.cos(a))).toFixed(1) + " " + (y + w * (0.52 + d * Math.sin(a))).toFixed(1); } return p + "Z"; };
    // a level: the picture seen with g x g pixels (0 = sharp, -1 = blurred outline)
    var tile = function (cx, cyy, w, g, st) {
      var x = cx - w / 2, y = cyy - w / 2, o = K.R(x, y, w, w, "#E9EEF4", null, 2);
      if (g > 0) { for (var a = 0; a < g; a++) for (var b = 0; b < g; b++) { var hit = 0; for (var q = 0; q < 9; q++) if (inside((a + (q % 3 + 0.5) / 3) / g, (b + (Math.floor(q / 3) + 0.5) / 3) / g)) hit++; if (hit) o += '<rect x="' + (x + a * w / g).toFixed(1) + '" y="' + (y + b * w / g).toFixed(1) + '" width="' + (w / g).toFixed(1) + '" height="' + (w / g).toFixed(1) + '" fill="' + K.v + '" opacity="' + (hit / 9).toFixed(2) + '"/>'; } }
      else if (g === 0) o += '<path d="' + smooth(x, y, w) + '" fill="' + K.v + '"/>';
      else o += [0.42, 0.36, 0.3, 0.24, 0.17].map(function (r) { return '<circle cx="' + cx + '" cy="' + cyy + '" r="' + (w * r).toFixed(1) + '" fill="' + K.v + '" opacity="0.28"/>'; }).join("");
      return o + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '" rx="2" fill="none" stroke="' + st + '" stroke-width="3"/>';
    };
    var mir = function (i) { return 800 - ex[i]; }, sharp = n >= 5;
    if (n === 1) {
      s += tile(220, 200, 250, 0, K.ink) + tile(590, 200, 250, 0, K.ink).replace(/#E9EEF4/, "#FFFFFF") + K.L(smooth(465, 75, 250), K.g, 7, null, "flow") + K.A(360, 200, 450, 200, K.ink, 5, "flow") + K.T(220, 372, L(["scan", "radio", "التصويرة"]), K.ink, 24) + K.T(590, 372, L(["exact outline?", "contour exact ?", "الحدود بالضبط؟"]), K.g, 24);
      return s;
    }
    // descent
    for (i = 0; i < 5; i++) {
      var e = (i ? K.A(ex[i - 1] + (i === 4 ? 20 : 6), cy[i - 1] + sz[i - 1] / 2 + 3, ex[i] - (i === 4 ? 18 : 4), cy[i] - (i === 4 ? 4 : sz[i] / 2 + 4), K.b, 4) : "") + tile(ex[i], cy[i], sz[i], grid[i], K.b);
      s += n === 2 ? K.N(e, i * 1.2) : e;
    }
    if (n === 2) for (i = 0; i < 5; i++) s += K.T(ex[i] + (i === 4 ? 24 : sz[i] / 2 + 14), cy[i] + (i === 4 ? 40 : 6), px[i] + " px", K.ink, 20, "start") + K.T(620, 76 + i * 44, ch[i] + L([" channels", " canaux", " قناة"]), K.b, 22);
    if (n === 3) s += K.H(372, 344, 56, 56, K.v) + tile(610, 170, 180, 2, K.v) + K.L("M430 366L520 262", K.v, 3, "6 6") + K.V(560, 312, 14, K.g) + K.T(640, 320, L(["what", "quoi", "شنوّة"]), K.g, 26) + K.X(560, 362, 13, K.v) + K.T(640, 370, L(["where", "où", "وين"]), K.v, 26);
    // climb
    if (n >= 4) {
      for (i = 3; i >= 0; i--) {
        var u = K.A(mir(i + 1) - (i === 3 ? -18 : 6), cy[i + 1] - (i === 3 ? 4 : sz[i + 1] / 2 + 3), mir(i) + (i === 3 ? -20 : 4), cy[i] + sz[i] / 2 + (i === 3 ? 0 : 6), K.g, 4) + tile(mir(i), cy[i], sz[i], sharp ? grid[i] : -1, K.g);
        s += n === 4 ? K.N(u, (3 - i) * 1.2) : u;
      }
      if (n === 4) s += K.H(mir(0) - 52, cy[0] - 52, 104, 104, K.v) + K.T(520, 76, L(["blurred", "flou", "مضبّبة"]), K.v, 26);
    }
    // skip connections
    if (n >= 5) for (i = 0; i < 4; i++) {
      var y = cy[i] - (i === 3 ? 6 : 0), a0 = ex[i] + sz[i] / 2 + 5, a1 = mir(i) - sz[i] / 2 - 5, l = K.A(a0, y, a1, y, K.o, n === 5 ? 6 : 4, n === 5 || n === 10 ? "flow" : null);
      s += n === 5 ? K.N(l, 0.4 + (3 - i) * 0.8) : n === 9 ? l : l;
      if (n >= 7) s += K.C(mir(i) - sz[i] / 2 - 34, y, 13, K.lp, K.p, 4);
    }
    if (n === 5) s += K.M("M120 70H680", K.v, 2.5, 9) + K.T(400, 54, "skip connection", K.o, 22);
    if (n === 6) s += K.R(270, 14, 260, 122, K.w, K.o, 8) + K.R(296, 34, 36, 50, K.lb, K.b, 3) + K.R(336, 34, 36, 50, K.lg, K.g, 3) + K.V(334, 112, 12, K.g) + K.R(420, 34, 36, 50, K.lb, K.b, 3) + K.T(468, 67, "+", K.ink, 26) + K.R(480, 34, 36, 50, K.lg, K.g, 3) + K.X(468, 110, 11, K.v) + K.T(400, 208, L(["side by side, not added", "côte à côte, pas additionnées", "بجنب بعضهم، موش مجموعين"]), K.ink, 21);
    if (n === 7) s += K.H(mir(0) - 100, 50, 40, 40, K.p) + K.T(400, 54, "attention gate", K.p, 22) + K.T(400, 104, L(["score from 0 to 1", "note de 0 à 1", "نوطة من 0 إلى 1"]), K.p, 21);
    if (n === 8) s += K.R(250, 14, 300, 130, K.w, K.p, 8) + K.R(266, 30, 18, 40, K.v, null, 3) + K.T(400, 58, "8 x 0.9 = 7.2", K.g, 26) + K.V(518, 48, 11, K.g) + K.R(266, 88, 18, 40, K.soft, null, 3) + K.T(400, 117, "8 x 0.1 = 0.8", K.v, 26) + K.X(518, 108, 10, K.v);
    if (n === 9) s += K.H(368, 342, 64, 62, K.v) + K.A(400, 398, 400, 416, K.v, 4) + K.B(330, 416, 140, 30, "2048", K.lv, K.v, 20) + K.T(140, 410, L(["sees wider", "voit plus large", "تشوف أوسع"]), K.g, 22) + K.T(655, 410, L(["many more weights", "bien plus de poids", "أوزان أكثر برشة"]), K.v, 22);
    if (n === 10) s += K.M("M70 70L150 163L220 244L285 312L400 372L515 312L580 244L650 163L730 70", K.v, 5, 11) + K.T(120, 410, L(["what", "quoi", "شنوّة"]), K.b, 26) + K.T(400, 54, L(["where", "où", "وين"]), K.o, 26) + K.T(400, 430, "U-Net", K.ink, 24);
    return s;
  }, [
    ["A doctor wants to colour a tumour exactly on a scan, pixel by pixel. Saying that there is one is not enough. The outline is needed.", "Un médecin veut colorier exactement une tumeur sur une radio, pixel par pixel. Dire qu'il y en a une ne suffit pas. Il faut son contour.", "طبيب يحب يلوّن ورم بالضبط في تصويرة، بيكسل ببيكسل. باش تقول فمّا ورم، هذا ما يكفيش. يلزم الحدود متاعو."],
    ["The network goes down. At each level it halves the size and doubles the channels: from two hundred and fifty-six pixels a side to sixteen. It understands more and more.", "Le réseau descend. À chaque étage, il divise la taille par deux et double les canaux : de deux cent cinquante-six pixels de côté à seize. Il comprend de mieux en mieux.", "الشبكة تهبط. في كل طابق، تنقّص الحجم على اثنين وتضاعف القنوات: من ميتين وستة وخمسين بيكسل حتى لستّاش. وكل مرّة تفهم أكثر."],
    ["But at the bottom, look at the shape: a few big squares. The network knows what it sees. It no longer knows exactly where the edge is.", "Mais tout en bas, regarde la forme : quelques gros carrés. Le réseau sait ce qu'il voit. Il ne sait plus où passe exactement le bord.", "أما اللوطة برشة، شوف الشكل: شويّة مربّعات كبار. الشبكة تعرف شنوّة تشوف. أما ما عادش تعرف الحد وين يعدّي بالضبط."],
    ["Then it goes back up and enlarges, level after level. But enlarging does not bring back lost details. If it is alone, the outline stays blurred.", "Ensuite, il remonte et agrandit, étage après étage. Mais agrandir ne ramène pas les détails perdus. S'il est tout seul, le contour reste flou.", "من بعد تطلع وتكبّر، طابق بعد طابق. أما التكبير ما يرجّعش التفاصيل اللي ضاعت. كان تقعد وحدها، الحدود تبقى مضبّبة."],
    ["So we build a bridge at each level. The skip connection copies the fine maps of the way down straight to the way up. The where joins the what again.", "Alors on tend un pont à chaque étage. La skip connection recopie les cartes fines de la descente directement vers la remontée. Le où rejoint le quoi.", "على هذاكا نبنيو قنطرة في كل طابق. الـ skip connection تنقل الخرائط الدقيقة من الهبطة للطلعة طول. الوين يتلاقى مع الشنوّة."],
    ["A word to watch in the exam: in U-Net the maps are concatenated, that is, placed side by side. They are not added, as they are in ResNet.", "Un mot à surveiller à l'examen : dans U-Net, les cartes sont concaténées, c'est-à-dire posées côte à côte. On ne les additionne pas, comme dans ResNet.", "كلمة رد بالك منها في الامتحان: في U-Net الخرائط نعملولهم concaténation، يعني نحطّوهم بجنب بعضهم. ما نجمعوهمش كيما في ResNet."],
    ["But the bridge also carries the useless background. The attention gate is a filter placed on the bridge. It gives each zone a score between zero and one.", "Mais le pont transporte aussi le décor inutile. L'attention gate est un filtre posé sur ce pont. Elle donne à chaque zone une note entre zéro et un.", "أما القنطرة تهز زادة الخلفية اللي ما تصلحش. الـ attention gate فلتر محطوط على القنطرة. تعطي لكل منطقة نوطة بين صفر وواحد."],
    ["A useful zone is worth eight, with a score of zero point nine: it goes through almost whole. The background is worth eight too, but with zero point one it nearly goes out.", "Une zone utile vaut huit, avec une note de zéro virgule neuf : elle passe presque entière. Le fond vaut huit aussi, mais avec zéro virgule un, il s'éteint presque.", "منطقة تصلح تساوي ثمانية، بنوطة صفر فاصل تسعة: تعدّي تقريب كاملة. الخلفية زادة تساوي ثمانية، أما بصفر فاصل واحد، تقريب تطفى."],
    ["And if we add one more level? The network sees wider, but it has many more weights. It is slower, and it can learn the training images by heart.", "Et si on ajoute un étage ? Le réseau voit plus large, mais il a bien plus de poids. Il est plus lent, et il peut apprendre par cœur les images d'entraînement.", "وكان نزيدو طابق؟ الشبكة تشوف أوسع، أما الأوزان يكثرو برشة. تولّي أبطأ، وتنجّم تحفظ تصاور التدريب عن ظهر قلب."],
    ["Remember the path: the way down gives the what, the bridge brings back the where, and attention chooses what goes through.", "Retiens le chemin : la descente donne le quoi, le pont ramène le où, et l'attention choisit ce qui passe.", "احفظ الطريق هذا: الهبطة تعطي الشنوّة، القنطرة ترجّع الوين، والـ attention تختار شنوّة اللي يعدّي."]
  ]);
  /* narrated video p02 end */
  var pg = function (id, sub, blocks, video) { SHContent.page("apprentissage.m5." + id, { subtitle: X(sub), video: video, blocks: blocks }); };
  var EXR = function (o) { return { t: "exercise", title: X(o.title), source: o.source, points: o.points, scan: o.scan, scanCaption: X(o.scanCaption), statement: o.statement, blocks: o.blocks, hint: X(o.hint), solution: { blocks: o.sol }, official: o.official }; };

  /* ---------- p01 story ---------- */
  pg("p01", ["Mastering the advanced IVA vision topics tested in Exam 2026 Questions 7 to 14", "Maîtriser les architectures IVA avancées de l'Examen 2026 (Questions 7 à 14)", "إتقان مواضيع IVA المتقدّمة في الأسئلة 7 حتى 14 من امتحان 2026"], [
    { t: "hero", src: "assets/img/schem/apprentissage/m5_hero.svg", title: X(["Advanced IVA Architectures & Exam 2026", "Architectures IVA avancées et Examen 2026", "معماريات " + Bd("IVA") + " المتقدّمة وامتحان 2026"]), text: X(["U-Net, Attention U-Net, LSTM loss curve extrapolation, AIoT efficiency, Re-Identification, satellite water estimation and pose foundation models.", "U-Net, Attention U-Net, extrapolation de perte par LSTM, efficacité AIoT, ré-identification, eau par satellite et modèles de fondation pour la pose.", "معمارية " + Bd("U-Net") + " وبوابات الانتباه، توقّع الخسارة بـ " + Bd("LSTM") + "، إعادة التعرّف، صور الأقمار للماء ونماذج الوضعية."]) },
    { t: "comic", panels: [
      { who: "youssef", say: X(["Dr. Karim, page 2 of Dorsaf Sebai's 2026 exam jumps into U-Net, Attention U-Net, LSTM loss curves, Re-Identification, satellite water estimation and pose foundation models!", "Dr. Karim, la page 2 de l'examen 2026 porte sur U-Net, Attention U-Net, LSTM, ré-identification, imagerie satellite pour l'eau et modèles de fondation pour la pose !", "دكتور كريم، الصفحة الثانية من امتحان 2026 فيها " + Bd("U-Net") + " وبوابات الانتباه و " + Bd("LSTM") + " وإعادة التعرّف وصور الأقمار ونماذج الوضعية!"]) },
      { who: "karim", say: X(["Right! In RT5-IVA, the second half of the semester covers advanced vision applications and research presentations built directly on top of CNNs, RNNs and Autoencoders.", "Exact ! En RT5-IVA, la fin du semestre couvre ces applications avancées bâties directement sur les CNN, RNN et Autoencodeurs.", "صحيح! في آخر السداسي متاع خيار " + Bd("IVA") + "، المواضيع المتقدّمة هاذي الكل مبنية على الـ " + Bd("CNN") + " والـ " + Bd("RNN") + " والمشفّرات الذاتية."]) },
      { who: "youssef", say: X(["Wait: how is U-Net different from a plain Convolutional Autoencoder?", "Attends : en quoi U-Net diffère-t-il d'un simple Autoencodeur Convolutif ?", "لحظة: شنوّة الفرق بين " + Bd("U-Net") + " والمشفّر الالتفافي العادي؟"]) },
      { who: "karim", say: X(["Both have an encoder-decoder U-shape, EXCEPT U-Net adds skip connections that copy high-resolution feature maps from each encoder stage directly to the matching decoder stage — so segmentation edges stay razor sharp!", "Tous deux sont encodeur-décodeur, SAUF que U-Net ajoute des skip connections qui copient les cartes haute résolution de l'encodeur vers le décodeur — les contours restent nets !", "الزوز عندهم مشفّر وفكّاك تشفير، أمّا " + Bd("U-Net") + " يزيد وصلات قفز تنسخ التفاصيل الدقيقة مباشرة لفكّاك التشفير باش حدود التقطيع تبقى صافية!"]) },
      { who: "youssef", say: X(["And why add an Attention Gate on those skip connections?", "Et pourquoi ajouter une porte d'attention sur ces skip connections ?", "وعلاش نزيدو بوابة انتباه <bdi dir=\"ltr\">(porte d'attention)</bdi> فوق وصلات القفز <bdi dir=\"ltr\">(skip connections)</bdi>؟"]) },
      { who: "karim", say: X(["Because raw skip connections also copy irrelevant background clutter! An Attention Gate uses the deep coarse context to suppress background and highlight only the target organ or object.", "Parce que les skip connections brutes copient aussi le bruit de fond ! La porte d'attention utilise le contexte profond pour supprimer le fond et ne garder que l'objet cible.", "خاطر وصلات القفز <bdi dir=\"ltr\">(skip connections)</bdi> تنجم تنقل تشويش الخلفية! بوابة الانتباه <bdi dir=\"ltr\">(porte d'attention)</bdi> تستعمل السياق العميق باش تطفّي الخلفية وتركّز على الجسم المطلوب برك."]) }
    ] }
  ]);

  /* ---------- p02 U-Net & Attention U-Net ---------- */
  pg("p02", ["U-Net architecture, skip connections, Attention Gates and the effect of going deeper", "Architecture U-Net, skip connections, portes d'attention et profondeur", "معمارية U-Net، وصلات القفز، بوابات الانتباه وأثر زيادة العمق"], [
    H(["1. U-Net architecture and Skip Connections", "1. Architecture U-Net et Skip Connections", "1. معمارية U-Net ووصلات القفز"]),
    P(["<dfn data-g=\"unet\">U-Net</dfn> (Ronneberger et al., 2015) is a symmetric U-shaped fully convolutional encoder-decoder network originally designed for biomedical image segmentation and widely used across vision. Its contracting path (encoder) repeatedly applies 3x3 convolutions + ReLU + 2x2 Max Pooling to halve spatial resolution while doubling channels — capturing global semantic context ('WHAT'). Its expanding path (decoder) uses 2x2 transposed convolutions (upsampling) to restore spatial resolution ('WHERE') and outputs a pixel-wise segmentation mask.", "<dfn data-g=\"unet\">U-Net</dfn> est un réseau entièrement convolutif symétrique en U composé d'un chemin contractant (encodeur : contexte global « quoi ») et d'un chemin expansif (décodeur : localisation précise « où ») pour la segmentation pixel par pixel.", "معمارية <dfn data-g=\"unet\">U-Net</dfn> هي شبكة التفافية متناظرة على شكل حرف U: طريق متقلّص (مشفّر) يفهم السياق العام، وطريق متوسّع (فكّاك تشفير) يرجّع الدقّة المكانية للتقطيع بكسل ببكسل."]),
    {
      t: "slide",
      src: "assets/img/cours/apprentissage/cnn/p041_1.webp",
      ref: "CNN · Slide 41",
      caption: { en: "Second picture from the left: semantic segmentation, one class per pixel. That is the task U-Net was designed for.",
        fr: "Deuxième image à partir de la gauche : la segmentation sémantique, une classe par pixel. C'est la tâche pour laquelle U-Net a été conçu.",
        aeb: "التصويرة الثانية من اليسار: التقسيم الدلالي <bdi dir=\"ltr\">(segmentation sémantique)</bdi>، صنف لكل بكسل. هاذي المهمة اللي تعمل على خاطرها <bdi dir=\"ltr\">U-Net.</bdi>" }
    },
    SV('<svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg"><g font-size="11.5" fill="currentColor"><rect x="16" y="18" width="90" height="36" rx="6" fill="#56B4E933" stroke="#0072B2"/><text x="26" y="40">Enc 1 (Hi-Res)</text><rect x="52" y="74" width="90" height="36" rx="6" fill="#56B4E944" stroke="#0072B2"/><text x="62" y="96">Enc 2 (Mid)</text><rect x="210" y="132" width="140" height="40" rx="8" fill="#D55E0033" stroke="#D55E00"/><text x="228" y="156">Bottleneck (Deep)</text><rect x="418" y="74" width="90" height="36" rx="6" fill="#6A994E44" stroke="#6A994E"/><text x="430" y="96">Dec 2 (Up)</text><rect x="454" y="18" width="90" height="36" rx="6" fill="#6A994E33" stroke="#6A994E"/><text x="466" y="40">Dec 1 (Mask)</text><rect x="242" y="20" width="84" height="32" rx="6" fill="#E69F0033" stroke="#E69F00"/><text x="252" y="40">Attn Gate</text><rect x="242" y="76" width="84" height="32" rx="6" fill="#E69F0033" stroke="#E69F00"/><text x="252" y="96">Attn Gate</text></g><g stroke="currentColor" stroke-width="1.6" fill="none"><path class="flow" d="M61 54 L80 74"/><path class="flow" d="M110 110 L210 148"/><path class="flow" d="M350 148 L450 110"/><path class="flow" d="M480 74 L499 54"/><path class="flow" stroke="#E69F00" d="M106 36 L242 36"/><path class="flow" stroke="#E69F00" d="M326 36 L454 36"/><path class="flow" stroke="#E69F00" d="M142 92 L242 92"/><path class="flow" stroke="#E69F00" d="M326 92 L418 92"/></g></svg>', ["Attention U-Net diagram: contracting encoder (left), bottleneck (bottom), expanding decoder (right), and skip connections filtered by Attention Gates (orange).", "Schéma d'Attention U-Net : encodeur (gauche), goulot (bas), décodeur (droite) et skip connections filtrées par portes d'attention.", "رسم " + Bd("Attention U-Net") + ": المشفّر يسارا، عنق الزجاجة تحت، فكّاك التشفير يمينا، وبوابات الانتباه فوق وصلات القفز."]),
    H(["2. Purpose of Skip Connections, Attention Gates & Going Deeper", "2. Rôle des Skip Connections, Portes d'attention et Profondeur", "2. دور وصلات القفز، بوابات الانتباه، وزيادة العمق"]),
    LI([
      ["Purpose of Skip Connections: Pooling in the encoder loses fine spatial details and exact boundaries. Skip connections concatenate high-resolution encoder feature maps directly into the corresponding decoder layer — fusing precise spatial localization ('where') with deep semantic context ('what') and easing gradient flow during backpropagation.", "Rôle des Skip Connections : le pooling perd les détails fins. Les skip connections concatènent les cartes haute résolution de l'encodeur au décodeur, fusionnant localisation précise et sémantique tout en facilitant le passage des gradients.", "دور وصلات القفز <bdi dir=\"ltr\">(skip connections)</bdi>: تنسخ الخرائط عالية الدقّة من المشفّر <bdi dir=\"ltr\">(encodeur)</bdi> لفكّاك التشفير <bdi dir=\"ltr\">(décodeur)</bdi> باش تدمج البلاصة الدقيقة مع المعنى العميق وتسهّل رجوع التدرّج <bdi dir=\"ltr\">(gradients)</bdi>."],
      ["Role of an <dfn data-g=\"attention_gate\">Attention Gate</dfn> in Attention U-Net: placed on each skip connection, it takes the coarse gating signal from the deeper decoder layer to compute spatial attention coefficients $\\alpha \\in [0, 1]$, multiplying the skip features element-wise. This suppresses irrelevant background activations and focuses the network on salient target structures (especially small or variable-shape organs/objects).", "Rôle de l'<dfn data-g=\"attention_gate\">Attention Gate</dfn> : placée sur les skip connections, elle utilise le signal grossier du décodeur pour pondérer par $\\alpha \\in [0, 1]$ les caractéristiques sautées — supprimant le bruit de fond et mettant en valeur les régions cibles.", "دور <dfn data-g=\"attention_gate\">بوابة الانتباه</dfn> <bdi dir=\"ltr\">(Attention Gate)</bdi>: تستعمل الإشارة العميقة باش تحسب أوزان بين 0 و 1 تصفّي الخلفية وتركّز على الأجسام المهمّة برك."],
      ["Effect of going deeper in a U-Net: Pros — larger receptive field, richer high-level semantic features, better handling of large-scale context. Cons — exponentially more parameters and memory, higher risk of overfitting (especially on small datasets), slower training/inference, and potential vanishing gradients or loss of very small object details at the bottleneck.", "Effet d'aller plus profond dans un U-Net : Avantages — champ récepteur plus grand, sémantique plus riche. Inconvénients — explosion des paramètres et de la mémoire, risque de surapprentissage, temps de calcul accru et perte possible des tout petits objets.", "أثر زيادة العمق في " + Bd("U-Net") + ": الإيجابيات مجال رؤية أوسع وفهم دلالي أعمق؛ والسلبيات عدد أوزان وذاكرة أكبر، خطر فرط التخصّص، وبطء في التدريب."]
    ]),
    C("intuition", ["Skip connection = keeping the tracing paper", "Skip connection = garder le papier calque", "وصلة القفز كيف تخلي نسخة من الخريطة الأصلية"], ["Imagine summarizing a detailed map into one sentence (bottleneck), then trying to redraw every street from memory — the edges would be blurry. Keeping a transparent copy of the original street lines (skip connection) lets you color the exact streets with the right meaning!", "Résumer une carte en une phrase puis la redessiner floute les rues. Garder le calque des contours (skip connection) permet de colorier exactement les bonnes zones !", "لو تلخّص خريطة في جملة وبعد تحاول تعاود ترسمها، الحدود تضيع. وصلة القفز <bdi dir=\"ltr\">(skip connection)</bdi> تخلّي نسخة من الحدود الدقيقة باش تلوّنها بالمعنى الصحيح!"]),
    C("example", ["Worked example: channel doubling in U-Net", "Exemple : doublement des canaux dans U-Net", "مثال: تضاعف القنوات في U-Net"], ["Starting from a 256 x 256 input with 64 channels -> Pool -> 128 x 128 x 128 -> Pool -> 64 x 64 x 256 -> Pool -> 32 x 32 x 512 -> Pool -> 16 x 16 x 1024 (bottleneck). Notice that going just 1 level deeper adds a 2048-channel bottleneck, quadrupling the weight matrix size at that level!", "De 256x256x64 jusqu'au goulot 16x16x1024 : ajouter un seul niveau de profondeur passe à 2048 canaux et quadruple les poids du goulot !", "كل ما تزيد مستوى عمق واحد، عدد القنوات يتضاعف وعدد الأوزان في عنق الزجاجة <bdi dir=\"ltr\">(bottleneck)</bdi> يضرب في أربعة!"]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["What does an Attention Gate multiply the skip-connection feature map by?", "Par quoi une porte d'attention multiplie-t-elle les cartes de la skip connection ?", "في شنوّة تضرب بوابة الانتباه خرائط وصلة القفز؟"], o: [["Spatial attention weights alpha in [0, 1] suppressing background", "Des coefficients d'attention alpha dans [0, 1] supprimant le fond", "أوزان انتباه بين 0 و 1 تصفّي الخلفية"], ["Zero everywhere", "Zéro partout", "أصفار في الكل"], ["Random Gaussian noise", "Un bruit gaussien aléatoire", "ضوضاء عشوائية"]], a: 0,
        w: [OK, ["That would kill the skip connection.", "Cela annulerait la skip connection.", "هكّا نلغيو وصلة القفز."], ["Noise degrades segmentation.", "Le bruit dégrade le masque.", "التشويش يفسد التقطيع."]], e: ["Attention coefficients alpha in [0, 1] highlight target regions and dampen irrelevant background.", "Les poids alpha mettent en relief la cible et atténuent le fond.", "الأوزان تبرز الهدف وتضعّف الخلفية."] },
      { tf: false, q: ["Going deeper in a U-Net always improves segmentation accuracy with no drawbacks.", "Aller plus profond dans un U-Net améliore toujours la précision sans aucun inconvénient.", "زيادة العمق في " + Bd("U-Net") + " ديما تحسّن النتيجة من غير حتّى عيب."], e: ["False! Going too deep increases parameters, memory, training time and overfitting risk.", "Faux ! Trop de profondeur accroît paramètres, mémoire, temps et surapprentissage.", "غلط! تزيد الذاكرة وخطر فرط التخصّص."] }
    ])
  ], VID_p02);

  /* ---------- p03 LSTM Loss Extrapolation & AIoT Efficiency ---------- */
  pg("p03", ["LSTM for validation loss curve extrapolation and lightweight DNN design for AIoT", "Extrapolation de perte par LSTM et conception de DNN légers pour AIoT", "توقّع منحنى الخسارة بـ LSTM وتصميم شبكات خفيفة لـ AIoT"], [
    H(["1. Using an LSTM for validation loss curve extrapolation (Exam 2026 Q7)", "1. Utiliser un LSTM pour extrapoler la courbe de perte de validation (Examen 2026 Q7)", "1. استعمال LSTM لتوقّع منحنى خسارة التحقّق (سؤال 7 امتحان 2026)"]),
    P(["Training large deep networks for hundreds of epochs is expensive, especially during hyperparameter search (NAS / HPO). Since a validation loss curve $L_1, L_2, \\dots, L_t$ is a time series with long-range trends, a Long Short-Term Memory (LSTM) recurrent network can observe the first few epochs (plus optionally the hyperparameter vector) and predict future validation losses $\\hat{L}_{t+1}, \\dots, \\hat{L}_T$ — enabling smart early stopping of bad runs!", "Entraîner de grands réseaux coûte cher. Comme la courbe de perte de validation $L_1, \\dots, L_t$ est une série temporelle, un réseau récurrent LSTM observe les premières époques et prédit la fin de la courbe $\\hat{L}_{t+1}, \\dots, \\hat{L}_T$, permettant d'arrêter tôt les configurations peu prometteuses !", "تدريب الشبكات الكبيرة يكلّف برشا وقت. وبما إنّو منحنى خسارة التحقّق هو سلسلة زمنية، شبكة " + Bd("LSTM") + " تقرأ أولى الدورات وتتوقّع باقي المنحنى باش نوقّفو التجارب الفاشلة بكري!"]),
    SL("ch2", "p019_1.webp", "Chapitre 2 · Slide 19", ["Slide 19 places RNNs (whose gated variant is LSTM) as the supervised sequence-modeling neural architecture.", "Slide 19 situe les RNN (dont LSTM est la variante à portes) pour la modélisation séquentielle.", "الشريحة 19 تصنّف " + Bd("RNN") + " (ومنها " + Bd("LSTM") + ") لمعالجة التسلسلات."]),
    SV('<svg viewBox="0 0 560 155" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" stroke-width="1.4" fill="none"><line x1="42" y1="20" x2="42" y2="128"/><line x1="42" y1="128" x2="290" y2="128"/></g><path d="M52 32 Q100 72 158 88" stroke="#0072B2" stroke-width="2.6" fill="none"/><path d="M158 88 Q210 100 278 106" stroke="#D55E00" stroke-width="2.6" stroke-dasharray="6,4" fill="none"/><g font-size="11.5" fill="currentColor"><text x="54" y="28" fill="#0072B2">Observed (1..t)</text><text x="172" y="84" fill="#D55E00">LSTM forecast (t+1..T)</text><text x="120" y="146">Epochs</text><rect x="315" y="24" width="232" height="106" rx="8" fill="#6A994E18" stroke="#6A994E"/><text x="326" y="46" font-weight="bold">Why LSTM works here:</text><text x="326" y="68">- Cell state keeps long-term decay</text><text x="326" y="88">- Gates filter noisy batch spikes</text><text x="326" y="108">- Predicts final loss -&gt; early stop!</text></g></svg>', ["LSTM validation loss extrapolation: feed observed early epochs (blue) into LSTM to forecast the remaining trajectory (dashed orange).", "Extrapolation par LSTM : les premières époques observées (bleu) alimentent le LSTM pour prédire la suite (orange).", "توقّع منحنى الخسارة: الدورات الأولى تدخل للـ " + Bd("LSTM") + " باش يتوقّع الباقي."]),
    H(["2. Reducing DNN complexity for AIoT edge devices", "2. Réduire la complexité des DNN pour les appareils AIoT", "2. تخفيف تعقيد الشبكات العميقة لأجهزة AIoT"]),
    P(["AIoT (Artificial Intelligence of Things) devices have tight RAM, flash, battery and compute budgets. Five complementary levers compress and accelerate DNNs: Quantization (FP32 -> INT8/INT4), Pruning (removing redundant weights/channels), Lightweight Architectures (depthwise separable convolutions like MobileNet, 1x1 bottlenecks, GAP instead of FC), Knowledge Distillation (teacher -> compact student), and Low-Rank Factorization / Split Computing.", "Les appareils AIoT ont une mémoire, une batterie et un calcul très limités. Cinq leviers clés : Quantification (INT8/INT4), Élagage (pruning), Architectures légères (convolutions séparables MobileNet, GAP), Distillation de connaissances et Factorisation bas rang / Split computing.", "أجهزة " + Bd("AIoT") + " محدودة في الذاكرة والبطارية. نخفّفو الشبكة بـ 5 طرق: التكميم، التقليم، المعماريات الخفيفة كيف " + Bd("MobileNet") + "، تقطير المعرفة، وتفكيك المصفوفات."]),
    C("intuition", ["Why an LSTM beats a simple curve fit on validation loss", "Pourquoi un LSTM bat un simple ajustement de courbe", "علاش LSTM أحسن من منحنى رياضي بسيط"], ["Real validation curves have learning-rate drops, plateaus, and sudden overfitting U-turns. An LSTM trained on thousands of past learning curves recognizes these non-linear patterns and predicts whether a run will converge or overfit!", "Les courbes réelles ont des paliers et des remontées de surapprentissage. Un LSTM entraîné sur d'anciennes courbes apprend à reconnaître ces signatures !", "منحنيات التدريب الحقيقية فيها هضاب وصعود فرط التخصّص، والـ " + Bd("LSTM") + " يتعلّم يلقط الأنماط هاذي من تجارب قديمة!"]),
    C("example", ["Worked example: INT8 quantization memory saving", "Exemple : gain mémoire de la quantification INT8", "مثال: توفير الذاكرة بالتكميم INT8"], ["A CNN with 5 million weights in 32-bit float (4 bytes each) takes 20 MB of flash. Quantizing weights to INT8 (1 byte each) drops it immediately to 5 MB (4x smaller) and runs 2-4x faster on microcontroller SIMD instructions!", "Un CNN de 5 millions de poids en FP32 (4 octets) pèse 20 Mo. En INT8 (1 octet), il tombe à 5 Mo (4x plus léger) et s'exécute 2 à 4 fois plus vite !", "شبكة فيها 5 مليون وزن بـ 32 بت تاخذ 20 ميغا، بالتكميم <bdi dir=\"ltr\">(quantification)</bdi> لـ 8 بت تهبط لـ 5 ميغا وتخدم أسرع برشا!"]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["Why do we extrapolate validation loss curves with an LSTM?", "Pourquoi extrapoler les courbes de perte de validation avec un LSTM ?", "علاش نتوقّعو منحنى خسارة التحقّق بـ " + Bd("LSTM") + "؟"], o: [["To predict future performance early and stop weak training runs sooner", "Prédire la performance finale tôt pour arrêter les mauvais entraînements", "لتوقّع الأداء النهائي بكري وتوقيف التجارب الضعيفة"], ["To increase the number of epochs", "Pour augmenter le nombre d'epochs", "باش نزيدو عدد الدورات"], ["To replace JPEG quantization", "Pour remplacer JPEG", "باش نعوّضو " + Bd("JPEG")]], a: 0,
        w: [OK, ["The goal is to save compute by stopping early.", "Le but est d'économiser du calcul.", "الهدف توفير وقت الحساب."], ["Unrelated.", "Sans lien.", "ما عندهاش علاقة."]], e: ["Early prediction saves GPU hours during hyperparameter optimization.", "Prédire tôt économise des heures GPU en optimisation d'hyperparamètres.", "التوقّع البكري يوفّر ساعات تدريب."] },
      { tf: true, q: ["Depthwise separable convolutions, pruning, quantization and knowledge distillation all help run DNNs efficiently on AIoT devices.", "Les convolutions séparables, l'élagage, la quantification et la distillation aident à exécuter des DNN sur AIoT.", "الالتفاف القابل للفصل والتقليم والتكميم وتقطير المعرفة الكل يعاونو في تشغيل الشبكات على " + Bd("AIoT") + "."], e: ["Core model-compression and lightweight design choices for AIoT (Exam 2026 Q3).", "Choix clés pour l'AIoT (Examen 2026 Q3).", "هاذم أهمّ اختيارات التصميم لـ " + Bd("AIoT") + "."] }
    ])
  ]);

  /* ---------- p04 Re-ID, Satellite Water & Pose Foundation Models ---------- */
  pg("p04", ["IVA Applications: Re-Identification, Satellite Water Estimation & Pose Foundation Models", "Applications IVA : Ré-identification, eau par satellite et modèles de pose", "تطبيقات IVA: إعادة التعرّف، الماء بالأقمار الصناعية ونماذج الوضعية"], [
    H(["1. Re-Identification (Re-ID) — Exam 2026 Q12", "1. Ré-identification (Re-ID) — Examen 2026 Q12", "1. إعادة التعرّف (Re-ID) — سؤال 12 امتحان 2026"]),
    P(["Re-identification (Re-ID) is the computer vision task of recognizing and matching the SAME specific individual or object (e.g. a person, vehicle or animal) across different non-overlapping camera views, locations or time instants — despite changes in pose, viewpoint, lighting, occlusion and background. Unlike classification (which predicts a generic class like 'person'), Re-ID learns a discriminative embedding vector so images of the same identity sit close together in feature space.", "La ré-identification (Re-ID) consiste à reconnaître et apparier le MÊME individu ou objet spécifique (personne, véhicule) à travers plusieurs caméras non chevauchantes et à différents instants, malgré les changements de pose, angle, éclairage et occultations.", "إعادة التعرّف " + Bd("Re-ID") + " هي التعرّف على نفس الشخص ولا نفس الكرهبة ومطابقتها بين كاميرات مختلفة وأوقات مختلفة، رغم تبدّل الزاوية والإضاءة والحجب."]),
    {
      t: "slide",
      src: "assets/img/cours/apprentissage/cnn/p040_1.webp",
      ref: "CNN · Slide 40",
      caption: { en: "A course example of CNN application: one photo, several labels at once (fireplace, table, chair, mirror).",
        fr: "Un exemple du cours d'application des CNN : une photo, plusieurs étiquettes à la fois (cheminée, table, chaise, miroir).",
        aeb: "مثال من الدرس على تطبيقات <bdi dir=\"ltr\">CNN</bdi>: تصويرة وحدة وبرشا <bdi dir=\"ltr\">labels</bdi> في نفس الوقت (مدفأة، طاولة، كرسي، مراية)." }
    },
    H(["2. Satellite Image Data for Water Estimation — Exam 2026 Q13", "2. Données extraites d'images satellites pour l'estimation de l'eau — Examen 2026 Q13", "2. المعطيات المستخرجة من صور الأقمار الصناعية لتقدير الماء — سؤال 13"]),
    {
      t: "photo",
      src: "assets/img/photo/apprentissage/sidi_salem_iss.webp",
      credit: "NASA, Public domain, Wikimedia Commons",
      caption: { en: "The Sidi Salem reservoir (Testour, Tunisia) photographed from the International Space Station. Water is easy to separate from the land: a segmentation gives its area, and images over the years show how it changes.",
        fr: "La retenue de Sidi Salem (Testour, Tunisie) photographiée depuis la Station spatiale internationale. L'eau se distingue facilement du sol : une segmentation donne sa surface, et des images sur plusieurs années montrent son évolution.",
        aeb: "سدّ سيدي سالم (تستور، تونس) مصوّر من محطّة الفضاء الدولية. الماء يتفرز بالساهل على الأرض: التقسيم <bdi dir=\"ltr\">(segmentation)</bdi> يعطينا المساحة متاعو، والتصاور على برشا سنين تورّي كيفاش يتبدّل." }
    },
    LI([
      ["Surface water extent / area of lakes, dams, reservoirs and rivers (via semantic segmentation masks like U-Net).", "Surface / étendue des plans d'eau (lacs, barrages, réservoirs, rivières) par segmentation sémantique.", "مساحة المسطّحات المائية (السدود والبحيرات والأنهار) بالتقطيع الدلالي <bdi dir=\"ltr\">(segmentation sémantique)</bdi>."],
      ["Spectral water indices such as NDWI (Normalized Difference Water Index) and MNDWI computed from Green, NIR and SWIR satellite bands.", "Indices spectraux d'eau tels que NDWI et MNDWI (bandes vert, proche infrarouge NIR, SWIR).", "المؤشّرات الطيفية للماء كيف " + Bd("NDWI") + " و " + Bd("MNDWI") + "."],
      ["Water level / elevation & volume estimates (combining altimetry / SAR radar backscatter with bathymetry/DEM), soil moisture, turbidity / water quality (chlorophyll, suspended sediments), and snow/ice cover.", "Niveau et volume d'eau (altimétrie, radar SAR + MNT), humidité du sol, turbidité / qualité de l'eau, et couverture neigeuse.", "منسوب وحجم الماء (بالرادار " + Bd("SAR") + ")، رطوبة التربة، عكارة وجودة الماء، والغطاء الثلجي."]
    ]),
    H(["3. Foundation Models for Pose Estimation — Exam 2026 Q14", "3. Modèles de fondation pour l'estimation de pose — Examen 2026 Q14", "3. النماذج التأسيسية لتقدير الوضعية — سؤال 14"]),
    P(["A foundation model is a large model pre-trained on massive diverse datasets that adapts easily to many downstream tasks. For 2D/3D human or object pose estimation, well-known foundation models include Sapiens (Meta AI, human-centric vision foundation model for 2D pose, depth, segmentation), ViTPose (Vision Transformer for human pose; its authors call it a baseline, so prefer Sapiens or FoundationPose on the paper), DINOv2 (self-supervised visual foundation model widely adapted to keypoint/pose), FoundationPose (NVIDIA, unified 6D object pose estimation and tracking), and UniPose.", "Un modèle de fondation est un grand modèle pré-entraîné sur des données massives. Pour l'estimation de pose : Sapiens (Meta), FoundationPose (NVIDIA, pose 6D d'objets), ViTPose (que ses auteurs appellent une baseline : préférer les deux premiers), DINOv2 ou UniPose.", "النموذج التأسيسي هو نموذج كبير مدرّب على بيانات ضخمة برشا. لتقدير الوضعية نذكرو: " + Bd("Sapiens") + "، " + Bd("ViTPose") + "، " + Bd("FoundationPose") + " (لوضعية الأجسام 6D)، و " + Bd("DINOv2") + "."]),
    SV('<svg viewBox="0 0 560 135" xmlns="http://www.w3.org/2000/svg"><g font-size="11.5" fill="currentColor"><rect x="10" y="16" width="170" height="104" rx="8" fill="#0072B218" stroke="#0072B2"/><text x="20" y="38" font-weight="bold">Re-Identification</text><text x="20" y="60">Same ID across</text><text x="20" y="78">disjoint cameras</text><text x="20" y="100">Metric embeddings</text><rect x="195" y="16" width="170" height="104" rx="8" fill="#009E7318" stroke="#009E73"/><text x="205" y="38" font-weight="bold">Satellite Water</text><text x="205" y="60">Surface area, NDWI</text><text x="205" y="78">Volume (SAR+DEM)</text><text x="205" y="100">Moisture &amp; quality</text><rect x="380" y="16" width="170" height="104" rx="8" fill="#E69F0018" stroke="#E69F00"/><text x="390" y="38" font-weight="bold">Pose Foundation</text><text x="390" y="60">Sapiens / ViTPose</text><text x="390" y="78">FoundationPose</text><text x="390" y="100">DINOv2 / UniPose</text></g></svg>', ["Quick memory map for Exam 2026 Questions 12, 13 and 14.", "Carte mémoire rapide pour les Questions 12, 13 et 14 de l'Examen 2026.", "ملخّص سريع للأسئلة 12 و 13 و 14 في امتحان 2026."]),
    C("intuition", ["NDWI in one line", "NDWI en une ligne", "مؤشّر NDWI في سطر واحد"], ["Water strongly absorbs Near-Infrared (NIR) light while reflecting Green light, whereas dry soil and vegetation reflect NIR. So (Green - NIR) / (Green + NIR) lights up every dam and river brightly!", "L'eau absorbe le proche infrarouge (NIR) et réfléchit le vert : (Green - NIR)/(Green + NIR) fait ressortir les plans d'eau instantanément !", "الماء يمتصّ الأشعة تحت الحمراء القريبة <bdi dir=\"ltr\">(proche infrarouge)</bdi> ويعكس الأخضر، فالقانون يبيّن السدود والأنهار بوضوح!"]),
    C("example", ["Worked example: Re-ID vs Detection", "Exemple : Re-ID vs Détection", "مثال: الفرق بين Re-ID والكشف"], ["A detector (YOLO) draws a box and says 'person' in Camera 1 and 'person' in Camera 2. A Re-ID network compares their embedding vectors (cosine distance) and concludes: 'this is the exact same person #42 who passed Camera 1 five minutes ago'!", "YOLO dit « personne » sur Caméra 1 et Caméra 2. Le réseau Re-ID compare leurs vecteurs d'embedding et conclut qu'il s'agit exactement du même individu !", "كاشف الأجسام يقول هذا شخص وهنا شخص، أمّا " + Bd("Re-ID") + " يقارن البصمات الرقمية ويؤكّد إنّو نفس الشخص بالضبط!"]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["Which spectral index is widely extracted from satellite imagery to detect surface water?", "Quel indice spectral est extrait des images satellites pour détecter l'eau de surface ?", "أما مؤشّر طيفي يُستخرج من صور الأقمار الصناعية لكشف الماء؟"], o: [["NDWI / MNDWI", "NDWI / MNDWI", "مؤشّر " + Bd("NDWI / MNDWI")], ["PSNR", "PSNR", "مقياس " + Bd("PSNR")], ["MAIO", "MAIO", "المعامل " + Bd("MAIO")]], a: 0,
        w: [OK, ["PSNR is image compression quality.", "PSNR évalue la compression.", "هذاكا متاع ضغط الصور."], ["MAIO is GSM frequency hopping.", "MAIO vient du GSM.", "هذاكا متاع " + Bd("GSM") + "."]], e: ["NDWI = (Green - NIR)/(Green + NIR) highlights water bodies.", "NDWI met en évidence les surfaces d'eau.", "مؤشّر " + Bd("NDWI") + " يبرز المسطّحات المائية."] },
      { q: ["Which of the following is a foundation model for pose estimation?", "Lequel est un modèle de fondation pour l'estimation de pose ?", "شكون من هاذم نموذج تأسيسي لتقدير الوضعية؟"], o: [["Sapiens / ViTPose / FoundationPose", "Sapiens / ViTPose / FoundationPose", "نماذج " + Bd("Sapiens, ViTPose, FoundationPose")], ["JPEG 2000", "JPEG 2000", "معيار " + Bd("JPEG 2000")], ["Huffman", "Huffman", "ترميز " + Bd("Huffman")]], a: 0,
        w: [OK, ["Image codec.", "Codec image.", "كوديك صور."], ["Entropy coder.", "Codeur entropique.", "مرمّز إنتروبي."]], e: ["Sapiens, ViTPose and FoundationPose are prominent pose foundation models.", "Sapiens, ViTPose et FoundationPose sont des références.", "هاذم أشهر النماذج التأسيسية لتقدير الوضعية."] }
    ])
  ]);

  /* ---------- p05 graded QCM ---------- */
  pg("p05", ["Graded quiz covering Module 5: U-Net, Attention U-Net, LSTM, AIoT, Re-ID, Satellite & Pose", "QCM noté sur le Module 5 : U-Net, Attention U-Net, LSTM, AIoT, Re-ID et Pose", "اختبار مقيّم للموديل 5: معماريات IVA المتقدّمة"], [
    Q(["Module 5 Graded Quiz", "QCM noté : Module 5", "الاختبار المقيّم للموديل 5"], [
      { q: ["What are the two symmetric paths of a U-Net?", "Quels sont les deux chemins symétriques d'un U-Net ?", "شنوّة الطريقين المتناظرين في " + Bd("U-Net") + "؟"], o: [["Contracting path (encoder) and expanding path (decoder)", "Chemin contractant (encodeur) et chemin expansif (décodeur)", "طريق متقلّص (مشفّر) وطريق متوسّع (فكّاك تشفير)"], ["DCT and IDCT", "DCT et IDCT", "تحويل " + Bd("DCT") + " وعكسه"], ["RLE and Huffman", "RLE et Huffman", "تقنيات " + Bd("RLE") + " و " + Bd("Huffman")]], a: 0,
        w: [OK, ["JPEG transforms.", "Transformées JPEG.", "هاذم متاع " + Bd("JPEG") + "."], ["Entropy coding.", "Codage entropique.", "هذاكا ترميز إنتروبي."]], e: ["U-Net has a contracting encoder path and a symmetric expanding decoder path.", "Encodeur contractant + décodeur expansif.", "مشفّر متقلّص وفكّاك تشفير متوسّع."] },
      { q: ["What is the main purpose of skip connections in U-Net?", "Quel est le rôle principal des skip connections dans U-Net ?", "شنوّة الدور الرئيسي لوصلات القفز في " + Bd("U-Net") + "؟"], o: [["To fuse high-resolution spatial features from the encoder with semantic decoder features", "Fusionner les caractéristiques spatiales haute résolution de l'encodeur avec le décodeur", "دمج التفاصيل المكانية عالية الدقّة من المشفّر مع المعنى العميق في فكّاك التشفير"], ["To delete pooling layers", "Supprimer le pooling", "تنحية التجميع"], ["To quantize activations to 1 bit", "Quantifier sur 1 bit", "التكميم على 1 بت"]], a: 0,
        w: [OK, ["U-Net still uses pooling.", "U-Net utilise le pooling.", "مازال يستعمل التجميع."], ["Unrelated.", "Sans lien.", "ما عندهاش علاقة."]], e: ["Skip connections recover fine boundary details lost during downsampling.", "Les skip connections récupèrent les contours perdus au sous-échantillonnage.", "ترجّع تفاصيل الحدود اللي ضاعت وقت التصغير."] },
      { q: ["Where are Attention Gates placed in an Attention U-Net?", "Où sont placées les portes d'attention dans un Attention U-Net ?", "وين تتحط بوابات الانتباه في " + Bd("Attention U-Net") + "؟"], o: [["On the skip connections before concatenation with the decoder", "Sur les skip connections avant la concaténation avec le décodeur", "فوق وصلات القفز قبل الدمج مع فكّاك التشفير"], ["Before the input image", "Avant l'image d'entrée", "قبل الصورة الداخلة"], ["Inside the loss function only", "Dans la perte uniquement", "في دالّة الخسارة برك"]], a: 0,
        w: [OK, ["Needs deep gating signal from decoder.", "Besoin du signal profond du décodeur.", "تستحق الإشارة العميقة من فكّاك التشفير."], ["They are architectural modules.", "Ce sont des modules d'architecture.", "هي وحدات في المعمارية."]], e: ["Attention Gates filter skip features using the coarser decoder gating signal.", "Les portes d'attention filtrent les skip features grâce au décodeur.", "تصفّي وصلات القفز باستعمال إشارة فكّاك التشفير."] },
      { q: ["Which is a risk of making a U-Net much deeper?", "Quel est un risque d'approfondir excessivement un U-Net ?", "شنوّة خطر زيادة العمق برشا في " + Bd("U-Net") + "؟"], o: [["Overfitting, higher memory/parameter cost and slower inference", "Surapprentissage, coût mémoire/paramètres élevé et inférence plus lente", "فرط التخصّص، كلفة ذاكرة وأوزان أكبر، وبطء في التنفيذ"], ["Zero parameters", "Zéro paramètre", "صفر أوزان"], ["Loss of receptive field", "Réduction du champ récepteur", "صغر مجال الرؤية"]], a: 0,
        w: [OK, ["Parameters grow sharply.", "Les paramètres explosent.", "الأوزان تكبر برشا."], ["Deeper networks have LARGER receptive fields.", "Plus profond = champ récepteur plus grand.", "العمق يكبّر مجال الرؤية."]], e: ["Going deeper enlarges receptive field but increases parameters, compute and overfitting risk.", "Plus grand champ récepteur mais plus de paramètres et risque de surapprentissage.", "مجال رؤية أكبر أمّا أوزان وفرط تخصّص أكبر."] },
      { q: ["How does an LSTM help with validation loss curve extrapolation?", "Comment un LSTM aide-t-il à extrapoler la courbe de perte de validation ?", "كيفاش " + Bd("LSTM") + " يعاون في توقّع منحنى الخسارة؟"], o: [["It models the observed early epochs as a sequence and forecasts future validation losses", "Il modélise les premières époques comme une séquence et prédit les pertes futures", "يقرأ الدورات الأولى كسلسلة زمنية ويتوقّع الخسارة المستقبلية"], ["It compresses images into 8x8 blocks", "Il compresse en blocs 8x8", "يضغط الصور"], ["It computes Gram matrices", "Il calcule des matrices de Gram", "يحسب مصفوفة " + Bd("Gram")]], a: 0,
        w: [OK, ["That is JPEG.", "C'est JPEG.", "هذاكا " + Bd("JPEG") + "."], ["That is style transfer/classification.", "C'est pour le style.", "هذاكا للستايل."]], e: ["LSTMs capture sequential decay/overfitting trends in partial learning curves.", "Les LSTM modélisent la dynamique séquentielle des courbes d'apprentissage.", "يلقط اتجاهات النزول وفرط التخصّص."] },
      { q: ["Which task matches the SAME specific individual across non-overlapping cameras?", "Quelle tâche apparie le MÊME individu à travers des caméras sans chevauchement ?", "أما مهمّة تطابق نفس الشخص بين كاميرات متباعدة؟"], o: [["Re-identification (Re-ID)", "Ré-identification (Re-ID)", "إعادة التعرّف " + Bd("Re-ID")], ["Image style classification", "Classification de style", "تصنيف الستايل"], ["Lossless RLE", "RLE sans perte", "ضغط " + Bd("RLE")]], a: 0,
        w: [OK, ["Classifies artistic style.", "Classe le style artistique.", "تصنّف الستايل."], ["Compression.", "Compression.", "ضغط."]], e: ["Re-ID matches specific identities across camera views and time.", "Re-ID retrouve la même identité entre caméras.", "إعادة التعرّف تطابق نفس الهوية."] },
      { q: ["Which of these can be extracted from satellite images for water estimation?", "Lequel peut être extrait d'images satellites pour estimer les ressources en eau ?", "شنوّة نجمو نستخرجو من صور الأقمار الصناعية لتقدير الماء؟"], o: [["Surface water area, NDWI/MNDWI, soil moisture and reservoir volume", "Surface d'eau, NDWI/MNDWI, humidité du sol et volume des réservoirs", "مساحة الماء، مؤشّر " + Bd("NDWI") + "، رطوبة التربة وحجم السدود"], ["Only audio waveforms", "Uniquement des ondes audio", "موجات صوتية برك"], ["Only Huffman tables", "Uniquement des tables Huffman", "جداول " + Bd("Huffman")]], a: 0,
        w: [OK, ["Satellites capture optical/multispectral/SAR imagery.", "Les satellites capturent des bandes optiques/SAR.", "الأقمار تصوّر أطياف ضوئية ورادار."], ["Unrelated.", "Sans lien.", "ما عندهاش علاقة."]], e: ["Multispectral and SAR satellite data yield extent, indices, volume, moisture and turbidity.", "Données optiques et SAR donnent étendue, indices, volume et humidité.", "تعطي المساحة والمؤشّرات والحجم والرطوبة."] },
      { tf: true, q: ["FoundationPose, ViTPose and Sapiens are valid examples of foundation models for pose estimation.", "FoundationPose, ViTPose et Sapiens sont des exemples valides de modèles de fondation pour l'estimation de pose.", "نماذج " + Bd("FoundationPose") + " و " + Bd("ViTPose") + " و " + Bd("Sapiens") + " أمثلة صحيحة لنماذج تأسيسية لتقدير الوضعية."], e: ["All three are widely cited foundation models for human (Sapiens, ViTPose) or 6D object (FoundationPose) pose estimation.", "Tous trois sont des modèles de fondation reconnus pour la pose.", "الثلاثة أمثلة معتمدة ومشهورة."] }
    ], true),
    { t: "h2", text: { en: "Flashcards", fr: "Cartes de révision", aeb: "بطاقات المراجعة" } },
    {
      t: "flash",
      cards: [
        {
          id: "m5f1",
          q: { en: "Purpose of the skip connections of U-Net?", fr: "But des skip connections de U-Net ?" },
          a: { en: "To bring back the fine details lost by pooling: the encoder gives \"where\", the depth gives \"what\".",
            fr: "Ramener les détails fins perdus par le pooling : l'encodeur donne « où », la profondeur donne « quoi »." }
        },
        {
          id: "m5f2",
          q: { en: "Role of an attention gate?", fr: "Rôle d'une attention gate ?" },
          a: { en: "On the skip connection, it weights each zone between 0 and 1: useful zones pass, the background is reduced.",
            fr: "Sur la skip connection, elle pondère chaque zone entre 0 et 1 : les zones utiles passent, le fond est réduit." }
        },
        {
          id: "m5f3",
          q: { en: "Effect of a deeper network?", fr: "Effet d'un réseau plus profond ?" },
          a: { en: "Larger field of view and more abstract features, but more weights, more computation and a risk of overfitting.",
            fr: "Champ de vision plus large et caractéristiques plus abstraites, mais plus de poids, plus de calcul et un risque de surapprentissage." }
        },
        {
          id: "m5f4",
          q: { en: "What does an LSTM do with a validation loss curve?", fr: "Que fait un LSTM avec une courbe de perte de validation ?" },
          a: { en: "It sees the first epochs and predicts the rest, so bad trainings can be stopped early.",
            fr: "Il voit les premières epochs et prédit la suite : on peut arrêter tôt les mauvais entraînements." }
        },
        {
          id: "m5f5",
          q: { en: "Why an LSTM for that?", fr: "Pourquoi un LSTM pour cela ?" },
          a: { en: "The curve is a time series, and the LSTM keeps a memory of the past steps.",
            fr: "La courbe est une série temporelle, et le LSTM garde une mémoire des étapes passées." }
        },
        {
          id: "m5f6",
          q: { en: "Four ways to lighten a network for AIoT?", fr: "Quatre moyens d'alléger un réseau pour l'AIoT ?" },
          a: { en: "Quantisation, pruning, light architectures (separable convolutions), distillation.",
            fr: "Quantification, élagage, architectures légères (convolutions séparables), distillation." }
        },
        {
          id: "m5f7",
          q: { en: "5 million weights: size in 32-bit float, then in INT8?", fr: "5 millions de poids : taille en flottant 32 bits, puis en INT8 ?" },
          a: { en: "20 MB, then 5 MB: four times less.", fr: "20 Mo, puis 5 Mo : quatre fois moins." }
        },
        {
          id: "m5f8",
          q: { en: "What is re-identification?", fr: "Qu'est-ce que la ré-identification ?" },
          a: { en: "Finding the same individual or object again across different cameras or moments, by comparing embeddings.",
            fr: "Retrouver le même individu ou objet sur d'autres caméras ou à d'autres moments, en comparant des embeddings." }
        },
        {
          id: "m5f9",
          q: { en: "Detection or re-identification?", fr: "Détection ou ré-identification ?" },
          a: { en: "Detection says \"a person is here\". Re-identification says \"it is the same one as before\".",
            fr: "La détection dit « une personne est ici ». La ré-identification dit « c'est la même que tout à l'heure »." }
        },
        {
          id: "m5f10",
          q: { en: "Which satellite data help to estimate water?", fr: "Quelles données satellite aident à estimer l'eau ?" },
          a: { en: "Surface of water, index NDWI, height by altimetry, soil moisture, evapotranspiration.",
            fr: "Surface d'eau, indice NDWI, hauteur par altimétrie, humidité du sol, évapotranspiration." }
        },
        {
          id: "m5f11",
          q: { en: "Write the NDWI.", fr: "Écris le NDWI." },
          a: { en: "$\\frac{Green - NIR}{Green + NIR}$: water absorbs the near infrared, so it gives high values.",
            fr: "$\\frac{Vert - PIR}{Vert + PIR}$ : l'eau absorbe le proche infrarouge, donc les valeurs sont élevées." }
        },
        {
          id: "m5f12",
          q: { en: "Name two foundation models for pose.", fr: "Cite deux modèles de fondation pour la pose." },
          a: { en: "Sapiens (human pose, Meta) and FoundationPose (6D pose of objects, NVIDIA).",
            fr: "Sapiens (pose humaine, Meta) et FoundationPose (pose 6D d'objets, NVIDIA)." }
        }
      ]
    }
  ]);

  /* ---------- p06 exam 2026 Q7-Q11 ---------- */
  pg("p06", ["Past Exam (13/01/2026): Questions 7 to 11 on LSTM loss extrapolation, U-Net and Attention U-Net", "Examen du 13/01/2026 : Questions 7 à 11 sur LSTM, U-Net et Attention U-Net", "امتحان 13 جانفي 2026: الأسئلة 7 إلى 11 حول LSTM و U-Net"], [
    {
      t: "callout",
      kind: "warning",
      title: { en: "No correction, topics outside our course files",
        fr: "Pas de corrigé, sujets hors de nos fichiers de cours",
        aeb: "ما فمّاش إصلاح، والمواضيع خارج ملفات الدرس" },
      text: { en: "Questions 7 to 11 of the exam of 13/01/2026 (D. Sebai), without marks. The course files we have do not explain LSTM extrapolation, U-Net or attention gates. The answers are proposed from research articles found on the web and named at the end.",
        fr: "Questions 7 à 11 de l'examen du 13/01/2026 (D. Sebai), sans barème. Les fichiers de cours que nous avons n'expliquent ni l'extrapolation par LSTM, ni U-Net, ni les portes d'attention. Les réponses sont proposées d'après des articles de recherche trouvés sur le web et cités à la fin.",
        aeb: "الأسئلة 7 حتى 11 من امتحان 13/01/2026 (<bdi dir=\"ltr\">D. Sebai</bdi>)، بلا أعداد. ملفات الدرس اللي عندنا ما تفسّرش التوقّع <bdi dir=\"ltr\">(extrapolation)</bdi> بـ <bdi dir=\"ltr\">LSTM</bdi> ولا <bdi dir=\"ltr\">U-Net</bdi> ولا بوابات الانتباه <bdi dir=\"ltr\">(portes d'attention)</bdi>. الأجوبة مقترحة حسب مقالات بحث من الإنترنت مذكورة في الآخر." }
    },
    EXR({
      title: ["Exam 2026 - Questions 7 to 11", "Examen 2026 - Questions 7 à 11", "امتحان 2026 - الأسئلة 7 إلى 11"],
      source: "Examen Dorsaf Sebai · 13/01/2026 · Questions 7-11 (Option IVA)",
      scan: "assets/img/exams/apprentissage/exam2026_q7_q11.webp",
      scanCaption: ["Original scan of Questions 7 to 11 (Examen Dorsaf Sebai, 13/01/2026).", "Scan original des Questions 7 à 11 (Examen Dorsaf Sebai, 13/01/2026).", "النسخة الأصلية للأسئلة 7 حتى 11 من امتحان 13 جانفي 2026."],
      statement: { en: "7. Explain how an LSTM can be used for validation loss curve extrapolation.\n8. Define the U-Net architecture.\n9. What is the purpose of a skip connection in a U-Net?\n10. What is the role of an attention gate in an attention U-NET?\n11. What is the effect of going deeper in a U-Net?",
      fr: "7. Explain how an LSTM can be used for validation loss curve extrapolation.\n8. Define the U-Net architecture.\n9. What is the purpose of a skip connection in a U-Net?\n10. What is the role of an attention gate in an attention U-NET?\n11. What is the effect of going deeper in a U-Net?\n\nTraduction :\n7. Expliquer comment un LSTM peut servir à extrapoler la courbe de perte de validation.\n8. Définir l'architecture U-Net.\n9. À quoi sert une skip connection dans un U-Net ?\n10. Quel est le rôle d'une porte d'attention dans un attention U-Net ?\n11. Quel est l'effet d'aller plus en profondeur dans un U-Net ?" },
      hint: ["Keep each answer concise and precise as requested on page 1: LSTM = sequence-to-sequence / autoregressive forecasting of partial loss curve; U-Net = symmetric contracting/expanding CNN with skips; Skip = preserve high-res spatial details + gradient flow; Attention gate = weight skip features to suppress background; Deeper = larger receptive field & richer semantics vs more parameters, memory and overfitting risk.", "Réponses concises et précises : LSTM = prédiction séquentielle de la courbe ; U-Net = encodeur-décodeur symétrique en U ; Skip = détails haute résolution + gradients ; Attention gate = filtrage du fond ; Plus profond = champ récepteur vs paramètres/surapprentissage.", "أجوبة مختصرة ودقيقة لكل سؤال حسب النقاط الأساسية متاع الموديل 5."],
      official: false,
      sol: [
      { t: "h2", text: { en: "Question 7: LSTM and the validation loss curve", fr: "Question 7 : LSTM et courbe de perte de validation" } },
      {
        t: "p",
        text: { en: "The validation loss, epoch after epoch, is a time series, and an LSTM is made for sequences. (1) Train a small number of configurations to the end and keep their complete curves. (2) Train the LSTM on these curves: input = the losses of the first epochs, output = the final loss. (3) For every new configuration, train only these first epochs, let the LSTM predict the final loss, and continue only the best ones. The search for hyperparameters or architectures becomes much shorter. In Starfish: one LSTM unit and one dense layer (14 parameters), fed with the first 10 epochs.",
          fr: "La perte de validation, epoch après epoch, est une série temporelle, et un LSTM est fait pour les séquences. (1) Entraîner jusqu'au bout un petit nombre de configurations et garder leurs courbes complètes. (2) Entraîner le LSTM sur ces courbes : entrée = pertes des premières epochs, sortie = perte finale. (3) Pour chaque nouvelle configuration, n'entraîner que ces premières epochs, laisser le LSTM prédire la perte finale, et ne continuer que les meilleures. La recherche d'hyperparamètres ou d'architectures devient bien plus courte. Dans Starfish : une unité LSTM et une couche dense (14 paramètres), alimentées par les 10 premières epochs." }
      },
      {
        t: "svg",
        svg: { en: "<svg viewBox=\"0 0 740 250\" width=\"740\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><line x1=\"60\" y1=\"205\" x2=\"470\" y2=\"205\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"480,205 470,200 470,210\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"60\" y1=\"205\" x2=\"60\" y2=\"40\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"60,30 55,40 65,40\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"480\" y=\"226\" text-anchor=\"middle\" font-size=\"13\">epochs</text><text x=\"66\" y=\"24\" text-anchor=\"start\" font-size=\"13\">validation loss</text><rect x=\"60\" y=\"40\" width=\"130\" height=\"165\" fill=\"#56B4E9\" fill-opacity=\".18\"/><text x=\"125\" y=\"58\" text-anchor=\"middle\" font-size=\"12\">seen (10)</text><path d=\"M60.0,70.0 L73.0,91.8 L86.0,109.6 L99.0,124.1 L112.0,136.1 L125.0,145.9 L138.0,153.9 L151.0,160.4 L164.0,165.8 L177.0,170.2 L190.0,173.8 \" fill=\"none\" stroke=\"#009E73\" stroke-width=\"3\"/><path d=\"M190.0,173.8 L203.0,176.7 L216.0,179.1 L229.0,181.1 L242.0,182.7 L255.0,184.0 L268.0,185.1 L281.0,186.0 L294.0,186.7 L307.0,187.3 L320.0,187.8 L333.0,188.2 L346.0,188.5 L359.0,188.8 L372.0,189.0 L385.0,189.2 L398.0,189.3 L411.0,189.5 L424.0,189.6 L437.0,189.6 L450.0,189.7 \" fill=\"none\" stroke=\"#009E73\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><circle cx=\"450\" cy=\"189.70254973880003\" r=\"5\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"1.6\"/><path d=\"M60.0,82.0 L73.0,90.0 L86.0,96.9 L99.0,102.9 L112.0,108.1 L125.0,112.6 L138.0,116.5 L151.0,119.9 L164.0,122.9 L177.0,125.4 L190.0,127.6 \" fill=\"none\" stroke=\"#E69F00\" stroke-width=\"3\"/><path d=\"M190.0,127.6 L203.0,129.5 L216.0,131.2 L229.0,132.6 L242.0,133.9 L255.0,135.0 L268.0,135.9 L281.0,136.7 L294.0,137.4 L307.0,138.0 L320.0,138.6 L333.0,139.0 L346.0,139.4 L359.0,139.8 L372.0,140.1 L385.0,140.3 L398.0,140.5 L411.0,140.7 L424.0,140.9 L437.0,141.0 L450.0,141.2 \" fill=\"none\" stroke=\"#E69F00\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><circle cx=\"450\" cy=\"141.174172796017\" r=\"5\" fill=\"#E69F00\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><path d=\"M60.0,67.0 L73.0,77.0 L86.0,84.7 L99.0,90.7 L112.0,95.4 L125.0,99.1 L138.0,102.0 L151.0,104.2 L164.0,105.9 L177.0,107.3 L190.0,108.3 \" fill=\"none\" stroke=\"#D55E00\" stroke-width=\"3\"/><path d=\"M190.0,108.3 L203.0,109.1 L216.0,109.8 L229.0,110.3 L242.0,110.6 L255.0,110.9 L268.0,111.2 L281.0,111.4 L294.0,111.5 L307.0,111.6 L320.0,111.7 L333.0,111.8 L346.0,111.8 L359.0,111.9 L372.0,111.9 L385.0,111.9 L398.0,111.9 L411.0,111.9 L424.0,112.0 L437.0,112.0 L450.0,112.0 \" fill=\"none\" stroke=\"#D55E00\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><circle cx=\"450\" cy=\"111.97511120334336\" r=\"5\" fill=\"#D55E00\" stroke=\"#D55E00\" stroke-width=\"1.6\"/><rect x=\"520\" y=\"40\" width=\"205\" height=\"48\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"622.5\" y=\"60\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\">LSTM + dense layer</text><text x=\"622.5\" y=\"78\" text-anchor=\"middle\" font-size=\"12\">predicts the final value</text><line x1=\"622\" y1=\"88\" x2=\"622\" y2=\"108\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"622,118 627,108 617,108\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"520\" y=\"118\" width=\"205\" height=\"36\" rx=\"8\" fill=\"#7a869a22\" stroke=\"#7a869a\" stroke-width=\"1.6\"/><text x=\"622.5\" y=\"141\" text-anchor=\"middle\" font-size=\"13\">rank the configurations</text><text x=\"622\" y=\"184\" text-anchor=\"middle\" font-size=\"12\" fill=\"#009E73\">lowest predicted loss: go on</text><text x=\"622\" y=\"206\" text-anchor=\"middle\" font-size=\"12\" fill=\"#D55E00\">others: stopped early</text></g></svg>",
          fr: "<svg viewBox=\"0 0 740 250\" width=\"740\" xmlns=\"http://www.w3.org/2000/svg\"><g font-size=\"14\" fill=\"currentColor\"><line x1=\"60\" y1=\"205\" x2=\"470\" y2=\"205\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"480,205 470,200 470,210\" fill=\"#7a869a\" stroke=\"#7a869a\"/><line x1=\"60\" y1=\"205\" x2=\"60\" y2=\"40\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"60,30 55,40 65,40\" fill=\"#7a869a\" stroke=\"#7a869a\"/><text x=\"480\" y=\"226\" text-anchor=\"middle\" font-size=\"13\">epochs</text><text x=\"66\" y=\"24\" text-anchor=\"start\" font-size=\"13\">perte de validation</text><rect x=\"60\" y=\"40\" width=\"130\" height=\"165\" fill=\"#56B4E9\" fill-opacity=\".18\"/><text x=\"125\" y=\"58\" text-anchor=\"middle\" font-size=\"12\">vu (10)</text><path d=\"M60.0,70.0 L73.0,91.8 L86.0,109.6 L99.0,124.1 L112.0,136.1 L125.0,145.9 L138.0,153.9 L151.0,160.4 L164.0,165.8 L177.0,170.2 L190.0,173.8 \" fill=\"none\" stroke=\"#009E73\" stroke-width=\"3\"/><path d=\"M190.0,173.8 L203.0,176.7 L216.0,179.1 L229.0,181.1 L242.0,182.7 L255.0,184.0 L268.0,185.1 L281.0,186.0 L294.0,186.7 L307.0,187.3 L320.0,187.8 L333.0,188.2 L346.0,188.5 L359.0,188.8 L372.0,189.0 L385.0,189.2 L398.0,189.3 L411.0,189.5 L424.0,189.6 L437.0,189.6 L450.0,189.7 \" fill=\"none\" stroke=\"#009E73\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><circle cx=\"450\" cy=\"189.70254973880003\" r=\"5\" fill=\"#009E73\" stroke=\"#009E73\" stroke-width=\"1.6\"/><path d=\"M60.0,82.0 L73.0,90.0 L86.0,96.9 L99.0,102.9 L112.0,108.1 L125.0,112.6 L138.0,116.5 L151.0,119.9 L164.0,122.9 L177.0,125.4 L190.0,127.6 \" fill=\"none\" stroke=\"#E69F00\" stroke-width=\"3\"/><path d=\"M190.0,127.6 L203.0,129.5 L216.0,131.2 L229.0,132.6 L242.0,133.9 L255.0,135.0 L268.0,135.9 L281.0,136.7 L294.0,137.4 L307.0,138.0 L320.0,138.6 L333.0,139.0 L346.0,139.4 L359.0,139.8 L372.0,140.1 L385.0,140.3 L398.0,140.5 L411.0,140.7 L424.0,140.9 L437.0,141.0 L450.0,141.2 \" fill=\"none\" stroke=\"#E69F00\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><circle cx=\"450\" cy=\"141.174172796017\" r=\"5\" fill=\"#E69F00\" stroke=\"#E69F00\" stroke-width=\"1.6\"/><path d=\"M60.0,67.0 L73.0,77.0 L86.0,84.7 L99.0,90.7 L112.0,95.4 L125.0,99.1 L138.0,102.0 L151.0,104.2 L164.0,105.9 L177.0,107.3 L190.0,108.3 \" fill=\"none\" stroke=\"#D55E00\" stroke-width=\"3\"/><path d=\"M190.0,108.3 L203.0,109.1 L216.0,109.8 L229.0,110.3 L242.0,110.6 L255.0,110.9 L268.0,111.2 L281.0,111.4 L294.0,111.5 L307.0,111.6 L320.0,111.7 L333.0,111.8 L346.0,111.8 L359.0,111.9 L372.0,111.9 L385.0,111.9 L398.0,111.9 L411.0,111.9 L424.0,112.0 L437.0,112.0 L450.0,112.0 \" fill=\"none\" stroke=\"#D55E00\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><circle cx=\"450\" cy=\"111.97511120334336\" r=\"5\" fill=\"#D55E00\" stroke=\"#D55E00\" stroke-width=\"1.6\"/><rect x=\"520\" y=\"40\" width=\"205\" height=\"48\" rx=\"8\" fill=\"#2F669022\" stroke=\"#2F6690\" stroke-width=\"1.6\"/><text x=\"622.5\" y=\"60\" text-anchor=\"middle\" font-weight=\"700\" font-size=\"12\">LSTM + couche dense</text><text x=\"622.5\" y=\"78\" text-anchor=\"middle\" font-size=\"12\">prédit la valeur finale</text><line x1=\"622\" y1=\"88\" x2=\"622\" y2=\"108\" stroke=\"#7a869a\" stroke-width=\"1.8\"/><polygon points=\"622,118 627,108 617,108\" fill=\"#7a869a\" stroke=\"#7a869a\"/><rect x=\"520\" y=\"118\" width=\"205\" height=\"36\" rx=\"8\" fill=\"#7a869a22\" stroke=\"#7a869a\" stroke-width=\"1.6\"/><text x=\"622.5\" y=\"141\" text-anchor=\"middle\" font-size=\"13\">classer les configurations</text><text x=\"622\" y=\"184\" text-anchor=\"middle\" font-size=\"12\" fill=\"#009E73\">perte prédite la plus basse : continuer</text><text x=\"622\" y=\"206\" text-anchor=\"middle\" font-size=\"12\" fill=\"#D55E00\">autres : arrêtées tôt</text></g></svg>" },
        caption: { en: "Solid: epochs really trained. Dashed: what the LSTM extrapolates. Only the configuration with the lowest prediction is trained to the end (invented curves).",
          fr: "Trait plein : epochs réellement entraînées. Pointillé : ce que le LSTM extrapole. Seule la configuration à la prédiction la plus basse est entraînée jusqu'au bout (courbes inventées)." }
      },
      { t: "h2", text: { en: "Question 8: U-Net", fr: "Question 8 : U-Net" } },
      {
        t: "p",
        text: { en: "A fully convolutional network for segmentation: it gives a class to each pixel. A contracting path (3x3 convolutions + ReLU, 2x2 max pooling, channels doubled at each level) captures the context. A symmetric expanding path (up-convolutions) brings back the resolution. At each level the encoder maps are copied and concatenated to the decoder maps. A final 1x1 convolution gives the classes. No fully connected layer; the drawing has the shape of a U.",
          fr: "Un réseau entièrement convolutif pour la segmentation : il donne une classe à chaque pixel. Un chemin contractant (convolutions 3x3 + ReLU, max pooling 2x2, canaux doublés à chaque niveau) capte le contexte. Un chemin expansif symétrique (up-convolutions) rétablit la résolution. À chaque niveau, les cartes de l'encodeur sont copiées et concaténées à celles du décodeur. Une convolution 1x1 finale donne les classes. Aucune couche entièrement connectée ; le schéma a la forme d'un U." }
      },
      { t: "h2", text: { en: "Question 9: skip connection", fr: "Question 9 : skip connection" } },
      {
        t: "p",
        text: { en: "Pooling keeps the meaning but loses the exact position. The skip connection gives the decoder the high-resolution maps of the encoder, so that it combines \"what\" (deep, coarse) and \"where\" (shallow, fine), and draws precise borders. It also gives the gradient a short way back.",
          fr: "Le pooling garde le sens mais perd la position exacte. La skip connection donne au décodeur les cartes haute résolution de l'encodeur : il combine ainsi le « quoi » (profond, grossier) et le « où » (peu profond, fin), et trace des contours précis. Elle offre aussi au gradient un chemin de retour court." }
      },
      { t: "h2", text: { en: "Question 10: attention gate", fr: "Question 10 : porte d'attention" } },
      {
        t: "p",
        text: { en: "It is placed on the skip connection. It receives the encoder maps and a coarser, more semantic signal from the decoder, computes a coefficient between 0 and 1 for each position, and multiplies the encoder maps by it. Irrelevant regions are suppressed, the target structure is highlighted, and no separate localisation network is needed.",
          fr: "Elle se place sur la skip connection. Elle reçoit les cartes de l'encodeur et un signal plus grossier et plus sémantique du décodeur, calcule un coefficient entre 0 et 1 pour chaque position, et multiplie les cartes de l'encodeur par ce coefficient. Les régions inutiles sont atténuées, la structure cible est mise en valeur, et aucun réseau de localisation séparé n'est nécessaire." }
      },
      { t: "h2", text: { en: "Question 11: going deeper", fr: "Question 11 : aller plus en profondeur" } },
      {
        t: "p",
        text: { en: "Each level halves the size of the maps and doubles the channels. Gain: a larger receptive field, more context, more abstract features. Cost: less precise localisation (which the skips must compensate), many more parameters and memory, slower training and a higher risk of overfitting on a small dataset. So the depth is a compromise that depends on the size of the objects and of the dataset.",
          fr: "Chaque niveau divise par deux la taille des cartes et double les canaux. Gain : champ récepteur plus grand, plus de contexte, caractéristiques plus abstraites. Coût : localisation moins précise (que les skips doivent compenser), beaucoup plus de paramètres et de mémoire, entraînement plus lent et risque de surapprentissage plus élevé sur une petite base. La profondeur est donc un compromis qui dépend de la taille des objets et de la base." }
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
            { en: "Internet source: Hu, Im, Asgar and Katti, Starfish: Resilient Image Compression for AIoT Cameras (SenSys 2020), panhu.me/pdf/2020/Starfish.pdf, section 3.1 on architecture search, figures 6 and 7, table 4. The question uses the vocabulary of this article (learning curve extrapolation, validation loss, LSTM).",
              fr: "Source Internet : Hu, Im, Asgar et Katti, Starfish: Resilient Image Compression for AIoT Cameras (SenSys 2020), panhu.me/pdf/2020/Starfish.pdf, section 3.1 sur la recherche d'architecture, figures 6 et 7, tableau 4. La question reprend le vocabulaire de cet article (learning curve extrapolation, validation loss, LSTM)." }
          ],
          [
            "8, 9",
            { en: "The course only names U-Net among the CNN applications (CNN.pdf, slide 41). Internet source: Ronneberger, Fischer and Brox, U-Net, arxiv.org/abs/1505.04597, abstract, section 1 and figure 1. The remark on the gradient is general knowledge, not a sentence of this article.",
              fr: "Le cours cite seulement U-Net parmi les applications des CNN (CNN.pdf, slide 41). Source Internet : Ronneberger, Fischer et Brox, U-Net, arxiv.org/abs/1505.04597, résumé, section 1 et figure 1. La remarque sur le gradient est une connaissance générale, pas une phrase de cet article." }
          ],
          [
            "10",
            { en: "Internet source: Oktay and others, Attention U-Net: Learning Where to Look for the Pancreas, arxiv.org/abs/1804.03999, abstract and section 2.",
              fr: "Source Internet : Oktay et autres, Attention U-Net: Learning Where to Look for the Pancreas, arxiv.org/abs/1804.03999, résumé et section 2." }
          ],
          [
            "11",
            { en: "The U-Net article states the compromise: more max pooling gives more context but reduces localisation accuracy (section 1). The cost in parameters and overfitting is a reasoned answer, without a precise source.",
              fr: "L'article U-Net énonce le compromis : plus de max pooling donne plus de contexte mais réduit la précision de localisation (section 1). Le coût en paramètres et le surapprentissage sont une réponse raisonnée, sans source précise." }
          ]
        ]
      }
    ]
    })
  ]);

  /* ---------- p07 exam 2026 Q12-Q14 ---------- */
  pg("p07", ["Past Exam (13/01/2026): Questions 12, 13 and 14 on Re-ID, Satellite Water and Pose Foundation Models", "Examen du 13/01/2026 : Questions 12, 13 et 14 sur Re-ID, eau satellite et pose", "امتحان 13 جانفي 2026: الأسئلة 12 و 13 و 14 حول إعادة التعرّف <bdi dir=\"ltr\">(Re-ID)</bdi> والماء والوضعية <bdi dir=\"ltr\">(pose)</bdi>"], [
    {
      t: "callout",
      kind: "warning",
      title: { en: "No correction, topics outside our course files",
        fr: "Pas de corrigé, sujets hors de nos fichiers de cours",
        aeb: "ما فمّاش إصلاح، والمواضيع خارج ملفات الدرس" },
      text: { en: "Questions 12 to 14 of the exam of 13/01/2026 (D. Sebai), without marks. These subjects are not in the course files we have. The answers are proposed from web sources, named at the end; the expected example may have been another one seen in class.",
        fr: "Questions 12 à 14 de l'examen du 13/01/2026 (D. Sebai), sans barème. Ces sujets ne sont pas dans les fichiers de cours que nous avons. Les réponses sont proposées d'après des sources web, citées à la fin ; l'exemple attendu était peut-être un autre, vu en séance.",
        aeb: "الأسئلة 12 حتى 14 من امتحان 13/01/2026 (<bdi dir=\"ltr\">D. Sebai</bdi>)، بلا أعداد. المواضيع هاذي موش موجودة في ملفات الدرس اللي عندنا. الأجوبة مقترحة حسب مصادر من الإنترنت مذكورة في الآخر؛ وينجّم يكون المثال المنتظر حاجة أخرى تشافت في القسم." }
    },
    EXR({
      title: ["Exam 2026 - Questions 12 to 14", "Examen 2026 - Questions 12 à 14", "امتحان 2026 - الأسئلة 12 إلى 14"],
      source: "Examen Dorsaf Sebai · 13/01/2026 · Questions 12-14 (Option IVA)",
      scan: "assets/img/exams/apprentissage/exam2026_q12_q14.webp",
      scanCaption: ["Original scan of Questions 12, 13 and 14 (Examen Dorsaf Sebai, 13/01/2026).", "Scan original des Questions 12, 13 et 14 (Examen Dorsaf Sebai, 13/01/2026).", "النسخة الأصلية للأسئلة 12 و 13 و 14 من امتحان 13 جانفي 2026."],
      statement: { en: "12. Define re-identification.\n13. Give examples of data that can be extracted from satellite images for water estimation.\n14. Name a foundation model for pose estimation.",
      fr: "12. Define re-identification.\n13. Give examples of data that can be extracted from satellite images for water estimation.\n14. Name a foundation model for pose estimation.\n\nTraduction :\n12. Définir la ré-identification.\n13. Donner des exemples de données que l'on peut extraire d'images satellites pour l'estimation de l'eau.\n14. Citer un modèle de fondation pour l'estimation de pose." },
      hint: ["Give crisp, direct answers: Re-ID = matching the exact same identity across non-overlapping cameras/times; Satellite water = water surface extent/masks, NDWI/MNDWI, water level/volume, soil moisture, turbidity; Pose foundation model = Sapiens, ViTPose, or FoundationPose.", "Réponses directes : Re-ID = appariement d'une même identité entre caméras ; Eau satellite = surface d'eau, NDWI/MNDWI, volume, humidité du sol, turbidité ; Modèle de fondation pose = Sapiens, ViTPose ou FoundationPose.", "أجوبة مباشرة ومختصرة: إعادة التعرّف، مؤشّرات ومساحات الماء من الأقمار، واسم نموذج تأسيسي كيف " + Bd("Sapiens") + " ولا " + Bd("ViTPose") + "."],
      official: false,
      sol: [
      { t: "h2", text: { en: "Question 12: re-identification", fr: "Question 12 : ré-identification" } },
      {
        t: "p",
        text: { en: "Given an image of a person or an object (for example a vehicle), decide whether the same one appears in the images of other cameras whose fields of view do not overlap, or of the same camera at another time. In practice it is a retrieval problem: the network turns each image into a feature vector and ranks the gallery by distance. Difficulties: viewpoint, light, pose, low resolution, occlusion.",
          fr: "À partir d'une image d'une personne ou d'un objet (un véhicule par exemple), décider si le même apparaît dans les images d'autres caméras dont les champs ne se recouvrent pas, ou de la même caméra à un autre moment. En pratique c'est un problème de recherche : le réseau transforme chaque image en vecteur de caractéristiques et classe la galerie par distance. Difficultés : point de vue, lumière, pose, basse résolution, occultation." }
      },
      { t: "h2", text: { en: "Question 13: data for water estimation", fr: "Question 13 : données pour l'estimation de l'eau" } },
      {
        t: "table",
        head: [{ en: "Data", fr: "Donnée" }, { en: "What it tells", fr: "Ce que ça indique" }],
        rows: [
          [
            { en: "Water index NDWI = (green - near infrared) / (green + near infrared), or MNDWI with short-wave infrared",
              fr: "Indice d'eau NDWI = (vert - proche infrarouge) / (vert + proche infrarouge), ou MNDWI avec l'infrarouge à ondes courtes" },
            { en: "mask and area of lakes, dams, rivers, floods", fr: "masque et surface des lacs, barrages, rivières, inondations" }
          ],
          [
            { en: "Height of the water surface (radar)", fr: "Hauteur de la surface d'eau (radar)" },
            { en: "level; with the area, the change in volume", fr: "niveau ; avec la surface, la variation de volume" }
          ],
          [
            { en: "Soil moisture", fr: "Humidité du sol" },
            { en: "water in the top centimetres of the ground", fr: "eau dans les premiers centimètres du sol" }
          ],
          [
            { en: "Evapotranspiration, from an energy balance", fr: "Évapotranspiration, par bilan d'énergie" },
            { en: "water consumed by crops, pixel by pixel", fr: "eau consommée par les cultures, pixel par pixel" }
          ],
          [
            { en: "NDWI of vegetation = (near infrared - short-wave infrared) / (sum)",
              fr: "NDWI de la végétation = (proche infrarouge - infrarouge à ondes courtes) / (somme)" },
            { en: "water content of the leaves", fr: "teneur en eau des feuilles" }
          ]
        ],
        caption: { en: "Two or three examples are enough on the paper.", fr: "Deux ou trois exemples suffisent sur la copie." }
      },
      { t: "h2", text: { en: "Question 14: foundation model for pose", fr: "Question 14 : modèle de fondation pour la pose" } },
      {
        t: "p",
        text: { en: "<b>Sapiens</b> (Meta): pre-trained on 300 million human images, then fine-tuned for 2D human pose, segmentation, depth and normals. Or <b>FoundationPose</b> (NVIDIA): 6D pose of objects, including objects never seen in training. One name is enough; say whether it is human pose or object pose. ViTPose is a strong human pose network, but its authors present it as a baseline, not as a foundation model: prefer the first two.",
          fr: "<b>Sapiens</b> (Meta) : pré-entraîné sur 300 millions d'images humaines, puis affiné pour la pose humaine 2D, la segmentation, la profondeur et les normales. Ou <b>FoundationPose</b> (NVIDIA) : pose 6D d'objets, y compris jamais vus à l'entraînement. Un seul nom suffit ; préciser pose humaine ou pose d'objet. ViTPose est un bon réseau de pose humaine, mais ses auteurs le présentent comme une baseline, pas comme un modèle de fondation : préférer les deux premiers." }
      },
      {
        t: "table",
        head: [
          { en: "Question", fr: "Question" },
          { en: "Why this is right, and where the course says it", fr: "Pourquoi c'est juste, et où le cours le dit" }
        ],
        rows: [
          [
            "12",
            { en: "Internet source: Ye and others, Deep Learning for Person Re-identification: A Survey and Outlook, arxiv.org/abs/2001.04193, abstract and section 1.",
              fr: "Source Internet : Ye et autres, Deep Learning for Person Re-identification: A Survey and Outlook, arxiv.org/abs/2001.04193, résumé et section 1." }
          ],
          [
            "13",
            { en: "Internet sources: Wikipedia, Normalized difference water index; Soil Moisture Active Passive (top 5 cm of soil); Evapotranspiration (SEBAL and METRIC) on en.wikipedia.org; NASA, SWOT mission overview, swot.jpl.nasa.gov/mission/overview (elevation of land surface water). \"Water estimation\" is not defined in the paper: we cover surface water, soil and crops.",
              fr: "Sources Internet : Wikipedia, Normalized difference water index ; Soil Moisture Active Passive (5 premiers cm du sol) ; Evapotranspiration (SEBAL et METRIC) sur en.wikipedia.org ; NASA, présentation de la mission SWOT, swot.jpl.nasa.gov/mission/overview (hauteur des eaux continentales). « Water estimation » n'est pas défini dans le sujet : nous couvrons eaux de surface, sol et cultures." }
          ],
          [
            "14",
            { en: "Internet sources: Sapiens, arxiv.org/abs/2408.12569; FoundationPose, arxiv.org/abs/2312.08344; ViTPose, arxiv.org/abs/2204.12484 (abstracts).",
              fr: "Sources Internet : Sapiens, arxiv.org/abs/2408.12569 ; FoundationPose, arxiv.org/abs/2312.08344 ; ViTPose, arxiv.org/abs/2204.12484 (résumés)." }
          ]
        ]
      }
    ]
    })
  ]);
})();
