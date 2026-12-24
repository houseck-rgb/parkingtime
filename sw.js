const C='parking-lock-1:'+registration.scope,F=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('parking-lock-')&&x.endsWith(':'+registration.scope)&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(registration.scope))return;
e.respondWith((async()=>{const c=await caches.open(C),nav=q.mode==='navigate';try{const r=await fetch(q,{cache:'no-cache'});if(r.ok)e.waitUntil(c.put(nav?'./':q,r.clone()));return r}catch(x){return(await c.match(nav?'./':q,{ignoreSearch:true}))||Response.error()}})())});
