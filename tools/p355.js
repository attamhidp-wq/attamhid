/*p355 stop background rerender at source; explicit only; idempotent appends; no interval/pending*/
(function(){if(window.__p355)return;window.__p355=1;var exp=Date.now(),rk='';
['pointerdown','click','keydown','submit','hashchange','popstate'].forEach(function(e){addEventListener(e,function(){exp=Date.now()},true)});
['touchmove','wheel'].forEach(function(e){addEventListener(e,function(){exp=0},{passive:true,capture:true})});
function route(){return location.hash+'|'+(typeof tab!=='undefined'?tab:'')+'|'+(typeof me!=='undefined'&&me?(me.id||me.r||''):'')}
function dedupe(){wrap();try{var nav=document.getElementById('nav');if(nav){var seen={};nav.querySelectorAll('.lang-group,#themeBtn').forEach(function(el){var k=el.className+'|'+el.textContent;if(seen[k])el.remove();else seen[k]=1})}
var p=document.getElementById('pwa132');if(p)p.remove();
['v478-loading','v482-update','v484-update'].forEach(function(id){var e=document.getElementById(id);if(e)e.remove()})}catch(e){}}
var orig=null;function wrap(){if(orig||typeof window.go!=='function')return;orig=window.go;window.go=function(){var a=document.getElementById('app'),r=route();
if(a&&a.children.length&&rk===r&&Date.now()-exp>12000)return;
var same=rk===r,y=window.scrollY;rk=r;var out=orig.apply(this,arguments);dedupe();
if(same&&Math.abs(window.scrollY-y)>2)window.scrollTo(0,y);return out}}wrap();
try{new MutationObserver(dedupe).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
window.__p355dedupe=dedupe})();
