/* v426: تسجيل طلاب الفصل الثاني 2026-2 البنغلاديشيين الثمانية في مقررات المستوى الأول الثمانية
   حتى يظهروا وحدهم في رصد الدرجات والتحضير (مع v424 الذي يستبعد طلاب الفصل القادم)،
   وإزالة تكرار حساب محمد سماع بالله في الإدارة (يبقى 12026004 مفعّلاً رسمياً).
   الحفظ على الخادم عند دخول الإدارة المركزية؛ وفي جلسات الأساتذة يُطبَّق في الذاكرة للعرض. */
(function(){try{
var W=window;
var IDS={'202620075':1,'202620267':1,'202620269':1,'202620273':1,'202620274':1,'202620276':1,'202620277':1,'202620278':1};
var CODES={'1101':1,'1102':1,'1103':1,'1104':1,'1201':1,'1202':1,'1203':1,'1301':1};
function digits(x){return String(x==null?'':x).replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/\D/g,'')}
function courseIds(){
 var out=[],seen={};
 try{
  var progs=(typeof S!=='undefined'&&S&&S.programs)||[];
  var dip=progs.find(function(p){return p&&p.id==1000})||progs[0];
  ((dip&&dip.courses)||[]).forEach(function(c){
   if(!c||c.deleted)return;
   var code=digits(c.code||c.id);
   if(CODES[code]&&!seen[String(c.id)]){seen[String(c.id)]=1;out.push(c.id)}
  });
 }catch(e){}
 return out}
function isCentral(){try{var C=W.__c51;return typeof me!=='undefined'&&me&&me.r==='admin'&&!me.unit&&!(C&&C.V5&&C.V5.imp64)}catch(e){return false}}
function normName(x){return String(x||'').replace(/[ً-ٰٟ]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/\s+/g,' ').trim()}
function score(f){return (String(f.id)==='12026004'?100:0)+((f.teach||[]).length*10)+((f.courses||[]).length*3)+(f.appt64?20:0)+(f.active&&f.active!==0?5:0)+(f.email?2:0)}
function dedupeSama(){
 var changed=0,all=[];
 try{
  (S.faculty||[]).forEach(function(f){if(f&&!f.deleted&&normName(f.name)==='محمد سماع بالله')all.push({f:f,member:false})});
  if(S.v51)(S.v51.members||[]).forEach(function(f){if(f&&!f.deleted&&normName(f.name)==='محمد سماع بالله')all.push({f:f,member:true})});
 }catch(e){return 0}
 if(all.length<2)return 0;
 all.sort(function(a,b){return score(b.f)-score(a.f)||String(a.f.id).localeCompare(String(b.f.id))});
 var keep=all[0].f;
 all.slice(1).forEach(function(x){
  var d=x.f;
  if(String(d.id)===String(keep.id))return;
  ['teach','courses','units'].forEach(function(fld){
   var u={};(keep[fld]||[]).concat(d[fld]||[]).forEach(function(v){u[v]=1});
   if(Object.keys(u).length)keep[fld]=Object.keys(u).map(function(v){return fld==='units'||isNaN(+v)?v:+v})});
  Object.keys(d).forEach(function(fld){if(keep[fld]==null||keep[fld]==='')keep[fld]=d[fld]});
  d.deleted=true;d.active=x.member?0:false;d.dup426of=keep.id;d.dup426at=new Date().toISOString();changed++});
 if(keep.active===0||keep.active===false)keep.active=all[0].member?1:true;
 return changed}
function migrate(){
 try{
  if(typeof S==='undefined'||!S||!Array.isArray(S.students))return 0;
  var cids=courseIds(),ch=0;
  if(cids.length===8){
   S.students.forEach(function(s){
    if(!s||s.deleted||!IDS[String(s.id)])return;
    var u={},before=(s.reg||[]).length;
    (s.reg||[]).concat(cids).forEach(function(v){u[String(v)]=v});
    var reg=Object.keys(u).map(function(k){return u[k]});
    if(reg.length!==before||cids.some(function(c){return !(s.reg||[]).some(function(v){return String(v)===String(c)})})){s.reg=reg;ch++}
    if(s.lvl!==1){s.lvl=1;ch++}
    if(s.admTerm!=='2026-2'){s.admTerm='2026-2';ch++}
    if(s.reg424){delete s.reg424;ch++}
    if(!s.status||s.status==='مقبول'){s.status='منتظم';ch++}
    if(s.reg426!=='2026-2'){s.reg426='2026-2';ch++}
   });
  }
  if(isCentral())ch+=dedupeSama();
  if(ch&&isCentral()){try{save()}catch(e){}try{go()}catch(e){}}
  return ch;
 }catch(e){console.error('v426 migrate',e);return 0}}
W.__v426={migrate:migrate,ids:Object.keys(IDS),codes:Object.keys(CODES),courseIds:courseIds};
setInterval(migrate,2000);
setTimeout(migrate,400);
}catch(e){console.error('v426',e)}})();
