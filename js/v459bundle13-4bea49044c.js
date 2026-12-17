
/* v45: الظهور الفوري للنتيجة — التقييم والنشر والمعدل التراكمي في نفس لحظة «إنهاء وتسليم الاختبار» */
(()=>{try{
const _s=window.exSub||(typeof exSub!='undefined'?exSub:null);if(!_s)return;
const w=function(){
 const n=(S.subs||[]).length,r=_s.apply(this,arguments);
 const fin=()=>{try{
  const b=(S.subs||[])[(S.subs||[]).length-1];if(!b||(S.subs||[]).length<=n)return;
  const e=exFind(b.eid),s=(S.students||[]).find(x=>x.id==b.sid);if(!e||!s||!e.courseId)return;
  let g=(s.gr||{})[e.courseId];
  if(!(g&&g.fin)&&window.zt39)window.zt39(b);          /* احتياط: تقييم فوري إن لم يتم */
  g=(s.gr||{})[e.courseId];
  if(g&&g.fin&&!g.man&&!g.rel&&!window.PUB270){g.rel=1;g.relDate=today();save();try{sync()}catch(x){}}   /* نشر فوري بلا انتظار */
  if(window.refreshAll)try{window.refreshAll(true)}catch(x){}
  go();
 }catch(x){console.error('v45',x)}};
 if(r&&typeof r.then=='function')r.then(fin);else fin();
 return r};
window.exSub=w;try{exSub=w}catch(e){}
}catch(e){console.error('v45',e)}})();
