/* ============================================================
   A section's row of reels, e.g. 07 Clubs:
     <div class="reel-row" data-tag="club"></div>
   Filled with every reel in reels.json carrying that tag. The
   tile on screen plays muted; tapping opens the full-screen feed
   with only this row's reels in it. Tiles: js/core/reel-tiles.js.
   ============================================================ */
window.YL = window.YL || {};

YL.reelRow = (function () {
  "use strict";

  function fill(row, all) {
    const tag = row.getAttribute("data-tag");
    const list = all.filter(r => (r.tags || []).indexOf(tag) !== -1);
    const tiles = YL.reelTiles.pool({ cap: () => 2 });
    list.forEach((reel, i) => row.appendChild(tiles.tile(reel, i, list, false)));
  }

  function init() {
    const rows = YL.dom.$$(".reel-row[data-tag]");
    if (!rows.length) return;
    YL.reelTiles.load()
      .then(all => rows.forEach(row => fill(row, all)))
      .catch(err => console.error("YL: reel rows failed to load", err));
  }

  return { init };
})();
