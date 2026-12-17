/* v427: قالب «رد عام» — إصلاح جذري لظهور «نقص مستندات / Admission Documents Reminder»
   فوق رد المنحة. السبب: لم يوجد قالب رد عام، فحُرّر موضوع/نص قالب «نقص مستندات»
   (الافتراضي) وبقي عنوانه ونصه الإنجليزي وزرّه من قالب المستندات.
   الآن: أي رسالة قالب موضوعها/نصها عن المنحة أو رد عام لا يطابق المستندات
   تُصحَّح قبل الإرسال: العنوان «رد على طلب المنحة» / «رد عام»، ونص إنجليزي
   مطابق، وبلا زر متابعة طلب ولا أي ذكر لنقص المستندات. */
(function(){try{
var W=window,C=W.__c51;if(!C||!C.V5||typeof C.V5.fn63!=="function")return;
var EN_SCHOLAR="Peace be upon you. Thank you for your sincere wish to join the Diploma in Arabic for Non-Native Speakers at At Tamhid Institute. You may apply for the Institute scholarships, which range from 20% to 100%, so do not worry; work hard and strive. We promise you a full scholarship based on your effort, seriousness, study, regular attendance and academic excellence throughout your studies, and no fees will be requested from you before the final examination. May Allah grant you success.";
var EN_GENERAL="Peace be upon you. This is a reply from At Tamhid Institute to your message, as set out in Arabic above. May Allah grant you success.";
function fix(body){
 try{
  if(!body||body.action!=="mail"||!body.tpl)return body;
  var t=body.tpl,subj=String(body.subject||t.subject||""),ar=String(t.ar||"");
  var scholar=/منحة|المنح/.test(subj+" "+ar);
  var docsTitle=/نقص مستندات|Missing documents|Admission Documents/.test(String(t.titleAr||"")+" "+String(t.titleEn||""));
  var docsBody=/مستنداتك لم تصلنا|مستندات.*ناقصة|documents have not reached|not yet complete/.test(ar+" "+String(t.en||""));
  var isDocs=/تذكير: مستندات|مستندات طلب القبول/.test(subj)&&/مستنداتك لم تصلنا/.test(ar);
  if(isDocs&&!scholar)return body; /* تذكير مستندات حقيقي يبقى كما هو */
  if(scholar||docsTitle){
    t.titleAr=scholar?"رد على طلب المنحة":"رد عام";
    t.titleEn=scholar?"Reply Regarding Your Scholarship Request":"General Reply";
    if(docsBody||scholar)t.en=scholar?EN_SCHOLAR:EN_GENERAL;
    t.btn={url:"https://attamhid.com/",ar:"موقع المعهد",en:"Institute website"};
    if(/^tpl375_/.test(String(body.type||"")))body.type=String(body.type).replace(/^tpl375_(preview_)?docs$/,"tpl375_$1reply");
    if(!/منحة/.test(subj)&&scholar)body.subject=t.subject="رد على طلب المنحة الدراسية — معهد التمهيد";
  }
 }catch(e){console.error("v427 fix",e)}
 return body}
var orig=C.V5.fn63;
C.V5.fn63=function(body){return orig(fix(body))};
if(W.V51&&W.V51.fn63&&W.V51.fn63!==C.V5.fn63){var o2=W.V51.fn63;W.V51.fn63=function(body){return o2(fix(body))}}
/* زر «رد عام» في تبويب قوالب البريد الرسمية يملأ الموضوع والنص الصحيحين */
function inject(){
 try{
  var box=[].slice.call(document.querySelectorAll(".box")).find(function(x){return /قوالب البريد الرسمية/.test(x.textContent||"")&&x.querySelector('form[onsubmit*="m375Save"]')});
  if(!box||box.querySelector("#reply427"))return;
  var btns=box.querySelector("p");if(!btns)return;
  var b=document.createElement("button");b.type="button";b.id="reply427";b.className="btn s";b.textContent="رد عام — رد على طلب المنحة";
  b.onclick=function(){
    var f=box.querySelector('form[onsubmit*="m375Save"]');if(!f)return;
    f.subject.value="رد على طلب المنحة الدراسية — معهد التمهيد";
    f.body.value="وعليكم السلام ورحمة الله وبركاته\nأخي {{name}}، حفظك الله.\n\nبارك الله فيك على رغبتك الجادة في الالتحاق بدبلوم اللغة العربية في معهد التمهيد. نطمئنك بأنه يمكنك التقديم على منح المعهد الدراسية، وهي تشمل من ٢٠٪ إلى ١٠٠٪، فلا تقلق، بل شُدّ حيلك واجتهد. ونعدك بالمنحة الكاملة بناءً على جهدك وجديتك ودراستك ومتابعة حضورك وتفوقك الدراسي خلال مدة الدراسة، ولن يُطلب منك أي رسوم قبل الاختبار النهائي. وفقك الله وسدد خطاك، ويسّر لك طلب العلم.\n\nقسم القبول والتسجيل\nمعهد التمهيد";
    try{toast("قالب الرد العام جاهز: رد على طلب المنحة")}catch(e){}
  };
  btns.appendChild(document.createTextNode(" "));btns.appendChild(b);
 }catch(e){}}
setInterval(inject,1500);setTimeout(inject,800);
}catch(e){console.error("v427",e)}})();
