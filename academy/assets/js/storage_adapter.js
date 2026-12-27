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

  var Store = {
    persistent: ok,
    get: function (k, def) {
      var all = readAll();
      return Object.prototype.hasOwnProperty.call(all, k) ? all[k] : def;
    },
    set: function (k, v) { var all = readAll(); all[k] = v; writeAll(all); },
    update: function (k, def, fn) { var all = readAll(); var cur = Object.prototype.hasOwnProperty.call(all, k) ? all[k] : def; all[k] = fn(cur); writeAll(all); return all[k]; },
    exportJSON: function () {
      var data = JSON.stringify({ app: "study-hub-academy", version: 1, exportedAt: new Date().toISOString(), state: readAll() }, null, 2);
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
          writeAll(obj.state); done(null);
        } catch (e) { done(e); }
      };
      r.readAsText(file);
    },
    reset: function () { writeAll({}); }
  };
  window.SHStore = Store;
})();
