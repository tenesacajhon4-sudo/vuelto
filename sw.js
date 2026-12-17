const C='vuelto-1',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vuelto-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Responde al instante desde la copia guardada y la actualiza cuando hay internet.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 const net=fetch(e.request).then(async r=>{if(r.ok||r.type==='opaque')await(await caches.open(C)).put(e.request,r.clone());return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.match(e.request).then(h=>h||net))});
