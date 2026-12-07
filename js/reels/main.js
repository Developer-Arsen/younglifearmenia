/* ============================================================
   Reels page boot. Loads reels.json once, hands the list to the
   grid and the feed. Each starts inside its own try/catch, as on
   the homepage, so one failing never blanks the page.
   ============================================================ */
(function () {
  "use strict";

  function start(name, fn) {
    try { fn(); }
    catch (err) { console.error("YL: " + name + " failed to start", err); }
  }

  fetch("/reels.json")
    .then(r => (r.ok ? r.json() : Promise.reject(new Error("reels.json " + r.status))))
    .then(list => {
      start("reelsFeed", () => YL.reelsFeed.init(list));   // listens first
      start("reelsGrid", () => YL.reelsGrid.init(list));
    })
    .catch(err => {
      console.error("YL: reels failed to load", err);
      const grid = YL.dom.$("#reels-grid");
      if (grid) grid.innerHTML = '<p class="lead">The reels could not be loaded. Please try again later.</p>';
    });
})();
