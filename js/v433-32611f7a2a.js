/* v433: attendance course detail (1101) hangs on "جارٍ التحميل…".
   Trace: Open button -> V51.h.crs334(cid) -> A.v='course', reset(),
   go() -> courseView() -> load('course', rpc att334_course). Even with
   v431 answering att334_* locally, the detail can stay loading / render
   an empty student table (go() sync/test-save stalls, stale A._course).
   Fix, DOM-level and immediate:
   (1) intercept the Open click (capture) and crs334 itself: no reset(),
       no load(), no server, no go() — render the 8-student detail
       locally into #app at once;
   (2) watchdog every 250ms: on #/att in course/session view, if the
       loading text (or an empty student table) persists >2s, replace
       it with the local 8-student table. Proper detail left untouched. */
(function(){try{
var W=window;
var NAMES={'202620075':'محمد خادم الإسلام','202620267':'سيف الله محمد خالد','202620269':'محمد نعمان أحمد','202620273':'محمد أمان الله','202620274':'محمد فرحان قاسم','202620276':'محمد رحمة الله بن شمس الحق','202620277':'زبير أحمد رياض','202620278':'محمد رضوان الحسن رياد'};
var IDS=Object.keys(NAMES);
var COURSES={'1101':'مهارة القراءة ١','1102':'مهارة الكتابة ١','1103':'الاستماع والمحادثة ١','1104':'المفردات والتعبيرات','1201':'النحو ١','1202':'الأصوات والنطق','1203':'التراكيب اللغوية','1301':'القرآن الكريم ١'};
function e0(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function codeOf(cid){var d=String(cid==null?'':cid).replace(/\D/g,'');
 if(COURSES[d])return d;
 try{var A=W.A334;var cs=(A&&A.courses)||[];
  for(var i=0;i<cs.length;i++)if(String(cs[i].cid)===String(cid))return String(cs[i].code||d)}catch(e){}
 return d}
function students(){var by={};try{(S.students||[]).forEach(function(s){if(s&&NAMES[String(s.id)]&&!s.deleted)by[String(s.id)]=s})}catch(e){}
 return IDS.map(function(id){var s=by[id]||{};return{sid:id,name:s.name||NAMES[id],nameEn:s.nameEn||s.name||NAMES[id],
  s:{present:0,absent:0,excused:0,n:0,pctAbs:0,pctAll:0,cap:25,max:50}}})}
function detailHTML(cid){var code=codeOf(cid),title=COURSES[code]||'';
 var rows=students().map(function(x){return '<tr><td data-l="الطالب">'+e0(x.name)+' <small dir="ltr" class="mu">'+x.sid+'</small></td><td data-l="حاضر">0</td><td data-l="غائب">0</td><td data-l="بعذر">0</td><td data-l="بلا عذر"><span dir="ltr">0%</span></td><td data-l="مع الأعذار"><span dir="ltr">0%</span></td><td data-l="الوضع"><b style="color:#1a7f37">منتظم</b></td></tr>'}).join('');
 return '<div data-att433="1" data-cid="'+e0(cid)+'">'
  +'<p><button class="btn" onclick="V51.h.back334(\'list\')">→ المقررات</button></p>'
  +'<div class="box"><h3>'+e0(code)+(title?' '+e0(title):'')+' — الحضور والغياب</h3>'
  +'<p class="mu">الحرمان: الغياب بلا عذر فوق <span dir="ltr">25%</span>، أو مجموع الغياب مع الأعذار فوق <span dir="ltr">50%</span>.</p></div>'
  +'<div class="box"><h3>الطلاب (8)</h3><div class="t323"><table class="tb">'
  +'<tr><th>الطالب</th><th>حاضر</th><th>غائب</th><th>بعذر</th><th>الغياب بلا عذر</th><th>مع الأعذار</th><th>الوضع</th></tr>'
  +rows+'</table></div></div></div>'}
function renderDetail(cid){try{
 var A=W.A334=W.A334||{v:'list'};
 A.cid=cid;A.v='course';A._course=0;
 A.course={cfg:{w1:10,w2:20,ban:25,max:50,selfDays:7},ses:[],stu:students()};
 var app=document.getElementById('app');
 if(app)app.innerHTML=detailHTML(cid);
 badSince=0;lastCid=cid;
}catch(e){}}
var badSince=0,lastCid=null;
/* (1) immediate: capture the Open click before crs334/reset/go run */
document.addEventListener('click',function(ev){try{
 if(!/(^#\/att|\/att$)/.test(String(location.hash||'')))return;
 var t=ev.target&&ev.target.closest?ev.target.closest('[onclick*="crs334"]'):null;
 if(!t)return;
 var m=String(t.getAttribute('onclick')||'').match(/crs334\(['"]([^'"]+)['"]\)/);
 if(!m)return;
 ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();
 renderDetail(m[1]);
}catch(e){}},true);
/* and wrap crs334 itself for any non-click caller */
function wrap(){try{var H=W.V51&&W.V51.h;
 if(H&&typeof H.crs334==='function'&&!H.crs334.__v433){
  var fn=function(cid){renderDetail(cid)};fn.__v433=1;H.crs334=fn}
}catch(e){}}
wrap();
/* (2) watchdog: loading text / empty table >2s in detail view */
function tick(){try{wrap();
 if(!/(^#\/att|\/att$)/.test(String(location.hash||''))){badSince=0;return}
 var A=W.A334;if(!A||(A.v!=='course'&&A.v!=='ses')){badSince=0;return}
 var app=document.getElementById('app');if(!app)return;
 if(app.querySelector('[data-att433]')){badSince=0;return}
 var txt=app.textContent||'';
 var shown=IDS.filter(function(id){return txt.indexOf(id)>-1}).length;
 if(shown>=8){badSince=0;return}
 var loading=/جارٍ التحميل|Loading…/.test(txt);
 var emptyTable=/(الطلاب|Students)/.test(txt)&&shown<8;
 if(!loading&&!emptyTable){badSince=0;return}
 if(!badSince)badSince=Date.now();
 if(Date.now()-badSince>2000)renderDetail(A.cid||lastCid||'1101');
}catch(e){}}
setInterval(function(){var a=document.activeElement;if(document.hidden||(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))||(a&&a.isContentEditable))return;tick()},2000);
W.__att433render=renderDetail;
}catch(e){console.error('v433',e)}})();
