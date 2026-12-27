/* Single source of truth for ordering and metadata.
   Each subject registers itself from assets/curriculum/<subject>.js (one file per subject, so builders never edit the same file).
   Order inside a subject = module order, then page order. That order drives the guided lock.

   SHCurriculum.subject({
     id: "planif", code: "POR", accent: "#0072B2", exam: "2027-01-04", teacher: "Meriem Afif",
     photo: "assets/img/photos/planif/hero.webp", photoCredit: "...",
     title: {en, fr, aeb}, summary: {en, fr, aeb},
     modules: [{ id: "m0", title: {en, fr, aeb}, pages: [
       { id: "p01", type: "story" | "lesson" | "lab" | "quiz" | "exam" | "td", min: 8, title: {en, fr, aeb} }
     ]}]
   });
   Page files live at pages/<subject>/<module>/<page>.html. Global page key: "<subject>.<module>.<page>". */
(function () {
  "use strict";
  var subjects = [];
  var byId = {};
  var C = {
    subjects: subjects,
    subject: function (s) {
      s.modules.forEach(function (m, mi) {
        m.index = mi;
        m.pages.forEach(function (p, pi) {
          p.key = s.id + "." + m.id + "." + p.id;
          p.subject = s.id; p.module = m.id; p.mindex = mi; p.pindex = pi;
          p.file = "pages/" + s.id + "/" + m.id + "/" + p.id + ".html";
        });
      });
      s.sequence = [];
      s.modules.forEach(function (m) { m.pages.forEach(function (p) { s.sequence.push(p); }); });
      subjects.push(s); byId[s.id] = s;
      subjects.sort(function (a, b) { return (a.exam || "").localeCompare(b.exam || ""); });
    },
    get: function (id) { return byId[id]; },
    page: function (key) {
      var parts = String(key).split(".");
      var s = byId[parts[0]]; if (!s) return null;
      for (var i = 0; i < s.sequence.length; i++) if (s.sequence[i].key === key) return s.sequence[i];
      return null;
    }
  };
  window.SHCurriculum = C;
  window.SHContent = window.SHContent || { pages: {}, page: function (key, data) { this.pages[key] = data; } };
  window.SHSims = window.SHSims || {};
  window.SHGlossary = window.SHGlossary || {};
})();
