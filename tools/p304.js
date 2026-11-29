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
 P+'.g8-ha{right:110px!important;width:330px!important;text-align:center!important}'+P+'.g8-he{left:110px!important;width:330px!important;text-align:center!important}'+P+'.g8-hc{top:22px!important}'+P+'.g8-hc .g6-bs{margin-bottom:4px!important}'+P+'.g8-hc .g8-lg{height:54px!important;width:auto!important;margin:0 0 8px!important}'+P+'.g8-hc .ti{font:700 33px/1.55 "Aref Ruqaa",serif!important;letter-spacing:0!important;word-spacing:6px!important;margin:0!important;white-space:nowrap}'+P+'.g8-hc .tie{margin-top:9px!important}'+P+'.i-top{display:none!important}'+P+'.i-wm.i-wm304,'+P+'.i-wm.i-wm304 *{color:rgba(11,31,74,.03)!important;-webkit-text-fill-color:rgba(11,31,74,.03)!important}'+P+'.g8-ha>div{font-size:27px!important;line-height:40px!important}'+P+'.g8-ha>div:first-child{font-size:36px!important}'+P+'.g8-he>div{font-size:14.5px!important;line-height:40px!important;letter-spacing:.3px}'+P+'.g8-he>div:first-child{font-size:19px!important;letter-spacing:.8px}'+P+'.ftb4 .fm.m{display:none!important}';
function head(h){
 return h.replace(/(<div class="g8-he"[^>]*>)<div>([^<]*)<\/div><div>([^<]*)<\/div><div>Admission &amp;<\/div><div>Registration Department<\/div>/,'$1<div>$2</div><div>$3</div><div>Admission &amp; Registration Department</div>')}
function bump(h){
 return h.replace(/(<div class="g8-r[ae](?: [a-z]+)?" style="top:[\d.]+px;font-size:)([\d.]+)px/g,function(m,a,n){n=+n;if(n>=24)return m;return a+(n+1.5).toFixed(1)+'px'})}

/* v306: إفريز أقواس رسمي بدل القبة القديمة */
function top306(){var W0=1123,H=112,N='#0B1F4A',G='#A8844C',o='';
 function arch(x,w,s,t,cl){var m=x+w/2;return 'M'+x+','+H+'V'+s+'C'+x+','+(s-w*.38)+' '+(m-w*.12)+','+(t+w*.18)+' '+m+','+t+'C'+(m+w*.12)+','+(t+w*.18)+' '+(x+w)+','+(s-w*.38)+' '+(x+w)+','+s+'V'+H}
 function star(cx,cy,r,f){return '<g transform="translate('+cx+','+cy+')"><rect x="'+(-r)+'" y="'+(-r)+'" width="'+(2*r)+'" height="'+(2*r)+'" fill="'+f+'"/><rect x="'+(-r)+'" y="'+(-r)+'" width="'+(2*r)+'" height="'+(2*r)+'" fill="'+f+'" transform="rotate(45)"/></g>'}
 var cw=300,cx0=(W0-cw)/2,w=50,L=[];
 for(var x=cx0-w;x>-w;x-=w)L.push(x);for(x=cx0+cw;x<W0;x+=w)L.push(x);
 o+='<defs><linearGradient id="a306" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>';
 o+='<rect x="0" y="0" width="'+W0+'" height="3" fill="'+N+'" opacity=".85"/><rect x="0" y="5" width="'+W0+'" height="1.2" fill="'+G+'"/>';
 L.forEach(function(x){o+='<path d="'+arch(x+3,w-6,30,10)+'" fill="url(#a306)" stroke="'+N+'" stroke-opacity=".3" stroke-width="1"/>'+
  '<path d="'+arch(x+8,w-16,32,17)+'" fill="none" stroke="'+G+'" stroke-opacity=".5" stroke-width=".7"/>'+star(x,30,2.6,G)});
 o+=star(cx0+cw,30,2.6,G);
 o+='<path d="'+arch(cx0+4,cw-8,70,9)+'" fill="url(#a306)" stroke="'+N+'" stroke-opacity=".34" stroke-width="1.2"/>'+
  '<path d="'+arch(cx0+11,cw-22,72,15)+'" fill="none" stroke="'+G+'" stroke-opacity=".55" stroke-width=".9"/>'+star(W0/2,9,3.6,G);
 return '<div class="i-top306" style="position:absolute;left:0;top:0;width:100%;height:'+H+'px;pointer-events:none;-webkit-mask-image:linear-gradient(180deg,#000 40%,transparent 92%);mask-image:linear-gradient(180deg,#000 40%,transparent 92%)"><svg width="100%" height="'+H+'" viewBox="0 0 '+W0+' '+H+'" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">'+o+'</svg></div>'}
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
