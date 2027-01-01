const V='6nimmt-4',L=['./','manifest.webmanifest','icon-192.png','titel.woff2','text600.woff2','text800.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(L)));self.skipWaiting()});
// Nur eigene alte Speicher löschen: Tschaschel liegt auf derselben Adresse.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('6nimmt-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(r).then(async a=>{if(a.ok){const k=a.clone(),c=await caches.open(V);c.put(r,k).catch(()=>{})}return a}).catch(async()=>await caches.match(r)||(r.mode==='navigate'?await caches.match(new URL('./',self.registration.scope).href):null)||Response.error()))});
