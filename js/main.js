/* ============================================================
   Boot sequence.
   The videos and the reels build their own markup, so they go
   first; everything else only attaches behaviour to markup already
   in the page. `reveal` stays last, so it sees those new elements.

   Each module starts inside its own try/catch. A single broken
   component should degrade to "that one feature is dead", never
   to a blank page — which is exactly what happened once when a
   removed element left a stale reference in the header.
   ============================================================ */
(function () {
  "use strict";

  function start(name, fn) {
    try { fn(); }
    catch (err) { console.error("YL: " + name + " failed to start", err); }
  }

  start("videos",       () => YL.videos.init());      // builds the videos section
  start("reelsFeed",    () => YL.reelsFeed.init());   // full-screen feed, opened by the tiles
  start("reelWall",     () => YL.reelWall.init());    // 01 Home: the reel wall
  start("reelRow",      () => YL.reelRow.init());     // 07 Clubs: the club reels row
  start("share",        () => YL.share.init());       // 09: "Share this page"
  start("images",       () => YL.images.wireAll());   // every remaining <img data-img>
  start("header",       () => YL.header.init());
  start("mobileMenu",   () => YL.mobileMenu.init());
  start("navSubmenu",   () => YL.navSubmenu.init());
  start("campHistory",  () => YL.campHistory.init());
  start("contactForm",  () => YL.contactForm.init());
  start("donate",       () => YL.donate.init());
  start("reveal",       () => YL.reveal.init());

  start("year", () => { YL.dom.$("#year").textContent = new Date().getFullYear(); });
})();
