// Runs beside the app and lets it open with no signal. The build fills in the two names below.
// Maps, routes and music come from other sites and are never kept.
const FILES = ["./","assets/LiveMap-w0Ac-fH2.js","assets/PlanMap-C0KJMMAI.js","assets/atkinson-hyperlegible-next-extra-wght-normal-B7--D2re.woff2","assets/atkinson-hyperlegible-next-latin-ext-wght-normal-CEqc2yT1.woff2","assets/atkinson-hyperlegible-next-latin-wght-normal-C_xdwKcO.woff2","assets/index-BqKKex4v.js","assets/index-BwAgKltk.css","assets/inter-latin-wght-normal-CYcOjjCb.woff2","assets/maplibre-gl-worker-nLUNR9hF.js","assets/pinIcons-Buwuiazf.js","assets/pinIcons-vh-t_kPv.css"]
const PREFIX = 'maps-and-songs-'
const CACHE = PREFIX + '40ffef5672'
const SLOW_MS = 4000

self.addEventListener('install', (event) => {
  // 'reload' skips the browser's own store, which may still hold the page from before an update.
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))),
  )
})

self.addEventListener('activate', (event) => {
  // The rest of the website shares this storage, so only this app's own old copies go.
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(
          names.filter((n) => n.startsWith(PREFIX) && n !== CACHE).map((n) => caches.delete(n)),
        ),
      ),
  )
})

async function openPage(request) {
  const saved = () => caches.open(CACHE).then((cache) => cache.match('./'))
  const slow = new Promise((done) => setTimeout(done, SLOW_MS)).then(saved)
  const network = fetch(request)
  try {
    return (await Promise.race([network, slow])) ?? (await network)
  } catch {
    return (await saved()) ?? Response.error()
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
  if (request.mode === 'navigate') event.respondWith(openPage(request))
  else
    event.respondWith(
      caches
        .open(CACHE)
        .then((cache) => cache.match(request))
        .then((hit) => hit ?? fetch(request)),
    )
})
