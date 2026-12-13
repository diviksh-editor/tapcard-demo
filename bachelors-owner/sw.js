const KEY='bachelors-owner-shell-v1';
const BASE=new URL('./',self.location.href);
const shell=['./','./index.html','./manifest.webmanifest'].map(s=>new URL(s,BASE).href);
const remote=['https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js','https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js','https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js','https://cdn.jsdelivr.net/npm/libphonenumber-js@1.13.18/+esm'];
self.addEventListener('install',event=>event.waitUntil(caches.open(KEY).then(async c=>{await c.addAll(shell);await Promise.allSettled(remote.map(url=>c.add(url)));await self.skipWaiting();})));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('bachelors-owner-shell-')&&k!==KEY).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.origin===BASE.origin&&u.pathname.startsWith(BASE.pathname)){event.respondWith(caches.open(KEY).then(async c=>{try{const v=await fetch(r);if(v.ok)await c.put(r,v.clone());return v;}catch{return await c.match(r)||await c.match(shell[0]);}}));return;}
 if(remote.includes(u.href)||(['www.gstatic.com','cdn.jsdelivr.net'].includes(u.hostname)&&r.destination==='script'))event.respondWith(caches.open(KEY).then(async c=>{const hit=await c.match(r);if(hit)return hit;const v=await fetch(r);if(v.ok)await c.put(r,v.clone());return v;}));
});
