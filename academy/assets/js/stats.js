/* Anonymous visit counter + admin view. Visitors: one random number per browser, the day and the subject; no name, no IP address.
   The discreet button is not the protection: the numbers are only given by the server to a signed-in admin (scripts/supabase/visits.sql). */
(function () {
  "use strict";
  var CFG = window.SHGameNet || {}, I = window.SHI18n, C = window.SHCurriculum, body = document.body;
  if (!CFG.url || !CFG.key) return;
  var W = {
    fr: { admin: "Espace admin", mail: "Nom d'utilisateur", pass: "Mot de passe", enter: "Entrer", close: "Fermer", out: "Se déconnecter", bad: "Nom d'utilisateur ou mot de passe incorrect.", no: "Ce compte n'est pas administrateur.", net: "Connexion impossible. Réessayez.", now: "Actifs maintenant", today: "Aujourd'hui", week: "7 derniers jours", total: "Depuis le début", subject: "Matière", home: "Accueil et pages communes", game: "Jeu", days: "Visiteurs par jour", note: "Un visiteur = un navigateur. La même personne sur téléphone et ordinateur compte deux fois. Actif = page ouverte dans les 2 dernières minutes." },
    en: { admin: "Admin area", mail: "Username", pass: "Password", enter: "Sign in", close: "Close", out: "Sign out", bad: "Wrong username or password.", no: "This account is not an administrator.", net: "Cannot connect. Try again.", now: "Active now", today: "Today", week: "Last 7 days", total: "Since the start", subject: "Subject", home: "Home and shared pages", game: "Game", days: "Visitors per day", note: "One visitor = one browser. The same person on a phone and a computer counts twice. Active = page open in the last 2 minutes." },
    aeb: { admin: "فضاء الأدمين", mail: "إسم المستعمل", pass: "كلمة السر", enter: "ادخل", close: "سكّر", out: "اخرج", bad: "الإسم ولّا كلمة السر غالطين.", no: "الحساب هذا موش أدمين.", net: "ما نجّمناش نتّصلو. عاود جرّب.", now: "موجودين توّا", today: "اليوم", week: "آخر 7 أيام", total: "من الأوّل", subject: "المادة", home: "الصفحة الأولى والصفحات المشتركة", game: "اللعبة", days: "الزوّار كل يوم", note: "زائر = متصفّح واحد. نفس الشخص على التليفون والحاسوب يتحسب مرّتين. موجود = الصفحة محلولة في آخر دقيقتين." }
  };
  function T(k) { return (W[I.lang] || W.en)[k]; }
  function api(path, data, token) {
    return fetch(CFG.url + path, { method: "POST", headers: { "Content-Type": "application/json", apikey: CFG.key, Authorization: "Bearer " + (token || CFG.key) }, body: JSON.stringify(data) });
  }

  /* ---------- counter (published site only) ---------- */
  function where() {
    var k = (body.getAttribute("data-page") || "").split(".")[0], s = k || new URLSearchParams(location.search).get("s");
    if (body.getAttribute("data-hub") === "game") return "game";
    return s && C.get(s) ? s : "home";
  }
  function device() {
    var d = null; try { d = localStorage.getItem("sh_visitor"); if (!d) { d = crypto.randomUUID(); localStorage.setItem("sh_visitor", d); } } catch (e) { /* storage refused: not counted */ }
    return d;
  }
  if (location.protocol === "https:") {
    var ping = function () { if (document.visibilityState !== "visible") return; var d = device(); if (d) api("/rest/v1/rpc/ping", { d: d, s: where() }).catch(function () { /* next minute */ }); };
    ping(); setInterval(ping, 60000); document.addEventListener("visibilitychange", ping);
  }

  /* ---------- admin ---------- */
  var tok = null, timer = null, box = null;
  try { tok = sessionStorage.getItem("sh_admin"); } catch (e) { /* asked again */ }
  function keep(t) { tok = t; try { if (t) sessionStorage.setItem("sh_admin", t); else sessionStorage.removeItem("sh_admin"); } catch (e) { /* this page only */ } }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function close() { clearInterval(timer); if (box) box.remove(); box = null; opener.focus(); }
  function open() {
    if (box) return;
    box = el("div", "overlay open ad"); box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", T("admin"));
    box.addEventListener("click", function (e) { if (e.target === box) close(); }); box.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    body.appendChild(box); if (tok) load(); else login("");
  }
  function card() { box.innerHTML = ""; var c = el("div", "card ad-card"), h = el("div", "ad-head"), x = el("button", "btn", T("close")); x.type = "button"; x.onclick = close; h.appendChild(el("h2", null, T("admin"))); h.appendChild(x); c.appendChild(h); box.appendChild(c); return c; }
  function login(msg) {
    clearInterval(timer); var c = card(), f = el("form", "ad-form"), m, p;
    [["mail", "text", "username"], ["pass", "password", "current-password"]].forEach(function (x) { var l = el("label", null, T(x[0])), i = el("input"); i.type = x[1]; i.required = true; i.autocomplete = x[2]; i.dir = "ltr"; i.autocapitalize = "none"; i.spellcheck = false; l.appendChild(i); f.appendChild(l); if (x[0] === "mail") m = i; else p = i; });
    var er = el("p", "ad-msg", msg); er.setAttribute("role", "alert"); var b = el("button", "btn primary", T("enter")); f.appendChild(er); f.appendChild(b); c.appendChild(f); m.focus();
    f.onsubmit = function (e) {
      e.preventDefault(); b.disabled = true; er.textContent = "";
      api("/auth/v1/token?grant_type=password", { email: user(m.value), password: p.value }).then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.access_token) { b.disabled = false; er.textContent = r.status >= 500 || r.status === 429 ? T("net") : T("bad"); p.value = ""; return; } keep(j.access_token); load(); }); })
        .catch(function () { b.disabled = false; er.textContent = T("net"); });
    };
  }
  /* the sign-in service wants an address: a username becomes name@studyhub.example (a domain that cannot exist, no mail is ever sent) */
  function user(v) { v = v.trim().toLowerCase(); return v.indexOf("@") < 0 ? v + "@studyhub.example" : v; }
  function load() {
    api("/rest/v1/rpc/visit_stats", {}, tok).then(function (r) {
      if (!box) return; if (r.status === 401) { keep(null); login(""); return; } if (r.status === 403) { keep(null); login(T("no")); return; } if (!r.ok) throw 0;
      return r.json().then(function (s) { if (!box) return; show(s); clearInterval(timer); timer = setInterval(load, 20000); });
    }).catch(function () { if (box && !box.querySelector(".ad-nums")) login(T("net")); });
  }
  function show(s) {
    var keepTop = box.firstChild ? box.firstChild.scrollTop : 0, c = card(), n = el("div", "ad-nums");
    ["now", "today", "week", "total"].forEach(function (k) { var d = el("div", k === "now" ? "on" : ""); d.appendChild(el("b", null, s[k])); d.appendChild(el("span", null, T(k))); n.appendChild(d); }); c.appendChild(n);
    var t = el("table"), tr = el("tr"); ["subject", "now", "today", "week", "total"].forEach(function (k) { tr.appendChild(el("th", null, T(k))); }); var th = el("thead"); th.appendChild(tr); t.appendChild(th); var tb = el("tbody");
    C.subjects.map(function (x) { return [x.id, I.tr(x.title)]; }).concat([["game", T("game")], ["home", T("home")]]).map(function (x) { return [x[1], s.subjects[x[0]] || [0, 0, 0, 0]]; })
      .sort(function (a, b) { return b[1][0] - a[1][0] || b[1][1] - a[1][1] || b[1][3] - a[1][3]; })
      .forEach(function (x) { var r = el("tr"), a = el("td"); I.html(a, x[0]); r.appendChild(a); x[1].forEach(function (v) { r.appendChild(el("td", v ? "" : "z", v)); }); tb.appendChild(r); });
    t.appendChild(tb); var tw = el("div", "ad-table"); tw.appendChild(t); c.appendChild(tw);
    c.appendChild(el("h3", null, T("days"))); var g = el("div", "ad-days"), mx = Math.max.apply(null, s.days.map(function (d) { return d[1]; }).concat([1])); g.dir = "ltr";
    s.days.forEach(function (d) { var o = el("div"), i = el("i"); i.style.blockSize = Math.round(70 * d[1] / mx) + "px"; o.appendChild(el("b", null, d[1])); o.appendChild(i); o.appendChild(el("span", null, d[0].slice(8) + "/" + d[0].slice(5, 7))); g.appendChild(o); }); c.appendChild(g);
    c.appendChild(el("p", "ad-note", T("note"))); var q = el("button", "btn", T("out")); q.type = "button"; q.onclick = function () { api("/auth/v1/logout?scope=local", {}, tok).catch(function () { /* the pass expires alone */ }); keep(null); login(""); }; c.appendChild(q);
    c.scrollTop = keepTop;
  }
  var opener = el("button", "ad-open"); opener.type = "button"; opener.setAttribute("aria-label", T("admin"));
  opener.innerHTML = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M2 14V9h2.5v5zM6.7 14V5h2.5v9zM11.5 14V2H14v12z" fill="currentColor"/></svg>';
  opener.onclick = open;
  /* after the page is built, at the very end of the home page */
  function place() { var m = document.getElementById("main"); if (m) m.appendChild(opener); else setTimeout(place, 100); }
  if (body.getAttribute("data-hub") === "index") place();
})();
