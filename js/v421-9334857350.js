/* v421: إجبار تغيير كلمة المرور الأولى لكل حساب — فحص الجلسة المحفوظة/المستعادة */
(function(){try{var C=window.__c51;if(!C||!C.V5)return;var busy=false,done=false;
async function chk421(){if(busy||done)return;busy=true;try{
 if(typeof sb==="undefined"||!sb||typeof C.V5.fn63!=="function")return;
 var ss=(await sb.auth.getSession()).data.session;if(!ss)return;
 if(C.V5.mc63){done=true;return}
 var r=await C.V5.fn63({action:"mc_status"});
 if(r&&r.ok&&r.must_change){var st={role:r.role,ref:r.ref_id,units:null};C.V5.mc63=st;
  try{sessionStorage.setItem("mc63",JSON.stringify(st))}catch(e){}
  try{me=null}catch(e){}
  if(location.hash!=="#/pwchange")location.hash="#/pwchange";
  try{go()}catch(e){}
 }else if(r&&r.ok){done=true}
}catch(e){}finally{busy=false}}
C.V5.mcCheck421=chk421;
setTimeout(chk421,800);setTimeout(chk421,3000);setTimeout(chk421,8000);
window.addEventListener("hashchange",function(){if(!done)setTimeout(chk421,50)});
}catch(e){}})();
