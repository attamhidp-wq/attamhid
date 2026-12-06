/* =====================================================================
   v334 — الحضور والغياب:
   - محاضرات الفصل تُولَّد من مواعيد المقرر (حضورية / مسجلة / مباشرة)، بلا الإجازات والاختبارات.
   - حالة الطالب: بدون تحضير (افتراضي)، حاضر، غائب، غائب بعذر، إجازة، مريض.
   - حالة المحاضرة: مجدولة، منعقدة، ملغاة (لا تُحتسب)، مؤجلة إلى موعد بديل (تُحتسب البديلة).
   - الحرمان: الغياب بلا عذر فوق ٢٥٪، أو مجموع الغياب مع الأعذار فوق ٥٠٪ (حد أقصى لا يُتجاوز).
   - الإنذارات آلياً عند ١٠٪ و٢٠٪ والحرمان، ومنع دخول الاختبار النهائي على الخادم.
   كل الصلاحيات على الخادم. لا بيانات شخصية في الشيفرة.
   ===================================================================== */
(function(){try{
var W=window,V5=W.V51||{};
var L=function(a,e){try{return V5.L?V5.L(a,e):a}catch(x){return a}};
var e0=function(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var rpc=async function(n,a){if(typeof sb==='undefined'||!sb)throw new Error('offline');var r=await sb.rpc(n,a||{});if(r.error)throw r.error;return r.data};
var who=function(){return typeof me!=='undefined'&&me?me:null};
var central=function(){var m=who();return m&&m.r==='admin'&&!m.unit&&!V5.imp64};
var A=W.A334={v:'list'},H=V5.h=V5.h||{};
var re=function(){try{W.__force71=1;go()}catch(e){}};
var MK=[['','بدون تحضير','Not taken'],['present','حاضر','Present'],['absent','غائب','Absent'],['excused','غائب بعذر','Excused'],['leave','إجازة','Leave'],['sick','مريض','Sick']];
var SS={sched:['مجدولة','Scheduled'],held:['منعقدة','Held'],cancel:['ملغاة','Cancelled'],post:['مؤجلة','Postponed']};
var MD={'in':['حضورية','In person'],rec:['مسجلة','Recorded'],online:['مباشرة','Live']};
var DW=[['السبت','Sat'],['الأحد','Sun'],['الاثنين','Mon'],['الثلاثاء','Tue'],['الأربعاء','Wed'],['الخميس','Thu'],['الجمعة','Fri']];
var mk=function(k){var x=MK.find(function(m){return m[0]===(k||'')})||MK[0];return L(x[1],x[2])};
var day=function(d){var t=new Date(d+'T12:00:00');return L(DW[(t.getDay()+1)%7][0],DW[(t.getDay()+1)%7][1])+' <span dir="ltr">'+e0(d)+'</span>'};
var pct=function(x){return '<span dir="ltr">'+e0(x)+'%</span>'};
var badge=function(s){if(!s)return '';var c=s.ban?'#b42318':s.lvl==='w2'?'#b54708':s.lvl==='w1'?'#a15c07':'#1a7f37';var t=s.ban?L('محروم','Barred'):s.lvl==='w2'?L('إنذار ثانٍ','2nd warning'):s.lvl==='w1'?L('إنذار أول','1st warning'):L('منتظم','Regular');return '<b style="color:'+c+'">'+t+'</b>'};
var terms=function(){try{return (V5.allTerms61?V5.allTerms61():[]).filter(function(t){return t&&t.id&&t.id>='2026-1'})}catch(e){return []}};
var tname=function(id){try{var t=V5.termById61(id);return t?V5.termNames61(t)[L('ar','en')==='ar'?'ar':'en']:id}catch(e){return id}};
var curT=function(){if(A.t)return A.t;try{var t=V5.curTerm61&&V5.curTerm61();A.t=t?t.id:''}catch(e){A.t=''}return A.t};
var load=function(k,fn){if(A[k]!==undefined||A['_'+k])return;A['_'+k]=1;fn().then(function(x){A[k]=x;A['_'+k]=0;re()}).catch(function(e){A[k]={err:String(e.message||e)};A['_'+k]=0;re()})};
var reset=function(){['courses','course','ses','my','risk'].forEach(function(k){delete A[k];delete A['_'+k]})};
var termSel=function(){return '<label>'+L('الفصل','Semester')+' <select onchange="V51.h.at334(this.value)">'+terms().map(function(t){return '<option value="'+e0(t.id)+'"'+(t.id===curT()?' selected':'')+'>'+e0(tname(t.id))+'</option>'}).join('')+'</select></label>'};
H.at334=function(v){A.t=v;A.v='list';reset();re()};
H.back334=function(v){A.v=v;reset();re()};
H.crs334=function(cid){A.cid=cid;A.v='course';reset();re()};
H.ses334=function(id){A.sid=id;A.v='ses';reset();re()};
var rules=function(c){c=c||{};return '<p class="mu">'+L('الحرمان: الغياب بلا عذر فوق ','Ban: unexcused absence above ')+pct(c.ban||25)+L('، أو مجموع الغياب مع الأعذار فوق ',', or total absence with excuses above ')+pct(c.max||50)+L('. المحاضرة الملغاة لا تُحتسب، والمؤجلة تُحتسب بديلتها. «بدون تحضير» لا يُحسب غياباً.','. Cancelled lectures do not count; a postponed lecture counts through its replacement. “Not taken” is not counted as absence.')+'</p>'};

/* ----- قائمة المقررات (الأستاذ والإدارة) ----- */
function listView(){var t=curT();load('courses',function(){return rpc('att334_courses',{p_term:t})});var d=A.courses;
 var h='<div class="box"><h2>'+L('الحضور والغياب','Attendance')+'</h2>'+termSel();
 if(central())h+=' <button class="btn" onclick="V51.h.gen334()">'+L('توليد محاضرات الفصل من الجدول','Generate the semester lectures from the timetable')+'</button>';
 h+='</div>';if(!d)return h+'<p>'+L('جارٍ التحميل…','Loading…')+'</p>';if(d.err)return h+'<p class="msg er">'+e0(d.err)+'</p>';
 if(!d.length)return h+'<p class="mu">'+L('لا توجد مقررات فيها طلاب مسجلون في هذا الفصل.','No courses with registered students in this semester.')+'</p>';
 h+='<div class="t323"><table class="tb"><tr><th>'+L('المقرر','Course')+'</th><th>'+L('الطلاب','Students')+'</th><th>'+L('المحاضرات','Lectures')+'</th><th>'+L('لم تُحضَّر','Not taken')+'</th><th>'+L('معرّضون للحرمان','At risk')+'</th><th></th></tr>'+d.map(function(c){
  return '<tr><td data-l="'+e0(L('المقرر','Course'))+'">'+e0(c.code)+' '+e0(L(c.name,c.nameEn||c.name))+(central()?'<br><small class="mu">'+e0(c.teacher||L('بلا أستاذ','No teacher'))+'</small>':'')+'</td><td data-l="'+e0(L('الطلاب','Students'))+'">'+c.students+'</td><td data-l="'+e0(L('المحاضرات','Lectures'))+'">'+c.held+' / '+c.ses+'</td><td data-l="'+e0(L('لم تُحضَّر','Not taken'))+'">'+(c.due?'<b style="color:#b54708">'+c.due+'</b>':'0')+'</td><td data-l="'+e0(L('معرّضون','At risk'))+'">'+(c.risk?'<b style="color:#b42318">'+c.risk+'</b>':'0')+'</td><td><button class="btn" onclick="V51.h.crs334(\''+e0(c.cid)+'\')">'+L('فتح','Open')+'</button></td></tr>'}).join('')+'</table></div>';
 if(central())h+=riskBox()+cfgBox();
 return h}
H.gen334=async function(){try{var r=await rpc('att334_gen',{p_term:curT(),p_cid:null});alert(L('أُنشئت محاضرات: ','Lectures created: ')+(r&&r.created||0))}catch(e){alert(String(e.message||e))}reset();re()};

/* ----- المقرر: المحاضرات والطلاب ----- */
function courseView(){var t=curT(),cid=A.cid;load('course',function(){return rpc('att334_course',{p_cid:cid,p_term:t})});var d=A.course;
 var h='<p><button class="btn" onclick="V51.h.back334(\'list\')">'+L('→ المقررات','→ Courses')+'</button></p>';
 if(!d)return h+'<p>'+L('جارٍ التحميل…','Loading…')+'</p>';if(d.err)return h+'<p class="msg er">'+e0(d.err)+'</p>';
 var today=(W.makkahToday?makkahToday():new Date().toISOString().slice(0,10));
 h+='<div class="box"><h3>'+L('المحاضرات','Lectures')+'</h3>'+rules(d.cfg)+'<p><button class="btn" onclick="V51.h.add334()">'+L('إضافة محاضرة','Add a lecture')+'</button></p><div class="t323"><table class="tb"><tr><th>'+L('اليوم والتاريخ','Day and date')+'</th><th>'+L('الوقت','Time')+'</th><th>'+L('النمط','Mode')+'</th><th>'+L('الحالة','Status')+'</th><th>'+L('الغياب','Absent')+'</th><th></th></tr>'+
  d.ses.map(function(s){var due=s.st==='sched'&&s.d<=today;return '<tr'+(s.st==='cancel'||s.st==='post'?' style="opacity:.6"':'')+'><td data-l="'+e0(L('التاريخ','Date'))+'">'+day(s.d)+(s.orig?'<br><small class="mu">'+e0(s.orig==='extra'?L('إضافية','Extra'):L('بديلة','Replacement'))+'</small>':'')+'</td><td data-l="'+e0(L('الوقت','Time'))+'"><span dir="ltr">'+e0(s.from)+(s.to?'–'+e0(s.to):'')+'</span></td><td data-l="'+e0(L('النمط','Mode'))+'">'+e0(L(MD[s.mode][0],MD[s.mode][1]))+'</td><td data-l="'+e0(L('الحالة','Status'))+'">'+(due?'<b style="color:#b54708">'+L('لم تُحضَّر','Not taken')+'</b>':e0(L(SS[s.st][0],SS[s.st][1])))+(s.note?'<br><small class="mu">'+e0(s.note)+'</small>':'')+'</td><td data-l="'+e0(L('الغياب','Absent'))+'">'+(s.st==='held'?s.abs:'—')+'</td><td><button class="btn" onclick="V51.h.ses334(\''+e0(s.id)+'\')">'+(s.d<=today&&(s.st==='sched'||s.st==='held')?L('التحضير','Take attendance'):L('إدارة','Manage'))+'</button></td></tr>'}).join('')+'</table></div></div>';
 h+='<div class="box"><h3>'+L('الطلاب','Students')+'</h3><div class="t323"><table class="tb"><tr><th>'+L('الطالب','Student')+'</th><th>'+L('حاضر','Present')+'</th><th>'+L('غائب','Absent')+'</th><th>'+L('بعذر','Excused')+'</th><th>'+L('الغياب بلا عذر','Unexcused')+'</th><th>'+L('مع الأعذار','With excuses')+'</th><th>'+L('الوضع','Status')+'</th>'+(central()?'<th></th>':'')+'</tr>'+
  d.stu.map(function(x){var s=x.s||{};return '<tr><td data-l="'+e0(L('الطالب','Student'))+'">'+e0(L(x.name,x.nameEn||x.name))+' <small dir="ltr" class="mu">'+e0(x.sid)+'</small></td><td data-l="'+e0(L('حاضر','Present'))+'">'+s.present+'</td><td data-l="'+e0(L('غائب','Absent'))+'">'+s.absent+'</td><td data-l="'+e0(L('بعذر','Excused'))+'">'+s.excused+'</td><td data-l="'+e0(L('بلا عذر','Unexcused'))+'">'+pct(s.pctAbs)+'</td><td data-l="'+e0(L('مع الأعذار','With excuses'))+'">'+pct(s.pctAll)+'</td><td data-l="'+e0(L('الوضع','Status'))+'">'+badge(s)+(s.exc?'<br><small class="mu">'+L('استثناء حتى ','Exception up to ')+pct(s.cap)+'</small>':'')+'</td>'+(central()?'<td><button class="btn" onclick="V51.h.exc334(\''+e0(x.sid)+'\',\''+e0(A.cid)+'\')">'+L('استثناء بعذر','Excuse exception')+'</button></td>':'')+'</tr>'}).join('')+'</table></div></div>';
 return h}
H.add334=async function(){var d=prompt(L('تاريخ المحاضرة الإضافية (YYYY-MM-DD):','Extra lecture date (YYYY-MM-DD):'));if(!d)return;var f=prompt(L('من الساعة (مثل 08:00):','From (e.g. 08:00):'),'08:00')||'';var t=prompt(L('إلى الساعة:','To:'),'09:00')||'';var m=prompt(L('النمط: in حضورية، rec مسجلة، online مباشرة','Mode: in, rec, online'),'in')||'in';
 try{var r=await rpc('att334_add',{p_cid:A.cid,p_term:curT(),p:{d:d,from:f,to:t,mode:m}});if(r&&r.error)alert(r.error)}catch(e){alert(String(e.message||e))}reset();re()};
H.exc334=async function(sid,cid){var why=prompt(L('سبب الاستثناء (عذر مقبول موثّق):','Reason (documented accepted excuse):'));if(!why)return;var cap=prompt(L('حد الغياب المسموح لهذا الطالب ٪ (الحد الأقصى ٥٠):','Allowed absence % for this student (max 50):'),'50');
 try{var r=await rpc('att334_admin',{p_act:'exc',p:{sid:sid,cid:cid,term:curT(),reason:why,cap:+cap||50}});if(r&&r.error)alert(r.error)}catch(e){alert(String(e.message||e))}reset();re()};

/* ----- المحاضرة: التحضير وحالتها ----- */
function sesView(){load('ses',function(){return rpc('att334_session',{p_id:A.sid})});var d=A.ses;
 var h='<p><button class="btn" onclick="V51.h.back334(\'course\')">'+L('→ المحاضرات','→ Lectures')+'</button></p>';
 if(!d)return h+'<p>'+L('جارٍ التحميل…','Loading…')+'</p>';if(d.err)return h+'<p class="msg er">'+e0(d.err)+'</p>';
 var s=d.ses,today=(W.makkahToday?makkahToday():new Date().toISOString().slice(0,10)),can=s.d<=today&&(s.st==='sched'||s.st==='held');
 h+='<div class="box"><h3>'+day(s.d)+' · <span dir="ltr">'+e0(s.t_from)+(s.t_to?'–'+e0(s.t_to):'')+'</span></h3><p>'+L('الحالة: ','Status: ')+'<b>'+e0(L(SS[s.st][0],SS[s.st][1]))+'</b> · '+L('النمط: ','Mode: ')+'<select onchange="V51.h.sst334(\'mode\',this.value)">'+Object.keys(MD).map(function(k){return '<option value="'+k+'"'+(k===s.mode?' selected':'')+'>'+e0(L(MD[k][0],MD[k][1]))+'</option>'}).join('')+'</select></p>'+(s.note?'<p class="mu">'+e0(s.note)+'</p>':'')+
  '<p>'+(s.st==='cancel'||s.st==='post'?'<button class="btn" onclick="V51.h.sst334(\'restore\')">'+L('إرجاع المحاضرة','Restore lecture')+'</button>':'<button class="btn" onclick="V51.h.sst334(\'cancel\')">'+L('إلغاء المحاضرة (لا تُحتسب)','Cancel lecture (not counted)')+'</button> <button class="btn" onclick="V51.h.sst334(\'post\')">'+L('تأجيل إلى موعد بديل','Postpone to another time')+'</button>')+'</p></div>';
 if(!can)return h+'<p class="mu">'+(s.d>today?L('يتاح التحضير يوم المحاضرة.','Attendance opens on the lecture day.'):L('لا تحضير لمحاضرة ملغاة أو مؤجلة.','No attendance for a cancelled or postponed lecture.'))+'</p>';
 h+='<div class="box"><h3>'+L('التحضير','Attendance')+'</h3>'+(s.mode==='rec'?'<p class="mu">'+L('محاضرة مسجلة: يؤكد الطالب مشاهدتها من صفحته خلال المهلة، ويمكنك التعديل هنا.','Recorded lecture: students confirm watching from their page within the window; you can adjust here.')+'</p>':'')+
  '<p><button class="btn" onclick="V51.h.all334(\'present\')">'+L('الكل حاضر','All present')+'</button> <button class="btn" onclick="V51.h.all334(\'\')">'+L('مسح التحضير','Clear')+'</button></p><form onsubmit="return V51.h.save334(this)"><div class="t323"><table class="tb"><tr><th>'+L('الطالب','Student')+'</th><th>'+L('الحالة','Status')+'</th></tr>'+
  d.stu.map(function(x){return '<tr><td data-l="'+e0(L('الطالب','Student'))+'">'+e0(L(x.name,x.nameEn||x.name))+(x.src==='self'?' <small class="mu">('+L('أكّد المشاهدة','confirmed watching')+')</small>':'')+'</td><td data-l="'+e0(L('الحالة','Status'))+'"><select name="m_'+e0(x.sid)+'" data-sid="'+e0(x.sid)+'">'+MK.map(function(m){return '<option value="'+m[0]+'"'+((x.st||'')===m[0]?' selected':'')+'>'+e0(L(m[1],m[2]))+'</option>'}).join('')+'</select></td></tr>'}).join('')+'</table></div><p><button class="btn">'+L('حفظ التحضير','Save attendance')+'</button></p></form></div>';
 return h}
H.all334=function(v){[].forEach.call(document.querySelectorAll('select[data-sid]'),function(s){s.value=v})};
H.save334=function(f){var m=[].map.call(f.querySelectorAll('select[data-sid]'),function(s){return {sid:s.dataset.sid,st:s.value}});var b=f.querySelector('button');if(b)b.disabled=true;
 rpc('att334_mark_set',{p_ses:A.sid,p_marks:m}).then(function(r){if(r&&r.error)alert(r.error);else{try{toast(L('حُفظ التحضير.','Attendance saved.'))}catch(e){}}A.v='course';reset();re()}).catch(function(e){alert(String(e.message||e));if(b)b.disabled=false});return false};
H.sst334=async function(a,v){var p={act:a};
 if(a==='cancel'){var n=prompt(L('سبب الإلغاء (اختياري):','Reason (optional):'),'');if(n===null)return;p.note=n}
 if(a==='post'){var d=prompt(L('الموعد البديل (YYYY-MM-DD):','Replacement date (YYYY-MM-DD):'));if(!d)return;p.d=d;p.from=prompt(L('من الساعة:','From:'),A.ses&&A.ses.ses.t_from||'')||'';p.to=prompt(L('إلى الساعة:','To:'),A.ses&&A.ses.ses.t_to||'')||'';p.note=prompt(L('سبب التأجيل (اختياري):','Reason (optional):'),'')||''}
 if(a==='mode')p.mode=v;
 try{var r=await rpc('att334_ses_set',{p_ses:A.sid,p:p});if(r&&r.error)alert(r.error)}catch(e){alert(String(e.message||e))}
 if(a==='post'||a==='cancel'){A.v='course'}reset();re()};

/* ----- الإدارة: المعرّضون للحرمان والإعدادات ----- */
function riskBox(){var t=curT();load('risk',function(){return rpc('att334_admin',{p_act:'risk',p:{term:t}})});var d=A.risk;
 if(!d||d.err)return '';
 return '<div class="box"><h3>'+L('المعرّضون للحرمان','Students at risk')+'</h3>'+(d.length?'<div class="t323"><table class="tb"><tr><th>'+L('الطالب','Student')+'</th><th>'+L('المقرر','Course')+'</th><th>'+L('بلا عذر','Unexcused')+'</th><th>'+L('مع الأعذار','With excuses')+'</th><th>'+L('الوضع','Status')+'</th><th></th></tr>'+d.map(function(x){return '<tr><td>'+e0(x.name)+' <small dir="ltr" class="mu">'+e0(x.sid)+'</small></td><td>'+e0(x.code)+' '+e0(x.course)+'</td><td>'+pct(x.s.pctAbs)+'</td><td>'+pct(x.s.pctAll)+'</td><td>'+badge(x.s)+'</td><td><button class="btn" onclick="V51.h.exc334(\''+e0(x.sid)+'\',\''+e0(x.cid)+'\')">'+L('استثناء بعذر','Excuse exception')+'</button></td></tr>'}).join('')+'</table></div>':'<p class="mu">'+L('لا أحد حالياً.','No one at the moment.')+'</p>')+'</div>'}
function cfgBox(){var c=(A.course&&A.course.cfg)||A.cfg||{w1:10,w2:20,ban:25,max:50};
 return '<details class="box"><summary><b>'+L('إعدادات الحضور والغياب','Attendance settings')+'</b></summary><form onsubmit="return V51.h.cfg334(this)"><p>'+[['w1','الإنذار الأول ٪','First warning %'],['w2','الإنذار الثاني ٪','Second warning %'],['ban','حد الحرمان بلا عذر ٪','Ban limit, unexcused %'],['max','الحد الأقصى مع الأعذار ٪ (لا يتجاوز ٥٠)','Maximum with excuses % (≤ 50)'],['selfDays','مهلة تأكيد مشاهدة المسجلة (أيام)','Days to confirm a recorded lecture']].map(function(x){return '<label>'+L(x[1],x[2])+' <input name="'+x[0]+'" type="number" min="0" max="50" style="width:5em" value="'+e0(c[x[0]]!=null?c[x[0]]:'')+'"></label> '}).join('')+'</p><p><button class="btn">'+L('حفظ','Save')+'</button></p></form></details>'}
H.cfg334=function(f){var p={};['w1','w2','ban','max','selfDays'].forEach(function(k){if(f[k].value!=='')p[k]=+f[k].value});rpc('att334_admin',{p_act:'cfg',p:p}).then(function(r){if(r&&r.error)alert(L('تحقق من القيم: حد الحرمان لا يزيد على الحد الأقصى، والحد الأقصى لا يزيد على ٥٠٪.','Check values: the ban limit cannot exceed the maximum, and the maximum cannot exceed 50%.'));else{A.cfg=r.cfg;try{toast(L('حُفظت الإعدادات.','Settings saved.'))}catch(e){}}}).catch(function(e){alert(String(e.message||e))});return false};

/* ----- الطالب ----- */
function stuView(){load('my',function(){return rpc('att334_my',{p_term:null,p_sid:V5.imp64&&V5.imp64.id?String(V5.imp64.id):null})});var d=A.my;
 var h='<div class="box"><h2>'+L('حضوري وغيابي','My attendance')+'</h2>';if(!d)return h+'<p>'+L('جارٍ التحميل…','Loading…')+'</p></div>';if(d.err)return h+'<p class="msg er">'+e0(d.err)+'</p></div>';
 h+=rules(d.cfg)+'</div>';if(!(d.courses||[]).length)return h+'<p class="mu">'+L('لا توجد محاضرات مسجلة لك في هذا الفصل بعد.','No lectures recorded for you this semester yet.')+'</p>';
 return h+d.courses.map(function(c){var s=c.s||{};return '<div class="box"><h3>'+e0(c.code)+' '+e0(L(c.name,c.nameEn||c.name))+' — '+badge(s)+'</h3><p>'+L('حاضر: ','Present: ')+s.present+' · '+L('غائب: ','Absent: ')+s.absent+' · '+L('بعذر/إجازة/مرض: ','Excused/leave/sick: ')+s.excused+' · '+L('من ','of ')+s.n+L(' محاضرة',' lectures')+'</p><p>'+L('غيابك بلا عذر: ','Unexcused absence: ')+pct(s.pctAbs)+L(' (الحد ',' (limit ')+pct(s.cap)+') · '+L('مع الأعذار: ','With excuses: ')+pct(s.pctAll)+L(' (الحد الأقصى ',' (maximum ')+pct(s.max)+')</p>'+
  '<details><summary>'+L('المحاضرات','Lectures')+'</summary><div class="t323"><table class="tb">'+(c.ses||[]).map(function(x){return '<tr><td>'+day(x.d)+' <span dir="ltr">'+e0(x.from)+'</span></td><td>'+e0(L(MD[x.mode][0],MD[x.mode][1]))+'</td><td>'+(x.st==='cancel'||x.st==='post'?e0(L(SS[x.st][0],SS[x.st][1])):x.self?'<button class="btn" onclick="V51.h.w334(\''+e0(x.id)+'\')">'+L('شاهدتُ المحاضرة','I watched it')+'</button>':x.st==='held'||x.m?e0(mk(x.m)):e0(L(SS[x.st][0],SS[x.st][1])))+'</td></tr>'}).join('')+'</table></div></details></div>'}).join('')}
H.w334=function(id){rpc('att334_watch',{p_ses:id}).then(function(r){if(r&&r.error)alert(L('انتهت مهلة التأكيد أو لا يمكن تأكيدها.','The confirmation window has passed or it cannot be confirmed.'));reset();re()}).catch(function(e){alert(String(e.message||e))})};

/* ----- الصفحة والروابط ----- */
function page(){var m=who();if(!m)return '<div class="box"><p>'+L('سجّل الدخول أولاً.','Please sign in first.')+'</p><p><a class="btn" href="#/login">'+L('الدخول','Sign in')+'</a></p></div>';
 try{if(m.r==='student')return stuView();if(m.r==='faculty'||central())return A.v==='ses'?sesView():A.v==='course'?courseView():listView()}catch(e){return '<p class="msg er">'+e0(e.message||e)+'</p>'}
 return '<p class="mu">'+L('هذه الصفحة للطلاب وأعضاء هيئة التدريس والإدارة.','This page is for students, faculty and the administration.')+'</p>'}
if(typeof V!=='undefined'&&V)V.att=page;
W.P334F={page:page};
W.box334=function(){try{var m=who();if(!m||(m.r!=='student'&&m.r!=='faculty'))return '';if(m.r==='student'&&!V5.imp64){var s0=(S.students||[]).find(function(x){return String(x.id)===String(m.id)});if(s0&&/(متخرج|خريج|graduat)/i.test(String(s0.status||'')))return ''}return '<div class="box p334l" style="border-inline-start:4px solid #1a7f37"><b>'+L('الحضور والغياب','Attendance')+'</b> — '+(m.r==='student'?L('اطّلع على حضورك ونسب غيابك وأكّد مشاهدة المحاضرات المسجلة.','See your attendance and absence rates and confirm recorded lectures.'):L('حضّر طلابك، وألغِ المحاضرة أو أجّلها.','Take attendance, cancel or postpone lectures.'))+' <a class="btn" href="#/att">'+L('فتح','Open')+'</a></div>'}catch(e){return ''}};
try{if(V5.core&&V5.core.V51TABS&&!V5.core.V51TABS.some(function(x){return x[0]==='v334a'}))V5.core.V51TABS.push(['v334a','الحضور والغياب','Attendance',function(){return '<p><a class="btn" href="#/att">'+L('فتح صفحة الحضور والغياب','Open the attendance page')+'</a></p>'}])}catch(e){}
}catch(e){try{console.warn('p334',e)}catch(_){}}})();
