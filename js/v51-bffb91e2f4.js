
/* =====================================================================
   v51 — محرك الإدارة الأكاديمية والمؤسسية الديناميكي
   Dynamic Academic & Institutional Management Engine
   ---------------------------------------------------------------------
   طبقة إضافية غير متلفة: لا تحذف أي وظيفة سابقة، وتلتف حولها.
   - S.v51 : الحالة الجديدة (الهوية، الجهات، المناصب، الأختام، الملفات، الرسوم، المنح…)
   - البرامج والمقررات تبقى في S.programs (مع حقل eng) لتعمل المزامنة القائمة كما هي.
   ===================================================================== */
(function(){'use strict';try{
var W=window;
if(typeof S==='undefined'||!S){console.error('v51: no state');return}
var V5=W.V51=W.V51||{};
var KN69={};
var L=function(a,e){try{if(a&&e&&typeof a==='string'&&typeof e==='string'){var x=a.replace(/\s+/g,' ').trim(),y=e.replace(/\s+/g,' ').trim();if(x.length<240){KN69[x]=1;KN69[y]=1}}}catch(_){}return (typeof LG!=='undefined'&&LG==='en')?e:a};
var E=function(s){return esc(s==null?'':s)};
var NOW=function(){return new Date().toISOString()},TODAY=function(){return NOW().slice(0,10)};
var RID=function(p){return p+'-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)};
var clone=function(o){return JSON.parse(JSON.stringify(o))};
V5.L=L;
V5.E=E;
V5.NOW=NOW;
V5.TODAY=TODAY;
V5.RID=RID;
var SGD0={name:'أ. المفتي منير الإسلام بن معيذ الدين',nameEn:'Mufti Munirul Islam Ibn Moiez Uddin',
 title:'رئيس معهد التمهيد',titleEn:'Chairman of At Tamhid Institute'};
V5.SGD0=SGD0;
var DEF_TERMS=[
 {k:'inst_full',lbl:['اسم المؤسسة الكامل','Full institution name'],ar0:['معهد التمهيد'],en0:['At Tamhid Institute','At Tamhid Institute for Islamic and Language Studies'],bind:['inst','nameAr','nameEn']},
 {k:'inst_short',lbl:['الاسم المختصر','Short name'],ar0:['معهد التمهيد'],en0:['At Tamhid Institute'],bind:['inst','shortAr','shortEn']},
 {k:'board',lbl:['الجهة التعليمية العليا (ترويسة الوثائق)','Supreme educational body (document header)'],ar0:['مجلس الشؤون التعليمية'],en0:['Board of Educational Affairs'],bind:['unit','u-board']},
 {k:'decision',lbl:['جهة إصدار قرار المنح','Awarding decision authority'],ar0:['مجلس الشؤون التعليمية'],en0:['the Board of Educational Affairs'],bind:['inst','decAr','decEn']},
 {k:'admission',lbl:['جهة القبول والتسجيل (ترويسة الوثائق)','Admission & registration body (document header)'],ar0:['قسم القبول والتسجيل'],en0:['Admission and Registration Department'],bind:['unit','u-adm']},
 {k:'regno',lbl:['رقم السجل / الترخيص','Registration / licence number'],ar0:['028412/2025'],en0:[],bind:['inst','regNo','regNo']},
 {k:'city',lbl:['المدينة (اختياري)','City (optional)'],ar0:['مدينة دكا - بنغلاديش'],en0:['Dhaka, Bangladesh'],bind:['inst','cityAr','cityEn']},
 {k:'kind',stem:1,lbl:['نوع المؤسسة (المعهد ← الجامعة)','Institution type (Institute → University)'],ar0:['معهد'],en0:['Institute'],bind:['inst','kindAr','kindEn']}];
V5.DEF_TERMS=DEF_TERMS;
var UNIT_TYPES=[['central','الإدارة المركزية','Central administration'],['board','مجلس','Council / Board'],['agency','وكالة','Vice-presidency / Agency'],['deanship','عمادة','Deanship'],['department','إدارة / قسم','Department'],['unit','وحدة','Unit'],['committee','لجنة','Committee'],['club','نادٍ','Club'],['college','كلية','College'],['institute','معهد تابع','Affiliated institute'],['other','أخرى','Other']];
V5.UNIT_TYPES=UNIT_TYPES;
var UNIT_SUGGEST=[['قسم القبول والتسجيل','Admission and Registration Department','department'],['مجلس الشؤون التعليمية','Board of Educational Affairs','board'],['وكالة المعهد للتطوير المؤسسي','Institutional Development Agency','agency'],['قسم القبول والتسجيل','Admission and Registration Department','department'],['قسم شؤون الطلاب','Student Affairs Department','department'],['عمادة البحث العلمي','Deanship of Scientific Research','deanship'],['عمادة التطوير والجودة','Deanship of Development & Quality','deanship'],['وحدة المنح الدراسية','Scholarships Unit','unit'],['لجنة القبول','Admission Committee','committee'],['النادي الطلابي','Student Club','club']];
V5.UNIT_SUGGEST=UNIT_SUGGEST;
var DEGREES0=[['deg-gd','دبلوم عام','Diploma'],['deg-cert','شهادة مهنية','Professional Certificate']];
function seedState(){
 var X=S.v51||(S.v51={});var ch=false;var set=function(k,v){if(X[k]===undefined){X[k]=v;ch=true}};
 set('ver',1);set('imgs',{});set('instHist',[]);set('bin',[]);set('autoLog',[]);set('reserved',[]);set('sync',{});
 set('inst',{nameAr:'معهد التمهيد',nameEn:'At Tamhid Institute',shortAr:'معهد التمهيد',shortEn:'At Tamhid Institute',kindAr:'معهد',kindEn:'Institute',decAr:'مجلس الشؤون التعليمية',decEn:'the Board of Educational Affairs',regNo:'028412/2025',cityAr:'',cityEn:'',addrAr:'دكا - بنغلاديش',addrEn:'Dhaka, Bangladesh',u:NOW()});
 set('terms',{});set('custom',[]);
 set('degrees',DEGREES0.map(function(d,i){return{id:d[0],ar:d[1],en:d[2],ord:i,u:NOW()}}));
 set('units',[
  {id:'u-central',type:'central',nameAr:'الإدارة المركزية',nameEn:'Central Administration',parent:null,locked:1,u:NOW()},
  {id:'u-board',type:'board',nameAr:'مجلس الشؤون التعليمية',nameEn:'Board of Educational Affairs',parent:'u-central',u:NOW()},
  {id:'u-adm',type:'department',nameAr:'قسم القبول والتسجيل',nameEn:'Admission and Registration Department',parent:'u-central',u:NOW()},
  {id:'u-sch',type:'unit',nameAr:'وحدة المنح الدراسية',nameEn:'Scholarships Unit',parent:'u-adm',u:NOW()}]);
 set('members',[]);
 set('positions',[
  {id:'pos-gm',unitId:'u-central',titleAr:SGD0.title,titleEn:SGD0.titleEn,occ:[{id:'occ-gm-1',name:SGD0.name,nameEn:SGD0.nameEn,sig:'global:sig',from:'2024-01-01',to:'',seed:1}],locked:1,u:NOW()},
  {id:'pos-dean-adm',unitId:'u-adm',titleAr:'عميد القبول والتسجيل',titleEn:'Dean of Admission and Registration',occ:[],u:NOW()},
  {id:'pos-president',unitId:'u-central',titleAr:'رئيس المعهد',titleEn:'President of the Institute',occ:[],u:NOW()}]);
 set('seals',[{id:'seal-main',nameAr:'الختم الرسمي',nameEn:'Official seal',unitId:'u-central',img:'global:seal',active:1,locked:1,u:NOW()}]);
 set('profiles',{_default:{pos:['pos-gm'],seals:['seal-main']},
  dgrad:{pos:['pos-dean-adm'],seals:['seal-main']},ggrad:{pos:['pos-dean-adm'],seals:['seal-main']},
  acc:{pos:['pos-dean-adm'],seals:['seal-main']},rec:{pos:['pos-gm'],seals:['seal-main']}});
 set('docs',{});set('fees',[]);set('sch',[]);
 set('perms',{});set('serial',{prefix:'TISA',width:4,year:'issue'});
 /* البرنامج المرجعي: الدبلوم العام ← أول برنامج داخل المحرك */
 var D=S.programs.find(function(p){return p.id==DIP});
 if(D){if(!D.eng){D.eng={nameEn:'Diploma in Arabic for Non-Native Speakers',degree:'deg-gd',
   descEn:'The core program open for external registration.',admReqAr:'اجتياز اختبار تحديد المستوى في اللغة العربية واستيفاء بيانات التسجيل.',admReqEn:'Passing the Arabic placement test and completing the registration data.',
   durAr:'سنتان · 4 فصول دراسية · 84 ساعة معتمدة',durEn:'Two years · 4 semesters · 84 credit hours',levels:4,years:2,unitId:'u-central',
   awardAr:'دبلوم عام في اللغة العربية لغير الناطقين بها',awardEn:'The Diploma in Arabic for Non-Native Speakers',
   grad:{hours:84,minGpa:0,needStatus:1,autoStatus:0},open:1,ref:1,u:NOW()};ch=true}
  (D.courses||[]).forEach(function(c){if(!c.type){c.type='إلزامي';ch=true}})}
 S.programs.forEach(function(p){if(p.kind==='program'&&!p.eng){p.eng={levels:2,years:1,grad:{hours:0,minGpa:0},u:NOW()};ch=true}});
 if(X.ver<2){/* أول تشغيل: ختم كل الوثائق الصادرة سابقاً بالحالة الراهنة (مطابقة v50) */X.ver=2;ch=true}
 return ch}
V5.seedState=seedState;
var touch=function(o){if(o)o.u=NOW();return o};
V5.touch=touch;
var live=function(a){return (a||[]).filter(function(o){return o&&!o.deleted})};
V5.live=live;
var unit=function(id){return (S.v51.units||[]).find(function(u){return u.id==id})};
V5.unit=unit;
var unitName=function(id,en){var u=unit(id);return u?(en?(u.nameEn||u.nameAr):u.nameAr):''};
V5.unitName=unitName;
var degree=function(id){return (S.v51.degrees||[]).find(function(d){return d.id==id})};
V5.degree=degree;
var prog=function(id){return S.programs.find(function(p){return p.id==id})};
V5.prog=prog;
var isEng=function(p){return !!(p&&(p.id==DIP||p.kind==='program'))};
V5.isEng=isEng;
var engProgs=function(all){return S.programs.filter(function(p){return isEng(p)&&(all||!(p.eng&&p.eng.deleted))})};
V5.engProgs=engProgs;
var pCourses=function(p,all){return ((p&&p.courses)||[]).filter(function(c){return !c.legacy&&(all||!c.deleted)})};
V5.pCourses=pCourses;
var stuIn=function(s,pid){return s&&(s.prog==pid||(s.en51||[]).some(function(e){return e.pid==pid&&!e.out}))};
V5.stuIn=stuIn;
var en112Of=function(s,pid){return s&&(s.en51||[]).find(function(e){return e.pid==pid&&!e.out})};
var en112St=function(s,pid){if(!s)return '';if(s.prog==pid)return s.status||'منتظم';var e=en112Of(s,pid);return e?(e.status||'منتظم'):''};
var en112Set=function(s,pid,st){if(!s)return;if(s.prog==pid){s.status=st;return}var e=en112Of(s,pid);if(e){e.status=st;e.u=NOW()}};
V5.enOf=en112Of;
V5.enStatus=en112St;
V5.setEnStatus=en112Set;
var progStudents=function(pid){return S.students.filter(function(s){return stuIn(s,pid)})};
V5.progStudents=progStudents;
var courseProg=function(cid){return S.programs.find(function(p){return (p.courses||[]).some(function(c){return c.id==cid})})};
V5.courseProg=courseProg;
var who=function(){if(typeof me==='undefined'||!me)return'—';if(me.unit){var m=(S.v51.members||[]).find(function(x){return x.id==me.mid});return (m?(m.user||m.name):me.mid)+'@'+unitName(me.unit)}try{return sessionStorage.getItem('tw')||S.adminUser||'admin'}catch(e){return'admin'}};
V5.who=who;
function aud(action,target,detail){try{audit4(action,target||'',(detail||'')+((typeof me!=='undefined'&&me&&me.unit)?' · '+L('الجهة: ','Unit: ')+unitName(me.unit):''));var a=S.audit[S.audit.length-1];if(a&&typeof me!=='undefined'&&me){if(me.unit){a.unit=me.unit;a.mid=me.mid;a.by=who()}a.v51=1}}catch(e){console.warn('v51 audit',e)}}
V5.aud=aud;
var fnv=function(s){var h=0x811c9dc5;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=(h+((h<<1)+(h<<4)+(h<<7)+(h<<8)+(h<<24)))>>>0}return ('0000000'+h.toString(16)).slice(-8)+s.length.toString(36)};
V5.fnv=fnv;
function storeImg(u){if(!u)return'';if(/^(def|h|global):/.test(u))return u;var h=fnv(u);if(!S.v51.imgs[h]){S.v51.imgs[h]=u;(S.v51.sync.imgNew=S.v51.sync.imgNew||{})[h]=1}return 'h:'+h}
function globalRef(k){var cur=(S.img||{})[k];return cur?storeImg(cur):'def:'+k}
function imgOf(ref){if(!ref)return'';var m=/^(def|h|global):(.*)$/.exec(ref);if(!m)return ref;
 if(m[1]==='def')return (typeof DEF!=='undefined'&&DEF[m[2]])||'';
 if(m[1]==='global'){var g={logo:LOGO,logo2:LOGO2,seal:SEAL,sig:SIG}[m[2]];return g||''}
 return S.v51.imgs[m[2]]||''}
var resolveRef=function(ref){return /^global:/.test(ref||'')?globalRef(ref.slice(7)):ref};
V5.storeImg=storeImg;
V5.imgOf=imgOf;
V5.resolveRef=resolveRef;
function termVal(t,lang){var cfg=(S.v51.terms||{})[t.k]||{},i=lang==='en'?1:0;
 if(cfg.mode==='manual'){var v=lang==='en'?cfg.en:cfg.ar;if(v)return v}
 var b=t.bind,def=(lang==='en'?t.en0:t.ar0)[0]||'';if(!b)return def;
 if(b[0]==='inst'){var f=b[1+i];return (S.v51.inst&&S.v51.inst[f])||def}
 if(b[0]==='unit'){var u=unit(b[1]);if(!u||u.deleted)return def;return (lang==='en'?u.nameEn:u.nameAr)||def}
 return def}
V5.termVal=termVal;
var IP83={k:null,v:null};
function identityPairs(){var k;try{k=JSON.stringify([S.v51.terms||null,S.v51.custom||null,S.v51.i18n&&S.v51.i18n.v||null,typeof LG!=='undefined'?LG:''])}catch(e){k=null}if(k!==null&&IP83.k===k&&IP83.v)return IP83.v.slice();var r=identityPairs0();if(k!==null){IP83.k=k;IP83.v=r}return r.slice()}
function identityPairs0(){var out=[],ch=[];DEF_TERMS.forEach(function(t){['ar','en'].forEach(function(lg){var to=termVal(t,lg),from=(lg==='en'?t.en0:t.ar0);
  if(!from[0]||!to||to===from[0])return;from.forEach(function(f){if(f&&f!==to){out.push([f,to,t.stem?(lg==='en'?'se':'sa'):'']);ch.push(f)}})})});
 out.slice().forEach(function(p){if(/[a-z]/.test(p[0])&&!p[2]){out.push([p[0].toUpperCase(),p[1].toUpperCase(),'']);if(/^At Tamhid/.test(p[0]))out.push([p[0].toUpperCase().replace('AT TAMHID','AT TAMHID'),p[1].toUpperCase(),''])}});
 live(S.v51.custom).forEach(function(c){if(c.from&&c.to!=null&&c.from!==c.to){out.push([c.from,c.to,'']);ch.push(c.from)}});
 /* حماية: العبارة الأطول غير المعدّلة لا تُمس باستبدال عبارة أقصر منها (مثل «مجلس الشؤون التعليمية» داخل «مجلس الشؤون التعليمية») */
 DEF_TERMS.forEach(function(t){if(t.stem)return;[].concat(t.ar0,t.en0).forEach(function(A){if(!A||ch.indexOf(A)>-1)return;if(out.some(function(p){return !p[2]&&p[0]!==A&&A.indexOf(p[0])>-1}))out.push([A,A,'lock'])})});
 return out}
V5.identityPairs=identityPairs;
var reEsc=function(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')};
var AR='\\u0621-\\u064A\\u0671-\\u06D3';
function caseLike(src,to){if(src===src.toUpperCase()&&/[A-Z]/.test(src))return to.toUpperCase();if(src[0]===src[0].toLowerCase())return to.charAt(0).toLowerCase()+to.slice(1);return to}
function compile(pairs){var P=pairs.filter(function(p){return p&&p[0]});var ph=P.filter(function(p){return p[2]!=='sa'&&p[2]!=='se'}).sort(function(a,b){return b[0].length-a[0].length}),st=P.filter(function(p){return p[2]==='sa'||p[2]==='se'});
 return ph.concat(st).map(function(p){var f=p[0],to=p[1],k=p[2];
  if(k==='sa')return{re:new RegExp('(^|[^'+AR+'])((?:[وف])?(?:(?:[بك]?ال)|لل)?)'+reEsc(f)+'(?=$|[^'+AR+'])','g'),stem:1,fn:function(m){return[m[1]+m[2],to]}};
  if(k==='se')return{re:new RegExp('\\b'+reEsc(f)+'\\b','gi'),stem:1,fn:function(m){return['',caseLike(m[0],to)]}};
  return{re:new RegExp(reEsc(f),'g'),lock:k==='lock'?1:2,fn:function(){return['',to]}}})}
function applyText(t,R){if(!t||!R||!R.length)return t;var segs=[{s:t,l:0}];
 R.forEach(function(r){var out=[];segs.forEach(function(g){if(g.l===2||(g.l===1&&!r.stem)){out.push(g);return}var s=g.s,last=0,m;r.re.lastIndex=0;
  while((m=r.re.exec(s))!==null){if(m[0]==='')break;var rv=r.fn(m);if(m.index>last)out.push({s:s.slice(last,m.index),l:g.l});if(rv[0])out.push({s:rv[0],l:g.l});out.push({s:rv[1],l:r.stem?2:Math.max(r.lock,g.l)});last=m.index+m[0].length}
  if(last<s.length)out.push({s:s.slice(last),l:g.l})});segs=out});
 return segs.map(function(g){return g.s}).join('')}
var SKIP_SEL='script,style,textarea,input,select option[value],code,pre,.v51-raw,[data-v51raw]';
function applyTerms(root,R){if(!root||!R||!R.length)return 0;var n=0,w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),x,L2=[];while(x=w.nextNode())L2.push(x);
 L2.forEach(function(t){var p=t.parentNode;if(!p||!p.closest||p.closest(SKIP_SEL))return;var v=t.nodeValue;if(!v||!v.trim())return;var nv=applyText(v,R);if(nv!==v){t.nodeValue=nv;n++}});
 if(root.querySelectorAll)root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(function(el){['placeholder','title','aria-label'].forEach(function(a){var v=el.getAttribute(a);if(v){var nv=applyText(v,R);if(nv!==v)el.setAttribute(a,nv)}})});
 return n}
V5.compile=compile;
V5.applyText=applyText;
V5.applyTerms=applyTerms;
function idPayload(){return{pairs:identityPairs(),logo:globalRef('logo'),logo2:globalRef('logo2')}}
function curIV(){var H=S.v51.instHist,pl=idPayload(),key=fnv(JSON.stringify(pl)),last=H[H.length-1];
 if(last&&last.key===key)return last.v;
 var v=(last?last.v:0)+1;H.push({id:'iv-'+v,v:v,key:key,at:NOW(),by:who(),d:pl,u:NOW()});
 if(last)aud(L('تحديث الهوية المؤسسية (إصدار جديد)','Institution identity updated (new version)'),'IV-'+v,L('ينعكس على جميع الوثائق بما فيها الصادرة سابقاً','Applies to all documents, including earlier ones'));
 return v}
var ivData=function(v){var h=S.v51.instHist.find(function(x){return x.v==v});return h?h.d:idPayload()};
V5.curIV=curIV;
V5.ivData=ivData;
var DTL={grad:['وثيقة تخرج (القالب العام)','Graduation certificate (generic template)'],dgrad:['وثيقة تخرج — الدبلوم العام','Graduation certificate — Diploma'],ggrad:['وثيقة تخرج — البرامج الأكاديمية','Graduation certificate — academic programs'],gtr:['السجل الأكاديمي الرسمي (يصدر برقم)','Official academic transcript (numbered)']};
var DOC_TYPES=function(){var o=[];Object.keys(CT).forEach(function(k){var l=DTL[k]||CT[k];o.push([k,l[0],l[1]])});
 if(!CT.dgrad)o.push(['dgrad',DTL.dgrad[0],DTL.dgrad[1]]);
 o.push(['transcript','السجل الأكاديمي (معاينة)','Academic transcript (preview)'],['card','البطاقات التعريفية — الطلاب','ID cards — students'],['cardf','البطاقات التعريفية — أعضاء هيئة التدريس','ID cards — faculty'],['carda','البطاقات التعريفية — أعضاء الإدارة','ID cards — staff']);return o};
V5.DOC_TYPES=DOC_TYPES;
var posById=function(id){return (S.v51.positions||[]).find(function(p){return p.id==id})};
var sealById=function(id){return (S.v51.seals||[]).find(function(p){return p.id==id})};
V5.posById=posById;
V5.sealById=sealById;
function profileOf(type){var P=S.v51.profiles||{};return P[type]||P._default||{pos:['pos-president'],seals:['seal-pres']}}
function occNow(p,date){date=date||TODAY();var O=(p.occ||[]).filter(function(o){return !o.deleted&&(!o.from||o.from<=date)&&(!o.to||o.to>=date)});return O[O.length-1]||null}
V5.profileOf=profileOf;
V5.occNow=occNow;
function resolveSigners(type,date){var pr=profileOf(type),out=[];
 (pr.pos||[]).forEach(function(id){var p=posById(id);if(!p||p.deleted)return;var o=occNow(p,date);if(!o)return;
  out.push({p:p.id,o:o.id,n:o.name||'',ne:o.nameEn||'',t:p.titleAr||'',te:p.titleEn||'',img:resolveRef(o.sig||'global:sig')})});
 if(!out.length){var g=posById('pos-gm'),o2=g&&(occNow(g,date)||(g.occ||[]).filter(function(x){return!x.deleted}).slice(-1)[0]);
  if(o2)out.push({p:'pos-gm',o:o2.id,n:o2.name||'',ne:o2.nameEn||'',t:g.titleAr,te:g.titleEn,img:resolveRef(o2.sig||'global:sig'),fb:1})}
 return out}
/* v288: الختم في السجل الأكاديمي وحده؛ وكل الوثائق والشهادات والخطابات الأخرى بالتوقيع فقط */function sealOn(type){if(!(type==='transcript'||type==='gtr'))return false;var P=S.v51.profiles||{},p=P[type];if(p&&p.showSeal!=null)return !!+p.showSeal;return true}
V5.sealOn=sealOn;
function resolveSeals(type){var pr=profileOf(type);if(!sealOn(type))return [];return (pr.seals||[]).map(sealById).filter(function(s){return s&&!s.deleted&&s.active!==0}).map(function(s){return resolveRef(s.img||'global:seal')})}
function isDefaultSig(sg,se,sealIds){if(sg.length!==1)return false;var s=sg[0];
 return s.p==='pos-gm'&&s.o==='occ-gm-1'&&s.n===SGD0.name&&s.ne===SGD0.nameEn&&s.t===SGD0.title&&s.te===SGD0.titleEn&&se.length===1&&sealIds.length===1&&sealIds[0]==='seal-main'}
V5.resolveSigners=resolveSigners;
V5.resolveSeals=resolveSeals;
function ovPairs(type){var d=(S.v51.docs||{})[type]||{};return live(d.ovr).filter(function(x){return x.from}).map(function(x){return[x.from,x.to||'','']})}
var YW=function(n){n=+n;return n===1?'عام واحد':n===2?'عامين':n>2&&n<11?n+' أعوام':n+' عاماً'};
var YWE=function(n){n=+n;var w=['zero','one','two','three','four','five','six','seven','eight','nine','ten'][n]||String(n);return w+' year'+(n===1?'':'s')};
var NW=function(n){n=+n;return ['','فصل دراسي واحد','فصلين دراسيين','ثلاثة فصول دراسية','أربعة فصول دراسية'][n]||(n+' فصول دراسية')};
var LVW=function(n){n=+n;return n===1?'مستوى واحد':n===2?'مستويان':n>2&&n<11?n+' مستويات':n+' مستوى'};
V5.LVW=LVW;
var NWE=function(n){n=+n;return (['','one','two','three','four'][n]||String(n))+' semester'+(n===1?'':'s')};
function progPairs(pid){var p=prog(pid);if(!p||p.id!=DIP||!p.eng)return[];var e=p.eng,o=[],h=+p.hours||84,lv=+e.levels||4,yr=+e.years||2,per=Math.max(1,Math.round(lv/yr));
 if(typeof DIPN!=='undefined'&&p.name&&p.name!==DIPN)o.push([DIPN,p.name,'']);
 if(e.awardAr&&e.awardAr!=='دبلوم عام في اللغة العربية لغير الناطقين بها')o.push(['دبلوم عام في اللغة العربية لغير الناطقين بها',e.awardAr,'']);
 if(e.awardEn&&e.awardEn!=='The Diploma in Arabic for Non-Native Speakers')o.push(['The Diploma in Arabic for Non-Native Speakers',e.awardEn,'']);
 if(h!==84||lv!==4){o.push(['مدة البرنامج: 84 ساعة معتمدة - 4 فصول دراسية','مدة البرنامج: '+h+' ساعة معتمدة - '+lv+' فصول دراسية',''],['Program Duration: 84 Credit Hours - 4 Semesters','Program Duration: '+h+' Credit Hours - '+lv+' Semesters',''],
  ['سنتان · 4 فصول دراسية · 84 ساعة معتمدة',e.durAr||'',''],['سنتان · 4 فصول · 84 ساعة معتمدة',e.durAr||''],['84 ساعة معتمدة',h+' ساعة معتمدة',''],['4 مستويات',lv+' مستويات','']);}
 if(yr!==2||lv!==4)o.push(['موزعة على عامين بواقع فصلين دراسيين في كل عام','موزعة على '+YW(yr)+' بواقع '+NW(per)+' في كل عام',''],['Distributed over two years, two semesters per year','Distributed over '+YWE(yr)+', '+NWE(per)+' per year','']);
 var dg=degree(e.degree);if(dg&&dg.ar!=='دبلوم عام')o.push(['دبلوم عام',dg.ar,'']);
 return o.filter(function(x){return x[1]&&x[0]!==x[1]})}
V5.progPairs=progPairs;
function snapNow(type,pid){var pr=profileOf(type),sg=resolveSigners(type),se=resolveSeals(type);
 return{iv:curIV(),sg:sg,se:se,sv:sealOn(type)?1:0,d:isDefaultSig(sg,se,pr.seals||[])?1:0,ov:ovPairs(type),pr:progPairs(pid),at:NOW()}}
V5.snapNow=snapNow;
V5.snapLegacy=function(t,p){return snapNow(t,p)};
function ctxOf(c,type){var sn=c&&c.v51;if(sn&&sn.iv){var d=ivData(sn.iv);return{pairs:(d.pairs||[]).concat(sn.ov||[],sn.pr||[]),logo:d.logo,logo2:d.logo2,sg:sn.sg||[],se:sn.se||[],d:sn.d,snap:1}}
 var cur=snapNow(type,c&&c.prog);var d2=ivData(cur.iv);return{pairs:(d2.pairs||[]).concat(cur.ov,cur.pr),logo:d2.logo,logo2:d2.logo2,sg:cur.sg,se:cur.se,d:cur.d}}
V5.ctxOf=ctxOf;
function withGlobals(ctx,fn){var g={L:LOGO,L2:LOGO2,G:SIG,M:SEAL},H=S.home||{},h={s:H.signer,st:H.signerTitle,se:H.signerEn,ste:H.signerTitleEn};
 try{if(ctx.logo){var a=imgOf(ctx.logo);if(a)LOGO=a}if(ctx.logo2){var b=imgOf(ctx.logo2);if(b)LOGO2=b}
  if(ctx.sg&&ctx.sg[0]){var c=imgOf(ctx.sg[0].img);if(c)SIG=c;if(!ctx.d){H.signer=ctx.sg[0].n;H.signerEn=ctx.sg[0].ne;H.signerTitle=ctx.sg[0].t;H.signerTitleEn=ctx.sg[0].te}}
  if(ctx.se&&ctx.se[0]){var d=imgOf(ctx.se[0]);if(d)SEAL=d}
  return fn()}
 finally{LOGO=g.L;LOGO2=g.L2;SIG=g.G;SEAL=g.M;H.signer=h.s;H.signerTitle=h.st;H.signerEn=h.se;H.signerTitleEn=h.ste}}
V5.withGlobals=withGlobals;
function sigCols(sg,en,cls){return sg.map(function(s){return '<div class="v51sg"><div class="t">'+E(s.t)+'</div>'+(en&&s.te?'<div class="te">'+E(s.te)+'</div>':'')+'<div class="im"><img src="'+imgOf(s.img)+'" alt=""></div><i class="ln"></i><div class="nmz">'+E(s.n)+'</div>'+(en&&s.ne?'<div class="nme">'+E(s.ne)+'</div>':'')+'</div>'}).join('')}
function rewriteSigs(root,ctx){var sg=ctx.sg||[],se=(ctx.se||[]).map(imgOf).filter(Boolean),n=sg.length;if(!n)return;
 root.querySelectorAll('.d-dn,.g-dn').forEach(function(dn){var g=dn.classList.contains('g-dn'),en=!!dn.querySelector('.te,.nme'),ft=dn.parentElement;
  if(n===1){var s=sg[0],q=function(k){return dn.querySelector(k)};if(q('.t'))q('.t').textContent=s.t;if(q('.te'))q('.te').textContent=s.te||'';if(q('.nmz'))q('.nmz').textContent=s.n;if(q('.nme'))q('.nme').textContent=s.ne||'';var im=q('.im img');if(im)im.setAttribute('src',imgOf(s.img));}
  else{dn.classList.add('v51ms');dn.style.setProperty('--n',n);[].slice.call(dn.children).forEach(function(ch){if(!ch.classList.contains('sl'))ch.remove()});
   var row=document.createElement('div');row.className='v51row';row.innerHTML=sigCols(sg,en);dn.prepend(row);
   var w=g?Math.min(660,230*n):Math.min(460,150*n);if(g){dn.style.marginLeft=(-w/2)+'px';dn.style.top='-14px'}dn.style.width=w+'px';if(ft&&/(d|g)-ft/.test(ft.className))ft.style.gridTemplateColumns='minmax(0,1fr) '+w+'px minmax(0,1fr)'}
  var sls=dn.querySelectorAll('img.sl');if(!se.length){sls.forEach(function(x){x.remove()})}
  else{var first=sls[0];if(!first){first=document.createElement('img');first.className='sl';dn.appendChild(first)}first.setAttribute('src',se[0]);
   for(var i=1;i<se.length;i++){var x=document.createElement('img');x.className='sl v51sl'+i;x.setAttribute('src',se[i]);x.alt='';dn.appendChild(x)}
   if(n>1){var cw=(parseFloat(dn.style.width)||300)/n,SL=dn.querySelectorAll('img.sl');[].forEach.call(SL,function(im,i){var k=n-1-(i%n);im.style.cssText='position:absolute;right:auto;left:'+Math.round(k*cw+(g?4:2))+'px;top:'+(g?46:40)+'px;width:'+(g?70:58)+'px;height:'+(g?70:58)+'px;opacity:.78;transform:rotate('+(i%2?7:-8)+'deg);z-index:0;pointer-events:none'})}}});
 root.querySelectorAll('.sgn').forEach(function(b){var s=sg[0],im=b.querySelector('img');if(im)im.setAttribute('src',imgOf(s.img));
  var sm=b.querySelector('small'),sp=b.querySelector('span[dir=ltr]');var keep=[sm&&sm.outerHTML,sp&&sp.outerHTML];
  b.innerHTML='<img src="'+imgOf(s.img)+'" alt=""><div class="ln"></div>'+E(s.n)+'<br><b>'+E(s.t)+'</b>'+(keep[1]?'<span dir="ltr" style="display:block;font:600 15px \'Cormorant Garamond\',Georgia,serif">'+E(s.ne)+' — '+E(s.te)+'</span>':'')+(keep[0]?'<br>'+keep[0]:'')+(n>1?'<div class="v51more">'+sg.slice(1).map(function(o){return '<span><img src="'+imgOf(o.img)+'" alt="">'+E(o.n)+' — '+E(o.t)+'</span>'}).join('')+'</div>':'')});
 root.querySelectorAll('.cert2 .sl img,.cert3 .sl img').forEach(function(im){if(se[0])im.setAttribute('src',se[0]);else im.remove()});
 root.querySelectorAll('.x-sg').forEach(function(b){var s=sg[0],im=b.querySelector('img');if(im)im.setAttribute('src',imgOf(s.img));var ds=b.querySelectorAll(':scope>div:not(.ln)');if(ds[0])ds[0].textContent=s.n;if(ds[1])ds[1].textContent=s.t});
 root.querySelectorAll('img.x-sl2').forEach(function(im){if(se[0])im.setAttribute('src',se[0]);else im.remove()})}
V5.rewriteSigs=rewriteSigs;
function post(html,ctx){if(!html||typeof html!=='string')return html;var t=document.createElement('template');t.innerHTML=html;var r=t.content;
 if(!ctx.d)rewriteSigs(r,ctx);applyTerms(r,compile(ctx.pairs||[]));var f=r.firstElementChild;if(f)f.setAttribute('data-v51','1');return t.innerHTML}
V5.post=post;
W.v51Serial=function(peek){var cfg=(S.v51&&S.v51.serial)||{prefix:'TISA',width:4,year:'issue'};S.n=S.n||{};if(!S.n.rec)S.n.rec=1;
 var yr=cfg.year==='issue'||!cfg.year?String(new Date().getFullYear()):String(cfg.year),pre=(cfg.prefix||'TISA').replace(/[^A-Za-z0-9]/g,'')||'TISA',w=+cfg.width||4;
 var used=function(r){return S.certs.some(function(c){return c.rec==r})||((S.v51&&S.v51.reserved)||[]).indexOf(r)>-1};
 var n=S.n.rec,r;for(var g=0;g<100000;g++){r=pre+'-'+yr+'-'+pad(n,w);if(!used(r))break;n++}
 if(!peek)S.n.rec=n+1;return r};
var GL=function(g){g=+g;return g>=4.5?'ممتاز':g>=3.75?'جيد جداً':g>=2.75?'جيد':g>=2?'مقبول':'—'};
var GLE=function(g){g=+g;return g>=4.5?'Excellent':g>=3.75?'Very Good':g>=2.75?'Good':g>=2?'Acceptable':'—'};
V5.GL=GL;
V5.GLE=GLE;
function calcP(s,p,lv){if(p&&p.id==DIP&&typeof calc==='function')return calc(s,lv);var H=0,Q=0,Eh=0,R=0;
 pCourses(p).filter(function(c){var g=(s.gr||{})[c.id];return (!lv||c.term==lv)&&((s.reg||[]).indexOf(c.id)>-1||(g&&g.fin))}).forEach(function(c){var g=(s.gr||{})[c.id],h=+c.hrs||0;R+=h;
  if(g&&g.fin){if(!g.eq){H+=h;Q+=(+g.pts||0)*h}if(g.ok)Eh+=h}});return{gpa:H?Q/H:null,H:H,E:Eh,R:R}}
V5.calcP=calcP;
var kvT=function(rows){return '<table class="kv"><tbody>'+rows.filter(function(r){return r[1]!==''&&r[1]!=null}).map(function(r){return '<tr><th>'+r[0]+'</th><td>'+r[1]+'</td></tr>'}).join('')+'</tbody></table>'};
var bdi=function(x){return '<bdi dir="ltr">'+E(x)+'</bdi>'};
function d14(h,c){try{if(W.d14&&typeof W.d14.restyleLetter==='function'&&/^\s*<div class="tmw"/.test(h||'')&&!/data-d14/.test(h))return W.d14.restyleLetter(h,c)}catch(e){console.error('v51 d14',e)}return h}
function genGrad(c){var p=prog(c.prog)||{name:'—',eng:{}},e=p.eng||{},s=S.students.find(function(x){return x.id==c.sid})||{},dg=degree(e.degree)||{ar:'',en:''},col=unit(e.unitId),bi=c.lang==='bi'&&(c.nameEn||s.nameEn);
 var F=/أنثى|female/i.test(s.sex||s.gender||''),std=F?'الطالبة':'الطالب',hn=F?'ها':'ه',tx=c.text?'<p>'+E(c.text)+'</p>':'';
 var A='<p>يشهد معهد التمهيد بأن '+std+'</p><div class="nm4">'+E(c.name)+'</div>'+
  kvT([['الرقم الأكاديمي',bdi(c.sid)],['الجنسية',E(c.nat||s.nat||'')],['رقم الهوية / الجواز',c.pid||s.pid?bdi(c.pid||s.pid):''],['البرنامج',E(p.name)],['الدرجة العلمية',E(dg.ar)],['الجهة التابع لها البرنامج',col&&col.type!=='central'?E(col.nameAr):''],['مدة البرنامج',E(LVW(e.levels||1)+' · '+YW(e.years||1))],['الساعات المعتمدة المجتازة',E(c.hours)],['المعدل التراكمي',c.gpa!=null&&c.gpa!==''?bdi((+c.gpa).toFixed(2))+' من 5.00':''],['التقدير العام',E(c.grade)],['تاريخ التخرج',c.gdate?bdi(c.gdate):'']])+
  '<p>قد أتمّ'+(F?'ت':'')+' جميع متطلبات التخرج في البرنامج المذكور، ومُنح'+(F?'ت':'')+' '+E(dg.ar?('درجة '+dg.ar):'هذه الوثيقة')+(c.decNo?' بقرار مجلس الشؤون التعليمية رقم ( '+bdi(c.decNo)+' )'+(c.decDate?' وتاريخ '+bdi(c.decDate):''):'')+'.</p>'+tx+'<p>وقد أُعطيت ل'+hn+' هذه الوثيقة إثباتاً لذلك، والله ولي التوفيق.</p>';
 var En=bi?'<div class="enb"><p>At Tamhid Institute hereby certifies that</p><div class="nm4" dir="ltr">'+E(c.nameEn||s.nameEn)+'</div>'+
  kvT([['Student ID',bdi(c.sid)],['Program',E(e.nameEn||c.progEn||p.name)],['Degree',E(dg.en)],['Credit hours earned',E(c.hours)],['Cumulative GPA',c.gpa!=null&&c.gpa!==''?bdi((+c.gpa).toFixed(2))+' / 5.00':''],['General grade',E(GLE(c.gpa))],['Graduation date',c.gdate?bdi(c.gdate):'']])+
  '<p>has completed all graduation requirements of the above program and has been awarded '+E(dg.en?('the '+dg.en):'this certificate')+(c.decNo?' by decision of the Board of Educational Affairs No. ('+E(c.decNo)+')'+(c.decDate?' dated '+E(c.decDate):''):'')+'.</p></div>':'';
 return d14(W.frame4(c.rec,'وثيقة تخرج',bi?'Graduation Certificate':'',A+En,c.date,'grad',bi),c)}
function genTr(c){var p=prog(c.prog)||{name:'—',eng:{}},e=p.eng||{},a=c.acad||{},s0=S.students.find(function(x){return x.id==c.sid})||{},s={id:c.sid,name:c.name,nat:c.nat||s0.nat,reg:a.reg||s0.reg||[],gr:a.gr||s0.gr||{},status:a.status||s0.status,lvl:a.lvl||1};
 var dg=degree(e.degree)||{ar:''},col=unit(e.unitId),LV=+e.levels||1,lvName=function(n){return (e.lvlWord||'المستوى')+' '+n};
 var h='<table class="kv"><tbody><tr><th>الاسم</th><td>'+E(s.name)+'</td></tr><tr><th>الرقم الأكاديمي</th><td>'+bdi(s.id)+'</td></tr><tr><th>البرنامج</th><td>'+E(p.name)+'</td></tr><tr><th>الدرجة العلمية</th><td>'+E(dg.ar)+'</td></tr>'+(col&&col.type!=='central'?'<tr><th>الجهة</th><td>'+E(col.nameAr)+'</td></tr>':'')+'<tr><th>الحالة الدراسية</th><td>'+E(s.status||'')+'</td></tr></tbody></table>';
 for(var l=1;l<=LV;l++){var Cs=pCourses(p).filter(function(c){return +c.term===l&&(s.reg.indexOf(c.id)>-1||(s.gr[c.id]&&s.gr[c.id].fin))});if(!Cs.length)continue;
  var k=calcP(s,p,l);h+='<h3>'+E(lvName(l))+' — المعدل: '+(k.gpa==null?'—':(+k.gpa).toFixed(2))+' / 5.00</h3><table class="trn"><tr><th>الرمز</th><th>المقرر</th><th>الساعات</th><th>الدرجة</th><th>التقدير</th></tr>'+
   Cs.map(function(c){var g=s.gr[c.id];return '<tr><td>'+E(c.code||'—')+'</td><td class="n">'+E(c.name)+'</td><td>'+(+c.hrs||0)+'</td><td>'+(g&&g.fin?E(g.score):'—')+'</td><td>'+(g&&g.fin?E(g.gl):'قيد الدراسة')+'</td></tr>'}).join('')+'</table>'}
 var K=calcP(s,p);h+='<p><b>المعدل التراكمي: '+(K.gpa==null?'—':(+K.gpa).toFixed(2))+' / 5.00</b> · الساعات المسجّلة: '+K.R+' · المجتازة: '+K.E+(e.grad&&e.grad.hours?' من '+e.grad.hours:'')+'</p><p class="note">* المعدل على مقياس 5.00. لا تُعدّ هذه الوثيقة معتمدة إلا بالختم والتوقيع المعتمدين.</p>';
 return d14(W.frame4(c.rec,'السجل الأكاديمي','Academic Transcript',h,c.date,'rec'),c)}
function dipTr(c){var s=S.students.find(function(x){return x.id==c.sid});if(!s||typeof W.seeRec!=='function')return genTr(c);
 var a=c.acad||{},keep={reg:s.reg,gr:s.gr,lvl:s.lvl,status:s.status},cap=null,sh=W.show,cur0=typeof cur!=='undefined'?cur:'',curN0=typeof curN!=='undefined'?curN:'';
 try{if(a.reg){s.reg=a.reg;s.gr=a.gr;s.lvl=a.lvl;s.status=a.status}W.show=function(h){cap=h};W.seeRec(s.id)}catch(e){console.error('v51 dipTr',e)}
 finally{W.show=sh;s.reg=keep.reg;s.gr=keep.gr;s.lvl=keep.lvl;s.status=keep.status;try{cur=cur0;curN=curN0}catch(e){}}
 if(!cap)return genTr(c);var old=trNo67(s.id);try{cap=cap.split(qr(vlink(old))).join(qr(vlink(c.rec)))}catch(e){}
 var T='(?:<[^>]*>)*',re=new RegExp(old.split('').map(function(ch){return ch.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join(T),'g');
 return cap.replace(re,function(){return '<bdi dir="ltr">'+c.rec+'</bdi>'})}
var GEN={ggrad:genGrad,gtr:function(c){return c.prog==DIP?dipTr(c):genTr(c)}};
V5.GEN=GEN;
if(!CT.ggrad)CT.ggrad=['وثيقة تخرج','Graduation Certificate'];
if(!CT.gtr)CT.gtr=['السجل الأكاديمي الرسمي','Official Academic Transcript'];
if(typeof ACC!=='undefined'){ACC.ggrad=ACC.ggrad||'#7a1f3d';ACC.gtr=ACC.gtr||'#13306b'}
var _cert=W.certHTML;
W.certHTML=function(c){if(!c)return _cert.apply(this,arguments);var self=this,args=arguments,type=c.type||'part';
 try{var ctx=ctxOf(c,type);return withGlobals(ctx,function(){var h=(GEN[type]&&GEN[type](c,ctx))||_cert.apply(self,args);return post(h,ctx)})}
 catch(e){console.error('v51 certHTML',e);return _cert.apply(this,arguments)}};
var _show=W.show;
W.show=function(h,n){try{if(typeof h==='string'&&h.indexOf('data-v51="1"')<0){var type=/^record-/.test(n||'')?'transcript':/^card-/.test(n||'')?'card':null;
  if(type||!S.certs.some(function(c){return c.rec==n})){var ctx=ctxOf(null,type||'_default');h=post(h,ctx)}}}catch(e){console.error('v51 show',e)}
 return _show.apply(this,[h,n].concat([].slice.call(arguments,2)))};
function gradeFrom(score){var b=gradeOf39(score);return{score:Math.round(score*100)/100,gl:b[1],pts:b[2],ok:b[2]>=2}}
V5.gradeFrom=gradeFrom;
function reconcileExams(){var ch=0;(S.subs||[]).forEach(function(b){if(b.max65)return;/* v73: اختبارات البنوك تُرصد عند التسليم بعدد الأسئلة المسحوبة */var e=(S.exams||[]).find(function(x){return x.id==b.eid});if(!e||!e.courseId||e.pl||e.placement)return;
 var p=courseProg(e.courseId);if(!p||p.id==DIP)return;var s=S.students.find(function(x){return x.id==b.sid});if(!s)return;
 s.gr=s.gr||{};var old=s.gr[e.courseId];if(old&&old.man)return;if(old&&old.src==='exam51'&&old.sub==b.id&&old.tot===b.total)return;
 var n=(e.q||[]).length||+b.max||0;if(!n)return;var hasW=(e.q||[]).some(function(q){return q.ty=='wr'}),graded=b.st==='مُقيَّم'||b.st==='معتمد'||b.st==='تم الاعتماد والنشر'||!hasW;
 var pct=Math.min(100,Math.max(0,(+b.total||0)/n*100)),g=gradeFrom(Math.round(pct)),thr=+e.passPct||60;
 s.gr[e.courseId]={rel:window.PUB270?0:1,score:g.score,gl:g.gl,pts:g.pts,ok:pct>=thr,fin:graded?1:0,prov:graded?0:1,src:'exam51',sub:b.id,tot:b.total,eid:e.id,date:TODAY()};
 if((s.reg||[]).indexOf(e.courseId)<0)s.reg=(s.reg||[]).concat([e.courseId]);ch++;
 aud(L('رصد آلي فوري لدرجة اختبار','Instant automatic exam grading'),s.id,(p.name||'')+' · '+e.courseId+' · '+Math.round(pct)+'%')});return ch}
V5.reconcileExams=reconcileExams;
var docOn=function(t){var d=(S.v51.docs||{})[t];return !(d&&d.on===false)};
V5.docOn=docOn;
function pconf(p,t){var e=p.eng||(p.eng={}),D=e.docs||(e.docs={});if(!D[t]){D[t]=p.id==DIP?({gtr:{auto:1},dgrad:{auto:1},acc:{auto:0}}[t]||{auto:0}):({ggrad:{auto:1},gtr:{auto:1},acc:{auto:1}}[t]||{auto:0})}return D[t]}
V5.pconf=pconf;
function complete(s,p){if(!s||!p)return{ok:0,why:'—'};var e=p.eng||{},G=e.grad||{};
 if(p.id==DIP){if(typeof W.gradElig!=='function')return{ok:0,why:'—'};var r=W.gradElig(s);if(r.ok||/صدرت له وثيقة تخرج/.test(r.why||''))return{ok:1,gpa:calc(s).gpa,hours:calc(s).E};return r}
 if(!stuIn(s,p.id))return{ok:0,why:L('غير مقيّد في هذا البرنامج','Not enrolled in this programme')};
 if(G.needStatus&&en112St(s,p.id)!=='متخرج')return{ok:0,why:L('لم تُعتمد حالة التخرج في هذا البرنامج','Graduation status not approved in this programme')};
 var Cs=pCourses(p);if(!Cs.length)return{ok:0,why:L('لا توجد مقررات','No courses')};
 var req=(G.mandatory&&G.mandatory.length)?Cs.filter(function(c){return G.mandatory.indexOf(c.id)>-1}):Cs.filter(function(c){return c.type!=='اختياري'});
 var miss=req.filter(function(c){var g=(s.gr||{})[c.id];return !(g&&g.fin&&g.ok)});if(miss.length)return{ok:0,why:L('مقررات غير مجتازة: ','Courses not passed: ')+miss.length};
 var k=calcP(s,p);if(G.hours&&k.E<+G.hours)return{ok:0,why:L('الساعات المجتازة ','Earned hours ')+k.E+' / '+G.hours};
 if(G.minGpa&&(k.gpa||0)<+G.minGpa)return{ok:0,why:L('المعدل أقل من ','GPA below ')+G.minGpa};
 return{ok:1,gpa:k.gpa,hours:k.E}}
V5.complete=complete;
var hasDoc=function(s,p,t){return S.certs.some(function(c){return c.sid==s.id&&c.type==t&&!c.revoked&&(t==='dgrad'||c.prog==p.id)})};
var qKey=function(t,sid,pid){return t+'|'+sid+'|'+pid};
V5.qKey=qKey;
function queueDoc(t,s,p,x){var X=S.v51,k=qKey(t,s.id,p.id);X.queue=X.queue||[];X.qSkip=X.qSkip||[];if(X.qSkip.indexOf(k)>-1||X.queue.some(function(q){return q.k===k}))return null;
 X.queue.push({id:RID('q'),k:k,t:t,sid:s.id,pid:p.id,x:clone(x||{}),at:NOW()});V5.queued=(V5.queued||0)+1;return null}
V5.queueDoc=queueDoc;
function baseDoc(t,s,p,x){if(V5.qMode&&S.v51.autoConfirm)return queueDoc(t,s,p,x);var e=p.eng||{},c={type:t,rec:v51Serial(0,t),sid:s.id,uid:s.id,name:s.name,nameEn:s.nameEn||'',prog:p.id,progEn:e.nameEn||'',nat:s.nat||'',pid:s.pid||'',date:TODAY(),lang:(s.nameEn&&e.nameEn)?'bi':'ar',auto:1};
 Object.keys(x||{}).forEach(function(k){c[k]=x[k]});if(V5.preIssue&&!V5.preIssue(c))return null;c.v51=snapNow(t,p.id);if(V5.freeze52)V5.freeze52(c);S.certs.push(c);
 S.v51.autoLog.push({at:NOW(),rec:c.rec,type:t,sid:s.id,pid:p.id,by:who()});if(S.v51.autoLog.length>300)S.v51.autoLog.splice(0,S.v51.autoLog.length-300);
 aud(L('إصدار تلقائي لوثيقة','Automatic document issue'),c.rec,(CT[t]||[t])[0]+' · '+s.id);return c}
function issueFor(s,p,force){var out=[],pend=[],r=complete(s,p);if(!r.ok)return{out:out,pend:pend,why:r.why};
 if(p.id!=DIP&&p.eng&&p.eng.grad&&p.eng.grad.autoStatus&&en112St(s,p.id)!=='متخرج'){en112Set(s,p.id,'متخرج');aud(L('تحديث تلقائي لحالة القيد','Automatic enrolment status update'),s.id,'متخرج · '+(p.name||p.id))}
 var acad=function(){return{reg:(s.reg||[]).slice(),gr:clone(s.gr||{}),lvl:(en112Of(s,p.id)||{}).lvl||s.lvl||1,status:en112St(s,p.id)}};
 var gt=p.id==DIP?'dgrad':'ggrad',cg=pconf(p,gt),ct=pconf(p,'gtr');
 if(docOn('gtr')&&(ct.auto||force)&&!hasDoc(s,p,'gtr'))out.push(baseDoc('gtr',s,p,{acad:acad(),gpa:r.gpa!=null?(+r.gpa).toFixed(2):'',hours:r.hours}));
 if(docOn(gt)&&(cg.auto||force)&&!hasDoc(s,p,gt)){
  if(p.id==DIP){if(!cg.boardNo||!cg.sessNo){pend.push({sid:s.id,pid:p.id,t:gt,why:L('بانتظار رقم القرار والجلسة','Awaiting decision & session numbers')})}
   else{var d=typeof W.gradData==='function'?W.gradData(s):{};out.push(baseDoc('dgrad',s,p,{lang:'ar',gpa:d.gpa,gterm:d.gterm,gyear:d.gyear,gdate:d.gdate,boardNo:cg.boardNo,sessNo:cg.sessNo}))}}
  else out.push(baseDoc('ggrad',s,p,{gpa:r.gpa!=null?(+r.gpa).toFixed(2):'',grade:GL(r.gpa),hours:r.hours,gdate:TODAY(),decNo:cg.decNo||'',decDate:cg.decDate||''}))}
 return{out:out.filter(Boolean),pend:pend}}
V5.issueFor=issueFor;
var autoBusy=false;
V5.pending=[];
function autoDocs(){if(autoBusy||typeof me==='undefined'||!me||me.r!=='admin')return 0;if(me.unit&&!can('v51d')&&!can('v51p'))return 0;autoBusy=true;var n=0,pend=[];V5.qMode=1;V5.queued=0;
 try{engProgs().forEach(function(p){progStudents(p.id).forEach(function(s){var r=issueFor(s,p,false);n+=r.out.length;pend=pend.concat(r.pend||[])})});V5.pending=pend;
  if(n){save0();try{sbQueue()}catch(e){}V5.flash=L('أُصدرت تلقائياً ','Automatically issued ')+n+L(' وثيقة لاكتمال متطلبات البرامج.',' document(s) on program completion.')}}
 catch(e){console.error('v51 autoDocs',e)}finally{autoBusy=false;V5.qMode=0}if(V5.queued){save0();V5.flash=(V5.flash?V5.flash+' · ':'')+V5.queued+L(' وثيقة مستحقة بانتظار مراجعتك واعتمادك في «محرك الوثائق».',' document(s) due and awaiting your review in the Documents engine.')}return n}
V5.autoDocs=autoDocs;
var SVC_ADMIN=[['req','طلبات التسجيل','Registration requests'],['st','الطلاب','Students'],['tf','الهيئة','Faculty'],['pr','البرامج','Programs'],['cr','المقررات والجداول','Courses & schedules'],['ce','الشهادات','Certificates'],['dr','طلبات الوثائق','Document requests'],['cal','التقويم الأكاديمي','Academic calendar'],['apv','المزامنة والدرجات الآلية','Sync & automatic grades'],['ex','الاختبارات والتقييم','Exams & assessment'],['hm','الرئيسية والحساب','Home & account'],['id','الهوية البصرية','Visual identity'],['nw','الأخبار والفعاليات','News & events'],['lb','المكتبة','Library'],['sx','الإحصاءات والنسخ الاحتياطي','Statistics & backup'],['au','سجل العمليات والتدقيق','Audit log'],['pt','الشراكات','Partnerships'],['sh','الدورات والورش','Courses & workshops'],['fb','الشكاوى والمقترحات','Feedback'],['dash','التحليلات وأداء الهيئة','Analytics'],
 ['v51i','الهوية المؤسسية','Institution identity'],['v51p','إدارة البرامج الأكاديمية','Academic Programs Management'],['v51o','الهيكل الإداري والصلاحيات','Organisation & permissions'],['v51s','التوقيعات والأختام','Signatures & seals'],['v51d','محرك الوثائق والبطاقات','Documents engine & ID cards'],['v51b','سلة المحذوفات والمزامنة','Recycle bin & sync']];
var SVC_PORTAL=[['st.card','البطاقة الأكاديمية','Academic ID card','students'],['st.record','السجل الأكاديمي','Academic transcript','students'],['st.docreq','طلب الوثائق','Document requests','students'],['st.exams','الاختبارات','Exams','students'],['st.sched','الجدول الدراسي','Timetable','students'],['st.fees','الرسوم والمنح','Fees & scholarships','students'],
 ['tf.card','بطاقة العضوية','Membership card','faculty'],['tf.docreq','طلب الوثائق','Document requests','faculty'],['tf.courses','مقرراتي في البرامج','My program courses','faculty']];
V5.SVC_ADMIN=SVC_ADMIN;
V5.SVC_PORTAL=SVC_PORTAL;
var TABLBL={};
SVC_ADMIN.forEach(function(s){TABLBL[s[1]]=s[0];TABLBL[s[2]]=s[0]});
function perm(svc,col){var P=S.v51.perms||{},r=P[svc];if(!r||r[col]===undefined){if(col==='students'||col==='faculty')return true;var d=(P[svc]||{}).staff;return col==='staff'?false:!!d}return !!r[col]}
function can(svc){if(typeof me==='undefined'||!me)return false;if(me.r==='admin'&&!me.unit)return true;
 if(me.r==='admin'&&me.unit){var u=unit(me.unit);if(!u||u.deleted)return false;return perm(svc,me.unit)}
 if(me.r==='student')return perm(svc,'students');if(me.r==='faculty')return perm(svc,'faculty');return false}
V5.perm=perm;
V5.can=can;
function setPerm(svc,col,on){var P=S.v51.perms||(S.v51.perms={});var r=P[svc]||(P[svc]={});r[col]=on?1:0;S.v51.permsU=NOW();
 aud(L('تعديل مصفوفة الصلاحيات','Permission matrix change'),svc,col+' = '+(on?L('سماح','allow'):L('منع','deny')))}
V5.setPerm=setPerm;
async function hashPw(pw,salt){var t=salt+'|'+pw;try{if(W.crypto&&crypto.subtle){var b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0')}).join('')}}catch(e){}
 return 'f'+fnv(t)+fnv(t.split('').reverse().join(''))}
V5.hashPw=hashPw;
async function memberLogin(u,p){u=String(u||'').trim();var m=live(S.v51.members).find(function(x){return x.user&&x.user.toLowerCase()===u.toLowerCase()&&x.active!==0});if(!m||!m.hash)return null;
 var un=unit(m.unitId);if(!un||un.deleted||un.portalOff)return null;if(await hashPw(p,m.salt)!==m.hash)return null;return m}
V5.memberLogin=memberLogin;
var _login=W.loginAny;
W.loginAny=function(f){var v=fv(f);(async function(){var m=await memberLogin(v.u,v.p);
 if(m){me={r:'admin',unit:m.unitId,mid:m.id};try{sessionStorage.setItem('v51m',JSON.stringify(me));sessionStorage.setItem('tw',m.user+'@'+unitName(m.unitId))}catch(e){}
  if(typeof sb!=='undefined'&&sb&&m.acct){try{var em=(await sb.rpc('login_email',{ident:m.user})).data;if(em){var r=await sb.auth.signInWithPassword({email:em,password:v.p});if(!r.error){V5.staffSb=1}}}catch(e){}}
  aud(L('دخول بوابة جهة إدارية','Unit portal sign-in'),m.id,m.name);tab=firstTab();flash='';location.hash='#/admin';go();return}
 if(typeof sb!=='undefined'&&sb&&!/@/.test(v.u||'')&&await staffServerLogin(v))return;
 _login(f)})();return false};
try{var mm=JSON.parse(sessionStorage.getItem('v51m')||'null');if(mm&&mm.unit){me=mm;setTimeout(function(){if(!me||!me.unit){me=mm;go()}},1600)}}catch(e){}
function firstTab(){var k=SVC_ADMIN.find(function(s){return can(s[0])});return k?k[0]:'v51o'}
V5.firstTab=firstTab;
var _va=V.admin;
V.admin=function(){if(me&&me.r==='admin'&&me.unit){var u=unit(me.unit);if(!u||u.deleted){me=null;return V.login()}
  if(!can(tab))tab=firstTab();var keep=typeof sbAdmin!=='undefined'?sbAdmin:false;try{sbAdmin=true;return _va.apply(this,arguments)}finally{sbAdmin=keep}}
 return _va.apply(this,arguments)};
var _sbOut=W.sbOut;
W.sbOut=function(){try{sessionStorage.removeItem('v51m')}catch(e){}V5.staffSb=0;return _sbOut.apply(this,arguments)};
function softDel(o,kind,why){o.deleted={at:NOW(),by:who(),why:why||''};touch(o);aud(L('حذف منطقي (قابل للاسترجاع)','Soft delete (restorable)'),kind+':'+(o.id||''),why||'')}
function restoreObj(o,kind){delete o.deleted;touch(o);aud(L('استرجاع من سلة المحذوفات','Restored from recycle bin'),kind+':'+(o.id||''),'')}
V5.softDel=softDel;
V5.restoreObj=restoreObj;
function linksOf(kind,o){var n=[];
 if(kind==='program'){var st=S.students.filter(function(s){return stuIn(s,o.id)}).length,rq=S.requests.filter(function(r){return r.prog==o.id}).length,ce=S.certs.filter(function(c){return c.prog==o.id}).length;if(st)n.push(st+L(' طالب',' student(s)'));if(rq)n.push(rq+L(' طلب',' request(s)'));if(ce)n.push(ce+L(' وثيقة صادرة',' issued document(s)'))}
 if(kind==='course'){var a=S.students.filter(function(s){return (s.reg||[]).indexOf(o.id)>-1||(s.gr||{})[o.id]}).length,b=(S.subs||[]).filter(function(x){var e=(S.exams||[]).find(function(y){return y.id==x.eid});return e&&e.courseId==o.id}).length;if(a)n.push(a+L(' طالب مسجّل/مرصود',' registered/graded student(s)'));if(b)n.push(b+L(' تسليم اختبار',' exam submission(s)'))}
 if(kind==='unit'){var m=live(S.v51.members).filter(function(x){return x.unitId==o.id}).length,c=live(S.v51.units).filter(function(x){return x.parent==o.id}).length,pp=engProgs().filter(function(p){return p.eng&&p.eng.unitId==o.id}).length,ps=live(S.v51.positions).filter(function(x){return x.unitId==o.id}).length;if(o.locked)n.push(L('جهة أساسية','core unit'));if(m)n.push(m+L(' عضو',' member(s)'));if(c)n.push(c+L(' جهة فرعية',' sub-unit(s)'));if(pp)n.push(pp+L(' برنامج',' program(s)'));if(ps)n.push(ps+L(' منصب',' position(s)'))}
 if(kind==='position'||kind==='seal'){var used=S.certs.some(function(c){return c.v51&&(kind==='position'?(c.v51.sg||[]).some(function(s){return s.p==o.id}):false)});if(used)n.push(L('مستخدم في وثائق صادرة','used in issued documents'));if(o.locked)n.push(L('أساسي','core'))}
 if(kind==='sch'){var r=S.requests.filter(function(x){return x.sch==o.id||(x.schDec&&x.schDec.schId==o.id)}).length,s2=S.students.filter(function(x){return x.sch51&&x.sch51.schId==o.id}).length;if(r)n.push(r+L(' طلب منحة',' application(s)'));if(s2)n.push(s2+L(' طالب ممنوح',' holder(s)'))}
 if(kind==='degree'){var d=engProgs().filter(function(p){return p.eng&&p.eng.degree==o.id}).length;if(d)n.push(d+L(' برنامج',' program(s)'))}
 return n}
V5.linksOf=linksOf;
function guardDel(kind,o,label){var l=linksOf(kind,o);if(l.length){toast(L('لا يمكن الحذف: «','Cannot delete “')+(label||'')+L('» مرتبط بـ: ','” — linked to: ')+l.join('، '));return false}
 if(!confirm(L('نقل «','Move “')+(label||'')+L('» إلى سلة المحذوفات؟ يمكن استرجاعه لاحقاً.','” to the recycle bin? It can be restored later.')))return false;return true}
V5.guardDel=guardDel;
var BINK={students:'id',faculty:'id',requests:'id',certs:'rec',docReqs:'id',news:'id',lib:'id',exams:'id',subs:'id',programs:'id'};
function snapIds(){var o={};Object.keys(BINK).forEach(function(k){o[k]=new Map((S[k]||[]).map(function(x){return [String(x[BINK[k]]),x]}))});return o}
function binWrap(name,label,pre){var f=W[name];if(typeof f!=='function')return;W[name]=function(){if(pre&&pre.apply(this,arguments)===false)return false;var b=snapIds(),r=f.apply(this,arguments);
 var fin=function(){try{var a=snapIds(),gone={},n=0;Object.keys(BINK).forEach(function(k){b[k].forEach(function(v,id){if(!a[k].has(id)){(gone[k]=gone[k]||[]).push(v);n++}})});
  if(n){if(gone.certs)gone.certs.forEach(function(c){if(S.v51.reserved.indexOf(c.rec)<0)S.v51.reserved.push(c.rec)});
   S.v51.bin.push({id:RID('bin'),kind:name,label:label,at:NOW(),by:who(),data:gone,n:n,u:NOW()});save0();try{sbQueue()}catch(e){}}}catch(e){console.error('v51 bin',e)}};
 if(r&&typeof r.then==='function')r.then(fin);else fin();return r}}
V5.binWrap=binWrap;
function restoreBin(id){var x=S.v51.bin.find(function(b){return b.id==id});if(!x||x.restored)return;var n=0;
 Object.keys(x.data||{}).forEach(function(k){var key=BINK[k];S[k]=S[k]||[];x.data[k].forEach(function(o){if(!S[k].some(function(y){return String(y[key])==String(o[key])})){S[k].push(o);n++}})});
 x.restored={at:NOW(),by:who()};touch(x);save();aud(L('استرجاع سجلات محذوفة','Restored deleted records'),x.kind,n+L(' سجل',' record(s)'));return n}
V5.restoreBin=restoreBin;
function hasLiveDocs(sid){return S.certs.some(function(c){return c.sid==sid&&!c.revoked})}
binWrap('delStu',L('حذف طالب','Delete student'),function(id){if(hasLiveDocs(id)){toast(L('لا يمكن حذف طالب له وثائق صادرة سارية. ألغِ الوثائق أولاً أو غيّر حالة القيد.','A student with valid issued documents cannot be deleted. Revoke the documents first or change the enrolment status.'));return false}});
binWrap('delTF',L('حذف عضو هيئة','Delete faculty member'));
binWrap('delReq',L('حذف طلب تسجيل','Delete registration request'));
binWrap('doDel',L('حذف وثيقة نهائياً','Permanently delete document'));
binWrap('delItem',L('حذف عنصر','Delete item'));
binWrap('exDel',L('حذف اختبار','Delete exam'));
binWrap('exDs',L('حذف تسليم اختبار','Delete exam submission'));
binWrap('delPr',L('حذف برنامج','Delete program'),function(id){var p=prog(id);if(p&&isEng(p)){var l=linksOf('program',p);if(l.length){toast(L('لا يمكن حذف برنامج مرتبط بـ: ','A program linked to these cannot be deleted: ')+l.join('، '));return false}}});
var TB=[
 ['v51_units',function(){return S.v51.units},function(o){return{parent_id:o.parent||null,type:o.type||null,name_ar:o.nameAr||null}}],
 ['v51_members',function(){return S.v51.members},function(o){return{unit_id:o.unitId||null,username:o.user||null,active:o.active!==0}},['hash','salt','pass']],
 ['v51_positions',function(){return S.v51.positions},function(o){return{unit_id:o.unitId||null,title_ar:o.titleAr||null}}],
 ['v51_seals',function(){return S.v51.seals},function(o){return{unit_id:o.unitId||null}}],
 ['v51_degrees',function(){return S.v51.degrees},function(o){return{name_ar:o.ar||null}}],
 ['v51_fees',function(){return S.v51.fees},function(o){return{program_id:String(o.pid),academic_year:o.year||null,term:o.term==null?null:String(o.term),amount:o.amount===''||o.amount==null?null:+o.amount}}],
 ['v51_scholarships',function(){return S.v51.sch},function(o){return{program_id:String(o.pid),active:o.active!==0}}],
 ['v51_recycle_bin',function(){return S.v51.bin},function(o){return{kind:o.kind||null}}],
 ['v51_institution_versions',function(){return S.v51.instHist},function(o){return{version:o.v}}]];
var SET_KEYS=['inst','terms','custom','perms','profiles','docs','serial'];
var sH={};
var missing=function(t){return (S.v51.sync.missing||{})[t]};
function noteErr(t,err){if(err&&(/does not exist|42P01|schema cache|PGRST205/i.test((err.message||'')+(err.code||'')))){(S.v51.sync.missing=S.v51.sync.missing||{})[t]=1;return true}console.warn('v51 sync',t,err&&err.message);S.v51.sync.err=(t+': '+(err&&err.message||err));return false}
var sbOK=function(){return typeof sb!=='undefined'&&sb&&typeof sbAdmin!=='undefined'&&(sbAdmin||V5.staffSb)&&typeof me!=='undefined'&&me&&me.r==='admin'&&!(me.unit&&!V5.staffSb)};
async function v51Push(){if(!sbOK()||!V5.pulled)return;var X=S.v51;X.sync.err='';
 for(var i=0;i<TB.length;i++){var t=TB[i][0];if(missing(t))continue;var arr=TB[i][1]()||[],rows=[];
  arr.forEach(function(o){if(!o||!o.id&&o.v==null)return;var d=clone(o);(TB[i][3]||[]).forEach(function(k){delete d[k]});var id=String(o.id||o.v),h=fnv(JSON.stringify(d));if(sH[t+id]===h)return;
   var r=TB[i][2](o);r.id=id;r.data=d;r.updated_at=o.u||o.at||NOW();r.deleted_at=o.deleted?o.deleted.at:null;r._h=h;rows.push(r)});
  for(var j=0;j<rows.length;j+=200){var part=rows.slice(j,j+200),res=await sb.from(t).upsert(part.map(function(r){var c=Object.assign({},r);delete c._h;return c}));
   if(res.error){noteErr(t,res.error);break}part.forEach(function(r){sH[t+r.id]=r._h})}}
 if(!missing('v51_settings')){var srows=SET_KEYS.map(function(k){var d=X[k],h=fnv(JSON.stringify(d||null));return sH['set'+k]===h?null:{key:k,data:d==null?null:d,updated_at:(X.setU&&X.setU[k])||NOW(),_h:h}}).filter(Boolean);
  if(srows.length){try{var g144=await sb.from('v51_settings').select('key,data,updated_at').in('key',srows.map(function(r){return r.key}));if(!g144.error)(g144.data||[]).forEach(function(g){var i=srows.findIndex(function(r){return r.key===g.key});if(i<0)return;if((Date.parse(g.updated_at||'')||0)>(Date.parse(srows[i].updated_at||'')||0)){if(g.data!=null){X[g.key]=g.data;(X.setU=X.setU||{})[g.key]=g.updated_at;sH['set'+g.key]=fnv(JSON.stringify(g.data))}srows.splice(i,1)}})}catch(e){}}
  if(srows.length){var r2=await sb.from('v51_settings').upsert(srows.map(function(r){return{key:r.key,data:r.data,updated_at:r.updated_at}}));if(r2.error)noteErr('v51_settings',r2.error);else srows.forEach(function(r){sH['set'+r.key]=r._h})}}
 if(!missing('v51_images')){var ni=Object.keys(X.sync.imgNew||{});if(ni.length){var rr=await sb.from('v51_images').upsert(ni.filter(function(h){return X.imgs[h]}).map(function(h){return{id:h,data:X.imgs[h]}}),{onConflict:'id',ignoreDuplicates:true});if(rr.error)noteErr('v51_images',rr.error);else X.sync.imgNew={}}}
 /* جداول مرآة علائقية (للاستعلام والتقارير وRLS): مقررات البرامج وطلبات المنح */
 if(!missing('v51_program_courses')){var cr=[];engProgs(1).forEach(function(p){(p.coursesAll||p.courses||[]).forEach(function(c){cr.push({id:String(c.id),program_id:String(p.id),level:+c.term||null,code:c.code||null,hours:+c.hrs||0,course_type:c.type||null,teacher_id:c.teacher||null,data:c,updated_at:c.u||NOW(),deleted_at:c.deleted?c.deleted.at:null})})});
  var ch=cr.filter(function(r){var h=fnv(JSON.stringify(r.data));if(sH['pc'+r.id]===h)return false;r._h=h;return true});
  for(var k=0;k<ch.length;k+=200){var pt=ch.slice(k,k+200),q=await sb.from('v51_program_courses').upsert(pt.map(function(r){var c=Object.assign({},r);delete c._h;return c}));if(q.error){noteErr('v51_program_courses',q.error);break}pt.forEach(function(r){sH['pc'+r.id]=r._h})}}
 if(!missing('v51_scholarship_applications')){var ap=S.requests.filter(function(r){return r.sch||r.schDec}).map(function(r){return{id:String(r.id),scholarship_id:r.sch||null,program_id:r.prog!=null?String(r.prog):null,decision:r.schDec?r.schDec.res:null,granted_id:r.schDec?r.schDec.schId||null:null,data:{sch:r.sch,schDec:r.schDec,ack:r.schAck},updated_at:(r.schDec&&r.schDec.at)||NOW()}});
  var ch2=ap.filter(function(r){var h=fnv(JSON.stringify(r.data));if(sH['sa'+r.id]===h)return false;r._h=h;return true});
  if(ch2.length){var q2=await sb.from('v51_scholarship_applications').upsert(ch2.map(function(r){var c=Object.assign({},r);delete c._h;return c}));if(q2.error)noteErr('v51_scholarship_applications',q2.error);else ch2.forEach(function(r){sH['sa'+r.id]=r._h})}}
 X.sync.lastPush=NOW();save0();
 try{if(!me.unit)live(X.members).filter(function(m){return m.pass&&!missing('v51_members')}).forEach(function(m){provision(m)})}catch(e){}}
async function v51Pull(){if(!sbOK())return;var X=S.v51;
 for(var i=0;i<TB.length;i++){var t=TB[i][0];if(missing(t))continue;var res=await sbAll(t,'id,data,updated_at');if(res.error){noteErr(t,res.error);continue}
  var arr=TB[i][1](),secret=TB[i][3]||[];(res.data||[]).forEach(function(r){var key=function(o){return String(o.id!=null?o.id:o.v)},l=arr.find(function(o){return key(o)===r.id});var d=r.data||{};
   if(!l){arr.push(d);sH[t+r.id]=fnv(JSON.stringify(d))}else{var ru=r.updated_at||d.u||'',lu=l.u||l.at||'';if(ru>lu){var keep={};secret.forEach(function(k){if(l[k]!==undefined)keep[k]=l[k]});Object.keys(l).forEach(function(k){delete l[k]});Object.assign(l,d,keep);sH[t+r.id]=fnv(JSON.stringify(d))}}})}
 if(!missing('v51_settings')){var rs=await sb.from('v51_settings').select('key,data,updated_at');if(rs.error)noteErr('v51_settings',rs.error);else (rs.data||[]).forEach(function(r){var lu=(X.setU&&X.setU[r.key])||'';if(r.data!=null&&(Date.parse(r.updated_at||'')||0)>(Date.parse(lu)||0)){X[r.key]=r.data;(X.setU=X.setU||{})[r.key]=r.updated_at;sH['set'+r.key]=fnv(JSON.stringify(r.data))}})}
 if(!missing('v51_images')){var need=[];JSON.stringify(X).replace(/"h:([0-9a-f]{8}[0-9a-z]+)"/g,function(m,h){if(!X.imgs[h])need.push(h)});if(need.length){var ri=await sb.from('v51_images').select('id,data').in('id',need);if(ri.error)noteErr('v51_images',ri.error);else (ri.data||[]).forEach(function(r){X.imgs[r.id]=r.data})}}
 V5.pulled=1;X.sync.lastPull=NOW();save0()}
V5.v51Push=v51Push;
V5.v51Pull=v51Pull;
async function v51PubPull(){if(typeof sb==='undefined'||!sb||(typeof sbAdmin!=='undefined'&&sbAdmin))return;var X=S.v51,ch=0;
 try{for(var i=0;i<TB.length;i++){var t=TB[i][0];if(['v51_units','v51_degrees','v51_fees','v51_scholarships'].indexOf(t)<0)continue;var r=await sb.from(t).select('id,data,updated_at');if(r.error||!r.data)continue;
   var arr=TB[i][1]();r.data.forEach(function(row){if(!row||!row.data)return;var l=arr.find(function(o){return o&&String(o.id)===row.id});if(!l){arr.push(row.data);ch++}else if((row.updated_at||'')>(l.u||'')){Object.keys(l).forEach(function(k){delete l[k]});Object.assign(l,row.data);ch++}})}
  /* v144: الزائر لا يملك تعديلاً محلياً معتبراً — نسخة الخادم هي المرجع دائماً (كان ختم محلي أحدث يحجب تحديث حالة البوابة) */
  var adm144=typeof me!=='undefined'&&me&&me.r==='admin';var rs=await sb.from('v51_settings').select('key,data,updated_at').in('key',['inst','terms','custom','serial','i18n','scale','reg75','cal61']);if(!rs.error)(rs.data||[]).forEach(function(r){if(r.data==null)return;var lu=(X.setU&&X.setU[r.key])||'';if(adm144?(Date.parse(r.updated_at||'')||0)>(Date.parse(lu)||0):JSON.stringify(X[r.key])!==JSON.stringify(r.data)){X[r.key]=r.data;(X.setU=X.setU||{})[r.key]=r.updated_at;ch++}});
  if(ch){save0();try{go()}catch(e){}}}catch(e){console.warn('v51 public pull',e)}}
V5.v51PubPull=v51PubPull;
async function staffServerLogin(v){if(typeof sb==='undefined'||!sb)return false;try{var em=(await sb.rpc('v51_login_email',{ident:v.u})).data;if(!em)return false;
 var au=await sb.auth.signInWithPassword({email:em,password:v.p});if(au.error)return false;var pf=(await sb.from('profiles').select('role,ref_id').eq('id',au.data.user.id).maybeSingle()).data;
 if(!pf||pf.role!=='staff'){await sb.auth.signOut();return false}
 var mr=(await sb.from('v51_members').select('id,data').eq('id',pf.ref_id).maybeSingle()).data;if(!mr||!mr.data||mr.data.active===0){await sb.auth.signOut();return false}
 var m=S.v51.members.find(function(x){return x.id===mr.id});if(!m)S.v51.members.push(m=mr.data);
 me={r:'admin',unit:m.unitId,mid:m.id};V5.staffSb=1;sbAdmin=true;try{sessionStorage.setItem('v51m',JSON.stringify(me));sessionStorage.setItem('tw',(m.user||m.id)+'@'+unitName(m.unitId))}catch(e){}
 await sbPull();aud(L('دخول بوابة جهة إدارية','Unit portal sign-in'),m.id,m.name);tab=firstTab();location.hash='#/admin';go();return true}catch(e){console.warn('v51 staff login',e);return false}}
V5.staffServerLogin=staffServerLogin;
var setTouch=function(k){var X=S.v51;(X.setU=X.setU||{})[k]=NOW()};
V5.setTouch=setTouch;
if(typeof sbPull==='function'){var _pl=sbPull;sbPull=async function(){var r=await _pl.apply(this,arguments);try{await v51Pull();await v51Push()}catch(e){console.error('v51 pull',e)}return r}}
if(typeof sbPush==='function'){var _ps=sbPush;sbPush=async function(){var r;if(me&&me.unit&&V5.staffSb){r=await staffPush()}else r=await _ps.apply(this,arguments);try{await v51Push()}catch(e){console.error('v51 push',e)}return r}}
var SVC_COLS={req:['requests'],st:['students'],tf:['faculty'],pr:['programs'],cr:['programs'],ce:['certs'],dr:['docReqs'],ex:['subs'],nw:['news'],lb:['lib'],v51p:['programs','requests','students'],v51d:['certs']};
async function staffPush(){var keep={};Object.keys(COLS).forEach(function(k){keep[k]=COLS[k]});var allow={};Object.keys(SVC_COLS).forEach(function(s){if(can(s))SVC_COLS[s].forEach(function(k){allow[k]=1})});
 Object.keys(COLS).forEach(function(k){if(!allow[k])delete COLS[k]});try{var _p=_ps;return await _p.apply(this,arguments)}finally{Object.keys(keep).forEach(function(k){COLS[k]=keep[k]})}}
addEventListener('online',function(){try{sbQueue()}catch(e){}});
var inSave=false,autoT=null;
function stampCerts(){var n=0;S.certs.forEach(function(c){if(!c.v51){c.v51=(V5.ready?snapNow:V5.snapLegacy)(c.type||'part',c.prog);n++}if(V5.freeze52)V5.freeze52(c)});return n}
function fixRequests(){S.requests.forEach(function(r){if(r.prog51&&r.status==='قيد المراجعة'){var p=prog(+r.prog51);if(p&&isEng(p)&&+r.prog!==p.id)r.prog=p.id}})}
V5.stampCerts=stampCerts;
function onSave(){if(inSave||!S.v51)return;inSave=true;try{curIV();stampCerts();fixRequests();reconcileExams()}catch(e){console.error('v51 onSave',e)}finally{inSave=false}
 if(typeof me!=='undefined'&&me&&me.r==='admin'){clearTimeout(autoT);autoT=setTimeout(function(){var n=autoDocs();if(n&&typeof go==='function'){var a=document.activeElement;if(!a||!/INPUT|TEXTAREA|SELECT/.test(a.tagName))go()}},250)}}
V5.onSave=onSave;
if(typeof sbQueue==='function'){var _q=sbQueue;sbQueue=function(){onSave();return _q.apply(this,arguments)}}
function tmNorm51(){var H=S.home||(S.home={});
 if(!H.about&&typeof ABOUT_STD!=='undefined')H.about=ABOUT_STD;if(!H.aboutEn&&typeof ABOUT_EN!=='undefined')H.aboutEn=ABOUT_EN;
 if(!H.hero&&typeof HERO_AR!=='undefined')H.hero=HERO_AR;if(!H.p1)H.p1='+8801822510180';if(!H.p2)H.p2='+8801886684922';if(!H.em)H.em='attamhidp@gmail.com';
 var g=posById('pos-gm'),o=g&&occNow(g);
 if(o&&!(o.seed&&o.name===SGD0.name&&o.nameEn===SGD0.nameEn&&g.titleAr===SGD0.title)){H.signer=o.name;H.signerEn=o.nameEn||'';H.signerTitle=g.titleAr;H.signerTitleEn=g.titleEn||''}
 else if(typeof SGD!=='undefined'){H.signer=SGD.signer;H.signerTitle=SGD.signerTitle;H.signerEn=SGD.signerEn;H.signerTitleEn=SGD.signerTitleEn}
 var D=S.programs.find(function(p){return p.id==DIP});if(D&&typeof DIPN!=='undefined'&&!(D.eng&&D.eng.nameSet))D.name=DIPN;
 (S.faculty||[]).forEach(function(x){if(/^عضو\s+(ال)?إدار/.test(String(x.role||'')))x.role='عضو الإدارة'})}
V5.tmNorm51=tmNorm51;
if(typeof GOH!=='undefined'){var ti=typeof tmNorm==='function'?GOH.pre.indexOf(tmNorm):-1;if(ti>-1)GOH.pre[ti]=tmNorm51;else GOH.pre.push(tmNorm51)}
W.signerForm=function(){return '<hr><h3>'+L('اسم الموقِّع ومنصبه','Signatory name & title')+'</h3><div class="msg">'+L('أصبحت التوقيعات والأختام تُدار لكل نوع وثيقة من تبويب «التوقيعات والأختام»، وأي تغيير فيها ينعكس فوراً على جميع الوثائق بما فيها الصادرة سابقاً، مع توثيقه في سجل التدقيق.','Signatures and seals are now managed per document type from the “Signatures & seals” tab; any change applies immediately to all documents, including earlier ones, and is recorded in the audit log.')+' <button type="button" class="btn s" onclick="tab=\'v51s\';flash=\'\';go()">'+L('فتح التوقيعات والأختام','Open signatures & seals')+'</button></div>'};
function lvlOf(s,p){var Cs=p&&p.id!=DIP?pCourses(p):(typeof crs==='function'?crs().filter(function(c){return!c.legacy}):[]),reg=s.reg||[],gr=s.gr||{};
 var open=Cs.filter(function(c){return reg.indexOf(c.id)>-1&&!(gr[c.id]&&gr[c.id].fin)}).map(function(c){return +c.term||1});
 var done=Cs.filter(function(c){return gr[c.id]&&gr[c.id].fin}).map(function(c){return +c.term||1});
 return{cur:open.length?Math.max.apply(null,open):(done.length?Math.max.apply(null,done):(s.lvl||1)),last:done.length?Math.max.apply(null,done):0,first:s.lvl||1}}
V5.lvlOf=lvlOf;
var LVN=['','الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر','الحادي عشر','الثاني عشر'];
var termNm=function(s,p,l){if(!l)return'—';if(p&&p.id==DIP&&typeof W.semOf48==='function'){try{var t=W.semOf48(s,l);if(t&&t.name)return t.name}catch(e){}}return (p&&p.eng&&p.eng.lvlWord||'المستوى')+' '+(LVN[l]||l)};
var acadYear=function(){try{var t=W.termInfo36&&W.termInfo36(1);if(t&&t.year)return t.year}catch(e){}return ''};
var curTermName=function(){try{return (typeof W.curTerm==='function'&&W.curTerm())||''}catch(e){return ''}};
V5.curTermName=curTermName;
var termYr=function(s,p,l){if(p&&p.id==DIP&&typeof W.semOf48==='function'){try{var t=W.semOf48(s,l);if(t&&t.year)return t.year}catch(e){}}return (p&&p.eng&&p.eng.curYear)||acadYear()};
function stuCardRows(s){var p=prog(s.prog)||{eng:{}},k=lvlOf(s,p),grad=s.status==='متخرج';
 return [['المستوى',grad?'متخرج':((p.eng&&p.eng.lvlWord||'المستوى')+' '+(LVN[k.cur]||k.cur))],['فصل القبول',(s.en51||[]).find(function(e){return e.pid==p.id&&e.admTerm})?(s.en51.find(function(e){return e.pid==p.id&&e.admTerm}).admTerm):termNm(s,p,k.first)],['آخر فصل حضره',k.last?termNm(s,p,k.last):'—'],['الفصل الحالي',grad?'—':termNm(s,p,k.cur)],['العام الدراسي',termYr(s,p,grad?(k.last||k.cur):k.cur)||'—']]}
V5.stuCardRows=stuCardRows;
var _card=W.cardHTML;
W.cardHTML=function(p){var h=_card.apply(this,arguments);try{var rows=null;var s=S.students.find(function(x){return x.id==p.id}),f=!s&&S.faculty.find(function(x){return x.id==p.id}),m=!s&&!f&&(S.v51.members||[]).find(function(x){return x.id==p.id});
  if(s)rows=stuCardRows(s);else if(f)rows=[['التخصص',f.spec||'—'],['الجهة / الكلية',unitName(f.unit51)||(typeof ABOUT_STD!=='undefined'?'معهد التمهيد':'—')]];else if(m)rows=[['الجهة',unitName(m.unitId)],['المنصب',m.title||'—']];
  if(rows){var t=document.createElement('template');t.innerHTML=h;var d=t.content.querySelector('.bd2>div:last-child');if(d){if(s){var ps=d.querySelectorAll('p');if(ps[1])ps[1].classList.add('v51st')}
   d.insertAdjacentHTML('beforeend','<div class="v51cr'+(rows.length<=2?' one':'')+'">'+rows.map(function(r){return '<span><i>'+E(r[0])+':</i> '+E(r[1])+'</span>'}).join('')+'</div>');h=t.innerHTML}}}catch(e){console.error('v51 card',e)}return h};
V5.staffCard=function(mid){var m=(S.v51.members||[]).find(function(x){return x.id==mid});if(!m)return;
 show(W.cardHTML({a:'#5a3d1a',name:m.name,id:m.id,kind:m.kind==='faculty'?'بطاقة عضوية':'بطاقة إداري',ken:m.kind==='faculty'?'Membership Card':'Staff Card',l1:unitName(m.unitId),l2:m.title||'',photo:''}),'card-'+m.id)};
var _ver=W.ver;
if(typeof _ver==='function')W.ver=function(f){var q=String(fv(f).n||'').trim(),m=live(S.v51.members).find(function(x){return x.id===q&&x.active!==0});
 if(m){out('<div class="msg"><b style="color:var(--ok)">✔ '+L('بطاقة سارية','Valid card')+'</b><br>'+L('الاسم: ','Name: ')+E(m.name)+'<br>'+L('الجهة: ','Unit: ')+E(unitName(m.unitId,LG==='en'))+'<br>'+L('الرقم: ','No.: ')+E(m.id)+'</div>');return false}return _ver.apply(this,arguments)};
var _dec=W.decide;
W.decide=function(id,yes){var r=S.requests.find(function(x){return x.id==id});var res=_dec.apply(this,arguments);
 try{if(yes&&r&&r.sid){var s=S.students.find(function(x){return x.id==r.sid}),p=prog(r.prog);
  if(s&&p&&isEng(p)){if(p.kind==='program'&&s.prog!=p.id)s.prog=p.id;s.en51=s.en51||[];if(!s.en51.some(function(e){return e.pid==p.id}))s.en51.push({pid:p.id,from:TODAY(),admTerm:curTermName()||r.admTerm51||''});
   if(r.schDec&&r.schDec.res!=='reject'&&r.schDec.schId)s.sch51={schId:r.schDec.schId,res:r.schDec.res,from:TODAY()};
   if(docOn('acc')&&pconf(p,'acc').auto&&!S.certs.some(function(c){return c.type==='acc'&&c.sid==s.id&&c.prog==p.id&&!c.revoked})){
    if(p.id==DIP&&typeof W.accMake==='function')W.accMake(id);else{V5.qMode=1;try{baseDoc('acc',s,p,{rid:id,from:p.from||'',adm_mode:'انتظام',adm_term:(s.en51.find(function(e){return e.pid==p.id})||{}).admTerm||'',text:''})}finally{V5.qMode=0}}}
   save()}}}catch(e){console.error('v51 decide',e)}return res};
var _reg=W.reg;
W.reg=function(f){var n=S.requests.length,res=_reg.apply(this,arguments);try{if(S.requests.length>n){var q=S.requests[S.requests.length-1];if(q.prog51){var p=prog(+q.prog51);if(p&&isEng(p))q.prog=p.id}
  if(q.sch){var sc=live(S.v51.sch).find(function(x){return x.id==q.sch});if(!sc||sc.pid!=q.prog){delete q.sch;delete q.schAck}else q.schAt=NOW()}save()}}catch(e){console.error('v51 reg',e)}return res};
function schDecide(rid,res,schId){var r=S.requests.find(function(x){return x.id==rid});if(!r)return;
 if(res==='other'&&!schId){toast(L('اختر المنحة البديلة','Choose the alternative scholarship'));return}
 var dec={res:res,schId:res==='with'?r.sch:res==='other'?schId:'',by:who(),at:NOW()};
 if(res==='reject'){if(r.status!=='مرفوض'){W.decide(rid,0);if(r.status!=='مرفوض')return}}
 else if(r.status!=='مقبول'){W.decide(rid,1);if(r.status!=='مقبول')return}
 r.schDec=dec;var s=r.sid&&S.students.find(function(x){return x.id==r.sid});if(s){if(dec.schId)s.sch51={schId:dec.schId,res:res,from:TODAY()};else delete s.sch51}
 aud(L('قرار منحة','Scholarship decision'),rid,{with:L('قبول مع المنحة المطلوبة','Accepted with requested scholarship'),other:L('قبول مع منحة أخرى','Accepted with another scholarship'),none:L('قبول بدون منحة','Accepted without scholarship'),reject:L('رفض الطلب','Application rejected')}[res]);
 save();go()}
V5.schDecide=schDecide;
var _iss=W.issue;
if(typeof _iss==='function')W.issue=function(f){var v=fv(f);if(v.type&&!docOn(v.type)){toast(L('هذا النوع من الوثائق موقوف من «محرك الوثائق».','This document type is disabled in the Documents engine.'));return false}return _iss.apply(this,arguments)};
var _exS=W.exStud;
if(typeof _exS==='function')W.exStud=function(s){if(!perm('st.exams','students'))return '<h3>'+L('الاختبارات المتاحة','Available exams')+'</h3><div class="box"><p class="mu">'+L('هذه الخدمة غير متاحة حالياً.','This service is currently unavailable.')+'</p></div>';
 var all=S.exams;try{S.exams=all.filter(function(e){if(!e.courseId)return true;var p=courseProg(e.courseId);return !p||stuIn(s,p.id)||(p.id==DIP&&+s.prog===DIP)});return _exS.apply(this,arguments)}finally{S.exams=all}};
var _rp=W.reqPanel;
if(typeof _rp==='function')W.reqPanel=function(role){if(!perm(role==='student'?'st.docreq':'tf.docreq',role==='student'?'students':'faculty'))return '<h3>'+L('طلب وثيقة','Request a document')+'</h3><div class="box"><p class="mu">'+L('خدمة طلب الوثائق غير متاحة حالياً.','Document requests are currently unavailable.')+'</p></div>';return _rp.apply(this,arguments)};
var _ss=W.schedStud;
if(typeof _ss==='function')W.schedStud=function(){if(!perm('st.sched','students'))return '';return _ss.apply(this,arguments)};
var H=V5.h={},U=V5.ui=V5.ui||{pid:null,ps:'info',uid:null,dt:null,sid:null,pos:null,occ:null,sch:null};
var en=function(){return typeof LG!=='undefined'&&LG==='en'};
var fld=function(l,h,full){return '<label'+(full?' style="grid-column:1/-1"':'')+'>'+l+h+'</label>'};
var inp=function(n,v,a){return '<input name="'+n+'" value="'+E(v==null?'':v)+'" '+(a||'')+'>'};
var ta=function(n,v,r){return '<textarea name="'+n+'" rows="'+(r||2)+'">'+E(v||'')+'</textarea>'};
var sel=function(n,o,c,a){return '<select name="'+n+'" '+(a||'')+'>'+o.map(function(x){return '<option value="'+E(x[0])+'"'+(String(x[0])===String(c==null?'':c)?' selected':'')+'>'+E(x[1])+'</option>'}).join('')+'</select>'};
var chk=function(n,on,l){return '<label class="v51ck"><input type="checkbox" name="'+n+'" value="1" '+(on?'checked':'')+'> '+l+'</label>'};
var bt=function(t,oc,c){return '<button type="button" class="btn '+(c||'s')+'" onclick="'+oc+'">'+t+'</button>'};
var T=function(h,rows,cls){return '<div class="tw"><table class="v51t '+(cls||'')+'"><tr>'+h.map(function(x){return '<th>'+x+'</th>'}).join('')+'</tr>'+(rows.join('')||'<tr><td colspan="'+h.length+'" class="mu">'+L('لا توجد بيانات','No data')+'</td></tr>')+'</table></div>'};
var Q=function(s){return String(s).replace(/'/g,"\\'")};
var fvc=function(f){var o=fv(f);f.querySelectorAll('input[type=checkbox][name]').forEach(function(c){o[c.name]=c.checked?1:0});return o};
var done=function(msg){if(msg)flash=msg;save();go()};
var uOpts=function(types,blank){var o=blank?[['',blank]]:[];live(S.v51.units).filter(function(u){return !types||types.indexOf(u.type)>-1}).forEach(function(u){o.push([u.id,en()?(u.nameEn||u.nameAr):u.nameAr])});return o};
var degOpts=function(){return live(S.v51.degrees).sort(function(a,b){return (a.ord||0)-(b.ord||0)}).map(function(d){return [d.id,en()?(d.en||d.ar):d.ar]})};
var lvW=function(e){var w=(e&&e.lvlWord)||'المستوى';return en()?({'المستوى':'Level','الفصل الدراسي':'Semester','السنة الدراسية':'Year'}[w]||'Level'):w};
V5.lvW=lvW;
var pName=function(p){return en()?((p.eng&&p.eng.nameEn)||p.name):p.name};
var banner=function(){var m=Object.keys(S.v51.sync.missing||{});return m.length?'<div class="msg er">'+L('تعمل وحدات v51 محلياً وتُحفظ في المتصفح، لكن جداولها غير موجودة في Supabase بعد: ','v51 modules work locally and are saved in the browser, but their tables do not exist in Supabase yet: ')+'<code dir="ltr">'+m.join(', ')+'</code>. '+L('شغّل سكربت الترحيل v51-schema.sql ثم «مزامنة الآن».','Run the v51-schema.sql migration, then “Sync now”.')+'</div>':''};
function tabInst(){var I=S.v51.inst,Hm=S.home||{},cfg=S.v51.terms||{};
 var f1='<form class="v51g" onsubmit="return V51.h.saveInst(this)"><h3 style="grid-column:1/-1">'+L('بيانات المؤسسة','Institution data')+'</h3>'+
  fld(L('الاسم الكامل (عربي)','Full name (Arabic)'),inp('nameAr',I.nameAr,'required'))+fld(L('الاسم الكامل (إنجليزي)','Full name (English)'),inp('nameEn',I.nameEn,'dir="ltr"'))+
  fld(L('الاسم المختصر (عربي)','Short name (Arabic)'),inp('shortAr',I.shortAr))+fld(L('الاسم المختصر (إنجليزي)','Short name (English)'),inp('shortEn',I.shortEn,'dir="ltr"'))+
  fld(L('نوع المؤسسة (عربي): معهد / جامعة / كلية','Institution type (Arabic)'),inp('kindAr',I.kindAr))+fld(L('نوع المؤسسة (إنجليزي)','Institution type (English)'),inp('kindEn',I.kindEn,'dir="ltr"'))+
  fld(L('جهة إصدار قرارات المنح (عربي)','Awarding decision authority (Arabic)'),inp('decAr',I.decAr))+fld(L('جهة إصدار القرارات (إنجليزي)','Decision authority (English)'),inp('decEn',I.decEn,'dir="ltr"'))+
  fld(L('رقم السجل / الترخيص','Registration / licence no.'),inp('regNo',I.regNo,'dir="ltr"'))+fld(L('المقر (عربي)','Headquarters (Arabic)'),inp('cityAr',I.cityAr))+fld(L('المقر (إنجليزي)','Headquarters (English)'),inp('cityEn',I.cityEn,'dir="ltr"'))+
  fld(L('العنوان (عربي)','Address (Arabic)'),inp('addrAr',I.addrAr))+fld(L('العنوان (إنجليزي)','Address (English)'),inp('addrEn',I.addrEn,'dir="ltr"'))+
  fld(L('رقم التواصل الأول','First contact number'),inp('p1',Hm.p1,'dir="ltr"'))+fld(L('رقم التواصل الثاني','Second contact number'),inp('p2',Hm.p2,'dir="ltr"'))+fld(L('البريد الرسمي','Official email'),inp('em',Hm.em,'dir="ltr" type="email"'))+fld(L('رابط التحقق الرسمي (يظهر في الشهادة ورمز QR، ويتحدث تلقائياً في كل الوثائق السابقة والحالية والجديدة)','Official verification link (shown on the certificate and in QR codes; updates automatically on all past, current and new documents)'),inp('domain',Hm.domain,'dir="ltr"'))+
  '<div style="grid-column:1/-1"><button class="btn">'+L('حفظ وتطبيق على جميع الوثائق والواجهات','Save & apply to all documents and interfaces')+'</button></div></form>';
 var f2='<h3>'+L('الشعارات','Logos')+'</h3><div class="v51row2"><img src="'+LOGO+'" alt="" class="v51logo"><img src="'+LOGO2+'" alt="" class="v51logo dk"><div><p class="mu">'+L('تُرفع الشعارات وتُعالَج من «الهوية البصرية». أي تغيير يُنشئ إصداراً جديداً من الهوية تلقائياً ولا يمس الوثائق السابقة.','Logos are uploaded from “Visual identity”. Any change automatically creates a new identity version without affecting earlier documents.')+'</p>'+bt(L('تعديل الشعارات والختم','Edit logos & seal'),"tab='id';flash='';go()")+'</div></div>';
 var rows=DEF_TERMS.map(function(t){var c=cfg[t.k]||{},bind=t.bind[0]==='unit'?L('مرتبط باسم الجهة: ','Bound to unit name: ')+E(unitName(t.bind[1],en())):L('مرتبط ببيانات المؤسسة','Bound to institution data');
  return '<tr><td><b>'+E(L(t.lbl[0],t.lbl[1]))+'</b><br><small class="mu">'+bind+'</small></td><td class="v51-raw">'+E(t.ar0[0]||'')+'<br><span dir="ltr">'+E(t.en0[0]||'')+'</span></td><td>'+sel('m_'+t.k,[['auto',L('تلقائي من البيانات','Automatic from data')],['manual',L('يدوي','Manual')]],c.mode||'auto')+'</td><td>'+inp('a_'+t.k,c.ar||'')+'</td><td>'+inp('e_'+t.k,c.en||'','dir="ltr"')+'</td><td class="v51-raw"><b>'+E(termVal(t,'ar'))+'</b><br><span dir="ltr">'+E(termVal(t,'en'))+'</span></td></tr>'});
 var f3='<h3>'+L('المسميات الواردة في الوثائق والواجهات','Names used in documents and interfaces')+'</h3><p class="mu">'+L('كل مسمى يُحدَّث تلقائياً من بيانات المؤسسة أو الجهة المرتبطة به، أو يُكتب يدوياً. يُطبَّق فوراً على جميع الوثائق (بما فيها الصادرة سابقاً) والبطاقات والواجهات.','Each name updates automatically from the institution data or its bound unit, or can be typed manually. It applies immediately to all documents (including earlier ones), cards and interfaces.')+'</p><form onsubmit="return V51.h.saveTerms(this)">'+
  T([L('المسمى','Name'),L('الافتراضي','Default'),L('الطريقة','Mode'),L('القيمة اليدوية (عربي)','Manual value (Arabic)'),L('القيمة اليدوية (إنجليزي)','Manual value (English)'),L('المعتمد الآن','Effective now')],rows)+'<button class="btn">'+L('حفظ المسميات','Save names')+'</button></form>';
 var cu=live(S.v51.custom).map(function(c){return '<tr><td class="v51-raw">'+E(c.from)+'</td><td class="v51-raw">'+E(c.to)+'</td><td>'+bt(L('حذف','Delete'),"V51.h.delCustom('"+c.id+"')",'d')+'</td></tr>'});
 var f4='<h3>'+L('استبدالات نصية إضافية (أي نص ثابت)','Additional text replacements (any fixed text)')+'</h3>'+T([L('النص الأصلي','Original text'),L('يُستبدل بـ','Replace with'),''],cu)+'<form class="v51g" onsubmit="return V51.h.addCustom(this)">'+fld(L('النص الأصلي كما يظهر','Original text as shown'),inp('from','','required'))+fld(L('النص الجديد','New text'),inp('to',''))+'<div><button class="btn">'+L('إضافة','Add')+'</button></div></form>';
 var hist=S.v51.instHist.slice().reverse().map(function(h){return '<tr><td>'+h.v+'</td><td dir="ltr">'+E(h.at.replace('T',' ').slice(0,16))+'</td><td>'+E(h.by)+'</td><td>'+((h.d&&h.d.pairs)||[]).length+'</td></tr>'});
 var f5='<h3>'+L('سجل تغييرات الهوية (للتوثيق)','Identity change log (for the record)')+'</h3><p class="mu">'+L('أي تغيير في الهوية ينعكس فوراً على جميع الوثائق، بما فيها الصادرة سابقاً. هذا الجدول وسجل التدقيق يوثّقان كل تغيير.','Any identity change applies immediately to all documents, including earlier ones. This table and the audit log record every change.')+'</p>'+T([L('الإصدار','Version'),L('التاريخ','Date'),L('بواسطة','By'),L('عدد الاستبدالات','Replacements')],hist);
 return banner()+f1+'<hr>'+f2+'<hr>'+f3+'<hr>'+f4+'<hr>'+f5+'<p>'+bt(L('معاينة وثيقة بالهوية الحالية','Preview a document with the current identity'),'V51.h.preview(\'acc\')','')+'</p>'}
H.saveInst=function(f){var v=fv(f),I=S.v51.inst;['nameAr','nameEn','shortAr','shortEn','kindAr','kindEn','decAr','decEn','regNo','cityAr','cityEn','addrAr','addrEn'].forEach(function(k){I[k]=String(v[k]||'').trim()});touch(I);setTouch('inst');
 S.home.p1=v.p1;S.home.p2=v.p2;S.home.em=v.em;S.home.domain=v.domain;aud(L('تعديل بيانات الهوية المؤسسية','Institution identity edited'),'inst',I.nameAr);curIV();done(L('حُفظت الهوية المؤسسية وطُبّقت على الوثائق الجديدة والواجهات.','Institution identity saved and applied to new documents and interfaces.'));return false};
H.saveTerms=function(f){var v=fv(f),C=S.v51.terms;DEF_TERMS.forEach(function(t){C[t.k]={mode:v['m_'+t.k]||'auto',ar:String(v['a_'+t.k]||'').trim(),en:String(v['e_'+t.k]||'').trim()}});setTouch('terms');aud(L('تعديل المسميات المؤسسية','Institutional names edited'),'terms','');curIV();done(L('حُفظت المسميات.','Names saved.'));return false};
H.addCustom=function(f){var v=fv(f);if(!v.from)return false;S.v51.custom.push(touch({id:RID('ct'),from:v.from,to:v.to}));setTouch('custom');aud(L('إضافة استبدال نصي','Text replacement added'),v.from,v.to);curIV();done();return false};
H.delCustom=function(id){var c=S.v51.custom.find(function(x){return x.id==id});if(!c||!confirm(L('نقل الاستبدال إلى سلة المحذوفات؟','Move this replacement to the recycle bin?')))return;softDel(c,'custom',c.from);setTouch('custom');curIV();done()};
H.preview=function(type,pid){var s=S.students.find(function(x){return pid?stuIn(x,pid):true})||{id:'ST-0000',name:L('اسم الطالب','Student name'),nat:'—',pid:'—'},p=prog(pid||s.prog)||prog(DIP);
 var c={type:type,rec:v51Serial(1,type),sid:s.id,uid:s.id,name:s.name,nameEn:s.nameEn||'',prog:p.id,progEn:(p.eng&&p.eng.nameEn)||'',nat:s.nat,pid:s.pid,date:TODAY(),lang:'ar',gpa:'4.80',grade:'ممتاز',hours:(p.eng&&p.eng.grad&&p.eng.grad.hours)||p.hours,gdate:TODAY(),acad:{reg:s.reg||[],gr:s.gr||{},lvl:s.lvl||1,status:s.status},adm_mode:'انتظام',adm_term:''};
 if(type==='free'){c.title='عنوان الوثيقة';c.titleEn='Document Title';c.to='إلى من يهمه الأمر';c.toEn='To Whom It May Concern';c.text='يُكتب هنا نص الوثيقة المخصصة بالعربية، ويُعرض بالتصميم الرسمي نفسه لخطاب القبول: الترويسة، والعنوان، والنص، والتوقيع والختم.';c.textEn='The English text of the custom document is written here, in the same official layout as the Letter of Admission: letterhead, title, body, signature and seal.'}
 if(type==='dgrad'&&typeof W.gradData==='function'){var d=W.gradData(s);c.gpa=d.gpa;c.gterm=d.gterm;c.gyear=d.gyear;c.gdate=d.gdate;c.boardNo='—';c.sessNo='—'}
 show(W.certHTML(c),'preview-'+type)};
function tabProg(){if(U.pid&&prog(U.pid))return progDetail(prog(U.pid));U.pid=null;
 var rows=engProgs().map(function(p){var e=p.eng||{},dg=degree(e.degree),st=progStudents(p.id).length;
  return '<tr><td><b>'+E(pName(p))+'</b>'+(p.id==DIP?' <span class="tag ok">'+L('النموذج المرجعي','Reference model')+'</span>':'')+(p.cancelled?' <span class="tag er">'+L('موقوف','Suspended')+'</span>':'')+'</td><td>'+E(dg?(en()?dg.en:dg.ar):'—')+'</td><td>'+(e.levels||'—')+' / '+(e.years||'—')+'</td><td>'+pCourses(p).length+'</td><td>'+st+'</td><td>'+E(unitName(e.unitId,en())||'—')+'</td><td>'+(e.open?'<span class="tag ok">'+L('مفتوح','Open')+'</span>':'<span class="tag">'+L('مغلق','Closed')+'</span>')+'</td><td>'+bt(L('فتح وإدارة','Open & manage'),"V51.h.openP('"+p.id+"')",'')+' '+(p.id==DIP?'':bt(L('حذف','Delete'),"V51.h.delP('"+p.id+"')",'d'))+'</td></tr>'});
 var add='<h3>'+L('إضافة برنامج أكاديمي جديد','Add a new academic program')+'</h3><form class="v51g" onsubmit="return V51.h.addP(this)">'+fld(L('اسم البرنامج (عربي)','Program name (Arabic)'),inp('name','','required'))+fld(L('اسم البرنامج (إنجليزي)','Program name (English)'),inp('nameEn','','dir="ltr"'))+
  fld(L('المستوى / الدرجة العلمية','Level / degree'),sel('degree',degOpts(),''))+fld(L('عدد المستويات أو الفصول','Number of levels / semesters'),inp('levels',4,'type="number" min="1" max="24" required'))+fld(L('عدد الأعوام','Number of years'),inp('years',2,'type="number" min="1" max="10" required'))+
  fld(L('الكلية / المعهد التابع له','College / institute'),sel('unitId',uOpts(['central','college','institute'],''),'u-central'))+fld(L('ساعات التخرج','Graduation hours'),inp('hours','','type="number" min="0"'))+'<div><button class="btn">'+L('إنشاء البرنامج','Create program')+'</button></div></form>';
 var dg=live(S.v51.degrees).sort(function(a,b){return (a.ord||0)-(b.ord||0)}).map(function(d){return '<form class="v51inl" onsubmit="return V51.h.saveDeg(this,\''+d.id+'\')">'+inp('ar',d.ar,'aria-label="'+L('الاسم العربي','Arabic name')+'"')+inp('en',d.en,'dir="ltr" aria-label="'+L('الاسم الإنجليزي','English name')+'"')+'<button class="btn s">'+L('حفظ','Save')+'</button>'+bt('✕',"V51.h.delDeg('"+d.id+"')",'d')+'</form>'}).join('');
 return banner()+'<h3>'+L('البرامج الأكاديمية','Academic programs')+'</h3><p class="mu">'+L('أنشئ برنامجاً كاملاً (مقررات، مستويات، اختبارات، رسوم، منح، وثائق) من الواجهة دون أي تعديل في الكود. الدورات القصيرة تبقى في تبويب «البرامج».','Create a complete program (courses, levels, exams, fees, scholarships, documents) from the interface without any code change. Short courses stay in the “Programs” tab.')+'</p>'+
  T([L('البرنامج','Program'),L('الدرجة','Degree'),L('المستويات / الأعوام','Levels / years'),L('المقررات','Courses'),L('الطلاب','Students'),L('الجهة','College / unit'),L('التسجيل الخارجي','External registration'),''],rows)+'<hr>'+add+'<hr><h3>'+L('قائمة الدرجات العلمية (قابلة للتعديل)','Degree list (editable)')+'</h3><div class="v51deg">'+dg+'</div><form class="v51inl" onsubmit="return V51.h.addDeg(this)">'+inp('ar','','placeholder="'+L('درجة جديدة (عربي)','New degree (Arabic)')+'" required')+inp('en','','dir="ltr" placeholder="'+L('بالإنجليزية','In English')+'"')+'<button class="btn">'+L('إضافة درجة','Add degree')+'</button></form>'}
H.openP=function(id){U.pid=+id||id;U.ps=V5.p112tabs?'dash':'info';U.sid=null;go();scrollTo(0,0)};
H.backP=function(){U.pid=null;go()};
H.addP=function(f){var v=fv(f),id=Date.now();var p={id:id,kind:'program',name:v.name.trim(),desc:'',teacher:'',from:'',to:'',hours:+v.hours||0,fee:'',plan:'',courses:[],
  eng:{nameEn:v.nameEn,degree:v.degree,levels:Math.max(1,+v.levels||1),years:Math.max(1,+v.years||1),unitId:v.unitId||'u-central',grad:{hours:+v.hours||0,minGpa:0,needStatus:0,autoStatus:1},open:0,docs:{},u:NOW()}};
 S.programs.push(p);aud(L('إنشاء برنامج أكاديمي','Academic program created'),String(id),p.name);U.pid=id;U.ps='info';done(L('أُنشئ البرنامج. أكمل بياناته ومقرراته ورسومه ومنحه.','Program created. Complete its data, courses, fees and scholarships.'));return false};
H.delP=function(id){var p=prog(+id);if(!p||p.id==DIP)return;if(!guardDel('program',p,p.name))return;softDel(p.eng,'program',p.name);p.cancelled=true;done(L('نُقل البرنامج إلى سلة المحذوفات.','Program moved to the recycle bin.'))};
H.addDeg=function(f){var v=fv(f);S.v51.degrees.push(touch({id:RID('deg'),ar:v.ar,en:v.en,ord:S.v51.degrees.length}));aud(L('إضافة درجة علمية','Degree added'),v.ar,'');done();return false};
H.saveDeg=function(f,id){var v=fv(f),d=degree(id);if(d){d.ar=v.ar;d.en=v.en;touch(d);aud(L('تعديل درجة علمية','Degree edited'),id,v.ar)}done();return false};
H.delDeg=function(id){var d=degree(id);if(d&&guardDel('degree',d,d.ar)){softDel(d,'degree',d.ar);done()}};
function progDetail(p){var e=p.eng||(p.eng={}),sub=((V5.p112sub&&V5.p112sub(p))||[]).concat([['info',L('البيانات','Details')],['courses',L('المقررات والهيكلة','Courses & structure')],['fees',L('الرسوم','Fees')],['sch',L('المنح','Scholarships')],['students',L('الطلاب والدرجات','Students & grades')],['docs',L('الوثائق الآلية','Automatic documents')]]).concat((V5.p112sub2&&V5.p112sub2(p))||[]);
 var hd='<p>'+bt('← '+L('كل البرامج','All programs'),'V51.h.backP()')+'</p><h3>'+E(pName(p))+'</h3>'+((V5.p112head&&V5.p112head(p))||'')+'<div class="tabs v51sub">'+sub.map(function(x){return '<button class="btn '+(U.ps===x[0]?'':'s')+'" onclick="V51.ui.ps=\''+x[0]+'\';go()">'+x[1]+'</button>'}).join('')+'</div>';
 var b=(V5.p112tabs&&V5.p112tabs[U.ps])||{info:pInfo,courses:pCourses2,fees:pFees,sch:pSch,students:pStudents,docs:pDocs}[U.ps]||pInfo;return banner()+hd+b(p)}
function pInfo(p){var e=p.eng,G=e.grad||{};return '<form class="v51g" onsubmit="return V51.h.saveP(this)">'+
 fld(L('اسم البرنامج (عربي)','Program name (Arabic)'),inp('name',p.name,'required'))+fld(L('اسم البرنامج (إنجليزي)','Program name (English)'),inp('nameEn',e.nameEn,'dir="ltr"'))+
 fld(L('المستوى / الدرجة العلمية','Level / degree'),sel('degree',degOpts(),e.degree))+fld(L('القسم الأكاديمي التابع له','Academic department'),sel('unitId',live(S.v51.units).filter(function(u){return u.academic||u.type==='college'||u.type==='institute'}).map(function(u){return [u.id,en()?(u.nameEn||u.nameAr):u.nameAr]}).concat(e.unitId==='u-central'?[['u-central',L('الإدارة المركزية (غير مصنَّف)','Central administration (unassigned)')]]:[]),e.unitId))+
 fld(L('نص المنح في الوثيقة (عربي)','Award wording on certificate (Arabic)'),inp('awardAr',e.awardAr||''))+fld(L('نص المنح (إنجليزي)','Award wording (English)'),inp('awardEn',e.awardEn||'','dir="ltr"'))+
 fld(L('الوصف (عربي)','Description (Arabic)'),ta('desc',p.desc),1)+fld(L('الوصف (إنجليزي)','Description (English)'),ta('descEn',e.descEn),1)+
 fld(L('شروط القبول (عربي)','Admission requirements (Arabic)'),ta('admReqAr',e.admReqAr))+fld(L('شروط القبول (إنجليزي)','Admission requirements (English)'),ta('admReqEn',e.admReqEn))+
 fld(L('المدة الزمنية (عربي)','Duration (Arabic)'),inp('durAr',e.durAr))+fld(L('المدة الزمنية (إنجليزي)','Duration (English)'),inp('durEn',e.durEn,'dir="ltr"'))+
 fld(L('عدد المستويات / الفصول','Levels / semesters'),inp('levels',e.levels,'type="number" min="1" max="24" required'))+fld(L('عدد الأعوام','Years'),inp('years',e.years,'type="number" min="1" max="10" required'))+
 fld(L('تسمية الوحدة الدراسية','Study unit label'),sel('lvlWord',[['المستوى',L('المستوى','Level')],['الفصل الدراسي',L('الفصل الدراسي','Semester')],['السنة الدراسية',L('السنة الدراسية','Academic year')]],e.lvlWord||'المستوى'))+fld(L('العام الدراسي الحالي (للبطاقات)','Current academic year (for cards)'),inp('curYear',e.curYear||'','dir="ltr" placeholder="2026-2027"'))+fld(L('الاسم المختصر للبطاقة (عربي)','Short name for the ID card (Arabic)'),inp('cardAr',e.cardAr||'','placeholder="دبلوم عام في اللغة العربية لغير الناطقين بها"'))+fld(L('الاسم المختصر للبطاقة (إنجليزي)','Short name for the ID card (English)'),inp('cardEn',e.cardEn||'','dir="ltr" placeholder="Diploma in Arabic for Non-Native Speakers"'))+
 fld(L('إجمالي الساعات المعتمدة','Total credit hours'),inp('hours',p.hours,'type="number" min="0"'))+fld(L('المشرف','Supervisor'),inp('teacher',p.teacher))+
 '<h4 style="grid-column:1/-1">'+L('متطلبات التخرج','Graduation requirements')+'</h4>'+fld(L('الساعات المطلوبة للتخرج','Hours required to graduate'),inp('gHours',G.hours||'','type="number" min="0"'))+fld(L('الحد الأدنى للمعدل (من 5.00)','Minimum GPA (of 5.00)'),inp('gMin',G.minGpa||'','type="number" step="0.01" min="0" max="5"'))+
 '<div style="grid-column:1/-1">'+chk('needStatus',G.needStatus,L('يُشترط اعتماد حالة «متخرج» من الإدارة قبل الإصدار','Require “Graduated” status approval before issuing'))+chk('autoStatus',G.autoStatus,L('تحديث حالة القيد إلى «متخرج» تلقائياً عند اكتمال المتطلبات','Set status to “Graduated” automatically on completion'))+'</div>'+
 '<p class="mu" style="grid-column:1/-1">'+L('المقررات الإلزامية: كل مقرر نوعه «إلزامي» في تبويب المقررات.','Mandatory courses: every course of type “Mandatory” in the Courses tab.')+'</p>'+
 '<div style="grid-column:1/-1">'+chk('open',e.open,L('متاح للتسجيل الخارجي في بوابة طلبات التسجيل','Open for external registration in the application portal'))+chk('cancelled',p.cancelled,L('إيقاف البرنامج (يُخفى عن التسجيل وتبقى سجلاته)','Suspend program (hidden from registration, records kept)'))+'</div>'+
 '<div style="grid-column:1/-1"><button class="btn">'+L('حفظ بيانات البرنامج','Save program')+'</button></div></form>'}
H.saveP=function(f){var p=prog(U.pid);if(!p)return false;var v=fvc(f),e=p.eng;if(p.id==DIP&&v.name!==p.name)e.nameSet=1;
 p.name=v.name.trim();p.desc=v.desc;p.teacher=v.teacher;p.hours=+v.hours||0;p.cancelled=!!v.cancelled&&p.id!=DIP;
 ['nameEn','degree','unitId','awardAr','awardEn','descEn','admReqAr','admReqEn','durAr','durEn','lvlWord','curYear','cardAr','cardEn'].forEach(function(k){e[k]=v[k]});
 e.levels=Math.max(1,+v.levels||1);e.years=Math.max(1,+v.years||1);e.open=v.open;e.grad=Object.assign(e.grad||{},{hours:+v.gHours||0,minGpa:+v.gMin||0,needStatus:v.needStatus,autoStatus:v.autoStatus});
 if(p.kind==='program'){p.plan=(e.durAr||'');p.fee=feeSummary(p)}touch(e);aud(L('تعديل بيانات برنامج','Program edited'),String(p.id),p.name);done(L('حُفظ البرنامج.','Program saved.'));return false};
function fOpts(){return [['',L('— غير مُسند —','— Unassigned —')]].concat(S.faculty.filter(function(f){return f.active!==false}).map(function(f){return [f.id,f.name]}))}
function pCourses2(p){var e=p.eng,LV=+e.levels||1,out=p.id==DIP?'<div class="msg">'+L('مقررات الدبلوم العام نُقلت كما هي إلى المحرك. تعديلها هنا ينعكس على السجل الأكاديمي والجداول والاختبارات، ورصد الدرجات يبقى من «المقررات والجداول».','The Diploma courses were moved into the engine as they are. Editing them here is reflected in the academic transcript, timetables and exams; grading stays in “Courses & schedules”.')+'</div>':'';
 for(var l=1;l<=LV;l++){var Cs=pCourses(p).filter(function(c){return (+c.term||1)===l});
  out+='<h4 class="v51lv">'+E(lvW(e)+' '+(en()?l:(LVN[l]||l)))+' <small>· '+Cs.length+' '+L('مقررات','courses')+' · '+Cs.reduce(function(a,c){return a+(+c.hrs||0)},0)+' '+L('ساعة','hrs')+'</small></h4>'+
  Cs.map(function(c){var ex=(S.exams||[]).filter(function(x){return x.courseId==c.id});return '<form class="v51crs" onsubmit="return V51.h.saveC(this,\''+Q(c.id)+'\')">'+inp('code',c.code,'aria-label="'+L('الرمز','Code')+'" placeholder="'+L('الرمز','Code (Arabic)')+'"')+inp('codeEn',c.codeEn||'','dir="ltr" placeholder="'+L('الرمز بالإنجليزية','Code (English)')+'"')+inp('name',c.name,'required placeholder="'+L('اسم المقرر','Course name (Arabic)')+'"')+inp('nameEn',c.nameEn||'','dir="ltr" placeholder="'+L('اسم المقرر بالإنجليزية','Course name (English)')+'"')+inp('hrs',c.hrs,'type="number" min="0" step="0.5" placeholder="'+L('الساعات','Hours')+'"')+
   sel('type',[['إلزامي',L('إلزامي','Mandatory')],['اختياري',L('اختياري','Elective')]],c.type||'إلزامي')+sel('teacher',fOpts(),c.teacher||'')+sel('term',Array.from({length:LV},function(_,i){return [i+1,lvW(e)+' '+(i+1)]}),c.term)+
   '<span class="v51act"><button class="btn">'+L('حفظ','Save')+'</button>'+bt(L('الاختبار وبنك الأسئلة','Exam & question bank')+(ex.length?' ('+ex.reduce(function(a,x){return a+(x.q||[]).length},0)+')':''),"V51.h.exam('"+Q(c.id)+"')")+bt(L('حذف','Delete'),"V51.h.delC('"+Q(c.id)+"')",'d')+'</span></form>'}).join('')}
 out+='<h4>'+L('إضافة مقرر','Add a course')+'</h4><form class="v51g" onsubmit="return V51.h.addC(this)">'+fld(L('الرمز (عربي)','Code (Arabic)'),inp('code',''))+fld(L('الرمز (إنجليزي)','Code (English)'),inp('codeEn','','dir="ltr"'))+fld(L('اسم المقرر (عربي)','Course name (Arabic)'),inp('name','','required'))+fld(L('اسم المقرر (إنجليزي)','Course name (English)'),inp('nameEn','','dir="ltr"'))+
  fld(L('الساعات المعتمدة','Credit hours'),inp('hrs',2,'type="number" min="0" step="0.5" required'))+fld(L('نوع المقرر','Course type'),sel('type',[['إلزامي',L('إلزامي','Mandatory')],['اختياري',L('اختياري','Elective')]],'إلزامي'))+fld(L('أستاذ المقرر','Course instructor'),sel('teacher',fOpts(),''))+fld(lvW(e),sel('term',Array.from({length:LV},function(_,i){return [i+1,String(i+1)]}),1))+'<div><button class="btn">'+L('إضافة المقرر','Add course')+'</button></div></form>';
 return out}
function setTeacher(cid,fid){S.faculty.forEach(function(f){f.teach=(f.teach||[]).filter(function(x){return x!=cid});if(f.id==fid)f.teach.push(cid)})}
H.addC=function(f){var p=prog(U.pid),v=fv(f);if(!p)return false;var c={id:'C51-'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),code:v.code,codeEn:v.codeEn,name:v.name.trim(),nameEn:v.nameEn,hrs:+v.hrs||0,type:v.type,teacher:v.teacher,term:+v.term||1,u:NOW()};
 (p.courses=p.courses||[]).push(c);setTeacher(c.id,v.teacher);touch(p.eng);aud(L('إضافة مقرر إلى برنامج','Course added to program'),c.id,p.name+' · '+c.name);done();return false};
H.saveC=function(f,id){var p=prog(U.pid),c=p&&(p.courses||[]).find(function(x){return x.id==id}),v=fv(f);if(!c)return false;['code','codeEn','name','nameEn','type','teacher'].forEach(function(k){c[k]=v[k]});c.hrs=+v.hrs||0;c.term=+v.term||1;touch(c);setTeacher(c.id,v.teacher);touch(p.eng);aud(L('تعديل مقرر','Course edited'),c.id,c.name);done(L('حُفظ المقرر.','Course saved.'));return false};
H.delC=function(id){var p=prog(U.pid),c=p&&(p.courses||[]).find(function(x){return x.id==id});if(!c||!guardDel('course',c,c.name))return;softDel(c,'course',c.name);touch(p.eng);done()};
H.exam=function(cid){var p=courseProg(cid),c=p&&p.courses.find(function(x){return x.id==cid});if(!c)return;var e=(S.exams||[]).find(function(x){return x.courseId==cid});
 if(!e){e={id:Date.now(),title:'اختبار '+c.name,titleEn:c.nameEn?'Exam: '+c.nameEn:'',lang:'ar',subj:c.name,min:30,pub:false,q:[],courseId:cid,code:c.code||'',passPct:60};S.exams.push(e);save();aud(L('إنشاء اختبار لمقرر','Exam created for course'),cid,c.name)}
 xe=e.id;xq=null;tab='ex';flash='';go();scrollTo(0,0)};
function feeSummary(p){return ''}
V5.feeSummary=feeSummary;
function pFees(p){var LV=+p.eng.levels||1,F=live(S.v51.fees).filter(function(x){return x.pid==p.id}).sort(function(a,b){return String(a.year).localeCompare(String(b.year))||String(a.term).localeCompare(String(b.term))});
 return '<p class="mu">'+L('الرسوم مرتبطة بالعام الدراسي والفصل (وتختلف من فصل لآخر).','Fees are linked to the academic year and term (and differ from term to term).')+'</p>'+T([L('العام الدراسي','Academic year'),L('الفصل','Term'),L('المستوى','Level'),L('المبلغ','Amount'),L('ملاحظات','Notes'),''],F.map(function(x){return '<tr><td dir="ltr">'+E(x.year)+'</td><td>'+E(x.term==='all'?L('كل فصل','Every term'):x.term)+'</td><td>'+E(x.level||L('الكل','All'))+'</td><td>'+E(x.amount)+' '+E(x.cur||'')+'</td><td>'+E(en()?(x.noteEn||x.noteAr||''):(x.noteAr||''))+'</td><td>'+bt(L('حذف','Delete'),"V51.h.delFee('"+x.id+"')",'d')+'</td></tr>'}))+
 '<form class="v51g" onsubmit="return V51.h.addFee(this)">'+fld(L('العام الدراسي','Academic year'),inp('year','','required dir="ltr" placeholder="2026-2027"'))+fld(L('الفصل','Term'),sel('term',[['1',L('الأول','First')],['2',L('الثاني','Second')],['3',L('الثالث (صيفي)','Third (summer)')],['all',L('كل فصل','Every term')]],'1'))+
 fld(L('المستوى (اختياري)','Level (optional)'),sel('level',[['',L('الكل','All')]].concat(Array.from({length:LV},function(_,i){return [String(i+1),String(i+1)]})),''))+fld(L('المبلغ','Amount'),inp('amount','','type="number" min="0" step="0.01" required'))+fld(L('العملة','Currency'),inp('cur','BDT','dir="ltr"'))+fld(L('ملاحظات (عربي)','Notes (Arabic)'),inp('noteAr',''))+fld(L('ملاحظات (إنجليزي)','Notes (English)'),inp('noteEn','','dir="ltr"'))+'<div><button class="btn">'+L('إضافة رسم','Add fee')+'</button></div></form>'}
H.addFee=function(f){var v=fv(f),p=prog(U.pid);S.v51.fees.push(touch({id:RID('fee'),pid:p.id,year:v.year,term:v.term,level:v.level,amount:+v.amount||0,cur:v.cur,noteAr:v.noteAr,noteEn:v.noteEn}));p.fee=feeSummary(p);aud(L('إضافة رسم دراسي','Fee added'),String(p.id),v.year+' · '+v.term+' · '+v.amount);done();return false};
H.delFee=function(id){var x=S.v51.fees.find(function(o){return o.id==id});if(!x||!confirm(L('نقل الرسم إلى سلة المحذوفات؟','Move this fee to the recycle bin?')))return;softDel(x,'fee',x.year);var p=prog(x.pid);if(p)p.fee=feeSummary(p);done()};
var SCHT=function(){return [['pct',L('نسبة من الرسوم','Percentage of fees')],['amount',L('مبلغ ثابت','Fixed amount')],['full',L('إعفاء كامل','Full waiver')],['other',L('أخرى','Other')]]};
var schVal=function(s){return s.type==='pct'?(+s.value||0)+'%':s.type==='full'?L('إعفاء كامل','Full waiver'):s.type==='amount'?(s.value+' '+(s.cur||'')):E(s.value||'')};
V5.schVal=schVal;
var schOpen=function(s){var t=TODAY();return s.active!==0&&!s.deleted&&(!s.from||s.from<=t)&&(!s.to||s.to>=t)};
V5.schOpen=schOpen;
function pSch(p){var Ls=live(S.v51.sch).filter(function(x){return x.pid==p.id}),ed=U.sch&&Ls.find(function(x){return x.id==U.sch})||{};
 var rows=Ls.map(function(s){var ap=S.requests.filter(function(r){return r.sch==s.id}).length,ho=S.students.filter(function(x){return x.sch51&&x.sch51.schId==s.id}).length;
  return '<tr><td><b>'+E(en()?(s.nameEn||s.nameAr):s.nameAr)+'</b></td><td>'+schVal(s)+'</td><td dir="ltr">'+E((s.from||'…')+' → '+(s.to||'…'))+'</td><td>'+(s.seats||'—')+'</td><td>'+ap+' / '+ho+'</td><td>'+(schOpen(s)?'<span class="tag ok">'+L('متاحة','Open')+'</span>':'<span class="tag">'+L('غير متاحة','Closed')+'</span>')+'</td><td>'+bt(L('تعديل','Edit'),"V51.ui.sch='"+s.id+"';go()")+' '+bt(L('حذف','Delete'),"V51.h.delSch('"+s.id+"')",'d')+'</td></tr>'});
 var form='<h4>'+(ed.id?L('تعديل المنحة','Edit scholarship'):L('إضافة منحة','Add a scholarship'))+'</h4><form class="v51g" onsubmit="return V51.h.saveSch(this)">'+fld(L('اسم المنحة (عربي)','Name (Arabic)'),inp('nameAr',ed.nameAr,'required'))+fld(L('اسم المنحة (إنجليزي)','Name (English)'),inp('nameEn',ed.nameEn,'dir="ltr"'))+
  fld(L('النوع','Type'),sel('type',SCHT(),ed.type||'pct'))+fld(L('النسبة أو القيمة','Percentage or value'),inp('value',ed.value,''))+fld(L('العملة (للمبلغ)','Currency (for amounts)'),inp('cur',ed.cur||'','dir="ltr"'))+fld(L('عدد المقاعد','Seats'),inp('seats',ed.seats,'type="number" min="0"'))+
  fld(L('من تاريخ','From'),inp('from',ed.from,'type="date"'))+fld(L('إلى تاريخ','To'),inp('to',ed.to,'type="date"'))+fld(L('التفاصيل (عربي)','Details (Arabic)'),ta('detAr',ed.detAr))+fld(L('التفاصيل (إنجليزي)','Details (English)'),ta('detEn',ed.detEn))+fld(L('المتطلبات (عربي)','Requirements (Arabic)'),ta('reqAr',ed.reqAr))+fld(L('المتطلبات (إنجليزي)','Requirements (English)'),ta('reqEn',ed.reqEn))+
  '<div style="grid-column:1/-1">'+chk('active',ed.id?ed.active!==0:1,L('متاحة للتقديم','Open for applications'))+'</div><div style="grid-column:1/-1"><button class="btn">'+L('حفظ المنحة','Save scholarship')+'</button>'+(ed.id?' '+bt(L('إلغاء التعديل','Cancel edit'),"V51.ui.sch=null;go()"):'')+'</div></form>';
 return T([L('المنحة','Scholarship'),L('القيمة','Value'),L('الفترة','Period'),L('المقاعد','Seats'),L('الطلبات / الممنوحون','Applications / holders'),L('الحالة','Status'),''],rows)+form+'<hr>'+schApps(p.id)}
H.saveSch=function(f){var v=fvc(f),p=prog(U.pid),s=U.sch&&S.v51.sch.find(function(x){return x.id==U.sch});if(!s){s={id:RID('sch'),pid:p.id};S.v51.sch.push(s)}
 ['nameAr','nameEn','type','value','cur','from','to','detAr','detEn','reqAr','reqEn'].forEach(function(k){s[k]=v[k]});s.seats=v.seats?+v.seats:'';s.active=v.active?1:0;touch(s);U.sch=null;aud(L('حفظ منحة','Scholarship saved'),s.id,s.nameAr);done(L('حُفظت المنحة.','Scholarship saved.'));return false};
H.delSch=function(id){var s=S.v51.sch.find(function(x){return x.id==id});if(s&&guardDel('sch',s,s.nameAr)){softDel(s,'sch',s.nameAr);done()}};
function schApps(pid){var R=S.requests.filter(function(r){return r.sch&&(pid==null||r.prog==pid)}),Ls=live(S.v51.sch);
 var nm=function(id){var s=Ls.find(function(x){return x.id==id})||S.v51.sch.find(function(x){return x.id==id});return s?(en()?(s.nameEn||s.nameAr):s.nameAr):'—'};
 var RES={with:L('قبول مع المنحة المطلوبة','Accepted with requested scholarship'),other:L('قبول مع منحة أخرى','Accepted with another scholarship'),none:L('قبول بدون منحة','Accepted without scholarship'),reject:L('رفض الطلب','Rejected')};
 return '<h4>'+L('طلبات المنح وقراراتها','Scholarship applications & decisions')+'</h4><p class="mu">'+L('المنح تُمنح على أساس المفاضلة، وتقديم الطلب لا يعني قبول المنحة.','Scholarships are awarded competitively; applying does not mean the scholarship is granted.')+'</p>'+
 T([L('الطلب','Application'),L('المتقدم','Applicant'),L('البرنامج','Program'),L('المنحة المطلوبة','Requested'),L('حالة الطلب','Status'),L('القرار','Decision')],R.map(function(r){var alt=Ls.filter(function(s){return s.pid==r.prog&&s.id!=r.sch&&schOpen(s)});
  return '<tr><td dir="ltr">'+E(r.id)+'</td><td>'+E(r.name)+'</td><td>'+E(pName(prog(r.prog)||{name:'—'}))+'</td><td>'+E(nm(r.sch))+'</td><td>'+E(r.status)+'</td><td>'+(r.schDec?'<span class="tag ok">'+RES[r.schDec.res]+(r.schDec.res==='other'?': '+E(nm(r.schDec.schId)):'')+'</span><br>':'')+
   '<span class="v51act">'+bt(L('قبول مع المنحة المطلوبة','Accept with requested'),"V51.h.dec('"+Q(r.id)+"','with')",'')+(alt.length?'<select id="alt_'+E(r.id)+'">'+alt.map(function(s){return '<option value="'+E(s.id)+'">'+E(nm(s.id))+'</option>'}).join('')+'</select>'+bt(L('قبول مع منحة أخرى','Accept with another'),"V51.h.dec('"+Q(r.id)+"','other')"):'')+bt(L('قبول بدون منحة','Accept without scholarship'),"V51.h.dec('"+Q(r.id)+"','none')")+bt(L('رفض الطلب','Reject application'),"V51.h.dec('"+Q(r.id)+"','reject')",'d')+'</span></td></tr>'}))}
V5.schApps=schApps;
H.dec=function(rid,res){var a=document.getElementById('alt_'+rid);schDecide(rid,res,res==='other'&&a?a.value:'')};
function pStudents(p){var L2=progStudents(p.id),out='';
 out+=T([L('الرقم','ID'),L('الاسم','Name'),L('الحالة','Status'),L('المستوى الحالي','Current level'),L('المعدل','GPA'),L('الساعات المجتازة','Hours earned'),L('اكتمال المتطلبات','Requirements'),''],L2.map(function(s){var k=calcP(s,p),c=complete(s,p),lv=lvlOf(s,p);
  return '<tr><td dir="ltr">'+E(s.id)+'</td><td>'+E(s.name)+'</td><td>'+((V5.enSel112&&V5.enSel112(s,p))||E(en112St(s,p.id)))+'</td><td>'+lv.cur+'</td><td>'+(k.gpa==null?'—':(+k.gpa).toFixed(2))+'</td><td>'+k.E+'</td><td>'+(c.ok?'<span class="tag ok">'+L('مكتملة','Complete')+'</span>':'<small class="mu">'+E(c.why||'')+'</small>')+'</td><td>'+(p.id==DIP?bt(L('السجل','Record'),"seeRec('"+Q(s.id)+"')"):bt(L('الدرجات','Grades'),"V51.ui.sid='"+Q(s.id)+"';go()",''))+' '+bt(L('البطاقة','Card'),"seeCard('s','"+Q(s.id)+"')")+'</td></tr>'}));
 if(p.id==DIP)out+='<p class="mu">'+L('رصد درجات الدبلوم العام وتسجيل مقرراته يبقى من «المقررات والجداول» و«الطلاب» كما في الإصدارات السابقة.','Diploma grading and course registration remain in “Courses & schedules” and “Students” as in previous versions.')+' '+bt(L('فتح لوحة الدرجات','Open grade board'),"tab='cr';go()")+'</p>';
 else{var s=U.sid&&S.students.find(function(x){return x.id==U.sid&&stuIn(x,p.id)});if(s)out+=gradebook(p,s);
  var others=S.students.filter(function(x){return !stuIn(x,p.id)});
  out+='<h4>'+L('تسجيل طالب في البرنامج','Enrol a student in the program')+'</h4><form class="v51inl" onsubmit="return V51.h.enrol(this)">'+sel('sid',others.map(function(x){return [x.id,x.id+' — '+x.name]}),'')+'<button class="btn">'+L('تسجيل طالب موجود','Enrol existing student')+'</button></form>'+
   '<form class="v51g" onsubmit="return V51.h.newStu(this)"><h4 style="grid-column:1/-1">'+L('تسجيل طالب جديد يدوياً في هذا البرنامج','Register a new student manually in this program')+'</h4>'+fld(L('الاسم الكامل','Full name'),inp('name','','required minlength="3"'))+fld(L('الاسم بالإنجليزية','Name in English'),inp('nameEn','','dir="ltr"'))+fld(L('البريد','Email'),inp('email','','type="email" dir="ltr"'))+fld(L('الجوال','Mobile'),inp('phone','','dir="ltr"'))+fld(L('الجنس','Gender'),sel('sex',[['ذكر',L('ذكر','Male')],['أنثى',L('أنثى','Female')]],'ذكر'))+fld(L('الجنسية','Nationality'),inp('nat',''))+fld(L('رقم الهوية / الجواز','ID / passport no.'),inp('pid','','required dir="ltr"'))+fld(L('فصل القبول','Admission term'),inp('admTerm',V5.curTermName()))+'<div><button class="btn">'+L('تسجيل الطالب','Register student')+'</button></div></form>'}
 return out}
function gradebook(p,s){var LV=+p.eng.levels||1,h='<h4>'+L('رصد الدرجات: ','Grade entry: ')+E(s.name)+' <small dir="ltr">'+E(s.id)+'</small></h4><form onsubmit="return V51.h.saveGr(this,\''+Q(s.id)+'\')">';
 for(var l=1;l<=LV;l++){var Cs=pCourses(p).filter(function(c){return (+c.term||1)===l});if(!Cs.length)continue;var k=calcP(s,p,l);
  h+='<h5 class="v51lv">'+E(lvW(p.eng)+' '+(en()?l:(LVN[l]||l)))+' — '+L('المعدل','GPA')+': '+(k.gpa==null?'—':(+k.gpa).toFixed(2))+' '+bt(L('تسجيل مقررات هذا المستوى','Register this level'),"V51.h.regLvl('"+Q(s.id)+"',"+l+")")+'</h5>'+
  T([L('الرمز','Code'),L('المقرر','Course'),L('الساعات','Hours'),L('مسجّل','Registered'),L('الدرجة (0–100)','Score (0–100)'),L('التقدير','Grade'),L('المصدر','Source')],Cs.map(function(c){var g=(s.gr||{})[c.id],rg=(s.reg||[]).indexOf(c.id)>-1;
   return '<tr><td>'+E(c.code||'—')+'</td><td>'+E(en()?(c.nameEn||c.name):c.name)+'</td><td>'+c.hrs+'</td><td>'+(rg?'✓':'—')+'</td><td><input name="g_'+E(c.id)+'" type="number" min="0" max="100" step="0.5" value="'+(g&&g.score!=null?E(g.score):'')+'" style="max-width:110px"></td><td>'+(g&&g.fin?E(g.gl)+' · '+(+g.pts).toFixed(2):(g&&g.prov?L('مبدئية','Provisional'):'—'))+'</td><td>'+(g?(g.src==='exam51'?L('اختبار آلي','Automatic exam'):L('يدوي','Manual')):'—')+'</td></tr>'}))}
 var K=calcP(s,p);return h+'<p><b>'+L('المعدل التراكمي: ','Cumulative GPA: ')+(K.gpa==null?'—':(+K.gpa).toFixed(2))+' / 5.00</b> · '+L('المجتازة: ','Earned: ')+K.E+'</p><button class="btn">'+L('حفظ الدرجات وإعادة الاحتساب','Save grades & recalculate')+'</button></form>'}
H.saveGr=function(f,sid){var s=S.students.find(function(x){return x.id==sid}),v=fv(f),n=0;s.gr=s.gr||{};
 Object.keys(v).forEach(function(k){if(k.indexOf('g_')!==0)return;var cid=k.slice(2),val=v[k];if(val===''){return}var x=+val;if(!isFinite(x)||x<0||x>100)return;var o=s.gr[cid];if(o&&o.score==x&&o.fin)return;var g=gradeFrom(x);
  s.gr[cid]={rel:1,score:g.score,gl:g.gl,pts:g.pts,ok:g.ok,fin:1,man:1,src:'manual',by:who(),date:TODAY()};if((s.reg||[]).indexOf(cid)<0)s.reg=(s.reg||[]).concat([cid]);n++});
 aud(L('رصد درجات يدوي (محرك البرامج)','Manual grade entry (programs engine)'),sid,n+L(' درجة',' grade(s)'));done(L('حُفظت الدرجات وأُعيد احتساب المعدل.','Grades saved and GPA recalculated.'));return false};
H.regLvl=function(sid,l){var p=prog(U.pid),s=S.students.find(function(x){return x.id==sid});pCourses(p).filter(function(c){return (+c.term||1)===l}).forEach(function(c){if((s.reg||[]).indexOf(c.id)<0)s.reg=(s.reg||[]).concat([c.id])});aud(L('تسجيل مقررات مستوى','Level courses registered'),sid,p.name+' · '+l);done()};
H.enrol=function(f){var p=prog(U.pid),s=S.students.find(function(x){return x.id==fv(f).sid});if(!s)return false;s.en51=s.en51||[];if(!s.en51.some(function(e){return e.pid==p.id}))s.en51.push({pid:p.id,from:TODAY(),admTerm:V5.curTermName()});aud(L('تسجيل طالب في برنامج','Student enrolled in program'),s.id,p.name);done();return false};
H.newStu=function(f){var p=prog(U.pid),v=fv(f);if([].concat(S.students,S.faculty).some(function(x){return v.pid&&String(x.pid||'').toUpperCase()===v.pid.toUpperCase()})){toast(L('رقم الهوية/الجواز مسجّل مسبقاً','ID/passport already registered'));return false}
 var yr=new Date().getFullYear(),id;do{id='ST-'+yr+'-'+pad(S.n.st++)}while(S.students.some(function(x){return x.id==id}));var pw0=pw();
 S.students.push({id:id,name:v.name,nameEn:v.nameEn,email:v.email,phone:v.phone,sex:v.sex,nat:v.nat,pid:v.pid,prog:p.id,reg:[],sp:[],status:'منتظم',pass:pw0,en51:[{pid:p.id,from:TODAY(),admTerm:v.admTerm}]});
 aud(L('تسجيل طالب يدوياً في برنامج','Student registered manually in program'),id,p.name);done(L('سُجّل الطالب. الرقم الأكاديمي: ','Student registered. Student ID: ')+'<b>'+id+'</b> · '+L('كلمة المرور: ','Password: ')+'<b>'+pw0+'</b>');return false};
function pDocs(p){var gt=p.id==DIP?'dgrad':'ggrad',cg=pconf(p,gt),ct=pconf(p,'gtr'),ca=pconf(p,'acc');
 var f='<form class="v51g" onsubmit="return V51.h.saveDocs(this)"><h4 style="grid-column:1/-1">'+L('شروط الإصدار وتفعيل الإصدار الآلي','Issue conditions & automatic issuing')+'</h4>'+
  '<div style="grid-column:1/-1">'+chk('aGr',cg.auto,L('إصدار وثيقة التخرج تلقائياً فور اكتمال المتطلبات','Issue the graduation certificate automatically on completion'))+chk('aTr',ct.auto,L('إصدار السجل الأكاديمي الرسمي تلقائياً فور اكتمال المتطلبات','Issue the official academic transcript automatically on completion'))+chk('aAc',ca.auto,L('إصدار خطاب القبول تلقائياً عند قبول الطلب','Issue the acceptance letter automatically on admission'))+'</div>'+
  (p.id==DIP?fld(L('رقم قرار المنح (يُدخل يدوياً — لا يُنشأ آلياً)','Award decision no. (entered manually — never generated)'),inp('boardNo',cg.boardNo||'','dir="ltr"'))+fld(L('رقم الجلسة','Session no.'),inp('sessNo',cg.sessNo||'','dir="ltr"')):fld(L('رقم قرار المنح','Award decision no.'),inp('decNo',cg.decNo||'','dir="ltr"'))+fld(L('تاريخ القرار','Decision date'),inp('decDate',cg.decDate||'','type="date"')))+
  '<p class="mu" style="grid-column:1/-1">'+L('بقية الشروط (الساعات، المعدل، المقررات الإلزامية، اعتماد حالة التخرج) من تبويب «البيانات». تفعيل كل نوع وثيقة أو إيقافه عامّاً من «محرك الوثائق».','Other conditions (hours, GPA, mandatory courses, graduation status) are in “Details”. Enable or disable each document type globally from the “Documents engine”.')+'</p><div style="grid-column:1/-1"><button class="btn">'+L('حفظ','Save')+'</button></div></form>';
 var Ls=progStudents(p.id).map(function(s){var c=complete(s,p),dd=S.certs.filter(function(x){return x.sid==s.id&&!x.revoked&&(x.prog==p.id||(p.id==DIP&&x.type==='dgrad'))&&['gtr','ggrad','dgrad','acc'].indexOf(x.type)>-1}),pe=(V5.pending||[]).find(function(x){return x.sid==s.id&&x.pid==p.id});
  return '<tr><td dir="ltr">'+E(s.id)+'</td><td>'+E(s.name)+'</td><td>'+(c.ok?'<span class="tag ok">'+L('مكتملة','Complete')+'</span>':'<small class="mu">'+E(c.why||'')+'</small>')+(pe?'<br><small class="tag er">'+E(pe.why)+'</small>':'')+'</td><td>'+dd.map(function(x){return '<button class="btn s" onclick="seeCert(\''+Q(x.rec)+'\')">'+E((CT[x.type]||[x.type])[0])+' · <span dir="ltr">'+E(x.rec)+'</span></button>'}).join(' ')+'</td><td>'+(c.ok?bt(L('إصدار الآن','Issue now'),"V51.h.issueNow('"+Q(s.id)+"')",''):'')+'</td></tr>'});
 return f+'<h4>'+L('حالة الطلاب والوثائق','Students & documents status')+'</h4>'+T([L('الرقم','ID'),L('الاسم','Name'),L('المتطلبات','Requirements'),L('الوثائق الصادرة','Issued documents'),''],Ls)+'<p>'+bt(L('تشغيل الإصدار التلقائي الآن','Run automatic issuing now'),'V51.h.runAuto()','')+' '+bt(L('معاينة نموذج وثيقة التخرج','Preview graduation certificate'),"V51.h.preview('"+gt+"',"+p.id+")")+' '+bt(L('معاينة نموذج السجل','Preview academic transcript'),"V51.h.preview('gtr',"+p.id+")")+'</p>'}
H.saveDocs=function(f){var p=prog(U.pid),v=fvc(f),gt=p.id==DIP?'dgrad':'ggrad';var cg=pconf(p,gt);cg.auto=v.aGr;pconf(p,'gtr').auto=v.aTr;pconf(p,'acc').auto=v.aAc;
 if(p.id==DIP){cg.boardNo=v.boardNo;cg.sessNo=v.sessNo}else{cg.decNo=v.decNo;cg.decDate=v.decDate}touch(p.eng);aud(L('تعديل شروط الإصدار الآلي','Automatic issue conditions edited'),String(p.id),'');done(L('حُفظت الإعدادات.','Settings saved.'));return false};
H.issueNow=function(sid){var p=prog(U.pid),s=S.students.find(function(x){return x.id==sid});var r=issueFor(s,p,true);
 if(r.pend&&r.pend.length&&!r.out.length){toast(r.pend[0].why);return}done(r.out.length?L('صدرت ','Issued ')+r.out.length+L(' وثيقة: ',' document(s): ')+r.out.map(function(c){return c.rec}).join('، '):L('لا توجد وثائق جديدة للإصدار.','No new documents to issue.'))};
H.runAuto=function(){var n=autoDocs();flash=n?L('صدرت ','Issued ')+n+L(' وثيقة تلقائياً.',' document(s) automatically.'):L('لا توجد وثائق مستحقة للإصدار الآن.','No documents are due for issue now.');if((V5.pending||[]).length)flash+=' · '+L('بانتظار رقم القرار: ','Awaiting decision number: ')+V5.pending.length;go()};
var utName=function(t){var x=UNIT_TYPES.find(function(y){return y[0]===t});return x?(en()?x[2]:x[1]):t};
function unitTree(){var out=[],seen={},walk=function(pid,d){live(S.v51.units).filter(function(u){return (u.parent||null)===pid}).forEach(function(u){if(seen[u.id])return;seen[u.id]=1;out.push([u,d]);walk(u.id,d+1)})};walk(null,0);
 live(S.v51.units).forEach(function(u){if(!seen[u.id])out.push([u,0])});return out}
function tabOrg(){var cen=!me.unit,uSel=U.uid&&unit(U.uid);
 var top='<div class="v51bar">'+bt('+ '+L('تسجيل طالب يدوياً','Register a student manually'),'V51.h.manual(\'st\')','')+bt('+ '+L('تسجيل عضو هيئة تدريس يدوياً','Register a faculty member manually'),'V51.h.manual(\'tf\')','')+bt('+ '+L('تسجيل إداري يدوياً','Register an administrator manually'),'V51.h.manual(\'adm\')','')+'</div>';
 var rows=unitTree().map(function(x){var u=x[0],d=x[1],m=live(S.v51.members).filter(function(y){return y.unitId==u.id}).length,pp=engProgs().filter(function(p){return p.eng&&p.eng.unitId==u.id}).length;
  return '<tr><td style="padding-inline-start:'+(8+d*18)+'px">'+(d?'└ ':'')+'<b>'+E(en()?(u.nameEn||u.nameAr):u.nameAr)+'</b></td><td>'+E(utName(u.type))+'</td><td>'+m+'</td><td>'+pp+'</td><td>'+(u.type==='central'?'<span class="tag ok">'+L('صلاحيات كاملة','Full rights')+'</span>':(u.portalOff?'<span class="tag er">'+L('موقوفة','Disabled')+'</span>':'<span class="tag ok">'+L('مفعّلة','Enabled')+'</span>'))+'</td><td>'+bt(L('إدارة','Manage'),"V51.ui.uid='"+u.id+"';go()",'')+(u.locked?'':' '+bt(L('حذف','Delete'),"V51.h.delU('"+u.id+"')",'d'))+'</td></tr>'});
 var add='<h4>'+L('إضافة جهة إدارية يدوياً (تسمية حرة)','Add an administrative unit manually (free naming)')+'</h4><form class="v51g" onsubmit="return V51.h.addU(this)">'+fld(L('الاسم (عربي)','Name (Arabic)'),inp('nameAr','','required'))+fld(L('الاسم (إنجليزي)','Name (English)'),inp('nameEn','','dir="ltr"'))+fld(L('النوع','Type'),sel('type',UNIT_TYPES.filter(function(t){return t[0]!=='central'}).map(function(t){return[t[0],en()?t[2]:t[1]]}),'department'))+fld(L('تتبع لـ','Reports to'),sel('parent',uOpts(null,''),'u-central'))+'<div><button class="btn">'+L('إضافة الجهة','Add unit')+'</button></div></form>'+
  '<p class="mu">'+L('اقتراحات سريعة:','Quick suggestions:')+'</p><div class="v51chips">'+UNIT_SUGGEST.filter(function(x){return !live(S.v51.units).some(function(u){return u.nameAr===x[0]})}).map(function(x,i){return '<button type="button" class="chip" onclick="V51.h.sugU('+UNIT_SUGGEST.indexOf(x)+')">+ '+E(en()?x[1]:x[0])+'</button>'}).join('')+'</div>';
 var det=uSel?unitPanel(uSel):'';
 return banner()+top+'<h3>'+L('الجهات الإدارية والكليات والمعاهد التابعة','Administrative units, colleges & affiliated institutes')+'</h3>'+T([L('الجهة','Unit'),L('النوع','Type'),L('الأعضاء','Members'),L('البرامج','Programs'),L('البوابة','Portal'),''],rows)+det+(cen?add+'<hr>'+matrix():'')}
function unitPanel(u){var M=live(S.v51.members).filter(function(m){return m.unitId==u.id}),pp=engProgs().filter(function(p){return p.eng&&p.eng.unitId==u.id});
 var f='<div class="box v51box" id="v51unit"><h3>'+E(en()?(u.nameEn||u.nameAr):u.nameAr)+' '+bt('✕ '+L('إغلاق','Close'),"V51.ui.uid=null;go()")+'</h3>'+(u.type!=='central'?'<form class="v51g" onsubmit="return V51.h.saveU(this)">'+fld(L('الاسم (عربي)','Name (Arabic)'),inp('nameAr',u.nameAr,'required'))+fld(L('الاسم (إنجليزي)','Name (English)'),inp('nameEn',u.nameEn,'dir="ltr"'))+fld(L('النوع','Type'),sel('type',UNIT_TYPES.filter(function(t){return t[0]!=='central'}).map(function(t){return[t[0],en()?t[2]:t[1]]}),u.type))+fld(L('تتبع لـ','Reports to'),sel('parent',uOpts(null,'').filter(function(o){return o[0]!==u.id}),u.parent||''))+fld(L('الخدمات / الوصف','Services / description'),ta('desc',u.desc),1)+'<div style="grid-column:1/-1">'+chk('portalOff',u.portalOff,L('إيقاف بوابة الجهة مؤقتاً','Temporarily disable the unit portal'))+'</div><div><button class="btn">'+L('حفظ','Save')+'</button></div></form>':'<p class="mu">'+L('الإدارة المركزية تملك الصلاحيات الكاملة دائماً.','The central administration always has full rights.')+'</p>')+
  (pp.length?'<p><b>'+L('البرامج التابعة: ','Affiliated programs: ')+'</b>'+pp.map(function(p){return E(pName(p))}).join('، ')+'</p>':'')+
  '<h4>'+L('أعضاء الجهة وبيانات الدخول إلى بوابتها','Unit members & portal sign-in')+'</h4>'+T([L('الرقم','ID'),L('الاسم','Name'),L('المنصب','Title'),L('اسم المستخدم','Username'),L('الحساب','Account'),''],M.map(function(m){return '<tr><td dir="ltr">'+E(m.id)+'</td><td>'+E(m.name)+'</td><td>'+E(m.title||'')+'</td><td dir="ltr">'+E(m.user||'—')+'</td><td>'+(m.active!==0?'<span class="tag ok">'+L('مفعّل','Active')+'</span>':'<span class="tag er">'+L('معطّل','Inactive')+'</span>')+'</td><td>'+bt(L('كلمة مرور جديدة','New password'),"V51.h.pwM('"+m.id+"')")+' '+bt(m.active!==0?L('تعطيل','Disable'):L('تفعيل','Enable'),"V51.h.togM('"+m.id+"')")+' '+bt(L('البطاقة','Card'),"V51.staffCard('"+m.id+"')")+' '+bt(L('حذف','Delete'),"V51.h.delM('"+m.id+"')",'d')+'</td></tr>'}))+
  '<form class="v51g" id="v51mem" onsubmit="return V51.h.addM(this)"><h4 style="grid-column:1/-1">'+L('إضافة عضو يدوياً','Add a member manually')+'</h4>'+fld(L('الاسم','Name'),inp('name','','required minlength="3"'))+fld(L('الاسم بالإنجليزية','Name in English'),inp('nameEn','','dir="ltr"'))+fld(L('المنصب','Title'),inp('title',''))+fld(L('الصفة','Category'),sel('kind',[['admin',L('إداري','Administrator')],['faculty',L('عضو هيئة تدريس','Faculty member')],['other',L('أخرى','Other')]],'admin'))+fld(L('البريد','Email'),inp('email','','type="email" dir="ltr"'))+fld(L('الجوال','Mobile'),inp('phone','','dir="ltr"'))+fld(L('اسم المستخدم للدخول','Sign-in username'),inp('user','','required minlength="3" dir="ltr" autocomplete="off"'))+fld(L('كلمة المرور (6 أحرف على الأقل)','Password (at least 6 characters)'),inp('pw','','required minlength="6" type="password" autocomplete="new-password"'))+'<div><button class="btn">'+L('إضافة العضو وإنشاء بيانات الدخول','Add member & create sign-in')+'</button></div></form></div>';
 return f}
function matrix(){var cols=live(S.v51.units).filter(function(u){return u.type!=='central'});
 var h='<h3>'+L('مصفوفة إتاحة الخدمات','Service availability matrix')+'</h3><p class="mu">'+L('بجانب كل خدمة مفتاح سماح/منع لكل جهة. الخدمة المتاحة لجهة لا تظهر ولا تُستخدم إلا لها. عمود «الإداريون» هو الإعداد الافتراضي لأي جهة لم يُحدَّد لها خيار.','Each service has an allow/deny switch per unit. A service enabled for a unit is shown to and usable by that unit only. The “Administrators” column is the default for any unit without an explicit choice.')+'</p>';
 h+='<div class="tw v51mx"><table class="v51t"><tr><th>'+L('الخدمة (بوابة الإدارة)','Service (admin portal)')+'</th><th>'+L('الإدارة المركزية','Central admin')+'</th><th>'+L('الإداريون (افتراضي)','Administrators (default)')+'</th>'+(V5.mx113?V5.mx113(cols):cols).map(function(u){return '<th>'+E(en()?(u.nameEn||u.nameAr):u.nameAr)+'</th>'}).join('')+'</tr>'+
  SVC_ADMIN.map(function(s){return '<tr><td>'+E(en()?s[2]:s[1])+'</td><td>✓</td><td>'+cb(s[0],'staff')+'</td>'+(V5.mx113?V5.mx113(cols):cols).map(function(u){return '<td>'+cb(s[0],u.id)+'</td>'}).join('')+'</tr>'}).join('')+'</table></div>';
 h+='<div class="tw v51mx"><table class="v51t"><tr><th>'+L('الخدمة (بوابات الطلاب والهيئة)','Service (student & Faculty Self-Services)')+'</th><th>'+L('الطلاب','Students')+'</th><th>'+L('هيئة التدريس','Faculty')+'</th></tr>'+
  SVC_PORTAL.map(function(s){return '<tr><td>'+E(en()?s[2]:s[1])+'</td><td>'+(s[3]==='students'?cb(s[0],'students'):'—')+'</td><td>'+(s[3]==='faculty'?cb(s[0],'faculty'):'—')+'</td></tr>'}).join('')+'</table></div>';return h}
function cb(svc,col){var sv=[].concat(SVC_ADMIN,SVC_PORTAL).find(function(x){return x[0]===svc})||[svc,svc,svc],cn=col==='staff'?L('الإداريون','Administrators'):col==='students'?L('الطلاب','Students'):col==='faculty'?L('هيئة التدريس','Faculty'):unitName(col,en());return '<input type="checkbox" data-k="'+E(svc+' '+col)+'" aria-label="'+E((en()?sv[2]:sv[1])+' — '+cn)+'" '+(perm(svc,col)?'checked':'')+' onchange="V51.h.perm(\''+svc+'\',\''+col+'\',this.checked)">'}
H.perm=function(svc,col,on){setPerm(svc,col,on);setTouch('perms');save()};
H.manual=function(k){if(k==='adm'){var u=live(S.v51.units).find(function(x){return x.type!=='central'});if(!u){toast(L('أضف جهة إدارية أولاً','Add an administrative unit first'));return}U.uid=U.uid&&unit(U.uid)&&unit(U.uid).type!=='central'?U.uid:u.id;go();setTimeout(function(){var f=document.getElementById('v51mem');if(f){f.scrollIntoView({block:'center'});f.querySelector('input').focus()}},60);return}
 tab=k;flash='';go();setTimeout(function(){var b=[].slice.call(document.querySelectorAll('#app button')).find(function(x){return /تسجيل طالب جديد يدوياً|Register New Student Manually/.test(x.textContent)});if(k==='st'&&b)b.click();var f=k==='tf'&&document.querySelector('form[onsubmit*="addTF"]');if(f){f.scrollIntoView({block:'center'});var i=f.querySelector('input');i&&i.focus()}},80)};
H.addU=function(f){var v=fv(f),u=touch({id:RID('u'),nameAr:v.nameAr.trim(),nameEn:v.nameEn,type:v.type,parent:v.parent||'u-central'});S.v51.units.push(u);
 SVC_ADMIN.forEach(function(s){var r=(S.v51.perms[s[0]]=S.v51.perms[s[0]]||{});if(r[u.id]===undefined)r[u.id]=r.staff?1:0});setTouch('perms');aud(L('إضافة جهة إدارية','Unit added'),u.id,u.nameAr);U.uid=u.id;done(L('أُضيفت الجهة. أضف أعضاءها وحدّد خدماتها من المصفوفة.','Unit added. Add its members and set its services in the matrix.'));return false};
H.sugU=function(i){var x=UNIT_SUGGEST[i];if(!x)return;var u=touch({id:RID('u'),nameAr:x[0],nameEn:x[1],type:x[2],parent:'u-central'});S.v51.units.push(u);aud(L('إضافة جهة إدارية','Unit added'),u.id,u.nameAr);done()};
H.saveU=function(f){var u=unit(U.uid),v=fvc(f);if(!u)return false;u.nameAr=v.nameAr.trim();u.nameEn=v.nameEn;u.type=v.type;u.parent=v.parent||null;u.desc=v.desc;u.portalOff=v.portalOff;touch(u);aud(L('تعديل جهة إدارية','Unit edited'),u.id,u.nameAr);curIV();done(L('حُفظت الجهة.','Unit saved.'));return false};
H.delU=function(id){var u=unit(id);if(u&&guardDel('unit',u,u.nameAr)){softDel(u,'unit',u.nameAr);if(U.uid==id)U.uid=null;curIV();done()}};
var userTaken=function(u,self){u=String(u||'').toLowerCase();return [].concat(S.students,S.faculty).some(function(x){return String(x.id).toLowerCase()===u||String(x.user||'').toLowerCase()===u||String(x.pid||'').toLowerCase()===u})||live(S.v51.members).some(function(m){return m.id!==self&&String(m.user||'').toLowerCase()===u})};
H.addM=function(f){var v=fv(f),u=unit(U.uid);if(!u)return false;if(userTaken(v.user)){toast(L('اسم المستخدم مستخدم من قبل','Username already in use'));return false}
 var m=touch({id:'AD-'+new Date().getFullYear()+'-'+pad(live(S.v51.members).length+S.v51.members.length+1),unitId:u.id,name:v.name,nameEn:v.nameEn,title:v.title,kind:v.kind,email:v.email,phone:v.phone,user:v.user.trim(),active:1,salt:Math.random().toString(36).slice(2,10)});
 while(S.v51.members.some(function(x){return x.id===m.id}))m.id=m.id+'X';
 hashPw(v.pw,m.salt).then(function(h){m.hash=h;if(typeof sb!=='undefined'&&sb)m.pass=v.pw;S.v51.members.push(m);aud(L('إضافة عضو جهة وإنشاء بيانات دخول','Unit member added with sign-in'),m.id,u.nameAr);provision(m);done(L('أُضيف العضو. اسم المستخدم: ','Member added. Username: ')+'<b dir="ltr">'+E(m.user)+'</b> · '+L('كلمة المرور كما أدخلتها.','Password as entered.'))});return false};
async function provision(m){if(typeof sb==='undefined'||!sb||!m.pass||typeof sbAdmin==='undefined'||!sbAdmin||me.unit)return;try{var body={action:'upsert',ref_id:m.id,role:'staff',password:m.pass,email:m.email||undefined,username:m.user};var r=await sb.functions.invoke('v51-staff-users',{body:body});if(r.error)r=await sb.functions.invoke('admin-users',{body:body});if(!r.error&&!(r.data&&r.data.error)){delete m.pass;m.acct=1;save0()}}catch(e){console.warn('v51 provision',e)}}
H.pwM=function(id){var m=S.v51.members.find(function(x){return x.id==id});if(!m)return;var p=pw()+pw().slice(0,2);m.salt=Math.random().toString(36).slice(2,10);hashPw(p,m.salt).then(function(h){m.hash=h;if(typeof sb!=='undefined'&&sb)m.pass=p;touch(m);provision(m);aud(L('إعادة تعيين كلمة مرور عضو جهة','Unit member password reset'),m.id,'');done(L('كلمة المرور الجديدة للحساب ','New password for ')+E(m.user)+': <b dir="ltr">'+p+'</b>')})};
H.togM=function(id){var m=S.v51.members.find(function(x){return x.id==id});if(!m)return;m.active=m.active!==0?0:1;touch(m);aud(L('تفعيل/تعطيل عضو جهة','Unit member enabled/disabled'),m.id,String(m.active));done()};
H.delM=function(id){var m=S.v51.members.find(function(x){return x.id==id});if(!m||!confirm(L('نقل العضو إلى سلة المحذوفات (وتعطيل دخوله)؟','Move member to the recycle bin (and disable sign-in)?')))return;m.active=0;softDel(m,'member',m.name);done()};
function tabSig(){var P=live(S.v51.positions),Ss=live(S.v51.seals),ps=U.pos&&posById(U.pos);
 var rows=P.map(function(p){var o=occNow(p);return '<tr><td><b>'+E(en()?(p.titleEn||p.titleAr):p.titleAr)+'</b></td><td>'+E(unitName(p.unitId,en()))+'</td><td>'+(o?E(o.name)+'<br><small class="mu" dir="ltr">'+E(o.from||'')+' →</small>':'<span class="tag er">'+L('شاغر','Vacant')+'</span>')+'</td><td>'+(o?'<img class="v51th" src="'+imgOf(resolveRef(o.sig||'global:sig'))+'" alt="">':'')+'</td><td>'+(p.occ||[]).length+'</td><td>'+bt(L('إدارة','Manage'),"V51.ui.pos='"+p.id+"';go()",'')+(p.locked?'':' '+bt(L('حذف','Delete'),"V51.h.delPos('"+p.id+"')",'d'))+'</td></tr>'});
 var h=banner()+'<h3>'+L('المناصب والموقّعون','Positions & signatories')+'</h3><p class="mu">'+L('أي تغيير في الموقّع أو اسمه أو منصبه أو توقيعه أو ختمه ينعكس فوراً على جميع الوثائق، بما فيها الصادرة قبل تعيين الموقّع الجديد. يُوثَّق كل تغيير في سجل التدقيق.','Any change to a signatory, their name, title, signature or seal applies immediately to all documents, including those issued before the new signatory was appointed. Every change is recorded in the audit log.')+'</p>'+
  T([L('المنصب','Position'),L('الجهة','Unit'),L('الشاغل الحالي','Current holder'),L('التوقيع','Signature'),L('التعيينات','Appointments'),''],rows)+
  '<form class="v51g" onsubmit="return V51.h.addPos(this)"><h4 style="grid-column:1/-1">'+L('إضافة منصب','Add a position')+'</h4>'+fld(L('المنصب كما يظهر في الوثيقة (عربي)','Title as shown on documents (Arabic)'),inp('titleAr','','required'))+fld(L('المنصب (إنجليزي)','Title (English)'),inp('titleEn','','dir="ltr"'))+fld(L('الجهة','Unit'),sel('unitId',uOpts(null,''),'u-central'))+'<div><button class="btn">'+L('إضافة','Add')+'</button></div></form>';
 if(ps)h+=posPanel(ps);
 h+='<hr><h3>'+L('الأختام','Seals')+'</h3>'+T([L('الختم','Seal'),L('الجهة','Unit'),L('الصورة','Image'),L('الحالة','Status'),''],Ss.map(function(s){return '<tr><td>'+E(en()?(s.nameEn||s.nameAr):s.nameAr)+'</td><td>'+E(unitName(s.unitId,en()))+'</td><td><img class="v51th" src="'+imgOf(resolveRef(s.img||'global:seal'))+'" alt=""></td><td>'+(s.active!==0?'<span class="tag ok">'+L('مفعّل','Active')+'</span>':'<span class="tag">'+L('موقوف','Inactive')+'</span>')+'</td><td><label class="btn s" style="display:inline-block;cursor:pointer">'+L('استبدال الصورة','Replace image')+'<input type="file" accept="image/*" style="display:none" onchange="V51.h.sealImg(\''+s.id+'\',this)"></label> '+bt(s.active!==0?L('إيقاف','Disable'):L('تفعيل','Enable'),"V51.h.togSeal('"+s.id+"')")+(s.locked?'':' '+bt(L('حذف','Delete'),"V51.h.delSeal('"+s.id+"')",'d'))+'</td></tr>'}))+
  '<form class="v51g" onsubmit="return V51.h.addSeal(this)"><h4 style="grid-column:1/-1">'+L('إضافة ختم','Add a seal')+'</h4>'+fld(L('اسم الختم (عربي)','Seal name (Arabic)'),inp('nameAr','','required'))+fld(L('اسم الختم (إنجليزي)','Seal name (English)'),inp('nameEn','','dir="ltr"'))+fld(L('الجهة','Unit'),sel('unitId',uOpts(null,''),'u-central'))+fld(L('صورة الختم','Seal image'),'<input type="file" name="img" accept="image/*" required>')+'<div><button class="btn">'+L('إضافة الختم','Add seal')+'</button></div></form>';
 h+='<hr><h3>'+L('التوقيعات والأختام حسب نوع الوثيقة','Signatures & seals per document type')+'</h3><p class="mu">'+L('لكل نوع وثيقة موقّع أو أكثر وختم أو أكثر. المنصب الشاغر يُتجاوز، وإن لم يبقَ أحد يُستخدم توقيع رئيس المعهد.','Each document type can have one or more signatories and seals. A vacant position is skipped; if none remain, the Chairman of the Institute signs.')+'</p>'+
  T([L('نوع الوثيقة','Document type'),L('الموقّعون (بالترتيب)','Signatories (in order)'),L('الأختام','Seals'),''],[['_default',L('الافتراضي لكل الأنواع','Default for all types'),'Default']].concat(DOC_TYPES()).map(function(d){var pr=(S.v51.profiles||{})[d[0]],eff=profileOf(d[0]),own=!!pr;
   return '<tr><td><b>'+E(en()?d[2]:d[1])+'</b>'+(own?'':'<br><small class="mu">'+L('يرث الافتراضي','Inherits default')+'</small>')+'</td><td>'+(eff.pos||[]).map(function(id,i){var p=posById(id);if(!p)return '';var o=occNow(p);return '<span class="v51pill">'+(i+1)+'. '+E(en()?(p.titleEn||p.titleAr):p.titleAr)+(o?'':' <i class="tag er">'+L('شاغر','vacant')+'</i>')+(own?' <a href="javascript:void 0" onclick="V51.h.pfDel(\''+d[0]+'\',\''+id+'\')" aria-label="'+L('إزالة','Remove')+'">✕</a>':'')+'</span>'}).join(' ')+
    '<span class="v51inl"><select id="pa_'+d[0]+'">'+live(S.v51.positions).map(function(p){return '<option value="'+p.id+'">'+E(en()?(p.titleEn||p.titleAr):p.titleAr)+'</option>'}).join('')+'</select>'+bt('+',"V51.h.pfAdd('"+d[0]+"')")+'</span></td><td>'+(d[0]!=='_default'?'<label class="v51ck" style="display:block;margin-bottom:4px"><select onchange="V51.h.pfSealOn(\''+d[0]+'\',this.value)" aria-label="'+L('الختم','Seal')+'"><option value="1" '+(V5.sealOn(d[0])?'selected':'')+'>'+L('إظهار الختم','Show seal')+'</option><option value="0" '+(V5.sealOn(d[0])?'':'selected')+'>'+L('إخفاء الختم','Hide seal')+'</option></select></label>':'')+live(S.v51.seals).map(function(s){return '<label class="v51ck"><input type="checkbox" '+((eff.seals||[]).indexOf(s.id)>-1?'checked':'')+' onchange="V51.h.pfSeal(\''+d[0]+'\',\''+s.id+'\',this.checked)"> '+E(en()?(s.nameEn||s.nameAr):s.nameAr)+'</label>'}).join('')+'</td><td>'+(own&&d[0]!=='_default'?bt(L('استعادة الافتراضي','Use default'),"V51.h.pfReset('"+d[0]+"')"):'')+(d[0]!=='_default'&&d[0]!=='card'&&d[0]!=='transcript'?' '+bt(L('معاينة','Preview'),"V51.h.preview('"+d[0]+"')"):'')+'</td></tr>'}));
 return h}
function posPanel(p){var o=occNow(p);return '<div class="box v51box"><h3>'+E(en()?(p.titleEn||p.titleAr):p.titleAr)+' '+bt('✕ '+L('إغلاق','Close'),"V51.ui.pos=null;go()")+'</h3>'+
 '<form class="v51g" onsubmit="return V51.h.savePos(this)">'+fld(L('المنصب (عربي)','Title (Arabic)'),inp('titleAr',p.titleAr,'required'))+fld(L('المنصب (إنجليزي)','Title (English)'),inp('titleEn',p.titleEn,'dir="ltr"'))+fld(L('الجهة','Unit'),sel('unitId',uOpts(null,''),p.unitId))+'<div><button class="btn">'+L('حفظ المنصب','Save position')+'</button></div></form>'+
 (o?'<form class="v51g" onsubmit="return V51.h.editOcc53(\''+p.id+'\',this)"><h4 style="grid-column:1/-1">'+L('تعديل بيانات الشاغل الحالي (تنعكس على جميع الوثائق)','Edit the current holder (applies to all documents)')+'</h4>'+fld(L('الاسم كما يظهر تحت التوقيع','Name as shown under the signature'),inp('name',o.name,'required'))+fld(L('الاسم بالإنجليزية','Name in English'),inp('nameEn',o.nameEn||'','dir="ltr"'))+fld(L('استبدال صورة التوقيع','Replace signature image'),'<input type="file" name="sig" accept="image/*">')+'<div><button class="btn">'+L('حفظ','Save')+'</button></div></form>':'')+'<h4>'+L('التعيينات (للتوثيق فقط — الوثائق تعرض دائماً الشاغل الحالي)','Appointments (for the record only — documents always show the current holder)')+'</h4>'+T([L('الاسم','Name'),L('بالإنجليزية','In English'),L('من','From'),L('إلى','To'),L('التوقيع','Signature'),''],(p.occ||[]).filter(function(x){return!x.deleted}).slice().reverse().map(function(x){return '<tr><td>'+E(x.name)+(o&&o.id===x.id?' <span class="tag ok">'+L('الحالي','Current')+'</span>':'')+'</td><td dir="ltr">'+E(x.nameEn||'')+'</td><td dir="ltr">'+E(x.from||'')+'</td><td dir="ltr">'+E(x.to||'—')+'</td><td><img class="v51th" src="'+imgOf(resolveRef(x.sig||'global:sig'))+'" alt=""></td><td>'+(o&&o.id===x.id?bt(L('إنهاء التكليف','End term'),"V51.h.endOcc('"+p.id+"')",'d'):'')+'</td></tr>'}))+
 '<form class="v51g" onsubmit="return V51.h.addOcc(this)"><h4 style="grid-column:1/-1">'+L('تعيين شاغل جديد للمنصب','Appoint a new holder')+'</h4>'+fld(L('الاسم كما يظهر تحت التوقيع','Name as shown under the signature'),inp('name','','required'))+fld(L('الاسم بالإنجليزية','Name in English'),inp('nameEn','','dir="ltr"'))+fld(L('تاريخ بدء التكليف','Start date'),inp('from',TODAY(),'type="date" required'))+fld(L('صورة التوقيع (PNG/JPG — تُزال الخلفية البيضاء)','Signature image (PNG/JPG — white background removed)'),'<input type="file" name="sig" accept="image/*">')+'<div style="grid-column:1/-1">'+chk('useGlobal',0,L('استخدام التوقيع الرسمي العام (من الهوية البصرية) بدل رفع صورة','Use the general official signature (from Visual identity) instead of uploading'))+'</div><div><button class="btn">'+L('تعيين','Appoint')+'</button></div></form></div>'}
async function readImg(file){var u=await new Promise(function(ok,no){var r=new FileReader();r.onload=function(){ok(r.result)};r.onerror=no;r.readAsDataURL(file)});var im=await loadIm(u),w=im.naturalWidth||600,h=im.naturalHeight||300,s=Math.min(1,700/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*s));c.height=Math.max(1,Math.round(h*s));c.getContext('2d').drawImage(im,0,0,c.width,c.height);rmBg(c);return trimC(c).toDataURL('image/png')}
V5.readImg=readImg;
H.addPos=function(f){var v=fv(f);S.v51.positions.push(touch({id:RID('pos'),titleAr:v.titleAr,titleEn:v.titleEn,unitId:v.unitId,occ:[]}));aud(L('إضافة منصب','Position added'),v.titleAr,'');done();return false};
H.savePos=function(f){var p=posById(U.pos),v=fv(f);if(!p)return false;p.titleAr=v.titleAr;p.titleEn=v.titleEn;p.unitId=v.unitId;touch(p);aud(L('تعديل منصب','Position edited'),p.id,p.titleAr);done(L('حُفظ المنصب، وانعكس على جميع الوثائق بما فيها الصادرة سابقاً.','Position saved; applied to all documents, including earlier ones.'));return false};
H.delPos=function(id){var p=posById(id);if(p&&guardDel('position',p,p.titleAr)){softDel(p,'position',p.titleAr);done()}};
H.addOcc=function(f){var p=posById(U.pos),v=fvc(f),file=f.sig&&f.sig.files&&f.sig.files[0];if(!p)return false;
 (async function(){var ref='global:sig';if(!v.useGlobal&&file){try{ref=storeImg(await readImg(file))}catch(e){toast(L('تعذّر قراءة صورة التوقيع','Could not read the signature image'));return}}
  else if(!v.useGlobal&&!file){toast(L('ارفع صورة التوقيع أو اختر التوقيع الرسمي العام','Upload a signature image or choose the general official signature'));return}
  var from=v.from||TODAY(),prev=occNow(p,from);if(prev&&!prev.to){var d=new Date(Date.parse(from+'T12:00:00Z')-864e5).toISOString().slice(0,10);prev.to=d<(prev.from||'')?prev.from:d}
  p.occ=p.occ||[];p.occ.push({id:RID('occ'),name:v.name,nameEn:v.nameEn,sig:ref,from:from,to:'',by:who(),at:NOW()});touch(p);
  aud(L('تعيين شاغل منصب (توقيع جديد)','Position holder appointed (new signature)'),p.id,v.name+' · '+from);done(L('عُيِّن الشاغل الجديد. الوثائق السابقة تبقى بتوقيع من سبقه.','New holder appointed. Earlier documents keep the previous signature.'))})();return false};
H.endOcc=function(pid){var p=posById(pid),o=p&&occNow(p);if(!o||!confirm(L('إنهاء تكليف الشاغل الحالي؟ يصبح المنصب شاغراً.','End the current holder’s term? The position becomes vacant.')))return;o.to=TODAY();touch(p);aud(L('إنهاء تكليف شاغل منصب','Position holder term ended'),pid,o.name);done()};
H.addSeal=function(f){var v=fv(f),file=f.img.files[0];if(!file)return false;readImg(file).then(function(u){S.v51.seals.push(touch({id:RID('seal'),nameAr:v.nameAr,nameEn:v.nameEn,unitId:v.unitId,img:storeImg(u),active:1}));aud(L('إضافة ختم','Seal added'),v.nameAr,'');done()}).catch(function(){toast(L('تعذّر قراءة الصورة','Could not read the image'))});return false};
H.sealImg=function(id,i){var s=sealById(id),file=i.files[0];if(!s||!file)return;readImg(file).then(function(u){s.img=storeImg(u);touch(s);aud(L('استبدال صورة ختم','Seal image replaced'),id,'');done(L('استُبدل الختم في جميع الوثائق بما فيها الصادرة سابقاً.','Seal replaced in all documents, including earlier ones.'))})};
H.togSeal=function(id){var s=sealById(id);if(!s)return;s.active=s.active!==0?0:1;touch(s);aud(L('تفعيل/إيقاف ختم','Seal enabled/disabled'),id,String(s.active));done()};
H.delSeal=function(id){var s=sealById(id);if(s&&guardDel('seal',s,s.nameAr)){softDel(s,'seal',s.nameAr);done()}};
var pfOwn=function(t){var P=S.v51.profiles;if(!P[t]){var e=profileOf(t);P[t]={pos:(e.pos||[]).slice(),seals:(e.seals||[]).slice()}}setTouch('profiles');return P[t]};
H.pfAdd=function(t){var s=document.getElementById('pa_'+t);if(!s)return;var p=pfOwn(t);if(p.pos.indexOf(s.value)<0)p.pos.push(s.value);aud(L('تعديل موقّعي نوع وثيقة','Document signatories edited'),t,s.value);done()};
H.pfDel=function(t,id){var p=pfOwn(t);p.pos=p.pos.filter(function(x){return x!==id});aud(L('تعديل موقّعي نوع وثيقة','Document signatories edited'),t,'-'+id);done()};
H.pfSealOn=function(t,v){var p=pfOwn(t);p.showSeal=+v?1:0;aud(L('إظهار/إخفاء الختم لنوع وثيقة','Document seal shown/hidden'),t,+v?L('إظهار','show'):L('إخفاء','hide'));done()};
H.pfSeal=function(t,id,on){var p=pfOwn(t);p.seals=p.seals.filter(function(x){return x!==id});if(on)p.seals.push(id);aud(L('تعديل أختام نوع وثيقة','Document seals edited'),t,id+(on?' +':' -'));done()};
H.pfReset=function(t){delete S.v51.profiles[t];setTouch('profiles');aud(L('استعادة الملف الافتراضي لنوع وثيقة','Document profile reset to default'),t,'');done()};
function tabDocs(){var D=S.v51.docs,cfg=S.v51.serial,dt=U.dt;
 var rows=DOC_TYPES().filter(function(d){return d[0]!=='transcript'&&!/^card/.test(d[0])}).map(function(d){var o=D[d[0]]||{},n=S.certs.filter(function(c){return (c.type||'part')===d[0]}).length,ov=live(o.ovr).length;
  return '<tr><td><b>'+E(en()?d[2]:d[1])+'</b></td><td><label class="v51ck"><input type="checkbox" '+(o.on===false?'':'checked')+' onchange="V51.h.docOn(\''+d[0]+'\',this.checked)"> '+L('مفعّلة','Enabled')+'</label></td><td>'+n+'</td><td>'+resolveSigners(d[0]).map(function(s){return E(s.t)}).join(' + ')+'</td><td>'+(ov?ov+' ':'')+bt(L('تخصيص نص القالب','Customise template text'),"V51.ui.dt='"+d[0]+"';go()")+'</td></tr>'});
 var h=banner()+'<h3>'+L('أنواع الوثائق وتفعيلها','Document types & activation')+'</h3><p class="mu">'+L('قوالب الوثائق ديناميكية: اسم البرنامج والدرجة وعدد الفصول والأعوام والمعدل والتقدير وتاريخ التخرج تُسحب تلقائياً، مع إمكانية تعديل أي نص يدوياً (لكل نوع وثيقة، أو لكل وثيقة من «تعديل» في تبويب الشهادات). شروط الإصدار الآلي لكل برنامج من «إدارة البرامج الأكاديمية ← الوثائق الآلية».','Templates are dynamic: program name, degree, number of semesters and years, GPA, grade and graduation date are pulled automatically, and any text can be edited manually (per document type, or per document via “Edit” in Certificates). Automatic issue conditions per program are in “Academic Programs Management → Automatic documents”.')+'</p>'+
  T([L('النوع','Type'),L('الحالة','Status'),L('الصادرة','Issued'),L('الموقّعون','Signatories'),L('نص القالب','Template text')],rows);
 if(dt){var o2=D[dt]||{};h+='<div class="box v51box"><h3>'+L('تخصيص نص قالب: ','Customise template: ')+E((CT[dt]||[dt])[en()?1:0])+' '+bt('✕ '+L('إغلاق','Close'),"V51.ui.dt=null;go()")+'</h3><p class="mu">'+L('اكتب النص كما يظهر في الوثيقة ثم بديله. يُطبَّق على الوثائق الجديدة من هذا النوع فقط.','Type the text as it appears on the document and its replacement. Applies to new documents of this type only.')+'</p>'+
  T([L('النص في القالب','Text in template'),L('يُستبدل بـ','Replace with'),''],live(o2.ovr).map(function(x){return '<tr><td class="v51-raw">'+E(x.from)+'</td><td>'+E(x.to)+'</td><td>'+bt(L('حذف','Delete'),"V51.h.ovDel('"+dt+"','"+x.id+"')",'d')+'</td></tr>'}))+
  '<form class="v51g" onsubmit="return V51.h.ovAdd(this,\''+dt+'\')">'+fld(L('النص في القالب','Text in template'),inp('from','','required'))+fld(L('النص الجديد','New text'),inp('to',''))+'<div><button class="btn">'+L('إضافة','Add')+'</button> '+bt(L('معاينة','Preview'),"V51.h.preview('"+dt+"')")+'</div></form></div>'}
 h+='<hr><h3>'+L('الترقيم التسلسلي الفريد والتحقق','Unique serial numbering & verification')+'</h3><form class="v51g" onsubmit="return V51.h.saveSerial(this)">'+fld(L('البادئة','Prefix'),inp('prefix',cfg.prefix,'dir="ltr" pattern="[A-Za-z0-9]{1,10}" required'))+fld(L('عدد الخانات','Digits'),inp('width',cfg.width,'type="number" min="3" max="8"'))+fld(L('السنة في الرقم','Year in number'),sel('year',[['issue',L('سنة الإصدار تلقائياً','Issue year (automatic)')]].concat(cfg.year&&cfg.year!=='issue'?[[cfg.year,cfg.year]]:[]).concat([['fixed',L('سنة ثابتة…','Fixed year…')]]),cfg.year||'issue'))+fld(L('السنة الثابتة (اختياري)','Fixed year (optional)'),inp('fixed',cfg.year&&cfg.year!=='issue'?cfg.year:'','dir="ltr"'))+'<div><button class="btn">'+L('حفظ','Save')+'</button> <span class="mu">'+L('الرقم التالي: ','Next number: ')+'<b dir="ltr">'+E(v51Serial(1))+'</b></span></div></form>'+
  '<form class="v51inl" onsubmit="return V51.h.verify(this)">'+inp('q','','dir="ltr" placeholder="'+E(v51Serial(1))+'" required')+'<button class="btn">'+L('تحقق من رقم وثيقة','Verify a document number')+'</button></form><div id="v51vr"></div>';
 var lg=(S.v51.autoLog||[]).slice(-30).reverse();
 h+='<hr><h3>'+L('الإصدار التلقائي','Automatic issuing')+'</h3><p>'+bt(L('تشغيل الآن','Run now'),'V51.h.runAuto()','')+'</p>'+((V5.pending||[]).length?'<div class="msg er">'+V5.pending.length+L(' وثيقة تخرج جاهزة بانتظار رقم القرار والجلسة (أدخلهما من الوثائق الآلية للبرنامج).',' graduation certificate(s) ready but awaiting decision and session numbers (enter them in the program’s automatic documents).')+'</div>':'')+
  T([L('الوقت','Time'),L('الوثيقة','Document'),L('الرقم','Number'),L('الطالب','Student')],lg.map(function(x){return '<tr><td dir="ltr">'+E(x.at.replace('T',' ').slice(0,16))+'</td><td>'+E((CT[x.type]||[x.type])[en()?1:0])+'</td><td><a href="javascript:void 0" onclick="seeCert(\''+Q(x.rec)+'\')" dir="ltr">'+E(x.rec)+'</a></td><td dir="ltr">'+E(x.sid)+'</td></tr>'}));
 h+='<hr><h3>'+L('البطاقات التعريفية','ID cards')+'</h3><p class="mu">'+L('بطاقات موجزة وشاملة تتحدث تلقائياً عند تغيّر حالة صاحبها.','Concise, complete cards that update automatically when the holder’s status changes.')+'</p><div class="v51g3"><div><b>'+L('الطلاب','Students')+'</b><form class="v51inl" onsubmit="seeCard(\'s\',this.s.value);return false">'+sel('s',S.students.map(function(s){return [s.id,s.id+' — '+s.name]}),'')+'<button class="btn">'+L('البطاقة','Card')+'</button></form></div><div><b>'+L('هيئة التدريس','Faculty')+'</b><form class="v51inl" onsubmit="seeCard(\'f\',this.s.value);return false">'+sel('s',S.faculty.map(function(s){return [s.id,s.id+' — '+s.name]}),'')+'<button class="btn">'+L('البطاقة','Card')+'</button></form></div><div><b>'+L('الإداريون','Administrators')+'</b><form class="v51inl" onsubmit="V51.staffCard(this.s.value);return false">'+sel('s',live(S.v51.members).map(function(s){return [s.id,s.id+' — '+s.name]}),'')+'<button class="btn">'+L('البطاقة','Card')+'</button></form></div></div>';
 return h}
H.docOn=function(t,on){var d=S.v51.docs[t]=S.v51.docs[t]||{};d.on=!!on;setTouch('docs');aud(L('تفعيل/إيقاف نوع وثيقة','Document type enabled/disabled'),t,on?'on':'off');save()};
H.ovAdd=function(f,t){var v=fv(f),d=S.v51.docs[t]=S.v51.docs[t]||{};(d.ovr=d.ovr||[]).push(touch({id:RID('ov'),from:v.from,to:v.to}));setTouch('docs');aud(L('تخصيص نص قالب وثيقة','Document template text customised'),t,v.from+' → '+v.to);done();return false};
H.ovDel=function(t,id){var d=S.v51.docs[t]||{},x=(d.ovr||[]).find(function(o){return o.id==id});if(x){softDel(x,'override',x.from);setTouch('docs');done()}};
H.saveSerial=function(f){var v=fv(f);S.v51.serial={prefix:String(v.prefix||'TISA').replace(/[^A-Za-z0-9]/g,'')||'TISA',width:Math.min(8,Math.max(3,+v.width||4)),year:v.year==='fixed'?(v.fixed||String(new Date().getFullYear())):v.year};setTouch('serial');aud(L('تعديل إعداد الترقيم','Serial numbering changed'),'serial',JSON.stringify(S.v51.serial));done();return false};
H.verify=function(f){var q=String(fv(f).q||'').trim().toUpperCase(),c=S.certs.find(function(x){return String(x.rec).toUpperCase()===q}),o=document.getElementById('v51vr'),b=S.v51.reserved.indexOf(q)>-1;
 o.innerHTML=c?'<div class="msg'+(c.revoked?' er':'')+'"><b>'+(c.revoked?L('✖ وثيقة ملغاة','✖ Revoked document'):L('✔ وثيقة معتمدة','✔ Valid document'))+'</b><br>'+E((CT[c.type||'part']||[''])[en()?1:0])+' · '+E(c.name)+' · '+E(c.date)+(c.v51?'<br><small class="mu">'+L('إصدار الهوية: ','Identity version: ')+c.v51.iv+' · '+L('الموقّعون: ','Signatories: ')+(c.v51.sg||[]).map(function(s){return E(s.n)}).join('، ')+'</small>':'')+'<br>'+bt(L('عرض','View'),"seeCert('"+Q(c.rec)+"')")+'</div>':'<div class="msg er">'+(b?L('الرقم محجوز لوثيقة محذوفة (في سلة المحذوفات).','The number belongs to a deleted document (in the recycle bin).'):L('رقم غير موجود.','Number not found.'))+'</div>';return false};
function tabBin(){var it=[];var add=function(kind,lbl,o,name,undo){if(o&&o.deleted)it.push([kind,lbl,name,o.deleted,undo])};
 engProgs(1).forEach(function(p){add('program',L('برنامج','Program'),p.eng,p.name,"V51.h.undo('program','"+p.id+"')");(p.courses||[]).forEach(function(c){add('course',L('مقرر','Course'),c,c.name+' — '+p.name,"V51.h.undo('course','"+Q(c.id)+"')")})});
 [['units','unit',L('جهة','Unit'),'nameAr'],['members','member',L('عضو جهة','Member'),'name'],['positions','position',L('منصب','Position'),'titleAr'],['seals','seal',L('ختم','Seal'),'nameAr'],['sch','sch',L('منحة','Scholarship'),'nameAr'],['fees','fee',L('رسم','Fee'),'year'],['degrees','degree',L('درجة علمية','Degree'),'ar'],['custom','custom',L('استبدال نصي','Text replacement'),'from']].forEach(function(x){(S.v51[x[0]]||[]).forEach(function(o){add(x[1],x[2],o,o[x[3]],"V51.h.undo('"+x[1]+"','"+Q(o.id)+"')")})});
 var h='<h3>'+L('سلة المحذوفات (حذف منطقي قابل للاسترجاع)','Recycle bin (restorable soft delete)')+'</h3><p class="mu">'+L('لا يُحذف أي برنامج أو مقرر أو جهة مرتبطة بطلاب أو وثائق صادرة. كل حذف يتطلب تأكيداً وصلاحية ويُسجَّل في سجل التدقيق.','No program, course or unit linked to students or issued documents can be deleted. Every deletion requires confirmation and permission and is recorded in the audit log.')+'</p>'+
  T([L('النوع','Type'),L('العنصر','Item'),L('حُذف في','Deleted at'),L('بواسطة','By'),''],it.map(function(x){return '<tr><td>'+E(x[1])+'</td><td>'+E(x[2])+'</td><td dir="ltr">'+(x[3].at?E(String(x[3].at).replace('T',' ').slice(0,16)):'—')+'</td><td>'+E(x[3].by||'—')+'</td><td>'+bt(L('استرجاع','Restore'),x[4],'')+'</td></tr>'}))+
  '<h4>'+L('السجلات المحذوفة من الوحدات السابقة','Records deleted from earlier modules')+'</h4>'+T([L('العملية','Operation'),L('السجلات','Records'),L('الوقت','Time'),L('بواسطة','By'),''],(S.v51.bin||[]).slice().reverse().map(function(b){var ids=[];Object.keys(b.data||{}).forEach(function(k){(b.data[k]||[]).forEach(function(o){ids.push(o.rec||o.id)})});
   return '<tr><td>'+E(b.label||b.kind)+'</td><td dir="ltr"><small>'+E(ids.slice(0,6).join(', ')+(ids.length>6?' …':''))+'</small></td><td dir="ltr">'+E(b.at.replace('T',' ').slice(0,16))+'</td><td>'+E(b.by)+'</td><td>'+(b.restored?'<span class="tag ok">'+L('مُسترجع','Restored')+'</span>':bt(L('استرجاع','Restore'),"V51.h.unbin('"+b.id+"')",''))+'</td></tr>'}));
 var Y=S.v51.sync||{},conn=typeof sb!=='undefined'&&!!sb,adm=typeof sbAdmin!=='undefined'&&sbAdmin;
 h+='<hr><h3>'+L('المزامنة: Supabase (مصدر رئيسي) + التخزين المحلي (دون اتصال)','Sync: Supabase (primary) + local storage (offline)')+'</h3>'+banner()+
  T([L('البند','Item'),L('الحالة','Status')],[['<span dir="ltr">Supabase</span>',conn?L('متصل','Connected'):L('غير متصل — يعمل النظام محلياً','Not connected — working locally')],[L('جلسة إدارية','Admin session'),adm?L('نشطة','Active'):L('غير نشطة','Inactive')],[L('آخر سحب','Last pull'),Y.lastPull||'—'],[L('آخر دفع','Last push'),Y.lastPush||'—'],[L('آخر خطأ','Last error'),Y.err||'—'],[L('الاتصال بالإنترنت','Internet'),navigator.onLine?L('متاح','Online'):L('غير متاح — تُحفظ التغييرات محلياً وتُرسل لاحقاً','Offline — changes are kept locally and sent later')]].map(function(r){return '<tr><td>'+r[0]+'</td><td dir="auto">'+E(r[1])+'</td></tr>'}))+
  '<p>'+bt(L('مزامنة الآن','Sync now'),'V51.h.syncNow()','')+' '+bt(L('إعادة فحص الجداول','Re-check tables'),'V51.h.recheck()')+'</p>';return h}
H.undo=function(kind,id){var o=null;if(kind==='program'){var p=prog(+id);o=p&&p.eng;if(p)p.cancelled=false}else if(kind==='course'){engProgs(1).some(function(p){o=(p.courses||[]).find(function(c){return c.id==id});return o})}
 else{var m={unit:'units',member:'members',position:'positions',seal:'seals',sch:'sch',fee:'fees',degree:'degrees',custom:'custom'}[kind];o=(S.v51[m]||[]).find(function(x){return x.id==id})}
 if(o){restoreObj(o,kind);if(kind==='custom')setTouch('custom');curIV();done(L('استُرجع العنصر.','Item restored.'))}};
H.unbin=function(id){if(!confirm(L('استرجاع السجلات المحذوفة؟','Restore the deleted records?')))return;var n=restoreBin(id);flash=L('استُرجع ','Restored ')+(n||0)+L(' سجل.',' record(s).');go()};
H.syncNow=async function(){if(typeof sb==='undefined'||!sb||!sbAdmin){toast(L('المزامنة تتطلب دخول الإدارة المتصل بـ Supabase.','Sync requires a connected admin session.'));return}try{await v51Pull();await v51Push();toast(L('تمت المزامنة.','Sync complete.'))}catch(e){toast(String(e))}go()};
H.recheck=function(){S.v51.sync.missing={};save0();H.syncNow()};
var V51TABS=[['v51i','الهوية المؤسسية','Institution Identity',tabInst],['v51p','إدارة البرامج الأكاديمية','Academic Programs Management',tabProg],['v51o','الهيكل الإداري والصلاحيات','Organisation & Permissions',tabOrg],['v51s','التوقيعات والأختام','Signatures & Seals',tabSig],['v51d','محرك الوثائق والبطاقات','Documents Engine & ID Cards',tabDocs],['v51b','سلة المحذوفات والمزامنة','Recycle Bin & Sync',tabBin]];
function keyOfBtn(b){if(b.dataset.v51)return b.dataset.v51;if(b.dataset.pt)return'pt';if(b.dataset.sh)return'sh';if(b.dataset.fb)return'fb';if(b.dataset.an)return'dash';var oc=b.getAttribute('onclick')||'',m=/tab='([a-z0-9]+)'/.exec(oc);if(m)return m[1];var t=b.textContent.replace(/●/g,'').trim();return TABLBL[t]||null}
function adminPost(){var tabs=document.querySelector('#app .tabs:not(.v51sub)');if(!tabs)return;
 if(!V5._autoAt||Date.now()-V5._autoAt>20000){V5._autoAt=Date.now();setTimeout(function(){try{if(autoDocs()){var a=document.activeElement;if(!a||!/INPUT|TEXTAREA|SELECT/.test(a.tagName))go()}}catch(e){console.error(e)}},500)}
 V51TABS.forEach(function(x){var ex=tabs.querySelector('[data-v51="'+x[0]+'"]');if(ex){if(x[0]==='v373d'){ex.classList.remove('hm69');ex.style.display='';var hg=tabs.querySelector('.sg69[data-g="home"]');if(hg){var hb=hg.querySelector('b');hg.insertBefore(ex,hb?hb.nextSibling:hg.firstChild);if(tabs.firstChild!==hg)tabs.insertBefore(hg,tabs.firstChild)}else if(tabs.firstChild!==ex)tabs.insertBefore(ex,tabs.firstChild)}return}var b=document.createElement('button');b.dataset.v51=x[0];b.className='btn '+(tab===x[0]?'':'s')+' v51tb';b.textContent=en()?x[2]:x[1];b.onclick=function(){tab=x[0];flash='';go();};if(x[0]==='v373d'){var hg2=tabs.querySelector('.sg69[data-g="home"]');if(hg2){var hb2=hg2.querySelector('b');hg2.insertBefore(b,hb2?hb2.nextSibling:hg2.firstChild);if(tabs.firstChild!==hg2)tabs.insertBefore(hg2,tabs.firstChild)}else tabs.prepend(b)}else tabs.appendChild(b)});
 if(V51TABS.some(function(x){return x[0]===tab}))tabs.querySelectorAll('.btn').forEach(function(b){if(b.dataset.v51!==tab&&!/\bs\b/.test(b.className))b.className+=' s'});
 if(me.unit){var u=unit(me.unit);tabs.querySelectorAll('button').forEach(function(b){var k=keyOfBtn(b);if(k&&!can(k))b.remove()});
  var h2=document.querySelector('#app>h2');if(h2&&u)h2.textContent=L('بوابة: ','Portal: ')+(en()?(u.nameEn||u.nameAr):u.nameAr);
  document.querySelectorAll('#nav a').forEach(function(a){var oc=a.getAttribute('onclick')||'',m=/tab='([a-z0-9]+)'/.exec(oc);if(m&&!can(m[1]))a.remove()})}
 /* v112: صندوق المحتوى هو أول «box» بعد شريط التبويبات — لا العنصر التالي مباشرة (قد تكون رسالة إشعار فلا يُعاد رسم المحتوى) */
 var box=tabs.nextElementSibling;while(box&&!(box.classList&&box.classList.contains('box')))box=box.nextElementSibling;var def=V51TABS.find(function(x){return x[0]===tab});
 if(def&&box&&box.classList.contains('box')){if(!can(tab)){box.innerHTML='<p class="msg er">'+L('هذه الخدمة غير متاحة لجهتك.','This service is not available to your unit.')+'</p>';return}try{box.innerHTML=def[3]();box.classList.add('v51')}catch(e){console.error('v51 tab',e);box.innerHTML='<p class="msg er">'+E(String(e&&e.message||e))+'</p>'}}
 if(tab==='req'&&box&&can('req')){var n=S.requests.filter(function(r){return r.sch&&!r.schDec}).length;if(S.requests.some(function(r){return r.sch})){var d=document.createElement('details');d.className='v51box';d.open=n>0;d.innerHTML='<summary><b>'+L('قرارات المنح','Scholarship decisions')+(n?' ● '+n:'')+'</b></summary>'+schApps(null);box.prepend(d)}}
 if(tab==='ce'&&box){box.querySelectorAll('select[name=type] option').forEach(function(o){if(!docOn(o.value))o.remove()})}
 if(V5.flash){toast(V5.flash);V5.flash=''}}
function regPost(){var f=document.querySelector('#app form[onsubmit="return reg(this)"]');if(!f||f.dataset.v51)return;f.dataset.v51=1;
 var open=engProgs().filter(function(p){return p.eng&&p.eng.open&&!p.cancelled}),pre=+(location.hash.split('/')[2]||0);if(!open.length)return;
 if(open.length>1){var mu=f.parentElement.querySelector('p.mu');if(mu&&/الدبلوم|Diploma/.test(mu.textContent))mu.textContent=L('اختر البرنامج الذي ترغب في التسجيل فيه، وستظهر لك شروط قبوله ورسومه والمنح المتاحة له.','Choose the program you wish to apply to; its admission requirements, fees and available scholarships will be shown.')}
 var hid=f.querySelector('input[name=prog]'),ro=[].slice.call(f.querySelectorAll('label')).find(function(l){var i=l.querySelector('input[readonly]');return i&&/الدبلوم|Diploma|برنامج|Program/.test(l.textContent+i.value)});
 var cur=open.find(function(p){return p.id===pre})||open.find(function(p){return p.id==(hid&&hid.value)})||open[0];
 var w=document.createElement('div');w.className='v51reg';w.style.gridColumn='1/-1';
 w.innerHTML='<label>'+L('البرنامج','Program')+'<select name="prog51" required>'+open.map(function(p){return '<option value="'+p.id+'"'+(p.id===cur.id?' selected':'')+'>'+E(pName(p))+(p.eng&&p.eng.durAr?' — '+E(en()?(p.eng.durEn||p.eng.durAr):p.eng.durAr):'')+'</option>'}).join('')+'</select></label><div class="v51pi"></div>'+
  '<label>'+L('المنحة الدراسية (اختياري)','Scholarship (optional)')+'<select name="sch"></select></label><div class="v51si mu"></div><label class="v51ack" style="display:none;flex-direction:row;gap:8px;align-items:flex-start"><input type="checkbox" name="schAck" value="1" style="width:auto;margin-top:6px"> <span>'+L('أُقرّ بأن المنح تُمنح على أساس المفاضلة، وأن تقديم الطلب لا يعني قبول المنحة.','I acknowledge that scholarships are awarded competitively and that applying does not mean the scholarship is granted.')+'</span></label>';
 if(ro)ro.replaceWith(w);else{var bt0=f.querySelector('button.btn:not([type=button])');bt0?bt0.before(w):f.append(w)}
 var ps=w.querySelector('[name=prog51]'),ss=w.querySelector('[name=sch]'),ack=w.querySelector('.v51ack'),ai=ack.querySelector('input'),pi=w.querySelector('.v51pi'),si=w.querySelector('.v51si');
 var upd=function(){var p=prog(+ps.value);if(hid)hid.value=p.id;var Ls=live(S.v51.sch).filter(function(s){return s.pid==p.id&&schOpen(s)}),e=p.eng||{},F=live(S.v51.fees).filter(function(x){return x.pid==p.id});
  pi.innerHTML='<p class="mu">'+E(en()?(e.descEn||p.desc||''):(p.desc||''))+(e.admReqAr?'<br><b>'+L('شروط القبول: ','Admission requirements: ')+'</b>'+E(en()?(e.admReqEn||e.admReqAr):e.admReqAr):'')+(F.length?'<br><b>'+L('الرسوم: ','Fees: ')+'</b>'+E(feeSummary(p)):'')+'</p>';
  ss.innerHTML='<option value="">'+L('— بدون منحة —','— No scholarship —')+'</option>'+Ls.map(function(s){return '<option value="'+E(s.id)+'">'+E(en()?(s.nameEn||s.nameAr):s.nameAr)+' ('+schVal(s)+')</option>'}).join('');ss.closest('label').style.display=Ls.length?'':'none';upd2()};
 var upd2=function(){var s=live(S.v51.sch).find(function(x){return x.id==ss.value});ack.style.display=s?'flex':'none';ai.required=!!s;si.innerHTML=s?E(en()?(s.detEn||s.detAr||''):(s.detAr||''))+(s.reqAr?'<br><b>'+L('المتطلبات: ','Requirements: ')+'</b>'+E(en()?(s.reqEn||s.reqAr):s.reqAr):''):''};
 ps.onchange=upd;ss.onchange=upd2;upd()}
function progPost(){engProgs().filter(function(p){return p.kind==='program'&&!p.cancelled}).forEach(function(p){document.querySelectorAll('#app .box h3,#app .pc h3').forEach(function(h){if(h.textContent.trim()!==p.name)return;var b=h.parentElement;if(b.dataset.v51)return;b.dataset.v51=1;var e=p.eng||{},dg=degree(e.degree);
  b.querySelectorAll('p.mu').forEach(function(x){if(/للعرض فقط|view only/i.test(x.textContent))x.remove()});var mu=b.querySelector('.mu');if(mu)mu.textContent=(dg?(en()?dg.en:dg.ar)+' · ':'')+(e.levels||'')+' '+L('مستويات','levels')+' · '+(e.years||'')+' '+L('أعوام','years')+(p.hours?' · '+p.hours+' '+L('ساعة معتمدة','credit hours'):'');
  b.insertAdjacentHTML('beforeend',(e.open?'<a href="#/register/'+p.id+'" class="btn" style="display:inline-block;text-decoration:none">'+L('سجّل في البرنامج','Apply to this program')+'</a>':'')+(p.id==1000?' <a href="#/plt" class="btn s" style="display:inline-block;text-decoration:none">'+L('سجّل في اختبار تحديد المستوى','Register for the placement test')+'</a>':''))})})}
function stuPost(){var s=S.students.find(function(x){return x.id==me.id});if(!s)return;var p=prog(s.prog);
 if(!perm('st.card','students'))document.querySelectorAll('#app button[onclick^="seeCard("]').forEach(function(b){b.remove()});
 if(!perm('st.record','students'))document.querySelectorAll('#app button[onclick^="seeRec("]').forEach(function(b){b.remove()});
 var box=document.querySelector('#app .box');if(!box||box.dataset.v51)return;box.dataset.v51=1;
 if(p&&p.kind==='program'){[].slice.call(box.querySelectorAll('p')).forEach(function(x){if(/البرنامج المسجَّل|Registered program/.test(x.textContent)){var e=p.eng||{},dg=degree(e.degree);x.textContent=L('البرنامج المسجَّل: ','Registered program: ')+pName(p)+(dg?' — '+(en()?dg.en:dg.ar):'')+' · '+(e.levels||'')+' '+L('مستويات','levels')+' · '+(e.years||'')+' '+L('أعوام','years')}});
  [].slice.call(box.querySelectorAll('button[onclick^="seeRec("]')).forEach(function(b){b.remove()});
  [].slice.call(document.querySelectorAll('#app h3')).forEach(function(h){if(/الدبلوم|خطتي|المعاينة الحية للسجل|Diploma|Live preview/i.test(h.textContent)){var n=h.nextElementSibling;h.remove();if(n&&!/^H[23]$/.test(n.tagName))n.remove()}});
  var hideLive=function(){[].slice.call(document.querySelectorAll('#app *')).forEach(function(x){if(x.children.length<6&&/^\s*(المعاينة الحية للسجل الأكاديمي|Live preview of the academic transcript)/.test(x.firstChild&&x.firstChild.textContent||x.textContent||'')&&x.isConnected){var c=x.closest('.box,section,details')||x.parentElement;if(c&&c.id!=='app')c.remove()}})};hideLive();setTimeout(hideLive,60);setTimeout(hideLive,500);
  var k=calcP(s,p),h='<h3>'+L('مقرراتي ودرجاتي','My courses & grades')+'</h3><div class="box">';for(var l=1;l<=(+p.eng.levels||1);l++){var Cs=pCourses(p).filter(function(c){return (+c.term||1)===l});if(!Cs.length)continue;
   h+='<h4>'+E(V5.lvW(p.eng)+' '+(en()?l:(LVN[l]||l)))+'</h4>'+T([L('الرمز','Code'),L('المقرر','Course'),L('الساعات','Hours'),L('الدرجة','Score'),L('التقدير','Grade')],Cs.map(function(c){var g=(s.gr||{})[c.id];return '<tr><td>'+E(c.code||'—')+'</td><td>'+E(en()?(c.nameEn||c.name):c.name)+'</td><td>'+c.hrs+'</td><td>'+(g&&g.fin?E(g.score):'—')+'</td><td>'+(g&&g.fin?E(g.gl):(g&&g.prov?L('مبدئية','Provisional'):L('قيد الدراسة','In progress')))+'</td></tr>'}))}
  h+='<p><b>'+L('المعدل التراكمي: ','Cumulative GPA: ')+(k.gpa==null?'—':(+k.gpa).toFixed(2))+' / 5.00</b> · '+L('الساعات المجتازة: ','Hours earned: ')+k.E+'</p></div>';box.insertAdjacentHTML('afterend',h)}
 if(perm('st.fees','students')&&p){var F=live(S.v51.fees).filter(function(x){return x.pid==p.id}),sc=s.sch51&&S.v51.sch.find(function(x){return x.id==s.sch51.schId});if(F.length||sc){
  var disc=function(a){a=+a||0;if(!sc)return a;return sc.type==='full'?0:sc.type==='pct'?Math.max(0,a*(1-(+sc.value||0)/100)):sc.type==='amount'?Math.max(0,a-(+sc.value||0)):a};
  box.insertAdjacentHTML('afterend','<h3>'+L('الرسوم والمنح','Fees & scholarships')+'</h3><div class="box">'+(sc?'<p><span class="tag ok">'+L('المنحة: ','Scholarship: ')+E(en()?(sc.nameEn||sc.nameAr):sc.nameAr)+' ('+schVal(sc)+')</span></p>':'')+T([L('العام الدراسي','Academic year'),L('الفصل','Term'),L('الرسم','Fee'),L('بعد المنحة','After scholarship')],F.map(function(x){return '<tr><td dir="ltr">'+E(x.year)+'</td><td>'+E(x.term==='all'?L('كل فصل','Every term'):x.term)+'</td><td>'+E(x.amount)+' '+E(x.cur||'')+'</td><td>'+E(disc(x.amount).toFixed(2))+' '+E(x.cur||'')+'</td></tr>'}))+'</div>')}}}
function fpPost(){var f=S.faculty.find(function(x){return x.id==me.id});if(!f)return;if(!perm('tf.card','faculty'))document.querySelectorAll('#app button[onclick^="seeCard("]').forEach(function(b){b.remove()});
 if(!perm('tf.courses','faculty'))return;var Cs=[];engProgs().filter(function(p){return p.id!=DIP}).forEach(function(p){pCourses(p).forEach(function(c){if(c.teacher==f.id)Cs.push([p,c])})});if(!Cs.length)return;
 var box=document.querySelector('#app .box');if(!box||box.dataset.v51)return;box.dataset.v51=1;
 box.insertAdjacentHTML('afterend','<h3>'+L('مقرراتي في البرامج الأكاديمية','My courses in academic programs')+'</h3><div class="box">'+T([L('البرنامج','Program'),L('الرمز','Code'),L('المقرر','Course'),L('المستوى','Level'),L('الطلاب','Students'),L('الاختبار','Exam')],Cs.map(function(x){var p=x[0],c=x[1],n=progStudents(p.id).filter(function(s){return (s.reg||[]).indexOf(c.id)>-1}).length,e=(S.exams||[]).find(function(y){return y.courseId==c.id});return '<tr><td>'+E(pName(p))+'</td><td>'+E(c.code||'—')+'</td><td>'+E(en()?(c.nameEn||c.name):c.name)+'</td><td>'+c.term+'</td><td>'+n+'</td><td>'+(e?(e.pub?L('منشور','Published'):L('مسودة','Draft'))+' · '+(e.q||[]).length+' '+L('سؤال','questions'):'—')+'</td></tr>'}))+'</div>')}
function uiTerms(){var R=compile(identityPairs().concat(progPairs(DIP)));if(!R.length)return;['#nav','#app','#ft'].forEach(function(s){var el=document.querySelector(s);if(el&&!(s==='#app'&&tab==='v51i'&&me&&me.r==='admin'&&/admin/.test(location.hash)))applyTerms(el,R)});document.title=applyText(document.title,R)}
V5.uiTerms=uiTerms;
function post51(){var k=location.hash.replace(/^#\/?/,'').split('/')[0];
 try{if(typeof me!=='undefined'&&me&&me.r==='admin'&&k==='admin')adminPost()}catch(e){console.error('v51 admin',e)}
 try{if(k==='register')regPost();if(k==='programs'||k==='')progPost();if(k==='student'&&me&&me.r==='student')stuPost();if(k==='fp'&&me&&me.r==='faculty')fpPost()}catch(e){console.error('v51 portal',e)}
 try{uiTerms()}catch(e){console.error('v51 terms',e)}}
if(typeof GOH!=='undefined')GOH.post.push(post51);
function unitFilter(){if(typeof me==='undefined'||!me||!me.unit)return;var tabs=document.querySelector('#app .tabs:not(.v51sub)');if(tabs)tabs.querySelectorAll('button').forEach(function(b){var k=keyOfBtn(b);if(k&&!can(k))b.remove()});if(!can(tab)){var box=tabs&&tabs.nextElementSibling;if(box&&/admin/.test(location.hash)){tab=firstTab();setTimeout(go,0)}}}
var _go51=W.go;
W.go=function(){var r=_go51.apply(this,arguments);try{unitFilter()}catch(e){}return r};
var COL0={bg1:'#F1F4F4',bg2:'#DDE6E7',pattern:'#CDD5D7',wm:'#C5CED0',text:'#1E2A33',navy:'#24476B',frame:'#9EAAAE'};
var HDR0=[{id:'h-country',ar:'جمهورية بنغلاديش الشعبية',en:'People\u2019s Republic of Bangladesh',on:0},{id:'h-inst',ar:'معهد التمهيد',en:'At Tamhid Institute',on:1},
 {id:'h-board',ar:'مجلس الشؤون التعليمية',en:'Board of Educational Affairs',on:1},{id:'h-adm',ar:'قسم القبول والتسجيل',en:'Admission and Registration Department',on:1}];
var SCALE0={grades:[[4.5,'ممتاز','Excellent'],[3.75,'جيد جداً','Very Good'],[2.75,'جيد','Good'],[2,'مقبول','Acceptable'],[0,'راسب','Fail']],honors:[[4.75,'مع مرتبة الشرف الأولى','with First Class Honours'],[4.25,'مع مرتبة الشرف الثانية','with Second Class Honours']],honorsOn:1};
V5.COL0=COL0;
V5.HDR0=HDR0;
V5.SCALE0=SCALE0;
function seed52(){var X=S.v51,I=X.inst,ch=0;if(!I.colors){I.colors=clone(COL0);ch=1}if(!I.hdr){I.hdr=clone(HDR0);ch=1}if(!X.scale){X.scale=clone(SCALE0);ch=1}
 if(X.ver<3){X.ver=3;ch=1;/* «وثيقة تخرج» ← «شهادة التخرج» في الشهادة وكل أجزاء النظام (استبدالات قابلة للتعديل من الهوية المؤسسية) */
  [['وثيقة التخرج','شهادة التخرج'],['وثيقة تخرج','شهادة التخرج'],['وثائق التخرج','شهادات التخرج'],['وثائق تخرج','شهادات تخرج'],['Graduation Document','Graduation Certificate']].forEach(function(p){if(!X.custom.some(function(c){return c.from===p[0]}))X.custom.push(touch({id:RID('ct'),from:p[0],to:p[1],sys:1}))});
  var D=prog(DIP);if(D&&D.eng){if(!D.eng.certAr)D.eng.certAr='درجة دبلوم عام في اللغة العربية لغير الناطقين بها';if(!D.eng.certEn)D.eng.certEn='the Diploma in Arabic for Non-Native Speakers';if(D.eng.showDur==null)D.eng.showDur=1}
  ['grad','dgrad','ggrad'].forEach(function(k){if(CT[k])CT[k]=['شهادة التخرج','Graduation Certificate']});setTouch('custom');setTouch('inst')}
 if(X.autoConfirm==null){X.autoConfirm=1;ch=1}if(!X.queue){X.queue=[];ch=1}if(!X.qSkip){X.qSkip=[];ch=1}if(!X.i18n){X.i18n={};ch=1}if(!X.userLang){X.userLang={};ch=1}
 return ch}
V5.seed52=seed52;
['grad','dgrad','ggrad'].forEach(function(k){CT[k]=['شهادة التخرج','Graduation Certificate']});
var ONES=['','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة'],TENS=['','عشرة','عشرون','ثلاثون','أربعون','خمسون','ستون','سبعون','ثمانون','تسعون'];
var TEENS={11:'أحد عشر',12:'اثنا عشر',13:'ثلاثة عشر',14:'أربعة عشر',15:'خمسة عشر',16:'ستة عشر',17:'سبعة عشر',18:'ثمانية عشر',19:'تسعة عشر'};
function arNum(n){n=+n;if(!n)return 'صفر';if(n<10)return ONES[n];if(n%10===0)return TENS[n/10];if(n<20)return TEENS[n];return ONES[n%10]+' و'+TENS[Math.floor(n/10)]}
var EO=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],ET=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function enNum(n){n=+n;if(n<20)return EO[n];return ET[Math.floor(n/10)]+(n%10?'-'+EO[n%10]:'')}
var PTS=['صفر','نقطة واحدة','نقطتان','ثلاث نقاط','أربع نقاط','خمس نقاط'];
function gpaWords(g){g=Math.round((+g||0)*100)/100;var i=Math.floor(g+1e-9),f=Math.round((g-i)*100),out=g>5?null:null;
 var ar=(PTS[i]||(arNum(i)+' نقاط'))+(f?' و'+arNum(f):'')+' من خمس';
 var en=(EO[i].charAt(0).toUpperCase()+EO[i].slice(1))+' point'+(i===1?'':'s')+(f?' and '+enNum(f):'')+' out of five';return[ar,en]}
V5.gpaWords=gpaWords;
var HFN=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'2-digit',month:'2-digit',year:'numeric',timeZone:'UTC'});
function hijri(iso){if(!/^\d{4}-\d{2}-\d{2}/.test(iso||''))return '';var p=HFN.formatToParts(new Date(iso.slice(0,10)+'T12:00:00Z')).reduce(function(a,x){a[x.type]=x.value;return a},{});return p.day+'/'+p.month+'/'+String(p.year).replace(/\D/g,'')}
var gdm=function(iso){var m=/^(\d{4})-(\d{2})-(\d{2})/.exec(iso||'');return m?m[3]+'/'+m[2]+'/'+m[1]:''};
V5.hijri=hijri;
var BD=function(x){return '<bdi dir="ltr">'+E(x)+'</bdi>'},NB=function(x){return '<span class="nb">'+x+'</span>'};
function dateAr(h,g){return NB(BD(h)+'هـ')+' الموافق '+NB(BD(g)+'م')}
function dateEn(h,g){return NB(E(h)+'\u00a0AH')+', corresponding to '+NB(E(g)+'\u00a0AD')}
function gradeOfGpa(g){var S5=S.v51.scale||SCALE0,r=(S5.grades||[]).slice().sort(function(a,b){return b[0]-a[0]}).find(function(x){return +g>=+x[0]})||['','',''];
 var h=S5.honorsOn?(S5.honors||[]).slice().sort(function(a,b){return b[0]-a[0]}).find(function(x){return +g>=+x[0]}):null;return{ar:r[1],en:r[2],hAr:h?h[1]:'',hEn:h?h[2]:''}}
V5.gradeOfGpa=gradeOfGpa;
var NATEN={'بنغلاديش':'Bangladeshi','بنغلاديشي':'Bangladeshi','بنغلاديشية':'Bangladeshi','سعودي':'Saudi','السعودية':'Saudi','مصري':'Egyptian','مصر':'Egyptian','هندي':'Indian','الهند':'Indian','باكستاني':'Pakistani','باكستان':'Pakistani','إندونيسي':'Indonesian','ماليزي':'Malaysian','يمني':'Yemeni','سوداني':'Sudanese'};
function certArOf(p){var d=(degree((p.eng||{}).degree)||{}).ar||'',n=p.name||'';return 'درجة '+(d&&n.indexOf(d)!==0?d+' في ':'')+n}
function certEnOf(p){var d=(degree((p.eng||{}).degree)||{}).en||'',n=(p.eng||{}).nameEn||'';if(!n)return '';return 'the '+(d&&n.toLowerCase().indexOf(d.toLowerCase())!==0&&!/^(BA|BSc|MA|MSc|PhD|Diploma)\b/i.test(n)?d+' in ':'')+n}
function hrsAr(n){n=+n;return n===1?'ساعة معتمدة واحدة':n===2?'ساعتان معتمدتان':n>2&&n<11?BD(n)+' ساعات معتمدة':BD(n)+' ساعة معتمدة'}
function build52(c){var s=S.students.find(function(x){return x.id==c.sid})||{},rq=S.requests.find(function(r){return r.sid==c.sid})||{},p=prog(c.prog)||prog(DIP)||{eng:{}},e=p.eng||{},dip=p.id==DIP;
 var d={};try{d=dip&&typeof W.gradData==='function'?W.gradData(s):{}}catch(x){}
 var gpa=c.gpa!=null&&c.gpa!==''?c.gpa:(d.gpa!=null?d.gpa:(calcP(s,p).gpa!=null?(+calcP(s,p).gpa).toFixed(2):'')),gd=c.gdate||d.gdate||s.gradDate||c.date||TODAY();
 var gterm=c.gterm||d.gterm||'',gyear=c.gyear||d.gyear||'',m=/(\d{4})\s*\/\s*(\d{4})[^\d(]*\((\d{4})\s*\/\s*(\d{4})/.exec(gyear),hy=m?m[1]+'/'+m[2]:'',gy=m?m[3]+'/'+m[4]:'';
 if(!gy){var y=+String(gd).slice(0,4),mo=+String(gd).slice(5,7);gy=mo>=8?y+'/'+(y+1):(y-1)+'/'+y}
 var sem=/الثاني/.test(gterm)?2:/الأول/.test(gterm)?1:/الثالث|الصيفي/.test(gterm)?3:0;
 var col=unit(e.unitId),nat=c.nat||s.nat||'',natEn=s.natEn||rq.natEn||NATEN[nat]||nat,pass=/جواز/.test(s.docType||rq.idType||'جواز');
 var gr=gradeOfGpa(gpa),dur=null;if(e.certHours==1){var lv=+e.levels||4,hrs=+(e.grad&&e.grad.hours)||+p.hours||0;dur=hrs?['مدة البرنامج: '+hrsAr(hrs),'Program duration: '+hrs+' credit hours']:null}
 var g={v:52,gpa:gpa===''?'':(+gpa).toFixed(2),gw:gpaWords(gpa),grAr:c.grade&&!dip?c.grade:gr.ar,grEn:gr.en,hAr:gr.hAr,hEn:gr.hEn,gd:gd,hg:c.hg||hijri(gd),di:c.date||TODAY(),hi:c.hi||hijri(c.date||TODAY()),sem:sem,hy:hy,gy:gy,
  nameEn:c.nameEn||s.nameEn||rq.nameEn||'',nat:nat,natEn:natEn,pid:c.pid||s.pid||'',pass:pass,sx:String(c.sex||s.sex||s.gender||rq.sex||rq.gender||'').trim(),F:/أنثى|female|^f$/i.test(String(c.sex||s.sex||s.gender||rq.sex||rq.gender||'').trim()),
  certAr:e.certAr||certArOf(p),certEn:e.certEn||certEnOf(p),dur:dur,
  colAr:col&&/college|institute/.test(col.type)?col.nameAr:'',colEn:col&&/college|institute/.test(col.type)?(col.nameEn||''):'',dec:c.boardNo||c.decNo||'',ses:c.sessNo||c.sesNo||'',decDate:c.decDate||''};
 return g}
V5.build52=build52;
var SEMA=['','الأول','الثاني','الثالث (الصيفي)'],SEME=['','First','Second','Third (Summer)'];
function fitPx(t,fam,w,base,min){try{var cv=fitPx.c||(fitPx.c=document.createElement('canvas')),x=cv.getContext('2d'),s=base;for(;s>min;s-=0.5){x.font='700 '+s+'px '+fam;if(x.measureText(t).width<=w)break}return s}catch(e){return base}}
function patternSVG(col){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 72 72"><g fill="none" stroke="'+col+'" stroke-width="1"><path d="M36 6l8.5 21.5L66 36l-21.5 8.5L36 66l-8.5-21.5L6 36l21.5-8.5z"/><rect x="21" y="21" width="30" height="30" transform="rotate(45 36 36)"/><rect x="21" y="21" width="30" height="30"/><circle cx="36" cy="36" r="6"/><path d="M0 0l12 12M72 0L60 12M0 72l12-12M72 72L60 60"/></g></svg>')}
function cornerSVG(C,k){var n=C.navy,f=C.frame,b=C.bg1,el='';for(var a=0;a<8;a++)el+='<ellipse cx="27" cy="27" rx="10.5" ry="3" transform="rotate('+(a*22.5)+' 27 27)"/>';
 var arm='M44 47C56 47 60 41 69 42.5C77 44 77.5 52 71.5 53C66.5 54 65.5 48 69.5 47.5M52 47c3-3.6 7-4 9.5-2.4M44 47H40';
 var armV='M47 44C47 56 41 60 42.5 69C44 77 52 77.5 53 71.5C54 66.5 48 65.5 47.5 69.5M47 52c-3.6 3-4 7-2.4 9.5M47 44V40';
 return '<svg class="g5-cn c'+k+'" viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="34" height="34" fill="'+b+'" stroke="'+n+'" stroke-width=".8"/><rect x="13" y="13" width="28" height="28" fill="none" stroke="'+f+'" stroke-width=".5"/>'+
  '<g fill="none" stroke="'+n+'" stroke-width=".42">'+el+'</g><circle cx="27" cy="27" r="12" fill="none" stroke="'+f+'" stroke-width=".55"/><circle cx="27" cy="27" r="2.6" fill="'+n+'"/><circle cx="27" cy="27" r="5" fill="none" stroke="'+n+'" stroke-width=".4"/>'+
  '<g fill="none" stroke="'+n+'" stroke-width=".7" stroke-linecap="round"><path d="'+arm+'"/><path d="'+armV+'"/></g><path d="M47 47l2.6-2.6 2.6 2.6-2.6 2.6z" transform="translate(-2.6 -2.6)" fill="'+n+'"/>'+
  '<g fill="'+f+'"><circle cx="80" cy="47" r=".9"/><circle cx="85" cy="47" r=".6"/><circle cx="47" cy="80" r=".9"/><circle cx="47" cy="85" r=".6"/></g></svg>'}
function gTile(n,f,V){var L=18,Hh=14,c=Hh/2,P=function(A,k,ph){var d='';for(var x=0;x<=L+1e-9;x+=0.5){var y=c+A*Math.sin(2*Math.PI*k*x/L+ph);d+=(x?'L':'M')+(V?y.toFixed(2)+' '+x.toFixed(2):x.toFixed(2)+' '+y.toFixed(2))}return d};
 var o='';for(var q=0;q<4;q++)o+='<path d="'+P(5.6,1,q*Math.PI/2)+'" stroke="'+(q%2?f:n)+'" stroke-width="'+(q%2?.55:.42)+'"/>';
 o+='<path d="'+P(2.4,2,0)+'" stroke="'+n+'" stroke-width=".3" opacity=".7"/><path d="'+P(2.4,2,Math.PI)+'" stroke="'+f+'" stroke-width=".3"/>';return o}
function frameSVG(C,txt){var W=1123,Hh=794,n=C.navy,f=C.frame,pat=function(id,x,y,V){return '<pattern id="'+id+'" patternUnits="userSpaceOnUse" x="'+x+'" y="'+y+'" width="'+(V?14:18)+'" height="'+(V?18:14)+'"><g fill="none">'+gTile(n,f,V)+'</g></pattern>'};
 var mt=(txt+' ✦ ').repeat(40);
 return '<svg class="g5-gf" viewBox="0 0 '+W+' '+Hh+'" width="'+W+'" height="'+Hh+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>'+pat('g5pt',17,17,0)+pat('g5pb',17,Hh-31,0)+pat('g5pl',17,31,1)+pat('g5pr',W-31,31,1)+'<clipPath id="g5mc"><rect x="46" y="30" width="'+(W-92)+'" height="'+(Hh-60)+'"/><rect x="30" y="46" width="'+(W-60)+'" height="'+(Hh-92)+'"/></clipPath></defs>'+
  '<rect x="14" y="14" width="'+(W-28)+'" height="'+(Hh-28)+'" fill="none" stroke="'+n+'" stroke-width=".9"/>'+
  '<rect x="17" y="17" width="'+(W-34)+'" height="14" fill="url(#g5pt)"/><rect x="17" y="'+(Hh-31)+'" width="'+(W-34)+'" height="14" fill="url(#g5pb)"/><rect x="17" y="31" width="14" height="'+(Hh-62)+'" fill="url(#g5pl)"/><rect x="'+(W-31)+'" y="31" width="14" height="'+(Hh-62)+'" fill="url(#g5pr)"/>'+
  '<rect x="17" y="17" width="'+(W-34)+'" height="'+(Hh-34)+'" fill="none" stroke="'+f+'" stroke-width=".5"/><rect x="31" y="31" width="'+(W-62)+'" height="'+(Hh-62)+'" fill="none" stroke="'+f+'" stroke-width=".5"/>'+
  '<rect x="33" y="33" width="'+(W-66)+'" height="'+(Hh-66)+'" fill="none" stroke="'+n+'" stroke-width=".7"/><rect x="40" y="40" width="'+(W-80)+'" height="'+(Hh-80)+'" fill="none" stroke="'+f+'" stroke-width=".45"/>'+
  '<g class="g5-mt" clip-path="url(#g5mc)" direction="ltr" style="direction:ltr;unicode-bidi:isolate" text-anchor="start" fill="'+n+'" font-size="3.6" font-family="\'EB Garamond\',Amiri,serif" font-weight="600" letter-spacing=".25"><text x="50" y="38.2">'+E(mt)+'</text><text x="50" y="'+(Hh-34.6)+'">'+E(mt)+'</text>'+
  '<text transform="translate(38.2 '+(Hh-50)+') rotate(-90)">'+E(mt)+'</text><text transform="translate('+(W-38.2)+' 50) rotate(90)">'+E(mt)+'</text></g></svg>'}
function divSVG(C,w){var n=C.navy,f=C.frame,m=w/2;return '<svg width="'+w+'" height="12" viewBox="0 0 '+w+' 12" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g5dl'+w+'" x1="0" x2="1"><stop offset="0" stop-color="'+n+'" stop-opacity="0"/><stop offset=".5" stop-color="'+n+'"/><stop offset="1" stop-color="'+n+'" stop-opacity="0"/></linearGradient></defs>'+
 '<path d="M0 6H'+(m-16)+'M'+(m+16)+' 6H'+w+'" stroke="url(#g5dl'+w+')" stroke-width=".8"/><path d="M0 8.4H'+(m-22)+'M'+(m+22)+' 8.4H'+w+'" stroke="'+f+'" stroke-width=".4" opacity=".8"/><path d="M'+m+' 1.2l4.8 4.8-4.8 4.8-4.8-4.8z" fill="none" stroke="'+n+'" stroke-width=".7"/><circle cx="'+m+'" cy="6" r="1.4" fill="'+n+'"/><circle cx="'+(m-11)+'" cy="6" r=".9" fill="'+f+'"/><circle cx="'+(m+11)+'" cy="6" r=".9" fill="'+f+'"/></svg>'}
var LT={src:null,out:null,busy:0};
function logoT(){if(LT.src===LOGO&&LT.out)return LT.out;if(!LT.busy){LT.busy=1;var src=LOGO;loadIm(src).then(function(im){var c=document.createElement('canvas');c.width=im.naturalWidth||im.width;c.height=im.naturalHeight||im.height;c.getContext('2d').drawImage(im,0,0);rmBg(c);LT.src=src;LT.out=trimC(c).toDataURL('image/png');LT.busy=0}).catch(function(){LT.busy=0})}return LOGO}
V5.logoT=logoT;
(window.requestIdleCallback||function(f){setTimeout(f,1500)})(function(){logoT()},{timeout:5000});
function sigBlock(ctx,noSeal){var sg=(ctx&&ctx.sg&&ctx.sg.length)?ctx.sg:[{n:SGD0.name,ne:SGD0.nameEn,t:SGD0.title,te:SGD0.titleEn,img:'global:sig'}],se=noSeal?[]:((ctx&&ctx.se)||[]).map(imgOf).filter(Boolean);
 return '<div class="g5-sgs" style="--n:'+sg.length+'">'+sg.map(function(s,i){return '<div class="g5-sg"><div class="t">'+E(s.t)+'</div><div class="te" dir="ltr">'+E(s.te||'')+'</div><div class="g5-im"><img class="sig" src="'+imgOf(s.img)+'" alt="">'+(se[i]?'<img class="seal" src="'+se[i]+'" alt="">':(se.length?'<i class="seal-slot"></i>':''))+'</div><i class="ln"></i><div class="nm">'+E(s.n)+'</div><div class="ne" dir="ltr">'+E(s.ne||'')+'</div></div>'}).join('')+'</div>'+(se.length>sg.length?'<div class="g5-xseals">'+se.slice(sg.length).map(function(u){return '<img src="'+u+'" alt="">'}).join('')+'</div>':'')}
function gen52(c,ctx){var g=c.g52||build52(c),C=Object.assign({},COL0,(S.v51.inst&&S.v51.inst.colors)||{}),H=((S.v51.inst&&S.v51.inst.hdr)||HDR0).filter(function(h){return h.on!==0&&h.on!==false&&(h.ar||h.en)});
 if(ctx&&ctx.snap&&c.v51&&c.v51.look){C=Object.assign({},COL0,c.v51.look.colors||{});H=(c.v51.look.hdr||H).filter(function(h){return h.on!==0&&h.on!==false&&(h.ar||h.en)})}var LGT=logoT();
 var std=g.F?'الطالبة':'الطالب',mn=g.F?'مُنحت':'مُنح',vu='';try{vu=vlink(c.rec)}catch(e){}
 var nmAr=fitPx(c.name,'Amiri',430,30,18),nmEn=fitPx((g.nameEn||c.name).toUpperCase(),'"EB Garamond"',430,24,14),awA=fitPx('قد '+mn+' '+g.certAr,'Amiri',470,17.5,15),awE=Math.max(14,fitPx('has been awarded '+g.certEn,'"EB Garamond"',470,16,11));
 var gpE=Math.max(14,fitPx('with a cumulative GPA of '+(g.gpa||'')+' out of 5.00 ('+g.gw[1]+')','"EB Garamond"',470,15.5,11));
 /* ملاءمة تلقائية: كل سطر في عموده سطر واحد (تصغير متدرّج للخط عند الطول) فيبقى التوازي سطراً بسطر */
 var TX=function(h){var d=document.createElement('div');d.innerHTML=h;return d.textContent};
 var RW=[],CW=476,row=function(a,e,cls){RW.push([a,e,cls]);return ''};
 /* حجم موحَّد لكل الأسطر العادية في كل لغة (أصغر حجم يتسع له أطول سطر، بحد أدنى)، والاسم وعبارة الإشهاد بحجمهما */
 /* حجم بصري متساوٍ: الإنجليزي = العربي × KB، ويُوحَّد الحجم لكل الأسطر العادية بحيث يتسع أطول سطر في أيٍّ من اللغتين */
 var FA=V5.FA52||'"Noto Naskh Arabic"',FE='"EB Garamond"',KB=V5.KB52||0.95;
 var renderRows=function(){var fa=RW.map(function(r){var nm=r[2]==='nm',ld=r[2]==='lead';return [fitPx(TX(r[0]),nm?'Amiri':FA,CW,nm?32:ld?17.5:16.5,11.5),fitPx(TX(r[1]),FE,CW,nm?24:ld?17.5:16.5,11)]});
  var one=function(x,nm){var k=nm?0.75:KB,a=Math.min(x[0],x[1]/k);return [a,+(a*k).toFixed(2)]};
  var reg=fa.filter(function(x,i){return RW[i][2]!=='nm'&&RW[i][2]!=='lead'}).map(function(x){return one(x)}),ua=Math.max(12,Math.min.apply(null,reg.map(function(x){return x[0]}).concat([16.5])));
  return RW.map(function(r,i){var nm=r[2]==='nm',sp=nm||r[2]==='lead',z=sp?one(fa[i],nm):[ua,+(ua*KB).toFixed(2)];
   return '<div class="g5-r'+(r[2]?' '+r[2]:'')+'"><div class="a" style="font-size:'+z[0]+'px">'+r[0]+'</div><div class="e" dir="ltr" style="font-size:'+z[1]+'px">'+r[1]+'</div></div>'}).join('')};
 var DU=g.dur&&/ساعة|ساعات|ساعتان/.test(g.dur[0])?[g.dur[0].replace(/ في .*$/,''),g.dur[1].replace(/ over .*$/,'')]:null;
 var idL=g.pass?['رقم الجواز','Passport No.']:['رقم الهوية','ID No.'];
 var body=row('يشهد معهد التمهيد بأن '+std+':','At Tamhid Institute hereby certifies that the student:','lead')+
  row('<span>'+E(c.name)+'</span>','<span>'+E((g.nameEn||c.name).toUpperCase())+'</span>','nm')+
  row('الجنسية: '+E(g.nat||'—')+' — '+idL[0]+': '+BD(g.pid||'—'),'Nationality: '+E(g.natEn||'—')+' — '+idL[1]+': '+E(g.pid||'—'))+
  row('الرقم الأكاديمي: '+BD(c.sid||'—'),'Student ID: '+E(c.sid||'—'))+
  (g.colAr?row('الكلية: '+E(g.colAr),'College: '+E(g.colEn||g.colAr)):'')+
  row('قد '+mn+' '+E(g.certAr),'has been awarded '+E(g.certEn),'aw')+
  (DU?row(DU[0],E(DU[1])):'')+
  row('بمعدل تراكمي '+NB('( '+BD(g.gpa||'—')+' من 5.00 )')+' — '+E(g.gw[0]),'with a cumulative GPA of '+NB(E(g.gpa||'—')+' out of 5.00')+' ('+E(g.gw[1])+')')+
  row('والتقدير العام: <b>'+E(g.grAr)+'</b>'+(g.hAr?' '+E(g.hAr):''),'General grade: <b>'+E(g.grEn)+'</b>'+(g.hEn?', '+E(g.hEn):''))+
  (g.sem||g.gy?row((g.sem?'في الفصل الدراسي '+SEMA[g.sem]+' من ':'في ')+'العام الدراسي '+(g.hy?NB(BD(g.hy)+'هـ')+' ':'')+NB('('+BD(g.gy)+'م)'),(g.sem?'in the '+SEME[g.sem]+' Semester of ':'in ')+'the Academic Year '+(g.hy?NB(E(g.hy)+'\u00a0AH')+' ':'')+NB('('+E(g.gy)+'\u00a0AD)')):'')+
  (g.dec?row('بموجب قرار مجلس الشؤون التعليمية رقم '+NB('('+BD(g.dec)+')')+(g.ses?' في الجلسة رقم '+NB('('+BD(g.ses)+')'):'')+(g.decDate?' بتاريخ '+NB(BD(gdm(g.decDate))+'م'):''),'by Decision No. '+NB('('+E(g.dec)+')')+' of the Board of Educational Affairs'+(g.ses?', Session No. '+NB('('+E(g.ses)+')'):'')+(g.decDate?', dated '+NB(E(gdm(g.decDate))+'\u00a0AD'):'')):'')+
  row('تاريخ التخرج: '+dateAr(g.hg,gdm(g.gd)),'Graduation date: '+dateEn(g.hg,gdm(g.gd)));
 body=renderRows();
 var HW=330,HK=0.82,hz=H.map(function(h){var l1=h.id==='h-inst',a=fitPx(h.ar||'','Amiri',HW,l1?20:18,11),e=fitPx(h.en||'',FE,HW,l1?20*HK:18*HK,9);return {l1:l1,a:a,e:e}}),
  hA=Math.min.apply(null,hz.filter(function(x){return!x.l1}).map(function(x){return Math.min(x.a,x.e/HK)}).concat([18])),hL=Math.min.apply(null,hz.filter(function(x){return x.l1}).map(function(x){return Math.min(x.a,x.e/HK)}).concat([20]));
 var hsz=function(h,en){var l1=h.id==='h-inst',a=l1?hL:hA;return 'font-size:'+(en?+(a*HK).toFixed(2):a)+'px'};
 var SEAL=(c.v51&&c.v51.sv!=null)?!!c.v51.sv:sealOn(c.type);
 var hd='<div class="g5-hd"><div class="g5-ha">'+H.map(function(h){return '<div class="'+(h.id==='h-inst'?'l1':'')+'" style="'+hsz(h)+'">'+E(h.ar)+'</div>'}).join('')+'</div><div class="g5-hc"><div class="bs">بسم الله الرحمن الرحيم</div><img class="lg" src="'+LGT+'" alt=""><div class="ti">شهادة التخرج</div><div class="tie">Graduation Certificate</div></div><div class="g5-he" dir="ltr">'+H.map(function(h){return '<div class="'+(h.id==='h-inst'?'l1':'')+(h.id==='h-country'?' up':'')+'" style="'+hsz(h,1)+'">'+E(h.en)+'</div>'}).join('')+'</div></div>';
 var ft='<div class="g5-ft"><div class="g5-fa"><div class="no">رقم الشهادة: <b>'+BD(c.rec)+'</b></div><div class="au"><span>المدقق:</span><b>تدقيق إلكتروني</b></div><div class="dt">تاريخ الإصدار: '+dateAr(g.hi,gdm(g.di))+'</div></div><div class="g5-fc">'+sigBlock(ctx,!SEAL)+'</div><div class="g5-fe" dir="ltr"><div class="no">Certificate No.: <b>'+E(c.rec)+'</b></div><div class="qr"><img src="'+qr(vu||c.rec)+'" alt=""></div><div class="dt">Issue Date: '+NB(E(g.hi)+'\u00a0AH')+' – '+NB(E(gdm(g.di))+'\u00a0AD')+'</div></div></div>';
 var hi0=H.find(function(h){return h.id==='h-inst'})||HDR0[1],MT=String(hi0.en||'').toUpperCase()+' \u2726 '+(hi0.ar||'');
 var wmRow='<div>'+('<span>معهد التمهيد</span><span dir="ltr">AT TAMHID INSTITUTE</span>').repeat(3)+'</div>';
 var st='--g5bg1:'+C.bg1+';--g5bg2:'+C.bg2+';--g5wm:'+C.wm+';--g5tx:'+C.text+';--g5nv:'+C.navy+';--g5fr:'+C.frame+';background-image:url("'+patternSVG(C.pattern)+'"),radial-gradient(ellipse at center,'+C.bg1+' 0%,'+C.bg1+' 38%,'+C.bg2+' 100%)';
 return '<div class="g5" style="'+E(st)+'">'+(c.revoked?'<div class="g5-rvk">ملغاة · REVOKED</div>':'')+'<div class="g5-wmt" aria-hidden="true">'+wmRow.repeat(11)+'</div><img class="g5-wml" src="'+(window.LOGOM||LGT)+'" alt="">'+frameSVG(C,MT)+cornerSVG(C,1)+cornerSVG(C,2)+cornerSVG(C,3)+cornerSVG(C,4)+hd+'<div class="g5-dv t">'+divSVG(C,700)+'</div><div class="g5-bd">'+body+'</div><div class="g5-dv b">'+divSVG(C,700)+'</div>'+ft+
  '<div class="g5-nt"><span class="ar">أي كشط أو تعديل يلغي هذه الشهادة</span><span class="vl" dir="ltr">'+E(vu)+'</span><span class="en" dir="ltr">Any addition, alteration or erasure voids this certificate.</span></div></div>'}
V5.gen52=gen52;
var is52=function(c){return c&&(c.type==='dgrad'||c.type==='ggrad')&&(!c.v51||c.v51.tpl==='g52')};
V5.is52=is52;
function freeze52(c){if(is52(c)&&!c.g52){c.g52=build52(c)}if(is52(c)&&c.v51&&!c.v51.look)c.v51.look={colors:clone((S.v51.inst&&S.v51.inst.colors)||COL0),hdr:clone((S.v51.inst&&S.v51.inst.hdr)||HDR0)}}
V5.freeze52=freeze52;
var _snapNow=snapNow;
V5.snapLegacy=_snapNow;
snapNow=function(type,pid){var s=_snapNow(type,pid);if(type==='dgrad'||type==='ggrad'){s.tpl='g52';s.look={colors:clone((S.v51.inst&&S.v51.inst.colors)||COL0),hdr:clone((S.v51.inst&&S.v51.inst.hdr)||HDR0)}}return s};
V5.snapNow=snapNow;
GEN.dgrad=function(c,ctx){return is52(c)?gen52(c,ctx):null};
GEN.ggrad=function(c,ctx){return gen52(c,ctx)};
var DPI=300/96*(297/ (1123/96*25.4));
var FCSS=null;
async function fontCSS(){if(FCSS!=null)return FCSS;var out='',fam=/Amiri|Noto Naskh Arabic|EB Garamond|Scheherazade New/;
 try{var links=[].slice.call(document.querySelectorAll('link[rel=stylesheet]')).map(function(l){return l.href}).filter(function(u){return /fonts\.googleapis\.com/.test(u)});
  for(var i=0;i<links.length;i++){var r=await fetch(links[i]);if(!r.ok)continue;var css=await r.text(),blocks=css.match(/@font-face\s*{[^}]*}/g)||[];
   for(var j=0;j<blocks.length;j++){var bl=blocks[j];if(!fam.test(bl))continue;var m=/url\(([^)]+)\)/.exec(bl);if(!m)continue;try{var fr=await fetch(m[1].replace(/["']/g,''));if(!fr.ok)continue;var buf=await fr.arrayBuffer(),bin='',u8=new Uint8Array(buf);for(var k=0;k<u8.length;k+=32768)bin+=String.fromCharCode.apply(null,u8.subarray(k,k+32768));
     out+=bl.replace(m[0],'url(data:font/woff2;base64,'+btoa(bin)+')')+'\n'}catch(e){}}}}catch(e){}
 FCSS=out;return out}
var cssOf52=function(){return window.__styleTexts().filter(function(t){return /\.g5\b/.test(t)}).join('\n')};
async function inl158(el){var ims=[].slice.call(el.querySelectorAll('img'));await Promise.all(ims.map(async function(im){var u=im.getAttribute('src')||'';if(!u||/^data:/i.test(u))return;try{var r=await fetch(new URL(u,location.href).href,{cache:'force-cache'});if(!r.ok)return;var b=await r.blob();var d=await new Promise(function(ok,no){var f=new FileReader();f.onload=function(){ok(f.result)};f.onerror=no;f.readAsDataURL(b)});im.setAttribute('src',d);im.removeAttribute('srcset');im.removeAttribute('loading')}catch(e){}}));return el}
V5.inl158=inl158;
async function fo52(h){var t=document.createElement('template');t.innerHTML=h;var el=t.content.querySelector('.g5');if(!el)throw new Error('no g5');
 await inl158(el);var xs=new XMLSerializer().serializeToString(el),css=cssOf52()+'\n'+(await fontCSS()),W0=1123,H0=794,sc=3508/1123;
 var svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+Math.round(W0*sc)+'" height="'+Math.round(H0*sc)+'" viewBox="0 0 '+W0+' '+H0+'"><foreignObject x="0" y="0" width="'+W0+'" height="'+H0+'"><div xmlns="http://www.w3.org/1999/xhtml" style="width:'+W0+'px;height:'+H0+'px"><style><![CDATA['+css.replace(/<\/style/gi,'').replace(/\]\]>/g,']] >')+']]></style>'+xs+'</div></foreignObject></svg>';
 var im=new Image();await new Promise(function(ok,no){im.onload=ok;im.onerror=function(){no(new Error('svg image'))};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
 try{await im.decode()}catch(e){}var cv=document.createElement('canvas');cv.width=3508;cv.height=2480;var x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.drawImage(im,0,0,cv.width,cv.height);cv.toDataURL('image/png').length;return cv}
V5.fo52=fo52;
var FCSSALL=null;
async function fontCSSAll(){var m='';if(window.__tmhExport){await window.__font170();m=await window.__tmhExport()}return m+'\n'+(await fontCSSAll0())}
async function fontCSSAll0(){if(FCSSALL!=null)return FCSSALL;var keep=FCSS;FCSS=null;var fam0=null;try{FCSSALL=await (async function(){var out='';var links=[].slice.call(document.querySelectorAll('link[rel=stylesheet]')).map(function(l){return l.href}).filter(function(u){return /fonts\.googleapis\.com/.test(u)});
 for(var i=0;i<links.length;i++){try{var r=await fetch(links[i]);if(!r.ok)continue;var css=await r.text(),bl=css.match(/@font-face\s*{[^}]*}/g)||[];for(var j=0;j<bl.length;j++){var m=/url\(([^)]+)\)/.exec(bl[j]);if(!m)continue;try{var fr=await fetch(m[1].replace(/["']/g,''));if(!fr.ok)continue;var u8=new Uint8Array(await fr.arrayBuffer()),bin='';for(var k=0;k<u8.length;k+=32768)bin+=String.fromCharCode.apply(null,u8.subarray(k,k+32768));out+=bl[j].replace(m[0],'url(data:font/woff2;base64,'+btoa(bin)+')')+'\n'}catch(e){}}}catch(e){}}return out})()}catch(e){FCSSALL=''}FCSS=keep;return FCSSALL}
async function foEl(el,W0,H0,css,outW){await inl158(el);var xs=new XMLSerializer().serializeToString(el),sc=outW/W0;
 var svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+Math.round(W0*sc)+'" height="'+Math.round(H0*sc)+'" viewBox="0 0 '+W0+' '+H0+'"><foreignObject x="0" y="0" width="'+W0+'" height="'+H0+'"><div xmlns="http://www.w3.org/1999/xhtml" class="tmw" data-d14="1" style="width:'+W0+'px;height:'+H0+'px;position:relative;direction:rtl"><style><![CDATA['+css.replace(/<\/style/gi,'').replace(/\]\]>/g,']] >')+']]></style>'+xs+'</div></foreignObject></svg>';
 var im=new Image();await new Promise(function(ok,no){im.onload=ok;im.onerror=function(){no(new Error('svg image'))};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});try{await im.decode()}catch(e){}
 var cv=document.createElement('canvas');cv.width=Math.round(W0*sc);cv.height=Math.round(H0*sc);var x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.drawImage(im,0,0,cv.width,cv.height);cv.toDataURL('image/jpeg',.5).length;return cv}
var allCss=function(){return window.__styleTexts().join('\n')};
async function pages14(h){var w=document.createElement('div');w.style.cssText='position:fixed;left:-4000px;top:0';w.innerHTML=h;document.body.appendChild(w);try{await document.fonts.ready;var P=[].slice.call(w.querySelectorAll('.tmp'));var css=allCss()+'\n'+(await fontCSSAll());var out=[];
 for(var i=0;i<P.length;i++){var r=P[i].getBoundingClientRect();out.push(await foEl(P[i],Math.round(r.width)||794,Math.round(r.height)||1123,css,2480))}return out}finally{w.remove()}}
async function pdf14(h){var cs=await pages14(h);if(!cs.length)throw new Error('no pages');var J=window.jspdf.jsPDF,d=new J({orientation:'portrait',unit:'mm',format:'a4',compress:true});cs.forEach(function(cv,i){if(i)d.addPage('a4','portrait');d.addImage(cv.toDataURL('image/jpeg',.95),'JPEG',0,0,210,297)});return d.output('blob')}
async function img14(h,f){var cs=await pages14(h),W1=cs[0].width,H1=cs.reduce(function(a,c){return a+c.height},0),cv=document.createElement('canvas');cv.width=W1;cv.height=H1;var x=cv.getContext('2d'),y=0;cs.forEach(function(c){x.drawImage(c,0,y);y+=c.height});return await new Promise(function(r){cv.toBlob(r,f==='jpg'?'image/jpeg':'image/png',.95)})}
V5.pdf14=pdf14;
V5.fontCSSAll52=fontCSSAll;
V5.allCss52=allCss;
W.__foCanvas=async function(el,o){o=o||{};var sc=+o.scale||1;try{await document.fonts.ready}catch(e){}if(W.__font170){try{await W.__font170()}catch(e){}}
 var r=el.getBoundingClientRect(),W0=Math.ceil(el.offsetWidth||r.width),H0=Math.ceil(el.offsetHeight||r.height);if(!W0||!H0)throw new Error('fo size');
 await inl158(el);var css=allCss()+'\n'+(await fontCSSAll())+'\n[data-fo172]{margin:0!important}';
 var q=function(v){return String(v).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')},op='',cl='';
 for(var a=el.parentElement;a&&a!==document.body&&a!==document.documentElement;a=a.parentElement){var at='';
  [].slice.call(a.attributes).forEach(function(x){if(/^(class|id|dir|lang|data-[\w-]+)$/.test(x.name))at+=' '+x.name+'="'+q(x.value)+'"';else if(x.name==='style'){var v=(x.value.match(/--[\w-]+\s*:[^;]+/g)||[]).join(';');if(v)at+=' style="'+q(v)+'"'}});
  op='<div'+at+'>'+op;cl+='</div>'}
 el.setAttribute('data-fo172','1');var xs;try{xs=new XMLSerializer().serializeToString(el)}finally{el.removeAttribute('data-fo172')}
 var dir=getComputedStyle(el).direction||'rtl',oW=Math.round(W0*sc),oH=Math.round(H0*sc);
 var svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+oW+'" height="'+oH+'" viewBox="0 0 '+W0+' '+H0+'"><foreignObject x="0" y="0" width="'+W0+'" height="'+H0+'"><div xmlns="http://www.w3.org/1999/xhtml" style="width:'+W0+'px;height:'+H0+'px;position:relative;direction:'+dir+';margin:0;padding:0"><style><![CDATA['+css.replace(/<\/style/gi,'').replace(/\]\]>/g,']] >')+']]></style>'+op+xs+cl+'</div></foreignObject></svg>';
 var im=new Image();await new Promise(function(ok,no){im.onload=ok;im.onerror=function(){no(new Error('fo svg'))};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});try{await im.decode()}catch(e){}
 var cv=document.createElement('canvas');cv.width=oW;cv.height=oH;var x=cv.getContext('2d');if(o.backgroundColor!==null){x.fillStyle=o.backgroundColor||'#fff';x.fillRect(0,0,oW,oH)}x.drawImage(im,0,0,oW,oH);
 x.getImageData(0,0,1,1);return cv};
async function canvas52(h){try{return await fo52(h)}catch(e){console.warn('v52 foreignObject → html2canvas',e)}return await h2c52(h)}
async function h2c52(h){var w=document.createElement('div');w.style.cssText='position:fixed;left:-4000px;top:0';w.innerHTML=h;document.body.appendChild(w);
 try{await document.fonts.ready;var el=w.querySelector('.g5')||w.firstElementChild;var ims=[].slice.call(el.querySelectorAll('img')).filter(function(i){return /^data:image\/svg/.test(i.getAttribute('src')||'')});for(var q=0;q<ims.length;q++){try{var I=await loadIm(ims[q].src),c2=document.createElement('canvas');c2.width=(I.naturalWidth||300)*3;c2.height=(I.naturalHeight||300)*3;c2.getContext('2d').drawImage(I,0,0,c2.width,c2.height);ims[q].src=c2.toDataURL('image/png')}catch(e){}}return await html2canvas(el,{scale:3508/1123,backgroundColor:'#ffffff',useCORS:true,logging:false})}finally{w.remove()}}
async function pdf52(h){var cv=await canvas52(h),J=window.jspdf.jsPDF,d=new J({orientation:'landscape',unit:'mm',format:'a4',compress:true});d.setProperties({title:'Graduation Certificate',creator:'At Tamhid v52'});d.addImage(cv.toDataURL('image/jpeg',.95),'JPEG',0,0,297,210);return d.output('blob')}
V5.pdf52=pdf52;
V5.canvas52=canvas52;
var _dl=W.dl;
W.dl=async function(f){if(typeof cur==='string'&&/data-d14/.test(cur)&&!/class="g5[" ]/.test(cur)&&f!=='svg'){try{var b14=f==='pdf'?await pdf14(cur):await img14(cur,f);await fsave(curN+'.'+f,b14);return}catch(e){console.warn('v52 d14 → html2canvas',e)}}if(typeof cur==='string'&&/class="g5[" ]/.test(cur)&&f!=='svg'){try{var b;if(f==='pdf')b=await pdf52(cur);else{var cv=await canvas52(cur);b=await new Promise(function(r){cv.toBlob(r,f==='jpg'?'image/jpeg':'image/png',.95)})}await fsave(curN+'.'+f,b)}catch(e){if(!e||e.code!=='declined')toast(L('تعذر التنزيل: ','Download failed: ')+((e&&e.message)||e))}return}return _dl.apply(this,arguments)};
var _mk=W.mkBlob;
if(typeof _mk==='function')W.mkBlob=async function(h,f){if(/data-d14/.test(h||'')&&!/class="g5[" ]/.test(h||'')&&f!=='svg'){try{return f==='pdf'?await pdf14(h):await img14(h,f)}catch(e){console.warn('v52 d14 batch → html2canvas',e)}}if(/class="g5[" ]/.test(h||'')&&f!=='svg'){if(f==='pdf')return pdf52(h);var cv=await canvas52(h);return await new Promise(function(r){cv.toBlob(r,f==='jpg'?'image/jpeg':'image/png',.95)})}return _mk.apply(this,arguments)};
V5.print52=function(){if(typeof cur!=='string'||!/class="g5[" ]/.test(cur))return;var css=window.__styleTexts().filter(function(t){return /\.g5|@font-face/.test(t)}).join('\n'),
 fl=[].slice.call(document.querySelectorAll('link[rel=stylesheet]')).map(function(l){return '<link rel="stylesheet" href="'+l.href+'">'}).join(''),w=window.open('','_blank');if(!w){toast(L('اسمح بالنوافذ المنبثقة للطباعة','Allow pop-ups to print'));return}
 w.document.write('<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>'+E(curN)+'</title>'+fl+'<base href="'+location.href.split('#')[0].replace(/[^\/]*$/,'')+'">'+'<style>'+css+'@page{size:A4 landscape;margin:0}html,body{margin:0;padding:0;background:#fff}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}.g5{zoom:1;transform:none;margin:0;page-break-after:avoid}</style></head><body>'+cur+'<script>Promise.all([document.fonts.ready].concat([].slice.call(document.images).map(function(i){return i.complete?0:new Promise(function(r){i.onload=i.onerror=r})}))).then(function(){setTimeout(function(){print()},600)})<\/script>
<script id="v411">/* v411: طلب تعديل المقرر وطلب تعديل الجدول من بوابة عضو هيئة التدريس، واعتماد الإدارة المركزية */
(function(){var W=window;
function esc(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var DAYS=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];
function central(){return typeof me!=='undefined'&&me&&me.r==='admin'&&!me.unit&&!(W.V51&&V51.imp64)}
function reqs(){S.facReq411=S.facReq411||[];return S.facReq411}
function allCourses(){var o=[];(S.programs||[]).forEach(function(p){(p.courses||[]).forEach(function(c){o.push(c)})});return o}
function courseById(id){return allCourses().find(function(c){return String(c.id)===String(id)})}
function sched(c){if(!c)return'—';var sl=(c.slots&&c.slots[0])||c;return (DAYS[+sl.day]||'—')+' '+(sl.from||'—')+(sl.to?' – '+sl.to:'')+' بتوقيت مكة'}
function myFac(){if(typeof me==='undefined'||!me||me.r!=='faculty')return null;return (S.faculty||[]).find(function(x){return String(x.id)===String(me.id)})}
W.fac411Course=function(f){var fac=myFac();if(!fac)return false;var cur=f.elements.cur.value,want=f.elements.want.value,note=f.elements.note.value.trim();
 if(!want||want===cur){toast('اختر مقرراً مختلفاً عن الحالي');return false}
 reqs().unshift({id:'FR'+Date.now().toString(36).toUpperCase(),type:'course',fid:fac.id,fname:fac.name,cur:cur,curName:(courseById(cur)||{}).name||cur,want:want,wantName:(courseById(want)||{}).name||want,note:note,status:'pending',at:new Date().toISOString()});
 save();toast('رُفع طلب تعديل المقرر إلى الإدارة المركزية');go();return false};
W.fac411Sched=function(f){var fac=myFac();if(!fac)return false;var cid=f.elements.cid.value,c=courseById(cid);
 var day=+f.elements.day.value,from=f.elements.from.value,to=f.elements.to.value,note=f.elements.note.value.trim();
 if(!from||!to||to<=from){toast('حدّد وقتاً صحيحاً: النهاية بعد البداية');return false}
 reqs().unshift({id:'FR'+Date.now().toString(36).toUpperCase(),type:'schedule',fid:fac.id,fname:fac.name,cid:cid,cname:c?c.name:cid,cur:sched(c),day:day,from:from,to:to,want:DAYS[day]+' '+from+' – '+to+' بتوقيت مكة',note:note,status:'pending',at:new Date().toISOString()});
 save();toast('رُفع طلب تعديل الجدول إلى الإدارة المركزية');go();return false};
function panel(){var fac=myFac();if(!fac)return'';
 var mine=(fac.teach||[]).map(courseById).filter(Boolean),all=allCourses();
 var curOpts=mine.map(function(c){return'<option value="'+esc(c.id)+'">'+esc((c.code?c.code+' — ':'')+c.name)+'</option>'}).join('');
 var allOpts=all.map(function(c){return'<option value="'+esc(c.id)+'">'+esc((c.code?c.code+' — ':'')+c.name)+'</option>'}).join('');
 var first=mine[0];
 var my=reqs().filter(function(r){return String(r.fid)===String(fac.id)});
 return '<div class="box" id="fac411"><h3>طلب تعديل المقرر</h3>'
 +'<form class="v51g" onsubmit="return fac411Course(this)"><label>المقرر الحالي<select name="cur" required>'+curOpts+'</select></label>'
 +'<label>المقرر الذي أريده<select name="want" required><option value="">اختر من جميع المقررات…</option>'+allOpts+'</select></label>'
 +'<label>سبب الطلب (اختياري)<input name="note"></label><div><button class="btn">رفع طلب تعديل المقرر</button></div></form>'
 +'<h3>طلب تعديل الجدول</h3>'
 +'<form class="v51g" onsubmit="return fac411Sched(this)"><label>المقرر<select name="cid" required onchange="fac411Cur(this)">'+curOpts+'</select></label>'
 +'<label>الجدول الحالي<input id="fac411cur" readonly value="'+esc(sched(first))+'"></label>'
 +'<label>اليوم الذي أريده<select name="day" required>'+DAYS.map(function(d,i){return'<option value="'+i+'">'+d+'</option>'}).join('')+'</select></label>'
 +'<label>من الساعة (مكة)<input name="from" type="time" required></label><label>إلى الساعة (مكة)<input name="to" type="time" required></label>'
 +'<label>سبب الطلب (اختياري)<input name="note"></label><div><button class="btn">رفع طلب تعديل الجدول</button></div></form>'
 +(my.length?'<h4>طلباتي</h4>'+my.map(function(r){return'<p>'+(r.type==='course'?'تعديل مقرر: '+esc(r.curName)+' ← '+esc(r.wantName):'تعديل جدول '+esc(r.cname)+': '+esc(r.cur)+' ← '+esc(r.want))+' · <span class="tag">'+(r.status==='approved'?'معتمد':r.status==='rejected'?'مرفوض':'قيد المراجعة')+'</span></p>'}).join(''):'')
 +'</div>'}
W.fac411Cur=function(sel){var el=document.getElementById('fac411cur');if(el)el.value=sched(courseById(sel.value))};
function inject(){try{if(location.hash.indexOf('#/fp')!==0)return;var app=document.getElementById('app');if(!app||document.getElementById('fac411'))return;var h=panel();if(h)app.insertAdjacentHTML('beforeend',h)}catch(e){}}
try{new MutationObserver(inject).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
window.addEventListener('hashchange',function(){setTimeout(inject,80)});setInterval(inject,1200);
W.fac411Decide=function(id,ok){if(!central())return;var r=reqs().find(function(x){return x.id===id});if(!r||r.status!=='pending')return;
 if(ok){var fac=(S.faculty||[]).find(function(x){return String(x.id)===String(r.fid)});
  if(r.type==='course'){if(fac){fac.teach=(fac.teach||[]).map(function(x){return String(x)===String(r.cur)?(isNaN(+r.want)?r.want:+r.want):x});if(fac.teach.indexOf(isNaN(+r.want)?r.want:+r.want)<0)fac.teach.push(isNaN(+r.want)?r.want:+r.want);if(fac.appt64)fac.appt64.course=r.wantName}}
  else{var c=courseById(r.cid);if(c){c.slots=[{day:r.day,from:r.from,to:r.to}];c.day=r.day;c.from=r.from;c.to=r.to}}
  r.status='approved'}else r.status='rejected';
 r.decAt=new Date().toISOString();try{audit4(ok?'اعتماد طلب تعديل عضو هيئة تدريس':'رفض طلب تعديل عضو هيئة تدريس',r.fname,(r.type==='course'?r.curName+' ← '+r.wantName:r.cname+' ← '+r.want))}catch(e){}
 save();toast(ok?'اعتُمد الطلب وطُبّق التعديل':'رُفض الطلب');go()};
function tab(){if(!central())return '<div class="msg er">للإدارة المركزية فقط.</div>';var L=reqs();
 if(!L.length)return '<div class="box"><h3>طلبات تعديل المقرر والجدول</h3><p class="mu">لا طلبات بعد. يرفعها عضو هيئة التدريس من بوابته.</p></div>';
 return '<div class="box"><h3>طلبات تعديل المقرر والجدول</h3><p class="mu">اعتماد الطلب يطبّق التعديل مباشرة في مقرر الأستاذ أو جدول المقرر.</p>'
 +L.map(function(r){return '<div class="box"><b>'+esc(r.fname)+'</b> ('+esc(r.fid)+') — '+(r.type==='course'?'طلب تعديل مقرر: '+esc(r.curName)+' ← <b>'+esc(r.wantName)+'</b>':'طلب تعديل جدول '+esc(r.cname)+': '+esc(r.cur)+' ← <b>'+esc(r.want)+'</b>')
 +(r.note?'<br><small>السبب: '+esc(r.note)+'</small>':'')+'<br><small>'+esc(String(r.at).slice(0,10))+'</small> · <span class="tag">'+(r.status==='approved'?'معتمد':r.status==='rejected'?'مرفوض':'قيد المراجعة')+'</span>'
 +(r.status==='pending'?'<p><button class="btn" onclick="fac411Decide(\''+r.id+'\',1)">اعتماد وتطبيق</button> <button class="btn d" onclick="fac411Decide(\''+r.id+'\',0)">رفض</button></p>':'')+'</div>'}).join('')+'</div>'}
try{var C=W.V51&&W.V51.core;if(C&&C.V51TABS&&!C.V51TABS.some(function(x){return x[0]==='v411f'})){
 C.V51TABS.push(['v411f','طلبات تعديل المقرر والجدول','Course & Schedule Requests',tab]);
 if(C.TABLBL){C.TABLBL['طلبات تعديل المقرر والجدول']='v411f';C.TABLBL['Course & Schedule Requests']='v411f'}
 if(C.SVC_ADMIN&&!C.SVC_ADMIN.some(function(x){return x[0]==='v411f'}))C.SVC_ADMIN.push(['v411f','طلبات تعديل المقرر والجدول','Course & Schedule Requests'])}}catch(e){console.error('v411',e)}
})();
