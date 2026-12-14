const CACHE_NAME = "finance-budget-premium-v1";
const APP_SHELL = ["./","./index.html","./manifest.json","./icon.svg","./splash.svg"];
self.addEventListener("install", event => event.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(APP_SHELL)).then(()=>self.skipWaiting())));
self.addEventListener("activate", event => event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch", event => {
 const req=event.request, url=new URL(req.url);
 if(req.method!=="GET" || url.origin!==self.location.origin) return;
 if(req.mode==="navigate"){
  event.respondWith(fetch(req).then(res=>{const copy=res.clone();caches.open(CACHE_NAME).then(c=>c.put("./index.html",copy));return res;}).catch(()=>caches.match("./index.html").then(c=>c||caches.match("./"))));
 } else {
  event.respondWith(caches.match(req).then(c=>c||fetch(req).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE_NAME).then(cache=>cache.put(req,cp));}return res;})));
 }
});