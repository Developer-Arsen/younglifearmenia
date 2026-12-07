
/* ---- js/core/dom.js ---- */
/* ============================================================
   DOM helpers + a tiny event bus.
   Every module below hangs off the single global `YL`, so load
   order is the only dependency management this site needs.
   ============================================================ */
window.YL = window.YL || {};

YL.dom = (function () {
  "use strict";

  const $  = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.prototype.slice.call((ctx || document).querySelectorAll(sel));

  /* Modules never call each other directly — they announce and listen.
     Language change, for example, is broadcast once and picked up by
     the lightbox and the mobile menu independently. */
  const emit = (name, detail) => document.dispatchEvent(new CustomEvent(name, { detail: detail }));
  const on   = (name, fn) => document.addEventListener(name, fn);

  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Used by the menu and the lightbox, which must not scroll the page behind them. */
  const lockScroll   = () => { document.body.style.overflow = "hidden"; };
  const unlockScroll = () => { document.body.style.overflow = ""; };

  return { $, $$, emit, on, prefersReducedMotion, lockScroll, unlockScroll };
})();

/* ---- js/core/reel-sources.js ---- */
/* ============================================================
   Reel sources: WebM first, MP4 as the fallback.
   Every reel exists twice in R2 (/reels/<id>.webm and .mp4). The
   browser plays the first <source> it supports, so most get the
   smaller WebM and anything that can't play WebM (older iPhones)
   quietly takes the MP4. Used by the wall, the rows and the feed.

   attach(video, id, onFail)  add both sources (once) and load
   detach(video)              drop them so the download stops
   attached(video)            true while sources are in place
   onFail runs only when neither file can play.
   ============================================================ */
window.YL = window.YL || {};

YL.reelSources = (function () {
  "use strict";

  const FORMATS = [
    { ext: "webm", type: "video/webm" },
    { ext: "mp4",  type: "video/mp4" }
  ];

  function attached(video) {
    return !!video.querySelector("source");
  }

  function attach(video, id, onFail) {
    if (attached(video)) return;
    FORMATS.forEach((f, i) => {
      const source = document.createElement("source");
      source.src = "/reels/" + id + "." + f.ext;
      source.type = f.type;
      if (onFail && i === FORMATS.length - 1) source.addEventListener("error", onFail);
      video.appendChild(source);
    });
    video.load();
  }

  function detach(video) {
    if (!attached(video)) return;
    video.pause();
    YL.dom.$$("source", video).forEach(s => s.remove());
    video.removeAttribute("src");
    video.load();
  }

  return { attach, detach, attached };
})();

/* ---- js/reels/grid.js ---- */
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

/* ---- js/reels/feed.js ---- */
/* ============================================================
   Reels feed — full screen, swipe up for the next one.
   Opens on "reels:open" {index}. Slides are added 10 at a time.

   What keeps it light on an old phone:
   - only the reel on screen plays; the next two preload;
   - reels more than three away are unloaded (src removed), so
     memory stays flat however far somebody scrolls;
   - every slide shows its poster until its video is ready.
   Starts muted (browsers block autoplay with sound); one tap on
   the sound button unmutes this and every following reel.
   ============================================================ */
window.YL = window.YL || {};

YL.reelsFeed = (function () {
  "use strict";

  const PAGE = 10, PRELOAD = 2, KEEP = 3;
  let reels = [], slides = [], muted = true, active = -1;
  let feed, track, soundBtn, watcher;

  function slide(reel) {
    const el = document.createElement("section");
    el.className = "reel";
    el.innerHTML =
      '<video class="reel-video" playsinline loop muted preload="none"></video>' +
      '<p class="reel-title"></p>' +
      '<p class="reel-error" hidden>This video cannot play on this device.</p>';
    const video = el.firstChild;
    video.poster = "/reels/" + reel.id + ".webp";
    video.dataset.reel = reel.id;
    el.querySelector(".reel-title").textContent = reel.title;
    video.addEventListener("click", () => (video.paused ? play(video) : video.pause()));
    watcher.observe(el);
    return el;
  }

  function addPage() {
    const start = slides.length, end = Math.min(start + PAGE, reels.length);
    for (let i = start; i < end; i++) {
      const el = slide(reels[i]);
      el.dataset.index = i;
      slides.push(el);
      track.appendChild(el);
    }
  }

  /* WebM first, MP4 fallback (js/core/reel-sources.js). The message
     shows only if neither file can play on this device. */
  function load(video, eager) {
    video.preload = eager ? "auto" : "metadata";
    YL.reelSources.attach(video, video.dataset.reel, () => {
      video.parentNode.querySelector(".reel-error").hidden = false;
    });
  }

  function unload(video) {
    YL.reelSources.detach(video);
  }

  function play(video) {
    video.muted = muted;
    const p = video.play();
    if (p && p.catch) p.catch(() => {});
  }

  function activate(index) {
    if (index === active) return;
    active = index;
    if (index >= slides.length - PRELOAD - 1) addPage();
    slides.forEach((el, i) => {
      const video = el.firstChild, d = i - index;
      if (d === 0) { load(video, true); play(video); }
      else if (d > 0 && d <= PRELOAD) { video.pause(); load(video, true); }
      else if (Math.abs(d) > KEEP) unload(video);
      else video.pause();
    });
  }

  /* A section can open the feed on its own list (e.g. only club reels). */
  function useList(list) {
    if (!list || list === reels) return;
    slides.forEach(el => { unload(el.firstChild); watcher.unobserve(el); });
    track.innerHTML = "";
    slides = [];
    reels = list;
  }

  function open(index, list) {
    useList(list);
    while (slides.length <= index + PRELOAD && slides.length < reels.length) addPage();
    feed.hidden = false;
    YL.dom.lockScroll();
    history.pushState({ reelsFeed: true }, "");
    track.scrollTop = slides[index].offsetTop;
    activate(index);
    YL.dom.$("#feed-close").focus();
  }

  function close() {
    if (feed.hidden) return;
    slides.forEach(el => unload(el.firstChild));
    feed.hidden = true;
    active = -1;
    YL.dom.unlockScroll();
    YL.dom.emit("reels:closed");
  }

  function toggleSound() {
    muted = !muted;
    soundBtn.setAttribute("aria-pressed", String(!muted));
    soundBtn.setAttribute("aria-label", muted ? "Turn sound on" : "Turn sound off");
    soundBtn.textContent = muted ? "🔇" : "🔊";
    const current = slides[active] && slides[active].firstChild;
    if (current) play(current);
  }

  /* list is the default for "reels:open" events that carry none. */
  function init(list) {
    if (watcher) return;
    feed = YL.dom.$("#feed");
    track = YL.dom.$("#feed-track");
    soundBtn = YL.dom.$("#feed-sound");
    if (!feed || !track) return;
    reels = list || [];

    /* The slide that is at least 60% on screen is the one playing. */
    watcher = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) activate(Number(e.target.dataset.index)); });
    }, { root: track, threshold: 0.6 });

    YL.dom.on("reels:open", e => open(e.detail.index, e.detail.list));
    soundBtn.addEventListener("click", toggleSound);
    /* Close = go back, so the phone's back button closes the feed too. */
    YL.dom.$("#feed-close").addEventListener("click", () => history.back());
    window.addEventListener("popstate", close);
    document.addEventListener("keydown", e => {
      if (feed.hidden) return;
      if (e.key === "Escape") history.back();
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const next = Math.max(0, active + (e.key === "ArrowDown" ? 1 : -1));
        if (slides[next]) track.scrollTo({ top: slides[next].offsetTop, behavior: "smooth" });
      }
    });
  }

  return { init };
})();

/* ---- js/reels/main.js ---- */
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
