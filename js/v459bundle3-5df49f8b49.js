/* v69 (الأداء): مكتبات التصدير (PDF والصور وExcel) تُحمَّل بعد عرض الصفحة لا قبلها؛ أي استدعاء مبكر ينتظرها تلقائياً أو يطلب إعادة المحاولة */
(function(){var U={h2c:'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',pdf:'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',xls:'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'},P={},ok={};
 function load(k){if(P[k])return P[k];P[k]=new Promise(function(res,rej){var s=document.createElement('script');s.src=U[k];s.async=true;s.onload=function(){ok[k]=1;if(k==='h2c'){try{H0.real=window.html2canvas;window.html2canvas=H0;window.__logoGuard&&window.__logoGuard.wrap&&window.__logoGuard.wrap()}catch(e){}}res()};s.onerror=function(){P[k]=null;rej(new Error('lib '+k))};document.head.appendChild(s)});return P[k]}
 function msg(){var en=document.documentElement.lang==='en';try{toast(en?'Preparing the export tool… please try again in a moment.':'جارٍ تجهيز أداة التنزيل… أعد المحاولة بعد لحظة.')}catch(e){}}
 /* v172: كل تنزيل يمرّ أولاً برسم المتصفح الأصلي (SVG) بالخطوط المضمَّنة — يحفظ الخط واتصال الحروف العربية كما على الشاشة؛ html2canvas احتياط فقط */
 var H0=function(el,o){var self=this,old=function(){return Promise.all([load('h2c'),load('pdf')]).then(function(){return H0.real.call(self,el,o)})};
  if(window.__foCanvas&&!(o&&o.__h2c))return window.__foCanvas(el,o).catch(function(e){console.warn('v172 fo → html2canvas',e);return old()});return old()};
 window.html2canvas=H0;
 var stub=function(k,name){return new Proxy({},{get:function(t,p){if(p==='__lazy69')return 1;if(p===Symbol.toPrimitive||p==='then')return undefined;load(k);msg();throw new Error(name+' loading')}})};
 window.jspdf=stub('pdf','jsPDF');window.XLSX=stub('xls','XLSX');
 window.libs69={load:load,ready:function(){return Promise.all([load('h2c'),load('pdf'),load('xls')])},ok:ok};
 var pre=function(){setTimeout(function(){load('h2c').then(function(){return load('pdf')}).then(function(){return load('xls')}).catch(function(){})},400)};
 /* v251: التحميل المسبق لمن له جلسة أو فتح بوابة فقط */
 var d9=0,PT=/^#\/(admin|fp|student|training|ft|graduates|idn|staff|unit)/,chk=function(){if(d9)return;var k=0;try{for(var i=0;i<localStorage.length;i++)if(/^sb-.*-auth-token$/.test(localStorage.key(i)))k=1}catch(e){}if(k||PT.test(location.hash)){d9=1;pre()}};
 var go=function(){chk();addEventListener('hashchange',chk);setInterval(chk,15000)};
 if(document.readyState==='complete')go();else window.addEventListener('load',go)})();
