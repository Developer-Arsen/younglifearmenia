
/* ---- js/config.js ---- */
/* ============================================================
   CONFIGURATION — the file to edit before launch.
   Loaded first; everything else reads from these globals.
   ============================================================ */

/* 1. Where every Donate button goes.

   Young Life's own giving platform, pre-filled for the Armenia area
   and the Operating class code. Nothing on this site touches a
   payment — every Donate button simply opens this in a new tab.

   The query string carries the designation. Do not trim it: strip
   the ids and the gift lands in Young Life's general fund instead
   of Armenia. If it ever needs replacing, get the new link from the
   Young Life giving page rather than editing the parameters here. */
const DONATION_URL = "https://giving.younglife.org/s/?GiftType=Area&Name=armenia&Frequency=One-Time&AppealCodeId=70141000000tvBDAAY&BypassDesignationPage=false&MissionUnitId=a2s410000002vjaAAA&MissionUnitName=Armenia&ClassCodeId=a2j41000000Nj93AAC&ClassCodeName=Operating";

/* 2. Every photo on the page is now a real Young Life Armenia
      photograph in /images/, so this stays true. Nothing on the
      page loads from an outside host any more. */
const USE_LOCAL_IMAGES = true;

/* 3. Every photo on the page, in one place.
      local  = filename in /images/
      remote = kept equal to local; the prototype's stock photos are gone
      Replacing a photo = drop the file in /images/ with the same name. */
const YL_IMAGES = {
  hero:      { local:"images/games/games-hoop-relay.jpg", remote:"images/games/games-hoop-relay.jpg" },
  storyNew:  { local:"images/club/club-cafe-table.jpg", remote:"images/club/club-cafe-table.jpg" },
  storyFriends: { local:"images/club/club-cafe-cards.jpg", remote:"images/club/club-cafe-cards.jpg" },
  arch1:     { local:"images/games/games-legs.jpg", remote:"images/games/games-legs.jpg" },
  arch2:     { local:"images/wet-games/wet-games-hose.jpg", remote:"images/wet-games/wet-games-hose.jpg" },
  arch3:     { local:"images/archive/archive-stage.jpg", remote:"images/archive/archive-stage.jpg" },
  arch4:     { local:"images/camp/camp-courtyard.jpg", remote:"images/camp/camp-courtyard.jpg" },
  campHero:  { local:"images/camp/camp-main-building.jpg", remote:"images/camp/camp-main-building.jpg" },
  histNew:   { local:"images/camp/camp-grounds.jpg", remote:"images/camp/camp-grounds.jpg" },
  video1:    { local:"images/wet-games/wet-games-group-wide.jpg", remote:"images/wet-games/wet-games-group-wide.jpg" },
  video2:    { local:"images/club/club-stage.jpg", remote:"images/club/club-stage.jpg" },
  video3:    { local:"images/camp/camp-grounds.jpg", remote:"images/camp/camp-grounds.jpg" },
  video4:    { local:"images/club/club-clapping.jpg", remote:"images/club/club-clapping.jpg" },
  blog1:     { local:"images/wet-games/wet-games-run.jpg", remote:"images/wet-games/wet-games-run.jpg" },
  blog2:     { local:"images/games/games-stilts.jpg", remote:"images/games/games-stilts.jpg" },
  blog3:     { local:"images/camp/camp-main-building.jpg", remote:"images/camp/camp-main-building.jpg" },
  blog4:     { local:"images/colour/colour-pair.jpg", remote:"images/colour/colour-pair.jpg" },
  blog5:     { local:"images/club/club-hands.jpg", remote:"images/club/club-hands.jpg" },
  blog6:     { local:"images/camp/camp-grounds.jpg", remote:"images/camp/camp-grounds.jpg" },
  face1:     { local:"images/games/games-face-girl.jpg", remote:"images/games/games-face-girl.jpg" },
  face2:     { local:"images/games/games-face-boy.jpg", remote:"images/games/games-face-boy.jpg" },
  jerryNelda: { local:"images/people/jerry-and-nelda.jpg", remote:"images/people/jerry-and-nelda.jpg" },
  /* From the team's Drive folder (Web site/02 and 05). */
  founders:        { local:"images/people/founders.jpg",          remote:"images/people/founders.jpg" },
  campSovietYears: { local:"images/history/camp-soviet-years.jpg", remote:"images/history/camp-soviet-years.jpg" },
  campAerialToday: { local:"images/camp/camp-aerial-today.jpg",    remote:"images/camp/camp-aerial-today.jpg" },
  watermelon:      { local:"images/games/games-watermelon.jpg",   remote:"images/games/games-watermelon.jpg" },
  /* Each film's own first frame, served by the Worker from R2, so a
     film's poster is never a photo that also appears on the page. */
  film25Short:     { local:"/video/25-years-short.webp?v=3", remote:"/video/25-years-short.webp?v=3" },
  film25:          { local:"/video/25-years.webp?v=3",       remote:"/video/25-years.webp?v=3" },
  filmCampTour:    { local:"/video/camp-tour.webp?v=3",      remote:"/video/camp-tour.webp?v=3" },
  way1:      { local:"images/wet-games/wet-games-group-wide.jpg", remote:"images/wet-games/wet-games-group-wide.jpg" },
  way2:      { local:"images/games/games-stilts-team.jpg", remote:"images/games/games-stilts-team.jpg" },
  way3:      { local:"images/archive/archive-stage.jpg", remote:"images/archive/archive-stage.jpg" },
  /* ---- Pioneer Camp itself: real photographs of the grounds ---- */
  campGrounds:  { local:"images/camp/camp-grounds.jpg",       remote:"images/camp/camp-grounds.jpg" },
  campBuilding: { local:"images/camp/camp-main-building.jpg", remote:"images/camp/camp-main-building.jpg" },
  campCourtyard:{ local:"images/camp/camp-courtyard.jpg",     remote:"images/camp/camp-courtyard.jpg" },

  /* ---- In the mountains: real Young Life Armenia photographs ---- */
  mtnRidge:     { local:"images/mountains/mountains-ridge-line.jpg", remote:"images/mountains/mountains-ridge-line.jpg" },
  mtnUphill:    { local:"images/mountains/mountains-uphill.jpg",     remote:"images/mountains/mountains-uphill.jpg" },
  mtnHikers:    { local:"images/mountains/mountains-two-hikers.jpg", remote:"images/mountains/mountains-two-hikers.jpg" },
  mtnTruck:     { local:"images/mountains/mountains-truck.jpg",      remote:"images/mountains/mountains-truck.jpg" },

  /* ---- Young Life Sport: real Young Life Armenia photographs ---- */
  sportHuddle:  { local:"images/sport/sport-huddle-grass.jpg",   remote:"images/sport/sport-huddle-grass.jpg" },
  sportEmbrace: { local:"images/sport/sport-embrace.jpg",        remote:"images/sport/sport-embrace.jpg" },
  sportMatch:   { local:"images/sport/sport-match-wide.jpg",     remote:"images/sport/sport-match-wide.jpg" },
  sportDuel:    { local:"images/sport/sport-duel.jpg",           remote:"images/sport/sport-duel.jpg" },
  sportBall:    { local:"images/sport/sport-on-the-ball.jpg",    remote:"images/sport/sport-on-the-ball.jpg" },
  sportPlayer:  { local:"images/sport/sport-portrait.jpg",       remote:"images/sport/sport-portrait.jpg" },
  sportTeamTalk:{ local:"images/sport/sport-team-talk.jpg",      remote:"images/sport/sport-team-talk.jpg" },
  sportMedals1: { local:"images/sport/sport-medals-young.jpg",   remote:"images/sport/sport-medals-young.jpg" },
  sportMedals2: { local:"images/sport/sport-medals-gold.jpg",    remote:"images/sport/sport-medals-gold.jpg" },
  sportMedals3: { local:"images/sport/sport-medals-bronze.jpg",  remote:"images/sport/sport-medals-bronze.jpg" },

  /* ---- Club nights: real Young Life Armenia photographs ---- */
  clubNight:    { local:"images/archive/archive-club-night.jpg", remote:"images/archive/archive-club-night.jpg" },
  clubStage:    { local:"images/archive/archive-stage.jpg",      remote:"images/archive/archive-stage.jpg" },
  clubHands:    { local:"images/club/club-hands.jpg",            remote:"images/club/club-hands.jpg" },
  clubMics:     { local:"images/club/club-stage.jpg",            remote:"images/club/club-stage.jpg" },
  clubClapping: { local:"images/club/club-clapping.jpg",         remote:"images/club/club-clapping.jpg" },
  clubWorship:  { local:"images/club/club-worship.jpg",          remote:"images/club/club-worship.jpg" },
  clubMicPair:  { local:"images/club/club-mic-pair.jpg",         remote:"images/club/club-mic-pair.jpg" },
  clubPanel:    { local:"images/club/club-panel.jpg",            remote:"images/club/club-panel.jpg" },
  clubCrowd:    { local:"images/club/club-crowd.jpg",            remote:"images/club/club-crowd.jpg" },
  clubLaugh:    { local:"images/club/club-laugh.jpg",            remote:"images/club/club-laugh.jpg" },

  /* ---- Colour Day: powder paint, foam and a hosepipe ---- */
  colourGroup:  { local:"images/colour/colour-group.jpg",  remote:"images/colour/colour-group.jpg" },
  colourThrow:  { local:"images/colour/colour-throw.jpg",  remote:"images/colour/colour-throw.jpg" },
  colourPair:   { local:"images/colour/colour-pair.jpg",   remote:"images/colour/colour-pair.jpg" },
  colourFoam:   { local:"images/colour/colour-foam.jpg",   remote:"images/colour/colour-foam.jpg" },
  colourHelmet: { local:"images/colour/colour-helmet.jpg", remote:"images/colour/colour-helmet.jpg" },
  colourFace:   { local:"images/colour/colour-face.jpg",   remote:"images/colour/colour-face.jpg" },
  colourCrew:   { local:"images/colour/colour-crew.jpg",   remote:"images/colour/colour-crew.jpg" },
  /* Everyone throwing powder at once — portrait, so it lives in the
     gallery rather than the full-bleed 21:9 finale. */
  colourLaunch: { local:"images/colour/colour-launch.jpg", remote:"images/colour/colour-launch.jpg" },

  /* ---- Relays & team games: real Young Life Armenia photographs ---- */
  gameHoopRelay: { local:"images/games/games-hoop-relay.jpg", remote:"images/games/games-hoop-relay.jpg" },
  gameDuo:       { local:"images/games/games-duo.jpg",        remote:"images/games/games-duo.jpg" },
  gameHoopRun:   { local:"images/games/games-hoop-run.jpg",   remote:"images/games/games-hoop-run.jpg" },
  gameHoopBoys:  { local:"images/games/games-hoop-boys.jpg",  remote:"images/games/games-hoop-boys.jpg" },
  gameBoysRelay: { local:"images/games/games-boys-relay.jpg", remote:"images/games/games-boys-relay.jpg" },
  gameLegs:      { local:"images/games/games-legs.jpg",       remote:"images/games/games-legs.jpg" },
  gameStilts:    { local:"images/games/games-stilts.jpg",     remote:"images/games/games-stilts.jpg" },
  gameStiltsTeam:{ local:"images/games/games-stilts-team.jpg",remote:"images/games/games-stilts-team.jpg" },
  gamePass:      { local:"images/games/games-pass.jpg",       remote:"images/games/games-pass.jpg" },
  gameFaceGirl:  { local:"images/games/games-face-girl.jpg",  remote:"images/games/games-face-girl.jpg" },
  gameFaceBoy:   { local:"images/games/games-face-boy.jpg",   remote:"images/games/games-face-boy.jpg" },
  gameWatermelon:{ local:"images/games/games-watermelon.jpg", remote:"images/games/games-watermelon.jpg" },

  /* ---- Wet Games: real Young Life Armenia photographs. -------------
     Not placeholders, so local and remote point at the same file and
     they render whichever mode USE_LOCAL_IMAGES is in. ---------------- */
  wetGroup:  { local:"images/wet-games/wet-games-group.jpg",  remote:"images/wet-games/wet-games-group.jpg" },
  /* the same group shot, cropped to a band so the crowd fills a wide frame */
  wetGroupWide: { local:"images/wet-games/wet-games-group-wide.jpg", remote:"images/wet-games/wet-games-group-wide.jpg" },
  wetHose:   { local:"images/wet-games/wet-games-hose.jpg",   remote:"images/wet-games/wet-games-hose.jpg" },
  wetPool:   { local:"images/wet-games/wet-games-pool.jpg",   remote:"images/wet-games/wet-games-pool.jpg" },
  wetRun:    { local:"images/wet-games/wet-games-run.jpg",    remote:"images/wet-games/wet-games-run.jpg" },
  wetLaugh:  { local:"images/wet-games/wet-games-laugh.jpg",  remote:"images/wet-games/wet-games-laugh.jpg" },
  wetFoamOrca: { local:"images/wet-games/wet-games-foam-orca.jpg", remote:"images/wet-games/wet-games-foam-orca.jpg" },
  wetOrcaGirl: { local:"images/wet-games/wet-games-orca-girl.jpg", remote:"images/wet-games/wet-games-orca-girl.jpg" },
  wetFlippers: { local:"images/wet-games/wet-games-flippers.jpg",  remote:"images/wet-games/wet-games-flippers.jpg" },

  cta:       { local:"images/games/games-hoop-run.jpg", remote:"images/games/games-hoop-run.jpg" }
};

/* ------------------------------------------------------------
   4. VIDEOS — the three films, and the only place they are listed.

   The films are NOT in this repository. They are far too big: a
   Cloudflare Pages deploy rejects any single file over 25 MiB, and
   GitHub over 100 MB. So they are hosted elsewhere and embedded on
   demand. Nothing is requested from any video host until a visitor
   presses play — until then each slot is a poster photograph from
   images/, like the rest of the page.

   Each film names its host with exactly ONE of these three keys:

     drive:  "FILE_ID"   Google Drive. Where things stand today.
                         The id is the long string in a share link:
                         drive.google.com/file/d/THIS_PART/view
                         The file MUST be shared "Anyone with the
                         link -> Viewer" or visitors see "You need
                         access" while the owner sees it working.

     file:   "Name"      A plain .mp4 served from VIDEO_DIR below —
                         a Cloudflare R2 bucket, or any web server.
                         No extension here: the player tries .mp4,
                         then .webm, then .mov. This is the one to
                         move to; see videos/README.md.

     stream: "VIDEO_UID" Cloudflare Stream. Costs a little, but
                         re-encodes each film so a phone on a slow
                         connection gets a smaller version instead
                         of stalling. Also set STREAM_CUSTOMER.

   Switching host = changing that one key. Nothing else moves.

   featured: true  -> the large player at the top of the section
   years:    true  -> also embedded in the 25 Years section
   dur:            -> small label. Leave "" to hide it.
   ------------------------------------------------------------ */

/* Where `file:` videos are served from. Keep the trailing slash.
   The site's own /video/ endpoint, served by the Worker in
   src/index.js, which streams from the private R2 bucket. The
   three ids below are the only keys the Worker will serve. */
const VIDEO_DIR = "/video/";

/* Only for `stream:`. Copy the customer code out of the embed URL
   Cloudflare shows on the Stream dashboard — it looks like
   customer-a1b2c3d4e5.cloudflarestream.com. Leave "" if unused. */
const STREAM_CUSTOMER = "";

/* Only used for `file:` videos. Tried in order: the browser plays the
   first it supports. WebM is ~15x smaller; the original MP4 is the
   fallback for older iPhones that cannot play WebM. */
const VIDEO_FORMATS = [
  { ext:"webm", type:"video/webm" },
  { ext:"mp4",  type:"video/mp4" }
];

const YL_VIDEOS = [
  {
    file:   "camp-tour",
    title:  "A tour of Pioneer Camp with Lee Ann",
    blurb:  "A walk through the camp — the buildings, the grounds and what happens in them.",
    poster: "filmCampTour",
    scene:  "forest",
    dur:    ""
  },
  {
    /* The shortened anniversary film (Drive: Web site/04/video). 04 opens on it. */
    file:   "25-years-short",
    title:  "25 years of Young Life Armenia",
    blurb:  "The anniversary film, shortened.",
    poster: "film25Short",
    scene:  "archive",
    dur:    "2:29",
    years:  true
  },
  {
    file:   "25-years",
    title:  "25 years of Young Life Armenia",
    blurb:  "The anniversary film: archive footage and today's camp, twenty-five years side by side.",
    poster: "film25",
    scene:  "archive",
    dur:    ""
  },
  {
    file:   "younglife-2",
    hd:     false,
    /* TODO: rename this once someone confirms what the film is. */
    title:  "Young Life Armenia",
    blurb:  "<span class=\"ph\">A short description of this film</span>",
    poster: "video1",
    scene:  "fire",
    dur:    ""
  }
];

/* Filter labels shown on each gallery card. */
/* Also the chip order in the gallery, left to right. The first one
   is what the section opens on, so keep the camp at the front. */
const GALLERY_LABELS = {
  camp:"Pioneer Camp", mountains:"In the mountains", archive:"Club nights",
  wet:"Water Games", colour:"Colour Day", games:"Relays", sport:"Sport"
};

/* Gallery contents. Read by js/components/gallery.js.
    cat = filter category, r = shape, cap = caption key. */
const YL_GALLERY = [
  { img:"mtnRidge",   cat:"mountains", r:"g-2", cap:"Walking out under the peak" },
  { img:"mtnUphill",  cat:"mountains", r:"g-1", cap:"The last stretch uphill" },
  { img:"mtnHikers",  cat:"mountains", r:"g-1", cap:"Weather coming in across the gorge" },
  { img:"mtnTruck",   cat:"mountains", r:"g-1", cap:"Getting there is half of it" },
  { img:"sportMatch",     cat:"sport", r:"g-1", cap:"The match, with the valley behind" },
  { img:"sportDuel",      cat:"sport", r:"g-1", cap:"Shoulder to shoulder for the ball" },
  { img:"sportBall",      cat:"sport", r:"g-1", cap:"On the ball" },
  { img:"sportEmbrace",   cat:"sport", r:"g-1", cap:"Full time" },
  { img:"sportHuddle",    cat:"sport", r:"g-1", cap:"Catching breath between halves" },
  { img:"sportTeamTalk",  cat:"sport", r:"g-1", cap:"The team talk" },
  { img:"sportPlayer",    cat:"sport", r:"g-1", cap:"Waiting for the restart" },
  { img:"sportMedals1",   cat:"sport", r:"g-1", cap:"Young Life Sport, with the cup" },
  { img:"sportMedals2",   cat:"sport", r:"g-1", cap:"Gold, and the trophy to prove it" },
  { img:"sportMedals3",   cat:"sport", r:"g-1", cap:"Bronze, and no complaints" },
  { img:"campGrounds",   cat:"camp", r:"g-1", cap:"The camp grounds from above" },
  { img:"campBuilding",  cat:"camp", r:"g-2", cap:"The main building" },
  { img:"campCourtyard", cat:"camp", r:"g-1", cap:"The courtyard, looking into the forest" },
  { img:"wetHose",  cat:"wet", r:"g-1", cap:"The hose reaches everybody" },
  { img:"wetPool",  cat:"wet", r:"g-4", cap:"The pool is the most dangerous place to stand" },
  { img:"wetRun",   cat:"wet", r:"g-1", cap:"Running away doesn't help" },
  { img:"wetLaugh", cat:"wet", r:"g-4", cap:"Laughing to the last drop" },
  { img:"wetGroup", cat:"wet", r:"g-2", cap:"The whole camp in one frame" },
  { img:"wetFoamOrca",  cat:"wet", r:"g-1", cap:"Riding the orca through the foam" },
  { img:"wetOrcaGirl",  cat:"wet", r:"g-4", cap:"Dragging the orca back for another go" },
  { img:"wetFlippers",  cat:"wet", r:"g-1", cap:"Goggles and flippers, on dry grass" },
  { img:"gameHoopRelay",  cat:"games", r:"g-5", cap:"The hoop must not drop — everything else is a detail" },
  { img:"gameDuo",        cat:"games", r:"g-2", cap:"The orange team, halfway through" },
  { img:"gameHoopRun",    cat:"games", r:"g-5", cap:"The whole team inside one hoop" },
  { img:"gameBoysRelay",  cat:"games", r:"g-2", cap:"The reds are ahead, for now" },
  { img:"gameLegs",       cat:"games", r:"g-5", cap:"The green team learning to walk together" },
  { img:"gameStilts",     cat:"games", r:"g-2", cap:"First steps on the stilts" },
  { img:"gamePass",       cat:"games", r:"g-2", cap:"The hand-off, without hands" },
  { img:"gameFaceGirl",   cat:"games", r:"g-3", cap:"After the game" },
  { img:"gameWatermelon", cat:"games", r:"g-1", cap:"A break, with watermelon" },
  { img:"gameHoopBoys",   cat:"games", r:"g-5", cap:"The green team, hoop still on" },
  { img:"colourThrow",    cat:"colour", r:"g-5", cap:"The bucket that starts it" },
  { img:"colourPair",     cat:"colour", r:"g-2", cap:"Soaked, painted, still standing" },
  { img:"colourHelmet",   cat:"colour", r:"g-1", cap:"A watermelon rind makes a good helmet" },
  { img:"colourFoam",     cat:"colour", r:"g-2", cap:"Shaving foam, and no complaints" },
  { img:"colourGroup",    cat:"colour", r:"g-5", cap:"Everyone, at the end of Colour Day" },
  { img:"colourLaunch",   cat:"colour", r:"g-1", cap:"Everyone throws at once, on three" },
  { img:"colourFace",     cat:"colour", r:"g-1", cap:"Green on one side, red on the other" },
  { img:"colourCrew",     cat:"colour", r:"g-2", cap:"Five of them, unrecognisable" },
  { img:"clubStage",      cat:"archive", r:"g-5", cap:"Club night, from the stage" },
  { img:"clubNight",      cat:"archive", r:"g-2", cap:"From the front row" },
  { img:"clubMics",       cat:"archive", r:"g-2", cap:"A leader and a camper share the microphone" },
  { img:"clubHands",      cat:"archive", r:"g-5", cap:"Hands up, singing together" },
  { img:"clubClapping",   cat:"archive", r:"g-2", cap:"The front row, mid-song" },
  { img:"clubWorship",    cat:"archive", r:"g-5", cap:"Three voices and the words on the screen" },
  { img:"clubPanel",      cat:"archive", r:"g-5", cap:"Four of them answering questions on stage" },
  { img:"clubCrowd",      cat:"archive", r:"g-2", cap:"Arms out, halfway through the song" },
  { img:"clubLaugh",      cat:"archive", r:"g-1", cap:"Somewhere in the middle of the room" },
  { img:"clubMicPair",    cat:"archive", r:"g-2", cap:"Called up to the front" }
];

/* ------------------------------------------------------------
   Hero preload.
   The hero photo is the largest paint on the page, and its URL
   only exists here — so the browser cannot discover it from the
   markup. Injecting the preload while config.js parses lets the
   download start immediately instead of waiting for main.js.
   ------------------------------------------------------------ */
(function preloadHero() {
  const hero = YL_IMAGES.hero;
  if (!hero) return;

  const link = document.createElement("link");
  link.rel = "preload";
  link.as = "image";
  link.href = USE_LOCAL_IMAGES ? hero.local : hero.remote;
  link.setAttribute("fetchpriority", "high");
  document.head.appendChild(link);
})();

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

/* ---- js/core/images.js ---- */
/* ============================================================
   Image loading.
   Reads YL_IMAGES from config.js. Photos fade in when they load;
   if one fails, it stays transparent and the painted scene behind
   it shows through, so a missing photo never looks broken.
   ============================================================ */
window.YL = window.YL || {};

YL.images = (function () {
  "use strict";

  function srcFor(key) {
    const entry = YL_IMAGES[key];
    if (!entry) return "";
    return USE_LOCAL_IMAGES ? entry.local : entry.remote;
  }

  function wire(img) {
    img.addEventListener("load", () => img.classList.add("loaded"));
    img.addEventListener("error", () => {
      img.classList.add("failed");
      img.classList.remove("loaded");
    });

    const key = img.getAttribute("data-img");
    if (key) img.src = srcFor(key);

    /* Cached images can finish before the listener is attached. */
    if (img.complete && img.naturalWidth) img.classList.add("loaded");
  }

  function wireAll(scope) {
    YL.dom.$$("img[data-img]", scope).forEach(img => { if (!img.src) wire(img); });
  }

  return { srcFor, wire, wireAll };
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

/* ---- js/core/reel-tiles.js ---- */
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
      button.lastChild.dataset.reel = reel.id;
      button.addEventListener("click", () => YL.dom.emit("reels:open", { index, list }));
      watcher.observe(button);
      return button;
    }

    function start(button) {
      if (!allowVideo || paused || playing.has(button) || playing.size >= opts.cap()) return;
      const video = button.lastChild;
      playing.add(button);
      YL.reelSources.attach(video, video.dataset.reel);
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
      YL.reelSources.detach(video);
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

/* ---- js/components/donate.js ---- */
/* ============================================================
   Donate buttons.
   Every .js-donate link on the page points at DONATION_URL from
   config.js. Nothing here processes a payment — the site only
   hands the visitor over to the official donation platform.
   ============================================================ */
window.YL = window.YL || {};

YL.donate = (function () {
  "use strict";

  const NOT_SET = "DONATION_URL_HERE";

  const REMINDER = "The official donation link will be added here.";

  function init() {
    YL.dom.$$(".js-donate").forEach(link => {
      link.href = DONATION_URL;
      link.setAttribute("rel", "noopener");
      link.setAttribute("target", "_blank");

      link.addEventListener("click", e => {
        if (DONATION_URL !== NOT_SET) return;
        e.preventDefault();
        window.alert(NOT_SET + "\n\n" + REMINDER);
      });
    });
  }

  return { init };
})();

/* ---- js/components/header.js ---- */
/* ============================================================
   Header.
   Transparent over the hero, solid once the visitor starts
   reading, so the navigation stays legible over any photograph.
   ============================================================ */
window.YL = window.YL || {};

YL.header = (function () {
  "use strict";

  const SOLID_AFTER = 40; // px

  function init() {
    const header = YL.dom.$("#header");
    if (!header) return;

    function onScroll() {
      header.classList.toggle("solid", window.pageYOffset > SOLID_AFTER);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  return { init };
})();

/* ---- js/components/mobile-menu.js ---- */
/* ============================================================
   Mobile menu.
   Closes on link click, on Escape, and after a language change,
   and returns focus to the button that opened it.
   ============================================================ */
window.YL = window.YL || {};

YL.mobileMenu = (function () {
  "use strict";

  const CLOSE_DELAY = 320; // must match the CSS transition
  let menu, burger;

  function open() {
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add("open"));
    burger.setAttribute("aria-expanded", "true");
    YL.dom.lockScroll();

    const first = menu.querySelector("a, button");
    if (first) first.focus();
  }

  function close() {
    if (!menu.classList.contains("open")) return;
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    YL.dom.unlockScroll();
    window.setTimeout(() => { menu.hidden = true; }, CLOSE_DELAY);
    burger.focus();
  }

  function init() {
    menu   = YL.dom.$("#menu");
    burger = YL.dom.$("#burger");

    burger.addEventListener("click", open);
    YL.dom.$("#menuClose").addEventListener("click", close);
    YL.dom.$$("#menu nav a").forEach(link => link.addEventListener("click", close));

    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  }

  return { init, open, close };
})();

/* ---- js/components/nav-submenu.js ---- */
/* ============================================================
   Desktop navigation submenu.
   Opens on hover and on click, closes on Escape, on outside
   click, and when focus leaves the group — so it works the same
   with a mouse, a keyboard or a screen reader. The mobile menu
   needs none of this: there the submenu is simply always open.
   ============================================================ */
window.YL = window.YL || {};

YL.navSubmenu = (function () {
  "use strict";

  function init() {
    YL.dom.$$(".nav .has-sub").forEach(group => {
      const toggle = group.querySelector(".sub-toggle");
      if (!toggle) return;

      const set = open => {
        group.setAttribute("data-open", String(open));
        toggle.setAttribute("aria-expanded", String(open));
      };

      group.addEventListener("mouseenter", () => set(true));
      group.addEventListener("mouseleave", () => set(false));

      toggle.addEventListener("click", e => {
        e.preventDefault();
        set(toggle.getAttribute("aria-expanded") !== "true");
      });

      /* focusout fires after focus has moved, so relatedTarget tells us
         whether the new target is still inside the group. */
      group.addEventListener("focusout", e => {
        if (!group.contains(e.relatedTarget)) set(false);
      });

      group.addEventListener("keydown", e => {
        if (e.key === "Escape") { set(false); toggle.focus(); }
      });

      group.querySelectorAll(".submenu a").forEach(link => {
        link.addEventListener("click", () => set(false));
      });
    });

    document.addEventListener("click", e => {
      YL.dom.$$(".nav .has-sub").forEach(group => {
        if (!group.contains(e.target)) {
          group.setAttribute("data-open", "false");
          group.querySelector(".sub-toggle").setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  return { init };
})();

/* ---- js/components/videos.js ---- */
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

/* ---- js/components/reel-wall.js ---- */
/* ============================================================
   01 Home reel wall.
   First: moving columns. The wall builds exactly as many columns
   as the screen shows (2 on phones, up to 5), and spreads the
   first ON_WALL reels across them, so a phone sees 20 different
   reels per column before one comes round again. Each column's
   tiles are repeated once so the CSS loop has no seam, and its
   speed follows its length (SECONDS_PER_TILE).
   "Show more reels": the wall stops and becomes a still grid of
   the first FIRST reels; every further press adds STEP more,
   on the same page, until every reel is shown.
   Tiles, playback and the feed hand-off: js/core/reel-tiles.js.
   ============================================================ */
window.YL = window.YL || {};

YL.reelWall = (function () {
  "use strict";

  const ON_WALL = 40, SECONDS_PER_TILE = 10, FIRST = 24, STEP = 12;
  let wall, home, more, tiles, list = [], shown = 0, built = 0;

  /* How many columns the CSS grid has at this width (css/responsive.css). */
  function columnCount() {
    return getComputedStyle(wall).gridTemplateColumns.split(" ").filter(Boolean).length || 2;
  }

  function buildColumns() {
    const n = columnCount();
    if (n === built) return;
    built = n;
    tiles.reset();
    wall.innerHTML = "";

    const count = Math.min(list.length, ON_WALL);
    const cols = [];
    for (let c = 0; c < n; c++) {
      const col = document.createElement("div");
      col.className = "wall-col";
      col.innerHTML = '<div class="wall-track"></div>';
      col.style.setProperty("--wall-speed", Math.ceil(count / n) * SECONDS_PER_TILE + "s");
      cols.push(col);
      wall.appendChild(col);
    }
    for (let copy = 0; copy < 2; copy++) {
      for (let i = 0; i < count; i++) {
        cols[i % n].firstChild.appendChild(tiles.tile(list[i], i, list, copy === 1));
      }
    }
  }

  function addTiles(n) {
    const end = Math.min(shown + n, list.length);
    const frag = document.createDocumentFragment();
    for (let i = shown; i < end; i++) frag.appendChild(tiles.tile(list[i], i, list, false));
    wall.appendChild(frag);
    shown = end;
    if (more && shown >= list.length) more.parentNode.hidden = true;
  }

  function showMore() {
    if (!wall.classList.contains("is-grid")) {
      tiles.reset();
      wall.innerHTML = "";
      wall.classList.add("is-grid");
      if (home) home.classList.add("is-grid");
      addTiles(FIRST);
      wall.scrollIntoView({ behavior: YL.dom.prefersReducedMotion() ? "auto" : "smooth" });
      return;
    }
    addTiles(STEP);
  }

  function init() {
    wall = YL.dom.$("#reel-wall");
    if (!wall) return;
    home = wall.closest(".home");
    more = YL.dom.$("#wall-more");
    tiles = YL.reelTiles.pool({ cap: () => (window.innerWidth >= 900 ? 8 : 3) });

    YL.reelTiles.load()
      .then(data => {
        /* Club reels have their own row in 07 Clubs, so Home doesn't repeat them. */
        list = data.filter(r => (r.tags || []).indexOf("club") === -1);
        buildColumns();
        if (more) more.addEventListener("click", showMore);
        /* Rotating a phone or resizing a window can change the column count. */
        let timer;
        window.addEventListener("resize", () => {
          clearTimeout(timer);
          timer = setTimeout(() => { if (!wall.classList.contains("is-grid")) buildColumns(); }, 250);
        });
      })
      .catch(err => console.error("YL: reel wall failed to load", err));

    /* The drift stops while the feed is open, like the videos. */
    YL.dom.on("reels:open", () => wall.classList.add("is-paused"));
    YL.dom.on("reels:closed", () => wall.classList.remove("is-paused"));
  }

  return { init };
})();

/* ---- js/components/reel-row.js ---- */
/* ============================================================
   A section's row of reels, e.g. 07 Clubs:
     <div class="reel-row" data-tag="club"></div>
   Filled with every reel in reels.json carrying that tag. The
   tile on screen plays muted; tapping opens the full-screen feed
   with only this row's reels in it. Tiles: js/core/reel-tiles.js.
   ============================================================ */
window.YL = window.YL || {};

YL.reelRow = (function () {
  "use strict";

  function fill(row, all) {
    const tag = row.getAttribute("data-tag");
    const list = all.filter(r => (r.tags || []).indexOf(tag) !== -1);
    const tiles = YL.reelTiles.pool({ cap: () => 2 });
    list.forEach((reel, i) => row.appendChild(tiles.tile(reel, i, list, false)));
  }

  function init() {
    const rows = YL.dom.$$(".reel-row[data-tag]");
    if (!rows.length) return;
    YL.reelTiles.load()
      .then(all => rows.forEach(row => fill(row, all)))
      .catch(err => console.error("YL: reel rows failed to load", err));
  }

  return { init };
})();

/* ---- js/components/share.js ---- */
/* ============================================================
   "Share this page" (09 How to become a part).
   Phones open their own share sheet; elsewhere the link is copied
   and the button says so for a moment.
   ============================================================ */
window.YL = window.YL || {};

YL.share = (function () {
  "use strict";

  const TEXT = "Young Life Armenia: every kid in Armenia needs Jesus.";

  function share(button) {
    const url = location.origin + location.pathname;
    if (navigator.share) {
      navigator.share({ title: document.title, text: TEXT, url: url }).catch(() => {});
      return;
    }
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => {
        const label = button.textContent;
        button.textContent = "Link copied";
        setTimeout(() => { button.textContent = label; }, 2000);
      }).catch(() => {});
    }
  }

  function init() {
    YL.dom.$$(".js-share").forEach(b => b.addEventListener("click", () => share(b)));
  }

  return { init };
})();

/* ---- js/components/contact-form.js ---- */
/* ============================================================
   Contact form.
   Prototype behaviour: validate, then show the success message.
   Point this at the real endpoint when the backend exists —
   replace the body of submit() and nothing else changes.
   ============================================================ */
window.YL = window.YL || {};

YL.contactForm = (function () {
  "use strict";

  function init() {
    const form = YL.dom.$("#contactForm");
    if (!form) return;

    form.addEventListener("submit", e => {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      YL.dom.$("#formOk").hidden = false;
      form.reset();
    });
  }

  return { init };
})();

/* ---- js/components/reveal.js ---- */
/* ============================================================
   Scroll reveal + the years counter.
   Both are decoration: without IntersectionObserver, or with
   reduced motion on, everything is simply shown at its final
   value straight away.
   ============================================================ */
window.YL = window.YL || {};

YL.reveal = (function () {
  "use strict";

  const SELECTOR = ".reveal, .trail li";

  function format(n) {
    try { return n.toLocaleString("en"); }
    catch (e) { return String(n); }
  }

  function countUp(el) {
    const target = parseInt(el.getAttribute("data-count"), 10);
    const suffix = el.getAttribute("data-suffix") || "";

    if (YL.dom.prefersReducedMotion()) {
      el.textContent = format(target) + suffix;
      return;
    }

    let value = 0;
    const step = Math.max(1, Math.round(target / 28));

    (function tick() {
      value = Math.min(target, value + step);
      el.textContent = format(value) + suffix;
      if (value < target) requestAnimationFrame(tick);
    })();
  }


  function showAll() {
    YL.dom.$$(SELECTOR).forEach(el => el.classList.add("in"));
    YL.dom.$$("[data-count]").forEach(countUp);
  }

  function init() {
    if (!("IntersectionObserver" in window)) {
      showAll();
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");

        const counter = entry.target.querySelector("[data-count]");
        if (counter && !counter.dataset.done) {
          counter.dataset.done = "1";
          countUp(counter);
        }

        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

    YL.dom.$$(SELECTOR).forEach(el => observer.observe(el));
  }

  return { init };
})();

/* ---- js/main.js ---- */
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
  start("contactForm",  () => YL.contactForm.init());
  start("donate",       () => YL.donate.init());
  start("reveal",       () => YL.reveal.init());

  start("year", () => { YL.dom.$("#year").textContent = new Date().getFullYear(); });
})();
