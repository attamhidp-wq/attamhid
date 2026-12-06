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
function fitCols(root){[].slice.call((root.querySelectorAll?root:document).querySelectorAll('.g8-ra,.g8-re')).forEach(function(a){
  if(a.dataset.fs345==null)a.dataset.fs345=a.style.fontSize||'';else a.style.fontSize=a.dataset.fs345;
  for(var k=0;k<30&&a.scrollWidth>a.clientWidth+1;k++){var f=parseFloat(getComputedStyle(a).fontSize);if(f<=9.5)break;a.style.fontSize=(f-.5)+'px'}})}
var _fa=fitAll;fitAll=function(root){_fa(root);try{fitCols(root||document)}catch(e){}};
W.fit345=fitAll;
/* قبل كل تصوير للوثيقة */
function wrap(f){if(!f||f.__w345)return f;var g=function(el){try{fitAll(el||document)}catch(e){}return f.apply(this,arguments)};g.__w345=1;return g}
try{var cur=W.html2canvas?wrap(W.html2canvas):undefined;Object.defineProperty(W,'html2canvas',{configurable:true,get:function(){return cur},set:function(v){cur=wrap(v)}})}catch(e){}
/* في المعاينة والطباعة */
function tag350(){try{[].forEach.call(document.querySelectorAll('#app table:not([data-t350])'),function(tb){var hd=tb.querySelector('tr');if(!hd)return;var tx=hd.textContent;if(/بيانات الدخول|Sign-in details/.test(tx)&&/الاسم|Name/.test(tx)){tb.classList.add('st350')}tb.setAttribute('data-t350','1')})}catch(e){}}
var tq=0;function later(){clearTimeout(tq);tq=setTimeout(function(){tag350();try{fixDates()}catch(e){}fitAll(document);try{document.fonts&&document.fonts.ready.then(function(){fitAll(document)})}catch(e){}},60)}
try{new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){if(ms[i].addedNodes&&ms[i].addedNodes.length){later();return}}}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
W.addEventListener('beforeprint',function(){fitAll(document)});
/* وثيقة التخرج: تصميم واحد معتمد (تصميم «وثيقة تخرج — الدبلوم العام») لكل الأنواع.
   البيان: على نموذج الخطاب الرسمي الحديث بدل النموذج القديم.
   ومسارات الصور نسبية → مطلقة حتى يظهر التوقيع من أي صفحة. */
var e5=function(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
function stmt345(c){var V=W.V51||{},F=V.f289;if(!F)return null;
 var sg=[];try{sg=(V.resolveSigners('stmt')||[]).slice(0,1)}catch(e){}
 var subj=c.name&&c.name!=='—'?'بيان بشأن «'+e5(c.name)+'»':'بيان';
 var txt=e5(c.text||'').replace(/\n+/g,'<br>');
 var h=F.head({unit:'الإدارة العامة',unitEn:'General Administration'})+F.meta({rec:c.rec,date:c.date,att:c.att})+
  '<div style="position:absolute;top:262px;right:64px;left:64px;color:#111">'+
   '<p style="margin:0 0 12px;font-size:16px"><b>الموضوع:</b> '+subj+'</p>'+F.TITLE('بيان')+
   '<p style="margin:0 0 6px;font-size:16px;font-weight:700">إلى من يهمه الأمر</p>'+
   '<p style="margin:0 0 8px;font-size:16px">السلام عليكم ورحمة الله وبركاته، وبعد:</p>'+
   '<p style="margin:0 0 8px;font-size:16px;line-height:2;text-align:justify;text-indent:28px">'+txt+'</p>'+
   '<p style="margin:12px 0 0;font-size:16px;text-align:center">وتقبلوا خالص التحية والتقدير،،،</p></div>'+
  '<div style="position:absolute;top:836px;right:64px;left:64px;display:flex;justify-content:space-between;align-items:flex-start">'+
   '<div style="padding-top:6px">'+F.cc(['ملف الإدارة المركزية','ملف الإدارة العامة','الملف العام'])+'</div><div style="display:flex;gap:18px">'+sg.map(function(s){return F.sign(s,250)}).join('')+'</div></div>'+
  F.verify({rec:c.rec,qr:V.qrV64?V.qrV64(c.rec):''})+F.foot();
 return F.page(h,'stmt')}
try{var _ch=W.certHTML;if(typeof _ch==='function'&&!_ch.__g345){var ch=function(c){var h;
  if(c&&(c.type==='ggrad'||c.type==='grad'))h=_ch.call(this,Object.assign({},c,{type:'dgrad',type0:c.type}));
  else if(c&&c.type==='stmt'&&!c.old345){try{h=stmt345(c)}catch(e){console.warn('v345 stmt',e)}if(!h)h=_ch.apply(this,arguments)}
  else h=_ch.apply(this,arguments);
  if(typeof h==='string')h=h.replace(/(src=["'])(img\/)/g,'$1/img/');return h};
 ch.__g345=1;W.certHTML=ch;try{certHTML=ch}catch(e){}}}catch(e){console.warn('v345 certHTML',e)}
/* السجل الأكاديمي: سطرا اسم المقرر (عربي/إنجليزي) داخل الخلية دون تداخل */
try{var st=document.createElement('style');st.id='css345';st.textContent='#app td select{min-width:118px}#app td input[type=date]{min-width:140px}#app td input[type=number]{min-width:70px}#app div:has(>table){overflow-x:auto;max-width:100%}.st350 td,.st350 th{vertical-align:middle}.st350 td:nth-child(2){min-width:150px;font-weight:600;line-height:1.5}.st350 td:nth-child(3){min-width:170px;font-size:13px;line-height:1.5}.st350 select{min-width:120px}.st350 td .btn{padding:4px 9px!important;font-size:12.5px!important;min-height:0!important;margin:2px!important}.st350 td:last-child{font-size:12px;min-width:210px;line-height:1.6}.pre339{display:grid;gap:12px;margin:12px 0}.pre339>.box{margin:0!important}.g9p .g9-tr .nm{justify-content:center;gap:0;padding:0 6px!important}.g9p .g9-tr .nm b{font-size:10.5px!important;line-height:1!important;display:block;padding-top:1px}.g9p .g9-tr .nm i{font-size:8.6px!important;line-height:1!important;display:block;padding-top:2px}.g9-sct th b,.g9-sct th i{display:inline!important;line-height:1!important}.g9-sct th b{font-size:11px!important}.g9-sct th i{font-size:9px!important;margin-inline-start:4px}.g9-sct th,.g9-sct td{padding-top:1px!important;padding-bottom:1px!important}.g9-sr>div:first-child{gap:2px}.g9-sr>div:first-child b{font-size:11px!important;line-height:1!important}.g9-sr>div:first-child i{font-size:8.5px!important;line-height:1!important}.g9-sd{padding-bottom:4px}.g9-sd .r>span{line-height:1.25}.ad307,.ad307 *{font-family:Amiri,serif!important}.g9-sd bdi .ad307,.g9 bdi .ad307{font-family:Amiri,serif!important}';document.head.appendChild(st)}catch(e){}
/* v350: تصنيف موحّد للطالب (مطابق لدالة الخادم v350_stu_cat) — مصدر واحد لكل الإحصاءات */
W.stuCat350=function(s){if(!s)return 'deleted';if(s.deleted===true||s.deleted===1||s.deleted==='true')return 'deleted';if(s.dup357)return 'dup';if(s.test===true||s.test==='true'||s.test===1)return 'test';
 var st=String(s.status||'');if(/(متخرج|خريج|graduat)/i.test(st))return 'grad';if(/(منسحب|مفصول|محروم|موقوف|withdr|dismiss)/i.test(st))return 'out';
 var td=(W.makkahToday?makkahToday():new Date().toISOString().slice(0,10));if(s.defer314&&s.defer314.start&&s.defer314.start>td)return 'upcoming';
 try{var T=(W.V51&&V51.termById61)?V51.termById61(s.regTerm64):null;if(T&&T.start&&T.start>td)return 'upcoming'}catch(e){}return 'current'};
W.stuCounts350=function(){var o={current:0,upcoming:0,grad:0,out:0,test:0,records:0};((typeof S!=='undefined'&&S.students)||[]).forEach(function(s){var c=stuCat350(s);if(o[c]!=null)o[c]++;if(c!=='test'&&c!=='deleted'&&c!=='dup')o.records++});return o};
/* v357: ملفات مكررة لخريجين (نسخ بلا بريد ولا وثائق) تُعزل عن القوائم والإحصاءات دون حذف */
W.dedup357=function(){try{if(typeof S==='undefined'||!S||!Array.isArray(S.students))return;var A=S.students,D=S.dup357||(S.dup357=[]);for(var i=A.length-1;i>=0;i--){var x=A[i];if(x&&x.dup357){A.splice(i,1);if(!D.some(function(y){return y.id===x.id}))D.push(x)}}}catch(e){}};setInterval(W.dedup357,800);
function cntBox350(){var o=stuCounts350(),AD=function(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})},it=function(n,l,c){return '<div style="flex:1 1 130px;border:1px solid #d6dde8;border-radius:8px;padding:8px 10px;background:#fff;border-inline-start:4px solid '+c+'"><div style="font-size:22px;font-weight:700;color:#14284B">'+AD(n)+'</div><div class="mu" style="font-size:13px">'+l+'</div></div>'};
 return '<div class="box cnt350" style="display:flex;flex-wrap:wrap;gap:8px;align-items:stretch">'+it(o.current,'منتظمون في الفصل الحالي','#1a7f37')+it(o.upcoming,'مقبولون لم تبدأ دراستهم','#2f5fb3')+it(o.grad,'خريجون','#6b4fa8')+(o.out?it(o.out,'منسحبون أو موقوفون','#b42318'):'')+it(o.records,'جميع الملفات','#9aa4b1')+((S.dup357||[]).length?'<p class="mu" style="flex-basis:100%;margin:0;font-size:12px">عُزلت '+AD((S.dup357||[]).length)+' ملفاً مكرراً لخريجين (نسخ بلا بريد ولا وثائق) عن القوائم والإحصاءات، بانتظار قرار الحذف.</p>':'')+'<p class="mu" style="flex-basis:100%;margin:2px 0 0;font-size:12px">تصنيف واحد يُستعمل في كل الإحصاءات والتقرير اليومي. الطلاب التجريبيون لا يُحتسبون'+(o.test?' ('+AD(o.test)+')':'')+'.</p></div>'}
W.cntBox350=cntBox350;
try{(function hook(){if(typeof V==='undefined'||!V||typeof V.admin!=='function'){setTimeout(hook,400);return}if(V.admin._c350)return;var f=V.admin,g=function(){var h=f.apply(this,arguments);try{if(typeof tab!=='undefined'&&tab==='st'&&typeof h==='string'&&typeof me!=='undefined'&&me&&me.r==='admin'){var k=h.indexOf('<table');if(k>-1)h=h.slice(0,k)+cntBox350()+h.slice(k)}}catch(e){}return h};g._c350=1;V.admin=g})()}catch(e){}
/* v356: التواريخ في واجهة عربية تُعرض بأرقام عربية وصيغة يوم/شهر/سنة (عرض فقط، لا تتغيّر البيانات) */
var AR=function(s){return String(s).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})};
var RX1=/(\d{4})-(\d{2})-(\d{2})\s*(?:→|–|-|إلى)\s*(\d{2})-(\d{2})(?![\d-])/g,RX2=/\b(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?(?![\d:])/g;
function dmy(y,m,d){return AR(d+'/'+m+'/'+y)}
function fixDates(root){if(document.documentElement.lang==='en'||document.documentElement.lang==='bn')return;var a=root||document.getElementById('app');if(!a)return;
 var w=document.createTreeWalker(a,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentElement;if(!p||!/\d{4}-\d{2}-\d{2}/.test(n.nodeValue))return NodeFilter.FILTER_REJECT;if(p.closest('script,style,textarea,input,select,option,[contenteditable],.tmw,.g9,.g8,.g9-doc,code,pre,[data-raw69],[data-nodate]'))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}}),L=[],n;
 while(n=w.nextNode())L.push(n);
 L.forEach(function(n){var v=n.nodeValue,o=v.replace(RX1,function(_,y,m,d,m2,d2){var y2=(m2+d2<m+d)?String(+y+1):y;return '⁧'+dmy(y,m,d)+' – '+dmy(y2,m2,d2)+'⁩'}).replace(RX2,function(_,y,m,d,hh,mm){return dmy(y,m,d)+(hh?' '+AR(hh+':'+mm):'')});if(o!==v)n.nodeValue=o})}
W.fixDates356=fixDates;
/* النماذج الملغاة */
var GONE=['dec','blank','free','exam'];
try{if(typeof CT!=='undefined')GONE.forEach(function(k){delete CT[k]})}catch(e){}
try{if(typeof DTL!=='undefined')GONE.forEach(function(k){delete DTL[k]})}catch(e){}
W.GONE345=GONE;
})();
