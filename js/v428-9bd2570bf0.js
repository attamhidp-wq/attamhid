/* v428: رصد الدرجات/التحضير لطلاب الفصل الحالي المسجلين فقط (الثمانية 2026-2)
   + إصلاح تعليق قائمة مقررات الحضور (att334 RPC بطلب مباشر ومهلة وإعادة، دون قفل جلسة sb) */
(function(){try{
var W=window;
var IDS={'202620075':1,'202620267':1,'202620269':1,'202620273':1,'202620274':1,'202620276':1,'202620277':1,'202620278':1};
var CODES={'1101':1,'1102':1,'1103':1,'1104':1,'1201':1,'1202':1,'1203':1,'1301':1};
function digits(x){return String(x==null?'':x).replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/\D/g,'')}
function courseIds(){var out=[],seen={};try{
 var progs=(typeof S!=='undefined'&&S&&S.programs)||[];
 var dip=progs.find(function(p){return p&&p.id==1000})||progs[0];
 ((dip&&dip.courses)||[]).forEach(function(c){if(!c||c.deleted)return;
  if(CODES[digits(c.code||c.id)]&&!seen[String(c.id)]){seen[String(c.id)]=1;out.push(c.id)}});
}catch(e){}return out}
function isCentral(){try{var C=W.__c51;return typeof me!=='undefined'&&me&&me.r==='admin'&&!me.unit&&!(C&&C.V5&&C.V5.imp64)}catch(e){return false}}
var saved428=false;
function migrate(){
 try{
  if(typeof S==='undefined'||!S||!Array.isArray(S.students))return 0;
  var cids=courseIds(); if(cids.length<8)return 0;
  var cset={};cids.forEach(function(c){cset[String(c)]=1});
  var ch=0;
  S.students.forEach(function(s){
   if(!s||s.deleted)return;
   var reg=(s.reg||[]).slice();
   if(IDS[String(s.id)]){
     var have={};reg.forEach(function(c){have[String(c)]=1});
     cids.forEach(function(c){if(!have[String(c)]){reg.push(c);ch++}});
     if(reg.length!==(s.reg||[]).length)s.reg=reg;
     if(s.lvl!==1){s.lvl=1;ch++}
     if(s.admTerm!=='2026-2'){s.admTerm='2026-2';ch++}
     if(s.status!=='منتظم'){s.status='منتظم';ch++}
     if(s.reg424){delete s.reg424;ch++}
   }else{
     var removed=reg.filter(function(c){return cset[String(c)]});
     if(removed.length){
       s.reg428={courses:removed,at:new Date().toISOString()};
       s.reg=reg.filter(function(c){return !cset[String(c)]});
       ch+=removed.length;
     }
   }
  });
  if(ch&&isCentral()&&!saved428){saved428=true;try{save()}catch(e){}}
  return ch;
 }catch(e){console.error('v428 migrate',e);return 0}
}
W.__eligible428=function(s){return !!(s&&IDS[String(s.id)]&&!s.deleted)};
function filterDom(){
 try{
  document.querySelectorAll('input[id^="ts_"],input[id^="tb_"],input[id^="td_"],select[data-sid]').forEach(function(el){
   var sid=el.dataset&&el.dataset.sid?el.dataset.sid:String(el.id).split('_').pop();
   if(!IDS[String(sid)]){var tr=el.closest('tr');if(tr)tr.style.display='none';el.disabled=true}
  });
  document.querySelectorAll('tr.fr').forEach(function(tr){
   var id=(tr.cells[0]&&tr.cells[0].textContent||'').trim();
   if(id&&/^\d+$/.test(id)&&!IDS[id])tr.style.display='none'});
 }catch(e){}
}
/* الحضور: RPC مباشر بمهلة */
var AN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR0dWVsaHN3eHlqYmpkbnlkbW5zIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE5NDk3MDYsImV4cCI6MjEwNzUyNTcwNn0.tkO2kZLHpKbgPx_II4cepqCVftjjG46oseR6aGGCbPA";
function tok(){try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&/auth-token$/.test(k)){var v=JSON.parse(localStorage.getItem(k)||"null");var t=v&&(v.access_token||(v.currentSession&&v.currentSession.access_token));if(t)return t}}}catch(x){}return AN}
var READ={att334_courses:1,att334_course:1,att334_session:1,att334_my:1,att334_admin:1};
function rpcOnce(name,params,ms){
 var c=("undefined"!=typeof AbortController)?new AbortController():null;
 var tm=c?setTimeout(function(){try{c.abort()}catch(x){}},ms):0;
 return fetch("https://ttuelhswxyjbjdnydmns.supabase.co/rest/v1/rpc/"+name,{
  method:"POST",
  headers:{"Content-Type":"application/json",apikey:AN,Authorization:"Bearer "+tok()},
  body:JSON.stringify(params||{}),signal:c?c.signal:undefined})
 .then(function(r){clearTimeout(tm);return r.text().then(function(tx){
   var d=null;try{d=tx?JSON.parse(tx):null}catch(e){}
   if(!r.ok)return{data:null,error:{message:(d&&(d.message||d.hint))||("HTTP "+r.status)}};
   return{data:d,error:null}})})
 .catch(function(x){clearTimeout(tm);return{data:null,error:{message:"تعذّر تحميل الحضور، حدّث الصفحة ("+String(x&&x.message||x)+")"}}});
}
function patchRpc(){
 try{
  if(typeof sb==='undefined'||!sb||typeof sb.rpc!=='function'||sb.__v428)return;
  var orig=sb.rpc.bind(sb);
  sb.rpc=function(name,params){
   if(!/^att334_/.test(String(name)))return orig(name,params);
   return rpcOnce(name,params,12000).then(function(r){
     if(r.error&&READ[name])return rpcOnce(name,params,12000);
     return r});
  };
  sb.__v428=1;
 }catch(e){}
}
/* إذا بقيت قائمة الحضور على التحميل رغم المهلة: زر إعادة يمسح الذاكرة المؤقتة */
var loadSince=0;
function watchdog(){
 try{
  patchRpc();
  var loading=/جارٍ التحميل/.test(document.body?document.body.innerText||'':'')&&/#\/att/.test(location.hash);
  if(loading){if(!loadSince)loadSince=Date.now();
   if(Date.now()-loadSince>15000&&!document.getElementById('att428retry')){
     var b=document.createElement('button');b.id='att428retry';b.className='btn';
     b.textContent='إعادة تحميل الحضور';
     b.onclick=function(){try{var u=W.A334;if(u)["courses","course","ses","my","risk"].forEach(function(k){delete u[k];delete u["_"+k]})}catch(e){}
       loadSince=0;try{W.__force71=1;go()}catch(e){location.reload()}};
     var host=document.querySelector('.box')||document.body;host.appendChild(b);
   }
  }else loadSince=0;
 }catch(e){}
}
var _go=W.go;
if(typeof _go==='function'&&!_go.__v428){
 var go428=function(){migrate();patchRpc();var r=_go.apply(this,arguments);setTimeout(filterDom,0);setTimeout(filterDom,300);return r};
 go428.__v428=1;W.go=go428;try{go=go428}catch(e){}
}
setInterval(function(){migrate();filterDom();watchdog()},2000);
setTimeout(function(){migrate();filterDom();watchdog()},500);
}catch(e){console.error('v428',e)}})();
