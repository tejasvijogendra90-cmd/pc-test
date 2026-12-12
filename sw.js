const CACHE = 'bepctest-1797380000000', FILES = ["./","./index.html","./qrcode.js","./xlsx.full.min.js","./manifest.json","./icon-192.png","./icon-512.png"], MORE = ["./pdf.min.js","./pdf.worker.min.js","./guide-pc-hi.pdf","./guide-pc-en.pdf"];
self.addEventListener('install', e => { /* the app itself must be complete; the PDF reader and guides are kept too, but a guide that cannot be fetched does not stop the install */ e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache:'reload' }))).then(() => Promise.all(MORE.map(f => c.add(f).catch(() => {})))))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('bepctest-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET') return; const u = new URL(e.request.url); if(u.origin !== location.origin && u.host !== 'cdnjs.cloudflare.com') return;
  e.respondWith(fetch(e.request).then(r => { if(r.ok){ const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)).catch(() => {}); } return r; }).catch(() => caches.match(e.request, { ignoreSearch:true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
