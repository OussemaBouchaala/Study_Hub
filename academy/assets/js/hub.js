/* Hub pages: index (subjects in exam order), curriculum map (searchable), glossary, cheat sheet, credits.
   Re-render on "localechange". */
(function () {
  "use strict";
  var I = window.SHI18n, C = window.SHCurriculum, S = window.SHStore, SRS = window.SHSRS;
  function T(k, v) { return I.t(k, v); }
  function q(name) { return new URLSearchParams(location.search).get(name); }

  function daysLeft(d) { var t = new Date(d + "T08:30:00"); return Math.ceil((t - new Date()) / 86400000); }
  function fmtDate(d) {
    try { return new Date(d + "T12:00:00").toLocaleDateString(I.lang === "aeb" ? "ar-TN-u-nu-latn" : I.lang, { weekday: "long", day: "numeric", month: "long" }); }
    catch (e) { return d; }
  }

  /* Video analysis has its own platform (heavy audio and simulations), so this card is only a link to it. */
  var VISION = {
    url: "https://visioncraft-academy.vercel.app/",
    title: { en: "Video Analysis", fr: "Analyse vidéo", aeb: "تحليل الفيديو" },
    summary: {
      en: "Segmentation, optical flow, tracking, Kalman and FlowNet: 104 lessons, interactive labs, the real January 2026 exam corrected and 120 practice questions.",
      fr: "Segmentation, flot optique, suivi, Kalman et FlowNet : 104 leçons, labos interactifs, le vrai examen de janvier 2026 corrigé et 120 QCM d'entraînement.",
      aeb: "Segmentation، flot optique، suivi، Kalman و FlowNet: 104 دروس، labos تفاعليين، امتحان جانفي 2026 مصلّح و120 QCM للتدريب."
    },
    isNew: { en: "NEW", fr: "NOUVEAU", aeb: "جديد" },
    go: { en: "Opens VisionCraft Academy", fr: "Ouvre VisionCraft Academy", aeb: "يحلّ VisionCraft Academy" }
  };
  function externalCard(A) {
    var el = A.el, a = el("a", { "class": "scard scard-new reveal", href: VISION.url });
    a.style.setProperty("--accent", "#7a4a00");
    var ph = el("div", { "class": "ph" }); ph.style.backgroundColor = "#7a4a00"; ph.style.backgroundImage = "url('" + A.root + "assets/img/photo/analyse_video_card.webp')"; ph.appendChild(el("span", { "class": "new-badge" })).textContent = I.tr(VISION.isNew); a.appendChild(ph);
    var bd = el("div", { "class": "bd" }), b = el("b"); b.innerHTML = I.title(VISION.title); bd.appendChild(b);
    bd.appendChild(el("div", { style: "font-size:.9rem" }, I.tr(VISION.summary)));
    var sm = el("small"); sm.textContent = I.tr(VISION.go) + " ↗"; bd.appendChild(sm);
    a.appendChild(bd); return a;
  }

  function renderIndex(host, A) {
    var el = A.el;
    var h1 = el("h1"); h1.textContent = T("home_title"); var hb = el("div", { "class": "home-brand" }); hb.insertAdjacentHTML("beforeend", A.logo(84)); hb.appendChild(h1); host.appendChild(hb);
    host.appendChild(el("p", { "class": "page-sub" }, T("home_sub")));
    var tr = el("div", { "class": "tint-row" }); tr.appendChild(el("b", null, I.esc(T("tint_choose")))); tr.appendChild(A.tintPicker()); host.appendChild(tr);
    var vl = el("a", { "class": "btn primary home-videos", href: A.href("videos.html") }); vl.textContent = T("videos_home"); var acts = el("div", { "class": "home-actions" }); acts.appendChild(vl); var gl = el("a", { "class": "btn primary home-videos home-game", href: A.href("game.html") }); gl.innerHTML = '<svg viewBox="0 0 64 44" width="52" height="36" aria-hidden="true"><path d="M19 5h26c9 0 14 7 16 18 2 10 1 17-5 18-5 1-8-3-12-9H20c-4 6-7 10-12 9-6-1-7-8-5-18C5 12 10 5 19 5z" fill="#fff"/><path d="M16 13h5v5h5v5h-5v5h-5v-5h-5v-5h5z" fill="#26282e"/><circle cx="47" cy="12.5" r="3.2" fill="#e0a100"/><circle cx="47" cy="25.5" r="3.2" fill="#0a8f5b"/><circle cx="40.5" cy="19" r="3.2" fill="#1f6fd6"/><circle cx="53.5" cy="19" r="3.2" fill="#d32f45"/><path d="M29 13h2.500M33.500 13H36" stroke="#26282e" stroke-width="2.4" stroke-linecap="round"/></svg>'; gl.appendChild(el("span")).textContent = T("game_home"); acts.appendChild(gl); host.appendChild(acts);
    var doneN = Object.keys(S.get("done", {})).length;
    var stats = el("div", { "class": "stats" });
    [[doneN, "stat_done"], [SRS.count(null), "stat_due"], [C.subjects.length, "stat_subjects"]].forEach(function (s) {
      var d = el("div", { "class": "stat" }); d.innerHTML = "<b>" + s[0] + "</b>" + I.esc(T(s[1])); stats.appendChild(d);
    });
    host.appendChild(stats);
    host.appendChild(el("p", { "class": "page-sub", style: "font-size:.85rem;margin-block-start:1rem" }, T("backup_note")));
    var grid = el("div", { "class": "grid-cards", style: "margin-block-start:1.2rem" });
    C.subjects.forEach(function (s) {
      var cur = window.SHProgress.currentPage(s);
      var a = el("a", { "class": "scard reveal", href: A.href(cur ? cur.file : "curriculum.html?s=" + s.id) });
      a.style.setProperty("--accent", s.accent || "#0072B2");
      var ph = el("div", { "class": "ph" });
      if (s.photo) ph.style.backgroundImage = "url('" + A.root + s.photo + "')";
      ph.style.backgroundColor = s.accent || "#0072B2";
      if (s.exam) { var dt = el("span", { "class": "date" }); var n = daysLeft(s.exam); dt.textContent = T("exam_on", { d: fmtDate(s.exam) }) + (n >= 0 ? " | " + T("days_left", { n: n }) : ""); ph.appendChild(dt); }
      a.appendChild(ph);
      var bd = el("div", { "class": "bd" });
      var b = el("b"); b.innerHTML = I.title(s.title); bd.appendChild(b);
      if (s.teacher) { var sm = el("small"); sm.textContent = s.teacher; bd.appendChild(sm); }
      bd.appendChild(el("div", { style: "font-size:.9rem" }, I.tr(s.summary)));
      var p = window.SHProgress.pct(s);
      var mb = el("div", { "class": "mini-bar" }); var mi = el("i"); mi.style.inlineSize = p + "%"; mi.style.background = s.accent; mb.appendChild(mi); bd.appendChild(mb);
      var sm2 = el("small"); sm2.textContent = T("progress_pct", { n: p }) + " | " + T("pages_n", { n: s.sequence.length }); bd.appendChild(sm2);
      a.appendChild(bd); grid.appendChild(a);
    });
    grid.appendChild(externalCard(A));
    host.appendChild(grid);
  }

  function renderMap(host, A) {
    var el = A.el;
    var list = q("s") ? [C.get(q("s"))].filter(Boolean) : C.subjects;
    var h1 = el("h1"); h1.textContent = T("map_title"); host.appendChild(h1);
    var inp = el("input", { "class": "search", type: "search", placeholder: T("search"), "aria-label": T("search") }); host.appendChild(inp);
    var box = el("div"); host.appendChild(box);
    function draw() {
      var needle = inp.value.trim().toLowerCase();
      box.innerHTML = "";
      list.forEach(function (s) {
        var h2 = el("h2"); h2.innerHTML = I.title(s.title); h2.style.setProperty("border-color", s.accent); box.appendChild(h2);
        var rl = el("a", { "class": "btn ghost", href: A.href("resources.html?s=" + s.id) }); rl.textContent = I.tr(RES.title); box.appendChild(rl);
        s.modules.forEach(function (m) {
          var rows = m.pages.filter(function (p) { if (!needle) return true; return [p.title.en, p.title.fr, p.title.aeb].join(" ").toLowerCase().indexOf(needle) >= 0; });
          if (!rows.length) return;
          var h3 = el("h3"); h3.innerHTML = I.esc(m.id.toUpperCase()) + " | " + I.title(m.title); box.appendChild(h3);
          var ol = el("ol", { "class": "card", style: "list-style:none;padding:.4rem" });
          rows.forEach(function (p) {
            var st = window.SHProgress.statusOf(s, p);
            var li = el("li", { style: "display:flex;gap:.6rem;align-items:baseline;padding:.35rem .4rem" });
            var bd = el("span", { "class": "badge " + st }); bd.textContent = T("status_" + st); li.appendChild(bd);
            var ty = el("span", { "class": "badge type" }); ty.textContent = T("type_" + p.type); li.appendChild(ty);
            var a = el("a", { href: A.href(p.file) }); a.innerHTML = I.title(p.title); li.appendChild(a);
            ol.appendChild(li);
          });
          box.appendChild(ol);
        });
      });
    }
    inp.addEventListener("input", draw); draw();
  }

  function renderGlossary(host, A) {
    var el = A.el;
    var h1 = el("h1"); h1.textContent = T("glossary_title"); host.appendChild(h1);
    var inp = el("input", { "class": "search", type: "search", placeholder: T("search"), "aria-label": T("search") }); host.appendChild(inp);
    var box = el("div"); host.appendChild(box);
    var sid = q("s");
    function draw() {
      var needle = inp.value.trim().toLowerCase(); box.innerHTML = "";
      C.subjects.filter(function (s) { return !sid || s.id === sid; }).forEach(function (s) {
        var g = (window.SHGlossary || {})[s.id]; if (!g) return;
        var keys = Object.keys(g).sort(function (a, b) { return I.tr(g[a].term).localeCompare(I.tr(g[b].term)); });
        var dl = el("dl", { "class": "card" }); var any = false;
        keys.forEach(function (k) {
          var e = g[k]; var txt = (I.tr(e.term) + " " + (e.term.en || "") + " " + I.tr(e.def)).toLowerCase();
          if (needle && txt.indexOf(needle) < 0) return; any = true;
          var dt = el("dt", { style: "font-weight:800;margin-block-start:.7rem", id: "g-" + k }); dt.innerHTML = I.title(e.term); dl.appendChild(dt);
          dl.appendChild(el("dd", { style: "margin-inline-start:0" }, I.tr(e.def)));
        });
        if (any) { var h2 = el("h2"); h2.innerHTML = I.title(s.title); box.appendChild(h2); box.appendChild(dl); }
      });
    }
    inp.addEventListener("input", draw); draw();
  }

  function renderCheat(host, A) {
    var el = A.el;
    var h1 = el("h1"); h1.textContent = T("cheatsheet_title"); host.appendChild(h1);
    var sid = q("s");
    C.subjects.filter(function (s) { return !sid || s.id === sid; }).forEach(function (s) {
      var c = (window.SHCheat || {})[s.id]; if (!c) return;
      var h2 = el("h2"); h2.innerHTML = I.title(s.title); host.appendChild(h2);
      (c || []).forEach(function (b, i) { host.appendChild(A.renderBlock(b, "c" + s.id + i)); });
    });
    A.observeReveal(host);
  }

  function renderCredits(host, A) {
    var el = A.el;
    var h1 = el("h1"); h1.textContent = T("credits_title"); host.appendChild(h1);
    var list = window.SHCredits || [];
    var t = { t: "table", head: [{ en: "Image", fr: "Image", aeb: "التصويرة" }, { en: "Author / source", fr: "Auteur / source", aeb: "الصاحب / المصدر" }, { en: "Licence", fr: "Licence", aeb: "الرخصة" }],
      rows: list.map(function (c) { return [c.file, c.author + (c.url ? " | " + c.url : ""), c.license]; }) };
    host.appendChild(A.renderBlock(t, "cr"));
  }

  /* Every explanation video in one place, open without unlocking the lessons. */
  function renderVideos(host, A) {
    var el = A.el, all = window.SHVideos || [], q = new URLSearchParams(location.search), want = q.get("s"), node = null;
    var h1 = el("h1"); h1.textContent = T("nav_videos"); host.appendChild(h1);
    host.appendChild(el("p", { "class": "page-sub" }, I.esc(T("videos_sub"))));
    var chips = el("div", { "class": "vid-chips" }); host.appendChild(chips);
    var stage = el("div", { "class": "vid-stage" }); host.appendChild(stage);
    var grid = el("div", { "class": "grid-cards" }); host.appendChild(grid);
    function show(i, start) {
      var v = all[i], p = C.page(v.key); A.stopVoice(); stage.innerHTML = "";
      node = A.renderBlock({ t: "scene", video: true, title: v.title, frames: v.frames, page: v.key }, "vid" + i); node.classList.remove("reveal"); node.querySelectorAll(".reveal").forEach(function (n) { n.classList.remove("reveal"); }); stage.appendChild(node);
      if (p) { var a = el("a", { href: A.href(p.file) }); a.innerHTML = I.esc(T("videos_lesson")) + ": " + I.title(p.title); stage.appendChild(el("p", { "class": "page-sub" })).appendChild(a); }
      grid.querySelectorAll(".vid-card").forEach(function (c) { c.setAttribute("aria-current", c.getAttribute("data-i") === String(i) ? "true" : "false"); });
      if (start) { stage.scrollIntoView({ block: "start" }); node.querySelector(".btn.primary").click(); }
    }
    function thumb(v) {
      var s = I.tr(v.frames[Math.floor(v.frames.length / 2)].svg || ""); if (s.indexOf("xmlns=") < 0) s = s.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
      return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);
    }
    function list(sid) {
      chips.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-s") === (sid || "") ? "true" : "false"); });
      grid.innerHTML = "";
      all.forEach(function (v, i) {
        var s = C.get(v.key.split(".")[0]); if (!s || (sid && s.id !== sid)) return;
        var c = el("button", { "class": "vid-card", type: "button", "data-i": String(i) });
        c.appendChild(el("img", { src: thumb(v), alt: "", loading: "lazy" }));
        var b = el("b"); b.innerHTML = I.title(v.title); c.appendChild(b);
        var sm = el("small"); sm.innerHTML = I.title(s.title); c.appendChild(sm);
        c.addEventListener("click", function () { show(i, true); }); grid.appendChild(c);
      });
    }
    var ids = []; all.forEach(function (v) { var s = v.key.split(".")[0]; if (ids.indexOf(s) < 0) ids.push(s); });
    [""].concat(ids).forEach(function (id) {
      var b = el("button", { "class": "btn", type: "button", "data-s": id }); b.innerHTML = id ? I.title(C.get(id).title) : I.esc(T("videos_all") + " (" + all.length + ")");
      b.addEventListener("click", function () { list(id); }); chips.appendChild(b);
    });
    if (ids.indexOf(want) < 0) want = "";
    list(want); var first = grid.querySelector(".vid-card"); if (first) show(Number(first.getAttribute("data-i")), false);
  }

  /* Source documents of a subject: files, exams and web pages the lessons were written from, with the pages that use each one. */
  var RES = {
    title: { en: "Sources and course files", fr: "Sources et fichiers du cours", aeb: "المصادر وملفّات الدروس" },
    sub: { en: "Where the information comes from. Open a file to read its pages, or follow the links to the lessons that use it.", fr: "D'où viennent les informations. Ouvrez un fichier pour lire ses pages, ou suivez les liens vers les leçons qui l'utilisent.", aeb: "منين جات المعلومات. حلّ ملفّ باش تقرا صفحاتو، ولّا تبّع الروابط للدروس اللي تستعملو." },
    choose: { en: "Choose a subject.", fr: "Choisissez une matière.", aeb: "اختار مادّة." },
    course: { en: "Course files", fr: "Supports de cours", aeb: "ملفّات الدروس" },
    td: { en: "Exercise and lab sheets", fr: "TD, TP et corrections", aeb: "التمارين والأشغال التطبيقية" },
    student: { en: "Student summaries and reports (not from the teacher)", fr: "Résumés et comptes rendus d'étudiants (pas de l'enseignant)", aeb: "ملخّصات وتقارير متاع طلبة (موش من عند الأستاذ)" },
    official: { en: "Official documents", fr: "Documents officiels", aeb: "وثائق رسمية" },
    exams: { en: "Exams and exercise sheets solved here", fr: "Examens et sujets résolus ici", aeb: "الامتحانات والتمارين المحلولة هنا" },
    origex: { en: "Original exam files", fr: "Fichiers originaux des examens", aeb: "ملفّات الامتحانات الأصلية" },
    web: { en: "Web pages used", fr: "Pages web utilisées", aeb: "صفحات الواب المستعملة" },
    pages: { en: "pages", fr: "pages", aeb: "صفحات" },
    used: { en: "Used in", fr: "Utilisé dans", aeb: "مستعمل في" },
    unused: { en: "Read for context, not quoted in a lesson.", fr: "Lu pour le contexte, pas cité dans une leçon.", aeb: "تقرا للسياق، ما هوش مذكور في درس." },
    open: { en: "Open the original file", fr: "Ouvrir le fichier original", aeb: "حلّ الملفّ الأصلي" }
  };
  function renderResources(host, A) {
    var el = A.el, R = window.SHResources || {}, F = window.SHFiles || {}, sid = q("s"), s = C.get(sid);
    var h1 = el("h1"); h1.innerHTML = I.title(RES.title); host.appendChild(h1);
    if (!s) {
      host.appendChild(el("p", { "class": "page-sub" }, I.tr(RES.choose)));
      var ul = el("ul", { "class": "card res-list" });
      C.subjects.forEach(function (x) { var li = el("li"), a = el("a", { href: A.href("resources.html?s=" + x.id) }); a.innerHTML = I.title(x.title); li.appendChild(a); ul.appendChild(li); });
      host.appendChild(ul); return;
    }
    var h = el("p", { "class": "page-sub" }); h.innerHTML = "<b>" + I.title(s.title) + "</b>"; host.appendChild(h);
    host.appendChild(el("p", { "class": "page-sub" }, I.tr(RES.sub)));
    var r = R[sid]; if (!r) return;
    function usedIn(keys) {
      var p = el("p", { "class": "res-used" });
      if (!keys.length) { p.textContent = I.tr(RES.unused); return p; }
      p.appendChild(document.createTextNode(I.tr(RES.used) + ": "));
      keys.forEach(function (k, i) {
        var pg = C.page(k); if (!pg) return; if (i) p.appendChild(document.createTextNode(" | "));
        var a = el("a", { href: A.href(pg.file) }); a.innerHTML = I.esc(pg.module.toUpperCase()) + " " + I.sanitizeHtml(I.tr(pg.title)); p.appendChild(a);
      });
      return p;
    }
    ["course", "td", "official", "student"].forEach(function (kind) {
      var fs = r.files.filter(function (f) { return f.kind === kind; }), more = (r.more || []).filter(function (m) { return m.kind === kind; });
      if (!fs.length && !more.length) return;
      var h2 = el("h2"); h2.innerHTML = I.title(RES[kind]); host.appendChild(h2);
      fs.forEach(function (f) {
        var d = el("details", { "class": "card res-file" }), sm = el("summary"), n = el("bdi", { dir: "ltr" }); n.textContent = f.name; sm.appendChild(n);
        var c = el("small"); c.textContent = " " + f.pages + " " + I.tr(RES.pages); sm.appendChild(c); d.appendChild(sm);
        var orig = F[sid + "/" + f.code]; if (orig) { var o = el("a", { "class": "btn ghost", href: A.root + orig, target: "_blank", rel: "noopener" }); o.textContent = I.tr(RES.open); d.appendChild(o); }
        d.appendChild(usedIn(f.used));
        d.addEventListener("toggle", function () {
          if (!d.open || d.getAttribute("data-filled")) return; d.setAttribute("data-filled", "1");
          var g = el("div", { "class": "res-pages" }), dir = A.root + (f.dir || "assets/img/cours/" + sid + "/" + f.code) + "/";
          f.imgs.forEach(function (im) { g.appendChild(el("img", { src: dir + im + ".webp", loading: "lazy", alt: f.name + " " + im })); }); d.appendChild(g);
        });
        host.appendChild(d);
      });
      more.forEach(function (m) { var p = el("p", { "class": "card" }), a = el("a", { href: m.url, target: "_blank", rel: "noopener" }); a.textContent = m.name; p.appendChild(a); host.appendChild(p); });
    });
    var ex = ((F._exams || {})[sid] || []).concat(F._common || []);
    if (ex.length) {
      var hx = el("h2"); hx.innerHTML = I.title(RES.origex); host.appendChild(hx);
      var ux = el("ul", { "class": "card res-list" });
      ex.forEach(function (e) { var li = el("li"), a = el("a", { href: A.root + e[1], target: "_blank", rel: "noopener", dir: "ltr" }); a.textContent = e[0]; li.appendChild(a); ux.appendChild(li); });
      host.appendChild(ux);
    }
    [["exams", r.exams], ["web", r.web]].forEach(function (x) {
      if (!x[1].length) return;
      var h2 = el("h2"); h2.innerHTML = I.title(RES[x[0]]); host.appendChild(h2);
      x[1].forEach(function (e) {
        var c = el("div", { "class": "card res-file" }), n = el(x[0] === "web" ? "a" : "b", x[0] === "web" ? { href: e.name, target: "_blank", rel: "noopener", dir: "ltr" } : { dir: "ltr" }); n.textContent = e.name; c.appendChild(n);
        c.appendChild(usedIn(e.used)); host.appendChild(c);
      });
    });
  }

  function run() {
    var A = window.SHAcademy; var host = document.getElementById("hub"); if (!host) return;
    var kind = A.hub;
    host.innerHTML = "";
    ({ index: renderIndex, map: renderMap, glossary: renderGlossary, cheat: renderCheat, credits: renderCredits, resources: renderResources, videos: renderVideos, game: window.SHGame && window.SHGame.render }[kind] || renderIndex)(host, A);
    A.bindGloss(host); A.observeReveal(host);
  }
  window.addEventListener("academyready", run);
  window.addEventListener("localechange", function () { setTimeout(run, 0); });
})();
