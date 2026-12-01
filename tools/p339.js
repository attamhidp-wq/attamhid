/* =====================================================================
   v339 — (١) إصلاح حفظ «بيانات الخريج» وعرضها ملخصاً بعد الحفظ مع زر تعديل
          (٢) إحصاء زوار الموقع مجهول الهوية: طلاب، خريجون، أعضاء هيئة تدريس، موظفون، زوار من الخارج
          (٣) لوحة بدء الفصل ومتابعة المتقدمين للإدارة المركزية
   لا عنوان IP ولا بيانات شخصية تُحفظ عن الزائر؛ معرّف عشوائي في المتصفح فقط.
   ===================================================================== */
(function(){try{
var W=window,V5=W.V51||{},H=V5.h=V5.h||{};
var L=function(a,e){try{return V5.L?V5.L(a,e):a}catch(x){return a}};
var e0=function(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var who=function(){return typeof me!=='undefined'&&me?me:null};
var central=function(){var m=who();return m&&m.r==='admin'&&!m.unit&&!V5.imp64};
var toastX=function(t){try{toast(t)}catch(e){}};
var rpc=async function(n,a){if(typeof sb==='undefined'||!sb)throw new Error('offline');var r=await sb.rpc(n,a||{});if(r.error)throw r.error;return r.data};

/* ---------- (٢) عدّاد الزيارات ---------- */
var vid=function(){try{var v=localStorage.getItem('vid339');if(!v){v=(Math.random().toString(36).slice(2)+Date.now().toString(36)).replace(/[^a-z0-9]/gi,'').slice(0,24);localStorage.setItem('vid339',v)}return v}catch(e){return ''}};
var seen={};
function hit(path){try{var v=vid();if(!v||typeof sb==='undefined'||!sb)return;var d=(W.makkahToday?makkahToday():new Date().toISOString().slice(0,10)),k=d+'|'+path+'|'+(who()?who().r:'');if(seen[k])return;try{if(sessionStorage.getItem('h339'+k))return;sessionStorage.setItem('h339'+k,'1')}catch(e){}seen[k]=1;sb.rpc('v339_hit',{p_vid:v,p_path:path}).then(function(){},function(){})}catch(e){}}
var pathOf=function(){return (location.hash.replace(/^#\/?/,'').split('/')[0]||'').toLowerCase()};
setTimeout(function(){hit(pathOf())},4000);addEventListener('hashchange',function(){setTimeout(function(){hit(pathOf())},1500)});
setInterval(function(){hit(pathOf())},60000);
W.HIT339=hit;
(function wd(n){var f=H.dl337;if(!f){if(n<30)setTimeout(function(){wd(n+1)},1000);return}if(f._h339)return;var g=function(k,b){hit('dl/'+k);return f.apply(this,arguments)};g._h339=1;H.dl337=g})(0);

/* ---------- (١) بيانات الخريج ---------- */
var A={edit:0};
H.al115=function(f){var b=f&&f.querySelector('button'),o=b&&b.textContent;try{var v=function(n){var el=f.elements[n];return String(el&&el.value||'').trim()};
  var p={job:v('job'),employer:v('employer'),study:v('study'),country:v('country'),note:v('note')},m=who();if(!m)return false;
  if(b){b.disabled=true;b.textContent=L('جارٍ الحفظ…','Saving…')}
  var done=function(ok,msg){if(b){b.disabled=false;b.textContent=o}var box=f.querySelector('.al339m');if(!box){box=document.createElement('p');box.className='al339m';f.appendChild(box)}
   box.className='al339m msg'+(ok?'':' er');box.textContent=ok?L('حُفظت بياناتك.','Your details were saved.'):(msg||L('تعذّر الحفظ، حاول مرة أخرى.','Could not save; please try again.'));
   if(ok){var s=((typeof S!=='undefined'&&S.students)||[]).find(function(x){return String(x.id)===String(m.id)});if(s){s.alum115=Object.assign({},p,{at:new Date().toISOString()})}A.edit=0;toastX(box.textContent);setTimeout(function(){try{go()}catch(e){}},600)}};
  var pr=V5.imp64&&V5.imp64.id?rpc('v339_alum_admin',{p_sid:String(V5.imp64.id),p:p}).then(function(r){return r&&r.ok?{ok:true,data:r.data}:{error:r&&r.error}}):(V5.self115?V5.self115('alum',p):rpc('v115_self',{op:'alum',p:p}));
  Promise.resolve(pr).then(function(r){if(r&&r.ok&&r.data&&V5.imp64){var s=((typeof S!=='undefined'&&S.students)||[]).find(function(x){return String(x.id)===String(V5.imp64.id)});if(s)Object.assign(s,r.data)}done(!!(r&&r.ok),r&&r.error?L('تعذّر الحفظ: ','Could not save: ')+r.error:null)},function(e){done(false,String(e&&e.message||''))});
 }catch(e){if(b){b.disabled=false;b.textContent=o}toastX(L('تعذّر الحفظ، حاول مرة أخرى.','Could not save; please try again.'))}return false};
H.ale339=function(){A.edit=1;var f=document.querySelector('form[onsubmit*="al115"]');if(f){f.style.display='';var s=document.querySelector('.al339s');if(s)s.remove();var i=f.querySelector('input');if(i)i.focus()}};
setInterval(function(){try{var k=pathOf();if(k!=='student'||A.edit)return;var f=document.querySelector('form[onsubmit*="al115"]');if(!f||f.dataset.s339)return;
 var m=who(),sid=V5.imp64&&V5.imp64.id?V5.imp64.id:m&&m.id,s=((typeof S!=='undefined'&&S.students)||[]).find(function(x){return String(x.id)===String(sid)}),a=s&&s.alum115;if(!a||!a.at)return;
 f.dataset.s339='1';f.style.display='none';var rows=[[L('الوظيفة الحالية','Current job'),a.job],[L('جهة العمل','Employer'),a.employer],[L('الدراسة الحالية أو اللاحقة','Further study'),a.study],[L('بلد الإقامة','Country of residence'),a.country],[L('ملاحظات','Notes'),a.note]].filter(function(r){return r[1]});
 f.insertAdjacentHTML('beforebegin','<div class="al339s"><table class="tb">'+rows.map(function(r){return '<tr><th style="width:38%">'+e0(r[0])+'</th><td>'+e0(r[1])+'</td></tr>'}).join('')+'</table><p><button class="btn" type="button" onclick="V51.h.ale339()">'+L('تعديل البيانات','Edit details')+'</button> <small class="mu">'+L('آخر تحديث: ','Last update: ')+'<bdi dir="ltr">'+e0(String(a.at).slice(0,10))+'</bdi></small></p></div>')}catch(e){}},900);

/* ---------- (٣) لوحة الزوار وبدء الفصل ---------- */
var P={d:30};
var KN={student:['طلاب','Students'],alumni:['خريجون','Alumni'],faculty:['أعضاء هيئة التدريس','Faculty'],staff:['موظفو المعهد','Staff'],visitor:['زوار من الخارج','External visitors']};
var CC={BD:'بنغلاديش',SA:'السعودية',NG:'نيجيريا',ML:'مالي',GN:'غينيا',GM:'غامبيا',CI:'ساحل العاج',BF:'بوركينا فاسو',NE:'النيجر',SN:'السنغال',TD:'تشاد',IN:'الهند',PK:'باكستان',US:'الولايات المتحدة',GB:'بريطانيا',AE:'الإمارات',EG:'مصر',MY:'ماليزيا',ID:'إندونيسيا',TR:'تركيا'};
var pct=function(n,t){return t?Math.round(1000*n/t)/10:0};
function visView(){if(!central())return '<p class="msg er">'+L('هذه الخدمة للإدارة المركزية فقط.','This service is for the central administration only.')+'</p>';
 if(P.v===undefined&&!P._v){P._v=1;rpc('v339_stats',{p_days:P.d}).then(function(x){P.v=x||{};P._v=0;try{go()}catch(e){}}).catch(function(e){P.v={err:String(e.message||e)};P._v=0;try{go()}catch(_){}})}
 if(P.s===undefined&&!P._s){P._s=1;rpc('v339_start',{p_term:'2026-2'}).then(function(x){P.s=x||{};P._s=0;try{go()}catch(e){}}).catch(function(e){P.s={err:String(e.message||e)};P._s=0})}
 var v=P.v,h='<div class="box"><h3>'+L('زوار الموقع','Site visitors')+'</h3><p>'+[1,7,30,90].map(function(d){return '<button class="btn'+(P.d===d?'':' s')+'" onclick="V51.h.vd339('+d+')">'+({1:L('اليوم','Today'),7:L('آخر ٧ أيام','Last 7 days'),30:L('آخر ٣٠ يوماً','Last 30 days'),90:L('آخر ٩٠ يوماً','Last 90 days')})[d]+'</button>'}).join(' ')+'</p>';
 if(!v)h+='<p>'+L('جارٍ التحميل…','Loading…')+'</p>';else if(v.err)h+='<p class="msg er">'+e0(v.err)+'</p>';else{var t=v.visitors||0,K=v.kinds||{};
  h+='<p><b>'+t+'</b> '+L('زائراً مختلفاً','unique visitors')+' · <b>'+(v.views||0)+'</b> '+L('مشاهدة صفحة','page views')+'</p><div class="t323"><table class="tb"><tr><th>'+L('الفئة','Group')+'</th><th>'+L('العدد','Count')+'</th><th>'+L('النسبة','Share')+'</th></tr>'+
   Object.keys(KN).map(function(k){var n=K[k]||0;return '<tr><td>'+e0(L(KN[k][0],KN[k][1]))+'</td><td>'+n+'</td><td><div style="display:flex;align-items:center;gap:6px"><span style="display:inline-block;height:8px;border-radius:4px;background:#1f5fa8;width:'+Math.max(2,pct(n,t))+'px;max-width:120px"></span><span dir="ltr">'+pct(n,t)+'%</span></div></td></tr>'}).join('')+'</table></div>';
  if((v.cc||[]).length)h+='<p class="mu">'+L('الدول: ','Countries: ')+v.cc.map(function(c){return e0(CC[c.c]||c.c)+' ('+c.n+')'}).join('، ')+'</p>';
  if((v.pages||[]).length)h+='<p class="mu">'+L('أكثر الصفحات زيارة: ','Most visited: ')+v.pages.map(function(p){return '<span dir="ltr">'+e0(p.p)+'</span> ('+p.n+')'}).join('، ')+'</p>';
  if((v.daily||[]).length>1){var mx=Math.max.apply(null,v.daily.map(function(d){return d.n}))||1;h+='<div style="display:flex;align-items:flex-end;gap:2px;height:60px;margin:6px 0" aria-hidden="true">'+v.daily.map(function(d){return '<span title="'+e0(d.d)+': '+d.n+'" style="flex:1;background:#9fb6d4;height:'+Math.max(2,Math.round(58*d.n/mx))+'px"></span>'}).join('')+'</div>'}
  h+='<p class="mu">'+L('الإحصاء مجهول الهوية: يُعدّ كل متصفح مرة واحدة في اليوم، ولا يُحفظ عنوان IP. الإحصاء يبدأ من اليوم.','Anonymous: each browser counts once a day; no IP address is stored. Counting starts today.')+'</p>'}
 h+='</div>';
 var s=P.s;h+='<div class="box"><h3>'+L('لوحة بدء الفصل الثاني (١٧ يناير ٢٠٢٧)','Second-semester start board (17 Jan 2027)')+'</h3>';
 if(!s)h+='<p>'+L('جارٍ التحميل…','Loading…')+'</p>';else if(s.err)h+='<p class="msg er">'+e0(s.err)+'</p>';else{var ok=function(c){return c?'<span style="color:#1a7f37">✓</span>':'<span style="color:#b42318">✗</span>'};
  var rows=[[L('الطلاب المقبولون للفصل','Admitted students'),s.students],[L('سُجّلت مقرراتهم','Courses registered'),s.registered+' / '+s.students,s.registered>=s.students&&s.students>0],[L('بطاقاتهم سارية','Valid ID cards'),s.cards+' / '+s.students,s.cards>=s.students],[L('مقررات المستوى الأول بأستاذ مُسنَد','Level-1 courses with a teacher'),s.teachers+' / ٨',s.teachers>=8],[L('مقررات برابط محاضرة','Courses with a lecture link'),s.links+' / ٨',s.links>=8],[L('تنزيلات الجدول والإفادة','Timetable/exam downloads'),s.downloads],
   [L('محاضرات الأسبوع الأول المنعقدة','First-week lectures held'),(s.firstLecture||{}).sessions+' — '+L('حضور ','present ')+(s.firstLecture||{}).present+' · '+L('غياب ','absent ')+(s.firstLecture||{}).absent],[L('رسوم الفصل','Semester fees'),L('مستحقة ','due ')+(s.fees||{}).due+' · '+L('بانتظار التأكيد ','claimed ')+(s.fees||{}).claimed+' · '+L('مدفوعة ','paid ')+(s.fees||{}).paid]];
  h+='<div class="t323"><table class="tb">'+rows.map(function(r){return '<tr><th style="width:55%">'+(r.length>2?ok(r[2])+' ':'')+e0(r[0])+'</th><td>'+e0(r[1])+'</td></tr>'}).join('')+'</table></div>';
  var a=s.apps||{};h+='<h4>'+L('المتقدمون للفصل الثاني','Applicants for the second semester')+'</h4><p>'+L('الكل: ','Total: ')+a.total+' · '+L('وصلت وثائقهم: ','Documents received: ')+a.docs+' · '+L('اختبار تحديد المستوى: ','Placement test: ')+a.plt+' · '+L('مقبولون نهائياً: ','Finally accepted: ')+a.final+' · '+L('معادة أو مرفوضة: ','Returned/rejected: ')+a.returned+'</p>';
  var SL={final:['مقبول نهائياً','Final'],pre:['قبول مبدئي','Provisional'],review:['قيد المراجعة','Under review'],docs:['المستندات','Documents'],returned:['معاد للاستكمال','Returned'],rejected:['مرفوض','Rejected'],'new':['جديد','New']};
  h+='<div class="t323"><table class="tb"><tr><th>'+L('الطلب','Application')+'</th><th>'+L('الاسم','Name')+'</th><th>'+L('التاريخ','Date')+'</th><th>'+L('الوثائق','Docs')+'</th><th>'+L('المرحلة','Stage')+'</th></tr>'+(s.list||[]).map(function(r){var t=SL[r.st]||[r.st,r.st];return '<tr><td dir="ltr">'+e0(r.id)+'</td><td>'+e0(r.name)+'</td><td dir="ltr">'+e0(r.date)+'</td><td>'+ok(r.docs)+'</td><td>'+e0(L(t[0],t[1]))+'</td></tr>'}).join('')+'</table></div><p class="mu">'+L('القبول من «طلبات الالتحاق» كالمعتاد؛ وبعد القبول النهائي تُسجَّل مقررات المستوى الأول آلياً في فترة التسجيل، ويصل الجدول للطالب.','Admission continues from “Applications” as usual; after final acceptance level-1 courses are registered and the timetable sent automatically.')+'</p>'}
 return h+'</div>'}
H.vd339=function(d){P.d=d;P.v=undefined;try{go()}catch(e){}};
try{if(V5.core&&V5.core.V51TABS&&!V5.core.V51TABS.some(function(x){return x[0]==='v339v'}))V5.core.V51TABS.push(['v339v','الزوار وبدء الفصل','Visitors & start board',visView])}catch(e){}
W.P339F={visView:visView};
}catch(e){try{console.warn('p339',e)}catch(_){}}})();
