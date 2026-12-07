/* ============================================================
   01 Home reel wall.
   First: moving columns. The wall builds exactly as many columns
   as the screen shows (2 on phones, up to 5), and spreads the
   first ON_WALL reels across them, so a phone sees 20 different
   reels per column before one comes round again. Each column's
   tiles are repeated once so the CSS loop has no seam, and its
   speed follows its length (SECONDS_PER_TILE).
   "Show more reels": the wall stops and becomes a still grid of
   the first FIRST reels; every further press adds STEP more,
   on the same page, until every reel is shown.
   Tiles, playback and the feed hand-off: js/core/reel-tiles.js.
   ============================================================ */
window.YL = window.YL || {};

YL.reelWall = (function () {
  "use strict";

  const ON_WALL = 40, SECONDS_PER_TILE = 10, FIRST = 24, STEP = 12;
  let wall, home, more, tiles, list = [], shown = 0, built = 0;

  /* How many columns the CSS grid has at this width (css/responsive.css). */
  function columnCount() {
    return getComputedStyle(wall).gridTemplateColumns.split(" ").filter(Boolean).length || 2;
  }

  function buildColumns() {
    const n = columnCount();
    if (n === built) return;
    built = n;
    tiles.reset();
    wall.innerHTML = "";

    const count = Math.min(list.length, ON_WALL);
    const cols = [];
    for (let c = 0; c < n; c++) {
      const col = document.createElement("div");
      col.className = "wall-col";
      col.innerHTML = '<div class="wall-track"></div>';
      col.style.setProperty("--wall-speed", Math.ceil(count / n) * SECONDS_PER_TILE + "s");
      cols.push(col);
      wall.appendChild(col);
    }
    for (let copy = 0; copy < 2; copy++) {
      for (let i = 0; i < count; i++) {
        cols[i % n].firstChild.appendChild(tiles.tile(list[i], i, list, copy === 1));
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
        /* Club reels have their own row in 07 Clubs, so Home doesn't repeat them. */
        list = data.filter(r => (r.tags || []).indexOf("club") === -1);
        buildColumns();
        if (more) more.addEventListener("click", showMore);
        /* Rotating a phone or resizing a window can change the column count. */
        let timer;
        window.addEventListener("resize", () => {
          clearTimeout(timer);
          timer = setTimeout(() => { if (!wall.classList.contains("is-grid")) buildColumns(); }, 250);
        });
      })
      .catch(err => console.error("YL: reel wall failed to load", err));

    /* The drift stops while the feed is open, like the videos. */
    YL.dom.on("reels:open", () => wall.classList.add("is-paused"));
    YL.dom.on("reels:closed", () => wall.classList.remove("is-paused"));
  }

  return { init };
})();
