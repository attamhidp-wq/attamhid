/* =====================================================================
   v323 — أدوات الإدارة المركزية:
   1) مؤشرات الأداء الإدارية (لوحة أرقام حيّة من الخادم).
   2) المفاضلة (60% اختبار تحديد المستوى + 40% معدل آخر مؤهل) مع زر التسريع،
      وسير عمل التأجيل: نقل الفصل، إلغاء تسجيل المقررات، تحديث خطاب القبول والبطاقة،
      إلغاء وثائق لا تصح قبل بدء الدراسة، وبريد اختياري للطالب.
   3) مركز أسماء الجهات والتواقيع: اسم واحد معتمد لكل جهة يُطبَّق على الوثائق عند عرضها وإصدارها.
   كل العمليات على الخادم بصلاحية الإدارة فقط. لا بيانات شخصية في الشيفرة.
   ===================================================================== */
(function(){try{
var W=window,V5=W.V51||{};
var L=function(a,e){try{return V5.L?V5.L(a,e):a}catch(x){return a}};
var e0=function(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var central=function(){return typeof me!=='undefined'&&me&&me.r==='admin'&&!me.unit&&!V5.imp64};
var rpc=async function(n,a){if(typeof sb==='undefined'||!sb)throw new Error('offline');var r=await sb.rpc(n,a||{});if(r.error)throw r.error;return r.data};
var T=function(m){try{toast(m)}catch(e){}};
var re=function(){try{go()}catch(e){}};
var P=W.P323||(W.P323={kpi:null,rank:{},terms:null,term:'2027-1',busy:0,err:''});
var f1=function(x){return x==null||x===''?'—':(Math.round(x*10)/10).toString()};
var tLab=function(t){if(!t)return '—';var o=t.n==1?L('الأول','First'):t.n==2?L('الثاني','Second'):L('الصيفي','Summer');return L('الفصل '+o+' '+t.hy+'هـ ('+t.gy+'م)',o+' Semester '+t.gy)};
var termById=function(id){return (P.terms||[]).find(function(t){return t.id===id})};
var css='.k323{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin:10px 0}.k323>div{background:#F4F7FB;border:1px solid #D9E1EC;border-radius:10px;padding:10px 12px}.k323 b{display:block;font-size:24px;color:#14284B}.k323 span{font-size:13px;color:#4A5466}.t323{overflow-x:auto}.t323 table{min-width:720px}.t323 td,.t323 th{white-space:nowrap}.w323{color:#9A5B00}.ok323{color:#1F7A4D}';
try{var st=document.createElement('style');st.textContent=css;document.head.appendChild(st)}catch(e){}

function loadTerms(){if(P.terms||P._lt)return;P._lt=1;rpc('v323_terms').then(function(d){P.terms=d||[];re()}).catch(function(e){P._lt=0;P.err=String(e.message||e)})}

/* ---------- 1) مؤشرات الأداء ---------- */
function kpiView(){
 if(!central())return '<p class="msg er">'+L('هذه الخدمة للإدارة المركزية فقط.','This service is for the central administration only.')+'</p>';
 if(!P.kpi&&!P._lk){P._lk=1;rpc('v323_kpi').then(function(d){P.kpi=d;P._lk=0;re()}).catch(function(e){P._lk=0;P.err=String(e.message||e);re()})}
 var k=P.kpi;if(!k)return '<div class="box"><p>'+L('جارٍ تحميل المؤشرات…','Loading indicators…')+'</p>'+(P.err?'<p class="msg er">'+e0(P.err)+'</p>':'')+'</div>';
 var c=function(n,a,e){return '<div><b>'+e0(n==null?'—':n)+'</b><span>'+L(a,e)+'</span></div>'};
 var pct=function(a,b){return b?Math.round(a/b*100)+'٪':'—'};
 var bt=Object.keys(k.byTerm||{}).sort().map(function(t){return '<tr><td>'+e0(t)+'</td><td>'+k.byTerm[t]+'</td></tr>'}).join('');
 var bs=Object.keys(k.byStatus||{}).map(function(t){return '<tr><td>'+e0(t)+'</td><td>'+k.byStatus[t]+'</td></tr>'}).join('');
 var ct=(k.contracts90||[]).map(function(x){return '<li>'+e0(x.name||x.id)+' — '+e0(x.end)+' <button type="button" class="btn s" onclick="V51.h.rn330(\''+e0(x.k||'faculty')+'\',\''+e0(x.id)+'\','+(+x.yrs||1)+')">'+L('تجديد','Renew')+'</button></li>'}).join('');
 var eid=k.eid&&k.eid.at?L('آخر مزامنة لإجازتي العيدين: ','Last Eid holiday sync: ')+e0(String(k.eid.at).slice(0,10))+((k.eid.last||[]).length?L(' — عُدّلت ',' — updated ')+(k.eid.last||[]).length+L(' فترة',' period(s)'):L(' — مطابقة للتقويم المعتمد',' — matches the official calendar')):'';
 return '<div class="box"><h3>'+L('مؤشرات الأداء الإدارية','Administrative KPIs')+'</h3><p class="mu">'+L('الفصل الجاري: ','Current semester: ')+e0(k.cur||'—')+' · '+L('آخر تحديث: ','Updated: ')+e0(String(k.at||'').slice(0,16).replace('T',' '))+' <button type="button" class="btn s" onclick="V51.h.k323r()">'+L('تحديث','Refresh')+'</button></p>'+
  '<div class="k323">'+c(k.students,'الطلاب المقيدون','Enrolled students')+c(k.deferred,'مؤجَّل بدء دراستهم','Deferred start')+c(k.accelerated,'مُسرَّع بدء دراستهم','Accelerated')+c(k.female,'طالبات','Female students')+c(k.countries,'دولة','Countries')+c(k.faculty,'أعضاء هيئة التدريس','Faculty')+c(k.staff,'الموظفون','Staff')+
  c(k.requests,'طلبات التسجيل','Registration requests')+c(k.docReq,'طلبات الوثائق','Document requests')+c(k.certs,'وثائق سارية','Valid documents')+c(k.certs30,'وثائق صدرت خلال 30 يوماً','Issued in 30 days')+c(k.revoked,'وثائق ملغاة','Revoked documents')+
  c(k.pltReg,'مسجلون في اختبار تحديد المستوى','Placement registrations')+c(k.pltDone,'نتائج صادرة','Results issued')+c(k.pltAvg==null?null:f1(k.pltAvg)+'٪','متوسط نتائج الاختبار','Average placement score')+
  c(k.mail7,'رسائل بريد خلال 7 أيام','Emails in 7 days')+c(pct(k.mailOk7,k.mail7),'نسبة التسليم','Delivery rate')+c(k.mailFail7,'رسائل لم تُسلَّم','Undelivered')+'</div>'+
  '<div class="t323" style="display:flex;gap:16px;flex-wrap:wrap"><table class="tb"><tr><th>'+L('فصل القبول','Intake')+'</th><th>'+L('العدد','Count')+'</th></tr>'+bt+'</table><table class="tb"><tr><th>'+L('حالة القيد','Status')+'</th><th>'+L('العدد','Count')+'</th></tr>'+bs+'</table></div>'+
  '<p><b>'+L('عقود وتكليفات تنتهي خلال 90 يوماً:','Contracts ending within 90 days:')+'</b> '+(ct?'<ul>'+ct+'</ul>':L('لا يوجد.','None.'))+'</p>'+(eid?'<p class="mu">'+eid+'</p>':'')+'</div>'+mailBox()}
V5.h=V5.h||{};var H=V5.h;
H.k323r=function(){P.kpi=null;re()};H.rn330=async function(k,id,y){var v=prompt(L('مدة التجديد بالسنوات (تبدأ في اليوم التالي لنهاية العقد الحالي):','Renewal length in years (starts the day after the current end):'),String(y||1));if(v===null)return;v=parseInt(v,10);if(!(v>=1&&v<=6)){T(L('أدخل عدداً من ١ إلى ٦.','Enter 1 to 6.'));return}try{var d=await rpc('v330_renew',{p_kind:k,p_id:id,p_years:v});if(d&&d.ok){T(L('جُدِّد حتى ','Renewed until ')+d.end);P.kpi=null;re()}else T(L('تعذّر التجديد.','Could not renew.'))}catch(e){T(String(e.message||e))}};

/* ---------- 2) المفاضلة والتأجيل والتسريع ---------- */
function rankView(){
 if(!central())return '<p class="msg er">'+L('هذه الخدمة للإدارة المركزية فقط.','This service is for the central administration only.')+'</p>';
 loadTerms();
 var r=P.rank[P.term];if(r===undefined&&!P['_lr'+P.term]){P['_lr'+P.term]=1;rpc('v323_rank',{p_term:P.term}).then(function(d){P.rank[P.term]=d||[];P['_lr'+P.term]=0;re()}).catch(function(e){P['_lr'+P.term]=0;P.err=String(e.message||e);re()})}
 var terms=P.terms||[];
 var opt=function(sel,excl){return terms.filter(function(t){return t.id!==excl}).map(function(t){return '<option value="'+e0(t.id)+'"'+(t.id===sel?' selected':'')+'>'+e0(tLab(t))+'</option>'}).join('')};
 var h='<div class="box"><h3>'+L('المفاضلة وتسريع بدء الدراسة','Ranking and accelerated start')+'</h3>'+
  '<p class="mu">'+L('الدرجة المركّبة = 60٪ من درجة اختبار تحديد المستوى + 40٪ من المعدل في آخر مؤهل دراسي (محوّلاً إلى نسبة مئوية). لا يُرتَّب إلا من له نتيجة اختبار صادرة.','Composite = 60% placement test score + 40% GPA of the last qualification (as a percentage). Only students with an issued placement result are ranked.')+'</p>'+
  '<label>'+L('فصل القبول الحالي: ','Current intake: ')+'<select onchange="V51.h.t323(this.value)">'+opt(P.term)+(termById(P.term)?'':'<option selected>'+e0(P.term)+'</option>')+'</select></label> '+
  '<label><input type="checkbox" id="m323" checked> '+L('إرسال بريد للطالب بعد الإجراء','Email the student after the action')+'</label>';
 if(r===undefined)return h+'<p>'+L('جارٍ التحميل…','Loading…')+'</p></div>'+deferBox(opt);
 var tgt='<select id="to323">'+opt('',P.term)+'</select>';
 h+='<p>'+L('الفصل المستهدف للتسريع: ','Target semester for acceleration: ')+tgt+'</p><div class="t323"><table class="tb"><tr><th>#</th><th>'+L('الرقم','ID')+'</th><th>'+L('الاسم','Name')+'</th><th>'+L('الدولة','Country')+'</th><th>'+L('المعدل ٪','GPA %')+'</th><th>'+L('الاختبار ٪','Test %')+'</th><th>'+L('المركّبة','Composite')+'</th><th>'+L('الحالة','Status')+'</th><th></th></tr>'+
  (r||[]).map(function(x){var stt=x.a?'<span class="ok323">'+L('مُسرَّع','Accelerated')+'</span>':x.plt==null?'<span class="w323">'+(x.pst==='registered'?L('مسجّل، لم يختبر بعد','Registered, not tested'):L('لم يسجّل في الاختبار','Not registered for the test'))+'</span>':L('مرتَّب','Ranked');
   return '<tr><td>'+(x.rank||'—')+'</td><td dir="ltr">'+e0(x.id)+'</td><td>'+e0(L(x.name,x.nameEn||x.name))+'</td><td>'+e0(x.country||'')+'</td><td>'+f1(x.gpa)+'</td><td>'+f1(x.plt)+'</td><td><b>'+f1(x.score)+'</b></td><td>'+stt+'</td><td>'+(x.a?'':x.score==null?'<span class="mu">'+L('بعد صدور نتيجة الاختبار','After the test result')+'</span>':'<button type="button" class="btn s" onclick="V51.h.acc323(\''+e0(x.id)+'\')"'+(P.busy?' disabled':'')+'>'+L('تسريع','Accelerate')+'</button>')+'</td></tr>'}).join('')+'</table></div>'+
  (P.err?'<p class="msg er">'+e0(P.err)+'</p>':'')+'</div>';
 return h+remBox()+deferBox(opt)}
function deferBox(opt){
 var sts=(S.students||[]).slice().sort(function(a,b){return String(a.id).localeCompare(String(b.id))});
 return '<div class="box"><h3>'+L('تأجيل بدء دراسة طالب مقبول','Defer an admitted student\'s start')+'</h3><p class="mu">'+L('ينقل الطالب إلى الفصل المختار، ويلغي تسجيل مقرراته الحالية (مع حفظها في سجله)، ويحدّث خطاب القبول وبطاقة الطالب وطلب التسجيل، ويلغي إفادة القيد وشهادة التعريف إن كان بدء الدراسة لاحقاً، مع بريد اختياري للطالب.','Moves the student to the chosen semester, drops current course registrations (kept in history), updates the acceptance letter, ID card and registration request, revokes enrolment/introduction letters if the new start is later, and optionally emails the student.')+'</p>'+
  '<form onsubmit="return V51.h.def323(this)"><label>'+L('الطالب: ','Student: ')+'<select name="sid" required><option value=""></option>'+sts.map(function(s){return '<option value="'+e0(s.id)+'">'+e0(s.id)+' — '+e0(s.name||'')+' ('+e0(s.admTerm||s.regTerm64||'—')+')</option>'}).join('')+'</select></label> '+
  '<label>'+L('إلى: ','To: ')+'<select name="to" required>'+opt('')+'</select></label> '+
  '<label><input type="checkbox" name="mail" checked> '+L('إرسال بريد','Send email')+'</label> <button class="btn"'+(P.busy?' disabled':'')+'>'+L('تنفيذ التأجيل','Apply deferral')+'</button></form></div>'}
function applyLocal(sid,d){try{var s=(S.students||[]).find(function(x){return String(x.id)===String(sid)});if(s&&d.student){Object.keys(d.student).forEach(function(k){s[k]=d.student[k]})}
 if(d.acc){var c=(S.certs||[]).find(function(x){return String(x.rec||x.id)===String(d.acc.id)});if(c)Object.keys(d.acc.data).forEach(function(k){c[k]=d.acc.data[k]})}
 if(d.revoked&&S.certs){S.certs.forEach(function(c){if(String(c.sid)===String(sid)&&(c.type==='intro'||c.type==='fin'))c.revoked=true})}}catch(e){}}
async function move(sid,to,mode,mail){
 if(P.busy)return;P.busy=1;P.err='';re();
 try{var d=await rpc('v323_move',{p_sid:sid,p_to:to,p_mode:mode,p_mail:!!mail});
  if(d&&d.ok){applyLocal(sid,d);T((mode==='defer'?L('تم التأجيل','Deferred'):L('تم التسريع','Accelerated'))+' — '+sid+(d.mail?L(' · أُرسل البريد',' · email queued'):''));P.rank={};P.kpi=null}
  else{P.err=(d&&d.err)==='same term'?L('الطالب مقيد أصلاً في هذا الفصل.','The student is already in this semester.'):String((d&&d.err)||'')}}
 catch(e){P.err=L('تعذّر التنفيذ: ','Could not complete: ')+String(e.message||e)}
 P.busy=0;re()}
H.t323=function(v){P.term=v;re()};
H.acc323=function(sid){var to=(document.getElementById('to323')||{}).value;if(!to){T(L('اختر الفصل المستهدف.','Choose the target semester.'));return}
 var mail=(document.getElementById('m323')||{}).checked;var t=termById(to);
 if(!confirm(L('تسريع بدء دراسة الطالب '+sid+' إلى '+tLab(t)+(mail?' مع إرسال بريد له':'')+'؟','Accelerate student '+sid+' to '+tLab(t)+(mail?' and email them':'')+'?')))return;move(sid,to,'accel',mail)};
H.def323=function(f){var sid=f.sid.value,to=f.to.value,mail=f.mail.checked;if(!sid||!to)return false;var t=termById(to);
 if(confirm(L('تأجيل بدء دراسة الطالب '+sid+' إلى '+tLab(t)+'؟ سيُلغى تسجيل مقرراته الحالية'+(mail?' ويُرسل له بريد':'')+'.','Defer student '+sid+' to '+tLab(t)+'? Current course registrations will be dropped'+(mail?' and an email sent':'')+'.')))move(sid,to,'defer',mail);return false};

/* ---------- 3) مركز أسماء الجهات والتواقيع ---------- */
var CANON=[['adm','قسم القبول والتسجيل','Admission and Registration Department'],['sa','قسم شؤون الطلاب','Student Affairs Department'],['fa','قسم شؤون أعضاء هيئة التدريس','Faculty Affairs Department'],['hr','قسم شؤون الموظفين','Staff Affairs Department'],['fin','الإدارة المالية','Finance Department'],['gen','الإدارة العامة','General Administration']];
var UN=function(){try{return (S.v51&&S.v51.un323)||{}}catch(e){return {}}};
function mapNames(h){if(typeof h!=='string')return h;var u=UN(),out=h;CANON.forEach(function(c){var o=u[c[0]];if(!o)return;if(o.ar&&o.ar!==c[1])out=out.split(c[1]).join(o.ar);if(o.en&&o.en!==c[2])out=out.split(c[2]).join(o.en)});return out}
V5.unitName323=function(k,lang){var c=CANON.find(function(x){return x[0]===k});if(!c)return '';var o=UN()[k]||{};return lang==='en'?(o.en||c[2]):(o.ar||c[1])};
function wrapCert(){try{var f=W.certHTML;if(typeof f!=='function'||f.__u323)return;var g=function(){var h=f.apply(this,arguments);try{return h&&typeof h.then==='function'?h.then(mapNames):mapNames(h)}catch(e){return h}};g.__u323=1;W.certHTML=g;try{certHTML=g}catch(e){}}catch(e){}}
setTimeout(wrapCert,0);setTimeout(wrapCert,1500);setTimeout(wrapCert,5000);
function unitView(){
 if(!central())return '<p class="msg er">'+L('هذه الخدمة للإدارة المركزية فقط.','This service is for the central administration only.')+'</p>';
 var u=UN();
 var sg={};(S.certs||[]).forEach(function(c){var a=c.v51&&c.v51.sg;if(!a||c.revoked)return;a.forEach(function(x){var k=(x.n||'')+'|'+(x.t||'');if(!sg[k])sg[k]={n:x.n,ne:x.ne,t:x.t,te:x.te,c:0};sg[k].c++})});
 var sgl=Object.keys(sg).map(function(k){return sg[k]}).sort(function(a,b){return b.c-a.c});
 return '<div class="box"><h3>'+L('أسماء الجهات المعتمدة','Approved unit names')+'</h3><p class="mu">'+L('اسم واحد لكل جهة بالعربية والإنجليزية. أي تعديل هنا يُطبَّق تلقائياً على جميع الوثائق والخطابات عند عرضها وإصدارها، ويبقى الاسم المعتمد الحالي إن تُرك الحقل كما هو.','One name per unit in Arabic and English. Any change here applies automatically to every document and letter when it is viewed or issued; leaving a field unchanged keeps the current approved name.')+'</p>'+
  '<form onsubmit="return V51.h.un323(this)"><div class="t323"><table class="tb"><tr><th>'+L('الجهة','Unit')+'</th><th>'+L('الاسم العربي','Arabic name')+'</th><th>'+L('الاسم الإنجليزي','English name')+'</th></tr>'+
  CANON.map(function(c){var o=u[c[0]]||{};return '<tr><td>'+e0(c[1])+'</td><td><input name="ar_'+c[0]+'" value="'+e0(o.ar||c[1])+'" style="min-width:220px"></td><td><input dir="ltr" name="en_'+c[0]+'" value="'+e0(o.en||c[2])+'" style="min-width:260px"></td></tr>'}).join('')+
  '</table></div><button class="btn">'+L('حفظ الأسماء المعتمدة','Save approved names')+'</button> <button type="button" class="btn s" onclick="V51.h.un323x()">'+L('استعادة الأسماء الأصلية','Restore original names')+'</button></form></div>'+
  '<div class="box"><h3>'+L('التواقيع المستعملة في الوثائق السارية','Signatures used in valid documents')+'</h3><div class="t323"><table class="tb"><tr><th>'+L('الموقّع','Signatory')+'</th><th>'+L('الصفة','Title')+'</th><th>'+L('عدد الوثائق','Documents')+'</th></tr>'+
  (sgl.map(function(x){return '<tr><td>'+e0(L(x.n,x.ne||x.n))+'</td><td>'+e0(L(x.t,x.te||x.t))+'</td><td>'+x.c+'</td></tr>'}).join('')||'<tr><td colspan="3">'+L('لا توجد.','None.')+'</td></tr>')+'</table></div>'+
  '<p class="mu">'+L('الرئيس يوقّع، والختم على السجل الأكاديمي فقط. لتغيير الموقّعين أو صورهم استعمل «التوقيعات والأختام».','The President signs; the seal appears on the academic record only. To change signatories or their images, use “Signatures & seals”.')+'</p><button type="button" class="btn s" onclick="V51.h.sig323()">'+L('فتح التوقيعات والأختام','Open Signatures & seals')+'</button></div>'}
H.un323=function(f){var u={};CANON.forEach(function(c){var a=String(f['ar_'+c[0]].value||'').trim(),e=String(f['en_'+c[0]].value||'').trim();if((a&&a!==c[1])||(e&&e!==c[2]))u[c[0]]={ar:a||c[1],en:e||c[2]}});
 S.v51=S.v51||{};S.v51.un323=u;S.v51.un323At=new Date().toISOString();try{V5.aud&&V5.aud(L('تعديل أسماء الجهات المعتمدة','Approved unit names changed'),'un323',JSON.stringify(u))}catch(e){}
 try{save()}catch(e){}T(L('حُفظت الأسماء المعتمدة.','Approved names saved.'));re();return false};
H.un323x=function(){if(!confirm(L('استعادة الأسماء الأصلية لكل الجهات؟','Restore the original names for all units?')))return;S.v51=S.v51||{};S.v51.un323={};try{save()}catch(e){}T(L('استُعيدت الأسماء الأصلية.','Original names restored.'));re()};
H.sig323=function(){var b=document.querySelector('[data-v51="v51s"]');if(b)b.click()};


/* ---------- v324: البريد غير المسلَّم ---------- */
function mailBox(){
 if(P.mi===undefined&&!P._lm){P._lm=1;rpc('v324_mail_issues').then(function(d){P.mi=d||[];P._lm=0;re()}).catch(function(e){P._lm=0;P.mi=[];P.err=String(e.message||e);re()})}
 var a=P.mi;var h='<div class="box"><h3>'+L('البريد غير المسلَّم','Undelivered email')+'</h3><p class="mu">'+L('عناوين ارتدّ إليها البريد أو أُوقف الإرسال إليها تلقائياً. صحّح العنوان فيُحدَّث في ملف صاحبه وتُعاد آخر رسالة من كل نوع، أو ارفع الإيقاف إن كان العنوان صحيحاً والارتداد مؤقتاً.','Addresses that bounced or were auto-suppressed. Correct the address to update the owner\'s record and resend the latest message of each kind, or lift the block if the address is correct and the bounce was temporary.')+'</p>';
 if(a===undefined)return h+'<p>'+L('جارٍ التحميل…','Loading…')+'</p></div>';
 if(!a.length)return h+'<p class="ok323">'+L('لا توجد مشكلات تسليم حالياً.','No delivery problems right now.')+'</p></div>';
 return h+'<div class="t323"><table class="tb"><tr><th>'+L('العنوان','Address')+'</th><th>'+L('صاحبه','Owner')+'</th><th>'+L('السبب','Reason')+'</th><th>'+L('رسائل','Messages')+'</th><th>'+L('العنوان الصحيح','Correct address')+'</th><th></th></tr>'+
  a.map(function(x,i){var o=x.owner||{};var ok={student:L('طالب','Student'),faculty:L('عضو هيئة تدريس','Faculty'),staff:L('موظف','Staff'),placement:L('اختبار تحديد المستوى','Placement')}[o.kind]||'—';
   var why=String(x.why||'');why=/^suppressed/.test(why)?L('موقوف بعد ارتدادين','Suppressed after two bounces'):/MailboxFull/i.test(why)?L('صندوق البريد ممتلئ','Mailbox full'):why.slice(0,60);
   return '<tr><td dir="ltr">'+e0(x.addr)+'</td><td>'+e0(o.name||'—')+'<br><span class="mu">'+ok+' '+e0(o.id||'')+'</span></td><td>'+e0(why)+'</td><td>'+x.n+'</td><td><input dir="ltr" id="mf324_'+i+'" type="email" placeholder="name@example.com" style="min-width:200px"></td><td><button type="button" class="btn s" onclick="V51.h.mf324('+i+')"'+(P.busy?' disabled':'')+'>'+L('تصحيح وإعادة الإرسال','Correct & resend')+'</button> <button type="button" class="btn s" onclick="V51.h.mu324('+i+')"'+(P.busy?' disabled':'')+'>'+L('رفع الإيقاف','Lift block')+'</button></td></tr>'}).join('')+'</table></div></div>'}
H.mf324=async function(i){var x=(P.mi||[])[i];if(!x)return;var v=String((document.getElementById('mf324_'+i)||{}).value||'').trim().toLowerCase();
 if(!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v)){T(L('اكتب عنواناً صحيحاً.','Enter a valid address.'));return}
 if(!confirm(L('تغيير '+x.addr+' إلى '+v+' في ملف صاحبه وإعادة إرسال آخر رسالة من كل نوع؟','Change '+x.addr+' to '+v+' in the owner\'s record and resend the latest message of each kind?')))return;
 P.busy=1;re();try{var d=await rpc('v324_mail_fix',{p_old:x.addr,p_new:v,p_resend:true});T(L('حُدِّث ','Updated ')+d.updated+L(' سجل، وأُعيد إرسال ',' record(s); resent ')+d.resent+L(' رسالة.',' message(s).'));
  try{['students','faculty'].forEach(function(k){(S[k]||[]).forEach(function(r){if(String(r.email||'').toLowerCase()===x.addr)r.email=v})});((S.v51&&S.v51.members)||[]).forEach(function(r){if(String(r.email||'').toLowerCase()===x.addr)r.email=v})}catch(e){}
  P.mi=undefined}catch(e){T(L('تعذّر: ','Failed: ')+String(e.message||e))}P.busy=0;re()};
H.mu324=async function(i){var x=(P.mi||[])[i];if(!x)return;if(!confirm(L('رفع الإيقاف عن '+x.addr+' وإعادة المحاولة؟ استعمله فقط إن كان العنوان صحيحاً.','Lift the block on '+x.addr+' and retry? Use only if the address is correct.')))return;
 P.busy=1;re();try{var d=await rpc('v324_mail_unblock',{p_addr:x.addr});T(L('رُفع الإيقاف، وأُعيدت ','Block lifted; requeued ')+d.requeued+L(' رسالة.',' message(s).'));P.mi=undefined}catch(e){T(L('تعذّر: ','Failed: ')+String(e.message||e))}P.busy=0;re()};

/* ---------- v324: تذكير اختبار تحديد المستوى ---------- */
function remBox(){return '<div class="box"><h3>'+L('تذكير اختبار تحديد المستوى','Placement test reminders')+'</h3><p class="mu">'+L('يُرسَل تلقائياً كل أحد للمؤجَّلين الذين لم تصدر نتيجة اختبارهم (من سجّل ولم يختبر، ومن لم يسجّل)، بحدّ أقصى ثلاث مرات لكل طالب، ويتوقف فور صدور النتيجة. تتحدث المفاضلة تلقائياً مع كل نتيجة.','Sent automatically every Sunday to deferred students without an issued result (registered but untested, or unregistered), at most three times per student; stops once the result is issued. Ranking updates automatically with each result.')+'</p><button type="button" class="btn s" onclick="V51.h.rm324()"'+(P.busy?' disabled':'')+'>'+L('إرسال التذكير الآن لمن يستحقه','Send the reminder now to those due')+'</button></div>'}
H.rm324=async function(){try{var d=await rpc('v324_plt_remind',{p_send:false,p_preview_to:null});if(!d.count){T(L('لا يوجد من يستحق التذكير الآن.','Nobody is due a reminder now.'));return}
 if(!confirm(L('إرسال تذكير لـ '+d.count+' طالباً الآن؟','Send a reminder to '+d.count+' student(s) now?')))return;P.busy=1;re();var r=await rpc('v324_plt_remind',{p_send:true,p_preview_to:null});T(L('أُرسل التذكير إلى ','Reminder sent to ')+r.count)}catch(e){T(L('تعذّر: ','Failed: ')+String(e.message||e))}P.busy=0;re()};

/* ---------- v324: جاهزية الفصل ---------- */
function readyView(){
 if(!central())return '<p class="msg er">'+L('هذه الخدمة للإدارة المركزية فقط.','This service is for the central administration only.')+'</p>';
 loadTerms();P.rt=P.rt||'2026-2';P.rd=P.rd||{};var d=P.rd[P.rt];
 if(d===undefined&&!P['_rd'+P.rt]){P['_rd'+P.rt]=1;rpc('v324_ready',{p_term:P.rt}).then(function(x){P.rd[P.rt]=x;P['_rd'+P.rt]=0;re()}).catch(function(e){P['_rd'+P.rt]=0;P.err=String(e.message||e);re()})}
 var terms=P.terms||[];
 var h='<div class="box"><h3>'+L('جاهزية الفصل الدراسي','Semester readiness')+'</h3><label>'+L('الفصل: ','Semester: ')+'<select onchange="V51.h.rt324(this.value)">'+terms.map(function(t){return '<option value="'+e0(t.id)+'"'+(t.id===P.rt?' selected':'')+'>'+e0(tLab(t))+'</option>'}).join('')+'</select></label> <button type="button" class="btn s" onclick="V51.h.rt324(P323.rt,1)">'+L('إعادة الفحص','Re-check')+'</button>';
 if(!d)return h+'<p>'+L('جارٍ الفحص…','Checking…')+'</p></div>';
 if(!d.ok)return h+'<p class="msg er">'+e0(d.err||'')+'</p></div>';
 var ok=function(b,a,e){return '<li>'+(b?'<span class="ok323">✓</span> ':'<span class="w323">✗</span> ')+L(a,e)+'</li>'};
 var ev=d.events||[],reg=ev.find(function(x){return x.cat==='reg'}),st=d.students||[],cr=d.courses||[];
 var noT=cr.filter(function(c){return !c.teacher}).length,noS=cr.filter(function(c){return !c.sched}).length,noR=cr.filter(function(c){return !c.room}).length;
 var noInv=st.filter(function(s){return !s.inv}).length,noCard=st.filter(function(s){return !s.cardOk}).length,noMail=st.filter(function(s){return !s.email}).length;
 h+='<ul style="line-height:2">'+
  ok(!!reg,'فترة تسجيل المقررات محددة في التقويم'+(reg?': '+reg.start+' → '+reg.end:''),'Course registration window is set'+(reg?': '+reg.start+' → '+reg.end:''))+
  ok(st.length>0,st.length+' طالباً منتظماً يدرسون في هذا الفصل',st.length+' active student(s) in this semester')+
  ok(!noMail,noMail?noMail+' طالباً بلا بريد صالح':'لكل الطلاب بريد صالح',noMail?noMail+' without a valid email':'All students have a valid email')+
  ok(!noCard,noCard?noCard+' بطاقة تنتهي قبل نهاية الفصل':'البطاقات سارية حتى نهاية الفصل',noCard?noCard+' card(s) expire before the semester ends':'Cards valid through the semester')+
  ok(true,'رسوم الفصل تصدر آلياً بعد الاختبار النهائي للفصل، وآخر موعد للدفع نهاية الفصل (الرسوم: '+(d.fee||'—')+')','Semester fees are issued automatically after the final exams; payment is due by the end of the semester')+
  ok(!noT,noT?noT+' من '+cr.length+' مقررات المستوى الأول بلا أستاذ مُسنَد':'لكل المقررات أستاذ مُسنَد',noT?noT+' of '+cr.length+' level-one courses have no assigned teacher':'Every course has a teacher')+
  ok(!noS,noS?noS+' مقرراً بلا يوم ووقت':'جداول المقررات مكتملة',noS?noS+' course(s) without day and time':'Course timetable complete')+
  ok(!noR,noR?noR+' مقرراً بلا قاعة أو رابط':'لكل مقرر قاعة أو رابط',noR?noR+' course(s) without a room or link':'Every course has a room or link')+
  ok(true,'تنبيهات التقويم للطلاب تُرسل آلياً قبل التسجيل والاختبارات والنتائج بيوم','Calendar reminders go out automatically a day before registration, exams and results')+'</ul>';
 h+='<div class="t323"><table class="tb"><tr><th>'+L('المقرر','Course')+'</th><th>'+L('الساعات','Hours')+'</th><th>'+L('الأستاذ','Teacher')+'</th><th>'+L('الجدول','Timetable')+'</th><th>'+L('القاعة','Room')+'</th></tr>'+cr.map(function(c){return '<tr><td>'+e0(c.code+' '+c.name)+'</td><td>'+e0(c.hrs)+'</td><td>'+(c.teacher?e0(c.teacher):'<span class="w323">—</span>')+'</td><td>'+(c.sched?'✓':'<span class="w323">—</span>')+'</td><td>'+(c.room?'✓':'<span class="w323">—</span>')+'</td></tr>'}).join('')+'</table></div>';
 h+='<p class="mu">'+L('إسناد الأساتذة والجداول والقاعات من «إدارة البرامج الأكاديمية»، والرسوم من «السجل المالي».','Assign teachers, timetable and rooms in “Academic Programs Management”, and fees in “Finance Ledger”.')+'</p></div>';
 return h}
H.rt324=function(v,force){P.rt=v;if(force&&P.rd)delete P.rd[v];re()};

/* ---------- v326: خطاب القبول للطالب الدولي المؤجَّل يتضمن جواز التسريع (مطابق للخادم) ---------- */
(function(){var n=0;function wrap(){var f=V5.issueAcc64;if(typeof f!=='function'){if(++n<60)setTimeout(wrap,500);return}if(f.__f326)return;
 var g=function(s){var r=f.apply(this,arguments);try{var bd=/(بنغلاد|bangla)/i.test([s.nat,s.natEn,s.country].join(' '));var t=V5.termById61&&V5.termById61(s.admTerm||s.regTerm64);
  if(!bd&&t&&t.start&&(Date.parse(t.start)-Date.now())>90*864e5){(S.certs||[]).forEach(function(c){if(c.type==='acc'&&String(c.sid)===String(s.id)&&!c.revoked)c.fast314=1});if(!s.defer314)s.defer314={at:(window.makkahToday?makkahToday():(new Date(Date.now())).toISOString().slice(0,10)),start:t.start,toTerm:t.id,fromTerm:t.id,rule326:true}}}catch(e){}return r};
 g.__f326=1;V5.issueAcc64=g}wrap()})();

/* ---------- v326: رصد نزاهة اختبار تحديد المستوى (مغادرة الصفحة، النسخ واللصق، تعدد الأجهزة) ---------- */
(function(){var C=function(){return W.V51&&W.V51.__plt210c},last={},on=0,tk=null,hid=0;
 var dev=function(){try{var d=localStorage.getItem('dev326');if(!d){d=Math.random().toString(36).slice(2,12)+Date.now().toString(36);localStorage.setItem('dev326',d)}return d}catch(e){return ''}};
 var act=function(){var c=C();return !!(c&&c.paper&&c.tok)};
 var send=function(ev){var c=C();if(!c||!c.tok||typeof sb==='undefined'||!sb)return;var t=Date.now();if(ev!=='resume'&&last[ev]&&t-last[ev]<2000)return;last[ev]=t;try{sb.rpc('plt_flag',{tok:c.tok,ev:ev,dev:dev()}).then(function(){},function(){})}catch(e){}};
 var note=function(){if(document.getElementById('n326'))return;var q=document.querySelector('[id^="q210_"]');if(!q||!q.parentNode)return;var d=document.createElement('div');d.id='n326';d.className='msg';d.style.cssText='margin:8px 0;padding:8px 12px;border-radius:8px;background:#FFF7E6;border:1px solid #F0C36D;font-size:14px';d.textContent=L('تنبيه: يُرصد آلياً أثناء الاختبار الخروج من صفحته والنسخ واللصق والدخول من أكثر من جهاز، وقد يؤدي ذلك إلى مراجعة النتيجة قبل اعتمادها.','Notice: leaving the test page, copying/pasting and signing in from more than one device are recorded automatically during the test, and may lead to the result being reviewed before approval.');q.parentNode.insertBefore(d,q)};
 setInterval(function(){var a=act(),c=C();if(a&&(!on||tk!==c.tok)){on=1;tk=c.tok;send('resume')}if(!a)on=0;if(a)note()},1500);
 document.addEventListener('visibilitychange',function(){if(act()&&document.visibilityState==='hidden'){hid=Date.now();send('hide')}});
 W.addEventListener('blur',function(){if(!act())return;setTimeout(function(){if(Date.now()-hid>800&&document.visibilityState!=='hidden')send('blur')},500)});
 ['copy','cut','paste'].forEach(function(k){document.addEventListener(k,function(e){if(!act())return;send(k);if(k!=='paste')try{e.preventDefault()}catch(x){}},true)});
 document.addEventListener('contextmenu',function(e){if(act()){send('ctx');try{e.preventDefault()}catch(x){}}},true);
 W.flag326=function(f){if(!f)return '';var h=(+f.hide||0)+(+f.blur||0),cp=(+f.copy||0)+(+f.cut||0),ps=+f.paste||0,dv=(f.devs||[]).length;var hi=h>=6||ps>=2||dv>1,mid=!hi&&(h+cp+ps)>=2;if(!h&&!cp&&!ps&&dv<2)return '<span class="tag ok" title="'+e0(L('لا مؤشرات','No flags'))+'">✓</span> ';
  var t=L('مغادرة: ','Left page: ')+h+' · '+L('نسخ: ','Copy: ')+cp+' · '+L('لصق: ','Paste: ')+ps+' · '+L('أجهزة: ','Devices: ')+(dv||1);return '<span class="tag '+(hi?'er':mid?'wn':'')+'" title="'+e0(t)+'">'+(hi?L('⚠ مراجعة','⚠ Review'):L('مؤشرات','Flags'))+' '+(h+cp+ps)+'</span> '}})();

/* ---------- v328: بطاقة من لم تبدأ دراسته بعد: الفصل الحالي = فصل قبوله، ولا «آخر فصل حضره»، والصلاحية حتى نهاية عام قبوله ---------- */
(function(){var n=0;function wrap(){var f=V5.stuCard64;if(typeof f!=='function'){if(++n<60)setTimeout(wrap,500);return}if(f.__f328)return;
 var tdy=function(){try{return makkahToday()}catch(e){return new Date().toISOString().slice(0,10)}};
 var g=function(s){var D=f.apply(this,arguments);try{if(D&&!D.grad&&D.adm&&D.adm.start&&D.adm.start>tdy()){D.cur=D.adm;D.last=null;D.k=Math.max(1,+(s&&s.lvl)||1);D.yt=D.adm;D.notStarted=1;try{var e=V5.yearEndOf64&&V5.yearEndOf64(D.adm);if(e)D.yEnd=e}catch(x){}}}catch(e){}return D};
 g.__f328=1;V5.stuCard64=g}wrap()})();

/* ---------- v330: لوحة الطالب قبل بدء دراسته (تاريخ البدء، اختبار تحديد المستوى، المفاضلة، النواقص) ---------- */
(function(){var C={d:undefined,ld:0,at:0};var AD=function(x){return String(x).replace(/\d/g,function(c){return '٠١٢٣٤٥٦٧٨٩'[c]})};
 var dmy=function(s){s=String(s||'').slice(0,10);var p=s.split('-');return p.length===3?p[2]+'/'+p[1]+'/'+p[0]:s};
 var mk=function(s){try{return new Date(s).toLocaleString('en-GB',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})}catch(e){return s}};
 function box(d){var en=L('a','b')==='b';var st={registered:L('مسجّل، بانتظار تحديد الموعد','Registered, awaiting a time'),scheduled:L('مجدول','Scheduled'),started:L('جارٍ الآن','In progress'),submitted:L('أُدّي، بانتظار الدفع','Taken, awaiting payment'),paid_claimed:L('أُدّي، بانتظار تأكيد الدفع','Taken, payment being confirmed'),paid:L('أُدّي، تصدر الشهادة قريباً','Taken, certificate coming'),issued:L('صدرت النتيجة','Result issued')};
  var p=d.plt,r=d.rank||{},rows=[];
  rows.push([L('بدء دراستك','Your studies start'),en?dmy(d.start):AD(dmy(d.start))+'م']);
  rows.push([L('اختبار تحديد المستوى (إلزامي)','Placement test (mandatory)'),p?(st[p.status]||p.status)+(p.status==='scheduled'&&p.at?' — '+mk(p.at)+L(' بتوقيت مكة',' Makkah time'):'')+(p.score!=null?' — '+p.score+'٪ '+(p.level||''):''):'<a href="#/plt">'+L('لم تسجّل بعد — سجّل الآن','Not registered — register now')+'</a>']);
  if(d.fast)rows.push([L('تسريع بدء الدراسة','Earlier start'),r.rank?L('ترتيبك في المفاضلة: ','Your ranking: ')+r.rank+L(' من ',' of ')+r.of:L('يُحتسب ترتيبك بعد صدور نتيجة اختبارك (٦٠٪ الاختبار + ٤٠٪ معدل آخر مؤهل).','Your ranking is computed after your test result (60% test + 40% last-qualification GPA).')]);
  if((d.missing||[]).length)rows.push([L('مطلوب منك','Still needed'),d.missing.map(e0).join('، ')]);
  return '<div class="box p330" style="border-inline-start:4px solid #1f5fa8"><h3>'+L('قبل بدء دراستك','Before your studies start')+'</h3><table class="tb">'+rows.map(function(x){return '<tr><th style="width:38%">'+x[0]+'</th><td>'+x[1]+'</td></tr>'}).join('')+'</table></div>'}
 setInterval(function(){try{var k=location.hash.replace(/^#\/?/,'').split('/')[0];if(k!=='student'||typeof me==='undefined'||!me||me.r!=='student'||document.querySelector('.p330'))return;
  if(C.d===undefined){if(C.ld||typeof sb==='undefined'||!sb)return;C.ld=1;sb.rpc('v330_my_prestart').then(function(x){C.d=(x&&x.data)||null;C.ld=0},function(){C.d=null;C.ld=0});return}
  if(!C.d||C.d.started)return;var a=document.querySelector('#app');if(a)a.insertAdjacentHTML('afterbegin',box(C.d))}catch(e){}},1200)})();

/* ---------- v330: فحص بيانات طلب الالتحاق قبل إرساله، وتعليمات أوضح لإرسال المستندات ---------- */
(function(){document.addEventListener('submit',function(ev){try{var f=ev.target;if(!f||!f.querySelector||!f.querySelector('#q64o')||!f.birth)return;var bad=[];
  var b=String(f.birth.value||'');if(b){var age=(Date.now()-Date.parse(b))/31557600000;if(!(age>=14&&age<=80))bad.push(L('تاريخ الميلاد غير منطقي ('+b+'). اكتبه كما في جواز السفر بالضبط (اليوم/الشهر/السنة).','The date of birth looks wrong ('+b+'). Enter it exactly as in your passport.'))}
  if(f.nameEn&&f.nameEn.value&&!/^[A-Za-z][A-Za-z .'\-]{3,}$/.test(String(f.nameEn.value).trim()))bad.push(L('اكتب اسمك بالإنجليزية بالحروف اللاتينية كما في جواز السفر.','Write your name in Latin letters exactly as in your passport.'));
  if(f.pid&&String(f.pid.value||'').replace(/\s/g,'').length<6)bad.push(L('رقم الجواز أو الهوية قصير؛ اكتبه كاملاً بالحروف والأرقام كما في الوثيقة.','The passport/ID number is too short; enter it fully as on the document.'));
  if(bad.length){ev.preventDefault();ev.stopImmediatePropagation();var o=document.getElementById('q64o');if(o)o.innerHTML='<div class="msg er">'+bad.map(e0).join('<br>')+'</div>';else T(bad[0]);try{o.scrollIntoView({block:'center'})}catch(x){}}}catch(e){}},true);
 var n=0;function wrap(){var f=V5.docsMdl70;if(typeof f!=='function'){if(++n<60)setTimeout(wrap,500);return}if(f.__d330)return;var g=function(id){var r=f.apply(this,arguments);setTimeout(function(){try{var x=document.querySelector('.v51inl');if(x&&!document.getElementById('d330'))x.insertAdjacentHTML('beforebegin','<div id="d330" class="msg" style="background:#FFF7E6;border:1px solid #F0C36D;padding:8px 12px;border-radius:8px">'+L('مهم: أرفق الوثائق الثلاث في الرسالة نفسها بصيغة JPG أو PDF (لا HEIC)، وتأكد قبل الإرسال أن المرفقات ظاهرة في الرسالة، وأن تاريخ ميلادك ورقم جوازك في الطلب مطابقان لجوازك.','Important: attach all three documents to the same email as JPG or PDF (not HEIC), make sure the attachments are visible before sending, and that your date of birth and passport number in the application match your passport.')+'</div>')}catch(e){}},300);return r};g.__d330=1;V5.docsMdl70=g}wrap()})();

/* ---------- v331: سجل التعديلات بلغة مفهومة ---------- */
var KL={admTerm:['فصل القبول','Intake'],regTerm64:['فصل التسجيل','Registration term'],reg:['المقررات المسجلة','Registered courses'],status:['الحالة','Status'],card64:['البطاقة','ID card'],defer314:['التأجيل','Deferral'],accel323:['التسريع','Acceleration'],email:['البريد','Email'],phone:['الجوال','Phone'],birth:['تاريخ الميلاد','Date of birth'],dob:['تاريخ الميلاد','Date of birth'],name:['الاسم','Name'],nameEn:['الاسم بالإنجليزية','English name'],pid:['رقم الهوية/الجواز','ID/Passport'],gr:['الدرجات','Grades'],years:['أعوام التقويم','Calendar years'],revoked:['الإلغاء','Revoked'],appt64:['التكليف/العقد','Appointment'],app77:['مرحلة الطلب','Application stage'],q64_term:['الفصل المطلوب','Requested term'],lvl:['المستوى','Level'],test:['سجل تجريبي','Test record']};
var TB={students:['طالب','Student'],certs:['وثيقة','Document'],requests:['طلب التحاق','Application'],faculty:['عضو هيئة تدريس','Faculty'],v51_members:['موظف','Staff'],v51_settings:['إعدادات','Settings'],programs:['برنامج','Programme']};
function logView(){if(!central())return '<p class="msg er">'+L('هذه الخدمة للإدارة المركزية فقط.','This service is for the central administration only.')+'</p>';
 var q=P.lq||'',d=P.ld331;
 if(d===undefined&&!P._ll){P._ll=1;rpc('v331_changes',{p_row:q||null,p_limit:80}).then(function(x){P.ld331=x||[];P._ll=0;re()}).catch(function(e){P._ll=0;P.ld331=[];P.err=String(e.message||e);re()})}
 var h='<div class="box"><h3>'+L('سجل التعديلات','Change log')+'</h3><p class="mu">'+L('من غيّر ماذا ومتى. اكتب رقم الطالب أو الوثيقة أو الطلب (أو cal61 للتقويم)، أو اتركه فارغاً لآخر التعديلات.','Who changed what and when. Enter a student, document or application number (or cal61 for the calendar), or leave empty for the latest changes.')+'</p><form onsubmit="return V51.h.lq331(this)"><input name="q" dir="ltr" value="'+e0(q)+'" placeholder="202620004"> <button class="btn">'+L('عرض','Show')+'</button></form>';
 if(d===undefined)return h+'<p>'+L('جارٍ التحميل…','Loading…')+'</p></div>';
 var who=function(w){return w==='server'?L('الخادم (آلي أو إداري)','Server (automatic or admin)'):/robot@/.test(w)?L('المنفّذ الآلي','Automation robot'):w};
 return h+'<div class="t323"><table class="tb"><tr><th>'+L('الوقت (مكة)','Time (Makkah)')+'</th><th>'+L('السجل','Record')+'</th><th>'+L('بواسطة','By')+'</th><th>'+L('ما تغيّر','What changed')+'</th></tr>'+
  d.map(function(x){var t=TB[x.tbl]||[x.tbl,x.tbl];return '<tr><td dir="ltr">'+e0(new Date(x.at).toLocaleString('en-GB'))+'</td><td>'+e0(L(t[0],t[1]))+' <span dir="ltr">'+e0(x.row)+'</span></td><td>'+e0(who(x.who))+'</td><td>'+(x.ch||[]).map(function(c){var k=KL[c.k]?L(KL[c.k][0],KL[c.k][1]):c.k;return '<div><b>'+e0(k)+'</b>: <small class="mu">'+e0(String(c.o||'—').slice(0,60))+'</small> ← <small>'+e0(String(c.n||'—').slice(0,60))+'</small></div>'}).join('')+'</td></tr>'}).join('')+'</table></div></div>'}
H.lq331=function(f){P.lq=String(f.q.value||'').trim();P.ld331=undefined;re();return false};

/* ---------- v332: إسناد المقررات، مسودة الجدول، الرسوم بعد الاختبار النهائي ---------- */
var DN=[['السبت','Sat'],['الأحد','Sun'],['الاثنين','Mon'],['الثلاثاء','Tue'],['الأربعاء','Wed'],['الخميس','Thu'],['الجمعة','Fri']];
function asgView(){if(!central())return '<p class="msg er">'+L('هذه الخدمة للإدارة المركزية فقط.','This service is for the central administration only.')+'</p>';
 var p=V5.prog?V5.prog(1000):null;if(!p)return '<p class="mu">'+L('البرنامج غير محمّل بعد.','Programme not loaded yet.')+'</p>';
 if(P.tt332===undefined&&!P._tl){P._tl=1;rpc('v332_tt').then(function(x){P.tt332=x||null;P._tl=0;re()}).catch(function(){P.tt332=null;P._tl=0;re()})}
 var fac=(typeof S!=='undefined'&&S.faculty||[]).filter(function(f){return f&&f.active!==false&&!f.deleted});
 var tn=+(P.tn332||1),cs=(p.courses||[]).filter(function(c){return c&&!c.deleted&&+c.term===tn});
 var who=function(c){var t=String(c.teacher||'');if(t)return t;var f=fac.find(function(f){return (f.teach||[]).map(String).indexOf(String(c.id))>-1});return f?String(f.id):''};
 var h='<div class="box"><h3>'+L('إسناد المقررات للأساتذة','Assign courses to teachers')+'</h3><p class="mu">'+L('اختر الأستاذ لكل مقرر؛ يُحفظ فوراً ويصله تذكير رصد الدرجات آخر الفصل.','Pick the teacher for each course; it saves at once and drives the end-of-semester grade reminders.')+'</p><label>'+L('المستوى/الفصل','Level/term')+' <select onchange="V51.h.tn332(this.value)">'+[1,2,3,4,5,6,7,8].map(function(i){return '<option value="'+i+'"'+(i===tn?' selected':'')+'>'+i+'</option>'}).join('')+'</select></label>';
 h+='<div class="t323"><table class="tb"><tr><th>'+L('المقرر','Course')+'</th><th>'+L('الساعات','Hours')+'</th><th>'+L('الأستاذ','Teacher')+'</th></tr>'+cs.map(function(c){var w=who(c);return '<tr><td>'+e0(c.code)+' '+e0(L(c.name,c.nameEn||c.name))+'</td><td>'+e0(c.hrs)+'</td><td><select onchange="V51.h.t112(1000,\''+e0(c.id)+'\',this.value);V51.h.re332()"><option value="">'+L('— غير مُسنَد —','— unassigned —')+'</option>'+fac.map(function(f){return '<option value="'+e0(f.id)+'"'+(String(f.id)===w?' selected':'')+'>'+e0(L(f.name,f.nameEn||f.name))+'</option>'}).join('')+'</select></td></tr>'}).join('')+'</table></div></div>';
 h+=ttBox(p,fac,who);
 return h}
H.tn332=function(v){P.tn332=+v||1;re()};H.re332=function(){setTimeout(re,300)};
/* v336: جدول المستوى الأول — مسودة تُعدَّل، ثم «اعتماد ونشر» يكتبها في المقررات فتظهر للطلاب والأساتذة، وبعد النشر كل تعديل يُطبَّق فوراً */
function ttBox(p,fac,who){var t=P.tt332;if(!t||!t.rows)return '';var pub=t.st==='published';
 var nm=function(id){var c=(p.courses||[]).find(function(x){return x.id===id});return c?e0(c.code)+' '+e0(L(c.name,c.nameEn||c.name)):e0(id)};
 var dsel=function(i,v){return '<select name="d_'+i+'">'+[1,2,3,4,5,0,6].map(function(d){return '<option value="'+d+'"'+(+v===d?' selected':'')+'>'+L(DN[d][0],DN[d][1])+'</option>'}).join('')+'</select>'};
 var h='<div class="box"><h3>'+L('جدول المستوى الأول — الفصل الثاني','Level-1 timetable — second semester')+' <small class="mu">('+(pub?L('معتمد ومنشور للطلاب والأساتذة','approved and published to students and faculty'):L('مسودة لا يراها الطلاب ولا الأساتذة','draft, not visible to students or faculty'))+')</small></h3><p class="mu">'+L('ساعة واحدة أسبوعياً لكل مقرر، عن بعد، مساءً بتوقيت مكة. عدّل اليوم والوقت ورابط المحاضرة والأستاذ ثم احفظ.','One hour a week per course, online, evenings Makkah time. Edit day, time, lecture link and teacher, then save.')+(pub?' '+L('بعد النشر يُطبَّق كل تعديل فوراً عند الطلاب والأساتذة، وتُحدَّث محاضرات الحضور القادمة.','After publishing, every change applies immediately for students and faculty, and upcoming attendance lectures are updated.'):'')+'</p>';
 h+='<form onsubmit="return V51.h.tts336(this)"><div class="t323"><table class="tb"><tr><th>'+L('المقرر','Course')+'</th><th>'+L('اليوم','Day')+'</th><th>'+L('من','From')+'</th><th>'+L('إلى','To')+'</th><th>'+L('رابط المحاضرة','Lecture link')+'</th><th>'+L('الأستاذ','Teacher')+'</th></tr>'+
  t.rows.map(function(r,i){var s=(r.slots||[])[0]||{},c=(p.courses||[]).find(function(x){return x.id===r.cid})||{id:r.cid},w=who(c);return '<tr><td data-l="'+e0(L('المقرر','Course'))+'">'+nm(r.cid)+'<input type="hidden" name="c_'+i+'" value="'+e0(r.cid)+'"></td><td data-l="'+e0(L('اليوم','Day'))+'">'+dsel(i,s.day)+'</td><td data-l="'+e0(L('من','From'))+'"><input type="time" name="f_'+i+'" value="'+e0(s.from||'')+'" dir="ltr"></td><td data-l="'+e0(L('إلى','To'))+'"><input type="time" name="t_'+i+'" value="'+e0(s.to||'')+'" dir="ltr"></td><td data-l="'+e0(L('الرابط','Link'))+'"><input name="l_'+i+'" value="'+e0(r.link||'')+'" dir="ltr" placeholder="https://" style="min-width:12em"></td><td data-l="'+e0(L('الأستاذ','Teacher'))+'"><select onchange="V51.h.t112(1000,\''+e0(r.cid)+'\',this.value);V51.h.re332()"><option value="">'+L('— لاحقاً —','— later —')+'</option>'+fac.map(function(f){return '<option value="'+e0(f.id)+'"'+(String(f.id)===w?' selected':'')+'>'+e0(L(f.name,f.nameEn||f.name))+'</option>'}).join('')+'</select></td></tr>'}).join('')+'</table></div>';
 var days={};t.rows.forEach(function(r){(r.slots||[]).forEach(function(s){(days[s.day]=days[s.day]||[]).push(s.from+'–'+s.to+' '+nm(r.cid))})});
 h+='<p class="mu">'+[1,2,3,4,5,0,6].filter(function(d){return days[d]}).map(function(d){return '<b>'+L(DN[d][0],DN[d][1])+':</b> '+days[d].sort().join('، ')}).join(' · ')+'</p>';
 h+='<p><button class="btn">'+(pub?L('حفظ وتطبيق التعديلات','Save and apply changes'):L('حفظ المسودة','Save draft'))+'</button></p></form>';
 if(!pub)h+='<p><label><input type="checkbox" id="tt336m" checked> '+L('إشعار الطلاب والأساتذة المسندين بالبريد','Email students and assigned teachers')+'</label><br><button class="btn" onclick="V51.h.ttp336()">'+L('اعتماد الجدول ونشره','Approve and publish the timetable')+'</button></p>';
 else h+='<p><button class="btn" onclick="V51.h.ttu336()">'+L('إلغاء النشر وإعادته مسودة','Unpublish (back to draft)')+'</button></p>';
 return h+'</div>'}
var TT={term:function(){return (P.tt332&&P.tt332.term)||'2026-2'}};
function ttRows(f){var t=P.tt332,o=[];t.rows.forEach(function(r,i){var c=f['c_'+i];if(!c)return;o.push({cid:c.value,link:String(f['l_'+i].value||'').trim(),slots:[{day:+f['d_'+i].value,from:f['f_'+i].value,to:f['t_'+i].value}]})});return o}
function ttApply(rows,pub){var p=V5.prog?V5.prog(1000):null;if(!p)return 0;var n=0,now=new Date().toISOString();
 rows.forEach(function(r){var c=(p.coursesAll||p.courses||[]).find(function(x){return x.id===r.cid});if(!c)return;var s=r.slots[0];c.slots=[{day:s.day,from:s.from,to:s.to,room:r.link||''}];c.day=s.day;c.from=s.from;c.to=s.to;c.room=r.link||'';c.mode='online';c.u=now;n++});
 p.sched64=p.sched64||{};p.sched64[TT.term()]=pub?1:0;p.u=now;try{V5.touchProg&&V5.touchProg(p)}catch(e){}try{typeof save==='function'&&save()}catch(e){}return n}
H.tts336=function(f){var rows=ttRows(f),bad=rows.filter(function(r){var s=r.slots[0];return !s.from||!s.to||s.to<=s.from||(r.link&&!/^https:\/\//i.test(r.link))});
 if(bad.length){alert(L('تحقق من الأوقات (النهاية بعد البداية) ومن أن الروابط تبدأ بـ https://','Check the times (end after start) and that links start with https://'));return false}
 var pub=P.tt332.st==='published';rpc('v336_tt_save',{p_rows:rows}).then(async function(x){if(x&&x.error){alert(L('رابط غير صالح.','Invalid link.'));return}
  P.tt332.rows=rows;if(pub){ttApply(rows,true);for(var i=0;i<rows.length;i++){try{await rpc('att334_resync',{p_term:TT.term(),p_cid:rows[i].cid})}catch(e){}}}
  try{toast(pub?L('حُفظ وطُبّق عند الجميع.','Saved and applied for everyone.'):L('حُفظت المسودة.','Draft saved.'))}catch(e){}re()}).catch(function(e){alert(String(e.message||e))});return false};
H.ttp336=async function(){var t=P.tt332;if(!t)return;if(!confirm(L('اعتماد جدول المستوى الأول ونشره للطلاب والأساتذة؟','Approve and publish the level-1 timetable to students and faculty?')))return;
 var m=document.getElementById('tt336m');ttApply(t.rows,true);try{await rpc('v332_tt_mark',{p_st:'published'});t.st='published'}catch(e){}
 for(var i=0;i<t.rows.length;i++){try{await rpc('att334_resync',{p_term:TT.term(),p_cid:t.rows[i].cid})}catch(e){}}
 if(m&&m.checked){try{var r=await rpc('v336_tt_notify',{p_term:TT.term()});toast(L('نُشر الجدول، وأُرسل إشعار إلى ','Published; notified ')+(r&&r.sent||0))}catch(e){}}else{try{toast(L('نُشر الجدول.','Timetable published.'))}catch(e){}}re()};
H.ttu336=async function(){if(!confirm(L('إخفاء الجدول عن الطلاب وإعادته مسودة؟','Hide the timetable from students and return it to draft?')))return;var p=V5.prog?V5.prog(1000):null;if(p){p.sched64=p.sched64||{};p.sched64[TT.term()]=0;p.u=new Date().toISOString();try{V5.touchProg&&V5.touchProg(p)}catch(e){}try{save()}catch(e){}}
 try{await rpc('v332_tt_mark',{p_st:'draft'});P.tt332.st='draft'}catch(e){}re()};
/* رسوم الفصل: تُصدر آلياً بعد انتهاء الاختبارات النهائية للفصل السابق، وموعد السداد آخر يوم في الفصل (الخادم يحدد النافذة) */
async function fee332(){if(!central()||!V5.due72||!V5.prog)return null;if(W._f332&&Date.now()-W._f332<6*36e5)return null;W._f332=Date.now();
 var w=await rpc('v332_fee_window');if(!w||!w.open)return {open:false};var ids=await rpc('v332_fee_targets',{p_term:w.term})||[];if(!ids.length)return {open:true,n:0};
 var items=ids.map(function(id){var s=(S.students||[]).find(function(x){return String(x.id)===String(id)});if(!s||!s.prog)return null;var p=V5.prog(s.prog);if(!p)return null;var r=null;try{r=V5.due72(s,p,w.term)}catch(e){}if(!r)return null;
  return {ref:String(s.id),name:s.name||'',term:w.term,lvl:+s.lvl||null,prog:String(s.prog||''),base:+r.base||0,pct:+r.pct||0,cur:r.cur||'BDT',descr:'رسوم الفصل الدراسي'}}).filter(Boolean);
 if(!items.length)return {open:true,n:0};var x=await rpc('fin_admin',{act:'sem',p_id:null,p:{items:items}});return {open:true,n:x&&x.created||0}}
V5.fee332=fee332;
(function wr(n){var f=V5.robot134;if(!f){if(n<60)setTimeout(function(){wr(n+1)},1000);return}if(f._f332)return;var g=async function(o){var res=await f.apply(this,arguments);if(!o||!o.pid){try{res.fee332=await fee332()}catch(e){try{res.err.push('fee332: '+(e.message||e))}catch(_){}}}return res};g._f332=1;V5.robot134=g})(0);

/* ---------- v333: المتابعة والجودة (الطلاب الجدد، جودة البيانات، المراقبة، الأمان) ---------- */
function watchView(){if(!central())return '<p class="msg er">'+L('هذه الخدمة للإدارة المركزية فقط.','This service is for the central administration only.')+'</p>';
 var d=P.wv333;if(d===undefined&&!P._wl){P._wl=1;rpc('v333_admin_view',{p_term:'2027-1'}).then(function(x){P.wv333=x||{};P._wl=0;re()}).catch(function(e){P.wv333={err:String(e.message||e)};P._wl=0;re()})}
 if(!d)return '<p>'+L('جارٍ التحميل…','Loading…')+'</p>';if(d.err)return '<p class="msg er">'+e0(d.err)+'</p>';
 var ok=function(b){return b?'<span style="color:#1a7f37">✓</span>':'<span style="color:#b42318">✗</span>'};
 var KQ={nameEn:L('الاسم بالإنجليزية (الطالب/الطلب)','English name (student/application)'),pid:L('رقم الجواز (الطالب/الطلب)','Passport no. (student/application)'),birth:L('تاريخ الميلاد (الطالب/الطلب)','Date of birth (student/application)'),'acc.nameEn':L('الاسم في خطاب القبول','Name on acceptance letter'),'acc.pid':L('الجواز في خطاب القبول','Passport on acceptance letter')};
 var it=d.intl||[],pend=it.filter(function(x){return !(x.docs&&x.final&&x.acc&&x.card&&x.email)});
 var h='<div class="box"><h3>'+L('طلاب الفصل الأول ٢٠٢٧/٢٠٢٨','First semester 2027/2028 students')+' <small class="mu">('+it.length+' · '+L('غير مكتمل: ','incomplete: ')+pend.length+')</small></h3><div class="t323"><table class="tb"><tr><th>'+L('الطالب','Student')+'</th><th>'+L('البريد','Email')+'</th><th>'+L('الوثائق','Documents')+'</th><th>'+L('قبول نهائي','Final')+'</th><th>'+L('خطاب القبول','Acceptance')+'</th><th>'+L('البطاقة','Card')+'</th></tr>'+
  (P.wa333?it:pend).map(function(x){return '<tr><td><span dir="ltr">'+e0(x.id)+'</span> '+e0(x.name)+'</td><td>'+ok(x.email)+'</td><td>'+ok(x.docs)+'</td><td>'+ok(x.final)+'</td><td>'+ok(x.acc)+'</td><td>'+ok(x.card)+'</td></tr>'}).join('')+'</table></div><p><button class="btn" onclick="V51.h.wa333()">'+(P.wa333?L('غير المكتمل فقط','Incomplete only'):L('عرض الكل','Show all'))+'</button></p></div>';
 var q=d.quality||[];h+='<div class="box"><h3>'+L('جودة البيانات','Data quality')+'</h3>'+(q.length?'<ul>'+q.map(function(x){return '<li><span dir="ltr">'+e0(x.id)+'</span> '+e0(x.name)+': '+(x.diff||[]).map(function(k){return e0(KQ[k]||k)}).join('، ')+'</li>'}).join('')+'</ul>':'<p>'+ok(1)+' '+L('لا اختلاف بين بيانات الطلاب وطلباتهم وخطابات قبولهم.','No differences between students, their applications and acceptance letters.')+'</p>')+'</div>';
 var w=d.watch||{};h+='<div class="box"><h3>'+L('مراقبة الأنظمة (كل ٣٠ دقيقة)','System monitoring (every 30 minutes)')+'</h3><ul><li>'+L('آخر فحص: ','Last check: ')+'<span dir="ltr">'+e0(String(w.at||'').slice(0,16).replace('T',' '))+'</span></li><li>'+L('آخر تشغيل للمنفّذ الآلي: ','Robot last ran: ')+'<span dir="ltr">'+e0(String(w.robot||'').slice(0,16).replace('T',' '))+'</span></li><li>'+L('آخر نسخة احتياطية: ','Last backup: ')+'<span dir="ltr">'+e0(String(w.backup||'').slice(0,16).replace('T',' '))+'</span></li><li>'+L('بريد متكدّس: ','Queued mail: ')+e0(w.mailq||0)+'</li><li>'+((w.issues||[]).length?L('أعطال: ','Issues: ')+e0((w.issues||[]).join('؛ ')):ok(1)+' '+L('لا أعطال','No issues'))+'</li></ul></div>';
 return h}
H.wa333=function(){P.wa333=!P.wa333;re()};
/* ---------- تسجيل التبويبات (للإدارة المركزية فقط) ---------- */
var TABS=[['v323k','مؤشرات الأداء','Performance indicators',kpiView],['v323r','المفاضلة والتأجيل','Ranking & deferral',rankView],['v323u','أسماء الجهات والتواقيع','Unit names & signatures',unitView],['v324g','جاهزية الفصل','Semester readiness',readyView],['v331l','سجل التعديلات','Change log',logView],['v332a','الإسناد والجدول','Assignments & timetable',asgView],['v333w','المتابعة والجودة','Monitoring & quality',watchView]];
function reg(){try{var C=V5.core;if(!C||!C.V51TABS)return false;TABS.forEach(function(t){if(C.V51TABS.some(function(x){return x[0]===t[0]}))return;C.V51TABS.push([t[0],t[1],t[2],function(){return t[3]()}]);C.TABLBL[t[1]]=t[0];C.TABLBL[t[2]]=t[0];C.SVC_ADMIN.push([t[0],t[1],t[2]])});
 var _can=V5.can;if(_can&&!_can.__p323){V5.can=function(s){if(/^v3[23]\d/.test(s))return central();return _can.apply(this,arguments)};V5.can.__p323=1;V5.can.__f263=_can.__f263;V5.can.__p270=_can.__p270;try{C.can=V5.can}catch(e){}}return true}catch(e){return false}}
if(!reg()){var n=0,iv=setInterval(function(){if(reg()||++n>60)clearInterval(iv)},500)}
W.P323F={kpiView:kpiView,rankView:rankView,unitView:unitView,readyView:readyView,mapNames:mapNames,logView:logView,asgView:asgView,watchView:watchView};
}catch(e){console.error('v323',e)}})();
