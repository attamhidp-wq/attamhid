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

var force=function(){try{W.__force71=1;go()}catch(e){}};
/* ---------- (١) بيانات الخريج: ملخص بعد الحفظ وزر تعديل (يُرسم مع الصفحة دون قفز) ---------- */
var A={edit:0};
var stuOf=function(){var m=who(),sid=V5.imp64&&V5.imp64.id?V5.imp64.id:m&&m.id;return ((typeof S!=='undefined'&&S.students)||[]).find(function(x){return String(x.id)===String(sid)})};
H.al115=function(f){var b=f&&f.querySelector('button'),o=b&&b.textContent;try{var v=function(n){var el=f.elements[n];return String(el&&el.value||'').trim()};
  var p={job:v('job'),employer:v('employer'),study:v('study'),country:v('country'),note:v('note')},m=who();if(!m)return false;
  if(b){b.disabled=true;b.textContent=L('جارٍ الحفظ…','Saving…')}
  var done=function(ok,msg){if(b){b.disabled=false;b.textContent=o}
   if(ok){var s=stuOf();if(s)s.alum115=Object.assign({},s.alum115||{},p,{at:new Date().toISOString()});A.edit=0;toastX(L('حُفظت بياناتك.','Your details were saved.'));force()}
   else{var box=f.querySelector('.al339m');if(!box){box=document.createElement('p');box.className='al339m msg er';f.appendChild(box)}box.textContent=msg||L('تعذّر الحفظ، حاول مرة أخرى.','Could not save; please try again.')}};
  var pr=V5.imp64&&V5.imp64.id?rpc('v339_alum_admin',{p_sid:String(V5.imp64.id),p:p}).then(function(r){return r&&r.ok?{ok:true,data:r.data}:{error:r&&r.error}}):(V5.self115?V5.self115('alum',p):rpc('v115_self',{op:'alum',p:p}));
  Promise.resolve(pr).then(function(r){if(r&&r.ok&&r.data&&V5.imp64){var s=stuOf();if(s)Object.assign(s,r.data)}done(!!(r&&r.ok),r&&r.error?L('تعذّر الحفظ: ','Could not save: ')+r.error:null)},function(e){done(false,String(e&&e.message||''))});
 }catch(e){if(b){b.disabled=false;b.textContent=o}toastX(L('تعذّر الحفظ، حاول مرة أخرى.','Could not save; please try again.'))}return false};
H.ale339=function(){A.edit=1;force()};H.alc339=function(){A.edit=0;force()};
function alSum(h){var tag='<form class="v51g" onsubmit="return V51.h.al115(this)">',i=h.indexOf(tag);if(i<0)return h;var s=stuOf(),a=s&&s.alum115;
 if(A.edit)return h.slice(0,i)+tag+'<p style="grid-column:1/-1"><button type="button" class="btn s" onclick="V51.h.alc339()">'+L('إلغاء','Cancel')+'</button></p>'+h.slice(i+tag.length);
 if(!a||!a.at)return h;
 var rows=[[L('الوظيفة الحالية','Current job'),a.job],[L('جهة العمل','Employer'),a.employer],[L('الدراسة الحالية أو اللاحقة','Further study'),a.study],[L('بلد الإقامة','Country of residence'),a.country],[L('ملاحظات','Notes'),a.note]].filter(function(r){return r[1]});
 var sum='<div class="al339s">'+rows.map(function(r){return '<div style="padding:8px 0;border-bottom:1px solid #e3e8ef"><div class="mu" style="font-size:13px">'+e0(r[0])+'</div><div style="font-weight:600;overflow-wrap:anywhere">'+e0(r[1])+'</div></div>'}).join('')+'<p style="margin-top:10px"><button class="btn" type="button" onclick="V51.h.ale339()">'+L('تعديل البيانات','Edit details')+'</button> <small class="mu">'+L('آخر تحديث: ','Last update: ')+'<bdi dir="ltr">'+e0(String(a.at).slice(0,10))+'</bdi></small></p></div>';
 return h.slice(0,i)+sum+'<form class="v51g" style="display:none" onsubmit="return V51.h.al115(this)">'+h.slice(i+tag.length)}

/* ---------- (٤) تقييم المقررات (مجهول الاسم) ---------- */
var E={};
var LK=[['ضعيف جداً','Very poor'],['ضعيف','Poor'],['متوسط','Fair'],['جيد','Good'],['ممتاز','Excellent']];
function evalBox(){var m=who();if(!m||m.r!=='student'||V5.imp64)return '';
 if(E.d===undefined){if(!E.ld&&typeof sb!=='undefined'&&sb){E.ld=1;rpc('cev341_my').then(function(x){E.d=x||null;E.ld=0;if(E.d&&E.d.open)force()},function(){E.d=null;E.ld=0})}return ''}
 var d=E.d;if(!d||!d.open)return '';var left=(d.courses||[]).filter(function(c){return !c.done});
 var h='<div class="box p341e" style="border-inline-start:4px solid #a15c07"><b>'+L('تقييم المقررات','Course evaluation')+'</b> — '+L('رأيك مجهول الاسم، ولا يطّلع عليه إلا إدارة المعهد، ويساعد على تحسين التعليم.','Your answers are anonymous, seen only by the administration, and help improve teaching.')+' <small class="mu">'+L('متاح حتى ','Open until ')+'<bdi dir="ltr">'+e0(d.to)+'</bdi></small>';
 if(!left.length)return h+'<p class="msg">'+L('شكراً لك، قيّمت جميع مقرراتك.','Thank you; you have evaluated all your courses.')+'</p></div>';
 if(E.c){var c=(d.courses||[]).find(function(x){return x.cid===E.c});h+='<form onsubmit="return V51.h.evs341(this)"><h4>'+e0(c?c.code+' '+L(c.name,c.nameEn||c.name):'')+'</h4>'+(d.q||[]).map(function(q,i){return '<fieldset style="border:0;padding:6px 0;margin:0;border-bottom:1px solid #e3e8ef"><legend style="font-weight:600">'+(i+1)+'. '+e0(L(q[0],q[1]))+'</legend><div style="display:flex;flex-wrap:wrap;gap:6px">'+LK.map(function(k,j){return '<label style="display:inline-flex;align-items:center;gap:4px;padding:4px 8px;border:1px solid #cfd8e3;border-radius:8px"><input type="radio" name="q'+i+'" value="'+(j+1)+'" required> '+e0(L(k[0],k[1]))+'</label>'}).join('')+'</div></fieldset>'}).join('')+
  '<label style="display:block;margin-top:8px">'+L('ملاحظات أو اقتراحات (اختياري)','Comments or suggestions (optional)')+'<textarea name="cm" rows="3" maxlength="800" style="width:100%"></textarea></label><p><button class="btn">'+L('إرسال التقييم','Submit evaluation')+'</button> <button type="button" class="btn s" onclick="V51.h.evc341(\'\')">'+L('إلغاء','Cancel')+'</button></p></form>'}
 else h+='<p>'+left.map(function(c){return '<button class="btn s" onclick="V51.h.evc341(\''+e0(c.cid)+'\')">'+L('قيّم ','Evaluate ')+e0(c.code)+' '+e0(L(c.name,c.nameEn||c.name))+'</button>'}).join(' ')+'</p>';
 return h+'</div>'}
H.evc341=function(c){E.c=c||null;force()};
H.evs341=function(f){var n=(E.d&&E.d.q||[]).length,a=[];for(var i=0;i<n;i++){var x=f.querySelector('input[name=q'+i+']:checked');if(!x){toastX(L('أجب عن جميع الأسئلة.','Please answer all questions.'));return false}a.push(+x.value)}
 var b=f.querySelector('button');if(b)b.disabled=true;rpc('cev341_submit',{p_cid:E.c,p_ans:a,p_comment:f.cm.value||''}).then(function(r){if(r&&r.ok){toastX(L('شكراً، أُرسل تقييمك.','Thank you; your evaluation was sent.'));E.c=null;E.d=undefined;force()}else{if(b)b.disabled=false;toastX(r&&r.error==='done'?L('قيّمت هذا المقرر من قبل.','You already evaluated this course.'):L('تعذّر الإرسال.','Could not submit.'))}}).catch(function(){if(b)b.disabled=false;toastX(L('تعذّر الإرسال.','Could not submit.'))});return false};

/* ---------- (٦) تثبيت الموقع كتطبيق وتفعيل الإشعارات ---------- */
var DP=null;W.addEventListener('beforeinstallprompt',function(e){e.preventDefault();DP=e});
var standalone=function(){try{return W.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}};
var ios=function(){return /iphone|ipad|ipod/i.test(navigator.userAgent||'')};
function installBox(){/* التثبيت موجود في الموقع؛ هنا تفعيل الإشعارات فقط عند الحاجة */
 try{if(V5.imp64||localStorage.getItem('inst339')==='x')return '';if(!('Notification' in W)||!('serviceWorker' in navigator)||Notification.permission!=='default'||!V5.h.push293)return ''}catch(e){return ''}
 return '<div class="box p339i" style="border-inline-start:4px solid #14284B"><b>'+L('إشعارات الجوال','Phone notifications')+'</b> — '+L('فعّلها لتصلك تنبيهات المحاضرات والنتائج والمستحقات.','Enable them to receive lecture, result and payment alerts.')+'<p><button class="btn s" onclick="V51.h.push293(true)">'+L('تفعيل الإشعارات','Enable notifications')+'</button> <button class="btn s" onclick="V51.h.inx339()">'+L('ليس الآن','Not now')+'</button></p></div>'}
H.ins339=async function(){if(!DP)return;try{DP.prompt();var c=await DP.userChoice;DP=null;if(c&&c.outcome==='accepted'){toastX(L('ثُبّت التطبيق.','App installed.'));if(V5.h.push293)setTimeout(function(){try{V5.h.push293(true)}catch(e){}},1500)}}catch(e){}force()};
H.inx339=function(){try{localStorage.setItem('inst339','x')}catch(e){}force()};


/* ---------- v342: «رسائلي» داخل البوابة، ومحاضرات اليوم مع الدخول والحضور التلقائي ---------- */
var IB={};
function inboxBox(){var m=who();if(!m||(m.r!=='student'&&m.r!=='faculty'))return '';
 if(IB.d===undefined){if(!IB.ld&&typeof sb!=='undefined'&&sb){IB.ld=1;rpc('inbox342_my',{p_sid:V5.imp64&&V5.imp64.id?String(V5.imp64.id):null}).then(function(x){IB.d=x||{items:[]};IB.ld=0;if((IB.d.items||[]).length)force()},function(){IB.d={items:[]};IB.ld=0})}return ''}
 var it=IB.d.items||[];if(!it.length)return '';var un=IB.d.unread||0;
 var h='<div class="box p342m" style="border-inline-start:4px solid #6b4fa8"><b>'+L('رسائلي','My messages')+'</b>'+(un?' <span class="tag" style="background:#b42318;color:#fff">'+un+' '+L('جديدة','new')+'</span>':'')+(IB.open?' <button class="btn s" onclick="V51.h.ibt342()">'+L('إخفاء','Hide')+'</button>':' <button class="btn s" onclick="V51.h.ibt342()">'+L('عرض','Show')+'</button>');
 if(!IB.open)return h+'</div>';
 return h+it.slice(0,20).map(function(x){var op=IB.sel===x.id;return '<div style="border-top:1px solid #e3e8ef;padding:8px 0"><a href="javascript:void 0" onclick="V51.h.ibo342('+x.id+')" style="'+(x.read?'':'font-weight:700')+'">'+e0(x.title||x.subject)+'</a> <small class="mu" dir="ltr">'+e0(String(x.at).slice(0,10))+'</small>'+(op?'<div style="white-space:pre-line;margin-top:6px">'+e0(x.body||'')+'</div>'+(x.extra?'<div>'+String(x.extra).replace(/<(?!\/?(ul|li|b|br|p|small)\b)[^>]*>/gi,'')+'</div>':'')+(x.btn&&x.btn.url&&/^https:\/\/attamhid\.com\//.test(x.btn.url)?'<p><a class="btn s" href="'+e0(x.btn.url.replace(/^https:\/\/attamhid\.com\//,'/'))+'">'+e0(L(x.btn.ar||'',x.btn.en||x.btn.ar||''))+'</a></p>':''):'')+'</div>'}).join('')+'</div>'}
H.ibt342=function(){IB.open=!IB.open;force()};
H.ibo342=function(id){IB.sel=IB.sel===id?null:id;var x=(IB.d.items||[]).find(function(y){return y.id===id});if(x&&!x.read&&!V5.imp64){x.read=true;IB.d.unread=Math.max(0,(IB.d.unread||0)-1);rpc('inbox342_read',{p_id:id}).catch(function(){})}force()};
var TD={};
function todayBox(){var m=who();if(!m||m.r!=='student'||V5.imp64)return '';
 if(TD.d===undefined||Date.now()-(TD.at||0)>300000){if(!TD.ld&&typeof sb!=='undefined'&&sb){TD.ld=1;rpc('att342_today').then(function(x){var had=JSON.stringify(TD.d||null);TD.d=x||[];TD.at=Date.now();TD.ld=0;if(JSON.stringify(TD.d)!==had&&TD.d.length)force()},function(){TD.d=[];TD.at=Date.now();TD.ld=0})}if(TD.d===undefined)return ''}
 if(!TD.d.length)return '';
 return '<div class="box p342t" style="border-inline-start:4px solid #1a7f37"><b>'+L('محاضرات اليوم','Today\'s lectures')+'</b> <small class="mu">'+L('بتوقيت مكة المكرمة','Makkah time')+'</small>'+TD.d.map(function(x){return '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:6px 0;border-top:1px solid #e3e8ef"><span dir="ltr">'+e0(x.from)+'–'+e0(x.to)+'</span><span>'+e0(x.code)+' '+e0(x.name)+'</span>'+(x.me==='present'?'<span style="color:#1a7f37">✓ '+L('سُجّل حضورك','Attendance recorded')+'</span>':'')+'<button class="btn s" onclick="V51.h.jn342(\''+e0(x.cid)+'\',this)">'+L('دخول المحاضرة','Join lecture')+'</button></div>'}).join('')+'<p class="mu" style="margin:4px 0 0">'+L('الدخول من هذا الزر يسجّل حضورك تلقائياً من قبل المحاضرة بربع ساعة حتى نهايتها، ويراجعه الأستاذ.','Joining from this button records your attendance automatically from 15 minutes before the lecture until its end; the teacher reviews it.')+'</p></div>'}
H.jn342=function(cid,b){var w=null;try{w=W.open('about:blank','_blank')}catch(e){}if(b)b.disabled=true;
 rpc('att342_join',{p_cid:cid}).then(function(r){if(b)b.disabled=false;if(r&&r.link&&/^https:\/\//i.test(r.link)){if(w)w.location.href=r.link;else location.href=r.link}else{if(w)w.close();toastX(L('لم يُضف رابط هذه المحاضرة بعد.','This lecture link has not been added yet.'))}
  if(r&&r.marked){toastX(L('سُجّل حضورك.','Your attendance was recorded.'));TD.d=undefined}else if(r&&!r.inWindow)toastX(L('يُسجَّل الحضور تلقائياً في وقت المحاضرة فقط.','Attendance is recorded automatically only during the lecture time.'));force()}).catch(function(){if(b)b.disabled=false;if(w)w.close();toastX(L('تعذّر الدخول، حاول مرة أخرى.','Could not join; please try again.'))})};
/* ---------- تركيب الصناديق داخل الصفحة نفسها (لا إدراج متأخر يحرّك الصفحة) ---------- */
function rowsIntoDocs(h){try{if(!W.rows337||h.indexOf('data-r337')>-1)return h;var r=rows337();if(!r)return h;var k=h.indexOf('my77t');if(k<0)return h;var e=h.indexOf('</tbody>',k);if(e<0)return h;return h.slice(0,e)+r+h.slice(e)}catch(e){return h}}
function decorate(name,h){try{if(typeof h!=='string')return h;var m=who();if(!m)return h;var pre='';
 if(name==='student'&&m.r==='student'){pre=todayBox()+inboxBox()+(W.box330?box330():'')+(W.box334?box334():'')+evalBox()+installBox();h=rowsIntoDocs(alSum(h))}
 else if(name==='fp'&&m.r==='faculty'){var fx=inboxBox()+(W.box334?box334():'')+installBox();if(typeof ftab!=='undefined'&&ftab==='dc')h=rowsIntoDocs(h);try{if(typeof ftab!=='undefined'&&ftab==='gr')h=h.replace('لا توجد بيانات',L('لا يوجد طلاب مسجّلون في هذا المقرر في الفصل الحالي. يظهر هنا الطلاب المنتظمون المسجّلون فقط، ولا يظهر الخريجون.','No students are registered in this course this semester. Only registered current students appear here; graduates do not.'))}catch(e){}return h+(fx?'<div class="pre339">'+fx+'</div>':'')}
 var k=h.indexOf('class="td241');if(pre&&k>-1){var e=h.indexOf('</section>',k);if(e>-1){e+=10;return h.slice(0,e)+'<div class="pre339">'+pre+'</div>'+h.slice(e)}}return pre+h}catch(e){return h}}
function wrapV(name){if(typeof V==='undefined'||!V)return;var f=V[name];if(typeof f!=='function'||f._w339)return;var g=function(){return decorate(name,f.apply(this,arguments))};g._w339=1;V[name]=g}
wrapV('student');wrapV('fp');setInterval(function(){wrapV('student');wrapV('fp')},2000);

/* ---------- (٢) قبول دفعة طلاب بنغلاديش (الإدارة المركزية) ---------- */
var Q={sel:{}};
var isBD=function(r){return /بنغلاد|bangla/i.test(String((r.nat||'')+' '+(r.natEn||'')+' '+(r.country||'')))};
var stOf=function(r){var a=r.app77;if(typeof a==='string'){try{a=JSON.parse(a)}catch(e){a=null}}return a&&a.st||'new'};
function batchView(){if(!central())return '<p class="msg er">'+L('هذه الخدمة للإدارة المركزية فقط.','This service is for the central administration only.')+'</p>';
 var t=null;try{t=V5.admitTerm61()}catch(e){}var tid=t?t.id:'';
 var R=((typeof S!=='undefined'&&S.requests)||[]).filter(function(r){return r&&!r.deleted&&isBD(r)&&['final','rejected'].indexOf(stOf(r))<0&&(!tid||!r.q64_term||r.q64_term===tid)});
 var ready=function(r){return !!r.docs70||r.q64_docs!=='email'};
 var h='<div class="box"><h3>'+L('قبول دفعة طلاب بنغلاديش','Bangladeshi batch admission')+'</h3><p class="mu">'+L('الطلبات المفتوحة للفصل ','Open applications for ')+e0(tid)+L('. اختبار تحديد المستوى غير مشترط للقبول؛ والمستوى تحدده الإدارة. يُقبل نهائياً من وصلت مستنداته فقط، وتُنفَّذ لكل طالب إجراءات القبول المعتادة: الرقم الأكاديمي والحساب وحزمة المقررات وخطاب القبول وبريد القبول.','. The placement test is not required; the level is set by the administration. Only applicants whose documents arrived can be accepted; each gets the usual steps: number, account, courses, letter and email.')+'</p>';
 if(!R.length)return h+'<p class="mu">'+L('لا توجد طلبات مفتوحة.','No open applications.')+'</p></div>';
 h+='<form onsubmit="return V51.h.bq339(this)"><div class="t323"><table class="tb"><tr><th><input type="checkbox" onchange="[].forEach.call(this.closest(\'form\').querySelectorAll(\'input[name=r]:not([disabled])\'),function(i){i.checked=this.checked},this)" aria-label="'+e0(L('تحديد الكل','Select all'))+'"></th><th>'+L('الطلب','Application')+'</th><th>'+L('الاسم','Name')+'</th><th>'+L('المستندات','Documents')+'</th><th>'+L('المرحلة','Stage')+'</th></tr>'+
  R.map(function(r){var ok=ready(r);return '<tr><td><input type="checkbox" name="r" value="'+e0(r.id)+'"'+(ok?'':' disabled')+'></td><td dir="ltr">'+e0(r.id)+'</td><td>'+e0(r.name||'')+'</td><td>'+(ok?'<span style="color:#1a7f37">✓</span>':'<span style="color:#b42318">'+L('لم تصل','Missing')+'</span>')+'</td><td>'+e0(stOf(r))+'</td></tr>'}).join('')+'</table></div><p><button class="btn">'+L('قبول المحددين نهائياً','Finally accept selected')+'</button></p></form></div>';
 return h}
H.bq339=async function(f){var ids=[].map.call(f.querySelectorAll('input[name=r]:checked'),function(i){return i.value});if(!ids.length){toastX(L('اختر طلباً واحداً على الأقل.','Select at least one application.'));return false}
 if(!confirm(L('قبول ','Finally accept ')+ids.length+L(' طالباً قبولاً نهائياً؟ تُنفَّذ لكل منهم إجراءات القبول ويُرسل بريد القبول.',' students? Admission steps run and the admission email is sent to each.')))return false;
 var oc=W.confirm,ok=0,bad=[];W.confirm=function(){return true};
 try{for(var i=0;i<ids.length;i++){var id=ids[i],fm=document.getElementById('a77f_'+id),made=0;if(!fm){fm=document.createElement('form');fm.id='a77f_'+id;fm.style.display='none';fm.innerHTML='<input name="st" value="final"><input name="note" value="">';document.body.appendChild(fm);made=1}else{try{fm.elements.st.value='final'}catch(e){}}
   try{V5.h.app77(id);var r=(S.requests||[]).find(function(x){return x.id==id});if(r&&stOf(r)==='final')ok++;else bad.push(id)}catch(e){bad.push(id)}if(made)fm.remove();await new Promise(function(x){setTimeout(x,500)})}}
 finally{W.confirm=oc}
 toastX(L('قُبل نهائياً: ','Accepted: ')+ok+(bad.length?L(' · لم يكتمل: ',' · not completed: ')+bad.join('، '):''));force();return false};

/* ---------- (٤) نتائج تقييم المقررات للإدارة ---------- */
var R4={};
function evalView(){if(!central())return '<p class="msg er">'+L('هذه الخدمة للإدارة المركزية فقط.','This service is for the central administration only.')+'</p>';
 var t=R4.t;if(!t){try{t=R4.t=V5.curTerm61().id}catch(e){t=R4.t='2026-1'}}
 if(R4.d===undefined&&!R4.ld){R4.ld=1;rpc('cev341_results',{p_term:t}).then(function(x){R4.d=x||{};R4.ld=0;force()}).catch(function(e){R4.d={err:String(e.message||e)};R4.ld=0;force()})}
 var d=R4.d,h='<div class="box"><h3>'+L('نتائج تقييم المقررات','Course evaluation results')+'</h3><p><label>'+L('الفصل','Semester')+' <input dir="ltr" value="'+e0(t)+'" size="8" onchange="V51.h.evt341(this.value)"></label></p>';
 if(!d)return h+'<p>'+L('جارٍ التحميل…','Loading…')+'</p></div>';if(d.err)return h+'<p class="msg er">'+e0(d.err)+'</p></div>';
 h+='<p class="mu">'+L('الاستبيان مفتوح للطلاب من ','Open to students from ')+'<bdi dir="ltr">'+e0(d.win&&d.win.from)+'</bdi>'+L(' إلى ',' to ')+'<bdi dir="ltr">'+e0(d.win&&d.win.to)+'</bdi>. '+L('لا تُعرض النتائج قبل ','Results show only after ')+d.min+L(' إجابات على الأقل حفاظاً على سرية الطلاب.',' responses, to protect anonymity.')+'</p>';
 if(!(d.courses||[]).length)return h+'<p class="mu">'+L('لا توجد إجابات بعد.','No responses yet.')+'</p></div>';
 return h+d.courses.map(function(c){return '<div class="box"><b>'+e0(c.code)+' '+e0(c.name)+'</b> <small class="mu">'+e0(c.teacher||'')+' · '+c.n+L(' إجابة',' responses')+'</small>'+(c.avg?'<table class="tb">'+(d.q||[]).map(function(q,i){var v=c.avg[i];return '<tr><td>'+e0(L(q[0],q[1]))+'</td><td dir="ltr" style="white-space:nowrap">'+e0(v)+' / 5</td></tr>'}).join('')+'</table>'+((c.comments||[]).length?'<details><summary>'+L('الملاحظات','Comments')+' ('+c.comments.length+')</summary><ul>'+c.comments.map(function(x){return '<li>'+e0(x)+'</li>'}).join('')+'</ul></details>':''):'<p class="mu">'+L('أقل من الحد الأدنى للعرض.','Below the minimum to display.')+'</p>')+'</div>'}).join('')+'</div>'}
H.evt341=function(v){R4.t=String(v||'').trim();R4.d=undefined;force()};

/* ---------- (٥) مطابقة دفعات bKash ---------- */
var B={};
function parseBk(txt){var out=[];String(txt||'').split(/\r?\n/).forEach(function(line){var t=line.replace(/(\d),(\d{3})(?!\d)/g,'$1$2').split(/[,;\t|\s]+/).map(function(x){return x.trim().replace(/^"|"$/g,'')}).filter(Boolean);if(!t.length)return;
  var trx=t.find(function(x){return /^[A-Z0-9]{8,12}$/i.test(x)&&/[A-Z]/i.test(x)&&/\d/.test(x)});if(!trx)return;
  var amt=t.find(function(x){return x!==trx&&/^\d{1,7}(\.\d{1,2})?$/.test(x.replace(/,/g,''))&&!/^01\d{9}$/.test(x)});var snd=t.find(function(x){return /^(\+?88)?01\d{9}$/.test(x)});var dt=t.find(function(x){return /\d{1,4}[-\/.]\d{1,2}[-\/.]\d{1,4}/.test(x)});
  out.push({trx:trx.toUpperCase(),amount:amt?amt.replace(/,/g,''):'',sender:snd||'',at:dt||''})});return out}
function bkView(){if(!central())return '<p class="msg er">'+L('هذه الخدمة للإدارة المركزية فقط.','This service is for the central administration only.')+'</p>';
 if(B.d===undefined&&!B.ld){B.ld=1;rpc('bk341_match').then(function(x){B.d=x||{};B.ld=0;force()}).catch(function(e){B.d={err:String(e.message||e)};B.ld=0;force()})}
 var h='<div class="box"><h3>'+L('مطابقة دفعات bKash','bKash payment matching')+'</h3><p class="mu">'+L('الصق عمليات bKash المستلمة (من كشف الحساب أو التطبيق): سطر لكل عملية فيه رقم العملية (TrxID) والمبلغ، ويُفضّل رقم المرسِل والتاريخ. تُقارن آلياً بأرقام العمليات التي أرسلها الطلاب، ويبقى التأكيد بيدك.','Paste the received bKash transactions (statement or app): one line each with TrxID and amount, ideally sender and date. They are matched to the TrxIDs students sent; you still confirm.')+'</p><form onsubmit="return V51.h.bku341(this)"><textarea name="t" rows="5" style="width:100%" dir="ltr" placeholder="TrxID, Amount, Sender, Date"></textarea><p><button class="btn">'+L('رفع العمليات ومطابقتها','Upload and match')+'</button></p></form>';
 var d=B.d;if(!d)return h+'<p>'+L('جارٍ التحميل…','Loading…')+'</p></div>';if(d.err)return h+'<p class="msg er">'+e0(d.err)+'</p></div>';
 h+='<p>'+L('عمليات مرفوعة: ','Uploaded transactions: ')+d.uploaded+' · '+L('دفعات بانتظار التأكيد: ','Payments awaiting confirmation: ')+(d.rows||[]).length+'</p>';
 var ex=(d.rows||[]).filter(function(r){return r.bk&&!r.used&&+r.bk.amount>=+r.due});
 if(ex.length)h+='<p><button class="btn" onclick="V51.h.bka341()">'+L('تأكيد كل المطابقات التامة (','Confirm all exact matches (')+ex.length+')</button></p>';
 h+='<div class="t323"><table class="tb"><tr><th>'+L('الطالب','Student')+'</th><th>'+L('المستحق','Due')+'</th><th>TrxID</th><th>'+L('في كشف bKash','In bKash list')+'</th><th></th></tr>'+(d.rows||[]).map(function(r){var st=!r.bk?'<span style="color:#b54708">'+L('غير موجود بعد','Not found yet')+'</span>':r.used?'<span style="color:#b42318">'+L('مستخدم في مطالبة أخرى','Used in another claim')+'</span>':+r.bk.amount<+r.due?'<span style="color:#b42318">'+L('المبلغ أقل: ','Lower amount: ')+e0(r.bk.amount)+'</span>':'<span style="color:#1a7f37">✓ '+e0(r.bk.amount)+'</span>';
   return '<tr><td>'+e0(r.name||'')+' <small class="mu" dir="ltr">'+e0(r.ref)+'</small></td><td dir="ltr">'+e0(r.due)+' '+e0(r.cur||'')+'</td><td dir="ltr">'+e0(r.trx)+'</td><td>'+st+'</td><td>'+(r.bk&&!r.used&&+r.bk.amount>=+r.due?'<button class="btn s" onclick="V51.h.bkc341(\''+e0(r.id)+'\')">'+L('تأكيد','Confirm')+'</button>':'')+'</td></tr>'}).join('')+'</table></div></div>';
 return h}
H.bku341=function(f){var rows=parseBk(f.t.value);if(!rows.length){toastX(L('لم يُعثر على أرقام عمليات صالحة.','No valid transaction IDs found.'));return false}
 rpc('bk341_upload',{p_rows:rows}).then(function(r){toastX(L('رُفعت: ','Uploaded: ')+(r&&r.n||0));B.d=undefined;force()}).catch(function(e){toastX(String(e.message||e))});return false};
async function bkConfirm(id){var r=((B.d&&B.d.rows)||[]).find(function(x){return x.id===id});if(!r||!r.bk)return false;var x=await rpc('fin_admin',{act:'confirm',p_id:id,p:{method:'bkash',ref:r.trx,amount:r.bk.amount,paidAt:r.bk.at||'',note:L('مطابقة آلية مع كشف bKash','Automatic match with bKash list')}});return !!(x&&x.ok)}
H.bkc341=async function(id){if(!confirm(L('تأكيد هذه الدفعة؟ يُرسل للطالب بريد التأكيد.','Confirm this payment? The student receives a confirmation email.')))return;try{var ok=await bkConfirm(id);toastX(ok?L('أُكّدت.','Confirmed.'):L('تعذّر التأكيد.','Could not confirm.'))}catch(e){toastX(String(e.message||e))}B.d=undefined;force()};
H.bka341=async function(){var ex=((B.d&&B.d.rows)||[]).filter(function(r){return r.bk&&!r.used&&+r.bk.amount>=+r.due});if(!ex.length)return;if(!confirm(L('تأكيد ','Confirm ')+ex.length+L(' دفعة مطابقة؟ يُرسل لكل طالب بريد التأكيد.',' matched payments? Each student receives a confirmation email.')))return;var n=0;for(var i=0;i<ex.length;i++){try{if(await bkConfirm(ex[i].id))n++}catch(e){}}toastX(L('أُكّدت: ','Confirmed: ')+n);B.d=undefined;force()};
try{var TB=V5.core&&V5.core.V51TABS;if(TB){[['v339q','قبول دفعة بنغلاديش','Bangladeshi batch',batchView],['v339e','تقييم المقررات','Course evaluations',evalView],['v339b','مطابقة bKash','bKash matching',bkView]].forEach(function(t){if(!TB.some(function(x){return x[0]===t[0]}))TB.push(t)})}}catch(e){}
/* ---------- (٣) لوحة الزوار وبدء الفصل ---------- */
var P={d:30};
var KN={student:['طلاب','Students'],alumni:['خريجون','Alumni'],faculty:['أعضاء هيئة التدريس','Faculty'],staff:['موظفو المعهد','Staff'],visitor:['زوار من الخارج','External visitors']};
var CC={BD:'بنغلاديش',SA:'السعودية',NG:'نيجيريا',ML:'مالي',GN:'غينيا',GM:'غامبيا',CI:'ساحل العاج',BF:'بوركينا فاسو',NE:'النيجر',SN:'السنغال',TD:'تشاد',IN:'الهند',PK:'باكستان',US:'الولايات المتحدة',GB:'بريطانيا',AE:'الإمارات',EG:'مصر',MY:'ماليزيا',ID:'إندونيسيا',TR:'تركيا'};
var pct=function(n,t){return t?Math.round(1000*n/t)/10:0};
function visView(){if(!central())return '<p class="msg er">'+L('هذه الخدمة للإدارة المركزية فقط.','This service is for the central administration only.')+'</p>';
 if(P.v===undefined&&!P._v){P._v=1;rpc('v339_stats',{p_days:P.d}).then(function(x){P.v=x||{};P._v=0;force()}).catch(function(e){P.v={err:String(e.message||e)};P._v=0;force()})}
 if(P.s===undefined&&!P._s){P._s=1;rpc('v339_start',{p_term:'2026-2'}).then(function(x){P.s=x||{};P._s=0;force()}).catch(function(e){P.s={err:String(e.message||e)};P._s=0})}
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
H.vd339=function(d){P.d=d;P.v=undefined;force()};
try{if(V5.core&&V5.core.V51TABS&&!V5.core.V51TABS.some(function(x){return x[0]==='v339v'}))V5.core.V51TABS.push(['v339v','الزوار وبدء الفصل','Visitors & start board',visView])}catch(e){}
W.P339F={inboxBox:inboxBox,todayBox:todayBox,visView:visView,batchView:batchView,evalView:evalView,bkView:bkView,alSum:alSum,evalBox:evalBox,parseBk:parseBk};
}catch(e){try{console.warn('p339',e)}catch(_){}}})();
