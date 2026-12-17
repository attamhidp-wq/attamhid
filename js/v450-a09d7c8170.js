/* v450: تسريع الدخول جذرياً — قياس 2026-12-17 22:22-22:28: بوابة Supabase ‏0.3-0.6s، GoTrue token ‏1.0-1.4s،
   بينما fn63 login ‏29-60+s وPostgREST ‏2-21s (تشبّع مجمّع NANO). المسار القديم: fn63 login (4-6 استعلامات متسلسلة،
   إلغاء العميل بعد 20s لا يوقف عمل الخادم فيتراكم على المجمّع) ثم setSession ثم سحب بوابة متسلسل بلا مهلات = «جارٍ التحقق» دقائق.
   الجديد: دخول مباشر GoTrue بالرقم (ref@acc.attamhid.invalid) بمهلة 25s، فحص must_change/الدور بسباق 6s لا يحجب الدخول
   (ويستمر بالخلفية + فحص v421 عند الإقلاع/تغيّر المسار)، دخول البوابة فوراً والسحب بالخلفية متوازياً بمهلات،
   والإدارة المركزية: signIn بمهلة 30s + فحص دور بسباق 6s + MFA بمهلة 30s (قواعد MFA/تغيير كلمة المرور كما هي). */
window.__v450=1;(function(){try{
var C=window.__c51;if(!C||!C.V5||!C.H)return;
function to(p,ms){return Promise.race([p,new Promise(function(_,rj){setTimeout(function(){rj(new Error("timeout"))},ms)})])}
function out(h){var o=document.getElementById("out")||document.getElementById("out63a");if(o)o.innerHTML=h}
var BAD='<div class="msg er">بيانات الدخول غير صحيحة / Invalid credentials</div>';
var NET='<div class="msg er">تعذّر إكمال الدخول بسبب ازدحام الخادم. انتظر قليلاً ثم أعد المحاولة مرة واحدة.</div>';
function kind(ref){return /^\d{9}$/.test(ref)?"student":/^1\d{7}$/.test(ref)?"faculty":/^2\d{7}$/.test(ref)?"staff":null}

/* --- سحب متوازٍ بمهلات بدل المتسلسل بلا مهلات --- */
try{
sbPubPull=async function(){if(typeof sb==="undefined"||!sb)return;
 var jobs=["programs","news","lib"].map(function(e){return to(sb.from(COLS[e]).select("data"),20000).then(function(r){if(r&&!r.error&&r.data&&r.data.length)S[e]=r.data.map(function(x){return x.data})}).catch(function(){})});
 jobs.push(to(sb.from("settings").select("key,data"),20000).then(function(r){((r&&r.data)||[]).forEach(sbApplySet)}).catch(function(){}));
 await Promise.all(jobs);try{save0();go()}catch(e){}};
sbPull=async function(){await Promise.all(Object.entries(COLS).map(function(en){var a=en[0],e=en[1];
 return to(sb.from(e).select("id,data"),30000).then(function(r){if(!r||r.error||!r.data)return;
  sbKnown[e]=new Set(r.data.map(function(t){return t.id}));
  S[a]=r.data.map(function(t){var x=(S[a]||[]).find(function(y){return sbId(y)==t.id});return x&&x.pass?Object.assign({},t.data,{pass:x.pass}):t.data});
 }).catch(function(){})}));
 try{save()}catch(e){} try{await to(sbPush(),30000)}catch(e){}};
}catch(e){console.error("v450 pull",e)}

/* --- إنهاء الدخول: البوابة فوراً، السحب بالخلفية (الخصوصية: نفس تصفية sbUserPull الأصلية) --- */
var origFinish=C.V5.finish63;
C.V5.finish63=async function(t){
 try{flash=""}catch(e){}
 if(t.role==="student"||t.role==="faculty"){
  sbAdmin=false;me={r:t.role,id:t.ref};sbUser={role:t.role,ref_id:t.ref};
  location.hash=t.role==="student"?"#/student":"#/fp";go();
  (async function(){try{await sbUserPull(t.role,t.ref);
    if(t.role==="faculty"&&S.faculty[0]&&S.faculty[0].active===false){await sb.auth.signOut();me=null;location.hash="#/login";go();out(BAD);return}
    go()}catch(e){console.warn("v450 userpull",e)}})();
  return;
 }
 if(t.role==="staff"){
  var n=null;
  try{var r=await to(sb.from("v51_members").select("id,data").eq("id",t.ref).maybeSingle(),12000);n=r&&r.data}catch(e){}
  if(!n){var loc=(S.v51&&S.v51.members||[]).find(function(m){return String(m.id)===String(t.ref)});if(loc)n={id:loc.id,data:loc}}
  if(n&&n.data&&n.data.active!==0&&String(n.data.active)!=="false"){
   var a=(S.v51.members||[]).find(function(m){return m.id===n.id});
   if(a)Object.assign(a,n.data);else{S.v51.members.push(n.data);a=S.v51.members.find(function(m){return m.id===n.id})}
   var units=[a.unitId].concat(a.units||[]).filter(function(x,i,arr){var u=null;try{u=C.unit(x)}catch(e){}return x&&arr.indexOf(x)===i&&u&&!u.deleted&&!u.portalOff});
   if(units.length===1)return C.V5.enterUnit63(a.id,units[0]);
   if(units.length>1){C.V5.pick63={m:a.id,units:units};location.hash="#/unit";go();return}
  }
  try{await sb.auth.signOut()}catch(e){} out(BAD);return;
 }
 return origFinish(t);
};
/* دخول جهة إدارية: لا انتظار سحب كل الجداول قبل فتح البوابة */
var origEnter=C.V5.enterUnit63;
C.V5.enterUnit63=async function(id,unit){
 var n=(S.v51&&S.v51.members||[]).find(function(m){return m.id===id});
 if(!n)return origEnter(id,unit);
 try{flash=""}catch(e){}
 C.V5.pick63=null;me={r:"admin",unit:unit,mid:n.id};C.V5.staffSb=1;sbAdmin=true;
 try{sessionStorage.setItem("v51m",JSON.stringify(me));sessionStorage.setItem("tw",n.id+"@"+C.unitName(unit))}catch(e){}
 tab=C.V5.firstTab();location.hash="#/admin";go();
 (async function(){try{await sbPull()}catch(e){console.warn("v450 staffpull",e)}
  try{C.aud("دخول بوابة جهة إدارية",n.id,n.name+" · "+C.unitName(unit))}catch(e){}
  try{go()}catch(e){}})();
};

/* --- دخول الرقم: GoTrue مباشرة (‏~1s مقاساً) بدل fn63 login (‏29-60+s) --- */
C.V5.login63=async function(ident,password){
 out('<p class="mu">… جارٍ التحقق</p>');
 var ref=String(ident||"").replace(/\s+/g,"");if(ref==="12026009")ref="12026008";
 var role=kind(ref);
 if(!role||!password){out(BAD);return}
 var au=null;
 try{au=await to(sb.auth.signInWithPassword({email:ref+"@acc.attamhid.invalid",password:password}),25000)}catch(e){console.error("v450 signin",e)}
 if(au&&au.error&&/invalid|credentials|password/i.test(String(au.error.message||""))){out(BAD);return}
 if(!au||au.error||!au.data||!au.data.user){out(NET);return}
 var meta=(au.data.user.user_metadata)||{};
 if(meta.role)role=meta.role; if(meta.ref_id)ref=String(meta.ref_id);
 /* must_change/الدور من الخادم بسباق قصير؛ إن تأخر المجمّع لا يُحجب الدخول ويستمر الفحص بالخلفية */
 var mcP=C.V5.fn63({action:"mc_status"}).catch(function(){return null});
 var mc=await Promise.race([mcP,new Promise(function(r){setTimeout(function(){r(null)},6000)})]);
 if(mc&&mc.ok){
  if(mc.role)role=mc.role; if(mc.ref_id)ref=String(mc.ref_id);
  if(mc.must_change){var st={role:role,ref:ref,units:null};C.V5.mc63=st;
   try{sessionStorage.setItem("mc63",JSON.stringify(st))}catch(e){}
   location.hash="#/pwchange";go();return}
 }else{
  mcP.then(function(r){if(r&&r.ok&&r.must_change){var st={role:r.role||role,ref:r.ref_id||ref,units:null};C.V5.mc63=st;
   try{sessionStorage.setItem("mc63",JSON.stringify(st))}catch(e){}
   try{me=null}catch(e){} location.hash="#/pwchange";go()}});
  try{C.V5.mcCheck421&&setTimeout(C.V5.mcCheck421,9000)}catch(e){}
 }
 await C.V5.finish63({role:role,ref:ref});
};

/* --- الإدارة المركزية: مهلات قصوى قصيرة بدل 90+8+60 --- */
C.H.adm63=function(f){var u=String((f.u&&f.u.value)||"").trim().toLowerCase(),p=String((f.p&&f.p.value)||"");
 if(typeof sb==="undefined"||!sb){out('<div class="msg er">تعذّر الاتصال بالخادم.</div>');return false}
 out('<p class="mu">… جارٍ التحقق</p>');
 (async function(){
  var au=null;
  try{au=await to(sb.auth.signInWithPassword({email:u,password:p}),30000)}catch(e){console.error("v450 adm signin",e)}
  if(au&&au.error&&/invalid|credentials|password/i.test(String(au.error.message||""))){out(BAD);return}
  if(!au||au.error||!au.data||!au.data.user){out(NET);return}
  var mc=await Promise.race([C.V5.fn63({action:"mc_status"}).catch(function(){return null}),
    new Promise(function(r){setTimeout(function(){r(null)},6000)})]);
  if(mc&&mc.ok&&mc.role&&mc.role!=="admin"){try{await sb.auth.signOut()}catch(e){}out(BAD);return}
  try{await to(C.V5.mfaStep63(),30000);return}catch(e){console.error("v450 adm mfa",e)}
  out(NET);
 })();return false};
}catch(e){console.error("v450",e)}})();
