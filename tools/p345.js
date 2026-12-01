/* =====================================================================
   v345 — (١) منع تداخل النصوص في كل الخطابات والإفادات جذرياً:
   قبل أي عرض أو تصدير (PDF/PNG/JPG/طباعة) تُقاس الصفحة؛ فإن طال المتن
   نُزّل التوقيع و«صورة مع التحية» تحته، وإن لم يتّسع صُغّر المتن قليلاً حتى
   لا يلامس التوقيع ولا رمز التحقق.
   (٢) وثيقة التخرج بتصميم واحد معتمد (الأحدث) لكل الأنواع.
   (٣) حذف النماذج الملغاة: القرار الإداري، والنموذجان الخاليان، وشهادة الاختبار القديمة.
   ===================================================================== */
(function(){var W=window;
function px(v){var n=parseFloat(v);return isNaN(n)?null:n}
function fitPage(p){var kids=[].filter.call(p.children,function(e){return e.style&&e.style.position==='absolute'});if(kids.length<3)return;
 var body=kids.find(function(e){var t=px(e.style.top);return t!=null&&t>=230&&t<=330&&e.offsetHeight>60});if(!body)return;
 if(body.dataset.f345){body.style.transform='';body.style.width='';body.style.left=body.dataset.l345||''}
 else{body.dataset.f345=1;body.dataset.l345=body.style.left||''}
 var sigs=kids.filter(function(e){if(e===body)return false;var t=px(e.dataset.t345!=null?e.dataset.t345:e.style.top);return t!=null&&t>=560&&!(e.style.bottom&&e.style.bottom!=='auto')});
 sigs.forEach(function(e){if(e.dataset.t345==null)e.dataset.t345=e.style.top;else e.style.top=e.dataset.t345});
 var bots=kids.filter(function(e){return e.style.bottom&&e.style.bottom!=='auto'&&e.offsetHeight>0});
 var limit=Math.min.apply(null,bots.map(function(e){return e.offsetTop}).concat([p.offsetHeight-60]));
 var bTop=body.offsetTop,bH=body.scrollHeight,gap=16;
 var scale=function(avail){var s=Math.max(.6,Math.min(1,avail/bH));if(s>=.999)return;var w0=body.offsetWidth;body.style.transformOrigin='top right';body.style.transform='scale('+s.toFixed(4)+')';body.style.width=(w0/s)+'px';body.style.left='auto'};
 if(!sigs.length){if(bTop+bH>limit-8)scale(limit-8-bTop);return}
 var sTop=Math.min.apply(null,sigs.map(function(e){return e.offsetTop})),sBot=Math.max.apply(null,sigs.map(function(e){return e.offsetTop+e.offsetHeight}));
 var need=bTop+bH+gap-sTop;if(need<=0)return;
 var room=Math.max(0,limit-8-sBot),shift=Math.min(need,room);
 if(shift>0)sigs.forEach(function(e){e.style.top=(e.offsetTop+shift)+'px'});
 if(need-shift>0)scale(sTop+shift-gap-bTop)}
function fitAll(root){root=root||document;var els=[];try{els=[].slice.call((root.querySelectorAll?root:document).querySelectorAll('div'))}catch(e){}if(root.tagName==='DIV')els.unshift(root);
 els.forEach(function(d){if(d.offsetHeight>=1000&&d.offsetHeight<=1260&&d.offsetWidth>=700&&d.offsetWidth<=900){try{fitPage(d)}catch(e){}}})}
W.fit345=fitAll;
/* قبل كل تصوير للوثيقة */
function wrap(f){if(!f||f.__w345)return f;var g=function(el){try{fitAll(el||document)}catch(e){}return f.apply(this,arguments)};g.__w345=1;return g}
try{var cur=W.html2canvas?wrap(W.html2canvas):undefined;Object.defineProperty(W,'html2canvas',{configurable:true,get:function(){return cur},set:function(v){cur=wrap(v)}})}catch(e){}
/* في المعاينة والطباعة */
var tq=0;function later(){clearTimeout(tq);tq=setTimeout(function(){fitAll(document);try{document.fonts&&document.fonts.ready.then(function(){fitAll(document)})}catch(e){}},60)}
try{new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){if(ms[i].addedNodes&&ms[i].addedNodes.length){later();return}}}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
W.addEventListener('beforeprint',function(){fitAll(document)});
/* وثيقة التخرج: تصميم واحد معتمد */
try{if(typeof GEN!=='undefined'&&GEN.ggrad){var gg=GEN.ggrad;GEN.dgrad=function(c,ctx){return gg(Object.assign({},c,{type:'ggrad',type0:'dgrad'}),ctx)};GEN.grad=function(c,ctx){return gg(Object.assign({},c,{type:'ggrad',type0:'grad'}),ctx)}}}catch(e){console.warn('v345 grad',e)}
try{var _ch=W.certHTML;if(typeof _ch==='function'&&!_ch.__g345){var ch=function(c){if(c&&(c.type==='dgrad'||c.type==='grad')){return _ch.call(this,Object.assign({},c,{type:'ggrad',type0:c.type}))}return _ch.apply(this,arguments)};ch.__g345=1;W.certHTML=ch;try{certHTML=ch}catch(e){}}}catch(e){console.warn('v345 certHTML',e)}
/* النماذج الملغاة */
var GONE=['dec','blank','free','exam'];
try{if(typeof CT!=='undefined')GONE.forEach(function(k){delete CT[k]})}catch(e){}
try{if(typeof DTL!=='undefined')GONE.forEach(function(k){delete DTL[k]})}catch(e){}
W.GONE345=GONE;
})();
