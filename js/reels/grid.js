/* ============================================================
   Reels grid — the preview page.
   One poster per reel (a ~50-120 KB WebP), built 12 at a time:
   the next 12 are added when the visitor scrolls near the end,
   so a phone never downloads 65 posters it will not look at.
   Tapping a poster announces "reels:open" with its index; the
   feed (feed.js) listens for it. No video loads on this page.
   ============================================================ */
window.YL = window.YL || {};

YL.reelsGrid = (function () {
  "use strict";

  const PAGE = 12;
  let reels = [];
  let shown = 0;
  let grid, more, watcher;

  function card(reel, index) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "reel-card";
    button.setAttribute("aria-label", "Play: " + reel.title);

    const img = document.createElement("img");
    img.src = "/reels/" + reel.id + ".webp";
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    img.width = 360;
    img.height = 640;

    const title = document.createElement("span");
    title.className = "reel-card-title";
    title.textContent = reel.title;

    button.append(img, title);
    button.addEventListener("click", () => YL.dom.emit("reels:open", { index }));
    return button;
  }

  function nextPage() {
    const end = Math.min(shown + PAGE, reels.length);
    const frag = document.createDocumentFragment();
    for (let i = shown; i < end; i++) frag.appendChild(card(reels[i], i));
    grid.appendChild(frag);
    shown = end;
    if (shown >= reels.length && watcher) watcher.disconnect();
  }

  function init(list) {
    grid = YL.dom.$("#reels-grid");
    more = YL.dom.$("#reels-more");
    if (!grid) return;

    reels = list;
    nextPage();

    /* Load the next page a screen before the visitor reaches it. */
    if (more && "IntersectionObserver" in window) {
      watcher = new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting)) nextPage();
      }, { rootMargin: "100% 0px" });
      watcher.observe(more);
    } else {
      while (shown < reels.length) nextPage();
    }
  }

  return { init };
})();
