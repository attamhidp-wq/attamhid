/* v474 stability: kill SW+caches once, dedupe duplicate ids, never reload/scroll */
(function(){if(window.__ati474)return;window.__ati474=1;try{if("serviceWorker" in navigator){navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){r.unregister()})}).catch(function(){})}}catch(e){}try{if(window.caches){caches.keys().then(function(ks){ks.forEach(function(k){caches.delete(k)})}).catch(function(){})}}catch(e){}
function dedupeIds(){var a=document.activeElement;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))return;var seen={},els=document.querySelectorAll("[id]");for(var i=0;i<els.length;i++){var id=els[i].id;if(!id)continue;if(seen[id]){els[i].remove()}else{seen[id]=1}}}
var t=null;function schedule(){if(t)return;t=setTimeout(function(){t=null;dedupeIds()},800)}
if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",schedule)}else{schedule()}
try{new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}})();
