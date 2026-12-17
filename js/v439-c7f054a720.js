/* v439: تأكيد داخل الصفحة بخطوتين لإعادة تعيين كلمة المرور وإرسال البريد — لا confirm() أصلي (يُلغى آلياً في المتصفح) */
window.__v439=1;(function(){function apply(){try{var C=window.__c51;if(!C||!C.V5||!C.V5.h)return;var H=C.V5.h;
function say(m){try{toast(m)}catch(e){}}
function armBtn(label){var b=document.activeElement;if(b&&b.tagName==="BUTTON"&&!b.dataset.v439){b.dataset.v439=b.textContent;b.textContent=label;setTimeout(function(){if(b.dataset.v439){b.textContent=b.dataset.v439;delete b.dataset.v439}},20000)}}
/* إرسال البريد: بعد التأكيد الثاني داخل الصفحة يُمرَّر force حتى لا يظهر confirm التكرار داخل send0 */
var forceUntil=0;
if(C.V5.send64&&!C.V5.send64._v439){var _send=C.V5.send64;
 C.V5.send64=function(id,type,opt){if(Date.now()<forceUntil&&!(opt&&opt.auto)){opt=Object.assign({},opt||{},{force:1})}return _send.call(this,id,type,opt)};
 C.V5.send64._v439=1}
/* إعادة تعيين كلمة المرور: ضغطة أولى تُسلّح، ثانية خلال ٢٠ ثانية تنفّذ */
if(H.reset63&&!H.reset63._v439){var _reset=H.reset63,armedR=null;
 H.reset63=function(ref){var key=String(ref);
  if(!armedR||armedR.key!==key||Date.now()-armedR.at>20000){armedR={key:key,at:Date.now()};
   armBtn("اضغط مرة أخرى للتأكيد");
   say("إعادة تعيين كلمة المرور للحساب "+key+"؟ ستُولَّد كلمة مرور أولى جديدة ويُلزم صاحبها بتغييرها. اضغط «إعادة التعيين» مرة أخرى للتأكيد.");
   return}
  armedR=null;var oc=window.confirm;window.confirm=function(){return true};
  try{return _reset.call(this,ref)}finally{window.confirm=oc}};
 H.reset63._v439=1}
/* إرسال البريد الفردي: خطوتان، والثانية تتجاوز تأكيد «أُرسل سابقاً» */
if(H.mail64&&!H.mail64._v439){var _mail=H.mail64,armedM=null;
 H.mail64=function(id,type){var key=String(id)+"|"+String(type||"");
  if(!armedM||armedM.key!==key||Date.now()-armedM.at>20000){armedM={key:key,at:Date.now()};
   armBtn("اضغط مرة أخرى للتأكيد");
   say("إرسال البريد الرسمي إلى الحساب "+id+"؟ اضغط «إرسال البريد» مرة أخرى للتأكيد.");
   return}
  armedM=null;forceUntil=Date.now()+120000;return _mail.call(this,id,type)};
 H.mail64._v439=1}
/* الإرسال الجماعي مؤكَّد بخطوتين أصلاً (v423): فقط تجاوز confirm التكرار لكل حساب */
if(H.bulk64&&!H.bulk64._v439){var _bulk=H.bulk64;
 H.bulk64=function(){forceUntil=Date.now()+180000;return _bulk.call(this)};
 H.bulk64._v439=1}
/* طابور الرسائل: خطوتان بدل confirm */
if(H.flush65&&!H.flush65._v439){var _flush=H.flush65,armedF=0;
 H.flush65=function(){if(!armedF||Date.now()-armedF>20000){armedF=Date.now();
   armBtn("اضغط مرة أخرى للتأكيد");
   say("إرسال رسائل الطابور الآن؟ تأكد أنها لم تُرسل من قبل في «سجل الإرسال». اضغط مرة أخرى للتأكيد.");
   return}
  armedF=0;forceUntil=Date.now()+180000;var oc=window.confirm;window.confirm=function(){return true};
  try{return _flush.call(this)}finally{window.confirm=oc}};
 H.flush65._v439=1}
}catch(e){console.error("v439",e)}}apply();var n=0,t=setInterval(function(){apply();if(++n>60)clearInterval(t)},1000);window.addEventListener('hashchange',apply);})();
