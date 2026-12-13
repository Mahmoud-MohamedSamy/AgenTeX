// one browser session: all remaining staging-app checks. node u7.js
const {open,openHelp,SS,red}=require('./uihelp');const fs=require('fs'),path=require('path');
const L=s=>fs.appendFileSync(path.resolve(__dirname,'../ledger.md'),`- ${new Date().toISOString().slice(0,19)} ${s}\n`);
const body=async f=>(await f.locator('body').innerText()).replace(/\s+/g,' ');
(async()=>{const {b,ctx,p,errs}=await open('ndc-staging-owner');const R={};const all=[];
p.on('request',r=>{if(/crm\.taviportal\.com\/api/.test(r.url()))all.push({t:Date.now(),m:r.method(),u:r.url().replace(/.*public\//,'').replace(/hw1\.[\w.-]+|hc1\.[\w.-]+/,'K').slice(0,90)})});
let lastBody=null;const resps=[];p.on('response',async r=>{if(/\/(uploads|submissions)/.test(r.url())){let t='';try{t=(await r.text()).slice(0,220)}catch{}resps.push(new Date().toISOString().slice(11,19)+' '+r.request().method()+' '+r.status()+' '+r.url().replace(/.*\//,'').slice(0,30)+' '+t.replace(/[\w.+-]+@[\w.-]+/g,'<email>'))}});p.on('request',r=>{if(/submissions/.test(r.url())&&r.method()==='POST'){try{lastBody=JSON.parse(r.postData()||'{}')}catch{}}});
async function ticket(app,mode,pth){const o={};const t0=Date.now();
 if(mode==='failupload')await p.route(/crm\.taviportal\.com\/api\/.*\/uploads/,r=>r.abort());
 const f=await openHelp(p,`https://staging-${app}.taviportal.com`,{path:pth||'/'});if(!f){await p.screenshot({path:SS+`u7-${app}-nowidget.png`});return{err:'no widget'}}
 if(mode!=='suggest'){await p.evaluate(()=>{setTimeout(()=>{throw new Error('QA RT page error one')},10);setTimeout(()=>{throw new Error('QA RT page error two')},30);Promise.reject(new Error('QA RT page error three'))});await p.waitForTimeout(800)}
 await f.getByText(/^Tickets$/).first().click();await p.waitForTimeout(2000);await f.getByText(/Submit a ticket/i).first().click();await p.waitForTimeout(2500);
 o.sends=(await body(f)).match(/We also send.*?request ids/)?.[0];
 const subj=`QA RT context ${app} ${mode}`;
 if(mode==='suggest'){await f.locator('input[name=subject]').pressSequentially('reset password',{delay:50});await f.locator('textarea[name=description]').fill('QA RT 3189-06 keep me');await f.locator('select[name=priority]').selectOption({index:2});await p.waitForTimeout(3500);
  o.rows=await f.$$eval('[class*=suggestions__row]',e=>e.map(x=>x.innerText.split('\n')[0]));await p.screenshot({path:SS+`3189-06-live-widget-${app}-rows.png`});
  const before=await f.$$eval('input[name=subject],textarea,select',e=>e.map(x=>x.value));
  if(o.rows.length){await f.locator('[class*=suggestions__row]').first().click();await p.waitForTimeout(3500);await p.screenshot({path:SS+`3189-06-live-widget-${app}-overlay.png`});
   o.overlay=await f.evaluate(()=>{const x=document.querySelector('[class*=suggested]');return x?(x.getAttribute('role')||'')+' | '+x.innerText.slice(0,80).replace(/\s+/g,' '):'none'});
   const c=f.locator('[class*=suggested] button').filter({hasText:/close|back/i}).or(f.locator('[class*=suggested] button[aria-label*=lose i]')).first();if(await c.count())await c.click();else await p.keyboard.press('Escape');await p.waitForTimeout(1500)}
  const after=await f.$$eval('input[name=subject],textarea,select',e=>e.map(x=>x.value));o.kept=JSON.stringify(before)===JSON.stringify(after)?'all kept':'CHANGED '+JSON.stringify([before,after]);
  await f.locator('input[name=subject]').fill(subj);
 }else{await f.locator('input[name=subject]').fill(subj);await f.locator('textarea[name=description]').fill('QA RT 3197 test ticket from the in-app Help menu, will be deleted.');
  await f.getByRole('button',{name:/Include page errors/i}).click();await p.waitForTimeout(1500);o.errorList=(await body(f)).match(/Page errors \(\d\).*?(?=Screenshots and page errors)/)?.[0];
  if(mode==='errors'){const rm=f.getByRole('button',{name:/remove/i});if(await rm.count()>=3){await rm.nth(1).click();await p.waitForTimeout(400);await rm.nth(1).click();await p.waitForTimeout(600)}o.afterRemove=(await body(f)).match(/Page errors \(\d\).*?(?=Screenshots and page errors)/)?.[0];await p.screenshot({path:SS+`3197-05-stg-${app}-errors-left.png`})}}
 o.uploadsBeforeSubmit=all.filter(x=>x.t>=t0&&/uploads/.test(x.u)).length;const ts=Date.now();lastBody=null;
 await f.getByRole('button',{name:/^Submit$/}).click();
 for(let i=0;i<60;i++){await p.waitForTimeout(1000);const tx=await body(f);if(/We got your ticket/.test(tx)||(/couldn.t attach|could not attach|failed/i.test(tx)&&!/Submitting/.test(tx)))break}
 o.result=(await body(f)).slice(0,260);await p.screenshot({path:SS+`3197-stg-${app}-${mode}-result.png`});
 o.callsAfterSubmit=all.filter(x=>x.t>=ts).map(x=>x.m+' '+x.u);
 if(lastBody){o.submitKeys=Object.keys(lastBody).join(',');o.context=red(JSON.stringify(lastBody.context??lastBody.client_context??null)).replace(/[\w.+-]+@[\w.-]+/g,'<email>').slice(0,700);o.fileIds=(lastBody.file_ids||[]).length}
 if(mode==='failupload')await p.unroute(/crm\.taviportal\.com\/api\/.*\/uploads/);
 L(`LIVE desk (from NDC-Staging ${app} Help): ticket "${subj}" by ndc-staging-owner — DELETE`);return o}
for(const [app,mode,pth] of JSON.parse(process.env.RUNS)){try{R[app+'-'+mode]=await ticket(app,mode,pth)}catch(e){R[app+'-'+mode]={err:e.message.split('\n')[0].slice(0,160)};await p.screenshot({path:SS+`u7-${app}-err.png`}).catch(()=>{})}}
R.resps=resps;if(process.env.ONLY){console.log(JSON.stringify(R,null,1));await require('./uihelp').saveState(p.context());await b.close();return}
// 3195-01 launcher after close, 3195-05 load failure
try{const o=R.launcher={};const f=await openHelp(p,'https://staging-crm.taviportal.com');await f.getByRole('button',{name:/close help/i}).click().catch(()=>{});await p.waitForTimeout(2000);await p.screenshot({path:SS+'3195-01-stg-crm-closed.png'});
 o.visibleIframes=await p.evaluate(()=>{const out=[];const walk=r=>{r.querySelectorAll('*').forEach(e=>{if(e.shadowRoot)walk(e.shadowRoot);if(e.tagName==='IFRAME'||/launcher/i.test(String(e.className)+e.id)){const rc=e.getBoundingClientRect();if(rc.width>0&&rc.height>0&&getComputedStyle(e).visibility!=='hidden')out.push(e.tagName+' '+String(e.className||e.id).slice(0,40)+' '+Math.round(rc.x)+','+Math.round(rc.y)+' '+Math.round(rc.width)+'x'+Math.round(rc.height))}})};walk(document);return out});
}catch(e){R.launcher={err:e.message.slice(0,120)}}
try{const o=R.loadFail={};await p.goto('https://staging-omnichannel.taviportal.com/',{waitUntil:'domcontentloaded'});await p.waitForTimeout(8000);
 await p.route(/crm\.taviportal\.com\/embed\/help\/hw1/,r=>r.abort());const h=p.locator('button[aria-label="Help"][aria-haspopup="menu"]');if(await h.count()){await h.first().click();await p.getByRole('menuitem',{name:/get help/i}).first().click()}else await p.locator('button[aria-label="Get help"]').first().click();
 await p.waitForTimeout(6000);o.msg=(await p.locator('body').innerText()).match(/Help can.t load[^\n]*|couldn.t load[^\n]*/i)?.[0]||'none';await p.screenshot({path:SS+'3195-05-stg-loadfail.png'});
 await p.unroute(/crm\.taviportal\.com\/embed\/help\/hw1/);const nav0=await p.evaluate(()=>performance.getEntriesByType('navigation')[0]?.startTime+':'+performance.timeOrigin);
 const tr=p.getByRole('button',{name:/try again/i}).or(p.getByRole('menuitem',{name:/try again/i}));o.tryAgain=await tr.count();if(o.tryAgain)await tr.first().click();else{const h2=p.locator('button[aria-label="Help"][aria-haspopup="menu"]');if(await h2.count()){await h2.first().click();await p.waitForTimeout(600);o.menuAfter=(await p.locator('[role=menu]').allInnerTexts()).join('|').replace(/\s+/g,' ');const t2=p.getByRole('menuitem',{name:/try again|get help/i});if(await t2.count())await t2.first().click()}}
 await p.waitForTimeout(9000);o.widgetAfter=!!p.frames().find(x=>x.url().includes('/embed/help/app'));o.sameDocument=nav0===await p.evaluate(()=>performance.getEntriesByType('navigation')[0]?.startTime+':'+performance.timeOrigin);await p.screenshot({path:SS+'3195-05-stg-tryagain.png'});
}catch(e){R.loadFail={...(R.loadFail||{}),err:e.message.split('\n')[0].slice(0,160)}}
R.errs=errs.filter(e=>!/QA RT|401|503|GSI/.test(e)).slice(0,6);console.log(JSON.stringify(R,null,1));await require('./uihelp').saveState(p.context());await b.close()})().catch(e=>{console.error('ERR',e.message);process.exit(1)});
