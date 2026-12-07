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
    video.dataset.src = "/reels/" + reel.id + ".webm";
    el.querySelector(".reel-title").textContent = reel.title;
    video.addEventListener("error", () => { el.querySelector(".reel-error").hidden = false; });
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

  function load(video, eager) {
    if (!video.getAttribute("src")) { video.src = video.dataset.src; }
    video.preload = eager ? "auto" : "metadata";
  }

  function unload(video) {
    if (!video.getAttribute("src")) return;
    video.pause();
    video.removeAttribute("src");
    video.load();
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
