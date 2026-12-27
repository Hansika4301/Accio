const C='kb-v1';
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.add('/')));
self.onfetch=e=>{const u=new URL(e.request.url); if(e.request.method!=='GET'||u.pathname.startsWith('/api'))return;
  e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))};
