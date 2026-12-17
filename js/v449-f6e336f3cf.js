/* v449: DB pool saturation measured 2026-12-17: /auth/v1/health+settings+token and PostgREST/fn63 DB queries hang >20-30s while storage/functions OPTIONS answer ~1s.
   v448 abandoned signIn after 15s and retried x3: abandoned GoTrue requests keep consuming pool + auth lock, worsening saturation.
   Fix: ONE signIn attempt, 90s patience, no clr/retry storm; role check best-effort 8s (server gates remain); mfaStep once 60s. */
window.__v449=1;(function(){try{
var C=window.__c51;if(!C||!C.V5||!C.H)return;
function to(p,ms){return Promise.race([p,new Promise(function(_,rj){setTimeout(function(){rj(new Error("timeout"))},ms)})])}
function out(h){var o=document.getElementById("out")||document.getElementById("out63a");if(o)o.innerHTML=h}
C.H.adm63=function(f){var u=String((f.u&&f.u.value)||"").trim().toLowerCase(),p=String((f.p&&f.p.value)||"");
 if(typeof sb==="undefined"||!sb){out('<div class="msg er">تعذّر الاتصال بالخادم.</div>');return false}
 out('<p class="mu">… جارٍ التحقق (قد يستغرق وقتاً عند ازدحام الخادم)</p>');
 (async function(){
  var au=null;
  try{au=await to(sb.auth.signInWithPassword({email:u,password:p}),90000)}catch(e){console.error("adm63 signin",e)}
  if(au&&au.error&&/invalid|credentials|password/i.test(String(au.error.message||""))){out('<div class="msg er">بيانات الدخول غير صحيحة</div>');return}
  if(!au||au.error||!au.data||!au.data.user){out('<div class="msg er">تعذّر إكمال الدخول بسبب انقطاع الاتصال بالخادم. أعد المحاولة الآن.</div>');return}
  var role=null;
  try{var r=await to(C.V5.fn63({action:"mc_status"}),8000);if(r&&r.ok)role=r.role}catch(e){}
  if(role&&role!=="admin"){try{await sb.auth.signOut()}catch(e){}out('<div class="msg er">بيانات الدخول غير صحيحة</div>');return}
  try{await to(C.V5.mfaStep63(),60000);return}catch(e){console.error("adm63 mfa",e)}
  out('<div class="msg er">تعذّر إكمال الدخول بسبب انقطاع الاتصال بالخادم. أعد المحاولة الآن.</div>');
 })();return false};
}catch(e){console.error("v449",e)}})();
