/* Trilingual engine: en / fr / aeb (Tunisian Arabic, RTL). No fetch: every dictionary is a classic script on window.
   - SHI18n.lang            current language
   - SHI18n.t(key, vars)    UI string from window.SH_UI[lang]
   - SHI18n.tr(value)       pick a language from a string or an {en, fr, aeb} object (falls back to en)
   - SHI18n.title(value)    same, and in aeb mode appends the English title in parentheses (title rule)
   - SHI18n.html(el, str)   sanitized HTML + KaTeX + glossary hooks
   - SHI18n.setLang(l)      switch atomically, dispatches "localechange" on window */
(function () {
  "use strict";
  var LANGS = ["en", "fr", "aeb"];
  var store = window.SHStore;

  function fromQuery() {
    var m = /[?&]lang=(en|fr|aeb)\b/.exec(window.location.search);
    return m ? m[1] : null;
  }
  var lang = fromQuery() || (store && store.get("lang", null)) || "en";
  if (LANGS.indexOf(lang) < 0) lang = "en";

  function applyDocLang() {
    var root = document.documentElement;
    root.setAttribute("lang", lang === "aeb" ? "ar-TN" : lang);
    root.setAttribute("dir", lang === "aeb" ? "rtl" : "ltr");
    root.setAttribute("data-lang", lang);
  }
  applyDocLang();

  /* ---------- sanitizer (allowlist) ---------- */
  var ALLOWED = {
    B: 1, STRONG: 1, I: 1, EM: 1, U: 1, BR: 1, P: 1, UL: 1, OL: 1, LI: 1, CODE: 1, KBD: 1, SUB: 1, SUP: 1, SPAN: 1,
    BDI: 1, DFN: 1, A: 1, SMALL: 1, MARK: 1, DIV: 1, TABLE: 1, THEAD: 1, TBODY: 1, TR: 1, TH: 1, TD: 1, H3: 1, H4: 1,
    PRE: 1, BLOCKQUOTE: 1, HR: 1, S: 1
  };
  var ATTRS = { dir: 1, "class": 1, "data-g": 1, href: 1, title: 1, lang: 1, colspan: 1, rowspan: 1 };
  function cleanNode(node) {
    var kids = Array.prototype.slice.call(node.childNodes);
    for (var i = 0; i < kids.length; i++) {
      var c = kids[i];
      if (c.nodeType === 1) {
        if (!ALLOWED[c.tagName]) {
          var txt = document.createTextNode(c.textContent);
          node.replaceChild(txt, c);
          continue;
        }
        var attrs = Array.prototype.slice.call(c.attributes);
        for (var j = 0; j < attrs.length; j++) {
          var n = attrs[j].name.toLowerCase();
          if (!ATTRS[n]) c.removeAttribute(attrs[j].name);
          else if (n === "href" && /^\s*(javascript|data|https?):/i.test(attrs[j].value)) c.removeAttribute("href");
        }
        cleanNode(c);
      } else if (c.nodeType !== 3) {
        node.removeChild(c);
      }
    }
  }
  function md(s) {
    return String(s)
      .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  }
  function sanitizeHtml(s) {
    var tpl = document.createElement("template");
    tpl.innerHTML = md(s == null ? "" : s);
    cleanNode(tpl.content);
    return tpl.innerHTML;
  }

  function renderMath(el) {
    if (window.renderMathInElement) {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "\\[", right: "\\]", display: true },
            { left: "\\(", right: "\\)", display: false },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false, strict: "ignore"
        });
      } catch (e) { /* keep raw text */ }
    }
  }

  function tr(v) {
    if (v == null) return "";
    if (typeof v === "string" || typeof v === "number") return String(v);
    if (v[lang] != null && v[lang] !== "") return v[lang];
    return v.en != null ? v.en : (v.fr != null ? v.fr : "");
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  /* Title rule: in aeb mode show the English title in parentheses beside the Arabic one. */
  function title(v) {
    var main = tr(v);
    if (lang === "aeb" && v && typeof v === "object" && v.en && v.aeb && v.en !== v.aeb && v.aeb !== v.fr) {
      return sanitizeHtml(main) + ' <bdi dir="ltr" class="title-en-paren">(' + sanitizeHtml(v.en) + ")</bdi>";
    }
    return sanitizeHtml(main);
  }
  /* Quizzes, exercises and flashcards exist in English and French only: in Darija mode they are shown in French. */
  function examLang() { return lang === "aeb" ? "fr" : lang; }
  function examText(v) {
    if (!v || typeof v !== "object") return v;
    if (Array.isArray(v)) return v.map(examText);
    var o = {}, k;
    for (k in v) o[k] = examText(v[k]);
    if (("en" in v || "fr" in v) && (v.fr != null || v.en != null)) o.aeb = o.fr != null && o.fr !== "" ? o.fr : o.en;
    return o;
  }
  function t(key, vars, forced) {
    var d = (window.SH_UI && window.SH_UI[forced || lang]) || {};
    var en = (window.SH_UI && window.SH_UI.en) || {};
    var s = d[key] != null ? d[key] : (en[key] != null ? en[key] : key);
    if (vars) s = s.replace(/\{(\w+)\}/g, function (_, k) { return vars[k] != null ? vars[k] : ""; });
    return s;
  }
  /* CLDR plural categories (Arabic has six). dict = {zero, one, two, few, many, other} */
  function plural(n, dict) {
    var cat = "other";
    try { cat = new Intl.PluralRules(lang === "aeb" ? "ar" : lang).select(n); } catch (e) { cat = n === 1 ? "one" : "other"; }
    var s = dict[cat] != null ? dict[cat] : dict.other;
    return String(s).replace("{n}", n);
  }
  function html(el, str) {
    el.innerHTML = sanitizeHtml(str);
    renderMath(el);
    return el;
  }
  function withLang(href) {
    if (!href || /^(https?:|mailto:|#)/.test(href)) return href;
    var parts = href.split("#");
    var base = parts[0].replace(/([?&])lang=(en|fr|aeb)&?/, "$1").replace(/[?&]$/, "");
    base += (base.indexOf("?") >= 0 ? "&" : "?") + "lang=" + lang;
    return base + (parts[1] ? "#" + parts[1] : "");
  }
  function setLang(l) {
    if (LANGS.indexOf(l) < 0 || l === lang) return;
    lang = l;
    if (store) store.set("lang", l);
    applyDocLang();
    try {
      var u = new URL(window.location.href);
      u.searchParams.set("lang", l);
      window.history.replaceState(null, "", u.toString());
    } catch (e) { /* file:// may refuse; links still carry ?lang= */ }
    document.querySelectorAll("a[href]").forEach(function (a) {
      var h = a.getAttribute("href");
      if (h && !/^(https?:|mailto:|#)/.test(h) && !a.hasAttribute("download")) a.setAttribute("href", withLang(h));
    });
    window.dispatchEvent(new CustomEvent("localechange", { detail: { lang: l } }));
  }

  window.SHI18n = {
    LANGS: LANGS,
    get lang() { return lang; },
    t: t, tr: tr, title: title, plural: plural, html: html, esc: esc, examLang: examLang, examText: examText,
    sanitizeHtml: sanitizeHtml, renderMath: renderMath, withLang: withLang, setLang: setLang
  };
})();
