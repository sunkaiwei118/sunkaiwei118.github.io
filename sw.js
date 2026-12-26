const C='wb-11.1-314a489f';const F=['./', 'index.html', 'icon180.png', 'icon512.png', 'manifest.json', 'b1.js', 'b2.js', 'b3.js', 'b4.js', 'b5.js', 'city.jpg', 'f1.js', 'f2.js', 'f3.js', 'f4.js', 'lottie.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
