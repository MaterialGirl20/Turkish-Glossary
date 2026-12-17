// Офлайн-копия словаря
const CACHE='turkish-07ac8382';
const FILES=['./','index.html','audio.js?v=07ac8382','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('turkish-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET')return;
  const fixed=/audio\.js|fonts\.(googleapis|gstatic)\.com/.test(req.url);
  const save=r=>{if(r.ok||r.type==='opaque'){const copy=r.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return r};
  e.respondWith(fixed?caches.match(req).then(m=>m||fetch(req).then(save)):fetch(req).then(save).catch(()=>caches.match(req,{ignoreSearch:true})));
});
