/* v457: تخفيف إدخال/إخراج قرص Supabase (تنبيه استنفاد ميزانية Disk IO 2026-12-17) دون ترقية مدفوعة.
   الأسباب المقاسة في الشيفرة:
   1) سحب v454 الخفيف لا يزرع بصمات sbH، فأول sbPush بعده (الروبوت كل 5 دقائق والإدارة)
      يعيد كتابة كل صفوف كل الجداول upsert رغم عدم تغيّرها = كتابة قرص كاملة كل تشغيل.
   2) sbRefresh كل 45 ثانية يمسح requests/submissions/doc_requests كاملة (id,data) ليجد الجديد فقط.
   3) sbUserPull يُستدعى كل 15 ثانية من صفحة سجل الطالب ويسحب جداول كاملة كل مرة.
   الإصلاح: زرع البصمات عند السحب، تحديث تزايدي (معرّفات فقط ثم بيانات الجديد)،
   وخنق سحب المستخدم إلى مرة كل 60 ثانية مع نسخة واحدة في الوقت وتخطي الصفحة المخفية. */
window.__v457=1;(function(){try{
if(typeof sb==="undefined"||!sb||typeof COLS==="undefined")return;
function hashOf(k,o){try{var d=sbStrip(o);if(k==="certs")d.progName=((S.programs||[]).find(function(p){return p.id==o.prog})||{}).name||o.examTitle||"";return JSON.stringify(d)}catch(e){return null}}
function seed(k,t){try{(S[k]||[]).forEach(function(o){var h=hashOf(k,o);if(h!=null)sbH[t+sbKey(o,k)]=h})}catch(e){}}

/* --- 1) سحب الإدارة/الروبوت: كما v454 (دفعات 3، مهلة 10s، مرة/60s) + زرع البصمات --- */
var pullBusy=false,pullLast=0;
window.sbPull=sbPull=function(){
 if(pullBusy||Date.now()-pullLast<60000)return Promise.resolve();
 pullBusy=true;pullLast=Date.now();
 var entries=[];try{entries=Object.entries(COLS)}catch(e){}
 function batch(i){
  if(i>=entries.length){pullBusy=false;try{save()}catch(e){}try{go()}catch(e){}return Promise.resolve()}
  return Promise.all(entries.slice(i,i+3).map(function(en){
   var a=en[0],e=en[1],ctl=("AbortController" in window)?new AbortController():null;
   var t=ctl?setTimeout(function(){try{ctl.abort()}catch(x){}},10000):null;
   var q;try{q=sb.from(e).select("id,data");if(ctl&&q.abortSignal)q=q.abortSignal(ctl.signal)}catch(x){if(t)clearTimeout(t);return Promise.resolve()}
   return q.then(function(r){if(t)clearTimeout(t);if(!r||r.error||!r.data)return;
    try{sbKnown[e]=new Set(r.data.map(function(x){return x.id}));
    S[a]=r.data.map(function(x){var old=(S[a]||[]).find(function(y){return sbId(y)==x.id});
     return old&&old.pass?Object.assign({},x.data,{pass:old.pass}):x.data});
    seed(a,e)}catch(x){}
   }).catch(function(){if(t)clearTimeout(t)});
  })).then(function(){return batch(i+3)});
 }
 return batch(0).catch(function(){pullBusy=false});
};

/* --- 2) تحديث تزايدي: اعتراض مسح sbRefresh الكامل (select id,data + range) لجداول الجديد فقط --- */
var REFRESH={requests:1,submissions:1,doc_requests:1};
var origFrom=sb.from.bind(sb);
sb.from=function(table){
 var real=origFrom(table);
 if(!REFRESH[table])return real;
 var cols=null,ranged=false,filtered=false;
 var proxy={
  select:function(c){cols=c;real=real.select(c);return proxy},
  order:function(){real=real.order.apply(real,arguments);return proxy},
  range:function(){ranged=true;real=real.range.apply(real,arguments);return proxy},
  abortSignal:function(){real=real.abortSignal.apply(real,arguments);return proxy},
  then:function(res,rej){
   if(!(ranged&&cols==="id,data"))return real.then(res,rej);
   /* مسح التحديث: معرّفات فقط (مفتاح أساسي، بلا قراءة JSON)، ثم بيانات الجديد وحده */
   return origFrom(table).select("id").then(function(r){
    if(!r||r.error||!r.data)return r;
    var known=sbKnown[table]||new Set();
    var fresh=r.data.map(function(x){return x.id}).filter(function(id){return !known.has(id)});
    if(!fresh.length)return{data:[],error:null};
    var out=[],i=0;
    function next(){
     if(i>=fresh.length)return{data:out,error:null};
     return origFrom(table).select("id,data").in("id",fresh.slice(i,i+100)).then(function(r2){
      if(r2&&r2.data)out=out.concat(r2.data);i+=100;return next()});
    }
    return next();
   }).then(res,rej);
  }
 };
 /* أي مرشح/عملية أخرى تمر للباني الحقيقي مباشرة */
 ["eq","neq","in","is","gt","gte","lt","lte","like","ilike","not","or","limit","single","maybeSingle","insert","upsert","update","delete"].forEach(function(m){
  proxy[m]=function(){filtered=true;return real[m].apply(real,arguments)};
 });
 return proxy;
};

/* --- 3) سحب الطالب/الأستاذ: مرة كل 60 ثانية، نسخة واحدة، لا عمل والصفحة مخفية --- */
var origUserPull=(typeof sbUserPull==="function")?sbUserPull:null;
if(origUserPull){
 var upBusy=false,upLast=0;
 window.sbUserPull=sbUserPull=function(role,ref){
  if(upBusy||Date.now()-upLast<60000||document.hidden)return Promise.resolve();
  upBusy=true;upLast=Date.now();
  return Promise.resolve(origUserPull(role,ref)).catch(function(){}).then(function(){upBusy=false});
 };
}
}catch(e){console.error("v457",e)}})();
