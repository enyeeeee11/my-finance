const C='finance-v1.3.1';
const files=['index.html','style.css?v=131','app.js?v=131','manifest.json?v=131','apple-touch-icon.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(files.map(f=>new Request(f,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('finance-')&&k!==C)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith((async()=>{const c=await caches.open(C);try{const r=await fetch(e.request,{cache:'reload'});if(r.ok)await c.put(e.request,r.clone());return r}catch{return await c.match(e.request)||(e.request.mode==='navigate'?await c.match('index.html'):undefined)||Response.error()}})())});
