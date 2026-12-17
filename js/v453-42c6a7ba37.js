/* v453: ضمان صلب لانتهاء «جارٍ التحقق» — حارس زمني على كل مسارات الدخول (رقم/بريد):
   إن بقيت رسالة التحقق 15 ثانية تُستبدل برسالة عربية واضحة مع إمكان إعادة المحاولة،
   وإن نجح الدخول بعدها تُفتح البوابة كالمعتاد. + فحص إصدار: إن كان العميل على حزمة قديمة
   يُعاد تحميل الصفحة مرة واحدة للحصول على الجديد (يمنع بقاء إصلاحات الدخول دون وصول). */
window.__v453=1;(function(){try{
var C=window.__c51;if(!C||!C.V5||!C.H)return;
var NET='<div class="msg er">تعذّر إكمال الدخول بسبب ازدحام الخادم. انتظر قليلاً ثم أعد المحاولة مرة واحدة.</div>';
function spinner(){var o=document.getElementById("out")||document.getElementById("out63a");
 return o&&/جارٍ التحقق|جار التحقق/.test(o.textContent||"")?o:null}
function watch(){var n=0;var iv=setInterval(function(){n++;
 if(!spinner()){clearInterval(iv);return}
 if(n>=15){clearInterval(iv);var o=spinner();if(o)o.innerHTML=NET}},1000)}
var origLogin=C.V5.login63;
C.V5.login63=function(a,p){watch();return origLogin(a,p)};
var origAdm=C.H.adm63;
C.H.adm63=function(f){watch();return origAdm(f)};
/* فحص الإصدار مرة عند الإقلاع */
try{
 if(!sessionStorage.getItem("v453chk")){
  sessionStorage.setItem("v453chk","1");
  fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.json()}).then(function(j){
   if(j&&j.v&&j.v!=="v453"&&!sessionStorage.getItem("v453rel")){
    sessionStorage.setItem("v453rel","1");
    if(navigator.serviceWorker&&navigator.serviceWorker.getRegistration)
     navigator.serviceWorker.getRegistration().then(function(reg){if(reg)reg.update()}).catch(function(){});
    setTimeout(function(){location.reload()},600);
   }}).catch(function(){});
 }
}catch(e){}
}catch(e){console.error("v453",e)}})();
