/* ============================================================
   Videos.
   Puts the films from YL_VIDEOS (config.js) into their sections:
   04 (#years-film) and any <div data-film>. Nothing is downloaded
   until somebody presses play — until then each slot is a poster
   photograph, exactly like the rest of the page.

   A film is hosted in one of three places, chosen per entry in
   config.js — Google Drive (`drive`), a plain .mp4 under VIDEO_DIR
   such as a Cloudflare R2 bucket (`file`), or Cloudflare Stream
   (`stream`). Only the first two lines of play() differ between
   them; everything else on the page is identical.

   Also starts the silent looping clips (video[data-loop-src]).
   ============================================================ */
window.YL = window.YL || {};

YL.videos = (function () {
  "use strict";

  const PLAY_ICON =
    '<svg viewBox="0 0 24 24" width="30" height="30" fill="#05334C" aria-hidden="true">' +
      '<path d="M8 5v14l11-7z"></path>' +
    '</svg>';

  /* ---------- markup ---------- */

  function posterHtml(video) {
    return '' +
      '<div class="media">' +
        '<span class="scene scene--' + (video.scene || "fire") + '" aria-hidden="true"></span>' +
        '<img data-img="' + video.poster + '" alt="" loading="lazy" decoding="async">' +
      '</div>' +
      '<button class="play js-video" type="button" aria-label="Play: ' + video.title + '">' +
        '<span class="ring" aria-hidden="true">' + PLAY_ICON + '</span>' +
      '</button>';
  }

  function durHtml(video) {
    return video.dur ? '<span class="vdur">' + video.dur + '</span>' : "";
  }

  /* ---------- playback ---------- */

  /* Drive and Stream both hand back their own player in an iframe.
     Drive will not stream to a <video> tag at all — it answers with
     an HTML page, not the file. Built only on the first press, so a
     visitor who watches nothing never contacts either host. */
  function playFrame(slot, video, src) {
    const frame = document.createElement("iframe");
    frame.className = "vframe";
    frame.src = src;
    frame.title = video.title;
    frame.allow = "autoplay; fullscreen; encrypted-media; picture-in-picture";
    frame.setAttribute("allowfullscreen", "");
    frame.referrerPolicy = "no-referrer";

    slot.innerHTML = "";
    slot.appendChild(frame);
    slot.classList.add("is-playing");
  }

  function driveSrc(video) {
    return "https://drive.google.com/file/d/" + video.drive + "/preview";
  }

  /* Cloudflare gives every account its own embed host. The generic
     one still works and is the safe default until somebody pastes
     the account's code into STREAM_CUSTOMER. */
  function streamSrc(video) {
    const host = STREAM_CUSTOMER
      ? "https://" + STREAM_CUSTOMER + ".cloudflarestream.com/"
      : "https://iframe.videodelivery.net/";
    return host + video.stream + "/iframe";
  }

  /* Local file. Sources are tried in the order VIDEO_FORMATS lists
     them; if every one 404s — which is what happens before the file
     has been added — the poster comes back with a line explaining
     why, instead of a black rectangle. */
  /* 1080p only when it would show: a frame wider than ~1100 real
     pixels (a laptop, or a large phone held sideways), never on
     Save-Data. Films without a 1080p copy (hd:false) stay at 720p. */
  function wantsHd(slot, video) {
    if (video.hd === false) return false;
    if (navigator.connection && navigator.connection.saveData) return false;
    return slot.clientWidth * (window.devicePixelRatio || 1) > 1100;
  }

  function playFile(slot, video) {
    const player = document.createElement("video");
    player.className = "vplayer";
    player.controls = true;
    player.autoplay = true;
    player.setAttribute("playsinline", "");
    player.preload = "auto";

    const poster = YL.images.srcFor(video.poster);
    if (poster) player.poster = poster;

    let failed = 0;
    VIDEO_FORMATS.forEach(format => {
      const source = document.createElement("source");
      source.src = VIDEO_DIR + video.file + (format.ext === "webm" && wantsHd(slot, video) ? "-hd" : "") + "." + format.ext;
      if (format.type) source.type = format.type;
      source.addEventListener("error", () => {
        failed += 1;
        if (failed === VIDEO_FORMATS.length) missing(slot, video);
      });
      player.appendChild(source);
    });

    slot.innerHTML = "";
    slot.appendChild(player);
    slot.classList.add("is-playing");

    const attempt = player.play();
    if (attempt && attempt.catch) attempt.catch(() => {});
  }

  function missing(slot, video) {
    slot.classList.remove("is-playing");
    slot.innerHTML = posterHtml(video) +
      '<p class="vmissing" role="status">' +
        "This film has not been added yet. Drop <code>" + video.file + ".mp4</code> " +
        "into the <code>videos/</code> folder — see <code>videos/README.md</code>." +
      "</p>";
    YL.images.wireAll(slot);
    wire(slot, video);
  }

  function play(slot, video) {
    if (video.stream)     playFrame(slot, video, streamSrc(video));
    else if (video.drive) playFrame(slot, video, driveSrc(video));
    else if (video.file)  playFile(slot, video);
  }

  function wire(slot, video) {
    const button = YL.dom.$(".js-video", slot);
    if (button) button.addEventListener("click", () => play(slot, video));
  }

  /* ---------- build ---------- */

  function mount(slot, video) {
    if (!slot || !video) return;
    slot.innerHTML = posterHtml(video);
    YL.images.wireAll(slot);
    wire(slot, video);
  }

  /* Silent looping clips (<video data-loop-src>): play only while on
     screen, never on Save-Data or reduced motion. */
  function loops() {
    const saveData = navigator.connection && navigator.connection.saveData;
    if (saveData || YL.dom.prefersReducedMotion()) return;
    const watcher = new IntersectionObserver(entries => entries.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) {
        if (!v.querySelector("source")) {
          /* WebM first, then the same clip as MP4 for older iPhones. */
          [["webm", "video/webm"], ["mp4", "video/mp4"]].forEach(([ext, type]) => {
            const source = document.createElement("source");
            source.src = v.dataset.loopSrc.replace(/\.webm$/, "." + ext);
            source.type = type;
            v.appendChild(source);
          });
          v.load();
        }
        const p = v.play();
        if (p && p.catch) p.catch(() => {});
      } else v.pause();
    }), { threshold: 0.25 });
    YL.dom.$$("video[data-loop-src]").forEach(v => {
      v.addEventListener("playing", () => v.classList.add("is-playing"), { once: true });
      watcher.observe(v);
    });
  }

  /* 04: the section opens on the short cut (years:true); a button swaps
     the full film into the same frame. 06 and any other section use
     <div data-film="<file>">. */
  function init() {
    if (typeof YL_VIDEOS === "undefined") return;
    const byFile = f => YL_VIDEOS.filter(v => v.file === f)[0];

    mount(YL.dom.$("#years-film"), YL_VIDEOS.filter(v => v.years)[0]);
    YL.dom.$$("[data-film]").forEach(slot => mount(slot, byFile(slot.getAttribute("data-film"))));
    YL.dom.$$(".js-film-swap").forEach(button => button.addEventListener("click", () => {
      const video = byFile(button.getAttribute("data-swap-film"));
      const slot = YL.dom.$(button.getAttribute("data-target"));
      if (video && slot) { play(slot, video); slot.scrollIntoView({ block: "center" }); }
      button.hidden = true;
    }));
    loops();
  }

  return { init };
})();
