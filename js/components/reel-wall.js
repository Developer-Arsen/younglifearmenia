/* ============================================================
   01 Home reel wall.
   First: moving columns (the first COLS x PER_COL reels, each
   column's tiles repeated once so the CSS loop has no seam).
   "Show more reels": the wall stops and becomes a still grid of
   the first FIRST reels; every further press adds STEP more,
   on the same page, until every reel is shown.
   Tiles, playback and the feed hand-off: js/core/reel-tiles.js.
   ============================================================ */
window.YL = window.YL || {};

YL.reelWall = (function () {
  "use strict";

  const COLS = 5, PER_COL = 6, FIRST = 24, STEP = 12;
  let wall, home, more, tiles, list = [], shown = 0;

  function buildColumns() {
    const cols = [];
    for (let c = 0; c < COLS; c++) {
      const col = document.createElement("div");
      col.className = "wall-col";
      col.innerHTML = '<div class="wall-track"></div>';
      cols.push(col);
      wall.appendChild(col);
    }
    const count = Math.min(list.length, COLS * PER_COL);
    for (let copy = 0; copy < 2; copy++) {
      for (let i = 0; i < count; i++) {
        cols[i % COLS].firstChild.appendChild(tiles.tile(list[i], i, list, copy === 1));
      }
    }
  }

  function addTiles(n) {
    const end = Math.min(shown + n, list.length);
    const frag = document.createDocumentFragment();
    for (let i = shown; i < end; i++) frag.appendChild(tiles.tile(list[i], i, list, false));
    wall.appendChild(frag);
    shown = end;
    if (more && shown >= list.length) more.parentNode.hidden = true;
  }

  function showMore() {
    if (!wall.classList.contains("is-grid")) {
      tiles.reset();
      wall.innerHTML = "";
      wall.classList.add("is-grid");
      if (home) home.classList.add("is-grid");
      addTiles(FIRST);
      wall.scrollIntoView({ behavior: YL.dom.prefersReducedMotion() ? "auto" : "smooth" });
      return;
    }
    addTiles(STEP);
  }

  function init() {
    wall = YL.dom.$("#reel-wall");
    if (!wall) return;
    home = wall.closest(".home");
    more = YL.dom.$("#wall-more");
    tiles = YL.reelTiles.pool({ cap: () => (window.innerWidth >= 900 ? 8 : 3) });

    YL.reelTiles.load()
      .then(data => {
        list = data;
        buildColumns();
        if (more) more.addEventListener("click", showMore);
      })
      .catch(err => console.error("YL: reel wall failed to load", err));

    /* The drift stops while the feed is open, like the videos. */
    YL.dom.on("reels:open", () => wall.classList.add("is-paused"));
    YL.dom.on("reels:closed", () => wall.classList.remove("is-paused"));
  }

  return { init };
})();
