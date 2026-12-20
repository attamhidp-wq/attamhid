/* attamhid v490-1e00bf1a network-first cleanup worker */
var C='attamhid-v490-1e00bf1a';
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil((async function(){try{var ks=await caches.keys();await Promise.all(ks.filter(function(k){return k!==C}).map(function(k){return caches.delete(k)}))}catch(x){}try{await self.clients.claim()}catch(x){}})())});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;if(/version.json|tamhid-live|shell-loader/.test(e.request.url))return;e.respondWith((async function(){try{var r=await fetch(e.request);try{var c=await caches.open(C);c.put(e.request,r.clone())}catch(x){}return r}catch(x){var m=await caches.match(e.request);if(m)return m;throw x}})())});
