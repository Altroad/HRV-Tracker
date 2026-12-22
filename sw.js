// Bump the name when the list below changes: the old cache is then cleared.
const CACHE = 'baseline-static-v2';
const APP = '/HRV-Tracker/v2/';
const STATIC = [
  APP,
  APP + 'manifest.json',
  APP + 'icon.svg',
  APP + 'icon-180.png',
  APP + 'icon-192.png',
  APP + 'icon-512.png',
  '/HRV-Tracker/fonts/dm-sans-var.woff2'
];
const CHART = 'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all([
    c.addAll(STATIC),
    c.add(CHART).catch(() => {})                      // from another site: don't let it block the install
  ])));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

// Keep a copy for offline use, but never of an error page.
function keep(request, res) {
  if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(request, copy)); }
  return res;
}

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.hostname === 'api.github.com') return;      // the sync always talks to GitHub directly

  // The page: from the network, or the kept copy when offline
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(res => keep(url.origin + url.pathname, res))
      .catch(() => caches.match(e.request, { ignoreSearch: true })));
    return;
  }
  // The update check asks for the page with no-store: always the network
  if (url.pathname.endsWith('/') || url.pathname.endsWith('.html')) return;

  // Everything else: the kept copy first. Chart.js is a pinned version, so once is enough.
  e.respondWith(caches.match(e.request).then(cached => cached ||
    fetch(e.request).then(res => url.href === CHART ? keep(e.request, res) : res)));
});
