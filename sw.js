/* The app opens from the release the user chose, kept on this device. This file only reads: the page downloads, checks and switches a release (see "app version" in index.html).
   bepctest-ctl holds { cur, prev:[...], ok, from, tries, at }; every release has its own store bepctest-rel-<version>. The shop's records are not here. */
const CTL = 'bepctest-ctl', REL = 'bepctest-rel-', KEY = new URL('./__ctl', self.registration.scope).href;
const getCtl = async () => { try{ const r = await (await caches.open(CTL)).match(KEY); return r ? await r.json() : null; }catch(e){ return null; } };
const putCtl = async c => { await (await caches.open(CTL)).put(KEY, new Response(JSON.stringify(c), { headers:{ 'Content-Type':'application/json' } })); };
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
/* a release that was just switched on and does not report a good start in three openings: the one before it comes back by itself */
async function opened(c){
  if(!c || c.ok !== false || !c.from || c.from === c.cur) return c; const now = Date.now(); if(now - (c.at || 0) < 5000) return c;
  c.at = now; c.tries = (c.tries || 0) + 1; if(c.tries > 3 && await caches.has(REL + c.from)){ const bad = c.cur; c.cur = c.from; c.prev = (c.prev || []).filter(v => v !== c.from && v !== bad); c.ok = true; c.back = bad; c.from = ''; c.tries = 0; }
  await putCtl(c); return c;
}
self.addEventListener('fetch', e => {
  const q = e.request; if(q.method !== 'GET') return; const u = new URL(q.url); if(u.origin !== location.origin || !u.href.startsWith(self.registration.scope) || u.searchParams.has('net')) return;
  e.respondWith((async () => {
    const nav = q.mode === 'navigate'; let c = await getCtl(); if(nav) c = await opened(c);
    if(c && c.cur && await caches.has(REL + c.cur)){
      const s = await caches.open(REL + c.cur), home = u.href.split(/[?#]/)[0] === self.registration.scope, r = home ? await s.match(new URL('./index.html', self.registration.scope).href) : await s.match(q, { ignoreSearch:true }); if(r) return r;
      try{ return await fetch(q); }catch(x){ return (nav && await s.match(new URL('./index.html', self.registration.scope).href)) || Response.error(); }
    }
    try{ return await fetch(q); }catch(x){ return (await caches.match(q, { ignoreSearch:true })) || (nav && await caches.match('./index.html')) || Response.error(); } /* before the first release is kept */
  })());
});
