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
var ON=function(){return W.__g8v304===1||W.__g8v304===true||(X.cfg304&&X.cfg304.on)};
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
 P+'.g8-ha{right:110px!important;width:330px!important;text-align:center!important}'+P+'.g8-he{left:110px!important;width:330px!important;text-align:center!important}'+P+'.g8-hc{top:32px!important}'+P+'.g8-hc .g6-bs{margin-bottom:4px!important}'+P+'.g8-hc .g8-lg{height:54px!important;width:auto!important;margin:0 0 8px!important}'+P+'.g8-hc .ti{font:700 33px/1.55 "Aref Ruqaa",serif!important;letter-spacing:0!important;word-spacing:6px!important;margin:0!important;white-space:nowrap}'+P+'.g8-hc .tie{margin-top:9px!important}'+P+'.i-top{display:none!important}'+P+'.i-wm.i-wm304,'+P+'.i-wm.i-wm304 *{color:rgba(11,31,74,.03)!important;-webkit-text-fill-color:rgba(11,31,74,.03)!important}'+P+'.g8-ha>div{font-size:27px!important;line-height:40px!important}'+P+'.g8-ha>div:first-child{font-size:36px!important}'+P+'.g8-he>div{font-size:14.5px!important;line-height:40px!important;letter-spacing:.3px}'+P+'.g8-he>div:first-child{font-size:19px!important;letter-spacing:.8px}'+P+'.ftb4 .fm.m{display:none!important}';
function head(h){
 return h.replace(/(<div class="g8-he"[^>]*>)<div>([^<]*)<\/div><div>([^<]*)<\/div><div>Admission &amp;<\/div><div>Registration Department<\/div>/,'$1<div>$2</div><div>$3</div><div>Admission &amp; Registration Department</div>')}
function bump(h){
 return h.replace(/(<div class="g8-r[ae](?: [a-z]+)?" style="top:[\d.]+px;font-size:)([\d.]+)px/g,function(m,a,n){n=+n;if(n>=24)return m;return a+(n+1.5).toFixed(1)+'px'})}

/* v306: شريط زخرفي هندسي رسمي بلون الشهادة نفسه بدل القبة */
function top306(){var W0=1123,H0=794,N='#0B1F4A',D=W.__g8dec304||(X.cfg304&&X.cfg304.dec)||'a';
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
 return '<div class="i-top306" style="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none"><svg width="100%" height="100%" viewBox="0 0 '+W0+' '+H0+'" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">'+o+'</svg></div>'}
function fix(h,c){if(typeof h!=='string')return h;
 if(/^(dgrad|gtr)$/.test(c&&c.type||''))h=noMail(h);
 if(!ON()||!c||c.type!=='dgrad'||h.indexOf('g8x')<0)return h;
 h=head(bump(h)).replace('class="i-wm"','class="i-wm i-wm304"').replace('<div class="i-top"',top306()+'<div class="i-top"');
 var CL=W.__g8col304||(X.cfg304&&X.cfg304.col)||'a',CC='';
 if(CL==='a')CC=P+'.g8-in,'+P+'.g8-in *:not(img):not(svg):not(path),'+P+'.x-vu,'+P+'.x-vu *,'+P+'.g8-ha,'+P+'.g8-ha *,'+P+'.g8-he,'+P+'.g8-he *,'+P+'.g8-hc .ti,'+P+'.g8-hc .tie{color:#0B1F4A!important;-webkit-text-fill-color:#0B1F4A!important}';
 if(CL==='b')CC=P+'.g8-in,'+P+'.g8-in *:not(img):not(svg):not(path),'+P+'.x-vu,'+P+'.x-vu *{color:#1F4E9A!important;-webkit-text-fill-color:#1F4E9A!important}';
 return h.replace(/(<div class="g5 g8[^"]*")/,'<style data-css304>'+CSS+CC+'</style>$1')}
X.g8fix304=fix;
try{var _ch=W.certHTML||certHTML;if(typeof _ch==='function'&&!_ch.__v304){var f=function(c){var h=_ch.apply(this,arguments);try{h=fix(h,c)}catch(e){console.error('v304',e)}return h};
 for(var k in _ch)try{f[k]=_ch[k]}catch(e){}f.__v304=1;certHTML=f;try{W.certHTML=f}catch(e){}}}catch(e){console.error('v304 wrap',e)}
}catch(e){console.error('v304',e)}})();
