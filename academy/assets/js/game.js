/* "Course à l'examen": live quiz race. The creator's browser runs the game and broadcasts a snapshot of its state;
   the other browsers only show it and send their answers. No account, no database: closing the page erases everything. */
(function () {
  "use strict";
  var I = window.SHI18n, C = window.SHCurriculum, A, host, L = {
    fr: { title: "Course à l'examen", sub: "Un quiz en direct, de 1 à 30 joueurs. Pas de compte, rien n'est enregistré.", create: "Créer une partie", join: "Rejoindre une partie", name: "Votre pseudo", code: "Code de la partie", subject: "Matière", all: "Toutes les matières", nq: "Questions", time: "Temps par question", sec: "{n} s", go_create: "Créer la partie", go_join: "Entrer", share: "Donnez ce code à vos amis", copy: "Copier le lien", copied: "Lien copié", players: "Joueurs", start: "Lancer la course", wait_start: "L'organisateur va lancer la course.", q: "Question {i} sur {n}", sent: "Réponse envoyée. On attend les autres.", answered: "{a} sur {n} ont répondu", good: "Bonne réponse", bad: "Mauvaise réponse", none: "Pas de réponse", streak: "Série de {n}", next: "Question suivante", results: "Voir le résultat", end: "Classement final", again: "Rejouer", quit: "Quitter", review: "Vos erreurs à revoir", perfect: "Aucune erreur. Bravo !", lesson: "Aller à la leçon", yours: "Votre réponse", right: "Bonne réponse", points: "{n} points", you: "vous", org: "organisateur", nofound: "Aucune partie avec ce code. Vérifiez le code et réessayez.", lost: "L'organisateur ne répond plus. La partie reprend dès qu'il revient.", offline: "Connexion perdue. Nouvel essai en cours.", local: "Mode local : seules les fenêtres de ce navigateur peuvent jouer ensemble.", need_name: "Écrivez un pseudo.", need_code: "Le code contient 4 lettres.", joining: "Recherche de la partie", started: "Course en cours", full: "La partie est complète (30 joueurs).", loading: "Chargement des questions", erased: "Les scores s'effacent quand vous fermez la page.", home: "Jouer à plusieurs", correct_n: "{a} bonnes réponses sur {n}", err: "Les questions n'ont pas pu être chargées.", level: "Niveau", std: "Questions des leçons", pro: "Avancé : calculs, schémas, courbes", mix: "Mélange des deux", chapters: "Chapitres", allch: "Tout cocher", noch: "Tout décocher", avail: "{n} questions disponibles", need_ch: "Choisissez au moins un chapitre.", auto: "Adapté", min: "{n} min", multi: "Plusieurs bonnes réponses. Cochez-les toutes, puis validez.", submit: "Valider", stop: "Terminer maintenant", reveal: "Montrer la réponse", allchap: "Tous les chapitres", nchap: "{n} chapitres" },
    en: { title: "Exam race", sub: "A live quiz for 1 to 30 players. No account, nothing is saved.", create: "Create a game", join: "Join a game", name: "Your nickname", code: "Game code", subject: "Subject", all: "All subjects", nq: "Questions", time: "Time per question", sec: "{n} s", go_create: "Create the game", go_join: "Enter", share: "Give this code to your friends", copy: "Copy the link", copied: "Link copied", players: "Players", start: "Start the race", wait_start: "The organiser will start the race.", q: "Question {i} of {n}", sent: "Answer sent. Waiting for the others.", answered: "{a} of {n} have answered", good: "Correct answer", bad: "Wrong answer", none: "No answer", streak: "Streak of {n}", next: "Next question", results: "See the result", end: "Final ranking", again: "Play again", quit: "Leave", review: "Your mistakes to review", perfect: "No mistake. Well done!", lesson: "Go to the lesson", yours: "Your answer", right: "Correct answer", points: "{n} points", you: "you", org: "organiser", nofound: "No game with this code. Check the code and try again.", lost: "The organiser is not answering. The game continues when they come back.", offline: "Connection lost. Trying again.", local: "Local mode: only windows of this browser can play together.", need_name: "Write a nickname.", need_code: "The code has 4 letters.", joining: "Looking for the game", started: "Race in progress", full: "The game is full (30 players).", loading: "Loading the questions", erased: "Scores disappear when you close the page.", home: "Play together", correct_n: "{a} correct answers out of {n}", err: "The questions could not be loaded.", level: "Level", std: "Lesson questions", pro: "Advanced: calculations, diagrams, curves", mix: "A mix of both", chapters: "Chapters", allch: "Select all", noch: "Clear all", avail: "{n} questions available", need_ch: "Choose at least one chapter.", auto: "Adapted", min: "{n} min", multi: "Several correct answers. Select them all, then submit.", submit: "Submit", stop: "Finish now", reveal: "Show the answer", allchap: "All chapters", nchap: "{n} chapters" },
    aeb: { title: "سباق الامتحان", sub: "كويز مباشر، من لاعب واحد لـ 30. بلا حساب، وما يتسجّل شي.", create: "اعمل لعبة", join: "ادخل للعبة", name: "اسمك في اللعبة", code: "كود اللعبة", subject: "المادة", all: "المواد الكل", nq: "عدد الأسئلة", time: "الوقت لكل سؤال", sec: "{n} ث", go_create: "اعمل اللعبة", go_join: "ادخل", share: "اعطي الكود هذا لأصحابك", copy: "انسخ الرابط", copied: "الرابط تنسخ", players: "اللاعبين", start: "ابدا السباق", wait_start: "المنظّم باش يبدا السباق.", q: "سؤال {i} من {n}", sent: "الإجابة تبعثت. نستنّاو في الباقي.", answered: "{a} من {n} جاوبو", good: "إجابة صحيحة", bad: "إجابة غالطة", none: "ما جاوبتش", streak: "سلسلة متاع {n}", next: "السؤال اللي بعد", results: "شوف النتيجة", end: "الترتيب النهائي", again: "عاود العب", quit: "اخرج", review: "غلطاتك باش تراجعهم", perfect: "حتى غلطة. برافو!", lesson: "امشي للدرس", yours: "إجابتك", right: "الإجابة الصحيحة", points: "{n} نقطة", you: "إنت", org: "المنظّم", nofound: "ما فماش لعبة بالكود هذا. ثبّت فيه وعاود.", lost: "المنظّم ما عادش يجاوب. اللعبة تكمّل كي يرجع.", offline: "الكونكسيون تقصّت. قاعدين نعاودو.", local: "وضع محلّي: كان نوافذ المتصفّح هذا ينجّمو يلعبو مع بعضهم.", need_name: "اكتب اسم.", need_code: "الكود فيه 4 حروف.", joining: "نلوّجو على اللعبة", started: "السباق ماشي", full: "اللعبة تعبّات (30 لاعب).", loading: "الأسئلة قاعدة تتحمّل", erased: "النقاط تتفسّخ كي تسكّر الصفحة.", home: "العبو مع بعضكم", correct_n: "{a} إجابات صحيحة من {n}", err: "الأسئلة ما تحمّلتش.", level: "المستوى", std: "أسئلة الدروس", pro: "متقدّم: حسابات، رسوم ومنحنيات", mix: "خليط من الزوز", chapters: "الفصول", allch: "اختار الكل", noch: "نحّي الكل", avail: "{n} سؤال موجود", need_ch: "اختار على الأقل فصل.", auto: "حسب السؤال", min: "{n} دق", multi: "فما برشا إجابات صحيحة. اختارهم الكل وبعد ثبّت.", submit: "ثبّت", stop: "كمّل توّا", reveal: "ورّي الإجابة", allchap: "الفصول الكل", nchap: "{n} فصول" }
  };
  function T(k, v) { var s = (L[I.lang] || L.fr)[k] || L.fr[k] || k; return s.replace(/\{(\w+)\}/g, function (_, x) { return v && v[x] != null ? v[x] : ""; }); }
  function X(v) { return typeof v === "string" ? v : v ? (v[I.examLang()] || v.fr || v.en || "") : ""; }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function btn(txt, fn, primary) { var b = el("button", "btn" + (primary ? " primary" : ""), txt); b.type = "button"; b.onclick = fn; return b; }
  function rnd(n) { var a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var COL = ["#0072B2", "#D55E00", "#00805F", "#A3487C", "#8A5A00", "#4F41A3", "#B02A40", "#1F6F8B", "#5B6B00", "#7A3E9D"], LET = "ABCDE", MAX = 30, CODE = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  var ses = {}; try { ses = JSON.parse(sessionStorage.getItem("shgame") || "{}"); } catch (e) { /* private mode */ }
  function keep() { try { sessionStorage.setItem("shgame", JSON.stringify(ses)); } catch (e) { /* private mode */ } }
  if (!ses.id) { ses.id = Array.from({ length: 8 }, function () { return CODE[rnd(24)]; }).join(""); keep(); }

  /* ---------- relay between browsers ---------- */
  var CFG = window.SHGameNet || {}, LOCAL = !CFG.url || !CFG.key || /[?&]net=local/.test(location.search);
  function openNet(code, isHost, onMsg, onState) {
    var closed = false, all = "race-" + code, hostTopic = all + "-org";
    if (LOCAL) {
      var bc = new BroadcastChannel(all); bc.onmessage = function (e) { if (e.data.to === "all" ? !isHost : isHost) onMsg(e.data.m); }; setTimeout(function () { onState(true); }, 0);
      return { all: function (m) { bc.postMessage({ to: "all", m: m }); }, org: function (m) { bc.postMessage({ to: "org", m: m }); }, close: function () { bc.close(); } };
    }
    /* Supabase Realtime: websocket to listen, public "broadcast" channels, no storage */
    var topic = "realtime:" + (isHost ? hostTopic : all), ws, ref = 0, beat, up = false, H = { "Content-Type": "application/json", apikey: CFG.key };
    function push(ev, payload, t) { ref++; ws.send(JSON.stringify({ topic: t || topic, event: ev, payload: payload, ref: String(ref), join_ref: "1" })); }
    function connect() {
      ws = new WebSocket(CFG.url.replace(/^http/, "ws") + "/realtime/v1/websocket?vsn=1.0.0&apikey=" + encodeURIComponent(CFG.key));
      ws.onopen = function () { var cfg = { config: { broadcast: { ack: false, self: false }, presence: { key: "", enabled: false }, postgres_changes: [], private: false } }; push("phx_join", cfg); if (isHost) push("phx_join", cfg, "realtime:" + all); clearInterval(beat); beat = setInterval(function () { push("heartbeat", {}, "phoenix"); }, 25000); };
      ws.onmessage = function (e) { var d; try { d = JSON.parse(e.data); } catch (x) { return; } if (d.event === "phx_reply" && d.topic === topic && d.payload.status === "ok" && !up) { up = true; onState(true); } if (d.event === "broadcast" && d.topic === topic && d.payload.event === "m") onMsg(d.payload.payload); };
      ws.onclose = function () { clearInterval(beat); up = false; if (!closed) { onState(false); setTimeout(connect, 1500); } };
    }
    connect();
    return {
      all: function (m) { if (up) push("broadcast", { type: "broadcast", event: "m", payload: m }, "realtime:" + all); },
      org: function (m) { fetch(CFG.url + "/realtime/v1/api/broadcast", { method: "POST", headers: H, body: JSON.stringify({ messages: [{ topic: hostTopic, event: "m", payload: m, private: false }] }) }).catch(function () { /* sent again by the timer */ }); },
      close: function () { closed = true; clearInterval(beat); ws.close(); }
    };
  }

  /* ---------- questions ---------- */
  function pack(s) {
    var P = window.SHGamePacks = window.SHGamePacks || {};
    if (P[s]) return Promise.resolve(P[s]);
    return new Promise(function (ok, ko) { var x = document.createElement("script"); x.src = A.root + "assets/data/game/" + s + ".js"; x.onload = function () { ok(P[s]); }; x.onerror = ko; document.head.appendChild(x); });
  }

  function names(s, lv) { var o = []; if (lv !== "pro") o.push(s); if (lv !== "std" && count(s, 1)) o.push(s + "_pro"); return o; }
  function count(s, z, ch) { var x = (window.SHGameIndex || {})[s] || {}; return Object.keys(x).reduce(function (n, m) { return n + (!ch || ch.indexOf(m) >= 0 ? x[m][z] : 0); }, 0); }
  function avail(s, lv, ch) { return (s === "all" ? Object.keys(window.SHGameIndex || {}) : [s]).reduce(function (n, x) { var c = s === "all" ? null : ch; return n + (lv !== "pro" ? count(x, 0, c) : 0) + (lv !== "std" ? count(x, 1, c) : 0); }, 0); }
  function chapter(k) { var p = k.split("."), s = C.get(p[0]), m = s && s.modules.filter(function (x) { return x.id === p[1]; })[0]; return m ? m.title : null; }
  function isIn(Q, v, o) { return Q.m ? !!(v >> o & 1) : v === o; }   /* several correct answers: v is a bit mask */
  function secs(n) { return !n ? T("auto") : n < 60 ? T("sec", { n: n }) : T("min", { n: I.fmtNum ? I.fmtNum(n / 60) : String(n / 60).replace(".", I.lang === "en" ? "." : ",") }); }

  /* ---------- state ---------- */
  var net = null, G = null /* organiser only */, V = null /* last snapshot */, me = { ans: {}, t0: 0, i: -1 }, mode = "home", msg = "", seen = 0, linkUp = true, drawn = "", timers = [];
  function fresh() { me = { ans: {}, sent: {}, t0: 0, i: -1 }; }
  function leave() { if (net) { if (!G) net.org({ t: "bye", id: ses.id }); var n = net; setTimeout(function () { n.close(); }, 200); } timers.forEach(clearInterval); timers = []; net = null; G = null; V = null; fresh(); mode = "home"; drawn = ""; draw(); }
  function netState(ok) { linkUp = ok; if (ok && G) publish(true); if (ok && !G) hello(); tick(); }

  /* organiser */
  var pubT = null, pubAt = 0;
  function publish(now) {
    if (!G) return; var wait = now ? 0 : Math.max(0, 700 - (Date.now() - pubAt));
    if (pubT && !now) return; clearTimeout(pubT);
    pubT = setTimeout(function () { pubT = null; pubAt = Date.now(); if (!G) return; var s = snapshot(); net.all(s); receive(s); }, wait);
  }
  function snapshot() {
    return { ph: G.ph, g: G.g, s: G.s, lv: G.lv, ch: G.ch, n: G.n, T: G.ph === "lobby" ? G.T : G.Tq, i: G.i, q: G.ph === "lobby" ? null : G.qs[G.i], left: G.ph === "q" ? Math.max(0, G.end - Date.now()) : 0, org: ses.id,
      pl: Object.keys(G.p).map(function (k) { var p = G.p[k]; return [k, p.name, p.score, p.a[G.i] ? 1 : 0, p.streak, p.gain, p.col, p.good, Date.now() - p.seen > 25000 && k !== ses.id ? 1 : 0]; }) };
  }
  function addPlayer(id, name) {
    if (typeof id !== "string" || !/^[A-Z]{8}$/.test(id)) return;
    var p = G.p[id]; if (p) { p.seen = Date.now(); return; }
    if (Object.keys(G.p).length >= MAX) { net.all({ full: id }); return; }
    var n = String(name || "").replace(/\s+/g, " ").trim().slice(0, 14) || "?", base = n, k = 2, names = Object.keys(G.p).map(function (x) { return G.p[x].name.toLowerCase(); });
    while (names.indexOf(n.toLowerCase()) >= 0) n = base + " " + k++;
    G.p[id] = { name: n, score: 0, streak: 0, gain: 0, good: 0, a: {}, seen: Date.now(), col: G.c++ % COL.length }; publish();
  }
  function onOrg(m) {
    if (!G || !m) return;
    if (m.t === "hi") addPlayer(m.id, m.name);
    if (m.t === "bye" && G.p[m.id]) { if (G.ph === "lobby") delete G.p[m.id]; else G.p[m.id].seen = 0; publish(); }
    if (m.t === "a" && G.ph === "q" && m.i === G.i && m.g === G.g && G.p[m.id] && !G.p[m.id].a[G.i]) { var p = G.p[m.id]; p.seen = Date.now(); p.a[G.i] = { o: m.o | 0, ms: Math.min(G.Tq * 1000, Math.max(0, +m.ms || 0)) }; publish(); allIn(); }
  }
  function allIn() { var k = Object.keys(G.p).filter(function (x) { return x === ses.id || Date.now() - G.p[x].seen < 25000; }); if (k.every(function (x) { return G.p[x].a[G.i]; })) setTimeout(function () { if (G && G.ph === "q") show(); }, 500); }
  function show() {
    var q = G.qs[G.i], Q = window.SHGamePacks[q[0]][q[1]]; G.ph = "show";
    Object.keys(G.p).forEach(function (k) { var p = G.p[k], a = p.a[G.i], ok = a && a.o === Q.a; p.gain = 0; if (ok) { p.streak++; p.good++; p.gain = 500 + Math.round(500 * (1 - a.ms / (G.Tq * 1000))) + (p.streak >= 3 ? 200 : 0); p.score += p.gain; } else p.streak = 0; });
    G.auto = Date.now() + (Q.t ? 90000 : 12000); publish(true);
  }
  function ask(i) { var x = G.qs[i]; G.i = i; G.ph = "q"; G.Tq = G.T || window.SHGamePacks[x[0]][x[1]].t || 30; G.end = Date.now() + G.Tq * 1000 + 600; publish(true); }
  function next() { if (!G || G.ph !== "show") return; if (G.i + 1 < G.n) ask(G.i + 1); else { G.ph = "end"; publish(true); } }
  function stop() { if (G && G.ph === "show") { G.n = G.i + 1; G.ph = "end"; publish(true); } }
  function start() {
    var subs = G.s === "all" ? Object.keys(window.SHGameIndex) : [G.s], ns = [].concat.apply([], subs.map(function (s) { return names(s, G.lv); })), cap = G.s === "all" ? Math.max(5, Math.ceil(G.want / subs.length) + 3) : 1e6;
    Promise.all(ns.map(pack)).then(function (ps) {
      var std = [], pro = []; ps.forEach(function (p, k) { var ids = []; p.forEach(function (Q, i) { if (G.s === "all" || !G.ch || G.ch.indexOf(Q.k.split(".")[1]) >= 0) ids.push(i); }); shuffle(ids).slice(0, cap).forEach(function (i) { (/_pro$/.test(ns[k]) ? pro : std).push([ns[k], i]); }); });
      function take(pool, n) { var a = shuffle(pool); return a.filter(function (x) { return !G.used[x.join()]; }).concat(a.filter(function (x) { return G.used[x.join()]; })).slice(0, n); }   /* questions not seen yet come first */
      var np = G.lv === "mix" ? Math.min(pro.length, Math.max(Math.round(G.want / 2), G.want - std.length)) : pro.length, list = take(pro, Math.min(np, G.want)); list = shuffle(list.concat(take(std, G.want - list.length)));
      if (!list.length) throw new Error("no question");
      G.qs = list.map(function (x) { G.used[x.join()] = 1; var Q = window.SHGamePacks[x[0]][x[1]], o = Q.o.map(function (_, k) { return k; }); return [x[0], x[1], Q.f ? o : shuffle(o)]; });
      G.n = G.qs.length; G.g++; Object.keys(G.p).forEach(function (k) { var p = G.p[k]; p.score = p.streak = p.gain = p.good = 0; p.a = {}; }); ask(0);
    }).catch(function () { msg = T("err"); drawn = ""; draw(); });
  }
  function create(name, s, n, t, lv, ch) {
    var code = Array.from({ length: 4 }, function () { return CODE[rnd(24)]; }).join(""); ses.name = name; ses.code = code; keep(); fresh();
    G = { ph: "lobby", g: 0, s: s, lv: lv, ch: ch, want: n, n: n, T: t, Tq: t || 30, i: 0, qs: [], p: {}, c: 0, used: {} }; mode = "game"; msg = "";
    net = openNet(code, true, onOrg, netState); addPlayer(ses.id, name);
    timers.push(setInterval(function () {
      if (!G) return; if (G.ph === "q" && Date.now() > G.end + 900) show(); if (G.ph === "show" && Date.now() > G.auto) next();
      if (G.ph === "lobby") Object.keys(G.p).forEach(function (k) { if (k !== ses.id && Date.now() - G.p[k].seen > 30000) delete G.p[k]; });
      if (Date.now() - pubAt > 4000) publish(true);
    }, 300));
    timers.push(setInterval(tick, 200)); publish(true);
  }

  /* player */
  function hello() { if (net && !G) net.org({ t: "hi", id: ses.id, name: ses.name }); }
  function join(name, code) {
    ses.name = name; ses.code = code; keep(); fresh(); mode = "game"; V = null; msg = ""; seen = Date.now(); drawn = ""; linkUp = true;
    net = openNet(code, false, function (m) { if (m && m.full) { if (m.full === ses.id) { leave(); msg = T("full"); drawn = ""; draw(); } return; } receive(m); }, netState);
    timers.push(setInterval(function () { if (!net || G) return; if (!V && Date.now() - seen > 9000) { leave(); msg = T("nofound"); drawn = ""; draw(); return; } var mine = V && row(ses.id); if (!mine || Date.now() - (me.hi || 0) > 8000) { me.hi = Date.now(); hello(); }
      var a = V && V.ph === "q" && me.ans[V.i]; if (a && mine && !mine[3]) sendAnswer(V.i); }, 1500));
    timers.push(setInterval(tick, 200)); draw();
  }
  function row(id) { return V && V.pl.filter(function (p) { return p[0] === id; })[0]; }
  function receive(s) {
    if (!s || !s.pl || !s.ph) return; seen = Date.now(); if (V && s.g !== V.g) fresh();
    if (s.ph === "q" && me.i !== s.i) { me.i = s.i; me.t0 = Date.now() - Math.max(0, s.T * 1000 + 600 - s.left); }
    V = s; var need = s.q && !(window.SHGamePacks || {})[s.q[0]]; if (need) pack(s.q[0]).then(function () { drawn = ""; draw(); }, function () { msg = T("err"); drawn = ""; draw(); }); else draw();
    if (s.ph === "lobby" && s.s !== "all") names(s.s, s.lv || "std").forEach(function (x) { pack(x).catch(function () { /* tried again at the first question */ }); });
  }
  function sendAnswer(i) { var a = me.ans[i], m = { t: "a", id: ses.id, g: V.g, i: i, o: a.o, ms: a.ms }; if (G) onOrg(m); else net.org(m); }
  function answer(o) { if (!V || V.ph !== "q" || me.ans[V.i] || !row(ses.id)) return; me.ans[V.i] = { o: o, ms: Date.now() - me.t0, q: V.q }; sendAnswer(V.i); drawn = ""; draw(); }

  function pick(o) { if (!V || V.ph !== "q" || me.ans[V.i]) return; if (me.pi !== V.i) { me.pi = V.i; me.pick = 0; } me.pick ^= 1 << o; host.querySelectorAll(".g-opt").forEach(function (b, k) { var on = !!(me.pick >> V.q[2][k] & 1); b.classList.toggle("mine", on); b.setAttribute("aria-pressed", on); }); var s = host.querySelector(".g-send"); if (s) s.disabled = !me.pick; }
  function send() { if (V && me.pi === V.i && me.pick) answer(me.pick); }

  /* ---------- screens ---------- */
  function field(label, input) { var l = el("label", "g-field"); l.appendChild(el("span", null, label)); l.appendChild(input); return l; }
  function select(opts, val) { var s = el("select"); opts.forEach(function (o) { var x = el("option", null, o[1]); x.value = o[0]; s.appendChild(x); }); s.value = val; return s; }
  function nameInput() { var i = el("input"); i.type = "text"; i.maxLength = 14; i.value = ses.name || ""; i.autocomplete = "off"; return i; }
  function home() {
    var urlCode = (new URLSearchParams(location.search).get("code") || "").toUpperCase().slice(0, 4), IX = window.SHGameIndex || {}, w = el("div", "g-two");
    var c = el("form", "card g-card"); c.appendChild(el("h2", null, T("create"))); var n1 = nameInput(); c.appendChild(field(T("name"), n1));
    var s = select([["all", T("all")]].concat(C.subjects.filter(function (x) { return IX[x.id]; }).map(function (x) { return [x.id, I.tr(x.title)]; })), ses.s || "all"); c.appendChild(field(T("subject"), s));
    var lv = select(["std", "pro", "mix"].map(function (x) { return [x, T(x)]; }), ses.lv || "std"); c.appendChild(field(T("level"), lv));
    var fs = el("fieldset", "g-chap"), lg = el("legend", null, T("chapters")), all = el("button", "g-allch"), cl = el("div", "g-chips"); all.type = "button"; fs.appendChild(lg); fs.appendChild(all); fs.appendChild(cl); c.appendChild(fs);
    var nq = el("select"), tm = select([0, 15, 20, 30, 45, 60, 90, 120, 180, 240, 300].map(function (x) { return [x, secs(x)]; }), ses.tm != null ? ses.tm : "0"), r = el("div", "g-row"); r.appendChild(field(T("nq"), nq)); r.appendChild(field(T("time"), tm)); c.appendChild(r); var av = el("p", "page-sub g-av"); c.appendChild(av);
    function chosen() { return [].slice.call(cl.querySelectorAll("input:checked")).map(function (x) { return x.value; }); }
    function upd() {
      var on = chosen(), n = avail(s.value, lv.value, on), want = +(nq.value || ses.nq || 10), o = [5, 10, 15, 20, 30, 50, 75, 100].filter(function (x) { return x <= n; }); if (n < 100 && n && o.indexOf(n) < 0) o.push(n);
      nq.innerHTML = ""; o.forEach(function (x) { var p = el("option", null, String(x)); p.value = x; nq.appendChild(p); }); if (o.length) nq.value = o.filter(function (x) { return x <= want; }).pop() || o[0]; av.textContent = T("avail", { n: n }); all.textContent = T(on.length === cl.children.length ? "noch" : "allch");
      cl.querySelectorAll("input").forEach(function (i) { i.parentNode.querySelector("i").textContent = avail(s.value, lv.value, [i.value]); });
    }
    function chaps() {
      [].forEach.call(lv.options, function (x) { x.disabled = x.value !== "std" && !(s.value === "all" ? Object.keys(IX) : [s.value]).some(function (k) { return count(k, 1); }); }); if (lv.selectedOptions[0].disabled) lv.value = "std";
      cl.innerHTML = ""; fs.hidden = s.value === "all"; if (!fs.hidden) { var sv = ses.s === s.value && ses.ch; C.get(s.value).modules.filter(function (m) { return IX[s.value][m.id]; }).forEach(function (m) { var l = el("label"), i = el("input"), t = el("span"); i.type = "checkbox"; i.value = m.id; i.checked = !sv || sv.indexOf(m.id) >= 0; i.onchange = upd; I.html(t, I.tr(m.title)); l.appendChild(i); l.appendChild(t); l.appendChild(el("i")); cl.appendChild(l); }); } upd();
    }
    s.onchange = chaps; lv.onchange = upd; all.onclick = function () { var v = chosen().length !== cl.children.length; cl.querySelectorAll("input").forEach(function (i) { i.checked = v; }); upd(); }; chaps();
    var b = el("button", "btn primary", T("go_create")); b.type = "submit"; c.appendChild(b);
    c.onsubmit = function (e) { e.preventDefault(); var n = n1.value.trim(), on = chosen(); if (!n) { fail(T("need_name")); n1.focus(); return; } if (!nq.value) { fail(T("need_ch")); host.querySelector(".g-msg").scrollIntoView({ block: "center" }); return; } ses.s = s.value; ses.lv = lv.value; ses.ch = s.value === "all" || on.length === cl.children.length ? null : on; ses.nq = +nq.value; ses.tm = +tm.value; create(n, s.value, +nq.value, +tm.value, lv.value, ses.ch); };
    var j = el("form", "card g-card"); j.appendChild(el("h2", null, T("join"))); var cd = el("input", "g-codein"); cd.type = "text"; cd.maxLength = 4; cd.value = urlCode; cd.autocomplete = "off"; cd.setAttribute("autocapitalize", "characters"); cd.dir = "ltr"; j.appendChild(field(T("code"), cd));
    var n2 = nameInput(); j.appendChild(field(T("name"), n2)); var b2 = el("button", "btn primary", T("go_join")); b2.type = "submit"; j.appendChild(b2);
    j.onsubmit = function (e) { e.preventDefault(); var k = cd.value.toUpperCase().replace(/[^A-Z]/g, ""), n = n2.value.trim(); if (k.length !== 4) { fail(T("need_code")); cd.focus(); return; } if (!n) { fail(T("need_name")); n2.focus(); return; } join(n, k); };
    if (urlCode) { w.appendChild(j); w.appendChild(c); } else { w.appendChild(c); w.appendChild(j); }
    host.appendChild(w); host.appendChild(el("p", "page-sub", T("erased")));
  }
  function fail(t) { msg = t; var m = host.querySelector(".g-msg"); m.textContent = t; m.hidden = false; }
  function link() { return location.href.split(/[?#]/)[0] + "?code=" + ses.code; }
  function lobby() {
    var w = el("div", "g-two"), a = el("div", "card g-card g-center"); a.appendChild(el("p", null, T("share"))); var k = el("div", "g-code", ses.code); k.dir = "ltr"; a.appendChild(k);
    if (!LOCAL && window.qrcode && /^https/.test(location.protocol)) { var q = window.qrcode(0, "M"); q.addData(link()); q.make(); var d = el("div", "g-qr"); d.innerHTML = q.createSvgTag({ cellSize: 5, margin: 2, scalable: true }); a.appendChild(d); }
    var cp = btn(T("copy"), function () { navigator.clipboard.writeText(link()).then(function () { cp.textContent = T("copied"); }, function () { window.prompt(T("copy"), link()); }); }); a.appendChild(cp); w.appendChild(a);
    var b = el("div", "card g-card"); b.appendChild(el("h2", "g-count")); b.appendChild(el("ul", "g-players")); var sj = V.s === "all" ? T("all") : I.tr(C.get(V.s).title); b.appendChild(el("p", "page-sub", sj + " | " + T("nq") + ": " + V.n)); b.appendChild(el("p", "page-sub", T(V.lv || "std") + " | " + secs(V.T) + (V.s === "all" ? "" : " | " + (V.ch ? T("nchap", { n: V.ch.length }) : T("allchap")))));
    if (G) { var s = btn(T("start"), function () { s.disabled = true; s.textContent = T("loading"); start(); }, true); b.appendChild(s); } else b.appendChild(el("p", "g-wait", T("wait_start")));
    w.appendChild(b); host.appendChild(w);
  }
  function chip(p) { var c = el("span", "g-pawn", p[1].charAt(0).toUpperCase()); c.style.background = COL[p[6]]; return c; }
  function who(p) { return p[1] + (p[0] === ses.id ? " (" + T("you") + ")" : ""); }
  function ranked() { return V.pl.slice().sort(function (a, b) { return b[2] - a[2] || a[1].localeCompare(b[1]); }); }
  function track(full) {
    var max = V.n * 1000 + Math.max(0, V.n - 2) * 200, r = ranked(), l = r.slice(0, full ? 30 : 8), mine = row(ses.id); if (mine && l.indexOf(mine) < 0) l.push(mine); var t = el("ol", "g-track");
    l.forEach(function (p) { var li = el("li"); if (p[0] === ses.id) li.className = "me"; if (p[8]) li.classList.add("gone"); li.appendChild(el("span", "g-pos", r.indexOf(p) + 1)); li.appendChild(el("span", "g-name", who(p))); var ln = el("span", "g-lane"), c = chip(p), to = Math.min(100, 100 * p[2] / max), from = Math.min(100, 100 * (p[2] - (full ? 0 : p[5])) / max); c.style.setProperty("--p", from / 100); ln.appendChild(c); li.appendChild(ln); li.appendChild(el("span", "g-pts", String(p[2]))); t.appendChild(li); requestAnimationFrame(function () { requestAnimationFrame(function () { c.style.setProperty("--p", to / 100); }); }); });
    return t;
  }
  function question(reveal) {
    var P = (window.SHGamePacks || {})[V.q[0]]; if (!P) { host.appendChild(el("p", "g-wait", T("loading"))); return; }
    var Q = P[V.q[1]], a = me.ans[V.i], c = el("div", "card g-card g-q"), top = el("div", "g-top"); top.appendChild(el("b", null, T("q", { i: V.i + 1, n: V.n }))); top.appendChild(el("span", "g-left")); c.appendChild(top); var ct = chapter(Q.k); if (ct) { var cs = el("div", "g-chn"); I.html(cs, (V.s === "all" ? I.tr(C.get(Q.k.split(".")[0]).title) + " | " : "") + I.tr(ct)); c.appendChild(cs); }
    if (!reveal) { var bar = el("div", "g-bar"); bar.appendChild(el("i")); c.appendChild(bar); }
    var h = el("div", "g-text"); h.dir = "auto"; I.html(h, X(Q.q)); c.appendChild(h); if (Q.v) c.appendChild(fig(Q)); if (Q.m) c.appendChild(el("p", "g-multi", T("multi"))); var os = el("div", "g-opts"); os.dir = "ltr";
    V.q[2].forEach(function (o, k) { var b = el("button", "g-opt"); b.type = "button"; b.appendChild(el("span", "g-let", LET[k])); var t = el("span"); I.html(t, X(Q.o[o])); b.appendChild(t); b.disabled = !!a || reveal; if (a ? isIn(Q, a.o, o) : Q.m && me.pi === V.i && me.pick >> o & 1) b.classList.add("mine"); if (reveal) { if (isIn(Q, Q.a, o)) b.classList.add("right"); else if (a && isIn(Q, a.o, o)) b.classList.add("wrong"); } b.onclick = function () { if (Q.m) pick(o); else answer(o); }; os.appendChild(b); }); c.appendChild(os);
    if (!reveal) { if (Q.m && !a) { var sd = btn(T("submit"), send, true); sd.classList.add("g-send"); sd.disabled = !(me.pi === V.i && me.pick); c.appendChild(sd); } c.appendChild(el("p", "g-wait g-ans")); if (G && a && V.pl.length > 1) c.appendChild(btn(T("reveal"), function () { if (G && G.ph === "q") show(); })); host.appendChild(c); return; }
    var p = row(ses.id), ok = a && a.o === Q.a, v = el("div", "g-verdict " + (ok ? "ok" : "ko")); v.appendChild(el("b", null, T(ok ? "good" : a ? "bad" : "none") + (ok && p ? "  +" + p[5] : "") + (ok && p && p[4] >= 3 ? "  |  " + T("streak", { n: p[4] }) : ""))); if (Q.e) { var e = el("div"); e.dir = "auto"; I.html(e, X(Q.e)); v.appendChild(e); } c.appendChild(v); host.appendChild(c);
    var tr = el("div", "card g-card"); tr.appendChild(track(false)); if (G) { var bs = el("div", "g-btns"); bs.appendChild(btn(V.i + 1 < V.n ? T("next") : T("results"), next, true)); if (V.i + 1 < V.n) bs.appendChild(btn(T("stop"), stop)); tr.appendChild(bs); } host.appendChild(tr);
  }
  function fig(Q) { var d = el("div", "g-figs"); d.dir = "ltr"; d.innerHTML = X(Q.v); return d; }   /* figures come from our own packs, written by scripts/qcm/build.mjs */
  function finish() {
    var r = ranked(), pod = el("div", "g-podium"); [1, 0, 2].forEach(function (k) { var p = r[k]; if (!p) return; var d = el("div", "g-step s" + (k + 1)); d.appendChild(chip(p)); d.appendChild(el("b", null, who(p))); d.appendChild(el("span", null, T("points", { n: p[2] }))); d.appendChild(el("i", null, String(k + 1))); pod.appendChild(d); });
    var c = el("div", "card g-card"); c.appendChild(el("h2", null, T("end"))); c.appendChild(pod); if (r.length > 3) c.appendChild(track(true)); var m = row(ses.id); if (m) c.appendChild(el("p", "g-wait", T("correct_n", { a: m[7], n: V.n }))); if (G) c.appendChild(btn(T("again"), start, true)); c.appendChild(el("p", "page-sub", T("erased"))); host.appendChild(c);
    var bad = Object.keys(me.ans).map(function (i) { return me.ans[i]; }).filter(function (a) { var P = window.SHGamePacks[a.q[0]]; return P && P[a.q[1]].a !== a.o; }), w = el("div", "card g-card"); w.appendChild(el("h2", null, T("review"))); if (!bad.length) w.appendChild(el("p", null, m && m[7] === V.n ? T("perfect") : "")); 
    bad.forEach(function (a) { var Q = window.SHGamePacks[a.q[0]][a.q[1]], d = el("div", "g-err"), t = el("b"); t.dir = "auto"; I.html(t, X(Q.q)); d.appendChild(t); if (Q.v) d.appendChild(fig(Q)); [["yours", a.o, "ko"], ["right", Q.a, "ok"]].forEach(function (x) { var l = el("div", x[2]); l.appendChild(document.createTextNode(T(x[0]) + ": ")); var s = el("span"); s.dir = "auto"; I.html(s, Q.o.filter(function (_, k) { return isIn(Q, x[1], k); }).map(X).join(" ; ")); l.appendChild(s); d.appendChild(l); }); if (Q.t && Q.e) { var ex = el("div"); ex.dir = "auto"; I.html(ex, X(Q.e)); d.appendChild(ex); } var pg = C.page(Q.k); if (pg) { var k = el("a", null, T("lesson") + ": "), kt = el("span"); I.html(kt, I.tr(pg.title)); k.appendChild(kt); k.href = A.href(pg.file); k.target = "_blank"; d.appendChild(k); } w.appendChild(d); });
    if (bad.length || (m && m[7] === V.n)) host.appendChild(w);
  }
  function draw() {
    if (!host) return; var key = [mode, I.lang, V && V.ph, V && V.g, V && V.i, V && !!me.ans[V.i], !!V, msg].join(); if (key === drawn) { tick(); return; } var top = V && drawn.split(",")[2] !== V.ph; drawn = key;
    host.innerHTML = ""; var hd = el("div", "g-head"); hd.appendChild(el("h1", null, T("title"))); if (mode === "game") { hd.appendChild(el("span", "badge type g-badge", ses.code)); hd.appendChild(btn(T("quit"), leave)); } host.appendChild(hd);
    var m = el("p", "g-msg", msg); m.setAttribute("role", "alert"); m.hidden = !msg; host.appendChild(m);
    if (mode === "home") { host.appendChild(el("p", "page-sub", T("sub"))); if (LOCAL) host.appendChild(el("p", "g-local", T("local"))); home(); }
    else if (!V) host.appendChild(el("p", "g-wait", T("joining") + " " + ses.code));
    else if (V.ph === "lobby") lobby(); else if (V.ph === "end") finish(); else question(V.ph === "show");
    if (top) window.scrollTo(0, 0); tick();
  }
  function tick() {
    if (!host || mode !== "game" || !V) return; var m = host.querySelector(".g-msg"), t = !linkUp ? T("offline") : !G && Date.now() - seen > 13000 ? T("lost") : msg; if (m && m.textContent !== t) m.textContent = t; if (m) m.hidden = !t;
    if (V.ph === "lobby") { var ul = host.querySelector(".g-players"); if (!ul) return; var sig = V.pl.map(function (p) { return p[0] + p[1]; }).join(); host.querySelector(".g-count").textContent = T("players") + " (" + V.pl.length + ")"; if (ul._s !== sig) { ul._s = sig; ul.innerHTML = ""; V.pl.forEach(function (p) { var li = el("li"); li.appendChild(chip(p)); li.appendChild(el("span", null, who(p) + (p[0] === V.org ? " | " + T("org") : ""))); ul.appendChild(li); }); } }
    if (V.ph === "q") { var left = Math.max(0, V.T * 1000 - (Date.now() - me.t0)), b = host.querySelector(".g-bar i"), l = host.querySelector(".g-left"), an = host.querySelector(".g-ans"); if (b) { b.style.inlineSize = 100 * left / (V.T * 1000) + "%"; b.classList.toggle("low", left < Math.max(5000, V.T * 100)); } if (l) { var sc = Math.min(V.T, Math.ceil(left / 1000)); l.textContent = V.T < 60 ? T("sec", { n: sc }) : Math.floor(sc / 60) + ":" + ("0" + sc % 60).slice(-2); } if (!left && !me.ans[V.i] && me.pi === V.i && me.pick) { send(); return; } if (an) { var on = V.pl.filter(function (p) { return !p[8]; }), s = (me.ans[V.i] ? T("sent") + " " : "") + T("answered", { a: on.filter(function (p) { return p[3]; }).length, n: on.length }); if (an.textContent !== s) an.textContent = s; } if (!left) host.querySelectorAll(".g-opt").forEach(function (o) { o.disabled = true; }); if (!left && host.querySelector(".g-send")) host.querySelector(".g-send").disabled = true; }
  }
  document.addEventListener("keydown", function (e) { if (!V || V.ph !== "q" || e.ctrlKey || e.metaKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === "Enter" && e.target.tagName !== "BUTTON") { send(); return; } var k = "12345".indexOf(e.key); if (k < 0) k = LET.toLowerCase().indexOf(e.key.toLowerCase()); if (e.key.length === 1 && k >= 0 && V.q[2][k] != null && Date.now() - me.t0 < V.T * 1000) { var P = window.SHGamePacks[V.q[0]]; if (!P) return; if (P[V.q[1]].m) pick(V.q[2][k]); else answer(V.q[2][k]); } });
  window.addEventListener("beforeunload", function (e) { if (G && G.ph !== "end" && Object.keys(G.p).length > 1) { e.preventDefault(); e.returnValue = ""; } });
  window.addEventListener("pagehide", function () { if (net && !G) net.org({ t: "bye", id: ses.id }); });
  window.SHGame = { render: function (h, a) { host = h; A = a; host.classList.add("g-host"); drawn = ""; draw(); }, label: function () { return T("home"); } };
})();
