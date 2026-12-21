const http=require('http'),zlib=require('zlib'),fs=require('fs'),path=require('path');
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/tmp/pw/node_modules/playwright-core'))}
const root=process.cwd(),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.woff':'font/woff','.woff2':'font/woff2','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const srv=http.createServer((req,res)=>{let u=decodeURIComponent(new URL(req.url,'http://x').pathname);if(u==='/')u='/index.html';const f=path.join(root,u);if(fs.existsSync(f)===false||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end()}res.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream','cache-control':'public, max-age=600','content-encoding':'gzip'});fs.createReadStream(f).pipe(zlib.createGzip()).pipe(res)});
async function scenario(browser,name,setup){
 const ctx=await browser.newContext({viewport:{width:412,height:915},deviceScaleFactor:2.625,isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (Linux; Android 13; moto g power) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36'});
 const page=await ctx.newPage();let navs=0,errs=[];page.on('pageerror',e=>errs.push(String(e).slice(0,160)));page.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,160))});page.on('framenavigated',f=>{if(f===page.mainFrame())navs++});
 const cdp=await ctx.newCDPSession(page);
 await cdp.send('Network.enable');await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:1.6*1024*1024/8,uploadThroughput:750*1024/8});
 await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
 await page.addInitScript(()=>{try{const k='__scenes';let a=JSON.parse(sessionStorage.getItem(k)||'[]');window.__t0=Date.now();setInterval(()=>{try{const gate=!!document.getElementById('ati-gate');const el=document.querySelector('body>*:not(#ati-gate)');const vis=el?getComputedStyle(el).visibility:'none';a.push({t:Date.now()-window.__t0,scene:gate?'gate':vis,href:location.search});sessionStorage.setItem(k,JSON.stringify(a.slice(-400)))}catch(e){}},50)}catch(e){}});
 if(setup)await setup(ctx,page);
 const t0=Date.now();await page.goto('http://127.0.0.1:8903/',{waitUntil:'commit',timeout:120000});
 let revealMs=null;try{await page.waitForFunction(()=>!document.getElementById('ati-gate')&&document.body&&getComputedStyle(document.querySelector('body>*:not(#ati-gate)')).visibility!=='hidden',{timeout:90000});revealMs=Date.now()-t0}catch(e){}
 await page.waitForTimeout(3000);
 const data=await page.evaluate(()=>{const p=performance.getEntriesByType('paint').map(e=>[e.name,Math.round(e.startTime)]);const nav=performance.getEntriesByType('navigation')[0];return{build:window.__BUILD__,href:location.href,paint:p,domContentLoaded:nav?Math.round(nav.domContentLoadedEventEnd):null,load:nav?Math.round(nav.loadEventEnd):null,version:performance.getEntriesByType('resource').filter(e=>e.name.includes('version')).map(e=>[Math.round(e.startTime),Math.round(e.responseEnd),e.transferSize]),scenes:JSON.parse(sessionStorage.getItem('__scenes')||'[]')}}).catch(e=>({err:e.message}));
 const scenes=data.scenes||[];const visible=scenes.filter(s=>s.scene==='visible');
 console.log(JSON.stringify({name,navs,revealMs,build:data.build,href:data.href,paint:data.paint,domContentLoaded:data.domContentLoaded,load:data.load,firstVisibleSampleMs:visible.length?visible[0].t:null,visibleBeforeFinalNav:visible.filter(s=>s.href!==new URL(data.href).search).length,samples:scenes.length,version:data.version,errors:errs.slice(0,8)}));
 return{ctx,page};
}
(async()=>{await new Promise(r=>srv.listen(8903,r));const browser=await chromium.launch();
 const first=await scenario(browser,'first');
 const page=first.page;let navs=0,errs=[];page.on('pageerror',e=>errs.push(String(e).slice(0,160)));page.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,160))});page.on('framenavigated',f=>{if(f===page.mainFrame())navs++});const t0=Date.now();await page.reload({waitUntil:'commit',timeout:120000});let revealMs=null;try{await page.waitForFunction(()=>!document.getElementById('ati-gate'),{timeout:90000});revealMs=Date.now()-t0}catch(e){}await page.waitForTimeout(2000);console.log(JSON.stringify({name:'repeat',navs,revealMs,build:await page.evaluate(()=>window.__BUILD__)}));await first.ctx.close();
 await scenario(browser,'old-return',async(ctx,page)=>{await page.route('**/version.json',r=>r.fulfill({contentType:'application/json',body:JSON.stringify({v:'v504'})}))});
 await browser.close();srv.close();})().catch(e=>{console.error(e);process.exit(1)});
