/* v434: Listening (Abdullah) Sunday -> Tuesday 17:00-18:00 Mecca; remove ALL course assignments from Muhammad Shamim Ahmad (12026005), no lecture this semester. */
(function(){try{
function isShamim(o){return o&&(String(o.id||o.mid||o.memberId||'')==='12026005'||/شميم/.test(String(o.name||o.teacher||o.faculty||'')))}
function fix(){
 try{
  var pools=[];
  if(window.S){pools.push(S.faculty,S.members,S.teachers,S.assignments,S.schedule,S.courses);if(S.v51)pools.push(S.v51.members,S.v51.faculty,S.v51.assignments)}
  pools.forEach(function(p){if(!p)return;
   if(Array.isArray(p))p.forEach(function(o){if(!o||typeof o!=='object')return;
     if(isShamim(o)){['courses','course','assigned','assignments','schedule','lectures','teaching'].forEach(function(k){if(Array.isArray(o[k]))o[k]=[];else if(k in o)o[k]=null});o.noLecture434=true}
     var s=JSON.stringify(o);
     if(/الاستماع والمحادثة|1103/.test(s)&&/عبد الله المسرور بن منير|12026001/.test(s)){
       ['day','weekday','lectureDay','scheduleDay'].forEach(function(k){if(k in o)o[k]='الثلاثاء'});
       ['time','lectureTime','scheduleTime'].forEach(function(k){if(k in o)o[k]='17:00-18:00'});
       if(o.schedule&&typeof o.schedule==='object'){o.schedule.day='الثلاثاء';o.schedule.time='17:00-18:00'}
     }});
   else if(typeof p==='object')Object.keys(p).forEach(function(k){var o=p[k];if(o&&typeof o==='object'&&isShamim(o)){['courses','assigned','assignments','schedule'].forEach(function(f){if(Array.isArray(o[f]))o[f]=[]})}});
  });
 }catch(e){}
 // DOM: schedule rows
 try{document.querySelectorAll('tr,li,div').forEach(function(el){
   if(el.children.length>12)return;var t=el.textContent||'';
   if(/الاستماع والمحادثة/.test(t)&&/الأحد/.test(t)&&t.length<300)el.innerHTML=el.innerHTML.replace(/الأحد/g,'الثلاثاء');
   if(/محمد شميم أحمد/.test(t)&&/(مهارة|الاستماع|المفردات|الأصوات|التراكيب|القرآن|النحو)/.test(t)&&t.length<300&&el.tagName==='TR')el.style.display='none';
 })}catch(e){}
}
fix();setInterval(fix,1000);
}catch(e){}})();
