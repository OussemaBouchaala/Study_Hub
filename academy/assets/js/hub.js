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

  function renderIndex(host, A) {
    var el = A.el;
    var h1 = el("h1"); h1.textContent = T("home_title"); host.appendChild(h1);
    host.appendChild(el("p", { "class": "page-sub" }, T("home_sub")));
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

  function run() {
    var A = window.SHAcademy; var host = document.getElementById("hub"); if (!host) return;
    var kind = A.hub;
    host.innerHTML = "";
    ({ index: renderIndex, map: renderMap, glossary: renderGlossary, cheat: renderCheat, credits: renderCredits }[kind] || renderIndex)(host, A);
    A.bindGloss(host); A.observeReveal(host);
  }
  window.addEventListener("academyready", run);
  window.addEventListener("localechange", function () { setTimeout(run, 0); });
})();
