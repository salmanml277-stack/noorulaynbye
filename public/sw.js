const CACHE_NAME = 'project-noor-shell-v3'
const scopeUrl = self.registration.scope
const shell = [
  scopeUrl,
  new URL('manifest.webmanifest', scopeUrl).href,
  new URL('favicon.svg', scopeUrl).href,
]

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(shell))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith('project-noor-') && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', event => {
  const request = event.request
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin || request.headers.has('range')) return

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).then(async response => {
        if (response.ok) await caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()))
        return response
      }).catch(async () => (await caches.match(request)) || (await caches.match(scopeUrl)) || Response.error()),
    )
    return
  }

  if (request.destination === 'video' || /\.(?:mp4|webm)(?:$|\?)/i.test(url.pathname)) return

  event.respondWith(
    caches.match(request).then(async cached => {
      if (cached) return cached
      const response = await fetch(request)
      if (response.ok && response.status === 200) {
        await caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()))
      }
      return response
    }),
  )
})
