/* v443: exact cancelled origin = send0 in live v51x2 bundle: after await mail-log query, if(last && !opt.force) if(!confirm("أُرسل هذا البريد لهذا الحساب سابقاً...")) return {error:"cancelled"}.
   v441 suppressed confirm only synchronously (finally restored it before the await resolved), and force injection could miss. Fix at origin: that specific duplicate-quota confirm always returns true (in-page two-step already confirmed); all other confirms unchanged. */
window.__v443=1;(function(){var oc=window.confirm;
window.confirm=function(m){try{if(typeof m==="string"&&(m.indexOf("أُرسل هذا البريد لهذا الحساب سابقاً")===0||m.indexOf("This email was already sent to this account at")===0))return true}catch(e){}
 return oc.apply(window,arguments)};
window.confirm._v443=1;})();
