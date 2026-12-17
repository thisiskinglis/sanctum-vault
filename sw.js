// Sanctum Vault service worker
// config.js + images = NETWORK FIRST, so your monthly edit
// shows immediately and never gets stuck in cache.
// App shell = cache first, so it opens offline like a real app.
const CACHE="sanctum-vault-v9";
const SHELL=["./","./index.html","./manifest.json","./icons/icon-192.png","./icons/icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
  const url=new URL(e.request.url);
  const fresh=url.pathname.endsWith("config.js")||url.pathname.endsWith("index.html")||url.pathname.endsWith("/")||url.pathname.includes("/images/");
  if(fresh){e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
