const scope = new URL(self.registration.scope)
const cachePrefix = 'astral-armor:' + scope.pathname + ':'
const cacheName = cachePrefix + 'v1'
const scoped = file => new URL(file, scope).href
const artwork = ['hero','mode-cards','mode-arena','metro','molten','frozen','citadel','crimson','violet','gold','teal','ember','void',
  ...Array.from({ length: 23 }, (_, i) => 'variant-' + (i + 6))].map(name => 'art/' + name + '.webp')
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName)
    const manifest = await fetch(scoped('.vite/manifest.json')).then(response => response.json())
    const assets = new Set(['./','icon.svg','icon-192.png','icon-512.png','manifest.webmanifest', ...artwork])
    for (const entry of Object.values(manifest)) {
      assets.add(entry.file)
      for (const file of entry.css || []) assets.add(file)
    }
    await cache.addAll([...assets].map(scoped))
    await self.skipWaiting()
  })())
})
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith(cachePrefix) && key !== cacheName) await caches.delete(key)
    await self.clients.claim()
  })())
})
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url)
  if (!url.href.startsWith(scope.href) || event.request.method !== 'GET' || url.pathname === '/socket') return
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).then(response => {
      if (response.ok && url.pathname === scope.pathname) {
        const copy = response.clone()
        event.waitUntil(caches.open(cacheName).then(cache => cache.put(scope.href, copy)))
      }
      return response
    }).catch(async () => (await (await caches.open(cacheName)).match(scope.href)) || Response.error()))
  } else {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName)
      const hit = await cache.match(event.request)
      if (hit) return hit
      const response = await fetch(event.request)
      if (response.ok && url.href.startsWith(scoped('assets/'))) {
        const copy = response.clone()
        event.waitUntil(cache.put(event.request, copy))
      }
      return response
    })())
  }
})
