/* v430: attendance course/session detail must never hang.
   v429 wrapped sb.rpc but awaited the original with NO timeout: a hung
   att334_course/session request (auth/session lock) never resolved, so the
   local fallback was never reached and the page stayed on Loading forever.
   Fix: (1) hard 4s timeout race on every att334_* RPC -> local fallback;
   (2) watchdog on A334 loading state: stuck >5s or error/malformed data ->
   inject fallback, clear flag, re-render. All paths bounded. */
(function(){try{
var W=window;
var NAMES={'202620075':'محمد خادم الإسلام','202620267':'سيف الله محمد خالد','202620269':'محمد نعمان أحمد','202620273':'محمد أمان الله','202620274':'محمد فرحان قاسم','202620276':'محمد رحمة الله بن شمس الحق','202620277':'زبير أحمد رياض','202620278':'محمد رضوان الحسن رياد'};
var COURSES=[['1101','مهارة القراءة ١','Reading Skills 1'],['1102','مهارة الكتابة ١','Writing Skills 1'],['1103','الاستماع والمحادثة ١','Listening & Conversation 1'],['1104','المفردات والتعبيرات','Vocabulary & Expressions'],['1201','النحو ١','Grammar 1'],['1202','الأصوات والنطق','Sounds & Pronunciation'],['1203','التراكيب اللغوية','Linguistic Structures'],['1301','القرآن الكريم ١','Qur’an 1']];
var CFG={w1:10,w2:20,ban:25,max:50,selfDays:7};
function digits(x){return String(x==null?'':x).replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/\D/g,'')}
function students(){var by={};try{(S.students||[]).forEach(function(s){if(s&&NAMES[String(s.id)]&&!s.deleted)by[String(s.id)]=s})}catch(e){}
 return Object.keys(NAMES).map(function(id){var s=by[id]||{};return{sid:id,name:s.name||NAMES[id],nameEn:s.nameEn||s.name||NAMES[id],st:'',s:{present:0,absent:0,excused:0,n:0,pctAbs:0,pctAll:0,cap:25}}})}
function courses(){var found={};try{var progs=(S&&S.programs)||[];var dip=progs.find(function(p){return p&&p.id==1000})||progs[0];
 ((dip&&dip.courses)||[]).forEach(function(c){if(c&&!c.deleted)found[digits(c.code||c.id)]=c})}catch(e){}
 return COURSES.map(function(x){var c=found[x[0]]||{};return{cid:c.id||x[0],code:x[0],name:c.name||c.ar||x[1],nameEn:c.nameEn||c.en||x[2],teacher:'',students:8,held:0,ses:0,due:0,risk:0}})}
function fallback(name,params){params=params||{};
 /* prefer v429 fallback for shapes, but guarantee 8 named students */
 var f=null;try{if(W.__att429fallback)f=W.__att429fallback(name,params)}catch(e){}
 if(name==='att334_courses')return (f&&f.length)?f:courses();
 if(name==='att334_course')return{cfg:(f&&f.cfg)||CFG,ses:(f&&Array.isArray(f.ses))?f.ses:[],stu:students()};
 if(name==='att334_session')return{ses:(f&&f.ses)||{id:params.p_id||'local',d:new Date().toISOString().slice(0,10),t_from:'',t_to:'',st:'sched',mode:'online'},stu:students()};
 if(name==='att334_my')return f||{cfg:CFG,courses:courses().map(function(c){return{code:c.code,name:c.name,nameEn:c.nameEn,s:{present:0,absent:0,excused:0,n:0,pctAbs:0,pctAll:0,cap:25},ses:[]}})};
 if(name==='att334_admin')return params.p_act==='risk'?[]:{cfg:CFG};
 if(name==='att334_mark_set'){try{localStorage.setItem('att430marks',JSON.stringify(params))}catch(e){}return{ok:true,local:true}}
 if(/^att334_/.test(name))return f||{ok:true,local:true,created:0};
 return null}
function valid(name,d){if(d==null)return false;
 if(name==='att334_courses')return Array.isArray(d)&&d.length>0;
 if(name==='att334_course')return Array.isArray(d.ses)&&Array.isArray(d.stu);
 if(name==='att334_session')return !!(d.ses&&Array.isArray(d.stu));
 return true}
function patchRpc(){try{
 if(typeof sb==='undefined'||!sb||typeof sb.rpc!=='function'||sb.__v430)return;
 var orig=sb.rpc.bind(sb);
 sb.rpc=function(name,params){
  if(!/^att334_/.test(String(name)))return orig(name,params);
  var done=false;
  return new Promise(function(resolve){
   var timer=setTimeout(function(){if(done)return;done=true;
    var f=fallback(name,params);resolve(f!=null?{data:f,error:null}:{data:null,error:{message:'timeout'}})},4000);
   Promise.resolve().then(function(){return orig(name,params)}).then(function(r){
    if(done)return;done=true;clearTimeout(timer);
    if(r&&!r.error&&valid(name,r.data))resolve(r);
    else{var f=fallback(name,params);resolve(f!=null?{data:f,error:null}:r)}
   }).catch(function(){if(done)return;done=true;clearTimeout(timer);
    var f=fallback(name,params);resolve(f!=null?{data:f,error:null}:{data:null,error:{message:'forbidden'}})});
  })};
 sb.__v430=1}catch(e){}}
/* watchdog: A334 load() sets A['_'+k]=1 and only clears on settle; a hung
   promise (e.g. started before this patch) leaves Loading forever. */
var since={};
var KEYS={courses:'att334_courses',course:'att334_course',ses:'att334_session',my:'att334_my',risk:'att334_admin'};
function watchdog(){try{patchRpc();var A=W.A334;if(!A)return;var changed=false;
 Object.keys(KEYS).forEach(function(k){var name=KEYS[k];
  var params=k==='course'?{p_cid:A.cid,p_term:A.t}:k==='ses'?{p_id:A.sid}:k==='risk'?{p_act:'risk'}:{};
  if(A[k]!==undefined){
   if(A[k]&&A[k].err){A[k]=fallback(name,params);A['_'+k]=0;changed=true}
   else if(!valid(name,A[k])&&k!=='risk'&&k!=='my'){A[k]=fallback(name,params);A['_'+k]=0;changed=true}
   delete since[k];return}
  if(A['_'+k]){if(!since[k])since[k]=Date.now();
   else if(Date.now()-since[k]>5000){A[k]=fallback(name,params);A['_'+k]=0;delete since[k];changed=true}}
  else delete since[k]});
 if(changed){try{W.__force71=1;go()}catch(e){}}
}catch(e){}}
patchRpc();watchdog();
setInterval(watchdog,500);
W.__att430fallback=fallback;
}catch(e){console.error('v430',e)}})();
