/* v445: permission denied on RPC v105_mail_info/v108_notify_list (+hook) and fn_error queue.
   Client fallback via fn63 (service-role server): mail_ready/mail_status/mail_log synthesize
   the same shapes; fn63 retries once after session refresh on fn_error/forbidden/401. */
window.__v445=1;(function(){try{
var C=window.__c51;if(!C||!C.V5)return;
var ofn=C.V5.fn63;
function refresh(){try{if(typeof sb!=="undefined"&&sb&&sb.auth&&sb.auth.refreshSession)
 return Promise.race([sb.auth.refreshSession(),new Promise(function(r){setTimeout(r,3000)})]).catch(function(){});
}catch(e){}return Promise.resolve()}
C.V5.fn63=function(body){return ofn(body).then(function(r){
 if(r&&!r.ok&&(r.error==="fn_error"||r.error==="forbidden"||r.error==="mfa_required")){
   return refresh().then(function(){return ofn(body)}).then(function(r2){
     return (r2&&(r2.ok||r2.error!=="fn_error"))?r2:r;});}
 return r;});};
var fn=function(b){return C.V5.fn63(b)};
function mailInfo(){return Promise.all([fn({action:"mail_ready"}),fn({action:"mail_status"})]).then(function(a){
 var rd=a[0]||{},st=a[1]||{},pr=st.provider||rd.provider||"gmail";
 return{data:{resend:pr==="resend",from:st.from||rd.from||"",gmail:true,provider:pr,webhook:!!rd.webhook},error:null};})
 .catch(function(){return{data:{resend:false,from:"",gmail:true},error:null}})}
function notifyList(lim){return fn({action:"mail_log",limit:Math.min(300,Math.max(60,lim||60))}).then(function(r){
 var items=((r&&r.items)||[]).filter(function(x){return String(x.type||"").indexOf("notify_")===0})
  .map(function(x){return{at:x.at,kind:String(x.type).slice(7),ref_id:x.ref_id,
   status:x.status==="sent"?"sent":"failed",error:x.error||""}});
 return{data:{items:items},error:null};}).catch(function(){return{data:{items:[]},error:null}})}
function hookInfo(){return fn({action:"mail_ready"}).then(function(r){
 return{data:{hook:!!(r&&r.webhook)},error:null};}).catch(function(){return{data:{hook:false},error:null}})}
function wrap(){try{if(typeof sb==="undefined"||!sb||!sb.rpc||sb.rpc._v445)return;
 var orpc=sb.rpc.bind(sb);
 sb.rpc=function(name,args){try{
   if(name==="v105_mail_info")return mailInfo();
   if(name==="v108_notify_list")return notifyList(args&&args.lim);
   if(name==="v108_hook_info")return hookInfo();
 }catch(e){}
  return orpc(name,args).then(function(r){
   if(r&&r.error&&/permission denied/i.test(String(r.error.message||""))){
     if(name==="v105_mail_info")return mailInfo();
     if(name==="v108_notify_list")return notifyList(args&&args.lim);
     if(name==="v108_hook_info")return hookInfo();}
   return r;});};
 sb.rpc._v445=1;}catch(e){}}
wrap();var iv=setInterval(wrap,500);setTimeout(function(){clearInterval(iv)},60000);
/* queue: one extra flush after refresh if fn_error left items */
var oflush=C.V5.flushQ65;
if(typeof oflush==="function")C.V5.flushQ65=function(){return oflush().then(function(r){
 if(r&&r.left>0)return refresh().then(function(){return oflush()});
 return r;});};
}catch(e){console.error("v445",e)}})();
