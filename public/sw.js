const CACHE = 'bible-companion-v7';
const BASE = self.registration.scope;
const CORE = [BASE + 'manifest.webmanifest', BASE + 'icon-192.png', BASE + 'icon-512.png'];

async function cacheAppShell(cache) {
  // Cache the built HTML and the JavaScript/CSS files it references.
  // The first visit often happens before the service worker controls the page,
  // so runtime caching alone may leave the app bundle unavailable offline.
  const response = await fetch(BASE, { cache: 'reload' });
  if (!response.ok) throw new Error('Could not fetch the app shell for offline caching.');
  await cache.put(BASE, response.clone());

  const html = await response.text();
  const assets = new Set(CORE);
  const references = html.matchAll(/\b(?:src|href)=["']([^"']+)["']/g);
  for (const match of references) {
    try {
      const assetUrl = new URL(match[1], BASE);
      if (assetUrl.origin === self.location.origin && assetUrl.href.startsWith(BASE)) {
        assets.add(assetUrl.href);
      }
    } catch {
      // Ignore malformed or non-URL references.
    }
  }

  // A missing optional icon must not prevent the essential app shell from
  // being installed. The HTML itself is cached above and is required.
  await Promise.allSettled([...assets].map(async asset => {
    const assetResponse = await fetch(asset, { cache: 'reload' });
    if (assetResponse.ok) await cache.put(asset, assetResponse);
  }));
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cacheAppShell(cache);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith('bible-companion-') && key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  // Bible packages are stored explicitly in IndexedDB by the reader. Avoid a second copy in Cache Storage.
  if (url.pathname.includes('/bibles/')) return;

  // Network-first keeps deployed fixes fresh; the cached HTML and assets
  // provide a fallback when the device has no connection.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(event.request, { cache: 'no-store' });
      if (response && response.ok) {
        const key = event.request.mode === 'navigate' ? BASE : event.request;
        await cache.put(key, response.clone());
      }
      return response;
    } catch (error) {
      const cached = await cache.match(event.request) || (event.request.mode === 'navigate' ? await cache.match(BASE) : null);
      return cached || Response.error();
    }
  })());
});

self.addEventListener('push', event => {
  let payload = {};
  try { payload = event.data ? event.data.json() : {}; }
  catch { payload = { body: event.data ? event.data.text() : '' }; }
  const title = payload.title || 'Bible Reading Time';
  const options = {
    body: payload.body || 'It is time for your daily Bible reading. God bless your time with His Word!',
    icon: BASE + 'icon-192.png',
    badge: BASE + 'icon-192.png',
    data: { url: payload.url || BASE },
    tag: 'daily-bible-reading',
    renotify: false
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const target = event.notification.data?.url || BASE;
  event.waitUntil((async () => {
    const windows = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of windows) {
      if ('focus' in client) {
        await client.focus();
        if ('navigate' in client) await client.navigate(target);
        return;
      }
    }
    if (clients.openWindow) await clients.openWindow(target);
  })());
});
