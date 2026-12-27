const F=['./','manifest.json','logo.svg','holo.js','local.js','privacy.html','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open('melia6').then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
