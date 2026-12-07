/* ============================================================
   Reel wall — the moving columns of reels under the hero.
   Built from reels.json: the first COLS x PER_COL reels, spread
   over columns that drift slowly up or down (CSS animation, each
   column's tiles repeated once so the loop has no seam).

   Tiles on screen play muted; the rest are posters. At most
   cap() play at once (fewer on phones), and none on Save-Data
   or reduced motion. Tapping a tile announces "reels:open" and
   the full-screen feed (js/reels/feed.js) takes over.
   ============================================================ */
window.YL = window.YL || {};

YL.reelWall = (function () {
  "use strict";

  const COLS = 5, PER_COL = 6;
  const visible = new Set(), playing = new Set();
  let wall, watcher, allowVideo = true, paused = false;

  const cap = () => (window.innerWidth >= 900 ? 8 : 3);

  function tile(reel, index, copy) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "wall-tile";
    button.setAttribute("aria-label", "Play: " + reel.title);
    if (copy) { button.tabIndex = -1; button.setAttribute("aria-hidden", "true"); }
    button.innerHTML = '<img alt="" loading="lazy" decoding="async" width="360" height="640">' +
      '<video muted loop playsinline preload="none" aria-hidden="true"></video>';
    button.firstChild.src = "/reels/" + reel.id + ".webp";
    button.lastChild.dataset.src = "/reels/" + reel.id + ".webm";
    button.addEventListener("click", () => YL.dom.emit("reels:open", { index }));
    return button;
  }

  function start(button) {
    if (!allowVideo || paused || playing.has(button) || playing.size >= cap()) return;
    const video = button.lastChild;
    playing.add(button);
    video.src = video.dataset.src;
    video.addEventListener("playing", () => button.classList.add("is-playing"), { once: true });
    const p = video.play();
    /* Autoplay refused (iPhone low-power mode, browser settings):
       stay on posters for the rest of the visit instead of retrying. */
    if (p && p.catch) p.catch(err => {
      if (err && err.name === "NotAllowedError") { allowVideo = false; stop(button); }
    });
  }

  function stop(button) {
    if (!playing.delete(button)) return;
    const video = button.lastChild;
    button.classList.remove("is-playing");
    video.pause();
    video.removeAttribute("src");
    video.load();
    visible.forEach(start);              // hand the freed slot to a visible poster
  }

  function pauseAll() {
    paused = true;
    wall.classList.add("is-paused");
    Array.from(playing).forEach(stop);
  }

  function resume() {
    paused = false;
    wall.classList.remove("is-paused");
    visible.forEach(start);
  }

  function build(list) {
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
        const button = tile(list[i], i, copy === 1);
        cols[i % COLS].firstChild.appendChild(button);
        watcher.observe(button);
      }
    }
  }

  function init() {
    wall = YL.dom.$("#reel-wall");
    if (!wall) return;

    const saveData = navigator.connection && navigator.connection.saveData;
    allowVideo = !saveData && !YL.dom.prefersReducedMotion();

    watcher = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { visible.add(e.target); start(e.target); }
        else { visible.delete(e.target); stop(e.target); }
      });
    }, { threshold: 0.5 });

    fetch("/reels.json")
      .then(r => (r.ok ? r.json() : Promise.reject(new Error("reels.json " + r.status))))
      .then(list => {
        build(list);
        YL.reelsFeed.init(list);
      })
      .catch(err => console.error("YL: reel wall failed to load", err));

    YL.dom.on("reels:open", pauseAll);
    YL.dom.on("reels:closed", resume);
    document.addEventListener("visibilitychange", () => (document.hidden ? pauseAll() : resume()));
  }

  return { init };
})();
