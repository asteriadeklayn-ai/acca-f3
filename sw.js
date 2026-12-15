const V="acca-f3-v4";
const FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-180.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const put=res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res};
  if(r.mode==="navigate"||r.url.endsWith(".html")){
    e.respondWith(fetch(r).then(put).catch(()=>caches.match(r).then(m=>m||caches.match("index.html"))));return;
  }
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(put)));
});
