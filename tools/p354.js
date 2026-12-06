/* =====================================================================
   v354 — حماية ما يكتبه المستخدم من إعادة رسم الصفحة
   كانت بعض التحديثات الخلفية (وصول بيانات من الخادم، تحميل صندوق، مزامنة)
   تعيد رسم الصفحة فيضيع ما كُتب في النماذج وتقفز الصفحة إلى الأعلى.
   الآن: قبل كل إعادة رسم لا يطلبها المستخدم نفسه تُحفظ الحقول التي عدّلها،
   ثم تُعاد كما كانت مع موضع المؤشر وموضع التمرير. وبعد الإرسال أو الحفظ
   لا يُعاد ملء النموذج حتى لا يبدو غير محفوظ.
   ===================================================================== */
(function(){var W=window,SENT=new WeakMap(),sentKeys={};
function txt(e){return String(e||'').replace(/\s+/g,' ').trim().slice(0,60)}
function formKey(el){var f=el.closest('form,.box,section,fieldset,details,[data-k]');if(!f)return 'app';return (f.id||'')+'|'+(f.getAttribute('onsubmit')||'').slice(0,60)+'|'+txt((f.querySelector('h2,h3,h4,b,legend,summary')||{}).textContent)}
function labOf(el){var l=el.closest('label');return l?txt(l.childNodes[0]&&l.childNodes[0].textContent||l.textContent):''}
function fields(){var a=document.getElementById('app');if(!a)return [];return [].slice.call(a.querySelectorAll('input,textarea,select,[contenteditable="true"]')).filter(function(e){var t=(e.type||'').toLowerCase();return t!=='hidden'&&t!=='file'&&t!=='password'&&t!=='submit'&&t!=='button'})}
function keys(list){var seen={};return list.map(function(e){var k=e.id?'#'+e.id:[formKey(e),e.name||'',e.placeholder||'',e.getAttribute('aria-label')||'',labOf(e),e.tagName,(e.type||'')].join('~');seen[k]=(seen[k]||0)+1;return k+'@'+seen[k]})}
function dirty(e){if(e.isContentEditable)return e.dataset.d354==='1';var t=(e.type||'').toLowerCase();if(t==='checkbox'||t==='radio')return e.checked!==e.defaultChecked;if(e.tagName==='SELECT'){return [].some.call(e.options,function(o){return o.selected!==o.defaultSelected})}return e.value!==e.defaultValue}
function val(e){var t=(e.type||'').toLowerCase();if(e.isContentEditable)return e.innerHTML;if(t==='checkbox'||t==='radio')return e.checked;if(e.tagName==='SELECT'&&e.multiple)return [].filter.call(e.options,function(o){return o.selected}).map(function(o){return o.value});return e.value}
function put(e,v){var t=(e.type||'').toLowerCase();if(e.isContentEditable){e.innerHTML=v;e.dataset.d354='1';return}if(t==='checkbox'||t==='radio'){e.checked=v;return}if(e.tagName==='SELECT'&&e.multiple){[].forEach.call(e.options,function(o){o.selected=v.indexOf(o.value)>-1});return}e.value=v}
function snap(){var L=fields(),K=keys(L),o={h:location.hash,y:W.scrollY,v:{},f:null};L.forEach(function(e,i){if(sentKeys[K[i]]&&Date.now()-sentKeys[K[i]]<10000)return;if(dirty(e))o.v[K[i]]=val(e);if(e===document.activeElement){o.f=K[i];try{o.s=[e.selectionStart,e.selectionEnd]}catch(x){}}});return o}
function restore(o){if(!o||o.h!==location.hash)return;var L=fields(),K=keys(L),n=0;L.forEach(function(e,i){var k=K[i];if(Object.prototype.hasOwnProperty.call(o.v,k)&&!dirty(e)){try{put(e,o.v[k]);n++}catch(x){}}if(o.f===k&&document.activeElement!==e){try{e.focus({preventScroll:true});if(o.s&&e.setSelectionRange)e.setSelectionRange(o.s[0],o.s[1])}catch(x){}}});
 if(Math.abs(W.scrollY-o.y)>2)try{W.scrollTo(0,o.y)}catch(x){}return n}
/* بعد الإرسال أو الضغط على زر داخل نموذج: لا يُعاد ملؤه */
function markSent(el){var f=el&&el.closest&&el.closest('form,.box,section,fieldset');if(!f)return;var L=fields(),K=keys(L);L.forEach(function(e,i){if(f.contains(e))sentKeys[K[i]]=Date.now()})}
document.addEventListener('submit',function(ev){markSent(ev.target)},true);
document.addEventListener('click',function(ev){var b=ev.target&&ev.target.closest&&ev.target.closest('button,[type=submit],.btn');if(b&&!/^(معاينة|Preview)$/.test(txt(b.textContent)))markSent(b)},true);
document.addEventListener('input',function(ev){var e=ev.target;if(e&&e.isContentEditable)e.dataset.d354='1'},true);
var USER=/^(click|submit|keydown|keyup|change|hashchange|popstate|pointerup|mouseup|touchend)$/;
function wrap(){var g0=W.go;if(typeof g0!=='function'||g0.__p354)return;var g=function(){try{W.dedup357&&W.dedup357()}catch(x){}var ev=W.event,user=!!(ev&&USER.test(ev.type)),o=null;
  if(!user){try{o=snap()}catch(x){o=null}}
  var r=g0.apply(this,arguments);
  if(o&&(Object.keys(o.v).length||o.f||o.y)){try{restore(o)}catch(x){}setTimeout(function(){try{restore(o)}catch(x){}},0)}
  return r};g.__p354=1;W.go=g;try{go=g}catch(x){}}
wrap();setInterval(wrap,1500);
W.snap354=snap;W.restore354=restore;
})();
