/* entrepreneuriat m4: Business Models (VPC, BMC, Lean Canvas, Ecosystem & Break-Even) */
(function () {
  /* video drawings: one function draws every frame of a video, frame i keeps what frame i-1 showed */
  var VK = (function () {
    var INK = "#1B2430", C = { b: "#0072B2", s: "#56B4E9", o: "#E69F00", g: "#009E73", r: "#D55E00", p: "#CC79A7", y: "#F0E442", n: "#8A94A3", w: "#FFFFFF", k: INK, l: "#C9D1DC" };
    function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
    function tx(x, y, s, o) {
      o = o || {}; var rt = /[\u0600-\u06ff]/.test(s), a = o.a || "middle";
      if (rt) a = a === "start" ? "end" : a === "end" ? "start" : a;
      return '<text x="' + x + '" y="' + y + '" font-size="' + (o.fs || 19) + '" text-anchor="' + a + '"' + (rt ? ' direction="rtl"' : "") + ' fill="' + (o.f || INK) + '"' + (o.b ? ' font-weight="700"' : "") + ">" + esc(s) + "</text>";
    }
    function at(o) { o = o || {}; return (o.st ? ' stroke="' + o.st + '" stroke-width="' + (o.sw || 3) + '"' : "") + (o.d ? ' stroke-dasharray="' + o.d + '"' : "") + (o.op ? ' opacity="' + o.op + '"' : "") + (o.cls ? ' class="' + o.cls + '"' : ""); }
    function rc(x, y, w, h, f, o) { o = o || {}; return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.rx == null ? 10 : o.rx) + '" fill="' + f + '"' + at(o) + "/>"; }
    function bx(x, y, w, h, f, ls, o) {
      o = o || {}; ls = [].concat(ls); var fs = o.fs || 19, lh = fs * 1.25, y0 = y + h / 2 - (ls.length - 1) * lh / 2 + fs * 0.35;
      var tc = o.tc || (/^#(F|E|56|C9|D)/.test(f) ? INK : "#FFFFFF");
      return rc(x, y, w, h, f, o) + ls.map(function (s, i) { return tx(x + w / 2, (y0 + i * lh).toFixed(1), s, { fs: fs, f: tc, b: !i && o.b !== 0 }); }).join("");
    }
    function ln(x1, y1, x2, y2, c, w, o) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + at(o) + "/>"; }
    function ar(x1, y1, x2, y2, c, w, o) {
      w = w || 4; var a = Math.atan2(y2 - y1, x2 - x1), L = 6 + w * 2.6, W = 3 + w * 1.5, bx1 = x2 - L * Math.cos(a), by1 = y2 - L * Math.sin(a), f = function (n) { return n.toFixed(1); };
      return ln(x1, y1, f(bx1), f(by1), c, w, o) + '<polygon points="' + x2 + "," + y2 + " " + f(bx1 - W * Math.sin(a)) + "," + f(by1 + W * Math.cos(a)) + " " + f(bx1 + W * Math.sin(a)) + "," + f(by1 - W * Math.cos(a)) + '" fill="' + c + '"/>';
    }
    function ci(x, y, r, f, o) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + at(o) + "/>"; }
    function pa(d, f, o) { return '<path d="' + d + '" fill="' + (f || "none") + '" stroke-linecap="round" stroke-linejoin="round"' + at(o) + "/>"; }
    /* appear after a wait (seconds); the drawn state is the final one */
    function ap(s, wait) { var T = (wait || 0) + 0.7; return '<g><animate attributeName="opacity" values="0;0;1" keyTimes="0;' + ((wait || 0) / T).toFixed(3) + ';1" dur="' + T + 's" fill="freeze"/>' + s + "</g>"; }
    /* slide in from an offset */
    function sl(s, dx, dy, dur) { return '<g><animateTransform attributeName="transform" type="translate" values="' + dx + " " + dy + ';0 0" dur="' + (dur || 1) + 's" calcMode="spline" keySplines=".3 0 .2 1" fill="freeze"/>' + s + "</g>"; }
    /* thing drawn at its start point that travels again and again */
    function mv(s, path, dur) { return "<g>" + s + '<animateMotion path="' + path + '" dur="' + dur + 's" repeatCount="indefinite"/></g>'; }
    function pu(s) { return '<g class="pulse">' + s + "</g>"; }
    function video(title, says, draw) {
      return { title: title, frames: says.map(function (s, i) {
        var o = {};
        ["en", "fr", "aeb"].forEach(function (l, k) {
          var t = function () { return arguments.length === 1 ? arguments[0] : arguments[k]; };
          var on = function (n, g, wait) { return i < n ? "" : i === n ? ap(g, wait) : g; };
          o[l] = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450" role="img" aria-label="' + esc(title[l]) + '" font-family="Segoe UI, Arial, sans-serif" direction="ltr"><rect width="800" height="450" rx="14" fill="#F7F9FC"/>' + draw(i, t, on) + "</svg>";
        });
        return { svg: o, say: { en: s[0], fr: s[1], aeb: s[2] }, ms: Math.round(s[1].length * 68) };
      }) };
    }
    return { INK: INK, C: C, tx: tx, rc: rc, bx: bx, ln: ln, ar: ar, ci: ci, pa: pa, ap: ap, sl: sl, mv: mv, pu: pu, video: video };
  })();
  var vidBmc = (function () {
    var K = VK, C = K.C, tx = K.tx, bx = K.bx, rc = K.rc, ar = K.ar;
    /* the nine blocks: x, y, w, h, colour, group */
    var B = [[14, 14, 154, 290, C.o, 3], [168, 14, 154, 145, C.o, 3], [168, 159, 154, 145, C.o, 3], [322, 14, 156, 290, C.b, 1], [478, 14, 154, 145, C.g, 2], [478, 159, 154, 145, C.g, 2], [632, 14, 154, 290, C.g, 2], [14, 304, 386, 90, C.r, 4], [400, 304, 386, 90, C.p, 4]];
    return K.video({ en: "The Business Model Canvas as a circuit", fr: "Le Business Model Canvas comme un circuit", aeb: "الـ Business Model Canvas كي الدارة" }, [
      ["You want to sell bamboo toothbrushes. A friend asks: to whom, how, and with what money? Nine boxes on one page: this is the Business Model Canvas.", "Vous voulez vendre des brosses à dents en bambou. Un ami demande : à qui, comment, et avec quel argent ? Neuf cases sur une page : c'est le Business Model Canvas.", "تحب تبيع فرشات سنان بالبامبو. صاحبك يسألك: لشكون، كيفاش، وبأنا فلوس؟ تسعة خانات في ورقة وحدة: هذا هو الـ Business Model Canvas."],
      ["Start in the centre. The value proposition says what you bring: brushing your teeth without throwing away plastic every three months.", "Commencez au centre. La proposition de valeur dit ce que vous apportez : se brosser les dents sans jeter de plastique tous les trois mois.", "ابدا من الوسط. عرض القيمة <bdi dir=\"ltr\">(proposition de valeur)</bdi> يقول شنوّة تجيب: تغسل سنانك من غير ما ترمي بلاستيك كل ثلاثة شهور."],
      ["On the right, the customer. The segments: students and families. The channels: pharmacies and a website. The relationship: a reminder every three months to change the brush.", "À droite, le client. Les segments : des étudiants et des familles. Les canaux : des pharmacies et un site. La relation : un rappel tous les trois mois pour changer de brosse.", "على اليمين، الحريف. الشرائح <bdi dir=\"ltr\">(segments)</bdi>: طلبة وعايلات. القنوات <bdi dir=\"ltr\">(canaux)</bdi>: صيدليات وموقع. العلاقة <bdi dir=\"ltr\">(relation)</bdi>: تذكير كل ثلاثة شهور باش يبدّل الفرشة."],
      ["On the left, the factory. The partners: a bamboo supplier. The activities: cutting, assembling, checking. The resources: a workshop and a machine.", "À gauche, la fabrique. Les partenaires : un fournisseur de bambou. Les activités : couper, assembler, contrôler. Les ressources : un atelier et une machine.", "على اليسار، المعمل. الشركاء <bdi dir=\"ltr\">(partenaires)</bdi>: مزوّد بامبو. الأنشطة <bdi dir=\"ltr\">(activités)</bdi>: قصّان، تركيب، مراقبة. الموارد <bdi dir=\"ltr\">(ressources)</bdi>: ورشة وماكينة."],
      ["At the bottom, the money. The costs: four dinars per brush. The revenue: six dinars. Each sale leaves two dinars. A thousand brushes leave two thousand dinars to pay the fixed costs.", "En bas, l'argent. Les coûts : quatre dinars par brosse. Les revenus : six dinars. Chaque vente laisse deux dinars. Mille brosses laissent deux mille dinars pour payer les coûts fixes.", "اللوطة، الفلوس. الكلفة <bdi dir=\"ltr\">(coûts)</bdi>: أربعة دنانير للفرشة. المداخيل <bdi dir=\"ltr\">(revenus)</bdi>: ستّة دنانير. كل بيعة تخلّي دينارين. ألف فرشة تخلّي ألفين دينار باش تخلّص المصاريف الثابتة <bdi dir=\"ltr\">(coûts fixes)</bdi>."],
      ["Read the page like a circuit. The left makes the value, the centre promises it, the right delivers it, and the money comes back at the bottom. One empty box, and the circuit stops.", "Lisez la page comme un circuit. La gauche fabrique la valeur, le centre la promet, la droite la livre, et l'argent revient par le bas. Une case vide, et le circuit s'arrête.", "اقرا الورقة كي دارة كهرباء. اليسار يصنع القيمة، الوسط يوعد بيها، اليمين يوصّلها، والفلوس ترجع من اللوطة. خانة فارغة، والدارة تقص."],
      ["A question that came three times in 2025: which block for the impact on the environment? Among the choices given, the value proposition, because this is where you promise less plastic.", "Une question est tombée trois fois en 2025 : quel bloc pour l'impact sur l'environnement ? Parmi les choix proposés, la proposition de valeur, car c'est là que l'on promet moins de plastique.", "سؤال جا ثلاثة مرّات في 2025: أنا خانة للأثر على البيئة؟ من الاختيارات المعطية، عرض القيمة <bdi dir=\"ltr\">(proposition de valeur)</bdi>، على خاطر غادي وين توعد ببلاستيك أقل."],
      ["Second trap: a promise is not a measurement. To measure, you need numbers, for example how many kilos of plastic are avoided. And in 2026, five boxes had to be filled, one line each.", "Deuxième piège : une promesse n'est pas une mesure. Pour mesurer, il faut des chiffres, par exemple combien de kilos de plastique évités. Et en 2026, il fallait remplir cinq cases, une seule ligne chacune.", "الفخ الثاني: الوعد موش قياس. باش تقيس، يلزمك أرقام، مثلا قدّاش من كيلو بلاستيك وفّرت. وفي 2026، كان يلزم تعمّر خمسة خانات، سطر واحد لكل وحدة."],
      ["A promise in the centre, a customer on the right, a factory on the left, the money at the bottom. If everything connects, you have a business model.", "Une promesse au centre, un client à droite, une fabrique à gauche, l'argent en bas. Si tout se relie, vous tenez un modèle d'affaires.", "وعد في الوسط، حريف على اليمين، معمل على اليسار، والفلوس اللوطة. كان الكل مربوط، عندك نموذج أعمال <bdi dir=\"ltr\">(modèle d'affaires)</bdi>."]
    ], function (i, t, on) {
      var s = "";
      var nm = [t("Partners", "Partenaires", "الشركاء"), t("Activities", "Activités", "الأنشطة"), t("Resources", "Ressources", "الموارد"), t("Value", "Valeur", "القيمة"), t("Relationship", "Relation", "العلاقة"), t("Channels", "Canaux", "القنوات"), t("Segments", "Segments", "الشرائح"), t("Costs", "Coûts", "الكلفة"), t("Revenue", "Revenus", "المداخيل")];
      var ex = [[t("bamboo", "fournisseur", "مزوّد"), t("supplier", "de bambou", "بامبو")], [t("cut, assemble,", "couper, monter,", "قصّان، تركيب،"), t("check", "contrôler", "مراقبة")], [t("workshop,", "atelier,", "ورشة،"), t("machine", "machine", "ماكينة")], [t("clean teeth,", "dents propres,", "سنان نظاف،"), t("no plastic", "sans plastique", "بلا بلاستيك")], [t("reminder", "rappel tous", "تذكير كل"), t("every 3 months", "les 3 mois", "3 شهور")], [t("pharmacies,", "pharmacies,", "صيدليات،"), t("website", "site", "موقع")], [t("students,", "étudiants,", "طلبة،"), t("families", "familles", "عايلات")], [t("4 DT per brush", "4 DT par brosse", "4 دنانير للفرشة")], [t("6 DT per brush", "6 DT par brosse", "6 دنانير للفرشة")]];
      B.forEach(function (b, k) {
        var lit = i >= b[5], cur = i === b[5];
        s += rc(b[0] + 3, b[1] + 3, b[2] - 6, b[3] - 6, "#FFFFFF", { st: lit ? b[4] : C.l, sw: cur ? 5 : 3, rx: 6 });
        if (i === 0) s += K.ap(tx(b[0] + b[2] / 2, b[1] + b[3] / 2 + 12, "?", { fs: 36, b: 1, f: C.l }), k * 0.3);
        if (lit) {
          var y = k > 6 ? 336 : b[1] + (b[3] > 200 ? 100 : 44), w = tx(b[0] + b[2] / 2, y, nm[k], { b: 1, fs: 21, f: b[4] === C.o ? "#8A5A00" : b[4] === C.p ? "#9A3F73" : b[4] }) + ex[k].map(function (x, j) { return tx(b[0] + b[2] / 2, y + 32 + j * 24, x, { fs: 18 }); }).join("");
          s += on(b[5], w, [3, 5, 6].indexOf(k) >= 0 && i === 2 ? (k === 6 ? 0.2 : 2) : k === 4 ? 4 : k === 8 ? 2 : (k === 1 || k === 2) ? k * 1.8 : 0.2);
        }
      });
      if (i === 4) s += K.ap(bx(200, 402, 400, 40, "#DFF3EC", "1000 x (6 - 4) = 2000 DT", { st: C.g, fs: 21 }), 5);
      if (i === 5 || i === 8) {
        s += K.pa("M90,280 L710,280 L710,386 L90,386 Z", null, { st: C.k, sw: 4, cls: "flow", op: 0.55 }) + [0, 1, 2].map(function (k) { return '<g>' + K.ci([90, 400, 710][k], [280, 280, 386][k], 11, [C.o, C.b, C.g][k], { st: "#FFFFFF", sw: 3 }) + '<animateMotion path="' + ["M0,0 L620,0 L620,106 L0,106 Z", "M0,0 L310,0 L310,106 L-310,106 L-310,0 Z", "M0,0 L-620,0 L-620,-106 L0,-106 Z"][k] + '" dur="7s" repeatCount="indefinite"/></g>'; }).join("");
      }
      if (i === 6) s += K.pu(rc(320, 12, 160, 294, "none", { st: C.r, sw: 7, rx: 8 })) + K.ap(tx(400, 262, t("less plastic", "moins de", "بلاستيك"), { b: 1, fs: 20, f: C.r }) + tx(400, 286, t("less CO2", "plastique", "أقل"), { b: 1, fs: 20, f: C.r }), 1) + tx(400, 428, "3 x (2025)", { b: 1, fs: 22, f: C.r });
      if (i === 7) s += K.ap(bx(330, 222, 140, 66, C.k, [t("? kg", "? kg", "? كغ"), t("avoided", "évités", "وفّرناهم")], { fs: 20 }), 0.6) + K.ap([[0, 0], [3, 0], [6, 0], [7, 0], [8, 0]].map(function (q) { var b = B[q[0]]; return K.ci(b[0] + 24, b[1] + 26, 13, C.k) + tx(b[0] + 24, b[1] + 33, String([0, 3, 6, 7, 8].indexOf(q[0]) + 1), { b: 1, f: "#FFFFFF", fs: 19 }); }).join("") + tx(400, 428, t("2026 exam: 5 boxes, 1 line each", "Examen 2026 : 5 cases, 1 ligne chacune", "امتحان 2026: 5 خانات، سطر لكل وحدة"), { b: 1, fs: 21 }), 5);
      return s;
    });
  })();
  var FA = function (s, noPre) {
    if (typeof s !== "string") return s;
    var parts = s.split(/(<bdi[^>]*>[\s\S]*?<\/bdi>|<[^>]+>)/);
    for (var i = 0; i < parts.length; i += 2) {
      parts[i] = parts[i].replace(/[A-Za-z][A-Za-z0-9.\/=+·\-]*(?:[ ]+[A-Za-z0-9.\/=+·\-]+)*/g, function (m) {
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
  var ST = function (items) { return { t: "steps", items: items.map(function (s) { return { text: X(s[0]), tex: s[1] }; }) }; };
  var TB = function (head, rows, cap) { return { t: "table", head: head.map(X), rows: rows.map(function (r) { return r.map(X); }), caption: cap ? X(cap) : undefined }; };
  var SV = function (svg, cap) { return { t: "svg", svg: svg, caption: X(cap) }; };
  var SL = function (src, ref, cap) { return { t: "slide", src: src, ref: ref, caption: X(cap) }; };
  var Q = function (title, items, graded) {
    return { t: "quiz", title: X(title), graded: !!graded, items: items.map(function (it) {
      if (it.tf != null) return { type: "tf", q: X(it.q), answer: it.tf, explain: X(it.e) };
      return { q: X(it.q), options: it.o.map(XO), answer: it.a, why: it.w.map(X), explain: X(it.e) };
    }) };
  };
  var OK = ["Correct.", "Correct.", "صحيح."];
  var pg = function (id, sub, blocks, video) { SHContent.page("entrepreneuriat.m4." + id, { subtitle: X(sub), blocks: blocks, video: video }); };
  var EXR = function (o) { return { t: "exercise", title: X(o.title), source: o.source, points: o.points, scan: o.scan, scanCaption: o.scanCaption ? X(o.scanCaption) : undefined, statement: X(o.statement), hint: X(o.hint), solution: { blocks: o.sol }, official: o.official }; };

  /* ---------- p01 story ---------- */
  pg("p01", ["Who uses it, who benefits, and who actually pays?", "Qui utilise, qui bénéficie et qui paie vraiment ?", "شكون يستعمل، شكون يستفيد، وشكون يخلّص بصح؟"], [
    { t: "hero", src: "assets/img/schem/entrepreneuriat/m4_hero.svg", title: X(["Business Models and Unit Economics", "Modèles d'affaires et Chiffrage", "نماذج الأعمال وتسعير المشروع"]), text: X(["Connecting Value Proposition Canvas, Business Model Canvas, Lean Canvas and real component costs.", "Relier VPC, BMC, Lean Canvas et chiffrage réel des coûts et revenus.", "الربط بين " + Bd("VPC") + " و " + Bd("BMC") + " و " + Bd("Lean Canvas") + " وحساب التكاليف وعتبة المردودية."]) },
    { t: "comic", panels: [
      { who: "youssef", say: X(["Dr. Karim, our rural alert network saves lives, so we will make it 100 % free for everyone!", "Dr. Karim, notre réseau d'alerte rural sauve des vies, donc on va le rendre 100 % gratuit pour tout le monde !", "دكتور كريم، شبكة الإنذار الريفية متاعنا تنقذ أرواح، داكا علاش باش نعملوها مجّانية 100 % للناس الكل!"]) },
      { who: "karim", say: X(["Generous heart, Youssef — but who buys the solar panels, batteries and LoRa boards when the first battery wears out in year 5?", "Cœur généreux, Youssef — mais qui achète les panneaux solaires et les batteries quand il faut les remplacer ?", "قلبك كبير يا يوسف — أمّا شكون يشري الألواح الشمسية والبطّاريات كي لازم نبدّلوهم بعد خمسة سنين؟"]) },
      { who: "youssef", say: X(["Hmm... rural families in Kasserine cannot afford 400 DT for a relay.", "Hmm... les familles rurales de Kasserine ne peuvent pas payer 400 DT pour un relais.", "آه... عائلات القصرين ما تنجّمش تخلّص 400 دينار في مرحّل <bdi dir=\"ltr\">(relais)</bdi>."]) },
      { who: "karim", say: X(["That is why the Customer Ecosystem separates the End User (the family) from the Payer (the municipality, Ministry of ICT white-zone fund, or GIZ/UNDP donors)! Free for users does NOT mean zero revenue.", "C'est pourquoi l'écosystème client sépare l'Utilisateur final (la famille) du Payeur (la commune, le Ministère des TIC ou des bailleurs) ! Gratuit pour l'usager ne veut pas dire zéro revenu.", "داكا علاش منظومة الحريف <bdi dir=\"ltr\">(écosystème client)</bdi> تفرّق بين المستعمل النهائي (العائلة) واللي يخلّص (البلدية ولا الوزارة ولا المموّلين)! مجّاني للمستعمل ما يعنيش بلا مداخيل."]) },
      { who: "youssef", say: X(["So we structure that with VPC, BMC and Lean Canvas?", "Donc on structure ça avec le VPC, le BMC et le Lean Canvas ?", "يعني ننظّمو هذا الكل بـ " + Bd("VPC") + " و " + Bd("BMC") + " و " + Bd("Lean Canvas") + "؟"]) },
      { who: "karim", say: X(["Yes — plus real supplier quotes and break-even maths! Exam 2026 awards 8 out of 20 points to Sections 3 (BMC) and 4 (Suppliers & component unit prices).", "Oui — plus les vrais fournisseurs et le seuil de rentabilité ! L'examen 2026 consacre 8 points sur 20 aux Sections 3 (BMC) et 4 (Fournisseurs et prix unitaires).", "إي نعم — ومعاهم المزوّدين الحقيقيين وعتبة المردودية <bdi dir=\"ltr\">(seuil de rentabilité)</bdi>! امتحان 2026 يعطي 8 نقاط على 20 للقسمين 3 و 4."]) }
    ] },
    C("exam", ["Highest-yield exam module!", "Le module le plus rentable à l'examen !", "أكثر موديل يجيب نقاط في الامتحان!"], ["Seven questions of Exam 2025 (Q4, Q8, Q13, Q24, Q25, Q33, Q34) AND 8/20 points of Exam 2026 (Section 3 BMC = 5 pts + Section 4 Suppliers & Component Costing = 3 pts) are mastered in this module.", "Sept questions de l'examen 2025 ET 8 points sur 20 de l'examen 2026 (Section 3 BMC + Section 4 Fournisseurs) portent sur ce module.", "سبعة أسئلة في امتحان 2025 و 8 نقاط على 20 في امتحان 2026 يجيو من الموديل هذا."])
  ]);

  /* ---------- p02 VPC ---------- */
  var svgVpc = '<svg viewBox="0 0 580 220" xmlns="http://www.w3.org/2000/svg"><g font-size="11.5" font-family="system-ui,sans-serif">'
    + '<rect x="15" y="20" width="235" height="180" rx="10" fill="#0072B222" stroke="#0072B2" stroke-width="2.2"/>'
    + '<text x="132" y="42" text-anchor="middle" font-weight="700" fill="#0072B2">VALUE MAP (Our Offer)</text>'
    + '<rect x="28" y="54" width="210" height="40" rx="6" fill="#0072B218" stroke="#0072B2"/><text x="38" y="72" font-weight="700" fill="currentColor">Products &amp; Services</text><text x="38" y="87" fill="currentColor">Solar relays, 3-btn SOS, gateway</text>'
    + '<rect x="28" y="102" width="210" height="40" rx="6" fill="#009E7318" stroke="#009E73"/><text x="38" y="120" font-weight="700" fill="currentColor">Gain Creators</text><text x="38" y="135" fill="currentColor">5 s RECU proof, eco impact</text>'
    + '<rect x="28" y="150" width="210" height="40" rx="6" fill="#D55E0018" stroke="#D55E00"/><text x="38" y="168" font-weight="700" fill="currentColor">Pain Relievers</text><text x="38" y="183" fill="currentColor">No STEG/4G needed, 0 DT/family</text>'
    + '<circle cx="445" cy="110" r="90" fill="#E69F0022" stroke="#E69F00" stroke-width="2.2"/>'
    + '<text x="445" y="42" text-anchor="middle" font-weight="700" fill="#E69F00">CUSTOMER PROFILE</text>'
    + '<text x="445" y="74" text-anchor="middle" font-weight="700" fill="currentColor">Gains (Expected benefits)</text><text x="445" y="90" text-anchor="middle" fill="currentColor">Peace of mind, fast rescue</text>'
    + '<text x="445" y="118" text-anchor="middle" font-weight="700" fill="currentColor">Customer Jobs (Tasks)</text><text x="445" y="134" text-anchor="middle" fill="currentColor">Alert nurse during storm</text>'
    + '<text x="445" y="162" text-anchor="middle" font-weight="700" fill="currentColor">Pains (Frustrations)</text><text x="445" y="178" text-anchor="middle" fill="currentColor">Outages, silence, high cost</text>'
    + '<path class="flow" d="M250 110 L355 110" stroke="#009E73" stroke-width="3" fill="none"/>'
    + '<text x="302" y="100" text-anchor="middle" font-weight="700" fill="#009E73">FIT!</text>'
    + '</g></svg>';

  pg("p02", ["Matching Customer Profile (Jobs, Pains, Gains) with the Value Map", "Mettre en correspondance Profil Client et Carte de Valeur", "المطابقة بين ملفّ الحريف وخريطة القيمة في VPC"], [
    H(["1. The two halves of the Value Proposition Canvas", "1. Les deux moitiés du Value Proposition Canvas (VPC)", "1. شطرَي لوحة مقترح القيمة VPC"]),
    P(["The <dfn data-g=\"vpc\">Value Proposition Canvas (VPC)</dfn> (Slide 30) zooms into the heart of your business model to check Problem-Solution Fit. It has two sides: on the right, the <b>Customer Profile</b> circle lists Customer Jobs (tasks to accomplish), Pains (costs, risks, frustrations) and Gains (desired outcomes and ecological/social benefits). On the left, the <b>Value Map</b> square lists your Products & Services, Pain Relievers (how you kill each pain) and Gain Creators (how you deliver each gain).", "Le <dfn data-g=\"vpc\">Value Proposition Canvas (VPC)</dfn> (Slide 30) vérifie l'adéquation problème-solution en reliant deux parties : le <b>Profil Client</b> (Tâches, Douleurs, Gains) et la <b>Carte de Valeur</b> (Produits/Services, Réducteurs de douleurs, Créateurs de gains).", "لوحة مقترح القيمة <dfn data-g=\"vpc\">VPC</dfn> تقيس التطابق بين المشكل والحلّ عبر جزئين: ملفّ الحريف (مهامو، وجايعو، ومكاسبو) وخريطة القيمة (المنتوج، مخفّفات الوجيعة، وصانعات المكسب)."]),
    SL("assets/img/cours/entrepreneuriat/dt/p030_1.webp", "DESIGN THINKING_INSAT2026 · Slide 30", ["Slide 30: Value Proposition Canvas (VPC) linked to the Feasibility Wheel.", "Slide 30 : Value Proposition Canvas (VPC) et Roue de la faisabilité.", "السلايد 30: لوحة " + Bd("VPC") + " وعلاقتها بعجلة الجدوى."]),
    SV(svgVpc, ["Problem-Solution Fit occurs when Pain Relievers directly address Pains and Gain Creators deliver real Gains.", "L'adéquation (Fit) est atteinte quand vos réducteurs répondent aux vraies douleurs et vos créateurs aux vrais gains.", "التطابق <bdi dir=\"ltr\">(adéquation)</bdi> يصير كي مخفّفات الوجيعة <bdi dir=\"ltr\">(réducteurs)</bdi> تحلّ الوجايع <bdi dir=\"ltr\">(douleurs)</bdi> الحقيقية وصانعات المكسب <bdi dir=\"ltr\">(créateurs)</bdi> تعطيه المكاسب <bdi dir=\"ltr\">(gains)</bdi> اللي يحبّها."]),
    C("intuition", ["Three Exam 2025 questions on VPC (Q8, Q24, Q34)", "Trois questions de l'examen 2025 sur le VPC (Q8, Q24, Q34)", "ثلاثة أسئلة في امتحان 2025 على الـ VPC"], ["Remember these three exact mappings: (1) VPC purpose (Q8) = identify market needs and design an offer answering them with positive social impact; (2) Cost & accessibility needs of low-income homes (Q24) = analyse Customer Gains and Pains; (3) Sustainable bamboo toothbrush expectations (Q34) = focus on Gains delivered to customers such as reducing ecological footprint.", "Retenez ces trois points d'examen : Q8 = répondre aux besoins du marché avec impact social positif ; Q24 = analyser Gains et Douleurs pour coût/accessibilité ; Q34 = prêter attention aux Gains apportés (réduction de l'empreinte écologique).", "احفظ هاذم الثلاثة: " + Bd("Q8") + " تحديد الحاجات وتصميم عرض بأثر اجتماعي، " + Bd("Q24") + " المكاسب والوجايع للكلفة والنفاذ، و " + Bd("Q34") + " المكاسب البيئية للحريف."]),
    C("example", ["Worked example: bamboo toothbrush VPC (Exam 2025 Q34)", "Exemple : VPC d'une brosse à dents en bambou (Examen 2025 Q34)", "مثال: فرشاة أسنان من الخيزران في امتحان 2025"], ["Customer Job: brush teeth daily. Pain: guilt about throwing away plastic brushes every 3 months. Gain: zero-waste bathroom and lower carbon footprint. Value Map: biodegradable bamboo brush (Product), eliminates plastic waste (Pain Reliever), measurable reduction in ecological footprint (Gain Creator).", "Tâche : se brosser les dents. Douleur : jeter du plastique tous les 3 mois. Gain : réduire son empreinte écologique. Carte de valeur : brosse biodégradable qui supprime le déchet plastique et crée un gain écologique mesurable.", "المهمّة <bdi dir=\"ltr\">(Tâche)</bdi>: غسل الأسنان. الوجيعة <bdi dir=\"ltr\">(Douleur)</bdi>: رمي البلاستيك كل 3 شهور. المكسب <bdi dir=\"ltr\">(Gain)</bdi>: تقليص البصمة البيئية <bdi dir=\"ltr\">(empreinte écologique)</bdi>. الحلّ: فرشاة خيزران قابلة للتحلّل <bdi dir=\"ltr\">(biodégradable)</bdi>."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["In the Value Proposition Canvas, which three elements make up the Customer Profile?", "Dans le VPC, quels trois éléments composent le Profil Client ?", "في لوحة " + Bd("VPC") + "، شنوّة العناصر الثلاثة في ملفّ الحريف؟"],
        o: [["Customer Jobs, Pains, Gains", "Tâches (Jobs), Douleurs (Pains), Gains", "المهام، الوجايع، والمكاسب"], ["Fixed costs, Variable costs, Taxes", "Coûts fixes, Coûts variables, Taxes", "التكاليف القارّة والمتغيّرة"], ["Channels, Partners, Activities", "Canaux, Partenaires, Activités", "القنوات والشركاء والأنشطة"]], a: 0,
        w: [OK, ["Financial cost items, not VPC.", "Éléments financiers, pas le VPC.", "عناصر مالية موش " + Bd("VPC") + "."], ["BMC blocks, not Customer Profile.", "Blocs du BMC, pas Profil Client.", "خانات " + Bd("BMC") + " موش ملفّ الحريف."]],
        e: ["Customer Profile = Jobs, Pains, Gains; Value Map = Products/Services, Pain Relievers, Gain Creators.", "Profil Client = Tâches, Douleurs, Gains.", "ملفّ الحريف فيه المهام والوجايع والمكاسب."] },
      { q: ["Which VPC section helps you understand how to answer low-income households' needs in cost and accessibility?", "Quelle section du VPC permet de comprendre les besoins de foyers à faible revenu en coût et accessibilité ?", "أما قسم في " + Bd("VPC") + " يفسّر حاجات العائلات محدودة الدخل في الكلفة والنفاذ؟"],
        o: [["Customer Gains and Pains", "Gains et douleurs des clients", "مكاسب ووجايع الحرفاء"], ["Distribution channels only", "Canaux de distribution uniquement", "قنوات التوزيع برك"], ["Office rent", "Loyer du bureau", "كراء المكتب"]], a: 0,
        w: [OK, ["Channels belong to BMC.", "Les canaux appartiennent au BMC.", "القنوات في " + Bd("BMC") + "."], ["Rent is a cost item.", "Le loyer est un coût.", "الكراء مصروف."]],
        e: ["Exam 2025 Q24: Gains and Pains capture affordability and accessibility needs.", "Examen 2025 Q24 : Gains et douleurs des clients.", "امتحان 2025 " + Bd("Q24") + ": مكاسب ووجايع الحرفاء."] }
    ])
  ]);

  /* ---------- p03 BMC & Lean Canvas ---------- */
  var svgBmc = '<svg viewBox="0 0 600 230" xmlns="http://www.w3.org/2000/svg"><g font-size="10.5" font-family="system-ui,sans-serif">'
    + '<rect x="10" y="10" width="114" height="145" fill="#0072B218" stroke="#0072B2" stroke-width="1.5"/><text x="16" y="27" font-weight="700" fill="currentColor">Key Partners</text><text x="16" y="45" fill="currentColor">(KP)</text><text x="16" y="64" fill="currentColor">Who helps us?</text>'
    + '<rect x="124" y="10" width="114" height="72" fill="#0072B218" stroke="#0072B2" stroke-width="1.5"/><text x="130" y="27" font-weight="700" fill="currentColor">Key Activities</text><text x="130" y="45" fill="currentColor">(KA) What we do</text>'
    + '<rect x="124" y="82" width="114" height="73" fill="#0072B218" stroke="#0072B2" stroke-width="1.5"/><text x="130" y="99" font-weight="700" fill="currentColor">Key Resources</text><text x="130" y="117" fill="currentColor">(KR) What we need</text>'
    + '<rect x="238" y="10" width="124" height="145" fill="#E69F0033" stroke="#E69F00" stroke-width="2.5"/><text x="246" y="27" font-weight="700" fill="#D55E00">Value Proposition</text><text x="246" y="45" font-weight="700" fill="currentColor">(VP) CORE BLOCK</text><text x="246" y="66" fill="currentColor">SDG / CO2 / Social</text><text x="246" y="82" fill="currentColor">impact lives here!</text>'
    + '<rect x="362" y="10" width="114" height="72" fill="#009E7318" stroke="#009E73" stroke-width="1.5"/><text x="368" y="27" font-weight="700" fill="currentColor">Customer Rel.</text><text x="368" y="45" fill="currentColor">(CR) Trust/support</text>'
    + '<rect x="362" y="82" width="114" height="73" fill="#009E7318" stroke="#009E73" stroke-width="1.5"/><text x="368" y="99" font-weight="700" fill="currentColor">Channels (CH)</text><text x="368" y="117" fill="currentColor">How we reach them</text>'
    + '<rect x="476" y="10" width="114" height="145" fill="#009E7318" stroke="#009E73" stroke-width="1.5"/><text x="482" y="27" font-weight="700" fill="currentColor">Customer</text><text x="482" y="42" font-weight="700" fill="currentColor">Segments (CS)</text><text x="482" y="64" fill="currentColor">Users &amp; payers</text>'
    + '<rect x="10" y="155" width="290" height="65" fill="#D55E0018" stroke="#D55E00" stroke-width="1.5"/><text x="18" y="175" font-weight="700" fill="currentColor">Cost Structure (C$)</text><text x="18" y="195" fill="currentColor">Fixed costs + Variable unit costs (top 3 costs)</text>'
    + '<rect x="300" y="155" width="290" height="65" fill="#009E7322" stroke="#009E73" stroke-width="1.5"/><text x="308" y="175" font-weight="700" fill="currentColor">Revenue Streams (RS)</text><text x="308" y="195" fill="currentColor">Sales, subscriptions, B2G contracts, grants</text>'
    + '</g></svg>';

  pg("p03", ["All 9 blocks of the BMC and how Lean Canvas adapts it for startups", "Les 9 blocs du BMC et l'adaptation Lean Canvas pour start-up", "الخانات التسعة متاع BMC والفرق مع Lean Canvas"], [
    H(["1. Business Model Canvas: Unique, Scalable, Profitable", "1. Le Business Model Canvas : Unique, Scalable, Profitable", "1. نموذج العمل التجاري BMC"]),
    P(["Slide 27 states the three goals of a <dfn data-g=\"bmc\">Business Model Canvas (BMC)</dfn>: <b>Unique, Scalable, Profitable</b>. Its 9 blocks map the entire engine of an enterprise on one page: the right side (CS, CR, CH, RS) creates <b>value & revenue</b>, the left side (KP, KA, KR, C$) organises <b>efficiency & costs</b>, and right in the centre sits the <b>Value Proposition (VP)</b>.", "La slide 27 fixe les trois objectifs du <dfn data-g=\"bmc\">Business Model Canvas (BMC)</dfn> : <b>Unique, Scalable, Profitable</b>. Ses 9 blocs tiennent sur une page : à droite la valeur et les revenus, à gauche les ressources et coûts, et au centre la <b>Proposition de valeur (VP)</b>.", "السلايد 27 تعطي أهداف الـ <dfn data-g=\"bmc\">BMC</dfn> الثلاثة: فريد، قابل للتوسّع، ومربح. الـ 9 خانات تلخّص المؤسّسة الكل في صفحة وحدة، وفي الوسط بالضبط تلقى <b>مقترح القيمة</b>."]),
    SV(svgBmc, ["The 9 blocks of the Business Model Canvas. Exam 2025 asks THREE times (Q4, Q25, Q33) which block captures environmental/social SDG impact: always Value Proposition!", "Les 9 blocs du BMC. L'examen 2025 demande TROIS fois (Q4, Q25, Q33) quel bloc mesure l'impact ODD/CO2/plastique : toujours la Proposition de valeur !", "الـ 9 خانات متاع " + Bd("BMC") + ". امتحان 2025 سأل ثلاث مرّات (" + Bd("Q4, Q25, Q33") + ") أما خانة تقيس الأثر البيئي والاجتماعي: ديما مقترح القيمة!"]),
    H(["2. Lean Canvas: startup-focused variant (Slide 29)", "2. Le Lean Canvas : variante orientée start-up (Slide 29)", "2. لوحة Lean Canvas للستارتاب"]),
    P(["Early-stage startups face extreme uncertainty. Ash Maurya's <dfn data-g=\"lean_canvas\">Lean Canvas</dfn> (Slide 29) keeps 5 blocks of the BMC (Value Proposition, Channels, Customer Segments, Cost Structure, Revenue Streams) and replaces the 4 operational blocks (KP, KA, KR, CR) with 4 startup-critical blocks: <b>Problem</b> (+ existing alternatives), <b>Solution</b>, <b>Key Metrics</b> (KPIs), and <b>Unfair Advantage</b>.", "Pour les jeunes start-ups, le <dfn data-g=\"lean_canvas\">Lean Canvas</dfn> (Slide 29) garde 5 blocs du BMC et remplace Partenaires/Activités/Ressources/Relations par <b>Problème</b> (et alternatives), <b>Solution</b>, <b>Indicateurs clés</b> et <b>Avantage compétitif</b>.", "لوحة <dfn data-g=\"lean_canvas\">Lean Canvas</dfn> في السلايد 29 موجّهة للستارتاب وتبدّل 4 خانات من الـ " + Bd("BMC") + " بـ: المشكل والبدائل، الحلّ، المؤشّرات، والميزة التنافسية."]),
    SL("assets/img/cours/entrepreneuriat/dt/p029_1.webp", "DESIGN THINKING_INSAT2026 · Slide 29", ["Slide 29: The Lean Canvas in French — Problem, Solution, Key Metrics, Unique Value Proposition, Unfair Advantage, Channels, Segments, Costs, Revenues.", "Slide 29 : Le Lean Canvas complet en français.", "السلايد 29: نموذج " + Bd("Lean Canvas") + " الكامل."]),
    C("intuition", ["Measuring SDG impact inside a Business Model (Exam 2025 Q4, Q13, Q25, Q33)", "Mesurer l'impact ODD dans un modèle d'affaires (Q4, Q13, Q25, Q33)", "قياس أثر ODD في نموذج العمل"], ["Two golden exam rules: (1) Whenever asked WHICH BMC block is most useful to capture or measure SDG/CO2/plastic reduction impact (Q4, Q25, Q33), the answer is ALWAYS <b>Value Proposition (Proposition de valeur)</b>. (2) Whenever asked HOW to measure that impact (Q13), the answer is <b>quantitative results on ecological footprint reduction and societal benefits</b>, never direct financial profit alone.", "Deux règles d'or d'examen : (1) Quel bloc du BMC pour l'impact ODD/CO2/plastique (Q4, Q25, Q33) ? Toujours <b>Proposition de valeur</b>. (2) Quel élément pour mesurer cet impact (Q13) ? <b>Les résultats quantitatifs sur la réduction de l'empreinte écologique et les bénéfices sociétaux</b>.", "زوز قواعد ذهبية للامتحان: أما خانة في " + Bd("BMC") + " للأثر البيئي والاجتماعي؟ ديما مقترح القيمة! وكيفاش نقيسوه؟ بنتائج كمّية على تقليص البصمة البيئية والفوائد للمجتمع."]),
    C("example", ["Worked example: Exam 2026 Section 3 (5 compact BMC lines)", "Exemple : Section 3 de l'examen 2026 (5 cases BMC en 1 ligne chacune)", "مثال: القسم 3 من امتحان 2026 (5 خانات في سطر واحد)"], ["Exam 2026 tests 5 core BMC blocks (max 1 line each, 1 pt each = 5 pts): Segments | Value Proposition | Stakeholders (Key Partners) | Revenues | Costs (top 3). Keeping each line crisp and concrete is the key to 5/5!", "L'examen 2026 demande 5 cases clés du BMC (1 ligne max chacune = 5 pts) : Segments, Proposition de valeur, Parties prenantes, Revenus, Coûts (top 3).", "امتحان 2026 يطلب 5 خانات أساسية من " + Bd("BMC") + " (سطر واحد على الأكثر لكل خانة = 5 نقاط)."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["In the BMC, which block is MOST useful to verify whether a sustainable transport or anti-plastic product contributes to the SDGs?", "Dans le BMC, quel bloc est le PLUS utile pour déterminer si un produit contribue réellement aux ODD ?", "في " + Bd("BMC") + "، أما خانة الأهمّ باش تثبّت مساهمة المشروع في " + Bd("ODD") + "؟"],
        o: [["Value Proposition", "Proposition de valeur", "مقترح القيمة"], ["Key Resources only", "Ressources clés uniquement", "الموارد الرئيسية برك"], ["Channels only", "Canaux uniquement", "القنوات برك"]], a: 0,
        w: [OK, ["Resources support operations, not the core impact promise.", "Les ressources servent la production, pas la promesse d'impact.", "الموارد للتشغيل موش وعد الأثر."], ["Channels deliver the offer.", "Les canaux distribuent l'offre.", "القنوات للتوزيع برك."]],
        e: ["Tested three times in Exam 2025 (Q4, Q25, Q33): Value Proposition!", "Testé trois fois à l'examen 2025 (Q4, Q25, Q33) : Proposition de valeur !", "تكرّرت ثلاث مرّات في امتحان 2025: مقترح القيمة!"] },
      { q: ["Which block is in the Lean Canvas but NOT in the standard Business Model Canvas?", "Quel bloc existe dans le Lean Canvas mais PAS dans le BMC classique ?", "أما خانة موجودة في " + Bd("Lean Canvas") + " وموش في الـ " + Bd("BMC") + "؟"],
        o: [["Problem and Key Metrics", "Problème et Indicateurs clés (Key Metrics)", "المشكل والمؤشّرات الرئيسية"], ["Revenue Streams", "Flux de revenus", "مصادر المداخيل"], ["Cost Structure", "Structure de coûts", "هيكل التكاليف"]], a: 0,
        w: [OK, ["Present in both BMC and Lean Canvas.", "Présent dans les deux.", "موجودة في الزوز."], ["Present in both BMC and Lean Canvas.", "Présent dans les deux.", "موجودة في الزوز."]],
        e: ["Lean Canvas replaces KP/KA/KR/CR with Problem, Solution, Key Metrics and Unfair Advantage.", "Le Lean Canvas ajoute Problème, Solution, Indicateurs clés et Avantage compétitif.", "لوحة " + Bd("Lean Canvas") + " تزيد المشكل والحلّ والمؤشّرات والميزة التنافسية."] }
    ])
  ], vidBmc);

  /* ---------- p04 ecosystem, costing & break-even ---------- */
  var svgEco = '<svg viewBox="0 0 580 180" xmlns="http://www.w3.org/2000/svg"><g font-size="11.5" font-family="system-ui,sans-serif">'
    + '<rect x="10" y="20" width="128" height="135" rx="8" fill="#E69F0022" stroke="#E69F00" stroke-width="2"/><text x="74" y="42" text-anchor="middle" font-weight="700" fill="currentColor">End User</text><text x="74" y="64" text-anchor="middle" fill="currentColor">Rural families</text><text x="74" y="84" text-anchor="middle" fill="currentColor">Presses SOS</text><text x="74" y="104" text-anchor="middle" fill="currentColor">Pays: 0 DT</text>'
    + '<rect x="154" y="20" width="128" height="135" rx="8" fill="#009E7322" stroke="#009E73" stroke-width="2"/><text x="218" y="42" text-anchor="middle" font-weight="700" fill="currentColor">Beneficiary</text><text x="218" y="64" text-anchor="middle" fill="currentColor">Elderly, patients,</text><text x="218" y="84" text-anchor="middle" fill="currentColor">shepherds</text><text x="218" y="104" text-anchor="middle" fill="currentColor">Faster rescue</text>'
    + '<rect x="298" y="20" width="128" height="135" rx="8" fill="#0072B222" stroke="#0072B2" stroke-width="2"/><text x="362" y="42" text-anchor="middle" font-weight="700" fill="currentColor">Payer (B2G)</text><text x="362" y="64" text-anchor="middle" fill="currentColor">Municipality,</text><text x="362" y="84" text-anchor="middle" fill="currentColor">Min. ICT, GIZ</text><text x="362" y="104" text-anchor="middle" fill="currentColor">Funds capex/opex</text>'
    + '<rect x="442" y="20" width="128" height="135" rx="8" fill="#CC79A722" stroke="#CC79A7" stroke-width="2"/><text x="506" y="42" text-anchor="middle" font-weight="700" fill="currentColor">Partners</text><text x="506" y="64" text-anchor="middle" fill="currentColor">CSB clinic, Civil</text><text x="506" y="84" text-anchor="middle" fill="currentColor">Protection, INSAT</text><text x="506" y="104" text-anchor="middle" fill="currentColor">Host &amp; maintain</text>'
    + '</g></svg>';

  pg("p04", ["Separating users from payers, costing real components and break-even", "Séparer utilisateurs et payeurs, chiffrer les composants et le seuil de rentabilité", "التفريق بين المستعمل والمموّل، تسعير المكوّنات وعتبة المردودية <bdi dir=\"ltr\">(seuil de rentabilité)</bdi>"], [
    {
 "t": "svg",
 "svg": {
  "en": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 350\" role=\"img\" aria-label=\"Four roles around one solution\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"350\" rx=\"14\" fill=\"#F7F9FC\"/><line x1=\"262\" y1=\"80\" x2=\"322.3\" y2=\"129.6\" stroke=\"#0072B2\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"335,140 316.6,136.5 328,122.6\" fill=\"#0072B2\"/><line x1=\"465\" y1=\"140\" x2=\"525.3\" y2=\"90.4\" stroke=\"#009E73\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"538,80 531,97.4 519.6,83.5\" fill=\"#009E73\"/><line x1=\"262\" y1=\"270\" x2=\"322.3\" y2=\"220.4\" stroke=\"#E69F00\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"335,210 328,227.4 316.6,213.5\" fill=\"#E69F00\"/><line x1=\"538\" y1=\"270\" x2=\"477.7\" y2=\"220.4\" stroke=\"#CC79A7\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"465,210 483.4,213.5 472,227.4\" fill=\"#CC79A7\"/><rect x=\"320\" y=\"142\" width=\"160\" height=\"66\" rx=\"10\" fill=\"#1B2430\"/><text x=\"400\" y=\"182.3\" font-size=\"21\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Solution</text><rect x=\"30\" y=\"34\" width=\"232\" height=\"82\" rx=\"10\" fill=\"#0072B2\"/><text x=\"146\" y=\"70\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">End user</text><text x=\"146\" y=\"92.5\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\">handles it (pupil)</text><rect x=\"538\" y=\"34\" width=\"232\" height=\"82\" rx=\"10\" fill=\"#009E73\"/><text x=\"654\" y=\"70\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Beneficiary</text><text x=\"654\" y=\"92.5\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\">life is better (family)</text><rect x=\"30\" y=\"234\" width=\"232\" height=\"82\" rx=\"10\" fill=\"#E69F00\"/><text x=\"146\" y=\"270.1\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">Payer</text><text x=\"146\" y=\"292.6\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">signs (ministry)</text><rect x=\"538\" y=\"234\" width=\"232\" height=\"82\" rx=\"10\" fill=\"#D55E00\"/><text x=\"654\" y=\"270.1\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Partners</text><text x=\"654\" y=\"292.6\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\">help (publisher)</text></svg>",
  "fr": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 350\" role=\"img\" aria-label=\"Quatre rôles autour d'une solution\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"350\" rx=\"14\" fill=\"#F7F9FC\"/><line x1=\"262\" y1=\"80\" x2=\"322.3\" y2=\"129.6\" stroke=\"#0072B2\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"335,140 316.6,136.5 328,122.6\" fill=\"#0072B2\"/><line x1=\"465\" y1=\"140\" x2=\"525.3\" y2=\"90.4\" stroke=\"#009E73\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"538,80 531,97.4 519.6,83.5\" fill=\"#009E73\"/><line x1=\"262\" y1=\"270\" x2=\"322.3\" y2=\"220.4\" stroke=\"#E69F00\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"335,210 328,227.4 316.6,213.5\" fill=\"#E69F00\"/><line x1=\"538\" y1=\"270\" x2=\"477.7\" y2=\"220.4\" stroke=\"#CC79A7\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"465,210 483.4,213.5 472,227.4\" fill=\"#CC79A7\"/><rect x=\"320\" y=\"142\" width=\"160\" height=\"66\" rx=\"10\" fill=\"#1B2430\"/><text x=\"400\" y=\"182.3\" font-size=\"21\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Solution</text><rect x=\"30\" y=\"34\" width=\"232\" height=\"82\" rx=\"10\" fill=\"#0072B2\"/><text x=\"146\" y=\"70\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Utilisateur final</text><text x=\"146\" y=\"92.5\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\">la manipule (élève)</text><rect x=\"538\" y=\"34\" width=\"232\" height=\"82\" rx=\"10\" fill=\"#009E73\"/><text x=\"654\" y=\"70\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Bénéficiaire</text><text x=\"654\" y=\"92.5\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\">y gagne (famille)</text><rect x=\"30\" y=\"234\" width=\"232\" height=\"82\" rx=\"10\" fill=\"#E69F00\"/><text x=\"146\" y=\"270.1\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\" font-weight=\"700\">Payeur</text><text x=\"146\" y=\"292.6\" font-size=\"18\" text-anchor=\"middle\" fill=\"#1B2430\">signe (ministère)</text><rect x=\"538\" y=\"234\" width=\"232\" height=\"82\" rx=\"10\" fill=\"#D55E00\"/><text x=\"654\" y=\"270.1\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\">Partenaires</text><text x=\"654\" y=\"292.6\" font-size=\"18\" text-anchor=\"middle\" fill=\"#fff\">aident (éditeur)</text></svg>",
  "aeb": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 350\" role=\"img\" aria-label=\"أربعة أدوار حول حل واحد\" font-family=\"Segoe UI, Arial, sans-serif\" direction=\"ltr\"><rect width=\"800\" height=\"350\" rx=\"14\" fill=\"#F7F9FC\"/><line x1=\"262\" y1=\"80\" x2=\"322.3\" y2=\"129.6\" stroke=\"#0072B2\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"335,140 316.6,136.5 328,122.6\" fill=\"#0072B2\"/><line x1=\"465\" y1=\"140\" x2=\"525.3\" y2=\"90.4\" stroke=\"#009E73\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"538,80 531,97.4 519.6,83.5\" fill=\"#009E73\"/><line x1=\"262\" y1=\"270\" x2=\"322.3\" y2=\"220.4\" stroke=\"#E69F00\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"335,210 328,227.4 316.6,213.5\" fill=\"#E69F00\"/><line x1=\"538\" y1=\"270\" x2=\"477.7\" y2=\"220.4\" stroke=\"#CC79A7\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"465,210 483.4,213.5 472,227.4\" fill=\"#CC79A7\"/><rect x=\"320\" y=\"142\" width=\"160\" height=\"66\" rx=\"10\" fill=\"#1B2430\"/><text x=\"400\" y=\"182.3\" font-size=\"21\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">الحل</text><rect x=\"30\" y=\"34\" width=\"232\" height=\"82\" rx=\"10\" fill=\"#0072B2\"/><text x=\"146\" y=\"70\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">المستعمل</text><text x=\"146\" y=\"92.5\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\">يستعملها (تلميذ)</text><rect x=\"538\" y=\"34\" width=\"232\" height=\"82\" rx=\"10\" fill=\"#009E73\"/><text x=\"654\" y=\"70\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">المستفيد</text><text x=\"654\" y=\"92.5\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\">يربح منها (العائلة)</text><rect x=\"30\" y=\"234\" width=\"232\" height=\"82\" rx=\"10\" fill=\"#E69F00\"/><text x=\"146\" y=\"270.1\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\" font-weight=\"700\">إلّي يخلّص</text><text x=\"146\" y=\"292.6\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#1B2430\">يمضي (الوزارة)</text><rect x=\"538\" y=\"234\" width=\"232\" height=\"82\" rx=\"10\" fill=\"#D55E00\"/><text x=\"654\" y=\"270.1\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\" font-weight=\"700\">الشركاء</text><text x=\"654\" y=\"292.6\" font-size=\"18\" text-anchor=\"middle\" direction=\"rtl\" fill=\"#fff\">يعاونوا (ناشر)</text></svg>"
 },
 "caption": {
  "en": "Generic map of the four roles. Example in brackets: a tablet for a school. The one who uses it is not the one who pays.",
  "fr": "Carte générique des quatre rôles. Exemple entre parenthèses : une tablette pour une école. Celui qui utilise n'est pas celui qui paie.",
  "aeb": "خريطة عامة للأربعة أدوار. المثال بين قوسين: لوحة رقمية لمدرسة. إلّي يستعمل موش هو إلّي يخلّص."
 }
},
    H(["1. The Customer Ecosystem (Adoption sociale)", "1. L'écosystème client (Adoption sociale)", "1. منظومة الحريف والقبول الاجتماعي"]),
    P(["Pitch Slide 8 requires a clear <dfn data-g=\"ecosystem\">Customer Ecosystem</dfn> map naming four actors: <b>End User</b> (operates the solution), <b>Beneficiary</b> (receives the social/health benefit), <b>Payer</b> (finances the purchase/maintenance), and <b>Partners</b> (deploy, host or regulate it). Confusing user and payer kills many student business models!", "La slide 8 du Template Pitch exige une carte d'<dfn data-g=\"ecosystem\">écosystème client</dfn> distinguant quatre acteurs : Utilisateur final, Bénéficiaire, Payeur et Partenaires. Confondre utilisateur et payeur fait échouer de nombreux modèles d'affaires !", "السلايد 8 من قالب العرض تطلب خريطة <dfn data-g=\"ecosystem\">منظومة الحريف</dfn> <bdi dir=\"ltr\">(écosystème client)</bdi> تفرّق بين أربعة أطراف: المستعمل النهائي <bdi dir=\"ltr\">(Utilisateur final)</bdi>، المستفيد <bdi dir=\"ltr\">(Bénéficiaire)</bdi>، اللي يخلّص <bdi dir=\"ltr\">(Payeur)</bdi>، والشركاء <bdi dir=\"ltr\">(Partenaires)</bdi>."]),
    SL("assets/img/cours/entrepreneuriat/pitch/p008_1.webp", "TemplatePitching_INSAT2025 · Slide 8", ["Pitch Template Slide 8: Simple ecosystem map — end user, beneficiary, payer, partners and their role in adoption.", "Template Pitch Slide 8 : Carte simple — utilisateur final, bénéficiaire, payeur, partenaires.", "سلايد 8 من قالب العرض: خريطة منظومة الحريف <bdi dir=\"ltr\">(écosystème client)</bdi>."]),
    SV(svgEco, ["Customer Ecosystem of Wasla: families use it for free while municipalities and white-zone funds pay.", "Écosystème client de Wasla : les familles utilisent gratuitement tandis que les communes et fonds zones blanches paient.", "منظومة الحريف <bdi dir=\"ltr\">(Écosystème client)</bdi> في وصلة: العائلات تستعمل مجّانا والبلدية وصناديق المناطق البيضاء <bdi dir=\"ltr\">(zones blanches)</bdi> تخلّص."]),
    H(["2. Real Component Costing and Break-Even Point (Q*)", "2. Chiffrage réel des composants et seuil de rentabilité (Q*)", "2. تسعير المكوّنات الحقيقية وعتبة المردودية"]),
    P(["A credible business plan prices real hardware/materials from real suppliers (Exam 2026 Section 4!) and separates <b>Fixed Costs</b> $F$ (salaries, rent, software, hosting) from <b>Variable Unit Cost</b> $v$ (BOM components per unit sold). If you sell each unit at price $P > v$, each unit contributes $\\mathrm{CM} = P - v$ toward covering $F$. The <dfn data-g=\"breakeven\">Break-Even Point</dfn> $Q^*$ is the exact number of units where profit hits zero.", "Un plan crédible chiffre les vrais composants chez de vrais fournisseurs (Examen 2026 Section 4) et sépare <b>Coûts fixes</b> $F$ et <b>Coût variable unitaire</b> $v$. Avec un prix de vente $P > v$, chaque unité apporte une marge $P - v$ et le <dfn data-g=\"breakeven\">seuil de rentabilité</dfn> $Q^*$ vaut $F / (P - v)$.", "باش خطّة العمل تكون مقنعة لازم تسعّر المكوّنات من مزوّدين حقيقيين وتفرّق بين التكاليف القارّة $F$ والكلفة المتغيّرة للوحدة $v$، وعتبة المردودية $Q^*$ هي عدد الوحدات اللي تغطّي المصاريف بالضبط."]),
    M("Q^* = \\frac{F}{P - v}\\qquad \\mathrm{CM} = P - v\\qquad \\mathrm{Profit}(Q) = Q(P - v) - F", ["Break-even volume Q*, unit contribution margin CM (must be > 0!), and profit", "Seuil de rentabilité Q*, marge sur coût variable CM (doit être > 0 !) et bénéfice", "قانون عتبة المردودية <bdi dir=\"ltr\">(Seuil de rentabilité)</bdi> وهامش المساهمة <bdi dir=\"ltr\">(marge sur coût variable)</bdi> والربح <bdi dir=\"ltr\">(bénéfice)</bdi>"]),
    ST([
      [["Compute unit variable cost v from real supplier BOM (e.g., Wasla solar relay = 428 DT, or a commercial kit at v = 300 DT).", "Calculer le coût variable unitaire v depuis les devis fournisseurs (ex. v = 300 DT).", "احسب الكلفة المتغيّرة للوحدة <bdi dir=\"ltr\">(coût variable unitaire)</bdi> من أسعار المزوّدين (مثلا 300 دينار)."], "v = 300\\text{ DT}"],
      [["Set selling price P = 600 DT -> unit contribution margin CM = P - v = 300 DT per unit.", "Fixer le prix P = 600 DT -> marge sur coût variable CM = P - v = 300 DT.", "حطّ سوم البيع 600 دينار -> هامش المساهمة <bdi dir=\"ltr\">(marge sur coût variable)</bdi> 300 دينار للوحدة."], "\\mathrm{CM} = 600 - 300 = 300\\text{ DT}"],
      [["With annual fixed costs F = 12 000 DT, break-even is Q* = 12 000 / 300 = 40 units/year.", "Avec coûts fixes F = 12 000 DT/an, seuil Q* = 12 000 / 300 = 40 unités/an.", "مع تكاليف قارّة <bdi dir=\"ltr\">(coûts fixes)</bdi> 12000 دينار في العام، عتبة المردودية <bdi dir=\"ltr\">(seuil de rentabilité)</bdi> 40 وحدة في العام."], "Q^* = \\frac{12000}{300} = 40\\text{ units}"]
    ]),
    C("intuition", ["What happens if P <= v?", "Que se passe-t-il si P <= v ?", "شنوّة يصير كان السوم أقل من الكلفة المتغيّرة؟"], ["If your selling price P is less than or equal to variable cost v, your contribution margin is zero or negative: selling MORE units actually makes you lose money FASTER! Always verify P > v before scaling.", "Si le prix P est inférieur ou égal au coût variable v, chaque vente fait perdre de l'argent : plus vous vendez, plus vite vous faites faillite !", "كان السوم أقل من الكلفة المتغيّرة، كل ما تبيع أكثر كل ما تخسر فلوس أسرع! ديما ثبّت إلّي $P > v$ قبل التوسّع."]),
    Q(["Quick check", "Vérification rapide", "تثبّت بسرعة"], [
      { q: ["A startup has fixed costs F = 15 000 DT/year, variable cost v = 250 DT/unit, and selling price P = 500 DT/unit. What is its break-even volume Q*?", "Une start-up a F = 15 000 DT/an, v = 250 DT/unité et P = 500 DT/unité. Quel est son seuil de rentabilité Q* ?", "ستارتاب عندها تكاليف قارّة 15000 دينار، كلفة متغيّرة 250 دينار وسوم بيع 500 دينار، قدّاش عتبة المردودية؟"],
        o: [["30 units", "30 unités", "30 وحدة"], ["60 units", "60 unités", "60 وحدة"], ["100 units", "100 unités", "100 وحدة"]], a: 1,
        w: [["30 = 15000 / 500 forgets variable cost v!", "30 = 15000 / 500 oublie le coût variable v !", "30 نسيت تنقّص الكلفة المتغيّرة!"], OK, ["60 units already breaks even: 60 x (500 - 250) = 15 000 DT.", "60 unités suffisent : 60 x 250 = 15 000 DT.", "60 وحدة تكفي: 60 ضرب 250 يساوي 15000."]],
        e: ["Q* = F / (P - v) = 15 000 / (500 - 250) = 15 000 / 250 = 60 units.", "Q* = 15 000 / (500 - 250) = 60 unités.", "العتبة هي 15000 على 250 تساوي 60 وحدة."] },
      { q: ["In a B2G rural alert project where municipalities fund the hardware so families pay 0 DT, who is the Payer?", "Dans un projet B2G où les communes financent le matériel pour que les familles paient 0 DT, qui est le Payeur ?", "في مشروع " + Bd("B2G") + " وين البلدية تموّل التجهيزات والعائلات تخلّص صفر، شكون اللي يخلّص؟"],
        o: [["The municipality / public fund", "La commune / fonds public", "البلدية ولا الصندوق العمومي"], ["The rural family", "La famille rurale", "العائلة الريفية"], ["The hardware supplier", "Le fournisseur de matériel", "مزوّد التجهيزات"]], a: 0,
        w: [OK, ["The family is the End User / Beneficiary.", "La famille est l'utilisateur final / bénéficiaire.", "العائلة هي المستعمل النهائي والمستفيد."], ["The supplier is a Key Partner / vendor.", "Le fournisseur est un partenaire clé.", "المزوّد شريك."]],
        e: ["Customer Ecosystem separates End User, Beneficiary, Payer and Partners.", "L'écosystème distingue clairement utilisateur et payeur.", "منظومة الحريف تفرّق بين المستعمل والمموّل."] }
    ])
  ]);

  /* ---------- p05 lab ---------- */
  pg("p05", ["Interactive simulator: Break-Even Point and Operating Profit", "Simulateur interactif : Seuil de rentabilité et résultat", "محاكي تفاعلي: عتبة المردودية <bdi dir=\"ltr\">(Seuil de rentabilité)</bdi> والربح <bdi dir=\"ltr\">(résultat)</bdi>"], [
    P(["Adjust Fixed Costs F, Variable Unit Cost v, Selling Price P and Annual Volume Q to see how the Revenue line crosses the Total Cost line at the Break-Even Point Q*.", "Ajustez les coûts fixes F, le coût variable v, le prix P et le volume Q pour observer le croisement entre chiffre d'affaires et coût total au seuil Q*.", "بدّل التكاليف القارّة <bdi dir=\"ltr\">(coûts fixes)</bdi> والمتغيّرة <bdi dir=\"ltr\">(coût variable)</bdi> وسوم البيع والكمّية باش تشوف وين خطّ المداخيل <bdi dir=\"ltr\">(chiffre d'affaires)</bdi> يقطع خطّ المصاريف <bdi dir=\"ltr\">(coût total)</bdi> عند عتبة المردودية <bdi dir=\"ltr\">(seuil de rentabilité)</bdi>."]),
    { t: "sim", id: "entrepreneuriat_breakeven", title: X(["Break-Even and Unit Economics Simulator", "Simulateur de seuil de rentabilité", "محاكي عتبة المردودية"]) },
    C("tip", ["Compare the 3 presets!", "Comparez les 3 préréglages !", "قارن بين الحالات الثلاثة!"], ["Try 'Normal' (healthy 50 % margin -> Q* = 40), 'Edge' (thin 70 DT margin -> Q* jumps to 214 units!), and 'Failure' (P < v -> lines diverge and never cross!).", "Testez Normal (Q* = 40), Limite (marge faible -> Q* = 214 !) et Défaillance (P < v -> les droites divergent !).", "جرّب الحالة العادية والحدّية وحالة الانهيار وين السوم أقل من الكلفة والخطّين عمرهم ما يتلاقاو!"])
  ]);

  /* ---------- p06 quiz ---------- */
  pg("p06", ["Graded check on VPC, BMC, Lean Canvas, Ecosystem and Break-Even", "Évaluation sur VPC, BMC, Lean Canvas, Écosystème et Seuil de rentabilité", "اختبار مقيّم على نماذج الأعمال <bdi dir=\"ltr\">(Business Models)</bdi> وعتبة المردودية <bdi dir=\"ltr\">(Seuil de rentabilité)</bdi>"], [
    Q(["Module 4 QCM (10 questions)", "QCM du module 4 (10 questions)", "اختبار الموديل 4 (10 أسئلة)"], [
      { q: ["How many blocks are in the Business Model Canvas (BMC)?", "Combien de blocs compte le Business Model Canvas (BMC) ?", "قدّاش من خانة في الـ " + Bd("BMC") + "؟"],
        o: [["5 blocks", "5 blocs", "5 خانات"], ["9 blocks", "9 blocs", "9 خانات"], ["12 blocks", "12 blocs", "12 خانة"]], a: 1,
        w: [["5 is only the subset asked in Exam 2026 Section 3.", "5 est le sous-ensemble demandé à l'examen 2026.", "5 هو الجزء اللي سأل عليه امتحان 2026 برك."], OK, ["12 is the number of slides in the Pitch template.", "12 est le nombre de slides du template Pitch.", "12 هو عدد السلايدات في العرض."]],
        e: ["BMC has 9 blocks: CS, VP, CH, CR, RS, KR, KA, KP, C$.", "Le BMC comporte 9 blocs.", "لوحة " + Bd("BMC") + " فيها 9 خانات."] },
      { q: ["Which three goals appear on the BMC title slide (Slide 27)?", "Quels trois objectifs figurent sur la slide 27 du BMC ?", "شنوّة الأهداف الثلاثة في السلايد 27 متاع " + Bd("BMC") + "؟"],
        o: [["Unique, Scalable, Profitable", "Unique, Scalable, Profitable", "فريد، قابل للتوسّع، ومربح"], ["Fast, Secret, Expensive", "Rapide, Secret, Cher", "سريع، سرّي، وغالي"], ["Local, Manual, Free", "Local, Manuel, Gratuit", "محلّي، يدوي، ومجّاني"]], a: 0,
        w: [OK, ["Not the BMC goals.", "Pas les objectifs du BMC.", "موش أهداف " + Bd("BMC") + "."], ["Not scalable or profitable.", "Ni scalable ni rentable.", "لا قابل للتوسّع ولا مربح."]],
        e: ["Slide 27: 'Your GOALs: UNIQUE, SCALABLE, PROFITABLE.'", "Slide 27 : Unique, Scalable, Profitable.", "السلايد 27: فريد، قابل للتوسّع، ومربح."] },
      { q: ["Which BMC block is prioritised to assess CO2 reduction or plastic-pollution impact (Exam 2025 Q4, Q25, Q33)?", "Quel bloc du BMC est prioritaire pour évaluer l'impact CO2 ou plastique (Q4, Q25, Q33) ?", "أما خانة في " + Bd("BMC") + " أولوية لفهم الأثر البيئي والاجتماعي؟"],
        o: [["Value Proposition", "Proposition de valeur", "مقترح القيمة"], ["Customer Relationships", "Relations clients", "علاقة الحرفاء"], ["Key Activities only", "Activités clés uniquement", "الأنشطة الرئيسية برك"]], a: 0,
        w: [OK, ["CR handles acquisition/support.", "CR gère la relation et le suivi.", "هاذي للمتابعة والدعم."], ["KA describes operational tasks.", "KA décrit les opérations internes.", "هاذي للعمليات الداخلية."]],
        e: ["Value Proposition carries the core environmental/social promise.", "La Proposition de valeur porte la promesse d'impact.", "مقترح القيمة يحمل وعد الأثر البيئي والاجتماعي."] },
      { q: ["In an SDG-centred business model, what is essential to measure social and environmental impact (Exam 2025 Q13)?", "Dans un modèle axé ODD, quel élément est essentiel pour mesurer l'impact social et environnemental (Q13) ?", "في نموذج عمل يخدم " + Bd("ODD") + "، شنوّة الأساسي لقياس الأثر البيئي والاجتماعي؟"],
        o: [["Quantitative results on ecological footprint reduction and societal benefits", "L'évaluation des résultats quantitatifs sur la réduction de l'empreinte écologique et les bénéfices sociétaux", "تقييم النتائج الكمّية لتقليص البصمة البيئية والفوائد للمجتمع"], ["Direct financial profit only", "Uniquement les bénéfices financiers directs", "الربح المالي المباشر برك"], ["Optimising shipping speed only", "Uniquement les coûts de distribution", "تقليص كلفة التوزيع برك"]], a: 0,
        w: [OK, ["Profit alone ignores environmental/social impact.", "Le profit seul ne mesure pas l'impact ODD.", "الربح وحدو ما يقيسش الأثر."], ["Too narrow.", "Trop réducteur.", "ضيّق برشا."]],
        e: ["Exam 2025 Q13 exact answer.", "Réponse exacte de Q13 (2025).", "جواب السؤال 13 من امتحان 2025."] },
      { q: ["In the VPC, what matches directly against Customer Pains?", "Dans le VPC, quel élément répond directement aux Douleurs (Pains) ?", "في " + Bd("VPC") + "، شنوّة اللي يجاوب مباشرة على وجايع الحريف؟"],
        o: [["Pain Relievers", "Réducteurs de douleurs (Pain Relievers)", "مخفّفات الوجيعة " + Bd("Pain Relievers")], ["Key Partners", "Partenaires clés", "الشركاء"], ["Unfair Advantage", "Avantage compétitif", "الميزة التنافسية"]], a: 0,
        w: [OK, ["BMC block.", "Bloc du BMC.", "خانة في " + Bd("BMC") + "."], ["Lean Canvas block.", "Bloc du Lean Canvas.", "خانة في " + Bd("Lean Canvas") + "."]],
        e: ["Pain Relievers address Pains; Gain Creators address Gains.", "Réducteurs -> Douleurs ; Créateurs -> Gains.", "مخفّفات الوجيعة للوجايع، وصانعات المكسب للمكاسب."] },
      { q: ["What does the Value Proposition Canvas allow in an SDG strategy (Exam 2025 Q8)?", "Que permet le VPC dans une stratégie ODD (Q8) ?", "شنوّة يخلّيك تعمل الـ " + Bd("VPC") + " في استراتيجية " + Bd("ODD") + "؟"],
        o: [["Identifying market needs and designing an offer that answers them with positive social impact", "Identifier les besoins du marché et concevoir une offre qui y répond avec un impact social positif", "تحديد حاجات السوق وتصميم عرض يجاوب عليها بأثر اجتماعي إيجابي"], ["Visualising accounting journals only", "Visualiser les processus financiers uniquement", "عرض المحاسبة المالية برك"], ["Computing market share percentage", "Déterminer la part de marché", "حساب حصّة السوق"]], a: 0,
        w: [OK, ["VPC is not an accounting tool.", "Le VPC n'est pas un outil comptable.", "موش أداة محاسبة."], ["Market share is a separate market-sizing estimate.", "La part de marché est une autre analyse.", "حصّة السوق حساب آخر."]],
        e: ["Exam 2025 Q8 exact answer.", "Réponse exacte de Q8 (2025).", "جواب السؤال 8 من امتحان 2025."] },
      { q: ["If F = 20 000 DT, P = 800 DT and v = 300 DT, what is the break-even volume Q*?", "Si F = 20 000 DT, P = 800 DT et v = 300 DT, quel est le seuil Q* ?", "كان التكاليف القارّة 20000 دينار، السوم 800 والكلفة المتغيّرة 300، قدّاش عتبة المردودية؟"],
        o: [["25 units", "25 unités", "25 وحدة"], ["40 units", "40 unités", "40 وحدة"], ["67 units", "67 unités", "67 وحدة"]], a: 1,
        w: [["20000/800 = 25 forgets variable cost!", "Oublie le coût variable v !", "نسيت الكلفة المتغيّرة!"], OK, ["20000/300 uses v instead of P - v!", "Utilise v au lieu de P - v !", "قسمت على الكلفة عوض الهامش!"]],
        e: ["Q* = 20 000 / (800 - 300) = 20 000 / 500 = 40 units.", "Q* = 20 000 / 500 = 40 unités.", "20000 على 500 تساوي 40 وحدة."] },
      { tf: false, q: ["In every business model, the end user and the payer must be the same person.", "Dans tout modèle d'affaires, l'utilisateur final et le payeur doivent être la même personne.", "في كل نموذج عمل لازم المستعمل النهائي هو نفسو اللي يخلّص."],
        e: ["False: in B2G, NGO-funded, and multi-sided platforms, end users and payers are often distinct.", "Faux : en B2G, projets sociaux ou plateformes bifaces, utilisateur et payeur sont souvent distincts.", "غلط: في مشاريع " + Bd("B2G") + " والاجتماعية المستعمل واللي يخلّص ينجّمو يكونو مختلفين."] },
      { q: ["In Exam 2026 Section 4 (3 pts), what must you provide for 2 key components?", "Dans l'examen 2026 Section 4 (3 pts), que devez-vous renseigner pour 2 composants clés ?", "في امتحان 2026 القسم 4، شنوّة لازم تعمّر لزوز مكوّنات رئيسية؟"],
        o: [["Component name, real supplier, unit price, and whether referenced in your report (Yes/No)", "Composant, fournisseur, prix unitaire et référence projet (Oui/Non)", "اسم المكوّن، المزوّد الحقيقي، السعر للوحدة، وهل هو مرقّم في التقرير"], ["Only a rough guess of total budget", "Uniquement une estimation vague du budget", "تقدير تقريبي للميزانية برك"], ["Only the component colour", "Uniquement la couleur du composant", "لون المكوّن برك"]], a: 0,
        w: [OK, ["Exam 2026 specifically asks for supplier and unit price.", "L'examen demande fournisseur et prix unitaire précis.", "الامتحان يطلب المزوّد والسعر للوحدة."], ["Irrelevant.", "Hors sujet.", "خارج الموضوع."]],
        e: ["Exam 2026 Section 4: 2 components x 1.5 pts = 3 pts.", "Section 4 de 2026 : 2 composants x 1,5 pt = 3 pts.", "القسم 4 من امتحان 2026: مكوّنين كل واحد بـ 1.5 نقطة."] },
      { q: ["What happens when selling price P is strictly lower than variable unit cost v (P < v)?", "Que se passe-t-il si le prix de vente P est inférieur au coût variable unitaire v ?", "شنوّة يصير كي سوم البيع أقل من الكلفة المتغيّرة للوحدة؟"],
        o: [["Break-even is impossible; every extra unit sold increases the loss", "Le seuil est impossible à atteindre ; chaque vente augmente la perte", "عتبة المردودية مستحيلة، وكل وحدة تتباع تزيد الخسارة"], ["Profit grows exponentially", "Le profit croît exponentiellement", "الربح يزيد بسرعة"], ["Fixed costs disappear", "Les coûts fixes disparaissent", "التكاليف القارّة تختفي"]], a: 0,
        w: [OK, ["Contribution margin P - v < 0 creates losses.", "La marge P - v < 0 creuse les pertes.", "الهامش سالب فيعمل خسارة."], ["Fixed costs remain regardless of Q.", "Les coûts fixes restent dus.", "التكاليف القارّة تبقى ديما."]],
        e: ["P > v is mandatory for positive contribution margin.", "P > v est indispensable pour atteindre le seuil de rentabilité.", "لازم $P > v$ باش ننجّمو نربحو."] }
    ], true),
      {
 "t": "h2",
 "text": {
  "en": "Flashcards",
  "fr": "Cartes de révision",
  "aeb": "بطاقات المراجعة"
 }
},
      {
 "t": "flash",
 "cards": [
  {
   "id": "entrepreneuriat-m4-f01",
   "q": {
    "en": "What are the two halves of the Value Proposition Canvas?",
    "fr": "Quelles sont les deux moitiés du Value Proposition Canvas ?"
   },
   "a": {
    "en": "The customer profile (jobs, pains, gains) and the value map (products, pain relievers, gain creators).",
    "fr": "Le profil client (tâches, douleurs, gains) et la carte de valeur (produits, réducteurs de douleurs, créateurs de gains)."
   }
  },
  {
   "id": "entrepreneuriat-m4-f02",
   "q": {
    "en": "When is there a \"fit\"?",
    "fr": "Quand y a-t-il « fit » ?"
   },
   "a": {
    "en": "When the pain relievers answer real pains and the gain creators answer real gains.",
    "fr": "Quand les réducteurs répondent à de vraies douleurs et les créateurs à de vrais gains."
   }
  },
  {
   "id": "entrepreneuriat-m4-f03",
   "q": {
    "en": "What are the three goals of the business model on slide 27?",
    "fr": "Quels sont les trois objectifs du modèle d'affaires de la slide 27 ?"
   },
   "a": {
    "en": "Unique, scalable, profitable.",
    "fr": "Unique, scalable, profitable."
   }
  },
  {
   "id": "entrepreneuriat-m4-f04",
   "q": {
    "en": "How many blocks does the BMC have, and which one is in the centre?",
    "fr": "Combien de blocs a le BMC, et lequel est au centre ?"
   },
   "a": {
    "en": "Nine. The value proposition is in the centre.",
    "fr": "Neuf. La proposition de valeur est au centre."
   }
  },
  {
   "id": "entrepreneuriat-m4-f05",
   "q": {
    "en": "Which four blocks are new in the Lean Canvas?",
    "fr": "Quels quatre blocs sont nouveaux dans le Lean Canvas ?"
   },
   "a": {
    "en": "Problem, solution, key metrics, unfair advantage.",
    "fr": "Problème, solution, indicateurs clés, avantage compétitif."
   }
  },
  {
   "id": "entrepreneuriat-m4-f06",
   "q": {
    "en": "2025 exam: which BMC block for the SDG impact of the offer?",
    "fr": "Examen 2025 : quel bloc du BMC pour l'impact ODD de l'offre ?"
   },
   "a": {
    "en": "The value proposition: the best of the options given (Q4, Q25, Q33). No slide states it.",
    "fr": "La proposition de valeur : la meilleure des options données (Q4, Q25, Q33). Aucune slide ne l'énonce."
   }
  },
  {
   "id": "entrepreneuriat-m4-f07",
   "q": {
    "en": "End user, beneficiary, payer, partner: why separate them?",
    "fr": "Utilisateur, bénéficiaire, payeur, partenaire : pourquoi les séparer ?"
   },
   "a": {
    "en": "Because the one who uses the product is often not the one who pays for it.",
    "fr": "Parce que celui qui utilise le produit n'est souvent pas celui qui le paie."
   }
  },
  {
   "id": "entrepreneuriat-m4-f08",
   "q": {
    "en": "Give the break-even formula.",
    "fr": "Donnez la formule du seuil de rentabilité."
   },
   "a": {
    "en": "Q* = F / (P - v): fixed costs divided by the margin per unit.",
    "fr": "Q* = F / (P - v) : coûts fixes divisés par la marge par unité."
   }
  },
  {
   "id": "entrepreneuriat-m4-f09",
   "q": {
    "en": "F = 12 000 DT, P = 600 DT, v = 300 DT. Break-even?",
    "fr": "F = 12 000 DT, P = 600 DT, v = 300 DT. Seuil ?"
   },
   "a": {
    "en": "12 000 / 300 = 40 units.",
    "fr": "12 000 / 300 = 40 unités."
   }
  },
  {
   "id": "entrepreneuriat-m4-f10",
   "q": {
    "en": "What happens if P is lower than v?",
    "fr": "Que se passe-t-il si P est inférieur à v ?"
   },
   "a": {
    "en": "Each sale loses money: there is no break-even point.",
    "fr": "Chaque vente fait perdre de l'argent : il n'y a pas de seuil."
   }
  }
 ]
}
  ]);

  /* ---------- p07 exam 2025 part 5 ---------- */
  pg("p07", ["Past exam QCM (2025) — BMC, Lean Canvas and VPC", "Examen QCM 2025 — BMC, Lean Canvas et VPC", "امتحان 2025 — BMC، Lean Canvas و VPC"], [
    {
 "t": "callout",
 "kind": "warning",
 "title": {
  "en": "No official correction",
  "fr": "Pas de correction officielle",
  "aeb": "ما فمّاش تصحيح رسمي"
 },
 "text": {
  "en": "The 2025 paper (version V1, 35 questions) was found without an official correction. The yellow marks on the scan were added by an unknown person: they are <b>not</b> a correction. Our answers are justified one by one; they agree with these marks. The marking scale (points per question, negative marks) is not printed on the pages we have.",
  "fr": "L'épreuve 2025 (version V1, 35 questions) a été trouvée sans correction officielle. Les marques jaunes sur le scan ont été ajoutées par une personne inconnue : ce n'est <b>pas</b> une correction. Nos réponses sont justifiées une par une ; elles concordent avec ces marques. Le barème (points par question, points négatifs) n'est pas imprimé sur les pages que nous avons.",
  "aeb": "امتحان 2025 (35 سؤال) لقيناه من غير تصحيح رسمي. العلامات الصفراء في السكان زادها شخص ما نعرفوهش: <b>موش</b> تصحيح. أجوبتنا مفسّرة سؤال بسؤال وتتماشى مع العلامات. توزيع النقاط موش مكتوب في الصفحات إلّي عندنا."
 }
},
      EXR({
      title: ["Exam 2025, Part 5: Questions 4, 8, 13, 24, 25, 33, 34", "Examen 2025, Partie 5 : Questions 4, 8, 13, 24, 25, 33, 34", "امتحان 2025، الجزء 5: الأسئلة 4، 8، 13، 24، 25، 33، 34"],
      source: "Examen Création d'Entreprise 2025 (INSAT) · QCM Q4, Q8, Q13, Q24, Q25, Q33, Q34",
      points: "7 / 35 questions",
      scan: "assets/img/exams/entrepreneuriat/ent2025_p4.webp",
      scanCaption: ["Original scan of Exam 2025 (page 4, showing Q24, Q25, Q33 and Q34).", "Scan original de l'examen 2025 (page 4, dont Q24, Q25, Q33 et Q34).", "نسخة من امتحان 2025 (الصفحة 4، فيها الأسئلة 24 و 25 و 33 و 34)."],
      statement: {
 "en": "<b>Q4.</b> When you use the BMC or Lean Canvas, which section would be particularly useful to measure the environmental and social impact in a sustainable business model?<br>a) Value proposition.<br>b) Distribution channels.<br>c) Key activities.<br>d) Customer segments.<br><br><b>Q8.</b> In a strategy centred on the SDGs, the Value Proposition Canvas makes it possible to:<br>a) Visualise the company's financial processes.<br>b) Identify the needs of the market and design an offer that answers them specifically while having a positive social impact.<br>c) Determine the company's market share.<br>d) Describe the resources needed to produce a prototype.<br><br><b>Q13.</b> When building a business model centred on the SDGs, which element is essential to measure the social and environmental impact of a product?<br>a) The evaluation of the direct financial profits for the company.<br>b) The evaluation of quantitative results on the reduction of the ecological footprint and the benefits for society.<br>c) The analysis of consumer preferences only.<br>d) The optimisation of distribution costs.<br><br><b>Q24.</b> Your company develops a technological solution to make renewable energy more accessible to low-income households. You use the Value Proposition Canvas to test your offer. Which section of this canvas must you analyse to understand better how to answer your customers' needs in terms of cost and accessibility?<br>a) Customer segments.<br>b) Products and services.<br>c) Customer gains and pains.<br>d) Channels.<br><br><b>Q25.</b> In a company that develops a sustainable urban transport solution, you use the Business Model Canvas to structure your business model. Which section of the BMC would be the most useful to determine whether your solution really contributes to the SDGs, in particular to the reduction of CO2 emissions?<br>a) Value proposition.<br>b) Key activities.<br>c) Distribution channels.<br>d) Customer relationships.<br><br><b>Q33.</b> When using the Business Model Canvas to structure the business model of a product that aims to reduce plastic pollution, which block should have priority to understand the environmental impact of the product?<br>a) Value proposition.<br>b) Customer segments.<br>c) Key resources.<br>d) Channels.<br><br><b>Q34.</b> Imagine that you create a sustainable consumer product, such as a bamboo toothbrush. Using the Value Proposition Canvas, which element must you pay attention to in order to make sure that your product meets the customers' expectations?<br>a) The reduction of production costs.<br>b) The gains that your product brings to customers, such as the reduction of the ecological footprint.<br>c) The optimisation of the distribution process.<br>d) Following the consumption trends of disposable products",
 "fr": "<b>Q4.</b> Lorsque vous utilisez le BMC ou Lean Canvas, quelle section serait particulièrement utile pour mesurer l'impact environnemental et social dans un modèle d'affaires durable ?<br>a) Proposition de valeur.<br>b) Canaux de distribution.<br>c) Activités clés.<br>d) Segments de clients.<br><br><b>Q8.</b> Dans le cadre d'une stratégie centrée sur l'ODD, l'outil Value Proposition Canvas permet de :<br>a) Visualiser les processus financiers de l'entreprise.<br>b) Identifier les besoins du marché et concevoir une offre qui réponde spécifiquement à ces besoins tout en ayant un impact social positif.<br>c) Déterminer la part de marché de l'entreprise.<br>d) Décrire les ressources nécessaires pour produire un prototype.<br><br><b>Q13.</b> Lors de l'élaboration d'un modèle d'affaires centré sur les ODD, quel élément est essentiel pour mesurer l'impact social et environnemental d'un produit ?<br>a) L'évaluation des bénéfices financiers directs pour l'entreprise.<br>b) L'évaluation des résultats quantitatifs concernant la réduction de l'empreinte écologique et les bénéfices pour la société.<br>c) L'analyse des préférences des consommateurs uniquement.<br>d) L'optimisation des coûts de distribution.<br><br><b>Q24.</b> Votre entreprise développe une solution technologique visant à rendre les énergies renouvelables plus accessibles aux foyers à faible revenu. Vous utilisez le Value Proposition Canvas pour tester votre offre. Quelle section de ce canevas devez-vous analyser pour mieux comprendre comment répondre aux besoins de vos clients en matière de coût et d'accessibilité ?<br>a) Segments de clients.<br>b) Produits et services.<br>c) Gains et douleurs des clients.<br>d) Canaux.<br><br><b>Q25.</b> Dans le cadre d'une entreprise développant une solution de transport durable en ville, vous utilisez le Business Model Canvas pour structurer votre modèle d'affaires. Quelle section du BMC serait la plus utile pour déterminer si votre solution contribue réellement aux ODD, notamment à la réduction des émissions de CO2 ?<br>a) Proposition de valeur.<br>b) Activités clés.<br>c) Canaux de distribution.<br>d) Relations avec les clients.<br><br><b>Q33.</b> Lors de l'utilisation du Business Model Canvas pour structurer un modèle d'affaires d'un produit visant à réduire la pollution plastique, quel bloc devrait être prioritaire pour comprendre l'impact environnemental du produit ?<br>a) Proposition de valeur.<br>b) Segments de clients.<br>c) Ressources clés.<br>d) Canaux.<br><br><b>Q34.</b> Imaginons que vous créez un produit de consommation durable, comme une brosse à dents en bambou. En utilisant le Value Proposition Canvas, à quel élément devez-vous prêter attention pour vous assurer que votre produit réponde aux attentes des clients ?<br>a) La réduction des coûts de production.<br>b) Les gains que votre produit apporte aux clients, tels que la réduction de l'empreinte écologique.<br>c) L'optimisation du processus de distribution.<br>d) Le suivi des tendances de consommation de produits jetable"
},
      hint: ["Notice the pattern: Q4, Q25 and Q33 all ask for the same BMC block (Value Proposition), while Q8, Q24 and Q34 test VPC Customer Profile (Needs, Pains, Gains).", "Remarquez la logique : Q4, Q25 et Q33 pointent toutes sur Proposition de valeur ; Q8, Q24 et Q34 portent sur le VPC (besoins, douleurs, gains).", "لاحظ النمط: الأسئلة 4 و 25 و 33 الكل جوابهم مقترح القيمة، والأسئلة 8 و 24 و 34 على " + Bd("VPC") + "."],
      official: false,
      sol: [
 {
  "t": "table",
  "head": [
   {
    "en": "Question",
    "fr": "Question"
   },
   {
    "en": "Answer",
    "fr": "Réponse"
   },
   {
    "en": "Why",
    "fr": "Justification"
   },
   {
    "en": "Source",
    "fr": "Source"
   }
  ],
  "rows": [
   [
    {
     "en": "Q4",
     "fr": "Q4"
    },
    {
     "en": "a",
     "fr": "a"
    },
    {
     "en": "The value proposition says what the project brings; the other three say how it is distributed, produced or to whom.",
     "fr": "La proposition de valeur dit ce que le projet apporte ; les trois autres disent comment il est distribué, produit, ou à qui."
    },
    {
     "en": "No slide settles this question: the slides give the blocks of the canvas but do not link them to environmental impact (<i>DESIGN THINKING_INSAT2026, slide 28, 29</i>). It is the best of the four options, by reasoning.",
     "fr": "Aucune diapositive ne tranche : le cours donne les blocs du canevas sans les relier à l'impact environnemental (<i>DESIGN THINKING_INSAT2026, slide 28, 29</i>). C'est la meilleure des quatre options, par raisonnement."
    }
   ],
   [
    {
     "en": "Q8",
     "fr": "Q8"
    },
    {
     "en": "b",
     "fr": "b"
    },
    {
     "en": "The canvas puts the customer profile (needs, pains, wants) opposite the value map.",
     "fr": "Le canevas met le profil client (besoins, douleurs, souhaits) face à la carte de valeur."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 30, 31</i>.",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 30, 31</i>."
    }
   ],
   [
    {
     "en": "Q13",
     "fr": "Q13"
    },
    {
     "en": "b",
     "fr": "b"
    },
    {
     "en": "Measuring means numbers, on the footprint and on the benefits for society.",
     "fr": "Mesurer veut dire des chiffres, sur l'empreinte et sur les bénéfices pour la société."
    },
    {
     "en": "<i>Grille Scoring</i> (estimate the carbon footprint, justify the impacts); <i>TemplatePitching_INSAT2025, slide 3, 10</i>.",
     "fr": "<i>Grille Scoring</i> (estimer l'empreinte carbone, justifier les impacts) ; <i>TemplatePitching_INSAT2025, slide 3, 10</i>."
    }
   ],
   [
    {
     "en": "Q24",
     "fr": "Q24"
    },
    {
     "en": "c",
     "fr": "c"
    },
    {
     "en": "Cost and accessibility are pains of the customer. a and d are blocks of the BMC, not of the VPC.",
     "fr": "Le coût et l'accessibilité sont des douleurs du client. a et d sont des blocs du BMC, pas du VPC."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 31</i> (Customer Profile: \"Pains\", \"Wants\").",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 31</i> (Customer Profile : « Pains », « Wants »)."
    }
   ],
   [
    {
     "en": "Q25",
     "fr": "Q25"
    },
    {
     "en": "a",
     "fr": "a"
    },
    {
     "en": "The promise \"less CO2\" is written in the value proposition.",
     "fr": "La promesse « moins de CO2 » s'écrit dans la proposition de valeur."
    },
    {
     "en": "No slide settles this question: the slides give the blocks of the canvas but do not link them to environmental impact. Same reasoning as Q4.",
     "fr": "Aucune diapositive ne tranche : le cours donne les blocs du canevas sans les relier à l'impact environnemental. Même raisonnement que Q4."
    }
   ],
   [
    {
     "en": "Q33",
     "fr": "Q33"
    },
    {
     "en": "a",
     "fr": "a"
    },
    {
     "en": "Same logic as Q4 and Q25: the reduction of plastic is the value brought.",
     "fr": "Même logique que Q4 et Q25 : la réduction du plastique est la valeur apportée."
    },
    {
     "en": "No slide settles this question: the slides give the blocks of the canvas but do not link them to environmental impact. Same reasoning as Q4.",
     "fr": "Aucune diapositive ne tranche : le cours donne les blocs du canevas sans les relier à l'impact environnemental. Même raisonnement que Q4."
    }
   ],
   [
    {
     "en": "Q34",
     "fr": "Q34"
    },
    {
     "en": "b",
     "fr": "b"
    },
    {
     "en": "The product meets expectations when the gains it creates match what the customer wants.",
     "fr": "Le produit répond aux attentes quand les gains qu'il crée correspondent à ce que veut le client."
    },
    {
     "en": "<i>DESIGN THINKING_INSAT2026, slide 31</i>.",
     "fr": "<i>DESIGN THINKING_INSAT2026, slide 31</i>."
    }
   ]
  ],
  "caption": {
   "en": "Proposed answers. No official correction was found.",
   "fr": "Réponses proposées. Aucune correction officielle n'a été trouvée."
  }
 }
]
    })
  ]);

  /* ---------- p08 exam 2026 sections 3 & 4 ---------- */
  pg("p08", ["Past exam (Jan 2026) — Sections 3 and 4: BMC and Component Costing (8 pts)", "Examen janvier 2026 — Sections 3 et 4 : BMC et chiffrage (8 pts)", "امتحان جانفي 2026 — القسمين 3 و 4: BMC وتسعير المكوّنات (8 نقاط)"], [
    {
 "t": "callout",
 "kind": "warning",
 "title": {
  "en": "Before you use this model answer",
  "fr": "Avant d'utiliser cette réponse modèle",
  "aeb": "قبل ما تستعمل هذا الجواب"
 },
 "text": {
  "en": "There is no official correction, only the marking grid of page 1. The answer below uses the Wasla project as an example. In that report the persona is <b>fictional</b> and the performance figures are <b>simulated</b>: say so if you quote them, and answer with your own project.",
  "fr": "Il n'y a pas de correction officielle, seulement la grille de notation de la page 1. La réponse ci-dessous prend le projet Wasla comme exemple. Dans ce rapport, le persona est <b>fictif</b> et les performances sont <b>simulées</b> : dites-le si vous les citez, et répondez avec votre propre projet.",
  "aeb": "ما فمّاش تصحيح رسمي، كان جدول النقاط متاع الصفحة 1. الجواب التالي ياخو مشروع وصلة كمثال. في التقرير هذاكا الشخصية <bdi dir=\"ltr\">(persona)</bdi> <b>خيالية</b> والأرقام <b>محاكاة</b>: قولها كي تستعملهم، وجاوب بمشروعك إنت."
 }
},
      EXR({
      title: ["Exam 2026, Sections 3 & 4: BMC (5 pts) and Suppliers & Costing (3 pts)", "Examen 2026, Sections 3 et 4 : BMC (5 pts) et Fournisseurs/Chiffrage (3 pts)", "امتحان 2026، القسمين 3 و 4: نموذج العمل (5 ن) والمزوّدين (3 ن)"],
      source: "Examen Création d'Entreprise 07/01/2026 (Dr. Naouel Abdelmoula, INSAT) · Sections 3 & 4",
      points: "8 pts (5 + 3)",
      scan: "assets/img/exams/entrepreneuriat/ent2026_s34.webp",
      scanCaption: ["Original scan of Exam 2026 Sections 3 & 4 (Q3: 5 BMC blocks; Q4: 2 key components with supplier and unit price).", "Scan original des Sections 3 et 4 de l'examen 2026 (Q3 BMC et Q4 Composants).", "نسخة من القسمين 3 و 4 من امتحان 2026."],
      statement: {
 "en": "<b>Section 3 - Business Model (BMC) (5 pts)</b><br><b>Q3.</b> Fill in the 5 boxes (max 1 line each):<ul><li>Segments</li><li>Value proposition</li><li>Stakeholders</li><li>Revenues</li><li>Costs (top 3)</li></ul><b>Section 4 - Suppliers and costing of the components (3 pts)</b><br><b>Q4.</b> Fill in 2 key components (hardware or material).<br>Columns: # | Component | Supplier | Unit price | Project reference (if this was done in your report): Yes or No",
 "fr": "<b>Section 3 - Business Model (BMC) (5 pts)</b><br><b>Q3.</b> Remplir les 5 cases (max 1 ligne chacune) :<ul><li>Segments</li><li>Proposition de valeur</li><li>Parties prenantes</li><li>Revenus</li><li>Couts (top 3)</li></ul><b>Section 4 - Fournisseurs & chiffrage des composants (3 pts)</b><br><b>Q4.</b> Renseignez 2 composants clés (matériel ou matière).<br>Colonnes : # | Composant | Fournisseur | Prix unitaire | Reference projet (si cela a été fait dans votre rapport) : Oui ou Non"
},
      hint: {
 "en": "Respect \"max 1 line each\" in Q3. For Q4, know at least 2 real components by heart, with their supplier and the unit price written in your report.",
 "fr": "Respectez « max 1 ligne chacune » en Q3. Pour Q4, connaissez par cœur au moins 2 vrais composants, avec leur fournisseur et le prix unitaire écrit dans votre rapport."
},
      official: false,
      sol: [
        P(["<b>Model 5/5 answer for Q3 (Wasla project):</b>", "<b>Réponse modèle 5/5 pour Q3 (projet Wasla) :</b>", "جواب نموذجي 5/5 للسؤال 3 (مشروع وصلة):"]),
        TB([["BMC Block (1 pt each)", "Bloc BMC (1 pt chacun)", "الخانة (1 نقطة)"], ["1-line model answer", "Réponse modèle en 1 ligne", "جواب نموذجي في سطر واحد"]], [
          [["Segments", "Segments", "الفئات"], ["End users: 418 isolated rural households (Kasserine); Payers: municipalities, Ministry of ICT, donors.", "Usagers : 418 foyers ruraux isolés (Kasserine) ; Payeurs : communes, Ministère TIC, bailleurs.", "المستعملين: 418 عائلة ريفية بالقصرين؛ المموّلين: البلديات ووزارة التكنولوجيا."]],
          [["Value Proposition", "Proposition de valeur", "مقترح القيمة"], ["100 % solar LoRa emergency alert with 5 s 'RECU' confirmation during power/4G blackouts, 0 DT/family.", "Alerte SOS solaire LoRa confirmée en 5 s sans STEG ni 4G, gratuite pour les familles.", "إنذار طوارئ شمسي يتأكّد في 5 ثواني بلا ضوّ وبلا شبكة ومجّاني للعائلات."]],
          [["Stakeholders", "Parties prenantes", "الأطراف المعنية"], ["Khamouda/Lahouidjbet municipalities, Bou Deryes clinic (CSB), Civil Protection, college, INSAT, ANF.", "Communes, CSB Bou Deryes, Protection civile, collège, INSAT, ANF/CERT.", "البلديات، المستوصف، الحماية المدنية، المعهد، والوكالة الوطنية للتردّدات."]],
          [["Revenues", "Revenus", "المداخيل"], ["B2G municipal deployment + annual maintenance contracts; Ministry of ICT white-zone fund & GIZ/UNDP grants.", "Contrats B2G communaux (déploiement + maintenance annuelle) et fonds zones blanches / GIZ.", "عقود " + Bd("B2G") + " مع البلديات وصندوق المناطق البيضاء ومنح دولية."]],
          [["Costs (top 3)", "Coûts (top 3)", "أهمّ 3 تكاليف"], ["1. Hardware (relays, gateways, SOS terminals) 2. Installation & transport 3. Local youth maintenance & batteries.", "1. Matériel électronique/solaire 2. Pose et transport 3. Maintenance locale et batteries.", "1. العتاد الإلكتروني والشمسي 2. التركيب والنقل 3. الصيانة المحلّية والبطّاريات."]]
        ], ["Model Q3 answer (5/5 pts)", "Réponse modèle Q3 (5/5 pts)", "جواب نموذجي للسؤال 3"]),
        P(["<b>Model 3/3 answer for Q4 (Wasla BOM — Slide A17/A18):</b>", "<b>Réponse modèle 3/3 pour Q4 (chiffrage Wasla) :</b>", "جواب نموذجي 3/3 للسؤال 4 (مكوّنات وصلة):"]),
        {
 "t": "table",
 "head": [
  {
   "en": "#",
   "fr": "#"
  },
  {
   "en": "Component",
   "fr": "Composant"
  },
  {
   "en": "Supplier",
   "fr": "Fournisseur"
  },
  {
   "en": "Unit price",
   "fr": "Prix unitaire"
  },
  {
   "en": "Project reference",
   "fr": "Référence projet"
  }
 ],
 "rows": [
  [
   {
    "en": "1",
    "fr": "1"
   },
   {
    "en": "Complete solar relay (RAK4631 board: nRF52840 + SX1262, 2 W panel, LiFePO4 6 Ah)",
    "fr": "Relais solaire complet (carte RAK4631 : nRF52840 + SX1262, panneau 2 W, LiFePO4 6 Ah)"
   },
   {
    "en": "RAKwireless for the board",
    "fr": "RAKwireless pour la carte"
   },
   {
    "en": "428 DT",
    "fr": "428 DT"
   },
   {
    "en": "Yes",
    "fr": "Oui"
   }
  ],
  [
   {
    "en": "2",
    "fr": "2"
   },
   {
    "en": "SOS beeper (3 buttons, LED, buzzer, Li-ion 18650 battery)",
    "fr": "Bip SOS (3 boutons, LED, buzzer, batterie Li-ion 18650)"
   },
   {
    "en": "Openelab or RAKwireless",
    "fr": "Openelab ou RAKwireless"
   },
   {
    "en": "184 DT",
    "fr": "184 DT"
   },
   {
    "en": "Yes",
    "fr": "Oui"
   }
  ]
 ],
 "caption": {
  "en": "Prices written in the report (estimates, November 2026). The report gives the price of each complete unit, not of each part.",
  "fr": "Prix écrits dans le rapport (estimations, novembre 2026). Le rapport donne le prix de chaque ensemble complet, pas de chaque pièce."
 }
},
      {
 "t": "p",
 "text": {
  "en": "<b>Source:</b> Q3: <i>Groupe1_ProjetDT_RT5.pdf, page 8, 10 and 33</i>, blocks of the canvas: <i>DESIGN THINKING_INSAT2026, slide 28</i>. Q4: <i>Groupe1_ProjetDT_RT5.pdf, page 34</i> (unit costs and suppliers), <i>Groupe1_ProjetDT_RT5.pdf, page 35 and 38</i> (parts). The report lists its suppliers together, without saying which one sells which unit: the split between the two lines is our assumption. Bring the exact price of two parts of your own project.",
  "fr": "<b>Source :</b> Q3 : <i>Groupe1_ProjetDT_RT5.pdf, page 8, 10 et 33</i>, blocs du canevas : <i>DESIGN THINKING_INSAT2026, slide 28</i>. Q4 : <i>Groupe1_ProjetDT_RT5.pdf, page 34</i> (coûts unitaires et fournisseurs), <i>Groupe1_ProjetDT_RT5.pdf, page 35 et 38</i> (pièces). Le rapport cite ses fournisseurs ensemble, sans dire lequel vend quoi : la répartition entre les deux lignes est notre hypothèse. Venez avec le prix exact de deux pièces de votre propre projet."
 }
}
      ]
    })
  ]);
})();
