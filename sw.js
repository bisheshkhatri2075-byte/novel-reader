const C='novels-v5',F=['./','index.html','pdf.min.js','pdf.worker.min.js','jszip.min.js','manifest.json','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(u,{cache:'reload'}).then(r=>c.put(u,r))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin)return;
 const page=r.mode==='navigate'||/(\/|index\.html|manifest\.json)$/.test(u.pathname);
 if(page)e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{const y=x.clone();caches.open(C).then(c=>c.put(r,y));return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));
 else e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)));
});
