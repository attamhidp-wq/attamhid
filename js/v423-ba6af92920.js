/* v423: إصلاح إرسال رسالة التعيين — fn63 بطلب مباشر ومهلة (دون قفل جلسة sb)، وتأكيد الإرسال الجماعي داخل الصفحة بدل confirm() */
(function(){try{var C=window.__c51;if(!C||!C.V5)return;
var AN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR0dWVsaHN3eHlqYmpkbnlkbW5zIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE5NDk3MDYsImV4cCI6MjEwNzUyNTcwNn0.tkO2kZLHpKbgPx_II4cepqCVftjjG46oseR6aGGCbPA";
function tok(){try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&/auth-token$/.test(k)){var v=JSON.parse(localStorage.getItem(k)||"null");var t=v&&(v.access_token||(v.currentSession&&v.currentSession.access_token));if(t)return t}}}catch(x){}return AN}
var SAFE={mail_log:1,mail_status:1,vac386_list:1,vac386_admin:1,mc_status:1,probe:1};
function once(body,ms){var c=("undefined"!=typeof AbortController)?new AbortController():null;var tm=c?setTimeout(function(){try{c.abort()}catch(x){}},ms):0;
 return fetch("https://ttuelhswxyjbjdnydmns.supabase.co/functions/v1/v63-accounts",{method:"POST",headers:{"Content-Type":"application/json",apikey:AN,Authorization:"Bearer "+tok()},body:JSON.stringify(body),signal:c?c.signal:undefined})
 .then(function(r){clearTimeout(tm);return r.json().catch(function(){return{error:"fn_error",detail:"HTTP "+r.status}})})
 .catch(function(x){clearTimeout(tm);throw x})}
C.V5.fn63=function(body){var ms=(body&&body.action==="mail")?60000:20000;
 return once(body,ms).catch(function(x){
   if(body&&SAFE[body.action])return once(body,ms);
   return{error:"fn_unavailable",detail:String(x&&x.message||x)};
 }).then(function(d){return d||{error:"empty"}},function(x){return{error:"fn_unavailable",detail:String(x&&x.message||x)}})};
/* الإرسال الجماعي: تأكيد بخطوتين داخل الصفحة + حالة ظاهرة، لا تعليق صامت */
var armed=null,busy=false;
C.V5.h.bulk64=function(){
 var ids=[].slice.call(document.querySelectorAll("input[name=bk64]:checked")).map(function(x){return x.value});
 var o=document.getElementById("bk64o");
 if(busy){if(o)o.textContent="جارٍ الإرسال… انتظر حتى ينتهي.";return}
 if(!ids.length){try{toast("اختر حسابات أولاً.")}catch(e){}return}
 var key=ids.join(",");
 if(!armed||armed.key!==key||Date.now()-armed.at>20000){
   armed={key:key,at:Date.now()};
   if(o)o.textContent="سيُرسل البريد الرسمي إلى "+ids.length+" حساب ("+key+"). اضغط زر الإرسال مرة أخرى للتأكيد.";
   return}
 armed=null;busy=true;
 (async function(){var ok=0,bad=[];
  for(var i=0;i<ids.length;i++){
   if(o)o.textContent="جارٍ الإرسال "+(i+1)+" / "+ids.length+" — "+ids[i]+" …";
   var r=null;try{r=await C.V5.send64(ids[i])}catch(e){r={error:String(e&&e.message||e)}}
   if(r&&r.ok)ok++;else bad.push(ids[i]+": "+((r&&(r.error||r.detail))||"error"));
  }
  busy=false;
  var msg="أُرسلت: "+ok+" · فشلت: "+bad.length+(bad.length?" — "+bad.join("؛ "):"");
  if(o)o.textContent=msg;
  try{toast(msg)}catch(e){}
  C.V5.mlog64=null;try{go()}catch(e){}
 })();
};
}catch(e){console.error("v423",e)}})();
