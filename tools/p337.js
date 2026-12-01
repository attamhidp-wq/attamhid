/* =====================================================================
   v337 — الجدول الدراسي وإفادة مواعيد الاختبارات (PDF) لكل طالب ولكل عضو هيئة تدريس:
   - يُبنى عند التنزيل من البيانات الحالية (المقررات المسجلة، المواعيد، الأساتذة، الروابط)، فيتحدّث تلقائياً.
   - تصميم خطاب القبول نفسه (الترويسة والتذييل)، دون شعار مائي، والتوقيع باسم «قسم القبول والتسجيل».
   - الاختبار النهائي لكل مقرر في يوم محاضرته ووقتها خلال الأسبوع الأول من فترة الاختبارات في التقويم.
   - الرمز للدخول إلى الخدمات الذاتية (لا للتحقق).
   لا بيانات شخصية في الشيفرة.
   ===================================================================== */
(function(){try{
var W=window,V5=W.V51||{};
var e0=function(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var AD=function(x){return String(x==null?'':x).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})};
var L=function(a,e){try{return V5.L?V5.L(a,e):a}catch(x){return a}};
var DAYA=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];
var who=function(){return typeof me!=='undefined'&&me?me:null};
var prog=function(id){try{return V5.prog(+id||id)}catch(e){return null}};
var termOf=function(id){try{return V5.termById61(id)}catch(e){return null}};
var hj=function(g){try{var h=V5.hijri61(g);if(h&&typeof h==='object')h=h.d+'/'+h.m+'/'+h.y;return String(h||'')}catch(e){return ''}};
var dmy=function(g){var p=String(g).slice(0,10).split('-');return p[2]+'/'+p[1]+'/'+p[0]};
var today=function(){return W.makkahToday?makkahToday():new Date().toISOString().slice(0,10)};
var slotsOf=function(c){if(Array.isArray(c.slots)&&c.slots.length)return c.slots;return c.day!=null&&!isNaN(c.day)&&(c.from||c.to)?[{day:+c.day,from:c.from,to:c.to,room:c.room}]:[]};
var dayOrd=function(d){return (+d+6)%7};/* الأحد أولاً */
var facOf=function(c){var F=(typeof S!=='undefined'&&S.faculty)||[];var n=F.filter(function(f){return f&&f.active!==false&&((f.teach||[]).concat(f.courses||[]).map(String).indexOf(String(c.id))>-1||String(c.teacher||'')===String(f.id))}).map(function(f){return f.name});return n.join('، ')||c.ins64||''};
var termName=function(t){try{var n=V5.termNames61(t);var ord=t.n==1?'الأول':t.n==2?'الثاني':'الثالث';return 'الفصل الدراسي '+ord+' '+AD(n.hy||'')+'هـ'+(n.gy?' ('+AD(n.gy)+'م)':'')}catch(e){return t.id}};
var finals=function(t){var ev=(t&&t.events||[]).filter(function(e){return e.cat==='exam'&&/النهائي/.test(e.ar||'')});if(!ev.length)ev=(t&&t.events||[]).filter(function(e){return e.cat==='exam'});return ev.length?{start:ev[0].start,end:ev[ev.length-1].end}:null};
var examDate=function(fx,day){var d=new Date(fx.start+'T12:00:00');for(var i=0;i<7;i++){if((d.getDay()+1)%7===+day)return d.toISOString().slice(0,10);d.setDate(d.getDate()+1)}return fx.start};

/* ----- البيانات ----- */
function ctxStudent(){var m=who();if(!m||m.r!=='student')return null;var s=((typeof S!=='undefined'&&S.students)||[]).find(function(x){return String(x.id)===String(m.id)});if(!s)return null;
 var term=s.regTerm64||'',t=termOf(term),P=prog(s.prog);if(!t||!P)return {kind:'stu',s:s,id:s.id,name:s.name,nameEn:s.nameEn,sex:s.sex,P:P,t:t,term:term,pub:false,C:[],lvl:s.lvl,err:'term'};
 var pub=((P.sched64||{})[term])!==0,reg=(s.reg||[]).map(String),C=(P.coursesAll||P.courses||[]).filter(function(c){return c&&!c.deleted&&reg.indexOf(String(c.id))>-1});
 return {kind:'stu',s:s,id:s.id,name:s.name,nameEn:s.nameEn,sex:s.sex,P:P,t:t,term:term,pub:pub,C:C,lvl:s.lvl}}
function ctxFaculty(){var m=who();if(!m||m.r!=='faculty')return null;var f=((typeof S!=='undefined'&&S.faculty)||[]).find(function(x){return String(x.id)===String(m.id)});if(!f)return null;
 var t=null;try{t=V5.curTerm61()}catch(e){}var P=prog(1000);if(!t||!P)return {f:f,err:'term'};
 var ids=(f.teach||[]).concat(f.courses||[]).map(String),C=(P.coursesAll||P.courses||[]).filter(function(c){return c&&!c.deleted&&(ids.indexOf(String(c.id))>-1||String(c.teacher||'')===String(f.id))&&slotsOf(c).length});
 return {kind:'fac',f:f,id:f.id,name:f.name,nameEn:f.nameEn,sex:f.sex,P:P,t:t,term:t.id,pub:((P.sched64||{})[t.id])!==0,C:C,role:f.role}}
var LVN=['','الأول','الثاني','الثالث','الرابع'];
function levelsDone(x){if(!x||x.kind!=='stu'||!x.s||!x.P)return [];var gr=x.s.gr||{},all=(x.P.coursesAll||x.P.courses||[]).filter(function(c){return c&&!c.deleted}),out=[];
 var pass=function(c){var g=gr[c.id];return !!(g&&g.ok&&(g.fin||g.rel))};
 for(var L=1;L<=4;L++){var by={};all.filter(function(c){return +c.term===L}).forEach(function(c){var k=c.plan||'2023';(by[k]=by[k]||[]).push(c)});
  var hit=Object.keys(by).map(function(k){return by[k]}).filter(function(C){return C.length&&C.every(pass)});if(hit.length)out.push({L:L,C:hit[0]})}return out}
function rowsOf(x){var R=[];x.C.forEach(function(c){slotsOf(c).forEach(function(s){R.push({c:c,s:s})})});R.sort(function(a,b){return dayOrd(a.s.day)-dayOrd(b.s.day)||String(a.s.from).localeCompare(String(b.s.from))});return R}

/* ----- الوثيقة: قالب خطاب القبول ثم تعديل محتواه ----- */
async function shell(x,num){var c={type:'acc',id:'D337',rec:num,sid:String(x.id),uid:String(x.id),name:x.name||'',nameEn:x.nameEn||'',sex:x.sex||'',prog:x.P.id,progName:x.P.name||'',date:today(),lang:'ar',adm_term:x.term,from:x.t?x.t.start:''};
 var h=certHTML(c);if(h&&h.then)h=await h;return h}
function fill(h,x,kind,num){var box=document.createElement('div');box.innerHTML=h;var root=box.querySelector('.tmp');if(!root)throw new Error('template');
 var findTxt=function(sel,re){return [].slice.call(root.querySelectorAll(sel)).find(function(e){return re.test(e.textContent.trim())})};
 var tt=kind==='tt',stu=x.kind==='stu',R=rowsOf(x),fx=finals(x.t);
 [].slice.call(root.querySelectorAll(':scope > img')).forEach(function(i){i.remove()});
 var nm=findTxt('div',/^الرقم/);if(nm){var b=nm.querySelector('bdi');if(b)b.innerHTML=e0(num)}
 var at=findTxt('div',/^المرفقات/);if(at)at.remove();
 var dt=findTxt('div',/^التاريخ/);if(dt){var bs=dt.querySelectorAll('bdi');if(bs[0])bs[0].innerHTML=AD(hj(today()));if(bs[1])bs[1].innerHTML=AD(dmy(today()))}
 var lv=kind==='lv',LV=lv?x.lv:null;var tl=findTxt('span',/^خطاب قبول$/);if(tl)tl.textContent=lv?'إفادة إتمام المستوى '+LVN[LV.L]:tt?'الجدول الدراسي':'إفادة مواعيد الاختبارات النهائية';
 var TN=x.t?termName(x.t):'';
 var sj=findTxt('p',/^الموضوع:/);if(sj)sj.innerHTML='<b>الموضوع:</b> '+(lv?'إتمام المستوى '+LVN[LV.L]+' بنجاح':(tt?'الجدول الدراسي ':'مواعيد الاختبارات النهائية ')+e0(TN.replace(/^الفصل/,'للفصل')));
 var dr=findTxt('p',/^(عزيز|المكرم|سعادة)/);if(dr&&!stu)dr.innerHTML='<b>المكرم/ '+e0(x.name)+'</b>';
 var keys=[].slice.call(root.querySelectorAll('b')).filter(function(b){return b.nextElementSibling&&b.nextElementSibling.textContent.trim()===':'});
 var kv=stu?[['الاسم',e0(x.name)],['الرقم الأكاديمي',AD(x.id)],['البرنامج',e0(x.P.name||'')],['المستوى',lv?'المستوى '+LVN[LV.L]:x.lvl?'المستوى '+(['','الأول','الثاني','الثالث','الرابع'][+x.lvl]||AD(x.lvl)):'—'],[lv?'الساعات المعتمدة':'الفصل الدراسي',lv?AD(LV.C.reduce(function(a,c){return a+(+c.hrs||0)},0))+' ساعة':e0(TN.replace(/^الفصل الدراسي /,''))],[lv?'نمط الدراسة':tt?'نمط الدراسة':'فترة الاختبارات',(lv||tt)?'انتظام — مسائي بتوقيت مكة المكرمة':(fx?'من '+AD(dmy(fx.start))+'م إلى '+AD(dmy(fx.end))+'م':'—')]]
  :[['الاسم',e0(x.name)],['الرقم الوظيفي',AD(x.id)],['البرنامج',e0(x.P.name||'')],['الصفة',e0(x.role||'عضو هيئة التدريس')],['الفصل الدراسي',e0(TN.replace(/^الفصل الدراسي /,''))],[tt?'نمط الدراسة':'فترة الاختبارات',tt?'انتظام — مسائي بتوقيت مكة المكرمة':(fx?'من '+AD(dmy(fx.start))+'م إلى '+AD(dmy(fx.end))+'م':'—')]];
 if(keys[0]){var cell='padding:2px 6px;font-size:13.5px;line-height:1.55;border:0;border-bottom:1px solid #e3e8ef;text-align:start;height:auto;white-space:normal;overflow:visible;background:#fff';keys[0].parentNode.parentNode.outerHTML='<table style="width:100%;border-collapse:collapse;margin:2px 0 4px;background:#fff;table-layout:auto">'+[0,2,4].map(function(i){return '<tr>'+[kv[i],kv[i+1]].map(function(y){return '<td style="'+cell+';width:16%"><b>'+y[0]+'</b></td><td style="'+cell+'">: '+y[1]+'</td>'}).join('')+'</tr>'}).join('')+'</table>'}
 var intro=findTxt('p',/^يسرّ معهد التمهيد/)||findTxt('p',/^تفيد/);var body=intro&&intro.parentNode;var n=intro;while(n){var nx=n.nextElementSibling;n.remove();n=nx}
 if(!body){var hl=findTxt('p',/^السلام عليكم/);body=hl&&hl.parentNode}
 var th='padding:2px 5px;border:1px solid #9fb6d4;background:#eef3fb;color:#14284B;font-size:12.5px;line-height:1.5;text-align:start;height:auto;white-space:normal;overflow:visible',td='padding:2px 5px;border:1px solid #9fb6d4;font-size:12.5px;line-height:1.5;text-align:start;height:auto;white-space:normal;overflow:visible;background:#fff';
 var cn=function(c){return AD(c.name||'')},link=function(r){var u=r.s.room||r.c.room||'';return /^https?:\/\//i.test(u)?'في البوابة':'يُضاف لاحقاً'};
 var out;
 if(lv){var gr=x.s.gr||{};out='<p style="font-size:14px;margin:4px 0">تفيد إدارة معهد التمهيد بأن '+(/أنث|female|^f$/i.test(String(x.sex||''))?'الطالبة':'الطالب')+' المذكور'+(/أنث|female|^f$/i.test(String(x.sex||''))?'ة':'')+' أعلاه قد أتمّ'+(/أنث|female|^f$/i.test(String(x.sex||''))?'ت':'')+' بنجاح جميع مقررات المستوى '+LVN[LV.L]+' في '+e0(x.P.name||'')+'، على النحو الآتي:</p><table style="width:100%;border-collapse:collapse;margin:6px 0 10px;background:#fff;table-layout:auto"><tr><th style="'+th+'">م</th><th style="'+th+'">رمز المقرر</th><th style="'+th+'">المقرر</th><th style="'+th+'">الساعات</th><th style="'+th+'">الدرجة</th><th style="'+th+'">التقدير</th></tr>'+
   LV.C.map(function(c,i){var g=gr[c.id]||{};return '<tr><td style="'+td+';text-align:center">'+AD(i+1)+'</td><td style="'+td+'">'+AD(c.code||'')+'</td><td style="'+td+'">'+e0(cn(c))+'</td><td style="'+td+';text-align:center">'+AD(c.hrs||'')+'</td><td style="'+td+';text-align:center">'+AD(g.score!=null?g.score:'—')+'</td><td style="'+td+'">'+e0(g.gl||'')+'</td></tr>'}).join('')+'</table><p style="font-size:13px;margin:2px 0">وقد أُعطيت هذه الإفادة بناءً على طلب'+(/أنث|female|^f$/i.test(String(x.sex||''))?'ها':'ه')+'، دون أدنى مسؤولية على المعهد تجاه الغير.</p>'}
 else if(tt){out='<p style="font-size:14px;margin:4px 0">تفيد إدارة معهد التمهيد بأن '+(stu?'جدولك الدراسي':'جدول محاضراتك')+' للفصل المذكور أعلاه على النحو الآتي:</p><table style="width:100%;border-collapse:collapse;margin:6px 0 10px;background:#fff;table-layout:auto"><tr><th style="'+th+'">اليوم</th><th style="'+th+'">الوقت</th><th style="'+th+'">رمز المقرر</th><th style="'+th+'">المقرر</th>'+(stu?'<th style="'+th+'">عضو هيئة التدريس</th>':'<th style="'+th+'">المستوى</th>')+'<th style="'+th+'">رابط المحاضرة</th></tr>'+
   R.map(function(r){return '<tr><td style="'+td+'">'+DAYA[r.s.day]+'</td><td style="'+td+';white-space:nowrap">'+AD(r.s.from)+' – '+AD(r.s.to)+'</td><td style="'+td+'">'+AD(r.c.code||'')+'</td><td style="'+td+'">'+e0(cn(r.c))+'</td><td style="'+td+'">'+(stu?e0(facOf(r.c)||'يُحدَّد لاحقاً'):'المستوى '+(['','الأول','الثاني','الثالث','الرابع'][+r.c.term]||AD(r.c.term)))+'</td><td style="'+td+'">'+link(r)+'</td></tr>'}).join('')+'</table>'+
   '<p style="font-size:13px;margin:2px 0"><b>ملاحظات:</b></p><ol style="font-size:12.5px;margin:0 0 4px;padding-inline-start:20px;line-height:1.6;list-style-type:arabic-indic;max-width:62%"><li>المواعيد بتوقيت مكة المكرمة.</li><li>الروابط'+(stu?' وأسماء الأساتذة':'')+' في بوابتك، ويتحدّث الجدول فيها تلقائياً.</li>'+(stu?'<li>الحضور إلزامي؛ ويُحرم من الاختبار النهائي من تجاوز غيابه بلا عذر ٢٥٪، أو مع الأعذار ٥٠٪.</li>':'<li>يُرجى تحضير الطلاب في كل محاضرة من صفحة الحضور والغياب.</li>')+'</ol>'}
 else{out='<p style="font-size:14px;margin:4px 0">تفيد إدارة معهد التمهيد بأن مواعيد '+(stu?'اختباراتك النهائية':'الاختبارات النهائية لمقرراتك')+' للفصل المذكور أعلاه على النحو الآتي:</p><table style="width:100%;border-collapse:collapse;margin:6px 0 10px;background:#fff;table-layout:auto"><tr><th style="'+th+'">م</th><th style="'+th+'">رمز المقرر</th><th style="'+th+'">المقرر</th><th style="'+th+'">اليوم</th><th style="'+th+'">التاريخ</th><th style="'+th+'">الوقت</th></tr>'+
   R.map(function(r,i){var d=fx?examDate(fx,r.s.day):'';return '<tr><td style="'+td+';text-align:center">'+AD(i+1)+'</td><td style="'+td+'">'+AD(r.c.code||'')+'</td><td style="'+td+'">'+e0(cn(r.c))+'</td><td style="'+td+'">'+DAYA[r.s.day]+'</td><td style="'+td+';white-space:nowrap">'+(d?AD(hj(d))+'هـ — '+AD(dmy(d))+'م':'—')+'</td><td style="'+td+';white-space:nowrap">'+AD(r.s.from)+' – '+AD(r.s.to)+'</td></tr>'}).join('')+'</table>'+
   '<p style="font-size:13px;margin:2px 0"><b>ملاحظات:</b></p><ol style="font-size:12.5px;margin:0 0 4px;padding-inline-start:20px;line-height:1.6;list-style-type:arabic-indic;max-width:62%"><li>تُعقد الاختبارات في يوم المحاضرة ووقتها خلال فترة الاختبارات.</li>'+(stu?'<li>يُحرم من الاختبار من تجاوز غيابه الحد المسموح به في المقرر.</li><li>ادخل قبل الموعد بعشر دقائق، وتأكد من اتصال الإنترنت.</li>':'<li>يُرجى رصد الدرجات في البوابة بعد كل اختبار.</li>')+'</ol>'}
 if(body){var w=document.createElement('div');w.innerHTML=out+'<p style="font-size:14px;margin:2px 0">والله ولي التوفيق،،،</p>';while(w.firstChild)body.appendChild(w.firstChild)}
 var sgs=[].slice.call(root.querySelectorAll('div')).filter(function(d){return !d.children.length&&/^(رئيس المعهد|المدير العام|المدير التنفيذي|عميد|مدير)/.test(d.textContent.trim())});sgs.forEach(function(sg,i){var blk=sg.parentNode;if(i){blk.remove();return}sg.textContent='قسم القبول والتسجيل';sg.style.fontWeight='700';sg.style.fontSize='18px';[].slice.call(blk.children).forEach(function(ch){if(ch!==sg)ch.remove()})});
 var cc=findTxt('b',/^صورة مع التحية/);if(cc)cc.parentNode.innerHTML='';
 var vb=findTxt('b',/^للتحقق يرجى مسح الرمز/);if(vb){var q=vb;while(q.parentNode&&q.parentNode!==root)q=q.parentNode;var url=stu?'https://attamhid.com/student-services/':'https://attamhid.com/faculty-services/',qi='';try{qi=qr(url)}catch(e){}
  q.innerHTML=(qi?'<img src="'+qi+'" alt="" style="width:58px;height:58px;flex:none">':'')+'<div><b>للدخول إلى «'+(stu?'الخدمات الذاتية للطلاب والطالبات':'الخدمات الذاتية لأعضاء هيئة التدريس')+'» امسح الرمز</b><br>أو ادخل إلى: <b dir="ltr">attamhid.com/'+(stu?'student-services':'faculty-services')+'</b></div>';q.style.display='flex';q.style.alignItems='center';q.style.gap='12px'}
 return box.innerHTML}
async function build(kind,lvn){var x=ctxStudent()||ctxFaculty();if(!x||(x.err&&kind!=='lv'))throw new Error('nodata');if(kind==='lv'){x.lv=levelsDone(x).find(function(l){return l.L===+lvn});if(!x.lv)throw new Error('nolevel')}var num=(kind==='tt'?'TT':kind==='lv'?'LV'+lvn:'EX')+'-'+x.id+(kind==='lv'?'':'-'+String(x.term||'').replace(/\D/g,''));
 return fill(await shell(x,num),x,kind,num)}
async function download(kind,btn,lvn){var o=btn&&btn.textContent;try{if(btn){btn.disabled=true;btn.textContent=L('جارٍ الإعداد…','Preparing…')}
  var x=ctxStudent()||ctxFaculty(),h=await build(kind,lvn),b=await mkBlob(h,'pdf');var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=(kind==='tt'?'الجدول-الدراسي-':kind==='lv'?'إفادة-إتمام-المستوى-'+lvn+'-':'إفادة-مواعيد-الاختبارات-')+x.id+'.pdf';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},4000)}
 catch(e){alert(L('تعذّر إعداد الملف، حاول مرة أخرى.','Could not prepare the file; please try again.'))}finally{if(btn){btn.disabled=false;btn.textContent=o}}}
W.DOC337={build:build,download:download,ctx:function(){return ctxStudent()||ctxFaculty()}};
(V5.h=V5.h||{}).dl337=function(k,b,l){download(k,b,l)};

/* ----- صندوق التنزيل في بوابتي الطالب والأستاذ ----- */
W.box337=function(){try{var x=ctxStudent()||ctxFaculty();if(!x)return '';var ok=!x.err&&x.pub&&x.C.length&&rowsOf(x).length,LD=x.P?levelsDone(x):[],lvb=LD.length?'<p>'+LD.map(function(l){return '<button class="btn s" onclick="V51.h.dl337(\'lv\',this,'+l.L+')">'+L('إفادة إتمام المستوى ','Level completion statement ')+AD(l.L)+' (PDF)</button>'}).join(' ')+'</p>':'';if(x.err&&!LD.length)return '';return '<div class="box p337" style="border-inline-start:4px solid #1f5fa8"><b>'+L('الجدول الدراسي ومواعيد الاختبارات','Timetable and exam dates')+'</b> — '+(ok?L('يُنشأ من بياناتك الحالية ويتحدّث تلقائياً.','Generated from your current data and updated automatically.')+'<p><button class="btn" onclick="V51.h.dl337(\'tt\',this)">'+L('تنزيل الجدول الدراسي (PDF)','Download timetable (PDF)')+'</button> <button class="btn" onclick="V51.h.dl337(\'ex\',this)">'+L('تنزيل إفادة مواعيد الاختبارات (PDF)','Download exam dates (PDF)')+'</button></p>':'<span class="mu">'+(x.kind==='stu'&&!x.C.length?L('يتاح بعد تسجيل مقرراتك.','Available after your courses are registered.'):L('سيُعلن الجدول قريباً.','The timetable will be announced soon.'))+'</span>')+lvb+'</div>'}catch(e){return ''}};
}catch(e){try{console.warn('p337',e)}catch(_){}}})();
