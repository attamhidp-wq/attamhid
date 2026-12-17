/* v456: إصلاحان جذريان.
   1) عامل خدمة v455 كانت صياغته مكسورة فلا يتحدث أبداً وتبقى الواجهة القديمة؛
      أُصلح في sw.js، وهنا تسجيل فوري دون ذاكرة HTTP وإعادة تحميل واحدة عند التبدل.
   2) الدخول: مسار الموظفين كان يشترط وجود العضو في البيانات المحلية؛ بعد مسح
      بيانات المتصفح لا يوجد فيظهر «ازدحام الخادم» ولا يدخل. الآن تُجلب البيانات
      ثم يُستكمل الدخول، وكل رفض يظهر سببه العربي الدقيق لا رسالة عامة. */
(function(){try{window.__BUILD__='v461'}catch(e){}
try{if('serviceWorker' in navigator&&location.protocol==='https:'){
 setTimeout(function(){navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).then(function(r){return r.update()}).catch(function(){})},4000);
 var done=0;navigator.serviceWorker.addEventListener('controllerchange',function(){
  try{if(done||sessionStorage.getItem('ati_sw456'))return;
   var a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return;
   if(/exam|quiz|test/i.test(location.hash))return;
   done=1;sessionStorage.setItem('ati_sw456','1')}catch(e){}});
}}catch(e){}
var C=window.__c51;if(!C||!C.V5)return;
function out(h){var o=document.getElementById('out')||document.getElementById('out63a');if(o)o.innerHTML=h}
function err(m){out('<div class="msg er">'+m+'</div>')}
/* سبب دقيق لكل حالة رفض من خادم المصادقة */
window.__loginErr456=function(status,body){
 var code=(body&&(body.error_code||body.code))||'';
 if(status===400||code==='invalid_credentials')return 'بيانات الدخول غير صحيحة: الرقم أو كلمة المرور لا يطابقان المسجل. تأكد منهما ثم حاول مرة واحدة.';
 if(status===401||status===403)return 'رفض خادم المصادقة الطلب (رمز '+status+'). أعد تحميل الصفحة ثم حاول؛ إن تكرر فأبلغ الإدارة بهذا الرمز.';
 if(status===429)return 'تجاوزت محاولات الدخول المسموحة مؤقتاً. انتظر بضع دقائق ثم حاول مرة واحدة.';
 if(status>=500)return 'خادم المصادقة متعثر الآن (رمز '+status+'). انتظر قليلاً ثم أعد المحاولة مرة واحدة.';
 if(!status)return 'تعذّر الوصول إلى خادم المصادقة: تحقق من اتصال الإنترنت ثم أعد المحاولة.';
 return 'تعذّر إكمال الدخول (رمز '+status+'). أعد المحاولة مرة واحدة، وإن تكرر فأبلغ الإدارة بهذا الرمز.';
};
/* الموظف: إن غابت بيانات العضوية محلياً (بعد مسح المتصفح) تُجلب ثم يُستكمل */
var fin=C.V5.finish63;
C.V5.finish63=async function(t){
 if(t&&t.role==='staff'){
  var loc=null;try{loc=(S.v51&&S.v51.members||[]).find(function(m){return String(m.id)===String(t.ref)})}catch(e){}
  if(!loc){
   out('<p class="mu">… نجح التحقق من كلمة المرور، جارٍ جلب بيانات عضويتك</p>');
   try{await Promise.race([sbPull(),new Promise(function(r){setTimeout(r,25000)})])}catch(e){}
   try{loc=(S.v51&&S.v51.members||[]).find(function(m){return String(m.id)===String(t.ref)})}catch(e){}
   if(!loc){err('نجح التحقق من كلمة المرور، لكن بيانات عضويتك لم تصل من الخادم بعد بسبب ازدحامه. انتظر دقيقة ثم سجّل الدخول مرة واحدة.');return}
  }
 }
 return fin(t);
};
})();
/* دخول الرقم برسائل سبب دقيقة (يستبدل مسار v454) */
(function(){var C=window.__c51;if(!C||!C.V5)return;
function out(h){var o=document.getElementById('out')||document.getElementById('out63a');if(o)o.innerHTML=h}
C.V5.login63=async function(ident,password){
 out('<p class="mu">… جارٍ التحقق</p>');
 var ref=String(ident||'').replace(/\s+/g,'');if(ref==='12026009')ref='12026008';
 var role=/^\d{9}$/.test(ref)?'student':/^1\d{7}$/.test(ref)?'faculty':/^2\d{7}$/.test(ref)?'staff':null;
 if(!role){out('<div class="msg er">الرقم غير مكتمل: أدخل الرقم الأكاديمي أو الوظيفي كاملاً بالأرقام.</div>');return}
 if(!password){out('<div class="msg er">أدخل كلمة المرور.</div>');return}
 var base=(typeof sb!=='undefined'&&sb&&sb.supabaseUrl)||'https://ttuelhswxyjbjdnydmns.supabase.co';
 var key=(typeof sb!=='undefined'&&sb&&(sb.supabaseKey||sb.supabaseAnonKey))||'';
 if(!key){out('<div class="msg er">تعذّر تهيئة الاتصال بخادم المصادقة في هذه الصفحة. أعد تحميل الصفحة ثم حاول.</div>');return}
 var ctl=('AbortController' in window)?new AbortController():null;
 var t=ctl?setTimeout(function(){try{ctl.abort()}catch(e){}},30000):null;
 var r=null;
 try{
  var res=await fetch(base+'/auth/v1/token?grant_type=password',{method:'POST',
   headers:{'apikey':key,'Content-Type':'application/json'},
   body:JSON.stringify({email:ref+'@acc.attamhid.invalid',password:password}),
   signal:ctl?ctl.signal:undefined});
  var j=await res.json().catch(function(){return{}});
  r={status:res.status,body:j};
 }catch(e){
  if(t)clearTimeout(t);
  out('<div class="msg er">'+(e&&e.name==='AbortError'
   ?'انتهت مهلة الاتصال بخادم المصادقة (٣٠ ثانية) دون رد. انتظر قليلاً ثم حاول مرة واحدة.'
   :'تعذّر الوصول إلى خادم المصادقة: تحقق من اتصال الإنترنت ثم أعد المحاولة.')+'</div>');
  return;
 }
 if(t)clearTimeout(t);
 if(!r||r.status!==200||!r.body||!r.body.access_token||!r.body.user){
  out('<div class="msg er">'+window.__loginErr456(r?r.status:0,r?r.body:null)+'</div>');return;
 }
 try{
  var exp=Math.floor(Date.now()/1000)+(r.body.expires_in||3600);
  var sess={access_token:r.body.access_token,refresh_token:r.body.refresh_token,expires_in:r.body.expires_in||3600,expires_at:exp,token_type:'bearer',user:r.body.user};
  localStorage.setItem('sb-ttuelhswxyjbjdnydmns-auth-token',JSON.stringify(sess));
  window.__sess454=sess;
  if(typeof sb!=='undefined'&&sb&&sb.auth&&sb.auth.setSession)
   Promise.race([sb.auth.setSession({access_token:r.body.access_token,refresh_token:r.body.refresh_token}),
    new Promise(function(x){setTimeout(x,2500)})]).catch(function(){});
 }catch(e){}
 var meta=(r.body.user.user_metadata)||{};
 if(meta.role)role=meta.role;if(meta.ref_id)ref=String(meta.ref_id);
 try{C.V5.fn63({action:'mc_status'}).then(function(mc){
  if(mc&&mc.ok&&mc.must_change){
   var st={role:mc.role||role,ref:mc.ref_id||ref,units:null};C.V5.mc63=st;
   try{sessionStorage.setItem('mc63',JSON.stringify(st))}catch(e){}
   try{me=null}catch(e){}location.hash='#/pwchange';go();
  }}).catch(function(){})}catch(e){}
 await C.V5.finish63({role:role,ref:ref});
};
})();
