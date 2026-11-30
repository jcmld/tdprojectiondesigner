/* TD Projection Designer service worker.
   Makes the app work offline after the first online visit.
   - The page itself (index.html) is fetched network-first with a short
     timeout, so a new version shows up as soon as you are online.
   - Everything else (icons, manifest, CDN libraries) is served cache-first.
   VERSION must always match APP_VERSION in index.html. */
const VERSION = '1.08';
const CACHE = 'tdpd-' + VERSION;
const NETWORK_TIMEOUT_MS = 3000;

// Files of this app (relative paths: the site lives in a sub-folder).
const APP_FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/favicon.ico',
  './favicon.ico',
  './icons/favicon-32.png',
  './icons/favicon-16.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  // Inter fonts for the Projection Media Content Creation Guide (PDF and preview only)
  './fonts/Inter-Regular.ttf',
  './fonts/Inter-Medium.ttf',
  './fonts/Inter-SemiBold.ttf',
  './fonts/Inter-Bold.ttf',
];
// Outside libraries, always with an exact version number.
const CDN_FILES = [
  'https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js',   // PDF drawing set and content guide
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(APP_FILES.map(u => new Request(u, { cache: 'reload' })));
    await Promise.all(CDN_FILES.map(async (u) => {
      const res = await fetch(u, { mode: 'cors' });
      if (!res.ok) throw new Error('Failed to cache ' + u);
      await cache.put(u, res);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('tdpd-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

function isPage(req, url) {
  return req.mode === 'navigate' ||
    (url.origin === self.location.origin && (url.pathname.endsWith('/') || url.pathname.endsWith('/index.html')));
}

async function networkFirst(req) {
  const cache = await caches.open(CACHE);
  const network = fetch(req).then(res => {
    if (res && res.ok) cache.put('./index.html', res.clone());
    return res;
  });
  const cached = () => cache.match('./index.html').then(r => r || cache.match('./'));
  const timeout = new Promise(resolve => setTimeout(() => resolve('timeout'), NETWORK_TIMEOUT_MS));
  try {
    const first = await Promise.race([network, timeout]);
    if (first !== 'timeout' && first.ok) return first;
    const c = await cached();
    if (c) { network.catch(() => {}); return c; }
    return await network;
  } catch (e) {
    const c = await cached();
    if (c) return c;
    throw e;
  }
}

async function cacheFirst(req) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req, { ignoreSearch: false });
  if (hit) return hit;
  const res = await fetch(req);
  if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
  return res;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (url.origin === self.location.origin && url.pathname.endsWith('/sw.js')) return;
  event.respondWith(isPage(req, url) ? networkFirst(req) : cacheFirst(req));
});
