/* v462 kill-switch: remove stale service worker and caches */
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil((async function(){try{var ks=await caches.keys();await Promise.all(ks.map(function(k){return caches.delete(k)}))}catch(err){}try{await self.registration.unregister()}catch(err){}try{var cs=await self.clients.matchAll({type:'window'});cs.forEach(function(c){if('navigate' in c)c.navigate(c.url)})}catch(err){}})())});
