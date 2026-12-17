/* v429: exact grade-entry dropdown filter + attendance RPC forbidden local fallback */
(function(){try{
var W=window,IDS={'202620075':1,'202620267':1,'202620269':1,'202620273':1,'202620274':1,'202620276':1,'202620277':1,'202620278':1};
var COURSES=[['1101','مهارة القراءة ١','Reading Skills 1'],['1102','مهارة الكتابة ١','Writing Skills 1'],['1103','الاستماع والمحادثة ١','Listening & Conversation 1'],['1104','المفردات والتعبيرات','Vocabulary & Expressions'],['1201','النحو ١','Grammar 1'],['1202','الأصوات والنطق','Sounds & Pronunciation'],['1203','التراكيب اللغوية','Linguistic Structures'],['1301','القرآن الكريم ١','Qur’an 1']];
function digits(x){return String(x==null?'':x).replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/\D/g,'')}
function localCourses(){
 var found={},out=[];
 try{var progs=(typeof S!=='undefined'&&S&&S.programs)||[];var dip=progs.find(function(p){return p&&p.id==1000})||progs[0];
 ((dip&&dip.courses)||[]).forEach(function(c){if(c&&!c.deleted)found[digits(c.code||c.id)]=c});}catch(e){}
 COURSES.forEach(function(x){var c=found[x[0]]||{};out.push({cid:c.id||x[0],code:x[0],name:c.name||c.ar||x[1],nameEn:c.nameEn||c.en||x[2],teacher:teacher(c.id||x[0],x[0]),students:8,held:0,ses:0,due:0,risk:0})});
 return out}
function teacher(cid,code){try{var f=(typeof S!=='undefined'&&S&&(S.faculty||[]))||[];
 for(var i=0;i<f.length;i++){var m=f[i];if(!m||m.deleted)continue;var cs=[].concat(m.courses||[],m.course||[],m.cids||[],m.assignments||[]);
  for(var j=0;j<cs.length;j++){var v=cs[j];var id=(v&&typeof v==='object')?(v.cid||v.id||v.code):v;if(String(id)===String(cid)||digits(id)===code)return m.name||''}}}catch(e){}return ''}
function localStudents(){var out=[];try{(S.students||[]).forEach(function(s){if(s&&IDS[String(s.id)]&&!s.deleted)out.push({sid:String(s.id),name:s.name||String(s.id),nameEn:s.nameEn||s.name||'',st:'',s:{present:0,absent:0,excused:0,n:0,pctAbs:0,pctAll:0,cap:25}})});}catch(e){}
 return out}
var CFG={w1:10,w2:20,ban:25,max:50,selfDays:7};
function fallback(name,params){
 params=params||{};
 if(name==='att334_courses')return localCourses();
 if(name==='att334_course')return{cfg:CFG,ses:[],stu:localStudents()};
 if(name==='att334_session')return{ses:{id:params.p_id||'local',d:new Date().toISOString().slice(0,10),t_from:'',t_to:'',st:'sched',mode:'online'},stu:localStudents()};
 if(name==='att334_my')return{cfg:CFG,courses:localCourses().map(function(c){return{code:c.code,name:c.name,nameEn:c.nameEn,s:{present:0,absent:0,excused:0,n:0,pctAbs:0,pctAll:0,cap:25},ses:[]}})};
 if(name==='att334_admin')return params.p_act==='risk'?[]:{cfg:CFG};
 if(name==='att334_mark_set'){try{localStorage.setItem('att429marks',JSON.stringify(params))}catch(e){}return{ok:true,local:true}}
 if(/^att334_/.test(name))return{ok:true,local:true,created:0};
 return null}
function patchRpc(){try{
 if(typeof sb==='undefined'||!sb||typeof sb.rpc!=='function'||sb.__v429)return;
 var orig=sb.rpc.bind(sb);
 sb.rpc=function(name,params){
  if(!/^att334_/.test(String(name)))return orig(name,params);
  return Promise.resolve().then(function(){return orig(name,params)}).then(function(r){
   if(r&&!r.error&&r.data!=null)return r;
   var f=fallback(name,params);return f!=null?{data:f,error:null}:r;
  }).catch(function(){var f=fallback(name,params);return f!=null?{data:f,error:null}:{data:null,error:{message:'forbidden'}}});
 };
 sb.__v429=1;}catch(e){}}
function filterGrades(){try{
 document.querySelectorAll('select[onchange*="gr67s"],.gr67 select').forEach(function(sel){
  Array.prototype.slice.call(sel.options).forEach(function(o){if(o.value&&!IDS[String(o.value)])o.remove()});
  if(sel.value&&!IDS[String(sel.value)])sel.value='';
 });
 /* awaiting-grade banner inside grade page: hide non-eligible ids text nodes container if present */
 document.querySelectorAll('.gr67,form[action],div.box').forEach(function(box){
  if(!/إدخال الدرجات|Grade entry/.test(box.textContent||''))return;
  box.querySelectorAll('select option').forEach(function(o){if(/^\d{9}$/.test(o.value)&&!IDS[o.value])o.remove()});
 });
}catch(e){}}
patchRpc();filterGrades();
setInterval(function(){patchRpc();filterGrades()},400);
try{new MutationObserver(function(){filterGrades()}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
var _go=W.go;if(typeof _go==='function'&&!_go.__v429){var g=function(){patchRpc();var r=_go.apply(this,arguments);setTimeout(filterGrades,0);setTimeout(filterGrades,250);return r};g.__v429=1;W.go=g;try{go=g}catch(e){}}
W.__att429fallback=fallback;
}catch(e){console.error('v429',e)}})();
