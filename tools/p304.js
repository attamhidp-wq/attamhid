/* =====================================================================
   v304 — شهادة التخرج والسجل الأكاديمي (نموذج للاعتماد):
   1) لا بريد إلكتروني في شهادة التخرج ولا في السجل الأكاديمي.
   2) تخفيف اسم المعهد المائي والشعار الخلفي ليظهر النص الأصلي واضحاً.
   3) تكبير النص الأصلي درجة ونصفاً.
   4) ترويسة متناسقة: ثلاثة أسطر بالعربية مقابل ثلاثة بالإنجليزية بالمقاس والتباعد نفسيهما.
   يعمل على المعاينة فقط حتى الاعتماد (W.__g8v304=1)، ثم يصبح الافتراضي. لا بيانات شخصية.
   ===================================================================== */
(function(){try{
var W=window,X=W.V51;if(!X)return;
/* v307: اعتُمد التصميم الجديد لشهادة التخرج (إطار مزدوج بنجوم الزوايا) */
var ON=function(){return W.__g8v304!==0};
/* v323: ملاءمة كل وثيقة لعرض الشاشة في المعاينة (الجوال خصوصاً): يُقاس العرض الحقيقي للصفحة لا الغلاف */
(function(){function fit(){var pv=document.getElementById('pvw');if(!pv||!pv.firstElementChild)return;pv.style.setProperty('--z',1);var nat=0;[].forEach.call(pv.children,function(c){if(/^(STYLE|SCRIPT|LINK)$/.test(c.tagName))return;nat=Math.max(nat,c.offsetWidth||0);var cl=function(e){var o=getComputedStyle(e).overflowX;return o==='hidden'||o==='clip'};if(cl(c))return;[].forEach.call(c.children,function(g){if(getComputedStyle(g).position==='absolute')return;nat=Math.max(nat,g.offsetWidth||0);if(cl(g))return;[].forEach.call(g.children,function(h){if(getComputedStyle(h).position!=='absolute')nat=Math.max(nat,h.offsetWidth||0)})})});var ps=getComputedStyle(pv),pd=(parseFloat(ps.paddingLeft)||0)+(parseFloat(ps.paddingRight)||0);var cw=pv.clientWidth-4;if(nat>0&&cw>0){var z=Math.min(1,cw/nat);pv.style.setProperty('--z',z)}}
W.fit323=fit;try{var st323=document.createElement('style');st323.textContent='#v36sum{overflow-x:auto;-webkit-overflow-scrolling:touch}#v36sum table{min-width:560px}#mod .box table{max-width:none}@media(max-width:640px){#mod{padding:8px}#v36sum td,#v36sum th{white-space:nowrap;font-size:13px}}';document.head.appendChild(st323)}catch(e){}var mo=null;function hook(){var pv=document.getElementById('pvw');if(!pv||pv.__f323)return!!pv;pv.__f323=1;mo=new MutationObserver(function(){fit();setTimeout(fit,250);setTimeout(fit,900)});mo.observe(pv,{childList:true});return true}
if(!hook()){var t=setInterval(function(){if(hook())clearInterval(t)},500);setTimeout(function(){clearInterval(t)},30000)}
window.addEventListener('resize',fit);try{document.fonts&&document.fonts.ready.then(fit)}catch(e){}})();

/* v316: توازن ترويسة الخطابات — عمودان متساويان حول الشعار، والعربي والإنجليزي بالارتفاع والتباعد نفسيهما */
try{if(!document.getElementById('css316')){var st316=document.createElement('style');st316.id='css316';st316.textContent=
'.tmp.l287>div[style*="top:56px"][style*="space-between"]{display:grid!important;grid-template-columns:1fr auto 1fr;column-gap:14px;align-items:center}'+
'.tmp.l287>div[style*="top:56px"][style*="space-between"]>img{height:50px!important;justify-self:center}'+
'.tmp.l287>div[style*="top:56px"][style*="space-between"]>div{min-width:0!important;width:auto!important;white-space:nowrap;text-align:center!important}'+
'.tmp.l287>div[style*="top:56px"][style*="space-between"]>div:first-child{font-size:17px!important;line-height:25px!important}'+
'.tmp.l287>div[style*="top:56px"][style*="space-between"]>div:first-child b{font-size:20px!important;line-height:25px}'+
'.tmp.l287>div[style*="top:56px"][style*="space-between"]>div:last-child{font-size:13px!important;line-height:25px!important}'+
'.tmp.l287>div[style*="top:56px"][style*="space-between"]>div:last-child b{font-size:16px!important;line-height:25px}'+
'.l59 .l59-ha,.l59 .l59-he{width:250px!important;text-align:center!important;line-height:25px!important;font-weight:400!important;top:48px!important}'+
'.l59 .l59-ha{font-size:17px!important}.l59 .l59-he{font-size:13px!important}'+
'.l59 .l59-ha>div:first-child{font-size:20px;font-weight:700}.l59 .l59-he>div:first-child{font-size:16px;font-weight:700}';
document.head.appendChild(st316)}}catch(e){}

/* v315: مدة تكليف مكتوبة نصاً (للتجديد) تتقدّم على الحساب الآلي */
(function t314(n){try{var d=X.dur274;if(typeof d==='function'){if(!d.__t314){var nd=function(a){if(a&&a.termAr)return[String(a.termAr),String(a.termEn||'')];return d.apply(this,arguments)};nd.__t314=1;X.dur274=nd}return}}catch(e){}if(n<100)setTimeout(function(){t314(n+1)},300)})(0);

var MAIL=/[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}/g;
var URLX=/(https?:\/\/)?(www\.)?attamhid\.com[^\s<]*/gi;
function noMail(h){
 /* v306: لا رابط ولا بريد في شهادة التخرج والسجل الأكاديمي */
 h=h.split(/(<[^>]+>)/).map(function(p){return p.charAt(0)==='<'?p:p.replace(URLX,'')}).join('').replace(/<b[^>]*>\s*<\/b>/g,'').replace(/<a[^>]+href="https?:\/\/[^"]*attamhid[^"]*"[^>]*>\s*<\/a>/gi,'');
 h=h.replace(/<a[^>]+href="mailto:[^"]*"[^>]*>[\s\S]*?<\/a>/gi,'');
 return h.split(/(<[^>]+>)/).map(function(p){return p.charAt(0)==='<'?p:p.replace(MAIL,'')}).join('')}
var P='.g5.g8.g8x.g8x ';
var CSS=P+'.x-wm{opacity:.045!important}'+P+'.i-wm.i-wm304{opacity:1!important;filter:none!important;mix-blend-mode:normal!important;animation:none!important}'+P+'.i-wm.i-wm304,'+P+'.i-wm.i-wm304 *{color:rgba(31,45,61,.075)!important;text-shadow:none!important;-webkit-text-stroke:0!important}'+P+'.x-wm2,'+P+'.g8-wmt{display:none!important}'+
 P+'.x-lg{opacity:.12!important}'+P+'.g8-wml{opacity:.05!important}'+P+'.x-md{opacity:.45!important}'+
 P+'.g8-ha,'+P+'.g8-he{top:28px!important;line-height:36px!important}'+
 P+'.g8-ha>div{font-size:22px!important;line-height:36px!important}'+P+'.g8-ha>div:first-child{font-size:28px!important;font-weight:700!important}'+
 P+'.g8-he>div{font-size:17px!important;line-height:36px!important;white-space:nowrap;font-family:Tinos,\'Times New Roman\',serif!important;font-weight:700!important}'+P+'.g8-he>div:first-child{font-size:22px!important;letter-spacing:.3px}'+
 P+'.g8-ha{right:110px!important;width:330px!important;text-align:center!important}'+P+'.g8-he{left:110px!important;width:330px!important;text-align:center!important}'+P+'.g8-hc{top:32px!important}'+P+'.g8-hc .g6-bs{margin-bottom:4px!important}'+P+'.g8-hc .g8-lg{height:54px!important;width:auto!important;margin:0 0 8px!important}'+P+'.g8-hc .ti{font:700 33px/1.55 "Aref Ruqaa",serif!important;letter-spacing:0!important;word-spacing:6px!important;margin:0!important;white-space:nowrap}'+P+'.g8-hc .tie{margin-top:9px!important}'+P+'.i-top{display:none!important}'+P+'.i-wm.i-wm304,'+P+'.i-wm.i-wm304 *{color:rgba(11,31,74,.03)!important;-webkit-text-fill-color:rgba(11,31,74,.03)!important}'+P+'.g8-ha>div{font-size:27px!important;line-height:40px!important}'+P+'.g8-ha>div:first-child{font-size:36px!important}'+P+'.g8-he>div{font-size:14.5px!important;line-height:40px!important;letter-spacing:.3px}'+P+'.g8-he>div:first-child{font-size:19px!important;letter-spacing:.8px}'+P+'.ad307{font-family:Amiri,serif!important;font-weight:700!important;font-size:1.1em;letter-spacing:.06em;font-feature-settings:"tnum"}'+P+'.ftb4 .fm.m{display:none!important}';
function head(h){
 return h.replace(/(<div class="g8-he"[^>]*>)<div>([^<]*)<\/div><div>([^<]*)<\/div><div>Admission &amp;<\/div><div>Registration Department<\/div>/,'$1<div>$2</div><div>$3</div><div>Admission and Registration Department</div>')}
function bump(h){
 return h.replace(/(<div class="g8-r[ae](?: [a-z]+)?" style="top:[\d.]+px;font-size:)([\d.]+)px/g,function(m,a,n){n=+n;if(n>=24)return m;return a+(n+1.5).toFixed(1)+'px'})}

/* v306: شريط زخرفي هندسي رسمي بلون الشهادة نفسه بدل القبة */
function top306(){var W0=1123,H0=794,N='#0B1F4A',D=W.__g8dec304||(X.cfg304&&X.cfg304.dec)||'g';
 function st(cx,cy,r,op){var p=[];for(var i=0;i<16;i++){var a=Math.PI/8*i-Math.PI/2,R=i%2?r*.62:r;p.push((cx+R*Math.cos(a)).toFixed(2)+','+(cy+R*Math.sin(a)).toFixed(2))}return '<polygon points="'+p.join(' ')+'" fill="#eef1f6" stroke="'+N+'" stroke-opacity="'+(op||.5)+'" stroke-width=".8"/>'}
 function dm(cx,cy,h,vert){return vert?'<path d="M'+cx+','+(cy-5)+'L'+(cx+4)+','+cy+'L'+cx+','+(cy+5)+'L'+(cx-4)+','+cy+'Z" fill="'+N+'" fill-opacity=".28"/>':'<path d="M'+(cx-5)+','+cy+'L'+cx+','+(cy-4)+'L'+(cx+5)+','+cy+'L'+cx+','+(cy+4)+'Z" fill="'+N+'" fill-opacity=".28"/>'}
 function ln(x,y,w,h,op){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+N+'" opacity="'+op+'"/>'}
 var o='';
 if(D==='a'){var y=14,s=26,r=6.5;var b=ln(0,0,W0,3,.9)+ln(0,5,W0,.8,.55);for(var x=s/2;x<W0;x+=s)b+=st(x,y,r)+dm(x+s/2,y);b+=ln(0,y+9,W0,.8,.55)+ln(0,y+11.5,W0,.5,.3);
  o=b+'<g transform="translate(0,'+H0+') scale(1,-1)">'+b+'</g>'}
 if(D==='b'){var i1=16,i2=22;o=ln(0,0,W0,H0,0).replace('opacity="0"','opacity="0"')+
  '<rect x="'+i1+'" y="'+i1+'" width="'+(W0-2*i1)+'" height="'+(H0-2*i1)+'" fill="none" stroke="'+N+'" stroke-opacity=".85" stroke-width="2.2"/>'+
  '<rect x="'+i2+'" y="'+i2+'" width="'+(W0-2*i2)+'" height="'+(H0-2*i2)+'" fill="none" stroke="'+N+'" stroke-opacity=".45" stroke-width=".7"/>';
  [[i1,i1],[W0-i1,i1],[i1,H0-i1],[W0-i1,H0-i1]].forEach(function(c){o+=st(c[0],c[1],15,.75)+st(c[0],c[1],8.5,.55)+'<circle cx="'+c[0]+'" cy="'+c[1]+'" r="2" fill="'+N+'" fill-opacity=".6"/>'});
  [[W0/2,i1],[W0/2,H0-i1]].forEach(function(c){o+=dm(c[0]-14,c[1])+st(c[0],c[1],7,.6)+dm(c[0]+14,c[1])})}
 if(D==='c'){var s2=26,cx1=22,cx2=W0-22;function col(cx){var g=ln(cx-12,0,.8,H0,.55)+ln(cx+11.2,0,.8,H0,.55)+ln(cx-15,0,.5,H0,.3)+ln(cx+14.5,0,.5,H0,.3);for(var yy=s2/2;yy<H0;yy+=s2)g+=st(cx,yy,6.5)+dm(cx,yy+s2/2,0,1);return g}
  o=col(cx1)+col(cx2)+ln(0,0,W0,3,.9)+ln(0,H0-3,W0,3,.9)}

 if(D==='d'){var a=18,bw=14,c=a+bw/2;o+='<rect x="'+a+'" y="'+a+'" width="'+(W0-2*a)+'" height="'+(H0-2*a)+'" fill="none" stroke="'+N+'" stroke-opacity=".8" stroke-width="1.4"/><rect x="'+(a+bw)+'" y="'+(a+bw)+'" width="'+(W0-2*a-2*bw)+'" height="'+(H0-2*a-2*bw)+'" fill="none" stroke="'+N+'" stroke-opacity=".8" stroke-width="1.4"/>';
  for(var k=0;k<4;k++){var ph=k*Math.PI/2,t='',b='',l='',rr='';
   for(var x=a;x<=W0-a;x+=2){var dy=5.2*Math.sin(x/7+ph);t+=(x==a?'M':'L')+x+','+(c+dy).toFixed(2);b+=(x==a?'M':'L')+x+','+(H0-c-dy).toFixed(2)}
   for(var yy=a;yy<=H0-a;yy+=2){var dx=5.2*Math.sin(yy/7+ph);l+=(yy==a?'M':'L')+(c+dx).toFixed(2)+','+yy;rr+=(yy==a?'M':'L')+(W0-c-dx).toFixed(2)+','+yy}
   o+='<path d="'+t+b+l+rr+'" fill="none" stroke="'+N+'" stroke-opacity=".42" stroke-width=".55"/>'}
  [[c,c],[W0-c,c],[c,H0-c],[W0-c,H0-c]].forEach(function(q){o+='<rect x="'+(q[0]-bw/2)+'" y="'+(q[1]-bw/2)+'" width="'+bw+'" height="'+bw+'" fill="#eef1f6" stroke="'+N+'" stroke-opacity=".8" stroke-width="1"/>'+st(q[0],q[1],5.5,.7)})}
 if(D==='e'){o+='<rect x="12" y="12" width="'+(W0-24)+'" height="'+(H0-24)+'" fill="none" stroke="'+N+'" stroke-opacity=".7" stroke-width="1"/>';
  function rose(cx,cy){var g='';[[96,.16],[78,.22],[60,.3],[42,.4],[24,.5]].forEach(function(v,i){var p=[];for(var j=0;j<32;j++){var an=Math.PI/16*j,R=j%2?v[0]*.8:v[0];p.push((cx+R*Math.cos(an)).toFixed(1)+','+(cy+R*Math.sin(an)).toFixed(1))}g+='<polygon points="'+p.join(' ')+'" fill="none" stroke="'+N+'" stroke-opacity="'+v[1]+'" stroke-width=".8"/>'});
   for(var j=0;j<16;j++){var an=Math.PI/8*j;g+='<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+100*Math.cos(an)).toFixed(1)+'" y2="'+(cy+100*Math.sin(an)).toFixed(1)+'" stroke="'+N+'" stroke-opacity=".1" stroke-width=".6"/>'}return g}
  o+='<clipPath id="cp306"><rect x="12" y="12" width="'+(W0-24)+'" height="'+(H0-24)+'"/></clipPath><g clip-path="url(#cp306)">'+rose(12,12)+rose(W0-12,12)+rose(12,H0-12)+rose(W0-12,H0-12)+'</g>'}
 if(D==='f'){var a2=16,a3=30,m=(a2+a3)/2;o+='<rect x="'+a2+'" y="'+a2+'" width="'+(W0-2*a2)+'" height="'+(H0-2*a2)+'" fill="none" stroke="'+N+'" stroke-opacity=".85" stroke-width="1.6"/><rect x="'+a3+'" y="'+a3+'" width="'+(W0-2*a3)+'" height="'+(H0-2*a3)+'" fill="none" stroke="'+N+'" stroke-opacity=".85" stroke-width="1"/>';
  var cs='';for(var x=m;x<=W0-m;x+=8){cs+='<circle cx="'+x+'" cy="'+m+'" r="5"/><circle cx="'+x+'" cy="'+(H0-m)+'" r="5"/>'}for(var yy=m+8;yy<H0-m;yy+=8){cs+='<circle cx="'+m+'" cy="'+yy+'" r="5"/><circle cx="'+(W0-m)+'" cy="'+yy+'" r="5"/>'}
  o+='<g fill="none" stroke="'+N+'" stroke-opacity=".38" stroke-width=".6">'+cs+'</g>';
  [[m,m],[W0-m,m],[m,H0-m],[W0-m,H0-m],[W0/2,m],[W0/2,H0-m]].forEach(function(q,i){o+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+(i<4?12:10)+'" fill="#eef1f6" stroke="'+N+'" stroke-opacity=".8" stroke-width="1"/>'+st(q[0],q[1],i<4?9:7.5,.7)})}

 function rose2(cx,cy,R0,k){var g='';[1,.81,.62,.43,.25].forEach(function(f,i){var v=R0*f,op=[.16,.22,.3,.4,.5][i]*(k||1),p=[];for(var j=0;j<32;j++){var an=Math.PI/16*j,R=j%2?v*.8:v;p.push((cx+R*Math.cos(an)).toFixed(1)+','+(cy+R*Math.sin(an)).toFixed(1))}g+='<polygon points="'+p.join(' ')+'" fill="none" stroke="'+N+'" stroke-opacity="'+op.toFixed(2)+'" stroke-width=".8"/>'});
  for(var j=0;j<16;j++){var an=Math.PI/8*j;g+='<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+R0*1.04*Math.cos(an)).toFixed(1)+'" y2="'+(cy+R0*1.04*Math.sin(an)).toFixed(1)+'" stroke="'+N+'" stroke-opacity="'+(.1*(k||1)).toFixed(2)+'" stroke-width=".6"/>'}return g}
 if(D==='g'){o+=rose2(0,0,120,.45)+rose2(W0,0,120,.45)+rose2(0,H0,120,.45)+rose2(W0,H0,120,.45)}
 if(D==='h'){o+=rose2(0,0,90,.9)+rose2(W0,0,90,.9)+rose2(0,H0,90,.9)+rose2(W0,H0,90,.9)+rose2(0,H0/2,70,.7)+rose2(W0,H0/2,70,.7)}
 if(D==='i'){function fan(cx,cy,sx,sy){var g='';for(var n=1;n<=7;n++){var d=n*17;g+='<path d="M'+cx+','+(cy+sy*d)+'L'+(cx+sx*d)+','+cy+'" stroke="'+N+'" stroke-opacity="'+(0.5-n*0.05).toFixed(2)+'" stroke-width="'+(n%2?1:.6)+'" fill="none"/>'}
   for(var n=1;n<=6;n++){var d=n*17+8.5;g+=st(cx+sx*d/2,cy+sy*d/2,3.2,.55)}
   g+='<path d="M'+cx+','+(cy+sy*150)+'L'+cx+','+cy+'L'+(cx+sx*150)+','+cy+'" stroke="'+N+'" stroke-opacity=".7" stroke-width="3" fill="none"/>';return g}
  o+=fan(0,0,1,1)+fan(W0,0,-1,1)+fan(0,H0,1,-1)+fan(W0,H0,-1,-1)}
 return '<div class="i-top306" style="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none"><svg width="100%" height="100%" viewBox="0 0 '+W0+' '+H0+'" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">'+o+'</svg></div>'}

/* v307: أرقام عربية في النص العربي، وإنجليزية في الإنجليزي */
function arDigits(h){try{var d=document.createElement('div');d.innerHTML=h;var AR=/[؀-ۿ]/,LA=/[A-Za-z]/,M='٠١٢٣٤٥٦٧٨٩';
 var w=document.createTreeWalker(d,NodeFilter.SHOW_TEXT,null),n,L=[];while(n=w.nextNode())L.push(n);
 L.forEach(function(t){if(!/[0-9]/.test(t.nodeValue))return;var p=t.parentNode;if(!p||/^(STYLE|SCRIPT)$/.test(p.nodeName))return;var b=p.closest?p.closest('p,td,th,li,div'):p;var tx=(b||p).textContent||'';if(AR.test(tx)&&!LA.test(tx)){var v=t.nodeValue.replace(/(^|[^0-9.])([0-9]+)\s*ساعة(?![\u0621-\u064A])/g,function(m,a,n){n=+n;return a+(n===1?'ساعة واحدة':n===2?'ساعتان':(n>=3&&n<=10?n+' ساعات':n+' ساعة'))}),fr=document.createDocumentFragment(),last=0;v.replace(/[0-9][0-9\/.\-]*[0-9]|[0-9]/g,function(tok,i){if(i>last)fr.appendChild(document.createTextNode(v.slice(last,i)));var sp=document.createElement('span');sp.className='ad307';sp.textContent=tok.replace(/([0-9])\.([0-9])/g,'$1\u066B$2').replace(/[0-9]/g,function(x){return M[+x]});fr.appendChild(sp);last=i+tok.length;return tok});if(last<v.length)fr.appendChild(document.createTextNode(v.slice(last)));p.replaceChild(fr,t)}});
 return d.innerHTML}catch(e){return h}}

/* v311: تسميات الجهات الموحّدة، وملف الإدارة المركزية أولاً في «صورة مع التحية»، وإطار محدد لرمز التحقق */
var NAMES311=[[/إدارة القبول والتسجيل|عمادة القبول والتسجيل/g,'قسم القبول والتسجيل'],[/إدارة شؤون أعضاء هيئة التدريس/g,'قسم شؤون أعضاء هيئة التدريس'],[/إدارة شؤون الموظفين/g,'قسم شؤون الموظفين'],[/إدارة شؤون الطلاب/g,'قسم شؤون الطلاب'],
 [/Admission\s*(?:&amp;|&|and)\s*Registration(?:\s+Department)?/g,'Admission and Registration Department'],[/Student Affairs(?:\s+Department)?/g,'Student Affairs Department']];
function names311(h){return h.split(/(<[^>]+>)/).map(function(p){if(p.charAt(0)==='<')return p;NAMES311.forEach(function(r){p=p.replace(r[0],r[1])});return p}).join('')}
function noLine311(h){return h.replace(/border-top:1px dashed #9aa4b1;\s*/g,'')}
function cc311(h){h=h.replace(/(صورة مع التحية إلى\s*:?\s*<\/b>\s*<br\s*\/?>)(?!\s*- ملف الإدارة المركزية)/g,'$1- ملف الإدارة المركزية.<br>');return h.replace(/(- ملف الإدارة المركزية\.<br\s*\/?>)(?!\s*- ملف الإدارة العامة)/g,'$1- ملف الإدارة العامة.<br>')}
var BOX='display:inline-flex;align-items:center;gap:10px;border:0;padding:0;background:none;vertical-align:middle;flex:none';
function qr311(h,c){if(h.indexOf('مسح الرمز')<0)return h;try{var d=document.createElement('div');d.innerHTML=h;
 if(c&&c.type==='dgrad'){var q=d.querySelector('img.g8-qr');if(q&&!q.closest('.qrbox311')){var b=document.createElement('div');b.className='qrbox311';b.setAttribute('style',BOX+';margin-top:4px');q.parentNode.insertBefore(b,q);q.setAttribute('style','display:block;width:52px;height:52px;border:0;margin:0;padding:0');b.appendChild(q);var s=document.createElement('div');s.setAttribute('style','font:700 10.5px/1.45 Tinos,serif;text-align:center');s.innerHTML='<div style="font-family:Amiri,serif;font-size:12px">للتحقق امسح الرمز</div><div>Scan to verify</div>';b.appendChild(s);var v=d.querySelector('.x-vu');if(v)v.style.display='none'}return d.innerHTML}
 [].slice.call(d.querySelectorAll('b,strong')).forEach(function(b){var t=(b.textContent||'').trim();if(!/^للتحقق/.test(t)||t.indexOf('مسح الرمز')<0||b.closest('.qrbox311'))return;var tb=b.parentElement,row=tb&&tb.parentElement;if(!row)return;var img=null,k=tb.previousElementSibling;while(k){if(k.tagName==='IMG'){img=k;break}k=k.previousElementSibling}if(!img)return;
  var box=document.createElement('div');box.className='qrbox311';box.setAttribute('style',BOX);row.insertBefore(box,img);box.appendChild(img);var cap=document.createElement('div');cap.setAttribute('style','font-size:12.5px;line-height:1.5;font-weight:700');cap.appendChild(b);box.appendChild(cap);
  var f=tb.firstChild;while(f&&(f.nodeType===3&&!f.nodeValue.trim()||f.nodeName==='BR')){var nx=f.nextSibling;tb.removeChild(f);f=nx}if(!tb.textContent.trim())tb.parentNode.removeChild(tb)});
 return d.innerHTML}catch(e){return h}}
function noSeal311(h,c){if(c&&c.type==='appt'){h=h.replace(/<img[^>]*right:-52px;top:-18px;width:88px[^>]*>/g,'');h=h.replace('position:absolute;top:842px;right:64px;','position:absolute;top:812px;right:64px;').replace(/(top:812px;right:64px;[^"]*?)line-height:1\.7/,'$1line-height:1.5')}return h}

/* v311: النموذج الجديد لشهادة الخبرة وخطاب التوصية لأعضاء هيئة التدريس والإداريين (معاينة حتى الاعتماد: W.__exp311=1) */
function exp311(c){try{
 var esc=function(x){return String(x==null?'':x).replace(/[&<>"]/g,function(ch){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]})};
 var id=String(c.uid||''),L1=[].concat(S.faculty||[],(S.v51&&S.v51.members)||[]),o=L1.find(function(x){return String(x.id)===id})||{};
 var STF=/^2/.test(id),a=Object.assign({},o.adm||{},o.appt64||{},c.ap64||{});
 var F=(X.sex303?X.sex303(c):'')==='f',w=function(m,f){return F?f:m};
 var nm=c.name||o.name||'',ne=c.nameEn||o.nameEn||'';
 var rank=a.rank||a.title||o.title||c.pTitle||o.role||'',dept=a.dept||a.unitAr||o.unitAr||'الإدارة المركزية';
 var st=c.from||a.start||o.start||'',to=c.to||(window.makkahToday?makkahToday():(new Date(Date.now())).toISOString().slice(0,10));
 var dmy=function(d){var m=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(d||''));return m?m[3]+'/'+m[2]+'/'+m[1]:''};
 var hij=function(d){try{return new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'2-digit',month:'2-digit',year:'numeric'}).format(new Date(d)).replace(/\s*AH/,'').replace(/(\d+)\/(\d+)\/(\d+)/,function(_,mm,dd,yy){return dd+'/'+mm+'/'+yy})}catch(e){return ''}};
 var mons=0;try{var A=new Date(st),B=new Date(to);mons=(B.getFullYear()-A.getFullYear())*12+(B.getMonth()-A.getMonth());if(B.getDate()<A.getDate())mons--}catch(e){}
 var yy=Math.floor(mons/12),mm=mons%12,dur=(yy?(yy===1?'سنة واحدة':yy===2?'سنتان':yy<=10?yy+' سنوات':yy+' سنة'):'')+(yy&&mm?' و':'')+(mm?(mm===1?'شهر واحد':mm===2?'شهران':mm<=10?mm+' أشهر':mm+' شهراً'):'');
 var duties=String(a.duties||'').split(/\n+/).map(function(x){return x.trim()}).filter(Boolean);
 var AB=['أ','ب','ج','د','هـ','و','ز','ح','ط','ي'];
 var REC=c.type==='frec'||c.type==='rec'||c.k311==='rec';
 var lg='';try{lg=LOGO}catch(e){}
 var sg=(c.v51&&c.v51.sg&&c.v51.sg[0])||{n:'أ. المفتي منير الإسلام بن معيذ الدين',t:'رئيس المعهد'};
 var sig='';try{var IO=X.imgOf||(window.__c51&&__c51.imgOf);sig=IO&&sg.img?IO(sg.img):''}catch(e){}if(!sig)sig='img/sig-f4f02376.webp';
 var ver='';try{ver=X.qrV64?X.qrV64(c.rec):'https://attamhid.com/?v='+encodeURIComponent(c.rec)}catch(e){}
 var QV='';try{QV=qr(ver)}catch(e){}
 var Ar="font-family:Amiri,'Traditional Arabic',serif",En="font-family:Tinos,'Times New Roman',serif",NV='#14284B';
 var unit=STF?'قسم شؤون الموظفين':'قسم شؤون أعضاء هيئة التدريس',unitE=STF?'Staff Affairs Department':'Faculty Affairs Department';
 var AD=function(x){return String(x).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]})};var row=function(k,v,full){return v?'<div style="'+(full?'grid-column:1 / -1;':'')+'padding:3px 10px;border-bottom:1px solid #e3e8ef;line-height:1.7"><b style="color:'+NV+';display:inline-block;min-width:96px">'+k+'</b>: '+v+'</div>':''};
 var T=REC?'خطاب توصية':'شهادة خبرة',TE=REC?'Letter of Recommendation':'Experience Certificate';
 var intro=REC?'يسرّ معهد التمهيد أن يوصي ب'+w('المكرم','المكرمة')+'/ <b>'+esc(nm)+'</b>، '+w('الذي يعمل','التي تعمل')+' لدى المعهد في وظيفة <b>'+esc(rank)+'</b> ب'+esc(dept)+' منذ '+dmy(st)+'م، وقد عرفناه'+w('','ا')+' خلال هذه المدة':'يشهد معهد التمهيد بأن '+w('المكرم','المكرمة')+'/ <b>'+esc(nm)+'</b> '+w('يعمل','تعمل')+' لدى المعهد في وظيفة <b>'+esc(rank)+'</b> ب'+esc(dept)+'، '+(a.type==='perm'||a.perm?'تعييناً رسمياً دائماً، ':'')+'وذلك منذ '+dmy(st)+'م وحتى تاريخه'+(dur?'، بمدة خدمة قدرها '+dur:'')+'.';
 var mid=REC?' مثالاً في '+w('أداء الأمانة','أداء الأمانة')+' والانضباط والإتقان، وحسن التعامل مع الزملاء والطلاب، والإسهام الفاعل في تطوير العمل. ونوصي به'+w('','ا')+' لدى أي جهة علمية أو مهنية، واثقين من أن'+w('ه','ها')+' سيكون'+w('','ت')+' إضافة قيّمة لها.':''+w('وقد اضطلع','وقد اضطلعت')+' خلال مدة عمل'+w('ه','ها')+' بالمهام الآتية:';
 var h='<div class="tmw" data-d14="1" data-l287="1" data-exp311="1"><div class="tmp d14 l287" style="background:#fff;position:relative;width:794px;height:1122px;overflow:hidden">'+
 (lg?'<img src="'+lg+'" alt="" style="position:absolute;top:50%;left:50%;width:430px;transform:translate(-50%,-50%);opacity:.045">':'')+
 '<div style="position:absolute;top:0;right:0;left:0;height:6px;background:'+NV+'"></div><div style="position:absolute;top:8px;right:0;left:0;height:1px;background:'+NV+';opacity:.5"></div>'+
 '<div style="position:absolute;top:30px;right:0;left:0;text-align:center;'+Ar+';font-size:15px;color:'+NV+'">بسم الله الرحمن الرحيم</div>'+
 '<div style="position:absolute;top:56px;right:54px;left:54px;display:flex;align-items:center;justify-content:space-between">'+
  '<div style="text-align:center;'+Ar+';font-size:15px;line-height:1.6;color:'+NV+';min-width:230px"><b style="font-size:18px">معهد التمهيد</b><br>مجلس الشؤون التعليمية<br>'+unit+'</div>'+
  (lg?'<img src="'+lg+'" alt="" style="height:64px">':'')+
  '<div dir="ltr" style="text-align:center;'+En+';font-size:13px;line-height:1.6;color:'+NV+';min-width:230px"><b style="font-size:15px">At Tamhid Institute</b><br>Board of Educational Affairs<br>'+unitE+'</div></div>'+
 '<div style="position:absolute;top:150px;right:54px;left:54px;border-top:2.5px solid '+NV+'"></div><div style="position:absolute;top:155px;right:54px;left:54px;border-top:.8px solid '+NV+'"></div>'+
 '<div style="position:absolute;top:166px;left:58px;'+Ar+';font-size:14px;line-height:1.8;color:#111;direction:rtl">'+
  '<div><span style="display:inline-block;width:62px">الرقم</span>: <bdi dir="ltr">'+esc(c.rec)+'</bdi></div>'+
  '<div><span style="display:inline-block;width:62px">التاريخ</span>: <bdi dir="ltr">'+hij(c.date)+'</bdi>هـ الموافق <bdi dir="ltr">'+dmy(c.date)+'</bdi>م</div>'+
  '<div><span style="display:inline-block;width:62px">المرفقات</span>: بدون</div></div>'+
 '<div style="position:absolute;top:244px;right:64px;left:64px;'+Ar+';color:#111">'+
  '<p style="margin:0 0 10px;font-size:15.5px"><b>الموضوع:</b> '+T+' '+w('للمكرم','للمكرمة')+'/ '+esc(nm)+'</p>'+
  '<div style="text-align:center;margin:0 0 4px"><span style="display:inline-block;font-size:25px;font-weight:700;color:'+NV+';border-bottom:2px solid '+NV+';padding:0 22px 2px">'+T+'</span></div>'+
  '<div dir="ltr" style="text-align:center;'+En+';font-size:13px;color:'+NV+';margin:0 0 10px;letter-spacing:.5px">'+TE+'</div>'+
  '<p style="margin:0 0 6px;font-size:16px;font-weight:700">إلى من يهمه الأمر</p><p style="margin:0 0 8px;font-size:15.5px">السلام عليكم ورحمة الله وبركاته، وبعد:</p>'+
  '<div style="display:grid;grid-template-columns:1fr 1fr;font-size:14.5px;margin:0 0 10px;background:rgba(20,40,75,.03);border:1px solid #e3e8ef;border-radius:6px">'+row('الاسم',esc(nm)+(ne?' <span dir="ltr" style="'+En+';font-size:12.5px;color:#555">('+esc(ne)+')</span>':''),1)+row('الجنسية',esc(o.nat||''))+row('رقم الهوية',/[A-Za-z]/.test(o.pid||'')?esc(o.pid||''):AD(esc(o.pid||'')))+row(STF?'الرقم الوظيفي':'رقم العضوية',AD(esc(id)))+row('الوظيفة',esc(rank))+row('الجهة',esc(dept))+row('تاريخ المباشرة',dmy(st)?AD(dmy(st))+'م':'')+(REC?'':row('مدة الخدمة',AD(dur)))+row('نوع التعيين',a.type==='perm'||a.perm?'تعيين رسمي دائم':'')+'</div>'+
  '<p style="margin:0 0 6px;font-size:15.5px;line-height:1.95;text-align:justify">'+intro+(REC?mid:'')+'</p>'+
  (!REC&&duties.length?'<p style="margin:0 0 4px;font-size:15.5px">'+mid+'</p>'+duties.slice(0,6).map(function(x,k){return '<div style="font-size:14.5px;line-height:1.65;padding-right:20px">'+AB[k]+'- '+esc(x.replace(/[.،]+$/,''))+'.</div>'}).join(''):'')+
  '<p style="margin:8px 0 0;font-size:15.5px;line-height:1.95;text-align:justify">'+(REC?'':'وقد عُرف عن'+w('ه','ها')+' الانضباط والأمانة والإتقان وحسن التعامل. ')+'وقد أُعطي'+w('','ت')+' '+(REC?'هذا الخطاب':'هذه الشهادة')+' بناءً على طلب'+w('ه','ها')+' دون أدنى مسؤولية على المعهد.</p>'+
  '<p style="margin:8px 0 0;font-size:15.5px;text-align:center">وتقبلوا خالص التحية والتقدير،،،</p></div>'+
 '<div style="position:absolute;top:868px;left:66px;width:280px;text-align:center;'+Ar+';color:#111"><div style="font-size:16px;font-weight:700">'+esc(sg.t||'رئيس المعهد')+'</div><div style="height:58px;margin:2px 0">'+(sig?'<img src="'+sig+'" alt="" style="height:54px;max-width:170px;object-fit:contain">':'')+'</div><div style="font-size:15.5px;font-weight:700">'+esc(sg.n||'')+'</div></div>'+
 '<div style="position:absolute;top:872px;right:64px;'+Ar+';font-size:12.5px;line-height:1.6;color:#333"><b>صورة مع التحية إلى:</b><br>- ملف الإدارة المركزية.<br>- '+unit+'.<br>- الملف الوظيفي.</div>'+
 '<div style="position:absolute;bottom:62px;right:54px;left:54px;display:flex;align-items:center;gap:12px;'+Ar+';font-size:12.5px;color:#222;padding-top:8px"><div class="qrbox311" style="'+BOX+'">'+(QV?'<img src="'+QV+'" alt="" style="width:54px;height:54px">':'')+'<div style="font-size:12.5px;line-height:1.5;font-weight:700">للتحقق يرجى مسح الرمز.</div></div></div>'+
 '<div style="position:absolute;bottom:50px;right:54px;left:54px;border-top:1.5px solid '+NV+'"></div><div style="position:absolute;bottom:24px;right:54px;left:54px;text-align:center;'+Ar+';font-size:11.5px;color:#333">دكا - بنغلاديش &nbsp;|&nbsp; <span dir="ltr">+8801822510180</span> &nbsp;|&nbsp; <b dir="ltr">attamhid.com</b></div>'+
 '<div style="position:absolute;bottom:0;right:0;left:0;height:6px;background:'+NV+'"></div>'+
 '</div></div>';return h}catch(e){console.error('exp311',e);return null}}
X.exp311=exp311;
function fix(h,c){if(typeof h!=='string')return h;
 if(c&&(c.type==='exp'||c.type==='frec'||(c.type==='rec'&&!c.sid&&/^[12]\d{7}$/.test(String(c.uid||''))))&&W.__exp311!==0){var hx=exp311(c);if(hx)h=hx}
 if(/^(dgrad|gtr)$/.test(c&&c.type||''))h=noMail(h);
 /* v314: فصل القبول المعدّل يُكتب كما قرّرته الإدارة في الخطاب */
 if(c&&c.type==='acc'&&c.adm314){h=h.split(/(<[^>]+>)/).map(function(p){return p.charAt(0)==='<'?p:p.replace(/الفصل الدراسي (?:الأول|الثاني|الثالث|الصيفي) من العام الدراسي [\d٠-٩]{4}\s*هـ\s*\([\d٠-٩]{4}\/[\d٠-٩]{4}\s*م\)/g,c.adm314)}).join('')}
 try{h=names311(h);h=noLine311(h);h=cc311(h);h=noSeal311(h,c);h=qr311(h,c)}catch(e){console.error('v311',e)}
 /* v309: أرقام عربية في النص العربي في كل الوثائق */
 if(c&&c.lang!=='en'&&!(c.type==='dgrad'&&ON()&&h.indexOf('g8x')>=0))h=arDigits(h);
 if(!ON()||!c||c.type!=='dgrad'||h.indexOf('g8x')<0)return h;
 h=head(bump(h)).replace('class="i-wm"','class="i-wm i-wm304"').replace('<div class="i-top"',top306()+'<div class="i-top"');
 var CL=W.__g8col304||(X.cfg304&&X.cfg304.col)||'a',CC='';
 if(CL==='a')CC=P+'.g8-in,'+P+'.g8-in *:not(img):not(svg):not(path),'+P+'.x-vu,'+P+'.x-vu *,'+P+'.g8-ha,'+P+'.g8-ha *,'+P+'.g8-he,'+P+'.g8-he *,'+P+'.r1,'+P+'.r1 *,'+P+'.r2,'+P+'.r2 *,'+P+'.r3,'+P+'.r3 *,'+P+'.r4,'+P+'.r4 *,'+P+'.r5,'+P+'.r5 *,'+P+'.t,'+P+'.t *,'+P+'.te,'+P+'.te *,'+P+'.nm,'+P+'.nm *,'+P+'.ne,'+P+'.ne *,'+P+'.ad307,'+P+'.ad307 *,'+P+'.g8-hc .ti,'+P+'.g8-hc .tie{color:#0B1F4A!important;-webkit-text-fill-color:#0B1F4A!important}';
 if(CL==='b')CC=P+'.g8-in,'+P+'.g8-in *:not(img):not(svg):not(path),'+P+'.x-vu,'+P+'.x-vu *{color:#1F4E9A!important;-webkit-text-fill-color:#1F4E9A!important}';
 h=arDigits(h).replace(/>ID\. ?(?=[0-9])/g,'>Academic No.: ');
 return h.replace(/(<div class="g5 g8[^"]*")/,'<style data-css304>'+CSS+CC+'</style>$1')}
X.g8fix304=fix;
/* v311: كل مستند يُعرض في نافذة المعاينة (ومنها نماذج بوابة الخريجين) يمر بالتوحيد نفسه */
try{var _sh=W.show||(typeof show==='function'?show:null);if(_sh&&!_sh.__v311){var sh2=function(h,n){try{if(typeof h==='string'&&h.length>200){h=names311(h);h=cc311(h);h=arDigits(h)}}catch(e){}return _sh.call(this,h,n)};sh2.__v311=1;try{show=sh2}catch(e){}W.show=sh2}}catch(e){}

try{var _ch=W.certHTML||certHTML;if(typeof _ch==='function'&&!_ch.__v304){var f=function(c){var h=_ch.apply(this,arguments);try{h=fix(h,c)}catch(e){console.error('v304',e)}return h};
 for(var k in _ch)try{f[k]=_ch[k]}catch(e){}f.__v304=1;certHTML=f;try{W.certHTML=f}catch(e){}}}catch(e){console.error('v304 wrap',e)}
}catch(e){console.error('v304',e)}})();
