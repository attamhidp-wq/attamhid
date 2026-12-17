/* v458: إصلاح أزرار بوابة هيئة التدريس والبوابات المشتركة في طبقة التجميع pv180.
   الأسباب الدقيقة بالدليل في الشيفرة:
   1) propBox (اقتراح أسئلة لبنوك مقرراتي، #bp65) يُلحق بناتج V.fp في كل تبويبات
      هيئة التدريس (gr/st/ex/dc) لا في لوحة التحكم فقط، ولوحة وثائقي (#my77)
      والمحتوى التعليمي (#lk131f) يُدرجان خارج تصنيف pv180، فتظهر فوق/تحت
      رصد الدرجات والطلاب فيبدو الزر محوِّلاً لصفحة بنك الأسئلة.
   2) تصنيف pv180 بالعناوين: عناوين «الفصل الدراسي الأول/الثاني» داخل التقويم
      المعتمد لا تطابق أي مجموعة فتُصنَّف home وتختفي عند اختيار التقويم،
      و«وثائقي/اقتراح أسئلة» تُصنَّف بحسب العنوان السابق لا وجهتها.
   3) معاينة الوثائق الذاتية تنتظر rpc بلا مهلة ولا تغذية راجعة، فمع ازدحام
      مجمّع الاتصالات يبدو الزر ميتاً ويبقى busy77 مقفلاً.
   الإصلاح: إعادة تصنيف الأقسام لوجهاتها، إخفاء الملحقات عن غير تبويبها،
   تمرير لموضع التبويب، حالة فارغة واضحة للمجموعات الخالية/غير المنشورة،
   ومعاينة بمهلة 8 ثوانٍ واحتياط محلي. */
window.__v458=1;(function(){try{
var L=function(a,e){try{return (typeof LG!=="undefined"&&LG==="en")?e:a}catch(x){return a}};
function role(){try{if(typeof me==="undefined"||!me)return null;
 if(me.r==="faculty"&&/^#\/fp/.test(location.hash))return"faculty";
 if(me.r==="student"&&/^#\/student/.test(location.hash))return"student"}catch(e){}return null}
function ft(){try{return (typeof ftab==="undefined"||!ftab)?"dash":ftab}catch(e){return"dash"}}
function head(el){var h=el.querySelector&&el.querySelector("h2,h3,h4,summary,b,strong");
 return ((h?h.textContent:el.textContent)||"").trim().replace(/\s+/g," ").slice(0,90)}
/* وجهة القسم بحسب عنوانه — للبوابتين */
function dest(r,t){
 if(/^(اقتراح أسئلة|Propose questions)/i.test(t))return"home";
 if(/^(وثائقي|My documents|النتائج والشهادات|Results|طلب وثيقة|Request a document|طلباتي|My requests)/i.test(t))return r==="faculty"?"dc":"doc";
 if(/^(التقويم الأكاديمي|Academic calendar|الفصل الدراسي الأول|الفصل الدراسي الثاني|First semester|Second semester)/i.test(t))return r==="faculty"?"cal":"crs";
 if(/^(روابط المحاضرات|Lecture links|Zoom)/i.test(t))return r==="faculty"?"zoom":"crs";
 if(/^(مقرراتي|جدولي التدريسي|My courses|My teaching)/i.test(t))return"crs";
 if(/^(المحتوى التعليمي|Learning content|Course content)/i.test(t))return"crs";
 return null}
function fix(){
 var r=role(),app=document.getElementById("app");if(!r||!app)return;
 var kids=[].slice.call(app.children),cur=null;
 kids.forEach(function(el){
  if(el.id==="bp65"){el.dataset.pv="home";cur="home";return}
  if(el.id==="my77"){el.dataset.pv=(r==="faculty"?"dc":"doc");cur=el.dataset.pv;return}
  if(el.id==="lk131f"||el.id==="lk131s"){el.dataset.pv="crs";cur="crs";return}
  var t=head(el),d=dest(r,t);
  if(d){el.dataset.pv=d;cur=d}
  else if(cur&&el.dataset.pv180==="1"&&!/^(لوحة التحكم|Dashboard)/i.test(t)){
   /* تابع لقسم مصنَّف (جدول التقويم بعد عنوانه مثلاً) يبقى مع قسمه */
   if(el.classList&&el.classList.contains("box"))el.dataset.pv=cur}
 });
 if(r==="faculty"){
  var f=ft();
  ["bp65","lk131f"].forEach(function(id){var el=document.getElementById(id);
   if(el)el.style.display=(f==="dash")?"":"none"});
  var my=document.getElementById("my77");
  if(my)my.style.display=(f==="dc"||f==="dash")?"":"none";
  if(f!=="dash"){kids.forEach(function(el){el.classList&&el.classList.remove("pv-off")});
   var pre=app.querySelector(".pre339");if(pre)pre.style.display="none"}
 }
 /* تقويم غير منشور: حالة واضحة بدل جدول فارغ صامت */
 kids.forEach(function(el){
  if(el.dataset.pv!=="cal"&&el.dataset.pv!=="crs")return;
  if(!/التقويم الأكاديمي|Academic calendar/i.test(head(el)))return;
  var nx=el.nextElementSibling,txt=(nx?nx.textContent:"")+(el.textContent||"");
  var hasDate=/\d{4}[-/]\d{1,2}[-/]\d{1,2}/.test(txt);
  if(!hasDate&&nx&&!nx.querySelector(".cal458")){
   var d=document.createElement("div");d.className="msg cal458";
   d.textContent=L("لم يُعتمد التقويم الأكاديمي ويُنشر بعد؛ ستظهر المواعيد هنا فور اعتمادها من الإدارة المركزية.",
                    "The academic calendar has not been approved and published yet; dates will appear here once approved.");
   nx.appendChild(d)}
 });
}
/* مجموعة خالية عند النقر: رسالة واضحة بدل الرجوع الصامت للرئيسية */
document.addEventListener("click",function(ev){
 var b=ev.target.closest&&ev.target.closest("[data-g]");if(!b)return;
 var r=role();if(!r)return;var g=b.dataset.g;
 setTimeout(function(){
  fix();var app=document.getElementById("app");if(!app)return;
  var vis=[].slice.call(app.children).filter(function(el){
   return el.dataset.pv===g&&!el.classList.contains("pv-off")&&el.style.display!=="none"});
  if(vis.length||app.querySelector(".empty458"))return;
  var d=document.createElement("div");d.className="box empty458";d.dataset.pv=g;
  d.innerHTML="<p class=\"mu\">"+(g==="cal"
   ?L("لم يُعتمد التقويم الأكاديمي ويُنشر بعد؛ ستظهر المواعيد هنا فور اعتمادها من الإدارة المركزية.",
      "The academic calendar has not been approved and published yet.")
   :L("لا توجد عناصر منشورة في هذا القسم بعد.","Nothing has been published in this section yet."))+"</p>";
  app.appendChild(d);
  setTimeout(function(){if(d.parentNode)d.remove()},12000);
 },120);
},true);
/* تبويبات هيئة التدريس: تمرير لموضع المحتوى حتى لا يبدو الزر محوِّلاً لقسم آخر */
document.addEventListener("click",function(ev){
 var b=ev.target.closest&&ev.target.closest("button");if(!b||role()!=="faculty")return;
 var oc=b.getAttribute("onclick")||"";
 if(!/ftab='(gr|st|ex|dc|dash)'/.test(oc))return;
 try{sessionStorage.setItem("pv180_faculty","home")}catch(e){}
 setTimeout(function(){fix();
  var tb=document.querySelector("#app .tabs");
  if(tb)tb.scrollIntoView({block:"start",behavior:"smooth"})},150);
},true);
/* معاينة الوثائق الذاتية: تغذية راجعة + مهلة + احتياط محلي بدل انتظار مفتوح */
function wrapSelf(){
 try{
  if(!window.V51||!V51.h||typeof V51.h.self77!=="function"||V51.h.self77._458)return;
  var orig=V51.h.self77,busy=false;
  V51.h.self77=function(kind,id,t,act){
   if(busy)return;
   /* خصوصية: وثائق صاحب الحساب فقط، أو الإدارة المركزية */
   try{if(typeof me!=="undefined"&&me&&me.r!=="admin"&&String(me.id)!==String(id)){
    if(typeof toast==="function")toast(L("هذه الوثيقة ليست لحسابك.","This document is not for your account."));return}}catch(e){}
   busy=true;
   if(typeof toast==="function")toast(L("جارٍ إصدار الوثيقة…","Issuing the document…"));
   var done=false;
   var timer=setTimeout(function(){
    if(done)return;
    /* احتياط: وثيقة ذاتية موجودة أو إصدار محلي فوري للمعاينة */
    try{
     var c=(S.certs||[]).filter(function(x){return x&&!x.revoked&&x.type===t&&
       String(kind==="student"?x.sid:x.uid)===String(id)}).slice(-1)[0];
     if(!c){
      var o=(kind==="student"?(S.students||[]):(S.faculty||[])).find(function(x){return x.id==id})||{};
      if(!o.name)throw 0;
      c={type:t,lang:"bi",name:o.name,nameEn:o.nameEn||"",uid:kind==="student"?"":o.id,
         sid:kind==="student"?o.id:"",prog:o.prog||"",date:new Date().toISOString().slice(0,10),
         self77:1,by:L("إصدار ذاتي من البوابة","Self-issued from the portal"),
         rec:(V51.newRec67?V51.newRec67(t):"19"+new Date().getFullYear()+String(Date.now()).slice(-5))};
      S.certs.push(c);try{save()}catch(e){}
     }
     if(act==="pdf"||act==="png"||act==="jpg"){if(typeof dlRec==="function")dlRec(c.rec,act)}
     else if(typeof seeCert==="function")seeCert(c.rec);
     done=true;busy=false;
    }catch(e){
     if(typeof toast==="function")toast(L("تعذّر إصدار الوثيقة الآن؛ حاول بعد قليل.",
                                          "Could not issue the document now; please try again shortly."));
     busy=false}
   },8000);
   Promise.resolve(orig(kind,id,t,act)).then(function(){
    if(!done){done=true;clearTimeout(timer);busy=false}
   }).catch(function(){if(!done){done=true;clearTimeout(timer);busy=false}});
  };
  V51.h.self77._458=1;
 }catch(e){console.error("v458 self",e)}
}
wrapSelf();setInterval(function(){wrapSelf();fix()},900);
var mt=0;
try{new MutationObserver(function(){clearTimeout(mt);mt=setTimeout(fix,80)})
 .observe(document.getElementById("app")||document.body,{childList:true})}catch(e){}
fix();
}catch(e){console.error("v458",e)}})();
