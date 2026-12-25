// 新しい版を先に取りにいき、つながらないときは前に開いた版を出す
const C='number-craft';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-180.png','icon-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.pathname.endsWith('version.txt'))return;
 const keep=r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r};
 if(u.origin===location.origin)e.respondWith((async()=>{const old=await caches.match(q,{ignoreSearch:true}),net=fetch(q,{cache:'no-cache'}).then(keep);if(!old)return net;net.catch(()=>{});return Promise.race([net,new Promise(r=>setTimeout(()=>r(old),4000))]).catch(()=>old)})());
 else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.match(q).then(r=>r||fetch(q).then(keep)))});
