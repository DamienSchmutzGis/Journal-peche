const V='peche-v13',SHELL=['./','./index.html','./manifest.json','./icon-192.png','lib/geotiff.js','lib/leaflet.js','lib/leaflet.css','lib/jszip.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='tuiles').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.origin!==location.origin&&u.hostname!=='wmts.geo.admin.ch')return;
 if(u.hostname==='wmts.geo.admin.ch'){e.respondWith(caches.open('tuiles').then(async c=>{const m=await c.match(e.request);if(m)return m;try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}catch(_){return new Response('',{status:504})}}));return}
 e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok&&(u.origin===location.origin||u.hostname==='cdnjs.cloudflare.com'))caches.open(V).then(c=>c.put(e.request,r.clone()));return r})))});
