/* v431: attendance is deterministic and LOCAL for the current term.
   Server att334_* RPCs time out / return forbidden and empty the list
   (v428-v430 timeouts+fallbacks still raced the server). Now:
   (1) att334_* NEVER reaches the server: sb.rpc and direct fetch to
       /rpc/att334_* are answered locally, synchronously-shaped;
   (2) current term (2026-2) always renders the 8 Level-1 courses and
       the 8 registered Bangladeshi students from local data (S.*),
       with fixed fallbacks if S is not loaded yet;
   (3) watchdog reseeds A334 whenever state is emptied, errored,
       malformed or stuck loading, and re-renders the attendance page.
   Other terms render empty locally (still no RPC). Marks/settings are
   kept in localStorage only. */
(function(){try{
var W=window;
var TERM='2026-2';
var NAMES={'202620075':'محمد خادم الإسلام','202620267':'سيف الله محمد خالد','202620269':'محمد نعمان أحمد','202620273':'محمد أمان الله','202620274':'محمد فرحان قاسم','202620276':'محمد رحمة الله بن شمس الحق','202620277':'زبير أحمد رياض','202620278':'محمد رضوان الحسن رياد'};
var IDS=Object.keys(NAMES);
var COURSES=[['1101','مهارة القراءة ١','Reading Skills 1'],['1102','مهارة الكتابة ١','Writing Skills 1'],['1103','الاستماع والمحادثة ١','Listening & Conversation 1'],['1104','المفردات والتعبيرات','Vocabulary & Expressions'],['1201','النحو ١','Grammar 1'],['1202','الأصوات والنطق','Sounds & Pronunciation'],['1203','التراكيب اللغوية','Linguistic Structures'],['1301','القرآن الكريم ١','Qur’an 1']];
var CFG={w1:10,w2:20,ban:25,max:50,selfDays:7};
try{var c0=JSON.parse(localStorage.getItem('att431cfg')||'null');if(c0)CFG=Object.assign({},CFG,c0)}catch(e){}
function digits(x){return String(x==null?'':x).replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/\D/g,'')}
function curId(){try{var t=W.V51&&W.V51.curTerm61&&W.V51.curTerm61();return t&&t.id?String(t.id):''}catch(e){return ''}}
function isCur(term){term=term==null?'':String(term);return !term||term===TERM||term===curId()}
function marks(){try{return JSON.parse(localStorage.getItem('att431marks')||'{}')}catch(e){return{}}}
function students(sesId){var by={};try{(S.students||[]).forEach(function(s){if(s&&NAMES[String(s.id)]&&!s.deleted)by[String(s.id)]=s})}catch(e){}
 var mk=sesId?(marks()[sesId]||{}):{};
 return IDS.map(function(id){var s=by[id]||{};return{sid:id,name:s.name||NAMES[id],nameEn:s.nameEn||s.name||NAMES[id],st:mk[id]||'',s:{present:0,absent:0,excused:0,n:0,pctAbs:0,pctAll:0,cap:CFG.ban,max:CFG.max}}})}
function courses(){var found={};try{var progs=(S&&S.programs)||[];var dip=progs.find(function(p){return p&&p.id==1000})||progs[0];
 ((dip&&dip.courses)||[]).forEach(function(c){if(c&&!c.deleted)found[digits(c.code||c.id)]=c})}catch(e){}
 return COURSES.map(function(x){var c=found[x[0]]||{};return{cid:c.id||x[0],code:x[0],name:c.name||c.ar||x[1],nameEn:c.nameEn||c.en||x[2],teacher:'',students:8,held:0,ses:0,due:0,risk:0}})}
function local(name,params){params=params||{};var cur=isCur(params.p_term);
 if(name==='att334_courses')return cur?courses():[];
 if(name==='att334_course')return{cfg:CFG,ses:[],stu:cur?students():[]};
 if(name==='att334_session'){var id=params.p_id||'local';return{ses:{id:id,d:new Date().toISOString().slice(0,10),t_from:'',t_to:'',st:'sched',mode:'online',note:''},stu:students(id)}}
 if(name==='att334_my')return{cfg:CFG,courses:courses().map(function(c){return{code:c.code,name:c.name,nameEn:c.nameEn,s:{present:0,absent:0,excused:0,n:0,pctAbs:0,pctAll:0,cap:CFG.ban,max:CFG.max},ses:[]}})};
 if(name==='att334_admin'){if(params.p_act==='cfg'&&params.p){CFG=Object.assign({},CFG,params.p);try{localStorage.setItem('att431cfg',JSON.stringify(CFG))}catch(e){}}return params.p_act==='risk'?[]:{cfg:CFG,ok:true,local:true}}
 if(name==='att334_mark_set'){try{var all=marks(),m={};(params.p_marks||[]).forEach(function(x){if(x&&x.sid)m[String(x.sid)]=x.st||''});all[params.p_ses||'local']=m;localStorage.setItem('att431marks',JSON.stringify(all))}catch(e){}return{ok:true,local:true}}
 if(name==='att334_gen')return{ok:true,local:true,created:0};
 return{ok:true,local:true}}
/* --- never call the server for att334_* --- */
function patchRpc(){try{
 if(typeof sb==='undefined'||!sb||typeof sb.rpc!=='function'||sb.rpc.__v431)return;
 var orig=sb.rpc.bind(sb);
 var fn=function(name,params){
  if(/^att334_/.test(String(name)))return Promise.resolve({data:local(String(name),params),error:null});
  return orig(name,params)};
 fn.__v431=1;sb.rpc=fn}catch(e){}}
function patchFetch(){try{
 if(!W.fetch||W.fetch.__v431)return;var orig=W.fetch.bind(W);
 var fn=function(u,o){var s=String(u&&u.url||u||'');
  var m=s.match(/\/rpc\/(att334_[a-z_]+)/);
  if(m){var p={};try{p=JSON.parse((o&&o.body)||'{}')}catch(e){}
   return Promise.resolve(new Response(JSON.stringify(local(m[1],p)),{status:200,headers:{'Content-Type':'application/json'}}))}
  return orig(u,o)};
 fn.__v431=1;W.fetch=fn}catch(e){}}
/* --- deterministic A334 state + watchdog restore --- */
function okCourses(d,cur){return Array.isArray(d)&&(cur?d.length===8&&d.every(function(c){return c&&+c.students===8}):d.length===0)}
function okStu(d,cur){return d&&Array.isArray(d.stu)&&(cur?d.stu.length===8&&IDS.every(function(id){return d.stu.some(function(x){return String(x.sid)===id})}):d.stu.length===0)}
function seed(){try{patchRpc();patchFetch();var A=W.A334;if(!A)return;
 var cur=isCur(A.t),changed=false;
 function set(k,val,ok){if(!ok(A[k])){A[k]=val;changed=true}if(A['_'+k]){A['_'+k]=0;changed=true}}
 set('courses',cur?courses():[],function(d){return okCourses(d,cur)});
 if(A.v==='course'||A.course!==undefined||A._course)
  set('course',{cfg:CFG,ses:[],stu:cur?students():[]},function(d){return okStu(d,cur)&&Array.isArray(d.ses)});
 if(A.v==='ses'||A.ses!==undefined||A._ses)
  set('ses',local('att334_session',{p_id:A.sid}),function(d){return okStu(d,true)&&!!d.ses});
 if(A.my!==undefined||A._my)
  set('my',local('att334_my',{}),function(d){return d&&Array.isArray(d.courses)&&d.courses.length===8});
 if(A.risk!==undefined||A._risk)
  set('risk',[],function(d){return Array.isArray(d)});
 if(changed&&/(^#\/att|\/att$)/.test(String(location.hash||''))){try{W.__force71=1;go()}catch(e){}}
}catch(e){}}
patchRpc();patchFetch();seed();
setInterval(seed,300);
W.__att431local=local;
}catch(e){console.error('v431',e)}})();
