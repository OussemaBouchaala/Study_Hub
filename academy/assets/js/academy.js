/* Study Hub Academy runtime: chrome (topbar, sidebar, breadcrumbs, pager), guided lock, block renderer,
   quizzes, step scenes, lightbox, glossary popovers, flashcards, daily review, preferences.
   Works from file:// with classic scripts only. */
(function () {
  "use strict";
  var S = window.SHStore, I = window.SHI18n, C = window.SHCurriculum, SRS = window.SHSRS;
  var body = document.body;
  var ROOT = body.getAttribute("data-root") || "";
  var PAGE_KEY = body.getAttribute("data-page") || "";
  var HUB = body.getAttribute("data-hub") || "";
  var page = PAGE_KEY ? C.page(PAGE_KEY) : null;
  var subjectId = page ? page.subject : (new URLSearchParams(location.search).get("s") || "");
  var subject = subjectId ? C.get(subjectId) : null;
  var state = { quiz: {}, scenes: {}, simNodes: {} };

  /* ---------- preferences ---------- */
  var root = document.documentElement;
  /* light theme colour: "auto" goes round the six colours, 10 seconds each. It follows the clock, so it carries on from page to page. */
  var TINTS = ["green", "teal", "sky", "purple", "pink", "orange"], TINT_MS = 10000;
  function applyTint() {
    var t = S.get("tint", "auto");
    root.setAttribute("data-tint", t === "auto" ? TINTS[Math.floor(Date.now() / TINT_MS) % TINTS.length] : t);
  }
  setTimeout(function () { root.classList.add("tint-fade"); }, 300);
  (function tick() { setTimeout(function () { if (!document.hidden) applyTint(); tick(); }, TINT_MS - Date.now() % TINT_MS + 20); })();
  document.addEventListener("visibilitychange", function () { if (!document.hidden) applyTint(); });
  /* the colour choice: one "changing colours" button and one round button per colour (top bar and home page) */
  function tintPicker() {
    var g = el("div", { "class": "tints", role: "group", "aria-label": T("tint_choose") });
    ["auto"].concat(TINTS).forEach(function (t) {
      var b = el("button", { "class": "tint tint-" + t, type: "button", "data-t": t, title: T("tint_" + t), "aria-label": T("tint_" + t) });
      if (t === "auto") b.textContent = T("tint_auto");
      b.addEventListener("click", function () { S.set("tint", t); applyTint(); markTint(); });
      g.appendChild(b);
    });
    markTint(g); return g;
  }
  function markTint(scope) {
    var cur = S.get("tint", "auto");
    (scope || document).querySelectorAll(".tint").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-t") === cur ? "true" : "false"); });
  }
  function logo(size) {
    return '<svg class="logo" viewBox="0 0 512 512" width="' + size + '" height="' + size + '" aria-hidden="true"><defs><linearGradient id="lg' + size + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--deco)"/><stop offset="1" style="stop-color:var(--b2)"/></linearGradient></defs><rect width="512" height="512" rx="112" fill="url(#lg' + size + ')"/><path fill="#fff" d="M247 424C205 394 146 386 88 396V270C146 260 205 268 247 298Z"/><path style="fill:var(--soft)" d="M265 424C307 394 366 386 424 396V270C366 260 307 268 265 298Z"/><path style="fill:var(--soft)" d="M172 172V222C196 252 316 252 340 222V172L256 208Z"/><path fill="#fff" d="M256 76L424 146L256 216L88 146Z"/><path fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" d="M412 152V214"/><circle cx="412" cy="226" r="15" fill="#fff"/></svg>';
  }
  function applyPrefs() {
    applyTint();
    root.setAttribute("data-theme", S.get("theme", "light"));
    root.setAttribute("data-font", S.get("font", "baloo"));
    root.setAttribute("data-bold", S.get("bold", 0) ? "1" : "0");
    root.style.setProperty("--fs", S.get("fs", 17) + "px");
    if (S.get("theme", "light") === "light") root.style.removeProperty("--accent"); /* the light theme has one colour, set in the CSS */
    else if (subject && subject.accent) root.style.setProperty("--accent", subject.accent); else root.style.removeProperty("--accent");
    fitBar();
  }
  /* the top bar folds its controls behind the settings button as soon as they no longer fit (zoom, big text, narrow window) */
  function fitBar() {
    var tb = document.querySelector(".topbar"); if (!tb) return;
    tb.classList.remove("compact");
    if (tb.scrollWidth > tb.clientWidth + 1) tb.classList.add("compact");
  }
  window.addEventListener("resize", fitBar);
  /* change the text size and keep the paragraph being read at the same place */
  function setFs(v, x, y) {
    v = Math.max(13, Math.min(26, v)); if (v === S.get("fs", 17)) return;
    var a = document.elementFromPoint(x == null ? innerWidth / 2 : x, y == null ? innerHeight / 3 : y), t = a && a.closest("main") ? a.getBoundingClientRect().top : null;
    S.set("fs", v); applyPrefs();
    if (t != null) window.scrollBy(0, a.getBoundingClientRect().top - t);
  }
  /* A touchpad pinch only magnifies: lines then run off the screen. Over text, it changes the text size instead, so lines
     wrap again. Pictures keep the normal pinch, and Ctrl + wheel or Ctrl + plus keep the browser zoom (which wraps by itself). */
  var ctrlHeld = false, pinch = 0;
  window.addEventListener("keydown", function (e) { if (e.key === "Control") ctrlHeld = true; });
  window.addEventListener("keyup", function (e) { if (e.key === "Control") ctrlHeld = false; });
  window.addEventListener("blur", function () { ctrlHeld = false; });
  window.addEventListener("wheel", function (e) {
    if (!e.ctrlKey || ctrlHeld || (window.visualViewport && visualViewport.scale > 1.01)) return;
    if (e.target.closest && e.target.closest("img, svg, canvas, video, .overlay")) return;
    e.preventDefault(); pinch += e.deltaY;
    if (Math.abs(pinch) >= 12) { setFs(S.get("fs", 17) + (pinch < 0 ? 1 : -1), e.clientX, e.clientY); pinch = 0; }
  }, { passive: false });
  applyPrefs();

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") e.className = attrs[k]; else if (k === "text") e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]);
    });
    if (html != null) I.html(e, html);
    return e;
  }
  function href(path) { return I.withLang(ROOT + path); }
  function T(k, v) { return I.t(k, v); }

  /* ---------- progress ---------- */
  function done() { return S.get("done", {}); }
  function isDone(key) { return !!done()[key]; }
  function markDone(key) { S.update("done", {}, function (d) { d[key] = Date.now(); return d; }); }
  function idxOf(s, key) { for (var i = 0; i < s.sequence.length; i++) if (s.sequence[i].key === key) return i; return -1; }
  function statusOf(s, p) {
    if (isDone(p.key)) return "done";
    var i = idxOf(s, p.key);
    if (i === 0 || isDone(s.sequence[i - 1].key)) return "current";
    return "locked";
  }
  function currentPage(s) {
    for (var i = 0; i < s.sequence.length; i++) if (!isDone(s.sequence[i].key)) return s.sequence[i];
    return s.sequence[s.sequence.length - 1];
  }
  function pct(s) { var d = 0; s.sequence.forEach(function (p) { if (isDone(p.key)) d++; }); return s.sequence.length ? Math.round(100 * d / s.sequence.length) : 0; }
  window.SHProgress = { statusOf: statusOf, currentPage: currentPage, pct: pct, isDone: isDone };

  function badge(status) {
    var b = el("span", { "class": "badge " + status });
    b.textContent = T("status_" + status);
    return b;
  }

  /* ---------- top bar ---------- */
  function buildTopbar() {
    var tb = el("header", { "class": "topbar", role: "banner" });
    var menu = el("button", { "class": "btn menu-btn", type: "button", "aria-label": T("menu") }); menu.textContent = T("menu");
    menu.addEventListener("click", function () { var sb = document.querySelector(".sidebar"); if (sb) sb.classList.toggle("open"); });
    tb.appendChild(menu);
    var brand = el("a", { "class": "brand", href: href("index.html") }); brand.innerHTML = logo(36) + 'Study Hub <span>Academy</span>';
    tb.appendChild(brand);
    tb.appendChild(el("div", { "class": "spacer" }));

    var prefs = el("div", { "class": "prefs", id: "prefs" });
    function sel(id, label, options, value, onchange) {
      var s = el("select", { "class": "btn", id: id, "aria-label": label });
      options.forEach(function (o) { var op = el("option", { value: o[0] }); op.textContent = o[1]; if (o[0] === value) op.selected = true; s.appendChild(op); });
      s.addEventListener("change", function () { onchange(s.value); });
      prefs.appendChild(s); return s;
    }
    sel("sel-lang", T("language"), [["en", "English"], ["fr", "Français"], ["aeb", "تونسي"]], I.lang, function (v) { I.setLang(v); });
    sel("sel-theme", T("theme"), [["light", T("theme_light")], ["dark", T("theme_dark")], ["parchment", T("theme_parchment")]], S.get("theme", "light"),
      function (v) { S.set("theme", v); applyPrefs(); });
    sel("sel-font", T("font"), [["baloo", "Baloo Bhaijaan 2"], ["serif", "Source Serif"], ["sans", "Inter"], ["atkinson", "Atkinson Hyperlegible"], ["plex", "IBM Plex Sans Arabic"], ["readex", "Readex Pro"], ["cairo", "Cairo"], ["noto", "Noto Sans Arabic"], ["amiri", "Amiri"]],
      S.get("font", "baloo"), function (v) { S.set("font", v); applyPrefs(); });
    function btn(label, aria, fn) { var b = el("button", { "class": "btn", type: "button", "aria-label": aria }); b.textContent = label; b.addEventListener("click", fn); prefs.appendChild(b); return b; }
    btn("A-", T("smaller"), function () { setFs(S.get("fs", 17) - 1); });
    btn("A+", T("larger"), function () { setFs(S.get("fs", 17) + 1); });
    var bold = btn(T("bold"), T("bold"), function () { S.set("bold", S.get("bold", 0) ? 0 : 1); applyPrefs(); bold.setAttribute("aria-pressed", S.get("bold", 0) ? "true" : "false"); });
    bold.setAttribute("aria-pressed", S.get("bold", 0) ? "true" : "false");
    var rev = btn(T("review") + " (" + SRS.count(subjectId || null) + ")", T("review"), openReview); rev.id = "btn-review"; rev.classList.add("strong");
    btn(T("export"), T("export"), function () { S.exportJSON(); });
    var file = el("input", { type: "file", accept: "application/json", "class": "sr-only", id: "imp-file" });
    file.addEventListener("change", function () { if (file.files[0]) S.importJSON(file.files[0], function (e) { alert(e ? T("import_bad") : T("import_ok")); if (!e) location.reload(); }); });
    prefs.appendChild(file);
    btn(T("import"), T("import"), function () { file.click(); });
    tb.appendChild(prefs);
    var tw = el("div", { "class": "tint-menu" });
    var tbn = el("button", { "class": "btn tint-btn", type: "button", "aria-expanded": "false", "aria-label": T("tint_choose") }); tbn.innerHTML = '<i class="tint-dot"></i><span>' + I.esc(T("tint")) + "</span>";
    var pop = el("div", { "class": "tint-pop" }); pop.appendChild(el("b", null, I.esc(T("tint_choose")))); pop.appendChild(tintPicker());
    function openTint(v) { tw.classList.toggle("open", v); tbn.setAttribute("aria-expanded", v ? "true" : "false"); }
    tbn.addEventListener("click", function () { openTint(!tw.classList.contains("open")); });
    tb.addEventListener("keydown", function (e) { if (e.key === "Escape" && tw.classList.contains("open")) { openTint(false); tbn.focus(); } });
    document.addEventListener("click", function (e) { if (!tw.contains(e.target)) openTint(false); });
    tw.appendChild(tbn); tw.appendChild(pop); tb.appendChild(tw);
    var pt = el("button", { "class": "btn prefs-toggle", type: "button", "aria-controls": "prefs", "aria-expanded": "false" }); pt.textContent = T("settings");
    pt.addEventListener("click", function () { prefs.classList.toggle("open"); pt.setAttribute("aria-expanded", prefs.classList.contains("open") ? "true" : "false"); });
    tb.appendChild(pt);
    return tb;
  }

  /* ---------- sidebar ---------- */
  function buildSidebar() {
    var sb = el("nav", { "class": "sidebar", "aria-label": T("syllabus") });
    if (!subject) {
      var h = el("div", { "class": "subj-head" }); h.innerHTML = "<b>" + I.esc(T("subjects")) + "</b>"; sb.appendChild(h);
      var ol = el("ol");
      C.subjects.forEach(function (s) {
        var li = el("li"); var a = el("a", { href: href("curriculum.html?s=" + s.id) }); a.innerHTML = I.title(s.title);
        li.appendChild(a); ol.appendChild(li);
      });
      sb.appendChild(ol);
      [["index.html", "nav_home"], ["glossary.html", "nav_glossary"], ["cheatsheet.html", "nav_cheatsheet"], ["resources.html", "nav_resources"], ["videos.html", "nav_videos"], ["game.html", "nav_game"], ["credits.html", "nav_credits"]].forEach(function (x) {
        var a = el("a", { href: href(x[0]), "class": "btn ghost", style: "margin:.2rem" }); a.textContent = T(x[1]); sb.appendChild(a);
      });
      return sb;
    }
    var head = el("div", { "class": "subj-head" });
    var hb = el("b"); hb.innerHTML = I.title(subject.title); head.appendChild(hb);
    var small = el("small"); small.textContent = T("progress_pct", { n: pct(subject) }); head.appendChild(small);
    var bar = el("div", { "class": "mini-bar" }); var bi = el("i"); bi.style.inlineSize = pct(subject) + "%"; bar.appendChild(bi); head.appendChild(bar);
    var links = el("div", { style: "display:flex;flex-wrap:wrap;gap:.3rem;margin-block-start:.6rem" });
    [["curriculum.html?s=" + subject.id, "nav_map"], ["glossary.html?s=" + subject.id, "nav_glossary"], ["cheatsheet.html?s=" + subject.id, "nav_cheatsheet"], ["resources.html?s=" + subject.id, "nav_resources"], ["videos.html?s=" + subject.id, "nav_videos"]].forEach(function (x) {
      if (x[1] === "nav_videos" && ["normes", "ethical", "cyberops"].indexOf(subject.id) >= 0) return; /* no videos for the security subjects */
      var a = el("a", { href: href(x[0]), "class": "btn ghost" }); a.textContent = T(x[1]); links.appendChild(a);
    });
    head.appendChild(links);
    sb.appendChild(head);
    subject.modules.forEach(function (m) {
      var det = el("details");
      if (page && page.module === m.id) det.open = true;
      var sum = el("summary"); sum.innerHTML = '<span class="mnum">' + I.esc(m.id.replace("m", "M")) + "</span> <span>" + I.title(m.title) + "</span>";
      det.appendChild(sum);
      var ol = el("ol");
      m.pages.forEach(function (p) {
        var st = statusOf(subject, p);
        var li = el("li");
        var a = el("a", { href: href(p.file) });
        if (st === "locked") a.className = "locked";
        if (page && p.key === page.key) a.setAttribute("aria-current", "page");
        a.appendChild(badge(st));
        var sp = el("span"); sp.innerHTML = I.title(p.title); a.appendChild(sp);
        li.appendChild(a); ol.appendChild(li);
      });
      det.appendChild(ol); sb.appendChild(det);
    });
    return sb;
  }

  /* ---------- lightbox ---------- */
  var lb = null;
  function lightbox(src, cap) {
    if (!lb) {
      lb = el("div", { "class": "overlay", role: "dialog", "aria-modal": "true", "aria-label": T("zoom") });
      var img = el("img", { alt: "" }); var c = el("div", { "class": "lb-cap" });
      var x = el("button", { "class": "btn close", type: "button" }); x.textContent = T("close");
      lb.appendChild(img); lb.appendChild(c); lb.appendChild(x);
      function shut() { lb.classList.remove("open"); if (lb._ret) lb._ret.focus(); }
      x.addEventListener("click", shut);
      lb.addEventListener("click", function (e) { if (e.target === lb) shut(); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && lb.classList.contains("open")) shut(); });
      body.appendChild(lb);
    }
    lb._ret = document.activeElement;
    lb.querySelector("img").src = src;
    I.html(lb.querySelector(".lb-cap"), cap || "");
    lb.classList.add("open");
    lb.querySelector(".close").focus();
  }
  window.SHLightbox = lightbox;

  /* ---------- modal (daily review) ---------- */
  function modal(build) {
    var ov = el("div", { "class": "overlay open", role: "dialog", "aria-modal": "true" });
    var m = el("div", { "class": "modal" }); ov.appendChild(m);
    function shut() { ov.remove(); }
    ov.addEventListener("click", function (e) { if (e.target === ov) shut(); });
    ov.addEventListener("keydown", function (e) { if (e.key === "Escape") shut(); });
    build(m, shut); body.appendChild(ov);
    var f = m.querySelector("button"); if (f) f.focus();
  }
  function openReview() {
    var due = SRS.due(subjectId || null, 20);
    modal(function (m, shut) {
      var h = el("h2"); h.textContent = T("review_title"); m.appendChild(h);
      if (!due.length) { m.appendChild(el("p", null, T("review_empty"))); var c = el("button", { "class": "btn", type: "button" }); c.textContent = T("close"); c.onclick = shut; m.appendChild(c); return; }
      var i = 0;
      var box = el("div"); m.appendChild(box);
      function show() {
        box.innerHTML = "";
        if (i >= due.length) { box.appendChild(el("p", null, T("review_done"))); var c = el("button", { "class": "btn primary", type: "button" }); c.textContent = T("close"); c.onclick = function () { shut(); location.reload(); }; box.appendChild(c); return; }
        var card = due[i];
        box.appendChild(el("p", { "class": "qn" }, T("review_count", { i: i + 1, n: due.length })));
        box.appendChild(el("div", { "class": "card", dir: "ltr" }, I.tr(I.examText(card.front))));
        var ans = el("div", { "class": "card", dir: "ltr", style: "display:none;margin-block-start:.6rem" }, I.tr(I.examText(card.back))); box.appendChild(ans);
        var row = el("div", { "class": "toolbar" }); box.appendChild(row);
        var sh = el("button", { "class": "btn primary", type: "button" }); sh.textContent = T("show_answer"); row.appendChild(sh);
        sh.onclick = function () {
          ans.style.display = "block"; row.innerHTML = "";
          [[0, "grade_again"], [3, "grade_hard"], [4, "grade_good"], [5, "grade_easy"]].forEach(function (g) {
            var b = el("button", { "class": "btn", type: "button" }); b.textContent = T(g[1]);
            b.onclick = function () { SRS.review(card.id, g[0]); i++; show(); }; row.appendChild(b);
          });
          row.querySelector("button").focus();
        };
      }
      show();
    });
  }

  /* ---------- glossary popovers ---------- */
  var gpop = null;
  function glossEntry(key) {
    var g = window.SHGlossary || {};
    if (subjectId && g[subjectId] && g[subjectId][key]) return g[subjectId][key];
    for (var s in g) if (g[s][key]) return g[s][key];
    return null;
  }
  function bindGloss(scope) {
    scope.querySelectorAll("dfn[data-g]").forEach(function (d) {
      if (d._g) return; d._g = 1;
      d.setAttribute("tabindex", "0");
      function open() {
        var e = glossEntry(d.getAttribute("data-g")); if (!e) return;
        if (!gpop) { gpop = el("div", { "class": "gpop", role: "tooltip" }); body.appendChild(gpop); }
        gpop.innerHTML = "<b>" + I.title(e.term) + "</b><br>" + I.sanitizeHtml(I.tr(e.def));
        I.renderMath(gpop);
        var r = d.getBoundingClientRect();
        gpop.style.top = (window.scrollY + r.bottom + 6) + "px";
        gpop.style.left = Math.max(8, Math.min(window.scrollX + r.left, window.scrollX + document.documentElement.clientWidth - 350)) + "px";
        gpop.style.display = "block";
      }
      function close() { if (gpop) gpop.style.display = "none"; }
      d.addEventListener("mouseenter", open); d.addEventListener("focus", open);
      d.addEventListener("mouseleave", close); d.addEventListener("blur", close);
    });
  }

  /* ---------- code highlighting (tiny, safe) ---------- */
  function highlight(code, lang) {
    var kws = "def|return|if|else|elif|for|while|in|import|from|as|class|function|const|let|var|new|public|private|static|void|int|double|float|True|False|None|null|true|false|try|except|catch|throw|lambda|yield|apiVersion|kind|metadata|spec|FROM|RUN|COPY|CMD|EXPOSE|WORKDIR|ENV";
    // one pass over the raw text, so that nothing inside a comment, a string or our own tags is coloured twice
    var re = new RegExp("((?:^|(?<=\\s))#[^\\n]*|(?<!:)\\/\\/[^\\n]*)|(\"[^\"\\n]*\"|'[^'\\n]*')|\\b(" + kws + ")\\b|\\b(\\d+(?:\\.\\d+)?)\\b", "gm");
    var out = "", last = 0, m;
    while ((m = re.exec(code))) {
      out += I.esc(code.slice(last, m.index)) + '<span class="' + (m[1] ? "cm" : m[2] ? "st" : m[3] ? "kw" : "nu") + '">' + I.esc(m[0]) + "</span>";
      last = m.index + m[0].length;
    }
    return out + I.esc(code.slice(last));
  }

  /* ---------- block renderer ---------- */
  var requirements = [];
  function img(src, alt, cap) {
    var i = el("img", { src: ROOT + src, alt: I.tr(alt) || "", loading: "lazy", decoding: "async" });
    i.addEventListener("error", function () {
      var ph = el("div", { "class": "img-pending" }); ph.textContent = (I.tr(alt) || "") + " [" + T("image_pending") + "]";
      if (i.parentNode) i.parentNode.replaceChild(ph, i);
    });
    i.addEventListener("click", function () { lightbox(ROOT + src, cap || I.tr(alt)); });
    i.setAttribute("tabindex", "0");
    i.addEventListener("keydown", function (e) { if (e.key === "Enter") lightbox(ROOT + src, cap || I.tr(alt)); });
    return i;
  }
  function figure(b, kind) {
    var f = el("figure", { "class": "fig" + (kind === "slide" ? " slide" : "") });
    if (kind === "slide") { var tag = el("div", { "class": "tag" }); tag.textContent = T("from_course"); f.appendChild(tag); }
    var cap = I.tr(b.caption);
    var ref = b.ref ? I.tr(b.ref) : (b.credit ? I.tr(b.credit) : "");
    f.appendChild(img(b.src, b.alt || b.caption, (ref ? "<b>" + I.esc(ref) + "</b> " : "") + cap));
    if (cap || ref) {
      var fc = el("figcaption");
      var c1 = el("span", null, cap); fc.appendChild(c1);
      if (ref) { var c2 = el("span", { "class": kind === "slide" ? "src" : "" }); c2.textContent = ref; fc.appendChild(c2); }
      f.appendChild(fc);
    }
    return f;
  }
  /* ---------- voice ----------
     1. recorded narration: assets/data/audio.js lists the files made by scripts/narrate.py (key = page.block, value = languages)
     2. "Read aloud": the voice installed on the device reads the lesson text (offline, no file needed) */
  var voice = { audio: null, reading: false, run: 0 };
  function recorded(part, pageKey) {
    var k = (pageKey || PAGE_KEY) + "." + part, l = (window.SHAudio || {})[k];
    l = l ? l.split(" ") : [];
    var g = l.indexOf(I.lang) >= 0 ? I.lang : (I.lang === "aeb" && part.indexOf("svf") === 0 && l.indexOf("fr") >= 0 ? "fr" : null); /* newer videos have no Darija: French voice */
    return g ? "assets/audio/" + k.split(".")[0] + "/" + k + "_" + g + ".mp3" : null;
  }
  function stopVoice() {
    if (voice.audio) { voice.audio.pause(); voice.audio = null; }
    if (voice.reading) { voice.reading = false; speechSynthesis.cancel(); }
    document.querySelectorAll(".voice-btn").forEach(function (b) { b.textContent = b._idle; });
  }
  function voiceBtn(label, start) {
    var b = el("button", { "class": "btn voice-btn", type: "button" });
    b._idle = label; b.textContent = label;
    b.onclick = function () { var on = b.textContent !== b._idle; stopVoice(); if (!on) { b.textContent = T("stop_voice"); start(function () { b.textContent = b._idle; }); } };
    return b;
  }
  /* src: recorded file; without it the device voice reads the texts */
  function listenBar(src, texts) {
    var d = el("div", { "class": "toolbar" });
    d.appendChild(voiceBtn(T("listen"), function (end) {
      if (!src) { speakList(texts, end); return; }
      var a = voice.audio = new Audio(ROOT + src);
      a.playbackRate = parseFloat(S.get("rate", 1)); a.onended = end; a.onerror = end;
      a.play().catch(end);
    }));
    return d;
  }
  function deviceVoice() {
    if (!window.speechSynthesis) return null;
    var want = I.lang === "aeb" ? "ar" : I.lang;
    var vs = speechSynthesis.getVoices().filter(function (v) { return v.localService && v.lang.toLowerCase().indexOf(want) === 0; });
    return vs.filter(function (v) { return /zira|hazel|susan|jenny|aria|hortense|julie|denise|eloise|caroline|hoda|female|samantha|amelie/i.test(v.name); })[0] || vs[0] || null;
  }
  function pageSentences() {
    var out = [];
    contentEl.querySelectorAll(".blk h2, .blk h3, .blk p, .blk li, .callout > div").forEach(function (n) {
      if (n.closest(".quiz, .exo, .flash, .comic, .scene, .sim, svg, .svgwrap, figure, pre, .ct")) return;
      if (n.matches("div") && (n.classList.contains("ct") || n.querySelector("p, li, .blk"))) return;
      if (n.matches("p") && n.closest("li")) return;
      var c = n.cloneNode(true);
      c.querySelectorAll(".katex-display, .title-en-paren").forEach(function (x) { x.remove(); });
      c.querySelectorAll(".katex").forEach(function (x) { var a = x.querySelector("annotation"); x.replaceWith(" " + (a ? a.textContent.replace(/\\[a-zA-Z]+/g, function (m) { return " " + m.slice(1) + " "; }).replace(/[{}_^$]/g, " ") : "") + " "); });
      (c.textContent.replace(/\s+/g, " ").match(/[^.!?;:\u061F\u061B]+[.!?;:\u061F\u061B]*/g) || []).forEach(function (s) { if (/[\p{L}\p{N}]/u.test(s)) out.push(s.trim()); });
    });
    return out;
  }
  function plain(html) { var d = el("div", null, html); return d.textContent.replace(/\s+/g, " ").trim(); }
  function readAloud(end) { speakList(pageSentences(), end); }
  function speakList(list, end) {
    var v = deviceVoice(), i = 0;
    if (!v || !list.length) { end(); return; }
    voice.reading = true;
    var run = ++voice.run;               /* a late "end" event of a stopped reading must not restart it */
    (function next() {
      if (!voice.reading || run !== voice.run) return;
      if (i >= list.length) { voice.reading = false; end(); return; }
      var u = new SpeechSynthesisUtterance(list[i++]);
      u.voice = v; u.lang = v.lang; u.rate = parseFloat(S.get("rate", 1));
      u.onend = next; u.onerror = next;
      voice.utter = u; speechSynthesis.speak(u);
    })();
  }
  function addReadButton(meta) {
    if (!window.speechSynthesis) return;
    function add() { if (meta.isConnected !== false && !meta.querySelector(".voice-btn") && deviceVoice() && pageSentences().length) meta.appendChild(voiceBtn(T("read_aloud"), readAloud)); }
    setTimeout(add, 0); speechSynthesis.addEventListener("voiceschanged", add);
  }
  addEventListener("pagehide", stopVoice);

  var RENDER = {
    hero: function (b) {
      var w = el("div", { "class": "hero" });
      w.appendChild(img(b.src, b.alt || b.title, I.tr(b.title)));
      if (b.credit) { var c = el("span", { "class": "credit" }); c.textContent = I.tr(b.credit); w.appendChild(c); }
      if (b.title || b.text) { var cap = el("div", { "class": "hero-cap" }); cap.innerHTML = "<b>" + I.title(b.title) + "</b>" + I.sanitizeHtml(I.tr(b.text)); I.renderMath(cap); w.appendChild(cap); }
      return w;
    },
    h2: function (b) { var h = el("h2"); h.innerHTML = I.title(b.text); I.renderMath(h); if (b.id) h.id = b.id; return h; },
    h3: function (b) { var h = el("h3"); h.innerHTML = I.title(b.text); I.renderMath(h); return h; },
    p: function (b) { return el("p", null, I.tr(b.text)); },
    html: function (b) { return el("div", null, I.tr(b.text)); },
    list: function (b) {
      var l = el(b.ordered ? "ol" : "ul");
      (b.items || []).forEach(function (it) { l.appendChild(el("li", null, I.tr(it))); });
      return l;
    },
    callout: function (b) {
      if (b.kind === "warn") b.kind = "warning";
      var c = el("div", { "class": "callout " + (b.kind || "tip") });
      var ct = el("div", { "class": "ct" }); ct.textContent = b.label ? I.tr(b.label) : T("callout_" + (b.kind || "tip")); c.appendChild(ct);
      if (b.title) { var h = el("h3"); h.innerHTML = I.title(b.title); I.renderMath(h); c.appendChild(h); }
      c.appendChild(el("div", null, I.tr(b.text)));
      if (b.blocks) b.blocks.forEach(function (x) { c.appendChild(renderBlock(x)); });
      return c;
    },
    math: function (b) { var d = el("div"); d.textContent = "$$" + b.tex + "$$"; I.renderMath(d); if (b.caption) d.appendChild(el("p", { "class": "page-sub", style: "font-size:.9rem;text-align:center" }, I.tr(b.caption))); return d; },
    steps: function (b) {
      var ol = el("ol", { "class": "card", style: "padding-inline-start:2.2rem" });
      (b.items || []).forEach(function (it) {
        var li = el("li", { style: "margin-block:.5rem" });
        if (it.text) li.appendChild(el("div", null, I.tr(it.text)));
        if (it.tex) { var d = el("div"); d.textContent = "$$" + it.tex + "$$"; I.renderMath(d); li.appendChild(d); }
        ol.appendChild(li);
      });
      return ol;
    },
    slide: function (b) { return figure(b, "slide"); },
    figure: function (b) { return figure(b, "figure"); },
    photo: function (b) { return figure(b, "photo"); },
    row: function (b) { var r = el("div", { "class": "fig-row" }); (b.blocks || []).forEach(function (x) { r.appendChild(renderBlock(x)); }); return r; },
    svg: function (b) {
      var f = el("figure", { "class": "fig" });
      var w = el("div", { "class": "svgwrap" });
      w.innerHTML = I.tr(b.svg);           /* author-written SVG, trusted static asset */
      f.appendChild(w);
      if (b.caption) f.appendChild(el("figcaption", null, I.tr(b.caption)));
      return f;
    },
    compare: function (b) {
      var c = el("div", { "class": "compare" });
      [["a", b.a, b.aKind || "bad"], ["b", b.b, b.bKind || "good"]].forEach(function (x) {
        var d = el("div", { "class": x[2] });
        var l = el("div", { "class": "lab" }); l.innerHTML = I.title(x[1].label); d.appendChild(l);
        if (x[1].svg) { var w = el("div", { "class": "svgwrap" }); w.innerHTML = I.tr(x[1].svg); d.appendChild(w); }
        if (x[1].src) d.appendChild(img(x[1].src, x[1].label));
        if (x[1].text) d.appendChild(el("div", null, I.tr(x[1].text)));
        c.appendChild(d);
      });
      return c;
    },
    table: function (b) {
      var w = el("div", { "class": "tbl-wrap" }); var t = el("table", { "class": "tbl" });
      if (b.head) { var tr = el("tr"); b.head.forEach(function (h) { tr.appendChild(el("th", null, I.tr(h))); }); var th = el("thead"); th.appendChild(tr); t.appendChild(th); }
      var tb = el("tbody");
      (b.rows || []).forEach(function (r) { var tr = el("tr"); r.forEach(function (c) { tr.appendChild(el("td", null, I.tr(c))); }); tb.appendChild(tr); });
      t.appendChild(tb); w.appendChild(t);
      var f = el("div"); if (b.caption) f.appendChild(el("p", { "class": "page-sub", style: "font-size:.9rem" }, I.tr(b.caption))); f.insertBefore(w, f.firstChild);
      return f;
    },
    code: function (b) {
      var pre = el("pre", { "class": "code" });
      var lg = el("span", { "class": "lang" }); lg.textContent = b.lang || ""; pre.appendChild(lg);
      var c = el("code"); c.innerHTML = highlight(b.code || "", b.lang); pre.appendChild(c);
      var f = el("div"); f.appendChild(pre); if (b.caption) f.appendChild(el("p", { "class": "page-sub", style: "font-size:.9rem" }, I.tr(b.caption)));
      return f;
    },
    comic: function (b, bi) {
      var w = el("div", { "class": "comic" });
      var cast = window.SHCast || {};
      (b.panels || []).forEach(function (p, i) {
        var who = cast[p.who] || { name: p.who, img: "" };
        var pn = el("div", { "class": "panel" + (i % 2 ? " right" : "") });
        var src = p.img || who.img;
        if (src) pn.appendChild(img(src, who.name));
        var bb = el("div", { "class": "bubble" });
        var n = el("span", { "class": "who" }); n.textContent = I.tr(who.name); bb.appendChild(n);
        bb.appendChild(el("div", null, I.tr(p.say)));
        pn.appendChild(bb); w.appendChild(pn);
      });
      var rec = recorded("c" + bi);
      var lines = (b.panels || []).map(function (p) { return plain(I.tr((cast[p.who] || { name: p.who }).name)) + ". " + plain(I.tr(p.say)); });
      function addListen() { if (!w.querySelector(".voice-btn") && (rec || deviceVoice())) w.insertBefore(listenBar(rec, lines), w.firstChild); }
      addListen();
      if (!rec && window.speechSynthesis) speechSynthesis.addEventListener("voiceschanged", addListen);
      return w;
    },
    scene: function (b, bi) {
      var key = "s" + bi;
      var st = state.scenes[key] || (state.scenes[key] = { i: 0, watched: false, playing: false });
      var w = el("div", { "class": "scene" + (b.video ? " video" : "") + (b.required ? " required" : "") + (st.watched ? " watched" : ""), role: "group", "aria-label": I.tr(b.title) });
      if (b.video) { var vt = el("div", { "class": "vtag" }); vt.textContent = T("video"); w.appendChild(vt); }
      if (b.title) { var h = el("h3", { style: "margin:0;padding:.7rem 1rem 0" }); h.innerHTML = I.title(b.title); w.appendChild(h); }
      var stage = el("div", { "class": "stage" }); w.appendChild(stage);
      var say = el("div", { "class": "say", "aria-live": "polite" }); w.appendChild(say);
      var bar = el("div", { "class": "bar", "data-req": " " + T("scene_required") });
      var prev = el("button", { "class": "btn", type: "button" }); prev.textContent = T("prev_step");
      var play = el("button", { "class": "btn primary", type: "button" });
      var next = el("button", { "class": "btn", type: "button" }); next.textContent = T("next_step");
      var dots = el("div", { "class": "dots", "aria-hidden": "true" });
      var cnt = el("span");
      bar.appendChild(prev); bar.appendChild(play); bar.appendChild(next); bar.appendChild(dots); bar.appendChild(cnt);
      if (b.video && w.requestFullscreen) {
        var fs = el("button", { "class": "btn", type: "button" }); fs.textContent = T("fullscreen");
        fs.onclick = function () { if (document.fullscreenElement) document.exitFullscreen(); else w.requestFullscreen(); }; bar.appendChild(fs);
      }
      w.appendChild(bar);
      var frames = b.frames || [];
      var audio = null, timer = null;
      function draw() {
        var f = frames[st.i] || {};
        stage.innerHTML = ""; var fr = el("div", { "class": "frame" }); fr.innerHTML = I.tr(f.svg || ""); stage.appendChild(fr);
        if (b.video) say.setAttribute("dir", "auto"); I.html(say, I.tr(f.say || ""));
        dots.innerHTML = ""; frames.forEach(function (_, k) { var d = el("i"); if (k <= st.i) d.className = "on"; dots.appendChild(d); });
        cnt.textContent = (st.i + 1) + " / " + frames.length;
        play.textContent = st.playing ? T("pause") : T("play");
        if (st.i === frames.length - 1 && !st.watched) { st.watched = true; w.classList.add("watched"); checkComplete(); }
      }
      function stopAudio() { if (audio) { audio.pause(); audio = null; } if (voice.reading) stopVoice(); clearTimeout(timer); }
      function step() {
        stopAudio();
        if (!st.playing) return;
        var f = frames[st.i] || {};
        var a = (f.audio && f.audio[I.lang]) || (b.page ? recorded("svf" + st.i, b.page) : recorded(key + "f" + st.i));
        var go = function () { if (!st.playing) return; if (st.i < frames.length - 1) { st.i++; draw(); step(); } else { st.playing = false; draw(); } };
        if (a) { stopVoice(); audio = new Audio(ROOT + a); voice.audio = audio; audio.playbackRate = parseFloat(S.get("rate", 1)); audio.onended = go; audio.onerror = function () { timer = setTimeout(go, f.ms || 4200); }; audio.play().catch(function () { timer = setTimeout(go, f.ms || 4200); }); }
        else timer = setTimeout(go, Math.max(f.ms || 4200, plain(I.tr(f.say || "")).length * 62)); /* no clip yet: time to read, never the robotic device voice */
      }
      prev.onclick = function () { st.playing = false; stopAudio(); if (st.i > 0) st.i--; draw(); };
      next.onclick = function () { st.playing = false; stopAudio(); if (st.i < frames.length - 1) st.i++; draw(); };
      play.onclick = function () { st.playing = !st.playing; if (st.playing && st.i === frames.length - 1) st.i = 0; draw(); step(); };
      w.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") (I.lang === "aeb" ? prev : next).click(); if (e.key === "ArrowLeft") (I.lang === "aeb" ? next : prev).click(); });
      draw();
      if (b.required) requirements.push(function () { return st.watched; });
      return w;
    },
    sim: function (b, bi) {
      var key = "sim" + bi;
      if (state.simNodes[key]) return state.simNodes[key];
      var w = el("div", { "class": "sim" });
      var h = el("h3"); h.innerHTML = I.title(b.title); w.appendChild(h);
      w._title = h; w._b = b;
      var host = el("div"); w.appendChild(host);
      var fn = window.SHSims[b.id];
      if (fn) { try { fn(host, { params: b.params || {}, t: T, tr: I.tr, el: el, lang: function () { return I.lang; } }); } catch (e) { host.textContent = "Simulator error: " + e.message; } }
      else host.textContent = "Missing simulator: " + b.id;
      state.simNodes[key] = w;
      return w;
    },
    quiz: function (b, bi) { return renderQuiz(b, "q" + bi); },
    exercise: function (b) {
      function T(k, v) { return I.t(k, v, I.examLang()); }
      var w = el("article", { "class": "exo" });
      var hd = el("div", { "class": "exo-head" });
      var t = el("b"); t.innerHTML = I.title(b.title || { en: "Exercise", fr: "Exercice", aeb: "تمرين" }); hd.appendChild(t);
      if (b.source) { var s = el("span", { "class": "badge type" }); s.textContent = I.tr(b.source); hd.appendChild(s); }
      if (b.points) { var p = el("span", { "class": "badge type" }); p.textContent = b.points; hd.appendChild(p); }
      w.appendChild(hd);
      var bd = el("div", { "class": "exo-body" });
      if (b.scan) bd.appendChild(figure({ src: b.scan, caption: b.scanCaption || "", ref: b.source }, "slide"));
      bd.appendChild(el("div", { "class": "stmt" }, I.tr(b.statement)));
      (b.blocks || []).forEach(function (x, k) { bd.appendChild(renderBlock(x, "x" + k)); });
      w.appendChild(bd);
      function fold(label, content, extraClass, note) {
        var d = el("details"); var s = el("summary"); s.textContent = label; d.appendChild(s);
        var inner = el("div");
        if (note) { var n = el("div", { "class": extraClass }); n.textContent = note; inner.appendChild(n); }
        if (typeof content === "object" && content && content.blocks) content.blocks.forEach(function (x, k) { inner.appendChild(renderBlock(x, "y" + k)); });
        else inner.appendChild(el("div", null, I.tr(content)));
        d.appendChild(inner); return d;
      }
      if (b.hint) w.appendChild(fold(T("hint"), b.hint));
      if (b.solution) w.appendChild(fold(T("solution"), b.solution, b.official ? "official" : "own", b.official ? T("official_solution") : T("own_solution")));
      return w;
    },
    flash: function (b) {
      var w = el("div", { "class": "flash" });
      (b.cards || []).forEach(function (c, k) {
        var id = (PAGE_KEY || "hub") + ".f" + k + "." + (c.id || "");
        SRS.add(id, subjectId, c.q, c.a);
        var fc = el("div", { "class": "fcard", tabindex: "0", role: "button", "aria-label": T("flip") });
        var inn = el("div", { "class": "in" });
        inn.appendChild(el("div", { "class": "f" }, I.tr(c.q))); inn.appendChild(el("div", { "class": "b" }, I.tr(c.a)));
        fc.appendChild(inn);
        function flip() { fc.classList.toggle("flip"); }
        fc.addEventListener("click", flip); fc.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
        w.appendChild(fc);
      });
      return w;
    },
    video: function (b) {
      var f = el("figure", { "class": "fig" });
      var v = el("video", { controls: "", preload: "metadata", src: ROOT + b.src });
      if (b.poster) v.setAttribute("poster", ROOT + b.poster);
      v.style.inlineSize = "100%"; f.appendChild(v);
      if (b.caption) f.appendChild(el("figcaption", null, I.tr(b.caption)));
      if (b.required) { var seen = false; v.addEventListener("ended", function () { seen = true; checkComplete(); }); requirements.push(function () { return seen; }); }
      return f;
    },
    divider: function () { return el("hr", { style: "border:0;border-block-start:1px solid var(--line);margin-block:2rem" }); }
  };
  function renderBlock(b, bi) {
    var fn = RENDER[b.t];
    var node;
    var exam = b.t === "quiz" || b.t === "exercise" || b.t === "flash";
    if (exam) b = I.examText(b);
    try { node = fn ? fn(b, bi) : el("p", null, "[unknown block " + I.esc(b.t) + "]"); }
    catch (e) { node = el("p", null, "[block error: " + I.esc(e.message) + "]"); }
    if (exam) { node.setAttribute("dir", "ltr"); node.setAttribute("lang", I.examLang()); }
    if (b.t !== "sim") { var w = el("div", { "class": "blk reveal" }); w.appendChild(node); return w; }
    var w2 = el("div", { "class": "blk" }); w2.appendChild(node); return w2;
  }

  /* ---------- quizzes ---------- */
  function renderQuiz(b, qkey) {
    function T(k, v) { return I.t(k, v, I.examLang()); }
    var w = el("div", { "class": "quiz" });
    var st = state.quiz[qkey] || (state.quiz[qkey] = { answers: {} });
    var items = b.items || [];
    if (b.title) { var h = el("h3"); h.innerHTML = I.title(b.title); w.appendChild(h); }
    var scoreEl = el("div", { "class": "qscore", "aria-live": "polite" });
    function updateScore() {
      var n = 0, ok = 0;
      items.forEach(function (it, i) { if (st.answers[i] != null) { n++; if (correct(it, st.answers[i])) ok++; } });
      scoreEl.textContent = n ? T("score", { ok: ok, n: items.length }) : "";
      if (n === items.length && b.graded) {
        S.update("quiz", {}, function (q) { var k = PAGE_KEY + "." + qkey; q[k] = Math.max(q[k] || 0, Math.round(100 * ok / items.length)); return q; });
      }
      checkComplete();
    }
    function correct(it, a) { return it.type === "tf" ? a === (it.answer ? 0 : 1) : a === it.answer; }
    items.forEach(function (it, i) {
      var card = el("div", { "class": "qitem" });
      var qn = el("div", { "class": "qn" }); qn.textContent = T("question_n", { i: i + 1, n: items.length }); card.appendChild(qn);
      card.appendChild(el("div", { "class": "qq" }, I.tr(it.q)));
      if (it.img) card.appendChild(figure({ src: it.img, caption: it.imgCaption || "" }, "figure"));
      var opts = el("div", { "class": "qopts", role: "group" });
      var labels = it.type === "tf" ? [T("true"), T("false")] : (it.options || []).map(function (o) { return I.tr(o); });
      var fb = el("div", { "class": "qfb", "aria-live": "polite" });
      function reveal(a) {
        var good = correct(it, a);
        opts.querySelectorAll(".qopt").forEach(function (bt, k) {
          bt.disabled = true;
          var right = it.type === "tf" ? k === (it.answer ? 0 : 1) : k === it.answer;
          if (right) bt.classList.add("right"); else if (k === a) bt.classList.add("wrong");
        });
        var why = it.why && it.why[a] != null ? I.tr(it.why[a]) : "";
        fb.className = "qfb show " + (good ? "ok" : "ko");
        fb.innerHTML = "";
        var v = el("div", { "class": "verdict" }); v.textContent = good ? T("correct") : T("incorrect"); fb.appendChild(v);
        if (why && !good) fb.appendChild(el("div", null, why));
        fb.appendChild(el("div", null, I.tr(it.explain)));
        bindGloss(fb);
        if (!good) {
          var back = {};
          ["en", "fr"].forEach(function (l) {
            var pick = function (v) { return v == null ? "" : typeof v === "object" ? (v[l] || v.en || v.fr || "") : String(v); };
            var opt = it.type === "tf" ? I.t(it.answer ? "true" : "false", null, l) : pick((it.options || [])[it.answer]);
            back[l] = "<b>" + opt + "</b><br>" + pick(it.explain);
          });
          SRS.add((PAGE_KEY || "hub") + "." + qkey + "." + i, subjectId, it.q, back);
        }
      }
      labels.forEach(function (lab, k) {
        var bt = el("button", { "class": "qopt", type: "button" });
        var kk = el("span", { "class": "k" }); kk.textContent = it.type === "tf" ? "" : String.fromCharCode(65 + k);
        bt.appendChild(kk); bt.appendChild(el("span", null, lab));
        bt.onclick = function () { if (st.answers[i] != null) return; st.answers[i] = k; reveal(k); updateScore(); };
        opts.appendChild(bt);
      });
      card.appendChild(opts); card.appendChild(fb);
      if (st.answers[i] != null) setTimeout(function () { reveal(st.answers[i]); }, 0);
      w.appendChild(card);
    });
    w.appendChild(scoreEl);
    var retry = el("button", { "class": "btn", type: "button" }); retry.textContent = T("retry");
    retry.onclick = function () { state.quiz[qkey] = { answers: {} }; renderPage(); };
    w.appendChild(retry);
    if (b.required !== false) requirements.push(function () { return Object.keys(st.answers).length === items.length; });
    setTimeout(updateScore, 0);
    return w;
  }

  /* ---------- completion ---------- */
  var completeBtn = null, completeWhy = null;
  function checkComplete() {
    if (!completeBtn || !page) return;
    if (isDone(page.key)) return;
    var ready = requirements.every(function (f) { return f(); });
    completeBtn.disabled = !ready;
    completeWhy.textContent = ready ? "" : T("complete_needs");
  }

  /* ---------- reading progress + reveal ---------- */
  function scrollFx() {
    var bar = document.querySelector(".progress-top");
    function on() {
      var h = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.inlineSize = (h > 0 ? 100 * scrollY / h : 0) + "%";
    }
    addEventListener("scroll", on, { passive: true }); on();
  }
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  function observeReveal(scope) { var ns = scope.querySelectorAll(".reveal"); ns.forEach(function (n) { if (io) io.observe(n); else n.classList.add("in"); }); setTimeout(function () { ns.forEach(function (n) { n.classList.add("in"); }); }, 1800); }

  function celebrate(msg) { var c = el("div", { "class": "celebrate", role: "status" }); c.textContent = msg; body.appendChild(c); setTimeout(function () { c.remove(); }, 3200); }

  /* ---------- page render ---------- */
  var mainEl, contentEl;
  function renderPage() {
    requirements = [];
    stopVoice();
    contentEl.innerHTML = "";
    if (!page) { contentEl.appendChild(el("p", null, "Unknown page: " + I.esc(PAGE_KEY))); return; }
    var data = window.SHContent.pages[page.key] || {};
    var mod = subject.modules[page.mindex];
    var cr = el("nav", { "class": "crumbs", "aria-label": T("breadcrumbs") });
    var a1 = el("a", { href: href("index.html") }); a1.textContent = T("nav_home"); cr.appendChild(a1);
    cr.appendChild(document.createTextNode(" / "));
    var a2 = el("a", { href: href("curriculum.html?s=" + subject.id) }); a2.innerHTML = I.title(subject.title); cr.appendChild(a2);
    cr.appendChild(document.createTextNode(" / "));
    var s3 = el("span"); s3.innerHTML = I.title(mod.title); cr.appendChild(s3);
    contentEl.appendChild(cr);

    var st = statusOf(subject, page);
    if (st === "locked") {
      var cur = currentPage(subject);
      var ls = el("div", { "class": "lockscreen card" });
      var big = el("div", { "class": "big" }); big.textContent = T("locked_title"); ls.appendChild(big);
      ls.appendChild(el("p", null, T("locked_text")));
      var go = el("a", { "class": "btn primary", href: href(cur.file) }); go.innerHTML = T("go_current") + ": " + I.title(cur.title); ls.appendChild(go);
      contentEl.appendChild(ls);
      return;
    }
    var h1 = el("h1"); h1.innerHTML = I.title(data.title || page.title); I.renderMath(h1); contentEl.appendChild(h1);
    if (data.subtitle) contentEl.appendChild(el("p", { "class": "page-sub" }, I.tr(data.subtitle)));
    var meta = el("div", { "class": "meta-row" });
    var tb = el("span", { "class": "badge type" }); tb.textContent = T("type_" + page.type); meta.appendChild(tb);
    if (page.min) { var mb = el("span", { "class": "badge type" }); mb.textContent = T("minutes", { n: page.min }); meta.appendChild(mb); }
    meta.appendChild(badge(st));
    contentEl.appendChild(meta);
    addReadButton(meta);
    var vid = data.video || (window.SHVideoAdd || {})[PAGE_KEY];
    if (vid) contentEl.appendChild(renderBlock({ t: "scene", video: true, title: vid.title, frames: vid.frames }, "v"));
    (data.blocks || []).forEach(function (b, i) { contentEl.appendChild(renderBlock(b, i)); });

    var cz = el("div", { "class": "complete-zone" + (isDone(page.key) ? " done" : "") });
    if (isDone(page.key)) {
      cz.appendChild(el("p", null, T("step_done")));
    } else {
      completeBtn = el("button", { "class": "btn primary", type: "button" }); completeBtn.textContent = T("complete_continue");
      completeWhy = el("div", { "class": "why" });
      completeBtn.onclick = function () {
        markDone(page.key);
        celebrate(T("well_done"));
        var i = idxOf(subject, page.key);
        var nx = subject.sequence[i + 1];
        setTimeout(function () { location.href = href(nx ? nx.file : "curriculum.html?s=" + subject.id); }, 900);
      };
      cz.appendChild(completeBtn); cz.appendChild(completeWhy);
    }
    contentEl.appendChild(cz);

    var i = idxOf(subject, page.key);
    var pg = el("nav", { "class": "pager", "aria-label": T("pager") });
    var pv = subject.sequence[i - 1], nx = subject.sequence[i + 1];
    if (pv) { var ap = el("a", { href: href(pv.file), "class": "prev" }); ap.innerHTML = '<span class="dir">' + I.esc(T("previous")) + "</span>" + I.title(pv.title); pg.appendChild(ap); } else pg.appendChild(el("span"));
    if (nx) {
      var an = el("a", { href: href(nx.file), "class": "next" }); an.innerHTML = '<span class="dir">' + I.esc(T("next")) + "</span>" + I.title(nx.title);
      if (!isDone(page.key)) { an.setAttribute("aria-disabled", "true"); an.addEventListener("click", function (e) { e.preventDefault(); completeBtn && completeBtn.focus(); }); }
      pg.appendChild(an);
    }
    contentEl.appendChild(pg);
    bindGloss(contentEl);
    observeReveal(contentEl);
    checkComplete();
    document.title = (I.tr(data.title || page.title) + " | " + I.tr(subject.title)).replace(/<[^>]*>/g, "");
  }

  function rebuildChrome() {
    var old = document.querySelector(".topbar"); var tb = buildTopbar(); if (old) old.replaceWith(tb); else body.insertBefore(tb, body.firstChild);
    fitBar(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitBar);
    var sbOld = document.querySelector(".sidebar"); var sb = buildSidebar(); if (sbOld) sbOld.replaceWith(sb); else document.querySelector(".shell").insertBefore(sb, mainEl);
  }

  function boot() {
    var prog = el("div", { "class": "progress-top", "aria-hidden": "true" }); body.appendChild(prog);
    var shell = el("div", { "class": "shell" });
    mainEl = el("main", { id: "main", tabindex: "-1" });
    contentEl = el("div", { "class": "content" });
    var hubTarget = document.getElementById("hub");
    mainEl.appendChild(contentEl);
    if (hubTarget) contentEl.appendChild(hubTarget);
    shell.appendChild(mainEl);
    body.appendChild(shell);
    var skip = el("a", { href: "#main", "class": "sr-only" }); skip.textContent = T("skip"); body.insertBefore(skip, body.firstChild);
    rebuildChrome();
    if (PAGE_KEY) renderPage();
    scrollFx();
    window.addEventListener("localechange", function () {
      rebuildChrome();
      if (PAGE_KEY) {
        /* keep live simulators: their nodes are cached and re-attached; scenes and quizzes keep their state */
        renderPage();
        Object.keys(state.simNodes).forEach(function (k) { var w = state.simNodes[k]; if (w._title) w._title.innerHTML = I.title(w._b.title); });
      }
    });
    window.SHAcademy = { renderBlock: renderBlock, el: el, href: href, lightbox: lightbox, observeReveal: observeReveal, bindGloss: bindGloss, statusOf: statusOf, subject: subject, root: ROOT, hub: HUB, logo: logo, tintPicker: tintPicker, stopVoice: stopVoice };
    window.dispatchEvent(new CustomEvent("academyready"));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
