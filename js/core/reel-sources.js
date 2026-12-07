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
