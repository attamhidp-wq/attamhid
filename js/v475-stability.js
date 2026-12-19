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
