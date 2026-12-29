/* Safe storage for file:// pages: localStorage when allowed, in-memory fallback otherwise.
   All academy state lives under one key so it can be exported and imported as JSON. */
(function () {
  "use strict";
  var KEY = "studyhub_academy_v1";
  var mem = {};
  var ok = false;
  try {
    var t = "__sha_test__";
    window.localStorage.setItem(t, "1");
    window.localStorage.removeItem(t);
    ok = true;
  } catch (e) { ok = false; }

  function readAll() {
    if (!ok) return mem;
    try { return JSON.parse(window.localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; }
  }
  function writeAll(obj) {
    if (!ok) { mem = obj; return; }
    try { window.localStorage.setItem(KEY, JSON.stringify(obj)); } catch (e) { mem = obj; }
  }

  /* personal notes: one entry per page, apart from the main state so that long drawings do not slow it down */
  var NK = "sh_notes:", nmem = {};
  function allNotes() { var o = {}, i, k; if (!ok) return nmem; for (i = 0; i < localStorage.length; i++) { k = localStorage.key(i); if (k.indexOf(NK) === 0) o[k.slice(NK.length)] = notes.get(k.slice(NK.length)); } return o; }
  var notes = {
    key: function (id) { return NK + id; },
    get: function (id) { if (!ok) return nmem[id] || []; try { var v = JSON.parse(localStorage.getItem(NK + id) || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; } },
    set: function (id, list) { if (!ok) { nmem[id] = list; return true; } try { if (list.length) localStorage.setItem(NK + id, JSON.stringify(list)); else localStorage.removeItem(NK + id); return true; } catch (e) { return false; } }
  };

  var Store = {
    persistent: ok,
    notes: notes,
    get: function (k, def) {
      var all = readAll();
      return Object.prototype.hasOwnProperty.call(all, k) ? all[k] : def;
    },
    set: function (k, v) { var all = readAll(); all[k] = v; writeAll(all); },
    update: function (k, def, fn) { var all = readAll(); var cur = Object.prototype.hasOwnProperty.call(all, k) ? all[k] : def; all[k] = fn(cur); writeAll(all); return all[k]; },
    exportJSON: function () {
      var data = JSON.stringify({ app: "study-hub-academy", version: 1, exportedAt: new Date().toISOString(), state: readAll(), notes: allNotes() }, null, 2);
      var blob = new Blob([data], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "study-hub-academy-backup.json";
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    },
    importJSON: function (file, done) {
      var r = new FileReader();
      r.onload = function () {
        try {
          var obj = JSON.parse(r.result);
          if (!obj || obj.app !== "study-hub-academy" || typeof obj.state !== "object") throw new Error("bad file");
          writeAll(obj.state);
          var lost = 0, n = obj.notes || {}; Object.keys(n).forEach(function (id) { /* add to the notes already here, never replace them */
            if (!Array.isArray(n[id])) return; var have = {}, cur = notes.get(id); cur.forEach(function (x) { have[x.id] = 1; });
            if (!notes.set(id, cur.concat(n[id].filter(function (x) { return x && x.a && x.d && !have[x.id]; })))) lost++;
          });
          if (lost) throw new Error("storage full"); done(null);
        } catch (e) { done(e); }
      };
      r.readAsText(file);
    },
    reset: function () { writeAll({}); }
  };
  window.SHStore = Store;
})();
