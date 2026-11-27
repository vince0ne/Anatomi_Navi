// Anatomie-Navi offline storage (built by tools/build_pwa.py). A new build gets a new cache name, the old one is removed.
const CACHE = 'anatomie-navi-403633f7bc28';
const SHELL = ["./", "index.html", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "vendor/three/build/three.module.js", "vendor/three/examples/jsm/controls/OrbitControls.js", "vendor/three/examples/jsm/libs/meshopt_decoder.module.js", "vendor/three/examples/jsm/loaders/GLTFLoader.js", "vendor/three/examples/jsm/utils/BufferGeometryUtils.js"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
// the model files are stored right after the first start (the first page load fetched them before this worker took over)
const DATA = ["attach.glb.b64.txt", "female-breast.glb.b64.txt", "female-skin.glb.b64.txt", "female-uterlig.glb.b64.txt", "female-vulva.glb.b64.txt", "female-warp.b64.txt", "female.glb.b64.txt", "genital-ext.glb.b64.txt", "heart-ext.glb.b64.txt", "joints.glb.b64.txt", "larynx-ext.glb.b64.txt", "lymph.glb.b64.txt", "lymphv.glb.b64.txt", "muscles.glb.b64.txt", "nerves.glb.b64.txt", "organs.glb.b64.txt", "pericardium-ext.glb.b64.txt", "peritoneum-ext.glb.b64.txt", "pulleys.glb.b64.txt", "skeleton.glb.b64.txt", "skin.glb.b64.txt", "subcutis.glb.b64.txt", "vessels-ext.glb.b64.txt", "vessels-path.glb.b64.txt", "vessels.glb.b64.txt", "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&family=Spectral:ital,wght@0,500;0,600;1,500&display=swap"];
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('anatomie-navi-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
  .then(() => caches.open(CACHE)).then(c => Promise.all(DATA.map(f => c.match(f).then(m => m || c.add(f).catch(() => {}))))));
});
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url), same = u.origin === location.origin, font = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!same && !font) return;
  // the page: network first, so a new version arrives; everything else: from the store once it is there
  if (same && (r.mode === 'navigate' || u.pathname.endsWith('/index.html'))) {
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(CACHE).then(s => s.put(r, c)); return res; }).catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
    return; }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok || res.type === 'opaque') { const c = res.clone(); caches.open(CACHE).then(s => s.put(r, c)); } return res; })));
});
