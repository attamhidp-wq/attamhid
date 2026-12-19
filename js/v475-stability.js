/* v475 root stability guard: every portal.
Root cause: dozens of MutationObservers + 2s/6s tick layers re-render
and remove nodes on a timer; go() smooth-scrolls on every render.
On a phone each cycle shifts layout and replaces the tapped node.
Loaded FIRST; makes later layers idempotent. */
(function(){
'use strict';
if(window.__v475)return;window.__v475=1;
var lastGesture=0,lastHash=Date.now(),pointerDown=false;
function gesture(){lastGesture=Date.now();}
['pointerdown','touchstart','keydown','mousedown'].forEach(function(t){document.addEventListener(t,function(){gesture();if(t!=='keydown')pointerDown=true;},{capture:true,passive:true});});
['pointerup','touchend','mouseup','pointercancel','touchcancel'].forEach(function(t){document.addEventListener(t,function(){pointerDown=false;gesture();},{capture:true,passive:true});});
window.addEventListener('hashchange',function(){lastHash=Date.now();},true);
function userDriven(){var n=Date.now();return n-lastGesture<1500||n-lastHash<1500;}
function typing(){var a=document.activeElement;return a&&(/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)||a.isContentEditable);}
var oScrollTo=window.scrollTo.bind(window),oScrollBy=window.scrollBy.bind(window);
window.scrollTo=function(){if(userDriven()||Date.now()-lastHash<3000)return oScrollTo.apply(null,arguments);};
window.scrollBy=function(){if(userDriven())return oScrollBy.apply(null,arguments);};
if(window.Element&&Element.prototype.scrollIntoView){var oSIV=Element.prototype.scrollIntoView;Element.prototype.scrollIntoView=function(){if(userDriven())return oSIV.apply(this,arguments);};}
function norm(s){return String(s==null?'':s).replace(/[0-9]{1,2}:[0-9]{2}(:[0-9]{2})?/g,'T').replace(/ +/g,' ');}
function fp(s){s=norm(s);var h=5381,i=s.length;while(i--){h=((h<<5)+h+s.charCodeAt(i))|0;}return s.length+':'+h;}
var seen=new WeakMap(),pending=new WeakMap();
function dedupeHeadings(root){try{var scope=root&&root.querySelectorAll?root:document,map={},hs=scope.querySelectorAll('h1,h2,h3,h4');for(var i=0;i<hs.length;i++){var el=hs[i],t=(el.textContent||'').replace(/ +/g,' ').trim();if(t.length<4||el.closest('button,a,li,article,table,nav'))continue;if(map[t])el.classList.add('v475-dup');else{map[t]=1;el.classList.remove('v475-dup');}}var gs=scope.querySelectorAll('div,span,p,small,h3');for(var j=0;j<gs.length;j++){var gt=(gs[j].textContent||'').trim();if(gt==='\u0645\u0633\u0627\u0621 \u0627\u0644\u062e\u064a\u0631'||gt==='\u0635\u0628\u0627\u062d \u0627\u0644\u062e\u064a\u0631')gs[j].classList.add('v475-greet');}}catch(e){}}
var ihDesc=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');
if(ihDesc&&ihDesc.set){Object.defineProperty(Element.prototype,'innerHTML',{configurable:true,enumerable:ihDesc.enumerable,get:ihDesc.get,set:function(v){
 var isRoot=this.id==='app'||this.id==='main'||this.id==='root';
 if(isRoot&&typeof v==='string'&&v.length>200){var f=fp(v);
  if(seen.get(this)===f||fp(this.innerHTML)===f){seen.set(this,f);return;}
  if((pointerDown||typing())&&!userDriven()){var self=this;pending.set(this,v);setTimeout(function(){if(pending.get(self)===v&&!pointerDown&&!typing()){pending.delete(self);self.innerHTML=v;}},900);return;}
  seen.set(this,f);var y=window.scrollY;ihDesc.set.call(this,v);
  if(!userDriven()&&Math.abs(window.scrollY-y)>2)oScrollTo(0,y);
  var r=this;queueMicrotask(function(){dedupeHeadings(r);});return;}
 ihDesc.set.call(this,v);}});}
var NativeMO=window.MutationObserver;
if(NativeMO){window.MutationObserver=function(cb){var last=0,timer=0,self;
 var obs=new NativeMO(function(muts){var now=Date.now();
  if(pointerDown||typing()){if(timer)return;timer=setTimeout(function(){timer=0;last=Date.now();try{cb(muts,obs);}catch(e){}},1200);return;}
  if(now-last<1500){if(timer)return;timer=setTimeout(function(){timer=0;last=Date.now();try{cb(muts,obs);}catch(e){}},1500-(now-last));return;}
  last=now;cb(muts,obs);});return obs;};window.MutationObserver.prototype=NativeMO.prototype;}
var oSI=window.setInterval.bind(window);
window.setInterval=function(cb,delay){var args=[].slice.call(arguments,2);
 if(typeof cb==='function'&&delay&&delay<=7000){var src='';try{src=cb.toString();}catch(e){}
  if(/tick|killBanner|dedupe|facultyWatch|notice|studentBox|calLive|adminCards|sendNotice|__v46|__v47|central|render|go\(/.test(src)){var lastRun=0,lastFp='';
   return oSI(function(){var now=Date.now();if(document.hidden||pointerDown||typing())return;
    var app=document.getElementById('app');var cur=location.hash+'|'+(app?app.childElementCount+':'+app.innerHTML.length:document.body?document.body.childElementCount:0);
    if(cur===lastFp&&now-lastRun<30000)return;if(now-lastRun<8000&&cur===lastFp)return;
    lastRun=now;lastFp=cur;cb.apply(null,args);},delay);}}
 return oSI.apply(null,[cb,delay].concat(args));};
function css(){if(document.getElementById('v475css'))return;var s=document.createElement('style');s.id='v475css';
s.textContent='.v475-dup{display:none!important}.td241 .su,.td241 small{display:block!important;position:static!important;float:none!important;clear:both!important}.td241 h3{position:static!important;float:none!important;clear:both!important;line-height:1.4!important}.v475-greet{display:block!important;position:static!important;float:none!important;clear:both!important;flex:0 0 100%!important;width:100%!important;margin:0 0 4px!important;line-height:1.5!important}html{scrollbar-gutter:stable}img{aspect-ratio:auto}img[width][height]{height:auto}'
+'@media(max-width:700px){html,body{overflow-x:hidden!important;max-width:100vw}*,*::before,*::after{box-sizing:border-box}'
+'#app,main,.pv180{max-width:100vw!important;overflow-x:clip!important;padding-bottom:110px!important}'
+'#app *,main *{min-width:0!important;max-width:100%}'
+'h1,h2,h3,h4{position:static!important;float:none!important;clear:both!important;line-height:1.4!important;overflow-wrap:anywhere;height:auto!important;max-height:none!important}'
+'img,video,iframe,canvas,svg{max-width:100%!important;height:auto}'
+'table{display:block;overflow-x:auto;-webkit-overflow-scrolling:touch}'
+'[class*=card],[class*=Card],article,section{max-width:100%!important;overflow-wrap:anywhere}'
+'body{padding-bottom:env(safe-area-inset-bottom)}}'
+'@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}' ;
(document.head||document.documentElement).appendChild(s);dedupeHeadings(document);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',css);else css();
window.addEventListener('hashchange',function(){setTimeout(function(){dedupeHeadings(document);},350);});
window.__v475dedupe=dedupeHeadings;
})();

/* v478 cache-bust boot, no sync re-render, resize guard, diag */
(function(){
'use strict';if(window.__v478)return;window.__v478=1;
var stats=window.__v478stats={innerAttempts:0,innerApplied:0,innerQueued:0,scrollEvents:0,resizeSeen:0,resizeIgnored:0,bootCheck:'pending'};
var lastGesture=0,lastHash=Date.now(),rendersSinceHash=0,pendingEl=null,pendingHtml=null;
['click'].forEach(function(t){document.addEventListener(t,function(){lastGesture=Date.now();},{capture:true,passive:true});});
window.addEventListener('hashchange',function(){lastHash=Date.now();rendersSinceHash=0;},true);
window.addEventListener('scroll',function(){stats.scrollEvents++;},{passive:true});
function userDriven(){var n=Date.now();return n-lastGesture<2500||n-lastHash<2500;}
var lastW=window.innerWidth,oAEL=window.addEventListener.bind(window);
window.addEventListener=function(type,fn,opt){if(type==='resize'&&typeof fn==='function'){return oAEL('resize',function(ev){stats.resizeSeen++;var w=window.innerWidth;if(Math.abs(w-lastW)<50){stats.resizeIgnored++;return;}lastW=w;fn.call(window,ev);},opt);}return oAEL(type,fn,opt);};
try{fetch('/version.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json();}).then(function(j){stats.bootCheck=j&&j.v;if(j&&j.v&&j.v!=='v482'&&!sessionStorage.getItem('v482reloaded')){sessionStorage.setItem('v482reloaded',j.v);var u=new URL(location.href);u.searchParams.set('_boot',j.v);location.replace(u.toString());}}).catch(function(){stats.bootCheck='error';});}catch(e){}
function showUpdate(){if(document.getElementById('v478upd'))return;var b=document.createElement('button');b.id='v478upd';b.textContent='بيانات جديدة — تحديث';b.style.cssText='position:fixed;bottom:84px;inset-inline-start:12px;z-index:99999;background:#123c2b;color:#fff;border:0;border-radius:999px;padding:10px 16px;font:inherit;box-shadow:0 4px 16px rgba(0,0,0,.25)';b.onclick=function(){if(pendingEl&&pendingHtml!=null){var el=pendingEl,h=pendingHtml;pendingEl=null;pendingHtml=null;b.remove();rendersSinceHash=0;el.innerHTML=h;}};(document.body||document.documentElement).appendChild(b);}
var prevDesc=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');
if(prevDesc&&prevDesc.set){Object.defineProperty(Element.prototype,'innerHTML',{configurable:true,enumerable:prevDesc.enumerable,get:prevDesc.get,set:function(v){
 var isRoot=this.id==='app'||this.id==='main'||this.id==='root';
 if(isRoot&&typeof v==='string'&&v.length>200){stats.innerAttempts++;
  var allow=userDriven()||rendersSinceHash<3||this.innerHTML.length<200;
  if(!allow){stats.innerQueued++;pendingEl=this;pendingHtml=v;return;}
  rendersSinceHash++;stats.innerApplied++;}
 prevDesc.set.call(this,v);}});}
function diag(){if(!/[?&]diag=1/.test(location.search)&&location.hash.indexOf('diag')<0)return;var d=document.getElementById('v478diag');if(!d){d=document.createElement('div');d.id='v478diag';d.style.cssText='position:fixed;top:8px;inset-inline-end:8px;z-index:100000;background:#000;color:#0f0;padding:8px;font:12px monospace;direction:ltr;text-align:left';(document.body||document.documentElement).appendChild(d);}d.textContent=JSON.stringify(stats)+' y='+window.scrollY;}
setInterval(diag,1000);
var st=document.createElement('style');st.textContent='.v478-loading{position:fixed!important;top:0;inset-inline:0;z-index:99998;margin:0!important}' ;(document.head||document.documentElement).appendChild(st);
setInterval(function(){try{var els=document.querySelectorAll('div,p,span');for(var i=0;i<els.length;i++){var t=(els[i].textContent||'').trim();if(t.indexOf('جارٍ تحميل')===0&&t.length<80)els[i].classList.add('v478-loading');}}catch(e){}},3000);
})();
/* v482: no floating update/data buttons, no raw error toast, drop SW caches so old phones get fresh shell */
(function(){try{var st=document.createElement('style');st.textContent='#v478upd{display:none!important}html,body{overflow-anchor:none!important}';(document.head||document.documentElement).appendChild(st);}catch(e){}function clean(){try{var els=document.querySelectorAll('div,span,p,button,a');for(var i=0;i<els.length;i++){var t=(els[i].textContent||'').trim();if(t.length<220&&(t.indexOf('يتوفر تحديث جديد')>=0||t.indexOf('canceling statement')>=0||t.indexOf('بيانات جديدة')>=0)){var n=els[i];while(n.parentElement&&n.parentElement!==document.body&&(n.parentElement.textContent||'').trim().length<260)n=n.parentElement;n.remove();}}}catch(e){}}setInterval(clean,800);try{if(navigator.serviceWorker&&navigator.serviceWorker.getRegistrations)navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){r.unregister();});});if(window.caches&&caches.keys)caches.keys().then(function(ks){ks.forEach(function(k){caches.delete(k);});});}catch(e){}})();
/* v482: layers append duplicate export/action buttons on every sync tick (measured 8->90 in 2min). Block appending a button/link whose identical twin already exists in same parent, and duplicate-id nodes. */
(function(){try{var S=window.__v478stats=window.__v478stats||{};S.dupBlocked=0;function isDup(parent,node){try{if(!parent||!node||node.nodeType!==1||!parent.querySelectorAll)return false;if(node.id&&document.getElementById(node.id)&&document.getElementById(node.id)!==node)return true;var tag=node.tagName;if(tag!=='BUTTON'&&tag!=='A')return false;var t=(node.textContent||'').replace(/\s+/g,' ').trim();if(!t||t.length>60)return false;var kids=parent.children;for(var i=0;i<kids.length;i++){var k=kids[i];if(k!==node&&k.tagName===tag&&(k.textContent||'').replace(/\s+/g,' ').trim()===t)return true}return false}catch(e){return false}}var oA=Node.prototype.appendChild;Node.prototype.appendChild=function(n){if(isDup(this,n)){S.dupBlocked++;return n}return oA.call(this,n)};var oI=Node.prototype.insertBefore;Node.prototype.insertBefore=function(n,r){if(isDup(this,n)){S.dupBlocked++;return n}return oI.call(this,n,r)};if(Element.prototype.append){var oAp=Element.prototype.append;Element.prototype.append=function(){var a=[];for(var i=0;i<arguments.length;i++){if(isDup(this,arguments[i])){S.dupBlocked++}else a.push(arguments[i])}return oAp.apply(this,a)}}if(Element.prototype.prepend){var oPr=Element.prototype.prepend;Element.prototype.prepend=function(){var a=[];for(var i=0;i<arguments.length;i++){if(isDup(this,arguments[i])){S.dupBlocked++}else a.push(arguments[i])}return oPr.apply(this,a)}}/* clean duplicates already present from a queued render, once per scan */setInterval(function(){try{var seen={},btns=document.querySelectorAll('button');for(var i=0;i<btns.length;i++){var b=btns[i],p=b.parentElement;if(!p)continue;var t=(b.textContent||'').replace(/\s+/g,' ').trim();if(t.indexOf('xlsx')<0)continue;var key=t;if(seen[key]&&seen[key]!==b){b.remove()}else seen[key]=b}}catch(e){}},4000)}catch(e){}})();
(function(){try{var st=document.createElement('style');st.textContent='main small,main .su{position:static!important;float:none!important;display:block!important}';(document.head||document.documentElement).appendChild(st)}catch(e){}})();

/* v484: phone jumps - touch opened scrollTo/render gates; anchor scroll, queue bg renders while touching/scrolling, svh */
(function(){var lastClick=0,lastHash=Date.now(),lastTouch=0,pending=null;document.addEventListener('click',function(){lastClick=Date.now();},true);['touchstart','touchmove','pointerdown','wheel'].forEach(function(t){document.addEventListener(t,function(){lastTouch=Date.now();},{capture:true,passive:true});});window.addEventListener('hashchange',function(){lastHash=Date.now();pending=null;},true);var d=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');if(d&&d.set){Object.defineProperty(Element.prototype,'innerHTML',{configurable:true,get:d.get,set:function(v){var y=window.scrollY,h=location.hash,now=Date.now(),bg=(now-lastClick>900&&now-lastHash>900);if(bg&&typeof v==='string'&&v.length>5000&&(now-lastTouch<5000||y>0)){pending={el:this,v:v};return;}d.set.call(this,v);if(bg&&y>0&&location.hash===h){var r=function(){if(Math.abs(window.scrollY-y)>2)window.scrollTo(0,y);};r();requestAnimationFrame(r);setTimeout(r,60);setTimeout(r,300);}}});}setInterval(function(){if(pending&&Date.now()-lastTouch>6000&&Date.now()-lastClick>2000){var p=pending;pending=null;var y=window.scrollY;d.set.call(p.el,p.v);if(y>0)window.scrollTo(0,y);}},1000);try{var st=document.createElement('style');st.textContent='html,body{overflow-anchor:none!important}@media(max-width:700px){[style*="100vh"]{height:100svh!important;max-height:100svh!important}}';(document.head||document.documentElement).appendChild(st);}catch(e){}})();
