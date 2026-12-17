/* v441: single OUTER wrapper — root cause of cancelled mail: v439's 1s re-apply could re-wrap OUTSIDE v440's observe wrapper, so press1 armed v439 only, press2 executed before v440 ever armed force => send0 duplicate confirm() native-cancelled.
   Fix: one outermost two-step wrapper (re-applied whenever anything wraps outside it). Press1 arms only. Press2 sets force, suppresses native confirm, and invokes the inner chain repeatedly (double-invoke at minimum: 1st arms the inner v439 two-step, 2nd executes it; extra invokes only if re-wrapping stacked more two-step layers, stopping as soon as execution is detected via sendHook65/send64/confirm) => exactly one real send/reset, with force injected at sendHook65/send64. */
window.__v441=1;(function(){var forceUntil=0,armed={},execSignal=0;
function say(m){try{toast(m)}catch(e){}}
function armBtn(){var b=document.activeElement;if(b&&b.tagName==="BUTTON"&&!b.dataset.v441){b.dataset.v441=b.textContent;b.textContent="اضغط مرة أخرى للتأكيد";setTimeout(function(){if(b.dataset.v441){b.textContent=b.dataset.v441;delete b.dataset.v441}},20000)}}
function wrapForce(C){
 if(C.V5.sendHook65&&!C.V5.sendHook65._v441){var _hook=C.V5.sendHook65;
  C.V5.sendHook65=function(send0,id,type,opt){execSignal++;opt=opt||{};
   if(Date.now()<forceUntil&&!opt.auto&&!opt.test)opt=Object.assign({},opt,{force:1});
   return _hook.call(this,send0,id,type,opt)};
  C.V5.sendHook65._v441=1}
 if(C.V5.send64&&!C.V5.send64._v441){var _send=C.V5.send64;
  C.V5.send64=function(id,type,opt){execSignal++;opt=opt||{};
   if(Date.now()<forceUntil&&!opt.auto&&!opt.test)opt=Object.assign({},opt,{force:1});
   return _send.call(this,id,type,opt)};
  C.V5.send64._v441=1}}
var LABELS={mail64:"إرسال البريد الرسمي",bulk64:"إرسال البريد الجماعي",flush65:"إرسال رسائل الطابور",reset63:"إعادة تعيين كلمة المرور",qDel65:"حذف الرسالة من الطابور"};
function wrapOuter(H,name){
 var cur=H[name];if(!cur||cur._v441)return;
 var inner=cur;
 var w=function(){var args=arguments,self=this;
  var key=name+"|"+Array.prototype.map.call(args,function(a){return String(a)}).join("|");
  var now=Date.now();
  if(!armed[key]||now-armed[key]>20000){armed[key]=now;armBtn();
   say((LABELS[name]||name)+"؟ اضغط مرة أخرى للتأكيد.");return}
  delete armed[key];forceUntil=now+180000;
  var oc=window.confirm;window.confirm=function(){execSignal++;return true};
  try{var before=execSignal,r;
   for(var i=0;i<8;i++){r=inner.apply(self,args);if(execSignal!==before)break}
   return r}
  finally{window.confirm=oc}};
 w._v441=1;H[name]=w}
function apply(){try{var C=window.__c51;if(!C||!C.V5||!C.V5.h)return;
 wrapForce(C);
 ["mail64","bulk64","flush65","reset63","qDel65"].forEach(function(n){wrapOuter(C.V5.h,n)});
}catch(e){console.error("v441",e)}}
apply();var n=0,t=setInterval(function(){apply();if(++n>120)clearInterval(t)},500);
window.addEventListener('hashchange',apply);})();
