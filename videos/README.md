---
name: videos
description: Films and reels live in the private R2 bucket `younglifearmenia`, served by the Worker. This folder is empty.
---

# Videos

**This folder is empty on purpose.** Every video is in the **private** R2
bucket `younglifearmenia` and reaches visitors only through the Worker
(`src/index.js`). The bucket is never public and cannot be listed.

| URL | R2 key | What |
|---|---|---|
| `/video/<id>.webm` | `films/<id>.webm` | film, WebM (~40-65 MB) — tried first |
| `/video/<id>-hd.webm` | `films/<id>-1080-v2.webm` | film, 1080p — large screens only |
| `/video/<id>.mp4` (or `/video/<id>`) | `films/<id>-720.mp4` | film, 720p H.264 — fallback when WebM can't play |
| `/video/<id>.webp` | `films/<id>_poster-v3.webp` | film poster |
| `/reels/<id>.webm` | `reels/<id>.webm` | a reel (~1-15 MB) |
| `/reels/<id>.mp4` | `reels/<id>.mp4` | the same reel as H.264 — fallback when WebM can't play |
| `/reels/<id>.webp` | `reels/<id>_poster.webp` | that reel's poster |

Film ids (`camp-tour`, `25-years`, `younglife-2`) are listed in `FILMS` in
`src/index.js`. Reel ids are listed in `reels.json` at the repo root.

## How it works

1. The Worker reads the object from R2 and answers byte ranges (206), so
   seeking works.
2. The first request in each Cloudflare location stores the whole file in
   that location's edge cache; later requests there never touch R2
   (`X-Media-Cache: HIT`).
3. Requests whose `Referer` is another site get a 403 (no hotlinking).
4. A WAF rule caps `/video/*` and `/reels/*` at 100 requests per 10 s per
   IP (`cloudflare-tf`, `zones/younglifearmenia.com/rate_limit_media.tf`).

## Video format

- **WebM: VP9 + Opus**, short side 720 px. Reels max 30 fps, films 25 fps.
- iPhone HDR clips are tone-mapped to normal (SDR) colour.
- Poster: one WebP frame per video.
- Cache headers are `immutable` for a year, so **never overwrite a file
  under the same name** — upload it under a new name and update the list.

## To add a reel

1. Convert it (same settings as above) to `<id>.webm`, `<id>.mp4` (H.264 720p, AAC, `-movflags +faststart`) and `<id>_poster.webp`;
   `<id>` is lowercase letters, digits and dashes.
2. Upload both:
   ```bash
   npx wrangler r2 object put younglifearmenia/reels/<id>.webm --file <id>.webm --remote \
     --content-type video/webm --cache-control "public, max-age=31536000, immutable"
   npx wrangler r2 object put younglifearmenia/reels/<id>_poster.webp --file <id>_poster.webp --remote \
     --content-type image/webp --cache-control "public, max-age=31536000, immutable"
   ```
3. Add `{ "id": "<id>", "title": "..." }` to `reels.json` (order = order on the page).
4. Redeploy.

## To change or add a film

1. Upload `films/<id>.webm` (and, for old iPhones, an MP4 under `videos/`).
2. Add or update the entry in `FILMS` in `src/index.js` and in `YL_VIDEOS`
   in `js/config.js`.
3. Redeploy.
