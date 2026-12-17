/* v424: قائمة رصد/تحضير الفصل الحالي فقط + إزالة تكرار حسابات هيئة التدريس والإدارة
   - طالب فصل قادم (مثل 2027-1) لا يظهر في رصد/تحضير 2026-2: تُحفظ مقرراته في reg424 وتعود تلقائياً عند حلول فصله.
   - حساب مكرر (نفس البريد) يُدمج في الحساب صاحب التعيين/المقررات ويُخفى المكرر (deleted) دون حذف السجل. */
(function(){try{
var W=window,C=W.__c51,V5=(C&&C.V5)||{};
function curTerm(){try{var t=V5.curTerm61&&V5.curTerm61();if(t&&t.id)return t.id}catch(e){}
 try{var c=S.v51&&S.v51.cal61,now=new Date().toISOString().slice(0,10),best='';
  (c&&c.years||[]).forEach(function(Y){(Y.terms||[]).forEach(function(t){if(t.start&&t.start<=now&&(!t.end||t.end>=now))best=t.id})});
  if(best)return best}catch(e){}
 return '2026-2'}
function admTerm(s){
 if(s.admTerm&&/^\d{4}-\d$/.test(s.admTerm))return s.admTerm;
 var r=(S.requests||[]).find(function(x){return x&&!x.deleted&&(String(x.sid||'')===String(s.id)||(s.email&&x.email&&String(x.email).toLowerCase()===String(s.email).toLowerCase()))});
 if(r&&(r.q64_term||r.term)&&/^\d{4}-\d$/.test(r.q64_term||r.term))return r.q64_term||r.term;
 return ''}
function eligible(s){
 if(!s||s.deleted||s.demo)return false;
 if(s.status&&s.status!=='منتظم')return false;
 var at=admTerm(s); if(at&&at>curTerm())return false;
 return true}
W.__eligible424=eligible;
function isCentral(){try{return typeof me!=='undefined'&&me&&me.r==='admin'&&!me.unit&&!V5.imp64}catch(e){return false}}
function norm(x){return String(x||'').trim().toLowerCase()}
function score(f){return ((f.teach||[]).length*10)+((f.courses||[]).length*3)+(f.appt64?20:0)+(f.decision||f.decNo?10:0)+(f.active&&f.active!==0?5:0)+(f.email?2:0)}
function dedupe(list,isMember){
 var groups={};
 (list||[]).forEach(function(f){
  if(!f||f.deleted)return;
  var k=norm(f.email)||norm(f.user)||'';
  if(!k)return;
  (groups[k]=groups[k]||[]).push(f)});
 var changed=0;
 Object.keys(groups).forEach(function(k){
  var g=groups[k]; if(g.length<2)return;
  g.sort(function(a,b){return score(b)-score(a)||String(a.id).localeCompare(String(b.id))});
  var keep=g[0];
  g.slice(1).forEach(function(d){
   ['teach','courses','units'].forEach(function(fld){
    var u={};(keep[fld]||[]).concat(d[fld]||[]).forEach(function(x){u[x]=1});
    if(Object.keys(u).length)keep[fld]=Object.keys(u).map(function(x){return isNaN(+x)||fld==='units'?x:+x})});
   Object.keys(d).forEach(function(fld){if(keep[fld]==null||keep[fld]==='')keep[fld]=d[fld]});
   d.deleted=true; d.active=isMember?0:false; d.dup424of=keep.id;
   d.dup424at=new Date().toISOString(); changed++});
  keep.active=isMember?(keep.active===0?1:keep.active):true;
  if(isMember&&keep.active===0)keep.active=1;
 });
 return changed}
function migrate(){
 try{
  if(typeof S==='undefined'||!S||!Array.isArray(S.students))return;
  var cur=curTerm(),ch=0;
  S.students.forEach(function(s){
   if(!s||s.deleted)return;
   var at=admTerm(s);
   if(at&&at>cur&&(s.reg||[]).length){
     s.reg424={term:at,courses:(s.reg||[]).slice(),at:new Date().toISOString()};
     s.reg=[];ch++}
   else if(s.reg424&&s.reg424.term&&s.reg424.term<=cur){
     var u={};(s.reg||[]).concat(s.reg424.courses||[]).forEach(function(x){u[x]=1});
     s.reg=Object.keys(u).map(function(x){return isNaN(+x)?x:+x});
     delete s.reg424;ch++}
  });
  if(isCentral()){
   ch+=dedupe(S.faculty,false);
   if(S.v51)ch+=dedupe(S.v51.members,true);
  }
  if(ch&&isCentral()){try{save()}catch(e){} try{go()}catch(e){}}
  return ch;
 }catch(e){console.error('v424 migrate',e)}}
/* تصفية العرض والحفظ احتياطاً حتى قبل ترحيل الإدارة المركزية */
function filterDom(){
 try{
  if(typeof S==='undefined'||!S)return;
  var byId={};(S.students||[]).forEach(function(s){byId[String(s.id)]=s});
  document.querySelectorAll('input[id^="ts_"],select[data-sid]').forEach(function(el){
   var sid=el.dataset&&el.dataset.sid?el.dataset.sid:String(el.id).split('_').pop();
   var s=byId[String(sid)];
   if(s&&!eligible(s)){var tr=el.closest('tr');if(tr)tr.style.display='none';el.disabled=true;if(el.tagName==='INPUT')el.value=''}
  });
  document.querySelectorAll('tr.fr').forEach(function(tr){
   var id=(tr.cells[0]&&tr.cells[0].textContent||'').trim(),s=byId[id];
   if(s&&!eligible(s))tr.style.display='none'});
 }catch(e){}}
var _go=W.go;
if(typeof _go==='function'&&!_go.__v424){var go424=function(){var r=_go.apply(this,arguments);setTimeout(filterDom,0);setTimeout(migrate,50);return r};go424.__v424=1;W.go=go424;try{go=go424}catch(e){}}
if(V5.h&&V5.h.save334&&!V5.h.save334.__v424){
 var _sv=V5.h.save334;
 var sv424=function(f){
  try{var byId={};(S.students||[]).forEach(function(s){byId[String(s.id)]=s});
   f.querySelectorAll('select[data-sid]').forEach(function(el){var s=byId[String(el.dataset.sid)];if(s&&!eligible(s))el.removeAttribute('data-sid')})}catch(e){}
  return _sv.apply(this,arguments)};
 sv424.__v424=1;V5.h.save334=sv424}
setInterval(function(){migrate();filterDom()},2000);
setTimeout(function(){migrate();filterDom()},600);
}catch(e){console.error('v424',e)}})();
