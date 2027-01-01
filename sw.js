const V='t-7ea2eab9a2',S='stimme-1',G=/(stimme\d\.txt|ort)/;
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x.startsWith('t-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const holen=async(r,n)=>{const a=await fetch(r);if(a.ok||a.type==='opaque'){const c=await caches.open(n);c.put(r,a.clone()).catch(()=>{})}return a};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;if(r.mode==='navigate')return e.respondWith(holen(r,V).catch(()=>caches.match('./')));const n=G.test(r.url)?S:V;e.respondWith(caches.match(r).then(a=>a||holen(r,n)))});