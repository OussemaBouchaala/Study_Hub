/* Offline spaced repetition (SM-2 style) for flashcards and missed quiz questions.
   Cards: { id, subject, front, back, ef, reps, interval, due } stored in SHStore "srs". front/back are {en,fr,aeb} or strings. */
(function () {
  "use strict";
  var DAY = 86400000;
  var store = window.SHStore;
  function all() { return store.get("srs", {}); }
  function save(cards) { store.set("srs", cards); }
  function today() { var d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }

  var SRS = {
    add: function (id, subject, front, back) {
      var cards = all();
      if (!cards[id]) { cards[id] = { id: id, subject: subject, front: front, back: back, ef: 2.5, reps: 0, interval: 0, due: today() }; save(cards); }
    },
    /* grade: 0 = again, 3 = hard, 4 = good, 5 = easy */
    review: function (id, grade) {
      var cards = all(); var c = cards[id]; if (!c) return;
      if (grade < 3) { c.reps = 0; c.interval = 1; }
      else {
        c.reps += 1;
        c.interval = c.reps === 1 ? 1 : c.reps === 2 ? 6 : Math.round(c.interval * c.ef);
        c.ef = Math.max(1.3, c.ef + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02)));
      }
      c.due = today() + c.interval * DAY;
      save(cards);
    },
    due: function (subject, cap) {
      var now = today() + DAY - 1; var list = [];
      var cards = all();
      Object.keys(cards).forEach(function (k) { var c = cards[k]; if ((!subject || c.subject === subject) && c.due <= now) list.push(c); });
      list.sort(function (a, b) { return a.due - b.due; });
      return list.slice(0, cap || 20);
    },
    count: function (subject) { return SRS.due(subject, 9999).length; }
  };
  window.SHSRS = SRS;
})();
