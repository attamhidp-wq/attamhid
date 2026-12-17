/* v440: mail cancelled root fix — mail64/bulk64 call internal send(), bypassing V5.send64 force wrapper (v439), so send0 duplicate confirm() native-cancelled => {error:"cancelled"}.
   Fix: inject force at V5.sendHook65 (every internal send passes through it) + V5.send64, after the in-page second press. No native confirm in mail/appointment path. */
window.__v440=1;(function(){var forceUntil=0,armed={};
function observe(name,key){var k=name+"|"+key,now=Date.now();
 if(armed[k]&&now-armed[k]<20000){delete armed[k];forceUntil=now+180000;return true}
 armed[k]=now;return false}
function apply(){try{var C=window.__c51;if(!C||!C.V5||!C.V5.h)return;var H=C.V5.h;
 /* every internal send() -> sendHook65(send0,id,type,opt): inject force here */
 if(C.V5.sendHook65&&!C.V5.sendHook65._v440){var _hook=C.V5.sendHook65;
  C.V5.sendHook65=function(send0,id,type,opt){opt=opt||{};
   if(Date.now()<forceUntil&&!opt.auto&&!opt.test)opt=Object.assign({},opt,{force:1});
   return _hook.call(this,send0,id,type,opt)};
  C.V5.sendHook65._v440=1}
 if(C.V5.send64&&!C.V5.send64._v440){var _send=C.V5.send64;
  C.V5.send64=function(id,type,opt){opt=opt||{};
   if(Date.now()<forceUntil&&!opt.auto&&!opt.test)opt=Object.assign({},opt,{force:1});
   return _send.call(this,id,type,opt)};
  C.V5.send64._v440=1}
 /* observe (do not block) the v439 two-step presses: 2nd press arms force before v439 executes */
 if(H.mail64&&!H.mail64._v440){var _mail=H.mail64;
  H.mail64=function(id,type){observe("mail",String(id)+"|"+String(type||""));return _mail.call(this,id,type)};
  H.mail64._v440=1}
 if(H.bulk64&&!H.bulk64._v440){var _bulk=H.bulk64;
  H.bulk64=function(){observe("bulk","all");return _bulk.call(this)};
  H.bulk64._v440=1}
 if(H.flush65&&!H.flush65._v440){var _flush=H.flush65;
  H.flush65=function(){observe("flush","all");return _flush.call(this)};
  H.flush65._v440=1}
 if(H.reset63&&!H.reset63._v440){var _reset=H.reset63;
  H.reset63=function(ref){observe("reset",String(ref));return _reset.call(this,ref)};
  H.reset63._v440=1}
 /* queue delete: two-step in-page, native confirm suppressed on 2nd press (synchronous) */
 if(H.qDel65&&!H.qDel65._v440){var _qdel=H.qDel65;
  H.qDel65=function(id){if(!observe("qdel",String(id))){
    try{toast("حذف الرسالة من طابور الإعادة؟ اضغط مرة أخرى للتأكيد.")}catch(e){}return}
   var oc=window.confirm;window.confirm=function(){return true};
   try{return _qdel.call(this,id)}finally{window.confirm=oc}};
  H.qDel65._v440=1}
}catch(e){console.error("v440",e)}}
apply();var n=0,t=setInterval(function(){apply();if(++n>60)clearInterval(t)},1000);
window.addEventListener('hashchange',apply);})();
