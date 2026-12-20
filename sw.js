/* attamhid v485-6c132f17 kill-switch: no cache, no navigate, no claim */
self.addEventListener("install",function(e){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil((async function(){try{var ks=await caches.keys();await Promise.all(ks.map(function(k){return caches.delete(k)}))}catch(x){}try{await self.registration.unregister()}catch(x){}})())});
