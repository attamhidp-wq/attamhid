/* =====================================================================
   v303 — الوثائق الرسمية:
   1) الصيغة بحسب الجنس تلقائياً: الطالب/الطالبة، المذكور/المذكورة، طلبه/طلبها ... بحسب جنس صاحب الوثيقة
      المسجّل (الطلاب، هيئة التدريس، الموظفون، المتقدمون)، فلا تظهر صيغ مزدوجة مثل «الطالب/ـة».
   2) (أُلغي في v305: الختم في السجل الأكاديمي وحده، وبقية الوثائق بالتوقيع فقط.)
   لا بيانات شخصية في الشيفرة.
   ===================================================================== */
(function(){try{
var W=window,X=W.V51;if(!X)return;
var SEAL='img/seal59-v126a.webp';
function norm(v){v=String(v||'').trim();if(/^(أنثى|انثى|female|f|ف)$/i.test(v))return 'f';if(/^(ذكر|male|m|ذ)$/i.test(v))return 'm';return ''}
function sexOf(c){if(!c)return '';var s=norm(c.sex||c.gender);if(s)return s;
 var ids=[c.sid,c.uid,c.pid].filter(Boolean).map(String),L=[];
 try{L=L.concat(S.students||[],S.faculty||[],(S.v51&&S.v51.members)||[])}catch(e){}
 for(var i=0;i<L.length;i++){var o=L[i];if(o&&ids.indexOf(String(o.id))>=0){s=norm(o.sex||o.gender);if(s)return s}}
 return ''}
X.sex303=sexOf;
/* v309: صفحة التحقق — تواريخ يوم/شهر/سنة، وأرقام عربية في النص العربي */
try{(function(){var M='٠١٢٣٤٥٦٧٨٩',AR=/[ء-ي]/,LA=/[A-Za-z]/;
 function fx(el){if(!el||el.__v309)return;var tx=el.textContent||'';if(!AR.test(tx))return;el.__v309=1;var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null),n,L=[];while(n=w.nextNode())L.push(n);
  L.forEach(function(t){var v=t.nodeValue;if(!/[0-9]/.test(v))return;v=v.replace(/\b(\d{4})-(\d{2})-(\d{2})\b/g,'$3/$2/$1');var p=t.parentNode,line=p&&p.closest?p.closest('div,td,li,p'):p;var lt=(line||p).textContent||'';
   /* السطر الثنائي اللغة: نحوّل الجزء العربي فقط */
   if(LA.test(lt)&&!(p&&p.closest&&p.closest('[dir=ltr],bdi,span[dir=ltr]'))&&AR.test(v)&&!LA.test(v))v=v.replace(/[0-9]/g,function(x){return M[+x]});
   else if(!LA.test(lt))v=v.replace(/[0-9]/g,function(x){return M[+x]});
   t.nodeValue=v})}
 function scan(){if(!/^#\/verify/.test(location.hash||''))return;[].slice.call(document.querySelectorAll('main .msg')).forEach(fx)}
 new MutationObserver(function(){clearTimeout(scan.t);scan.t=setTimeout(scan,60)}).observe(document.documentElement,{childList:true,subtree:true});})()}catch(e){}

/* v308: نافذة المستند فوق شريط التنقل السفلي على الجوال، فلا يحجب أي جزء منه */
try{var st308=document.createElement('style');st308.id='css308';st308.textContent='html body #mod,html body .xov{z-index:9000!important}body:has(#mod[style*="block"]) #mb185,body:has(.xov) #mb185,body:has(#mod[style*="block"]) #pwa132,body:has(.xov) #pwa132{display:none!important}@media (max-width:900px){#mod,.xov{padding-bottom:calc(24px + env(safe-area-inset-bottom))!important}}';document.head.appendChild(st308)}catch(e){}

/* صيغ مزدوجة ← صيغة واحدة */
var AR='ء-ي';
var RX=[
 [new RegExp('ي(['+AR+']+)/ت\\1(?!['+AR+'])','g'),function(m,a,sx){return sx==='f'?'ت'+a:'ي'+a}],
 [new RegExp('(['+AR+']+)ه/ا(?!['+AR+'])','g'),function(m,a,sx){return sx==='f'?a+'ها':a+'ه'}],
 [new RegExp('(['+AR+']+)/ـ?ة(?!['+AR+'])','g'),function(m,a,sx){return sx==='f'?a+'ة':a}],
 [new RegExp('(['+AR+']+)ى/ت(?!['+AR+'])','g'),function(m,a,sx){return sx==='f'?a+'ت':a+'ى'}],
 [new RegExp('(['+AR+']+)/ـ?ت(?!['+AR+'])','g'),function(m,a,sx){return sx==='f'?a+'ت':a}],
 [/\(ـة\)|\(ة\)/g,function(m,sx){return ''}]
];
function gender(h,sx){if(!sx||typeof h!=='string')return h;
 return h.split(/(<[^>]+>)/).map(function(p){if(!p||p.charAt(0)==='<')return p;
  RX.forEach(function(r){p=p.replace(r[0],function(){var a=[].slice.call(arguments);var m=a[0];var g=a.slice(1,a.length-2);return r[1].apply(null,[m].concat(g,[sx]))})});return p}).join('')}
X.gender303=gender;
/* ختم رئيس المعهد مع توقيعه */
function seal(h){if(typeof h!=='string'||h.indexOf('data-sg289')<0||h.indexOf('data-seal303')>=0)return h;
 try{var d=document.createElement('div');d.innerHTML=h;
  [].slice.call(d.querySelectorAll('[data-sg289]')).forEach(function(s){var t=(s.textContent||'');if(!/رئيس المعهد|Chairman/.test(t))return;
   s.style.position='relative';var im=document.createElement('img');im.setAttribute('src',SEAL);im.setAttribute('alt','');im.setAttribute('data-seal303','1');
   im.setAttribute('style','position:absolute;left:-96px;top:2px;height:90px;opacity:.82;transform:rotate(-9deg);pointer-events:none');s.appendChild(im)});
  return d.innerHTML}catch(e){return h}}
/* صاحب الوثيقة من لقطتها المحفوظة إذا لم تكن بياناته محمّلة (صفحة التحقق العامة، بوابة الموظف) */
function withHolder(c,fn){var undo=[];try{if(c&&(c.uid||c.sid)&&c.name){var id=String(c.sid||c.uid),L,k=c.sid?'s':(/^2/.test(id)?'m':'f');
 if(k==='m'){S.v51=S.v51||{};S.v51.members=S.v51.members||[];L=S.v51.members}else if(k==='s'){S.students=S.students||[];L=S.students}else{S.faculty=S.faculty||[];L=S.faculty}
 if(!L.some(function(o){return o&&String(o.id)===id})){var o={id:id,name:c.name,nameEn:c.nameEn||'',sex:c.sex||'',title:c.pTitle||'',titleEn:c.pTitleEn||'',kind:'admin',active:1,progName:c.progName||'',_tmp303:1};L.push(o);undo.push([L,o])}}}catch(e){}
 try{return fn()}finally{undo.forEach(function(u){var i=u[0].indexOf(u[1]);if(i>=0)u[0].splice(i,1)})}}
try{var _ch=W.certHTML||certHTML;if(typeof _ch==='function'&&!_ch.__v303){var f=function(c){var self=this,args=arguments;var h=withHolder(c,function(){return _ch.apply(self,args)});/* v305: لا ختم إلا في السجل الأكاديمي */try{h=gender(h,sexOf(c))}catch(e){}return h};
 for(var k in _ch)try{f[k]=_ch[k]}catch(e){}f.__v303=1;certHTML=f;try{W.certHTML=f}catch(e){}}}catch(e){console.error('v303 wrap',e)}
}catch(e){console.error('v303',e)}})();
