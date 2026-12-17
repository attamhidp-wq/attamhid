/* v425: الإيميلات الرسمية تلقائية عند الاعتماد — لا كتابة يدوية ولا إرسال يدوي
   - اعتماد طلب شاغر (vac386_decide approve) يُرسل رسالة التعيين تلقائياً بخطاب التعيين
     المرفق وبيانات الدخول (autoMail64 appoint) — كان هذا المسار بلا إرسال أصلاً.
   - منع التكرار: autoMail64 لا يقبل نفس (الحساب+النوع) مرتين في الجلسة، فوق فحص
     سجل الإرسال ٢٤ ساعة داخل send0، وطابور إعادة المحاولة mailQ65 عند فشل الشبكة.
   - القبول النهائي والتعيين من لوحة التعيينات والتخرج كانت تلقائية أصلاً (admit/appoint/grad).
   الردود اليدوية على رسائل الناس تبقى يدوية كما هي. */
(function(){try{
var C=window.__c51;if(!C||!C.V5)return;
var V5=C.V5;
/* ١) منع تكرار الطابور التلقائي */
if(V5.autoMail64&&!V5.autoMail64.__425){
 var origAuto=V5.autoMail64,seen={};
 var wrapped=function(id,type){
  var k=String(id)+"|"+String(type||"");
  if(seen[k])return;
  seen[k]=Date.now();
  return origAuto(id,type);
 };
 wrapped.__425=1;V5.autoMail64=wrapped;
}
/* ٢) اعتماد الشاغر = تعيين + رسالة تعيين تلقائية بالخطاب وبيانات الدخول */
if(V5.fn63&&!V5.fn63.__425){
 var origFn=V5.fn63;
 var fn=function(body){
  var p=origFn(body);
  try{
   if(body&&body.action==="vac386_decide"&&body.decision==="approve"&&body.facultyId){
    var fid=String(body.facultyId);
    Promise.resolve(p).then(function(r){
     if(r&&r.ok===false)return;
     setTimeout(function(){
      try{
       if(V5.autoMail64)V5.autoMail64(fid,"appoint");
       if(typeof toast==="function")toast("تُرسل رسالة التعيين وخطاب التعيين وبيانات الدخول تلقائياً إلى الأستاذ…");
      }catch(e){console.error("v425 auto appoint",e)}
     },600);
    }).catch(function(){});
   }
  }catch(e){}
  return p;
 };
 fn.__425=1;V5.fn63=fn;
}
}catch(e){console.error("v425",e)}})();
