// Simple Service Worker cache
const CACHE = 'wrh-v3'
const ASSETS = [
  '/', '/index.html',
  '/blog/research-paper-writing-service-pakistan.html',
  '/blog/thesis-help-pakistan.html',
  '/blog/smartpls-spss-data-analysis-help.html',
  '/terms.html','/privacy.html','/success.html',
  '/manifest.webmanifest','/logo.png','/og-image.png'
]
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)))
})
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).then(resp => {
      const copy = resp.clone()
      caches.open(CACHE).then(c => c.put(e.request, copy))
      return resp
    }).catch(()=> caches.match('/index.html')))
  )
})
