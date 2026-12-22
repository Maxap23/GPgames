/* G-P Games service worker: after one visit with internet, the whole game works offline.
   - App files are pre-cached on install, served from the cache, and quietly refreshed in the background
     (so a new version arrives the next time the game is opened).
   - The body-tracking library and model (about 6 MB, from jsDelivr and Google storage) are cached once, separately.
   - The Google font is cached the first time it loads (the game also looks fine without it). */
const CACHE = 'gp-games-v8', POSE = 'gp-pose-v1', FONT = 'gp-font-v1';
const FILES = ['./', 'index.html', 'style.css', 'games.css', 'extra.css', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  'js/core.js', 'js/i18n.js', 'js/es.js', 'js/audio.js', 'js/pose.js', 'js/input.js', 'js/buddy.js', 'js/shell.js', 'js/calib.js', 'js/learn.js', 'js/critters.js', 'js/world.js',
  'js/game-critter.js', 'js/critter-home.js', 'js/games-arcade.js', 'js/games-board.js', 'js/games-move.js',
  'js/game-paint.js', 'js/game-race.js', 'js/game-copy.js', 'js/game-launch.js', 'js/game-science.js', 'js/boot.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(new Request(f, { cache: 'reload' })).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => ![CACHE, POSE, FONT].includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const keep = (name, req) => caches.open(name).then(c => c.match(req).then(hit => hit || fetch(req).then(res => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; })));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) {
    if ((/jsdelivr\.net$/.test(u.hostname) || u.hostname === 'storage.googleapis.com') && /mediapipe/.test(u.pathname)) e.respondWith(keep(POSE, e.request));
    else if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') e.respondWith(keep(FONT, e.request).catch(() => new Response('', { status: 204 })));
    return;
  }
  /* optional self-hosted tracker files (models/…) are big: cache them once, as the tracker cache */
  if (u.pathname.includes('/models/')) { e.respondWith(keep(POSE, e.request).catch(() => caches.match(e.request).then(r => r || Response.error()))); return; }
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true }).then(hit => {
    const net = fetch(e.request).then(res => { if (res.ok) c.put(e.request, res.clone()); return res; }).catch(() => hit || c.match('index.html'));
    return hit || net;
  })));
});
