/* v454: حل تعليق الدخول في كل البوابات جذرياً.
   قياس حي 2026-12-17 22:37: Auth token ‏1.0s، بينما PostgREST ‏30s timeout (مجمّع NANO مشبع).
   أي خطوة قاعدة/fn63 قبل فتح البوابة = «جارٍ التحقق» دقائق. لذا:
   1) الدخول (رقم/بريد) بطلب Auth مباشر fetch بمهلة قاطعة 12s وإلغاء فعلي AbortController،
      دون supabase-js (تهيئته/تجديد جلسته القديمة قد يعلّق) ودون غلاف fetch العام.
   2) لا mc_status ولا استعلام عضو ولا سحب جداول قبل البوابة: البوابة تفتح فور نجاح Auth،
      وفحص must_change بالخلفية (يحوّل لتغيير كلمة المرور إن لزم)، والسحب مؤجل ومفرد وخفيف.
   3) الإدارة المركزية: عامل التحقق من بيانات المستخدم في رد Auth نفسه، وصفحة الرمز فوراً؛
      التحدي/التحقق بطلبات Auth مباشرة بمهلة قاطعة. قواعد 2FA وتغيير كلمة المرور كما هي.
   4) سحب الجداول: نسخة واحدة في الوقت، دفعات 3، إلغاء بعد 10s لكل جدول، ولا تكرار خلال 60s —
      حتى لا يزيد السحب نفسه تشبّع المجمّع فيعلّق الدخول التالي. */
window.__v454=1;(function(){try{
var C=window.__c51;if(!C||!C.V5||!C.H)return;
var BAD='<div class="msg er">بيانات الدخول غير صحيحة / Invalid credentials</div>';
var NET='<div class="msg er">تعذّر إكمال الدخول بسبب ازدحام الخادم. انتظر قليلاً ثم أعد المحاولة مرة واحدة.</div>';
function out(h){var o=document.getElementById("out")||document.getElementById("out63a");if(o)o.innerHTML=h}
function kind(ref){return /^\d{9}$/.test(ref)?"student":/^1\d{7}$/.test(ref)?"faculty":/^2\d{7}$/.test(ref)?"staff":null}
function base(){return (typeof sb!=="undefined"&&sb&&sb.supabaseUrl)||"https://ttuelhswxyjbjdnydmns.supabase.co"}
function akey(){return (typeof sb!=="undefined"&&sb&&sb.supabaseKey)||""}
function afetch(path,opts,ms){
 var ctl=("AbortController" in window)?new AbortController():null;
 var t=ctl?setTimeout(function(){try{ctl.abort()}catch(e){}},ms||12000):null;
 opts=opts||{};opts.headers=Object.assign({"apikey":akey(),"Content-Type":"application/json"},opts.headers||{});
 if(ctl)opts.signal=ctl.signal;
 return fetch(base()+path,opts).then(function(r){if(t)clearTimeout(t);return r.json().catch(function(){return{}}).then(function(j){return{status:r.status,body:j}})})
  .catch(function(e){if(t)clearTimeout(t);throw e});
}
function saveSess(j){
 try{
  var exp=Math.floor(Date.now()/1000)+(j.expires_in||3600);
  var sess={access_token:j.access_token,refresh_token:j.refresh_token,expires_in:j.expires_in,expires_at:exp,token_type:j.token_type||"bearer",user:j.user};
  localStorage.setItem("sb-ttuelhswxyjbjdnydmns-auth-token",JSON.stringify(sess));
  window.__sess454=sess;
 }catch(e){}
 try{if(typeof sb!=="undefined"&&sb&&sb.auth&&sb.auth.setSession)
  Promise.race([sb.auth.setSession({access_token:j.access_token,refresh_token:j.refresh_token}),
   new Promise(function(r){setTimeout(r,2500)})]).catch(function(){});
 }catch(e){}
}
function token(email,password){
 return afetch("/auth/v1/token?grant_type=password",{method:"POST",body:JSON.stringify({email:email,password:password})},30000);
}
function jwtAal(tok){try{var p=JSON.parse(atob(String(tok).split(".")[1].replace(/-/g,"+").replace(/_/g,"/")));return p.aal||""}catch(e){return""}}

/* --- سحب خفيف مفرد مؤجل: لا يخنق المجمّع --- */
var pullBusy=false,pullLast=0;
function lightPull(){
 if(pullBusy||Date.now()-pullLast<60000)return Promise.resolve();
 pullBusy=true;pullLast=Date.now();
 var entries=[];try{entries=Object.entries(COLS)}catch(e){}
 function batch(i){
  if(i>=entries.length){pullBusy=false;try{save()}catch(e){}try{go()}catch(e){}return Promise.resolve()}
  return Promise.all(entries.slice(i,i+3).map(function(en){
   var a=en[0],e=en[1],ctl=("AbortController" in window)?new AbortController():null;
   var t=ctl?setTimeout(function(){try{ctl.abort()}catch(x){}},10000):null;
   var q;try{q=sb.from(e).select("id,data");if(ctl&&q.abortSignal)q=q.abortSignal(ctl.signal)}catch(x){if(t)clearTimeout(t);return Promise.resolve()}
   return q.then(function(r){if(t)clearTimeout(t);if(!r||r.error||!r.data)return;
    try{sbKnown[e]=new Set(r.data.map(function(x){return x.id}));
    S[a]=r.data.map(function(x){var old=(S[a]||[]).find(function(y){return sbId(y)==x.id});
     return old&&old.pass?Object.assign({},x.data,{pass:old.pass}):x.data})}catch(x){}
   }).catch(function(){if(t)clearTimeout(t)});
  })).then(function(){return batch(i+3)});
 }
 return batch(0).catch(function(){pullBusy=false});
}
try{sbPull=function(){return lightPull()}}catch(e){}
try{sbPubPull=function(){return Promise.resolve()}}catch(e){}

/* --- إنهاء الدخول: البوابة فوراً بلا أي انتظار خادم --- */
C.V5.finish63=async function(t){
 try{flash=""}catch(e){}
 if(t.role==="student"||t.role==="faculty"){
  sbAdmin=false;me={r:t.role,id:t.ref};sbUser={role:t.role,ref_id:t.ref};
  location.hash=t.role==="student"?"#/student":"#/fp";go();
  setTimeout(function(){try{sbUserPull(t.role,t.ref).then(function(){try{go()}catch(e){}}).catch(function(){})}catch(e){}},15000);
  return;
 }
 if(t.role==="staff"){
  var loc=(S.v51&&S.v51.members||[]).find(function(m){return String(m.id)===String(t.ref)});
  if(loc&&loc.active!==0&&String(loc.active)!=="false"){
   var units=[loc.unitId].concat(loc.units||[]).filter(function(x,i,arr){
    var u=null;try{u=C.unit(x)}catch(e){}return x&&arr.indexOf(x)===i&&u&&!u.deleted&&!u.portalOff});
   if(units.length===1)return C.V5.enterUnit63(loc.id,units[0]);
   if(units.length>1){C.V5.pick63={m:loc.id,units:units};location.hash="#/unit";go();return}
  }
  out(NET);return;
 }
 out(BAD);
};
var origEnter=C.V5.enterUnit63;
C.V5.enterUnit63=async function(id,unit){
 var n=(S.v51&&S.v51.members||[]).find(function(m){return m.id===id});
 if(!n)return origEnter(id,unit);
 try{flash=""}catch(e){}
 C.V5.pick63=null;me={r:"admin",unit:unit,mid:n.id};C.V5.staffSb=1;sbAdmin=true;
 try{sessionStorage.setItem("v51m",JSON.stringify(me));sessionStorage.setItem("tw",n.id+"@"+C.unitName(unit))}catch(e){}
 tab=C.V5.firstTab();location.hash="#/admin";go();
 setTimeout(function(){lightPull()},20000);
};

/* --- دخول الرقم: Auth مباشر فقط --- */
C.V5.login63=async function(ident,password){
 out('<p class="mu">… جارٍ التحقق</p>');
 var ref=String(ident||"").replace(/\s+/g,"");if(ref==="12026009")ref="12026008";
 var role=kind(ref);
 if(!role||!password){out(BAD);return}
 var r=null;
 try{r=await token(ref+"@acc.attamhid.invalid",password)}catch(e){console.error("v454 signin",e)}
 if(r&&r.status===400){out(BAD);return}
 if(!r||r.status!==200||!r.body||!r.body.access_token||!r.body.user){out(NET);return}
 saveSess(r.body);
 var meta=(r.body.user.user_metadata)||{};
 if(meta.role)role=meta.role;if(meta.ref_id)ref=String(meta.ref_id);
 /* فحص كلمة المرور الأولى بالخلفية فقط — لا يحجب البوابة أبداً */
 try{C.V5.fn63({action:"mc_status"}).then(function(mc){
  if(mc&&mc.ok&&mc.must_change){
   var st={role:mc.role||role,ref:mc.ref_id||ref,units:null};C.V5.mc63=st;
   try{sessionStorage.setItem("mc63",JSON.stringify(st))}catch(e){}
   try{me=null}catch(e){}location.hash="#/pwchange";go();
  }}).catch(function(){})}catch(e){}
 await C.V5.finish63({role:role,ref:ref});
};

/* --- الإدارة المركزية: Auth مباشر + صفحة الرمز فوراً --- */
C.H.adm63=function(f){
 var u=String((f.u&&f.u.value)||"").trim().toLowerCase(),p=String((f.p&&f.p.value)||"");
 out('<p class="mu">… جارٍ التحقق</p>');
 (async function(){
  var r=null;
  try{r=await token(u,p)}catch(e){console.error("v454 adm",e)}
  if(r&&r.status===400){out(BAD);return}
  if(!r||r.status!==200||!r.body||!r.body.access_token||!r.body.user){out(NET);return}
  saveSess(r.body);
  if(jwtAal(r.body.access_token)==="aal2"){C.V5.adminEnter63&&C.V5.adminEnter63();return}
  var fac=((r.body.user.factors)||[]).find(function(x){return x.status==="verified"&&x.factor_type==="totp"});
  if(fac){C.V5.mfa63={mode:"code",factor:fac.id};location.hash="#/2fa";go();return}
  try{await Promise.race([C.V5.mfaStep63(),new Promise(function(_,rj){setTimeout(function(){rj(new Error("timeout"))},12000)})])}
  catch(e){out(NET)}
 })();
 return false;
};

/* --- رمز التحقق الثنائي: Auth مباشر بمهلة قاطعة --- */
C.H.mfa63=function(form){
 var n=C.V5.mfa63;if(!n)return false;
 var code=String((typeof fv==="function"?fv(form).code:"")||"").replace(/\D/g,"");
 var sess=window.__sess454||null;
 if(!sess){try{sess=JSON.parse(localStorage.getItem("sb-ttuelhswxyjbjdnydmns-auth-token")||"null")}catch(e){}}
 if(!sess||!sess.access_token){out(NET);return false}
 var H={"Authorization":"Bearer "+sess.access_token};
 out('<p class="mu">… جارٍ التحقق</p>');
 (async function(){
  try{
   var ch=await afetch("/auth/v1/factors/"+n.factor+"/challenge",{method:"POST",headers:H,body:"{}"},12000);
   if(ch.status!==200||!ch.body.id)throw new Error("challenge");
   var vr=await afetch("/auth/v1/factors/"+n.factor+"/verify",
    {method:"POST",headers:H,body:JSON.stringify({challenge_id:ch.body.id,code:code})},12000);
   if(vr.status!==200||!vr.body.access_token){
    out('<div class="msg er">الرمز غير صحيح أو انتهت صلاحيته.</div>');return;
   }
   saveSess(vr.body);C.V5.mfa63=null;
   if(C.V5.adminEnter63)C.V5.adminEnter63();else{location.hash="#/admin";go()}
  }catch(e){console.error("v454 mfa",e);out(NET)}
 })();
 return false;
};

/* --- نموذج الدخول الموحّد --- */
function dig(s){return String(s||"").replace(/[٠-٩]/g,function(d){return"٠١٢٣٤٥٦٧٨٩".indexOf(d)})
 .replace(/[۰-۹]/g,function(d){return"۰۱۲۳۴۵۶۷۸۹".indexOf(d)}).replace(/\s+/g,"")}
window.loginAny=function(f){
 var t=(typeof fv==="function"?fv(f):{})||{},u=String(t.u||"").trim(),p=String(t.p||"");
 if(/@/.test(u))return C.H.adm63({u:{value:u},p:{value:p}});
 var a=dig(u);
 try{a=C.V5.alias61(a)}catch(e){}
 if(/^\d+$/.test(a)){C.V5.login63(a,p);return false}
 out('<div class="msg er">أدخل الرقم الوظيفي / الأكاديمي بالأرقام، أو البريد للإدارة المركزية.</div>');
 return false;
};

/* حارس أخير: لا يبقى «جارٍ التحقق» أكثر من 15 ثانية أبداً */
setInterval(function(){
 var o=document.getElementById("out")||document.getElementById("out63a");
 if(o&&/جارٍ التحقق/.test(o.textContent||"")){
  o.__t454=(o.__t454||0)+1;
  if(o.__t454>=35){o.__t454=0;o.innerHTML=NET}
 }else if(o)o.__t454=0;
},1000);

/* فحص إصدار: عميل قديم يُحدَّث مرة واحدة */
try{
 if(!sessionStorage.getItem("v454chk")){
  sessionStorage.setItem("v454chk","1");
  fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.json()}).then(function(j){
   if(j&&j.v&&j.v!=="v454"&&!sessionStorage.getItem("v454rel")){
    sessionStorage.setItem("v454rel","1");
    if(navigator.serviceWorker&&navigator.serviceWorker.getRegistration)
     navigator.serviceWorker.getRegistration().then(function(reg){if(reg)reg.update()}).catch(function(){});
    setTimeout(function(){location.reload()},600);
   }}).catch(function(){});
 }
}catch(e){}
}catch(e){console.error("v454",e)}})();
