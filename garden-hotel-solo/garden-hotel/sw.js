const V='garden-hotel-solo-v1';
const SHELL=['index.html','desktop.html','manifest.json','icon-192.png','icon-512.png','favicon.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(V).then(c=>Promise.allSettled(SHELL.map(u=>c.add(u)))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{
    const c2=res.clone();caches.open(V).then(c=>c.put(e.request,c2)).catch(()=>{});return res;
  }).catch(()=>caches.match('index.html'))));
});
