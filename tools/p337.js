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

/* ----- كشف الدرجات الفصلي ----- */
var SC0={grades:[[4.5,'ممتاز'],[3.75,'جيد جداً'],[2.75,'جيد'],[2,'مقبول'],[0,'راسب']]};
var gpaWord=function(g){var S5=(typeof S!=='undefined'&&S.v51&&S.v51.scale)||SC0;var r=(S5.grades||SC0.grades).slice().sort(function(a,b){return b[0]-a[0]}).find(function(z){return +g>=+z[0]});return r?r[1]:''};
function trData(x,L){if(!x||x.kind!=='stu'||!x.s||!x.P)return null;var s=x.s,gr=s.gr||{},reg=(s.reg||[]).map(String);
 var all=(x.P.coursesAll||x.P.courses||[]).filter(function(c){return c&&!c.deleted});
 var mine=function(c){var g=gr[c.id];return reg.indexOf(String(c.id))>-1||(g&&(g.fin||g.rel))};
 var C=all.filter(function(c){return +c.term===+L&&mine(c)});
 /* عند تكرار المقرر في خطتين يُؤخذ ما له درجة */
 var seen={};C=C.filter(function(c){var k=String(c.code||c.id);if(seen[k]){if(gr[c.id]&&!gr[seen[k].id]){C[C.indexOf(seen[k])]=c;seen[k]=c}return false}seen[k]=c;return true});
 if(!C.length)return null;
 var agg=function(list){var H=0,Q=0,Rh=0,E=0,np=0,nr=list.length,pend=0;list.forEach(function(c){var g=gr[c.id],h=+c.hrs||0;Rh+=h;if(g&&(g.fin||g.rel)){if(!g.eq){H+=h;Q+=(+g.pts||0)*h}if(g.ok){E+=h;np++}}else pend++});return{n:nr,np:np,Rh:Rh,E:E,gpa:H?Q/H:null,pend:pend}};
 var cumC=[];for(var l=1;l<=+L;l++){var t=trData0(l);cumC=cumC.concat(t)}
 function trData0(l){var arr=all.filter(function(c){return +c.term===l&&mine(c)}),sn={};return arr.filter(function(c){var k=String(c.code||c.id);if(sn[k])return false;sn[k]=1;return true})}
 var pub=C.every(function(c){var g=gr[c.id];return g&&(g.fin||g.rel)});
 /* الفصل الذي رُصدت فيه الدرجات */
 var dts=C.map(function(c){var g=gr[c.id];return g&&g.date}).filter(Boolean).sort(),tn='';
 try{var d=dts[dts.length-1];if(d){var T=(V5.allTerms61?V5.allTerms61():[]).find(function(t){return t.start&&t.end&&t.start<=d&&d<=t.end})||(V5.allTerms61?V5.allTerms61():[]).filter(function(t){return t.start&&t.start<=d}).sort(function(a,b){return a.start<b.start?1:-1})[0];if(T)tn=termName(T)}}catch(e){}
 return {L:+L,C:C,sem:agg(C),cum:agg(cumC),pub:pub,tn:tn}}
function trLevels(x){var out=[];for(var L=1;L<=4;L++){var t=trData(x,L);if(t&&t.pub)out.push(t)}return out}
function rowsOf(x){var R=[];x.C.forEach(function(c){slotsOf(c).forEach(function(s){R.push({c:c,s:s})})});R.sort(function(a,b){return dayOrd(a.s.day)-dayOrd(b.s.day)||String(a.s.from).localeCompare(String(b.s.from))});return R}

/* ----- الوثيقة: قالب خطاب القبول ثم تعديل محتواه ----- */
async function shell(x,num){var c={type:'acc',id:'D337',rec:num,sid:String(x.id),uid:String(x.id),name:x.name||'',nameEn:x.nameEn||'',sex:x.sex||'',prog:x.P.id,progName:x.P.name||'',date:today(),lang:'ar',adm_term:x.term,from:x.t?x.t.start:''};
 var h=certHTML(c);if(h&&h.then)h=await h;return h}

function fillTr(root,box,x,num,findTxt){var T=x.tr,fem=/أنث|female|^f$/i.test(String(x.sex||''));
 var NV='#14284B',LB='#eef3fb',BR='#9fb6d4';
 var tl=findTxt('span',/^خطاب قبول$/);if(tl)tl.textContent='كشف الدرجات';
 var TN=T.tn||'';
 var sj=findTxt('p',/^الموضوع:/);if(sj)sj.remove();
 var a=findTxt('p',/^(عزيز|المكرم|سعادة)/);if(a)a.remove();var b0=findTxt('p',/^السلام عليكم/);if(b0)b0.remove();
 var nm=findTxt('div',/^الرقم/);if(nm){nm.firstChild&&nm.firstChild.nodeType===3?nm.firstChild.nodeValue='رقم الكشف':0;var lb=[].slice.call(nm.querySelectorAll('*')).find(function(e){return /^الرقم$/.test(e.textContent.trim())});if(lb)lb.textContent='رقم الكشف';var b=nm.querySelector('bdi');if(b)b.innerHTML=e0(num)}
 var dt=findTxt('div',/^التاريخ/);if(dt){var lb2=[].slice.call(dt.querySelectorAll('*')).find(function(e){return /^التاريخ$/.test(e.textContent.trim())});if(lb2)lb2.textContent='تاريخ الإصدار'}
 var keys=[].slice.call(root.querySelectorAll('b')).filter(function(b){return b.nextElementSibling&&b.nextElementSibling.textContent.trim()===':'});
 var semA=TN?TN.replace(/^الفصل الدراسي /,''):'—';
 var kv=[['اسم '+(fem?'الطالبة':'الطالب'),e0(x.name)],['الرقم الأكاديمي',AD(x.id)],['البرنامج',e0(x.P.name||'')],['المستوى','المستوى '+LVN[T.L]],['الفصل الدراسي',e0(semA)],['نظام الدراسة','انتظام']];
 var cl='padding:2px 6px;font-size:13.5px;line-height:1.55;border:0;border-bottom:1px solid #e3e8ef;text-align:start;height:auto;white-space:normal;overflow:visible;background:#fff';
 var info='<table style="width:100%;border-collapse:collapse;margin:44px 0 10px;background:#fff;table-layout:auto">'+[0,2,4].map(function(i){return '<tr>'+[kv[i],kv[i+1]].map(function(y){return '<td style="'+cl+';width:16%;white-space:nowrap"><b>'+y[0]+'</b></td><td style="'+cl+'">: '+y[1]+'</td>'}).join('')+'</tr>'}).join('')+'</table>';
 var th='padding:3px 5px;border:1px solid '+NV+';background:'+NV+';color:#fff;font-size:12.5px;font-weight:700;line-height:1.4;text-align:center;height:auto;white-space:nowrap;overflow:visible',td='padding:2px 5px;border:1px solid '+BR+';font-size:12.5px;line-height:1.45;text-align:center;height:auto;white-space:normal;overflow:visible';
 var gr=x.s.gr||{};var res=function(g){if(!g||!(g.fin||g.rel))return 'لم تُرصد';if(g.eq)return 'معادَل';return g.ok?'ناجح'+(fem?'ة':''):'راسب'+(fem?'ة':'')};
 var dec=function(v){return AD((+v).toFixed(2)).replace(/[.]/,'٫')};
 var crs='<table style="width:100%;border-collapse:collapse;margin:0 0 10px;table-layout:auto"><tr><th style="'+th+'">م</th><th style="'+th+'">رمز المقرر</th><th style="'+th+';text-align:start">اسم المقرر</th><th style="'+th+'">الساعات</th><th style="'+th+'">الدرجة</th><th style="'+th+'">التقدير</th><th style="'+th+'">النقاط</th><th style="'+th+'">النتيجة</th></tr>'+
  T.C.map(function(c,i){var g=gr[c.id]||null,ok=g&&(g.fin||g.rel),bg='#fff';return '<tr><td style="'+td+';background:'+bg+'">'+AD(i+1)+'</td><td style="'+td+';background:'+bg+'">'+AD(c.code||'')+'</td><td style="'+td+';background:'+bg+';text-align:start">'+AD(e0(c.name||''))+'</td><td style="'+td+';background:'+bg+'">'+AD(c.hrs||'')+'</td><td style="'+td+';background:'+bg+'">'+(ok&&g.score!=null?AD(g.score):'—')+'</td><td style="'+td+';background:'+bg+'">'+(ok?e0(g.gl||''):'—')+'</td><td style="'+td+';background:'+bg+'">'+(ok&&!g.eq&&g.pts!=null?dec(g.pts):'—')+'</td><td style="'+td+';background:'+bg+(ok&&!g.ok?';color:#b42318':'')+'">'+res(g)+'</td></tr>'}).join('')+'</table>';
 var g=T.sem.gpa,sm='<table style="width:100%;border-collapse:collapse;margin:0 0 8px;table-layout:fixed"><tr><th style="'+th+'">المقررات المسجلة</th><th style="'+th+'">المقررات المجتازة</th><th style="'+th+'">الساعات المسجلة</th><th style="'+th+'">الساعات المكتسبة</th><th style="'+th+'">المعدل الفصلي</th><th style="'+th+'">التقدير الفصلي</th></tr><tr><td style="'+td+'">'+AD(T.sem.n)+'</td><td style="'+td+'">'+AD(T.sem.np)+'</td><td style="'+td+'">'+AD(T.sem.Rh)+'</td><td style="'+td+'">'+AD(T.sem.E)+'</td><td style="'+td+';font-weight:700">'+(g==null?'—':dec(Math.round(g*100)/100)+' من ٥')+'</td><td style="'+td+';font-weight:700">'+(g==null?'—':gpaWord(g))+'</td></tr></table>';
 if(keys[0])keys[0].parentNode.parentNode.outerHTML=info;
 var intro=findTxt('p',/^يسرّ معهد التمهيد/)||findTxt('p',/^تفيد/);var body=intro&&intro.parentNode;var n=intro;while(n){var nx=n.nextElementSibling;n.remove();n=nx}
 if(body){var w=document.createElement('div');w.innerHTML=crs+sm;while(w.firstChild)body.appendChild(w.firstChild)}


 (function(){var G=[['ممتاز مرتفع','٩٥–١٠٠','٥٫٠٠'],['ممتاز','٩٠–٩٤','٤٫٧٥'],['جيد جداً مرتفع','٨٥–٨٩','٤٫٥٠'],['جيد جداً','٨٠–٨٤','٤٫٠٠'],['جيد مرتفع','٧٥–٧٩','٣٫٥٠'],['جيد','٧٠–٧٤','٣٫٠٠'],['مقبول مرتفع','٦٥–٦٩','٢٫٥٠'],['مقبول','٦٠–٦٤','٢٫٠٠'],['راسب','أقل من ٦٠','١٫٠٠']];
  var c='border:1px solid '+NV+';padding:0 5px;font-size:8.5px;line-height:1.5;text-align:center;white-space:nowrap;height:auto;overflow:visible;background:#fff;color:#111',h=c+';background:'+NV+';color:#fff;font-weight:700';
  var d=document.createElement('div');d.setAttribute('dir','rtl');d.style.cssText='position:absolute;top:166px;right:60px;z-index:2;background:#fff';
  d.innerHTML='<table style="border-collapse:collapse;table-layout:auto"><tr><th style="'+h+'">التقدير</th><th style="'+h+'">الدرجة</th><th style="'+h+'">النقاط</th></tr>'+G.map(function(g){return '<tr><td style="'+c+';text-align:start">'+g[0]+'</td><td style="'+c+'">'+g[1]+'</td><td style="'+c+'">'+g[2]+'</td></tr>'}).join('')+'</table>';
  root.appendChild(d)})();
 var cc=findTxt('b',/^صورة مع التحية/);if(cc)cc.parentNode.innerHTML='';
 var vb=findTxt('b',/^للتحقق يرجى مسح الرمز/);if(vb){var q=vb;while(q.parentNode&&q.parentNode!==root)q=q.parentNode;var url='https://attamhid.com/#/verify/'+encodeURIComponent(num),qi='';try{qi=qr(url)}catch(e){}
  q.innerHTML='<div style="display:flex;align-items:center;gap:12px;width:100%">'+(qi?'<img src="'+qi+'" alt="" style="width:58px;height:58px;flex:none">':'')+'<div style="flex:1"><b>للتحقق من صحة الكشف يرجى مسح الرمز</b>، أو الدخول إلى <b dir="ltr">attamhid.com/#/verify</b> وإدخال رقم الكشف.'+
   '<div style="font-size:10.5px;line-height:1.55;color:#222;margin-top:3px"><b>ملاحظات:</b><br>١. المعدل من خمس نقاط، ويُحسب بقسمة مجموع (نقاط المقرر × ساعاته) على مجموع الساعات.<br>٢. المقرر المعادَل يُحتسب في الساعات المكتسبة ولا يدخل في المعدل.<br>٣. هذا الكشف خاص بالفصل المذكور فيه وحده، وأي كشط أو تعديل فيه يلغيه.</div></div></div></div>';q.style.display='block';q.style.bottom='46px';q.style.borderTop='1px solid '+NV}
 [].slice.call(root.children).forEach(function(ch){if(/الهاتف|البريد:|attamhidp@/.test(ch.textContent)&&!/للتحقق/.test(ch.textContent))ch.remove()});
 return box.innerHTML}
function fill(h,x,kind,num){var box=document.createElement('div');box.innerHTML=h;var root=box.querySelector('.tmp');if(!root)throw new Error('template');
 var findTxt=function(sel,re){return [].slice.call(root.querySelectorAll(sel)).find(function(e){return re.test(e.textContent.trim())})};
 var tt=kind==='tt',stu=x.kind==='stu',R=rowsOf(x),fx=finals(x.t);
 [].slice.call(root.querySelectorAll(':scope > img')).forEach(function(i){i.remove()});
 var nm=findTxt('div',/^الرقم/);if(nm){var b=nm.querySelector('bdi');if(b)b.innerHTML=e0(num)}
 var at=findTxt('div',/^المرفقات/);if(at)at.remove();
 var dt=findTxt('div',/^التاريخ/);if(dt){var bs=dt.querySelectorAll('bdi');if(bs[0])bs[0].innerHTML=AD(hj(today()));if(bs[1])bs[1].innerHTML=AD(dmy(today()))}
 if(kind==='tr')return fillTr(root,box,x,num,findTxt);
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

 var cc=findTxt('b',/^صورة مع التحية/);if(cc)cc.parentNode.innerHTML='';
 var vb=findTxt('b',/^للتحقق يرجى مسح الرمز/);if(vb){var q=vb;while(q.parentNode&&q.parentNode!==root)q=q.parentNode;var url=stu?'https://attamhid.com/student-services/':'https://attamhid.com/faculty-services/',qi='';try{qi=qr(url)}catch(e){}
  q.innerHTML=(qi?'<img src="'+qi+'" alt="" style="width:58px;height:58px;flex:none">':'')+'<div><b>للدخول إلى «'+(stu?'الخدمات الذاتية للطلاب والطالبات':'الخدمات الذاتية لأعضاء هيئة التدريس')+'» امسح الرمز</b><br>أو ادخل إلى: <b dir="ltr">attamhid.com/'+(stu?'student-services':'faculty-services')+'</b></div>';q.style.display='flex';q.style.alignItems='center';q.style.gap='12px'}
 return box.innerHTML}
async function build(kind,lvn,rec){var x=ctxStudent()||ctxFaculty();if(!x||(x.err&&kind!=='lv'&&kind!=='tr'))throw new Error('nodata');if(kind==='tr'){x.tr=trData(x,+lvn);if(!x.tr)throw new Error('nolevel')}if(kind==='lv'){x.lv=levelsDone(x).find(function(l){return l.L===+lvn});if(!x.lv)throw new Error('nolevel')}var num=(kind==='tt'?'TT':kind==='lv'?'LV'+lvn:kind==='tr'?'TR'+lvn:'EX')+'-'+x.id+(kind==='lv'||kind==='tr'?'':'-'+String(x.term||'').replace(/\D/g,''));if(rec)num=String(rec);
 return fill(await shell(x,num),x,kind,num)}
async function download(kind,btn,lvn){var o=btn&&btn.textContent;try{if(btn){btn.disabled=true;btn.textContent=L('جارٍ الإعداد…','Preparing…')}
  var x=ctxStudent()||ctxFaculty(),h=await build(kind,lvn),b=null,le=null;for(var sc of [2,1.5,1]){try{b=await mkBlob(h,'pdf',sc);if(b&&b.size>1000)break;b=null}catch(e){le=e;console.warn('dl337 scale',sc,e)}}if(!b)throw le||new Error('empty');var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=(kind==='tt'?'الجدول-الدراسي-':kind==='lv'?'إفادة-إتمام-المستوى-'+lvn+'-':'إفادة-مواعيد-الاختبارات-')+x.id+'.pdf';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},4000)}
 catch(e){console.warn('dl337',e);alert(L('تعذّر إعداد الملف، حاول مرة أخرى.','Could not prepare the file; please try again.'))}finally{if(btn){btn.disabled=false;btn.textContent=o}}}

/* v343: كشف الدرجات الفصلي — رقم رسمي من الخادم لكل فصل، معاينة وتنزيل PDF/PNG/JPG */
try{if(typeof CT!=='undefined')CT.tr343=['كشف درجات','Grade Report']}catch(e){}
(V5.h=V5.h||{}).tr343=async function(Lv,act,btn){var o=btn&&btn.textContent;try{if(btn){btn.disabled=true;btn.textContent=L('جارٍ الإعداد…','Preparing…')}
  var x=ctxStudent();if(!x)throw new Error('ctx');var T=trData(x,+Lv);if(!T||!T.pub)throw new Error('nolevel');
  var rec=null;if(typeof sb!=='undefined'&&sb){var r=await sb.rpc('v343_tr_issue',{p_l:+Lv,p_tn:String(T.tn||'').slice(0,80),p_sid:V5.imp64&&V5.imp64.id?String(V5.imp64.id):null});if(r.error)throw r.error;rec=r.data&&r.data.rec}
  if(!rec)throw new Error('norec');
  var h=await build('tr',+Lv,rec),nm='كشف-الدرجات-المستوى-'+Lv+'-'+rec;
  if(act==='view'){if(typeof show==='function')show(h,nm);return}
  var b=await mkBlob(h,act);var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=nm+'.'+act;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},4000)}
 catch(e){console.warn('tr343',e);alert(L('تعذّر إعداد كشف الدرجات، حاول مرة أخرى.','Could not prepare the grade report; please try again.'))}finally{if(btn){btn.disabled=false;btn.textContent=o}}};
W.DOC337={trLevels:function(){return trLevels(ctxStudent())},build:build,download:download,ctx:function(){return ctxStudent()||ctxFaculty()}};
(V5.h=V5.h||{}).dl337=function(k,b,l){download(k,b,l)};(V5.h).view337=async function(k,btn){var o=btn&&btn.textContent;try{if(btn){btn.disabled=true;btn.textContent=L('جارٍ الإعداد…','Preparing…')}var h=await build(k);if(typeof show==='function')show(h,k==='tt'?'الجدول-الدراسي':'إفادة-مواعيد-الاختبارات')}catch(e){console.warn('view337',e);alert(L('تعذّر إعداد المعاينة، حاول مرة أخرى.','Could not prepare the preview; please try again.'))}finally{if(btn){btn.disabled=false;btn.textContent=o}}};

/* ----- صندوق التنزيل في بوابتي الطالب والأستاذ ----- */
W.box337=function(){try{var x=ctxStudent()||ctxFaculty();if(!x)return '';var ok=!x.err&&x.pub&&x.C.length&&rowsOf(x).length,LD=x.kind==='stu'&&x.P?trLevels(x):[],sb='padding:4px 10px;font-size:13px;min-height:0;line-height:1.4',lvb=LD.length?'<div class="tr343b" style="margin-top:4px">'+LD.map(function(l,i){var lb=L('المستوى ','Level ')+L(LVN[l.L],String(l.L))+(l.tn?' — '+e0(l.tn.replace(/^الفصل الدراسي /,'')):'');return '<div style="padding:8px 0;'+(i?'border-top:1px solid #e3e8ef':'')+'"><div style="font-weight:600;margin-bottom:6px">'+lb+'</div><div style="display:flex;flex-wrap:wrap;gap:6px"><button class="btn s" style="'+sb+'" onclick="V51.h.tr343('+l.L+',\'view\',this)">'+L('معاينة','Preview')+'</button><button class="btn s" style="'+sb+'" onclick="V51.h.tr343('+l.L+',\'pdf\',this)">PDF</button><button class="btn s" style="'+sb+'" onclick="V51.h.tr343('+l.L+',\'png\',this)">PNG</button><button class="btn s" style="'+sb+'" onclick="V51.h.tr343('+l.L+',\'jpg\',this)">JPG</button></div></div>'}).join('')+'</div>':'';var grad=x.kind==='stu'&&/(متخرج|خريج|graduat)/i.test(String(x.s&&x.s.status||''));
 if(grad||x.err||(x.kind==='stu'&&!x.C.length)){return LD.length?'<div class="box p337" style="border-inline-start:4px solid #1f5fa8"><b>'+L('كشوف الدرجات','Grade reports')+'</b> <small class="mu">'+L('كشف مستقل لكل فصل','A separate report for each semester')+'</small>'+lvb+'</div>':''}
 if(x.err&&!LD.length)return '';return '<div class="box p337" style="border-inline-start:4px solid #1f5fa8"><b>'+L('الجدول الدراسي ومواعيد الاختبارات','Timetable and exam dates')+'</b> — '+(ok?L('يُنشأ من بياناتك الحالية ويتحدّث تلقائياً.','Generated from your current data and updated automatically.')+'<p><button class="btn" onclick="V51.h.view337(\'tt\',this)">'+L('معاينة الجدول الدراسي','Preview timetable')+'</button> <button class="btn" onclick="V51.h.dl337(\'tt\',this)">'+L('تنزيل الجدول الدراسي (PDF)','Download timetable (PDF)')+'</button></p><p><button class="btn" onclick="V51.h.view337(\'ex\',this)">'+L('معاينة إفادة مواعيد الاختبارات','Preview exam dates')+'</button> <button class="btn" onclick="V51.h.dl337(\'ex\',this)">'+L('تنزيل إفادة مواعيد الاختبارات (PDF)','Download exam dates (PDF)')+'</button></p>':'<span class="mu">'+(x.kind==='stu'&&!x.C.length?L('يتاح بعد تسجيل مقرراتك.','Available after your courses are registered.'):L('سيُعلن الجدول قريباً.','The timetable will be announced soon.'))+'</span>')+(lvb?'<div style="margin-top:10px;border-top:1px solid #e3e8ef;padding-top:8px"><b>'+L('كشوف الدرجات','Grade reports')+'</b>'+lvb+'</div>':'')+'</div>'}catch(e){return ''}};
}catch(e){try{console.warn('p337',e)}catch(_){}}})();
