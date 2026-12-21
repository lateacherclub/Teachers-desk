// Teacher's Desk service worker (independent build). Keep V in sync with VER in index.html and bump both when you publish a new version.
const V='td-v11',B=self.registration.scope,FILES=['','index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(f=>new URL(f,B).href);
const key=u=>u.origin+u.pathname;
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>{if(!r.ok)throw new Error(u);return c.put(u,r)})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('td-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url),same=u.origin===location.origin,k=key(u);
if((same&&FILES.includes(k))||/(^|\.)(fonts\.googleapis|fonts\.gstatic)\.com$/.test(u.hostname)){
e.respondWith(caches.open(V).then(c=>c.match(same?k:r).then(m=>{const n=(same?fetch(k,{cache:'no-cache'}):fetch(r)).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(same?k:r,res.clone());return res}).catch(()=>m);return m||n})))}});
