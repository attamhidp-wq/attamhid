/* v448: central-admin login timeout root fix. Old adm63: signIn(20s) -> profiles PostgREST query(20s, pool) -> mfaStep(20s); any pool stall = "server did not respond".
   New: signIn retry x3 on network/timeout only; role via fn63 mc_status (service-role, cached profile) with retry, no profiles query; mfaStep retry. */
window.__v448=1;(function(){try{
var C=window.__c51;if(!C||!C.V5||!C.H)return;
function to(p,ms){return Promise.race([p,new Promise(function(_,rj){setTimeout(function(){rj(new Error("timeout"))},ms)})])}
function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
function out(h){var o=document.getElementById("out")||document.getElementById("out63a");if(o)o.innerHTML=h}
function clr(){try{Object.keys(localStorage).forEach(function(k){if(/^sb-.*-auth-token/.test(k))localStorage.removeItem(k)})}catch(e){}}
C.H.adm63=function(f){var u=String((f.u&&f.u.value)||"").trim().toLowerCase(),p=String((f.p&&f.p.value)||"");
 if(typeof sb==="undefined"||!sb){out('<div class="msg er">تعذّر الاتصال بالخادم.</div>');return false}
 out('<p class="mu">… جارٍ التحقق</p>');
 (async function(){
  var au=null,lastErr=null;
  for(var i=0;i<3;i++){try{clr();au=await to(sb.auth.signInWithPassword({email:u,password:p}),15000);
    if(!au.error)break;
    if(/invalid|credentials|password/i.test(String(au.error.message||""))){out('<div class="msg er">بيانات الدخول غير صحيحة</div>');return}
    lastErr=au.error;au=null;
   }catch(e){lastErr=e;au=null}
   if(i<2)await wait(1200*(i+1));}
  if(!au||!au.data||!au.data.user){console.error("adm63 signin",lastErr);out('<div class="msg er">تعذّر إكمال الدخول بسبب انقطاع الاتصال بالخادم. أعد المحاولة الآن.</div>');return}
  var role=null;
  for(var j=0;j<3;j++){try{var r=await to(C.V5.fn63({action:"mc_status"}),15000);if(r&&r.ok){role=r.role;break}}catch(e){}
   if(j<2)await wait(1000*(j+1));}
  if(role&&role!=="admin"){try{await sb.auth.signOut()}catch(e){}out('<div class="msg er">بيانات الدخول غير صحيحة</div>');return}
  /* role unknown (fn63 stall): mfaStep + server-side admin checks still gate everything */
  for(var k=0;k<3;k++){try{await to(C.V5.mfaStep63(),20000);return}catch(e){if(k<2)await wait(1200*(k+1))}}
  out('<div class="msg er">تعذّر إكمال الدخول بسبب انقطاع الاتصال بالخادم. أعد المحاولة الآن.</div>');
 })();return false};
}catch(e){console.error("v448",e)}})();
