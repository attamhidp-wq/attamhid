/* v432: قالب «رد عام» حقيقي + احترام نص النموذج — إصلاح جذري لتكرار «نقص مستندات».
   السبب الجذري: m375Send/m375Preview كانا يقرآن القالب المحفوظ tpl375(b) لا حقول
   النموذج المعدّلة، وb افتراضياً "docs"، ولا قالب رد عام في القائمة، وsendTpl375
   يفرض العنوان/الإنجليزية/الزر/التوقيع من نوع القالب. فأي تحرير دون «حفظ» يُتجاهل
   وتخرج المعاينة «نقص مستندات» مهما كُتب.
   الآن: زر «رد عام» ظاهر، والإرسال/المعاينة يقرآن حقول النموذج الحالية حرفياً،
   والعنوان/الإنجليزية/الزر/التوقيع من نوع الرسالة الفعلي، ويُمنع قالب المستندات
   عن أعضاء هيئة التدريس وعن رد المنحة، ويُمنع الاسم الفارغ. */
(function(){try{
var W=window;
var EN={
 reply_scholar:"Peace be upon you. Thank you for your sincere wish to join the Diploma in Arabic for Non-Native Speakers at At Tamhid Institute. You may apply for the Institute scholarships, which range from 20% to 100%, so do not worry; work hard and strive. We promise you a full scholarship based on your effort, seriousness, study, regular attendance and academic excellence throughout your studies, and no fees will be requested from you before the final examination. May Allah grant you success.",
 reply:"Peace be upon you. This is a reply from At Tamhid Institute to your message, as set out in Arabic above. May Allah grant you success.",
 docs:"We remind you that your admission application to At Tamhid Institute is not yet complete, as your documents have not reached us by email. Please send them to attamhidp@gmail.com: a copy of your latest qualification, transcript, ID or passport, and a personal photo, with the application number in the subject.",
 vacancy:"At Tamhid Institute is pleased to announce the launch of its faculty vacancy application system on the Institute website. Teaching vacancies are available to view, with a choice of course and suitable time. Application link: https://attamhid.com/#/faculty-apply",
 withdraw:"Your final withdrawal from the Diploma in Arabic for Non-Native Speakers at At Tamhid Institute has been approved, and the withdrawal letter is attached.",
 expel:"Your expulsion from the Diploma in Arabic for Non-Native Speakers at At Tamhid Institute has been approved, and the expulsion letter is attached.",
 reopen:"Your re-enrollment in the Diploma in Arabic for Non-Native Speakers at At Tamhid Institute has been approved, under your same academic number, and the reopening letter is attached.",
 accept:"We are pleased to inform you that your final acceptance to the Diploma in Arabic for Non-Native Speakers at At Tamhid Institute has been approved. The acceptance letter is attached."};
var TITLE={reply:["رد عام","General Reply"],reply_scholar:["رد على طلب المنحة","Reply Regarding Your Scholarship Request"],
 docs:["نقص مستندات","Admission Documents Reminder"],vacancy:["إعلان شواغر هيئة التدريس","Faculty Vacancy Announcement"],
 withdraw:["اعتماد الانسحاب","Withdrawal Approval"],expel:["اعتماد الفصل","Expulsion Approval"],
 reopen:["اعتماد فتح القيد","Re-enrollment Approval"],accept:["قبول نهائي","Final Acceptance"]};
var REPLY_SUBJECT="رد على طلب المنحة الدراسية — معهد التمهيد";
var REPLY_BODY="السلام عليكم ورحمة الله وبركاته\nأخي {{name}}، حفظك الله.\n\nبارك الله فيك على رغبتك الجادة في الالتحاق بدبلوم اللغة العربية في معهد التمهيد. نطمئنك بأنه يمكنك التقديم على منح المعهد الدراسية، وهي تشمل من ٢٠٪ إلى ١٠٠٪، فلا تقلق، بل شُدّ حيلك واجتهد. ونعدك بالمنحة الكاملة بناءً على جهدك وجديتك ودراستك ومتابعة حضورك وتفوقك الدراسي خلال مدة الدراسة، ولن يُطلب منك أي رسوم قبل الاختبار النهائي. وفقك الله وسدد خطاك، ويسّر لك طلب العلم.\n\nقسم القبول والتسجيل\nمعهد التمهيد";
function fn63(){var C=W.__c51;return (C&&C.V5&&C.V5.fn63)||(W.V51&&W.V51.fn63)||null}
function isFaculty(name,email,id){
 try{
  if(/^1\d{7}$/.test(String(id||"")))return true;
  var list=(typeof S!=="undefined"&&S.faculty)||[];
  return list.some(function(f){return f&&!f.deleted&&((email&&String(f.email||"").toLowerCase()===String(email).toLowerCase())||(name&&String(f.name||"")===String(name).trim()))});
 }catch(e){return false}}
function inferKind(subject,body){
 var t=subject+" "+body;
 if(/منحة|المنح الدراسية/.test(t)&&!/مستنداتك لم تصلنا/.test(body))return "reply";
 if(/شواغر هيئة التدريس|قسم شؤون أعضاء هيئة التدريس/.test(t))return "vacancy";
 if(/مستنداتك لم تصلنا|تذكير: مستندات/.test(t))return "docs";
 if(/انسحاب/.test(subject))return "withdraw";
 if(/فصل الطالب|اعتماد فصل/.test(subject))return "expel";
 if(/فتح قيد/.test(subject))return "reopen";
 if(/قبولكم|قبول نهائي/.test(subject))return "accept";
 return W.__tpl432kind||"reply"}
function build(form,preview){
 var box=form.closest?form.closest(".box"):null;
 var edit=box?box.querySelector('form[onsubmit*="m375Save"]'):null;
 var subject=String(edit&&edit.subject?edit.subject.value:"").trim();
 var body=String(edit&&edit.body?edit.body.value:"");
 var name=String(form.name?form.name.value:"").trim();
 var id=String(form.id?form.id.value:"").trim();
 var to=preview?"attamhidp@gmail.com":String(form.to?form.to.value:"").trim();
 if(!subject||!body.trim())return{error:"اكتب عنوان الرسالة ونصها أولاً"};
 if(!name)return{error:"أدخل اسم المستلم أولاً — لا معاينة ولا إرسال باسم فارغ"};
 if(!preview&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(to))return{error:"أدخل بريد المستلم صحيحاً"};
 var sub=function(s){return String(s).replace(/\{\{name\}\}/g,name).replace(/\{\{id\}\}/g,id)};
 subject=sub(subject);body=sub(body);
 var kind=inferKind(subject,body);
 var scholar=/منحة|المنح/.test(subject+" "+body);
 var faculty=isFaculty(name,preview?"":to,id)||kind==="vacancy";
 /* منع قاطع: قالب المستندات لا يذهب لأستاذ ولا لرد منحة */
 if(kind==="docs"&&faculty)return{error:"ممنوع: قالب «نقص مستندات» لا يُرسل لأعضاء هيئة التدريس — اختر «إعلان شواغر هيئة التدريس» أو «رد عام»"};
 if(kind==="docs"&&scholar)kind="reply";
 var titleKey=(kind==="reply"&&scholar)?"reply_scholar":kind;
 var ar=body.replace(/^\s*(وعليكم السلام|السلام عليكم)[^\n]*\n/,"")
   .replace(/\n*(قسم القبول والتسجيل|قسم شؤون أعضاء هيئة التدريس|مجلس الشؤون التعليمية|الإدارة العامة|الإدارة المالية)\nمعهد التمهيد\s*$/,"").trim();
 /* إزالة سطر التحية بالاسم إن وُجد، فالتصيير يضيفه */
 ar=ar.replace(/^(أخي|المكرم الأستاذ)[^\n]*حفظ[^\n]*\n+/,"").trim();
 var from=faculty?["قسم شؤون أعضاء هيئة التدريس","Faculty Affairs Department"]:["قسم القبول والتسجيل","Admission and Registration Department"];
 var btn=kind==="vacancy"?{url:"https://attamhid.com/#/faculty-apply",ar:"التقديم على الشواغر",en:"Apply for a vacancy"}
   :kind==="docs"?{url:"https://attamhid.com/#/track",ar:"متابعة حالة الطلب",en:"Track your application"}
   :{url:"https://attamhid.com/",ar:"موقع المعهد",en:"Institute website"};
 var tpl={subject:subject,titleAr:TITLE[titleKey][0],titleEn:TITLE[titleKey][1],
  dearAr:faculty?"السلام عليكم ورحمة الله وبركاته، المكرم الأستاذ "+name+"، حفظكم الله":"السلام عليكم ورحمة الله وبركاته، أخي "+name+"، حفظك الله",
  dearEn:faculty?"Peace be upon you, dear Professor "+name:"Peace be upon you, dear "+name,
  ar:ar,en:EN[titleKey]||EN.reply,btn:btn,from:from,
  noteAr:preview?(faculty?"معاينة داخلية: هذه الرسالة لم تُرسل إلى الأستاذ.":"معاينة داخلية: هذه الرسالة لم تُرسل إلى الطالب."):"",
  noteEn:preview?(faculty?"Internal preview: this message was not sent to the professor.":"Internal preview: this message was not sent to the applicant."):""};
 return{kind:kind,faculty:faculty,payload:{action:"mail",type:(preview?"tpl375_preview_":"tpl375_")+kind,
  tpl_kind:kind,recipient_kind:faculty?"faculty":"student",to:to,
  subject:preview?"معاينة: "+subject:subject,tpl:tpl,cred_with:"",cred_without:"",
  cred_with_text:"",cred_without_text:"",reply_to:"",
  from_name:from[0]+" — At Tamhid Institute"}}}
var origSend=W.m375Send,origPreview=W.m375Preview,origK=W.m375K;
W.m375K=function(k){W.__tpl432kind=k;if(k==="reply"){inject();fillReply();return}if(typeof origK==="function")origK(k);setTimeout(inject,300)};
function fillReply(){
 var box=[].slice.call(document.querySelectorAll(".box")).find(function(x){return x.querySelector('form[onsubmit*="m375Save"]')});
 if(!box)return;var f=box.querySelector('form[onsubmit*="m375Save"]');
 if(f.subject)f.subject.value=REPLY_SUBJECT;
 if(f.body)f.body.value=REPLY_BODY;
 box.querySelectorAll("button[onclick*='m375K']").forEach(function(b){b.classList.add("s")});
 var rb=box.querySelector("#reply432");if(rb)rb.classList.remove("s");
 try{toast("قالب «رد عام» جاهز — عدّل النص ثم عاين أو أرسل")}catch(e){}}
async function run(form,preview){
 var b=build(form,preview);
 if(b.error){try{toast(b.error)}catch(e){}return false}
 if(b.kind==="accept"&&typeof origSend==="function"&&!preview)return origSend(form);
 var f=fn63();if(typeof f!=="function"){try{toast("خدمة البريد غير متاحة الآن")}catch(e){}return false}
 var r=await f(b.payload);
 try{toast(r&&r.ok?(preview?"أُرسلت المعاينة بالتصميم الرسمي إلى بريد المعهد":"أُرسل البريد"):"تعذّر الإرسال: "+((r&&r.error)||""))}catch(e){}
 return false}
W.m375Send=function(form){run(form,false);return false};
W.m375Preview=function(form){run(form,true);return false};
/* زر «رد عام» ظاهر دائماً بجانب أزرار القوالب */
function inject(){
 try{
  var box=[].slice.call(document.querySelectorAll(".box")).find(function(x){return x.querySelector('form[onsubmit*="m375Save"]')&&x.querySelector("button[onclick*='m375K']")});
  if(!box)return;
  var old=box.querySelector("#reply427");if(old)old.remove();
  if(box.querySelector("#reply432"))return;
  var anchor=box.querySelector("button[onclick*='m375K']");
  var b=document.createElement("button");b.type="button";b.id="reply432";b.className="btn s";
  b.textContent="رد عام";b.setAttribute("onclick","m375K('reply')");
  anchor.parentNode.insertBefore(b,anchor.parentNode.firstChild);
  anchor.parentNode.insertBefore(document.createTextNode(" "),b.nextSibling);
 }catch(e){}}
setInterval(inject,700);setTimeout(inject,300);
W.__tpl432build=build; /* للتحقق دون إرسال */
}catch(e){console.error("v432",e)}})();
