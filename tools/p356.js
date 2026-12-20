/*p356 old-UI update: explicit cleanup SW, version check, one guarded reload, defer unsaved work*/
(function(){if(window.__p356)return;window.__p356=1;var dirty=false,pend=null;
addEventListener('input',function(e){if(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))dirty=true},true);
addEventListener('change',function(e){if(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))dirty=true},true);
addEventListener('submit',function(){dirty=false},true);
function busy(){var a=document.activeElement;return dirty||(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))||/exam|quiz|test/.test(location.hash)}
function go(v){try{if(sessionStorage.getItem('ati_p356_'+v))return;sessionStorage.setItem('ati_p356_'+v,'1')}catch(e){}
var q=new URLSearchParams(location.search);q.set('_b',v);location.replace(location.pathname+'?'+q.toString()+location.hash)}
function check(){try{fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){
if(!j||!j.v||j.v===window.__BUILD__)return;pend=j.v;if(!busy())go(pend)}).catch(function(){})}catch(e){}}
try{if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(function(r){try{r.update()}catch(e){}}).catch(function(){})}}catch(e){}
check();setInterval(function(){if(pend&&!busy())go(pend);else check()},60000);
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'){if(pend&&!busy())go(pend);else check()}});
function foot(){try{var f=document.getElementById('ft')||document.querySelector('footer');if(f&&!document.getElementById('ati-version')){var s=document.createElement('div');s.id='ati-version';s.textContent='الإصدار '+window.__BUILD__;s.style.cssText='text-align:center;padding:8px;font-size:12px;opacity:.75';f.appendChild(s)}}catch(e){}}
try{new MutationObserver(foot).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}foot();window.__p356check=check})();
