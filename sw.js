const CACHE = 'drain-59b9c24c0885';
const assets = [
  "./",
  "./manifest.webmanifest",
  "./icon.png",
  "./pazartesi.ics",
  "./src/styles.css",
  "./assets/wall.jpg",
  "./src/catalog.js",
  "./assets/motions-0.js",
  "./assets/motions-20.js",
  "./assets/motions-40.js",
  "./assets/motions-60.js",
  "./assets/motions-80.js",
  "./assets/motions-100.js",
  "./assets/cardio.js",
  "./src/anatomy.js",
  "./src/app.js"
];
const home = new URL('./', self.registration.scope).href;

self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  const response = await fetch(home, {cache: 'reload'});
  if (!response.ok || !response.headers.get('Content-Type')?.includes('text/html')) {
    throw new Error('DRAIN giriş sayfası alınamadı');
  }
  const shell = new Response(await response.arrayBuffer(), {
    headers: {'Content-Type': 'text/html; charset=utf-8'}
  });
  await cache.put(home, shell);
  await cache.addAll(assets.slice(1).map(path=>new Request(new URL(path,home),{cache:'reload'})));
  await self.skipWaiting();
})()));

self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (key.startsWith('drain-') && key !== CACHE) await caches.delete(key);
  }
  await self.clients.claim();
})()));

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(request.mode === 'navigate' ? home : request);
    if (request.url === new URL('./pazartesi.ics', home).href) {
      const calendar = await cache.match(request) || await fetch(request);
      const text = (await calendar.text()).replace('BEGIN:VALARM', 'URL:' + home + '?view=weekly\r\nBEGIN:VALARM');
      return new Response(text, {headers: {'Content-Type': 'text/calendar; charset=utf-8'}});
    }
    return hit || fetch(request);
  })());
});
