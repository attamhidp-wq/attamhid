/* v455: منع النسخة القديمة — تحديث عامل الخدمة ومسح كاش القشرة القديم وفحص الإصدار */
(function(){try{
 if(navigator.serviceWorker&&navigator.serviceWorker.getRegistration)
  navigator.serviceWorker.getRegistration().then(function(r){if(r)r.update()}).catch(function(){});
 if(window.caches&&caches.keys)caches.keys().then(function(K){K.forEach(function(k){if(/^ati-(shell|asset)-/.test(k)&&k.indexOf('v455')<0)caches.delete(k)})}).catch(function(){});
 if(!sessionStorage.getItem('v455chk')){sessionStorage.setItem('v455chk','1');
  fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){
   if(j&&j.v&&j.v!=='v455'&&!sessionStorage.getItem('v455rel')){sessionStorage.setItem('v455rel','1');setTimeout(function(){location.reload()},500)}
  }).catch(function(){});}
}catch(e){}})();
