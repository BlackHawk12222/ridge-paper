// Ridge Paper offline cache.
// The app's own files are fetched from the network first, so updates show up
// right away, and the last good copy is used when there is no connection.
// Supabase requests (notebook data, photos, sign-in) are never cached here.
const VERSION = 'ridge-v6'
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/logo.png', './icons/apple-touch-icon.png', './icons/favicon-32.png']
const SHARED = ['cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com']

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()))
})

function save(req, res) {
  if (res && (res.ok || res.type === 'opaque')) {
    const copy = res.clone()
    caches.open(VERSION).then(c => c.put(req, copy))
  }
  return res
}

// Weak Wi-Fi at events: give the network a few seconds, then use the saved copy.
function networkFirst(req) {
  return new Promise(resolve => {
    let done = false
    const fallback = () => caches.match(req, { ignoreSearch: req.mode === 'navigate' })
      .then(hit => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined))
    const timer = setTimeout(() => fallback().then(hit => { if (hit && !done) { done = true; resolve(hit) } }), 4000)
    fetch(req).then(res => {
      clearTimeout(timer)
      save(req, res)
      if (!done) { done = true; resolve(res) }
    }).catch(() => {
      clearTimeout(timer)
      fallback().then(hit => { if (!done) { done = true; resolve(hit || Response.error()) } })
    })
  })
}

self.addEventListener('fetch', e => {
  const req = e.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin === self.location.origin) {
    if (url.pathname.includes('/demo/')) return
    e.respondWith(networkFirst(req))
  } else if (SHARED.includes(url.hostname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => save(req, res))))
  }
})
