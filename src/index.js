/* ============================================================
   Worker entry point. The site and its media, one Worker.

   1. /video/<id>.webm|.mp4  -> a film (<id>-hd.webm: 1080p); /video/<id>.webp -> its poster
   2. /reels/<name>.webm|.mp4 -> a reel (MP4 = fallback)
      /reels/<name>.webp     -> that reel's poster
   3. everything else        -> the static assets in dist/

   The R2 bucket is private and never listable: only the keys
   built below can be read, and only through this Worker.
   Static assets are matched before this Worker runs, so in
   practice only /video/*, /reels/* and genuine 404s reach it.
   ============================================================ */
import { serveMedia } from "./media.js";

const YEAR = 31536000;

/* The films. webm is 720p (~30-65 MB) for phones; hd is 1080p for
   large screens; mp4 is a 720p H.264 copy, the fallback for browsers
   that cannot play WebM (older iPhones). */
const FILMS = {
  "camp-tour":      { webm: "films/camp-tour.webm",      hd: "films/camp-tour-1080-v2.webm",      mp4: "films/camp-tour-720.mp4" },
  "25-years":       { webm: "films/25-years.webm",       hd: "films/25-years-1080-v2.webm",       mp4: "films/25-years-720.mp4" },
  "younglife-2":    { webm: "films/younglife-2.webm",    mp4: "videos/YoungLife-2-New.mp4" },
  "25-years-short": { webm: "films/25-years-short.webm", hd: "films/25-years-short-1080-v2.webm", mp4: "films/25-years-short-720.mp4" },  /* 04 */
  "camp-aerial":    { webm: "films/camp-aerial.webm", mp4: "films/camp-aerial-720.mp4" },     /* 06: silent drone loop */
};

/* Posters are cached for a year, so a new poster gets a new key. */
const POSTER = "_poster-v3.webp";

/* Hosts allowed to embed our media. A request whose Referer is
   some other site gets a 403, so nobody can hotlink the videos. */
const OWN_HOSTS = /(^|\.)younglifearmenia\.com$|\.workers\.dev$|^localhost$|^127\.0\.0\.1$/;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (!path.startsWith("/video/") && !path.startsWith("/reels/")) {
      return env.ASSETS.fetch(request);
    }

    const referer = request.headers.get("Referer");
    if (referer && !OWN_HOSTS.test(safeHost(referer))) {
      return new Response("Forbidden", { status: 403 });
    }

    if (path.startsWith("/video/")) {
      /* /video/camp-tour.webm (720p), /video/camp-tour-hd.webm (1080p),
         .mp4, .webp (its poster); /video/camp-tour (= mp4) */
      const m = /^\/video\/([a-z0-9-]+?)(-hd)?(?:\.(webm|mp4|webp))?$/.exec(path);
      const film = m && FILMS[m[1]];
      if (!film) return notFound();
      const ext = m[3] || "mp4";
      if (ext === "webp") return serveMedia(request, env, ctx, "films/" + m[1] + POSTER, YEAR);
      const key = m[2] ? (ext === "webm" && film.hd) : film[ext];
      if (!key) return notFound();
      return serveMedia(request, env, ctx, key, ext === "webm" ? YEAR : 86400);
    }

    /* /reels/hiking-day7.webm, .mp4 (the fallback) and .webp (its poster) */
    const m = /^\/reels\/([a-z0-9-]{1,80})\.(webm|mp4|webp)$/.exec(path);
    if (!m) return notFound();
    const key = m[2] === "webp" ? "reels/" + m[1] + "_poster.webp" : "reels/" + m[1] + "." + m[2];
    return serveMedia(request, env, ctx, key, YEAR);
  },
};

function safeHost(value) {
  try { return new URL(value).hostname; } catch { return ""; }
}

function notFound() {
  return new Response("Not found", { status: 404 });
}
