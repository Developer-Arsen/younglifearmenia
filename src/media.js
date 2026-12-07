/* ============================================================
   Serve one object out of the private R2 bucket.

   - Byte ranges (206), so seeking and iPhone playback work.
   - Edge cache: the first request in a Cloudflare location reads
     R2 and stores the whole file in that location's cache; every
     later request there, ranged or not, is answered from cache
     without touching R2. A flood of requests mostly lands here.
   ============================================================ */

const MEDIA_TYPES = { webm: "video/webm", mp4: "video/mp4", webp: "image/webp" };

export async function serveMedia(request, env, ctx, key, maxAge) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method not allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
  }

  const ext = key.split(".").pop();
  const base = {
    "Content-Type": MEDIA_TYPES[ext] || "application/octet-stream",
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=" + maxAge + (maxAge >= 31536000 ? ", immutable" : ""),
  };

  /* One cache entry per object, whatever URL or Range asked for it. */
  const origin = new URL(request.url).origin;
  const cacheUrl = origin + "/__media/" + key;
  const cache = caches.default;
  const range = request.headers.get("Range");

  const lookup = new Request(cacheUrl, { headers: range ? { Range: range } : {} });
  const hit = await cache.match(lookup);
  if (hit) {
    const res = new Response(request.method === "HEAD" ? null : hit.body, hit);
    res.headers.set("X-Media-Cache", "HIT");
    return res;
  }

  const head = await env.MEDIA.head(key);
  if (!head) return new Response("Not found", { status: 404 });
  const size = head.size;

  /* Fill the cache in the background with the full object, so the
     visitor's own (often ranged) request is not held up by it. */
  ctx.waitUntil((async () => {
    const full = await env.MEDIA.get(key);
    if (!full) return;
    await cache.put(cacheUrl, new Response(full.body, {
      headers: { ...base, "Content-Length": String(size) },
    }));
  })());

  const miss = { ...base, "X-Media-Cache": "MISS" };

  if (request.method === "HEAD") {
    return new Response(null, { headers: { ...miss, "Content-Length": String(size) } });
  }

  if (range) {
    const span = parseRange(range, size);
    if (!span) {
      return new Response("Range not satisfiable", {
        status: 416, headers: { ...miss, "Content-Range": "bytes */" + size },
      });
    }
    const length = span.end - span.start + 1;
    const part = await env.MEDIA.get(key, { range: { offset: span.start, length } });
    if (!part) return new Response("Not found", { status: 404 });
    return new Response(part.body, {
      status: 206,
      headers: {
        ...miss,
        "Content-Length": String(length),
        "Content-Range": "bytes " + span.start + "-" + span.end + "/" + size,
      },
    });
  }

  const object = await env.MEDIA.get(key);
  if (!object) return new Response("Not found", { status: 404 });
  return new Response(object.body, { headers: { ...miss, "Content-Length": String(size) } });
}

/* "bytes=100-", "bytes=100-199", "bytes=-500" (the last 500). */
function parseRange(header, size) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!m || (m[1] === "" && m[2] === "")) return null;
  let start, end;
  if (m[1] !== "") {
    start = parseInt(m[1], 10);
    end = m[2] !== "" ? Math.min(parseInt(m[2], 10), size - 1) : size - 1;
  } else {
    start = Math.max(0, size - parseInt(m[2], 10));
    end = size - 1;
  }
  return start <= end && start < size ? { start, end } : null;
}
