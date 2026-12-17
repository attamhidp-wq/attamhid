/* v452: جذر بقاء «جارٍ التحقق» — نموذج الدخول ينادي window.loginAny الذي كان يستدعي login() الداخلية القديمة
   (مسار fn63 البطيء 29-60+s) لا V5.login63 المسرّعة في v450/v451، فلم يصل الإصلاح للنموذج أصلاً.
   الآن loginAny نفسه يوجّه: بريد→adm63، رقم→login63 المباشر GoTrue (~1-2s مقاساً)، اسم مستعار→rpc بمهلة 8s ثم login63. */
window.__v452=1;(function(){try{
var C=window.__c51;if(!C||!C.V5||!C.H)return;
function out(h){var o=document.getElementById("out")||document.getElementById("out63a");if(o)o.innerHTML=h}
function dig(s){return String(s||"").replace(/[٠-٩]/g,function(d){return"٠١٢٣٤٥٦٧٨٩".indexOf(d)}).replace(/[۰-۹]/g,function(d){return"۰۱۲۳۴۵۶۷۸۹".indexOf(d)}).replace(/\s+/g,"")}
window.loginAny=function(f){
 var t=(typeof fv==="function"?fv(f):{})||{},u=String(t.u||"").trim(),p=String(t.p||"");
 if(/@/.test(u))return C.H.adm63({u:{value:u},p:{value:p},__direct:1});
 var a=dig(u);
 if(/^\d+$/.test(a)){try{a=C.V5.alias61(a)}catch(e){} C.V5.login63(a,p);return false}
 var e=a;try{e=C.V5.alias61(a)}catch(x){}
 if(/^\d+$/.test(e)){C.V5.login63(e,p);return false}
 out('<p class="mu">… جارٍ التحقق</p>');
 var done=false;
 var timer=setTimeout(function(){if(!done){done=true;out('<div class="msg er">تعذّر إكمال الدخول بسبب ازدحام الخادم. انتظر قليلاً ثم أعد المحاولة مرة واحدة.</div>')}},8000);
 try{sb.rpc("v61_alias",{ident:a}).then(function(r){if(done)return;done=true;clearTimeout(timer);
  var v=r&&r.data;if(v&&/^\d+$/.test(v))C.V5.login63(v,p);
  else out('<div class="msg er">أدخل الرقم الوظيفي / الأكاديمي بالأرقام.</div>');
 }).catch(function(){if(done)return;done=true;clearTimeout(timer);out('<div class="msg er">أدخل الرقم الوظيفي / الأكاديمي بالأرقام.</div>')});
 }catch(x){clearTimeout(timer);out('<div class="msg er">أدخل الرقم الوظيفي / الأكاديمي بالأرقام.</div>')}
 return false};
}catch(e){console.error("v452",e)}})();
