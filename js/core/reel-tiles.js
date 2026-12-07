/* ============================================================
   Reel tiles: shared by the Home wall and the section rows.

   load()        reels.json, fetched once for the whole page.
   pool({cap})   a set of tiles that play muted while on screen,
                 at most cap() at a time; the rest show posters.
                 No video at all on Save-Data or reduced motion,
                 or once a browser refuses autoplay.
   Tapping a tile announces "reels:open" { index, list }, and
   the full-screen feed (js/reels/feed.js) opens on that list.
   Every pool stops while the feed is open or the tab is hidden.
   ============================================================ */
window.YL = window.YL || {};

YL.reelTiles = (function () {
  "use strict";

  let listPromise;
  function load() {
    listPromise = listPromise || fetch("/reels.json")
      .then(r => (r.ok ? r.json() : Promise.reject(new Error("reels.json " + r.status))));
    return listPromise;
  }

  function pool(opts) {
    const visible = new Set(), playing = new Set();
    const saveData = navigator.connection && navigator.connection.saveData;
    let allowVideo = !saveData && !YL.dom.prefersReducedMotion();
    let paused = false;

    const watcher = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { visible.add(e.target); start(e.target); }
        else { visible.delete(e.target); stop(e.target); }
      });
    }, { threshold: 0.5 });

    function tile(reel, index, list, copy) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "wall-tile";
      button.setAttribute("aria-label", "Play: " + reel.title);
      if (copy) { button.tabIndex = -1; button.setAttribute("aria-hidden", "true"); }
      button.innerHTML = '<img alt="" loading="lazy" decoding="async" width="360" height="640">' +
        '<video muted loop playsinline preload="none" aria-hidden="true"></video>';
      button.firstChild.src = "/reels/" + reel.id + ".webp";
      button.lastChild.dataset.src = "/reels/" + reel.id + ".webm";
      button.addEventListener("click", () => YL.dom.emit("reels:open", { index, list }));
      watcher.observe(button);
      return button;
    }

    function start(button) {
      if (!allowVideo || paused || playing.has(button) || playing.size >= opts.cap()) return;
      const video = button.lastChild;
      playing.add(button);
      video.src = video.dataset.src;
      video.addEventListener("playing", () => button.classList.add("is-playing"), { once: true });
      const p = video.play();
      /* Autoplay refused (iPhone low-power mode, browser settings): stay on
         posters for the rest of the visit instead of retrying. An interrupted
         play (the tile scrolled away mid-start) is not a refusal. */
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

    function pauseAll() { paused = true; Array.from(playing).forEach(stop); }
    function resume() { paused = false; visible.forEach(start); }

    /* Forget every tile, e.g. before the wall is rebuilt as a grid. */
    function reset() {
      pauseAll();
      visible.clear();
      watcher.disconnect();
      paused = false;
    }

    YL.dom.on("reels:open", pauseAll);
    YL.dom.on("reels:closed", resume);
    document.addEventListener("visibilitychange", () => (document.hidden ? pauseAll() : resume()));

    return { tile, reset };
  }

  return { load, pool };
})();
