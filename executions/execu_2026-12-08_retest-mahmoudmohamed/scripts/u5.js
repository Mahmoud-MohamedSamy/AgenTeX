// node u5.js <app> <mode>  mode: errors | suggest | plain | failupload
const {open,openHelp,SS,red}=require('./uihelp');const fs=require('fs');
const [app,mode]=process.argv.slice(2);const host=`https://staging-${app}.taviportal.com`;
(async()=>{const {b,p,errs}=await open('ndc-staging-owner');const o={app,mode};const all=[];let submitAt=0;
p.on('request',r=>{if(/crm\.taviportal\.com\/api/.test(r.url()))all.push({t:Date.now(),m:r.method(),u:r.url().replace(/.*public\//,'').replace(/hw1\.[\w.-]+|hc1\.[\w.-]+/,'K').slice(0,90)})});
p.on('request',r=>{if(/submissions/.test(r.url())&&r.method()==='POST'){try{const b=JSON.parse(r.postData()||'{}');o.submitBodyKeys=Object.keys(b).join(',');o.submitContext=red(JSON.stringify(b.context||b.client_context||b.reported||b.meta||null)).replace(/[w.+-]+@[w.-]+/g,'<email>').slice(0,900);o.fileIds=b.file_ids}catch(e){o.bodyErr=e.message}}});
if(mode==='failupload')await p.route(/\/(uploads|files|attachments)/,r=>{if(r.request().url().includes('crm.taviportal.com'))return r.abort();return r.continue()});
const f=await openHelp(p,host,{path:app==='crm'?'/?q=secret123#partX':app==='desk'?'/hq?q=secret123#partX':'/'});if(!f)throw new Error('no widget');
if(mode==='errors'||mode==='failupload'){await p.evaluate(()=>{setTimeout(()=>{throw new Error('QA RT page error one')},10);setTimeout(()=>{throw new Error('QA RT page error two')},30);Promise.reject(new Error('QA RT page error three'))});await p.waitForTimeout(800)}
await f.getByText(/^Tickets$/).first().click();await p.waitForTimeout(2000);await f.getByText(/Submit a ticket/i).first().click();await p.waitForTimeout(2500);
o.sendsLine=(await f.locator('body').innerText()).match(/We also send[\s\S]*?request ids/)?.[0].replace(/\s+/g,' ');
const subj=`QA RT context ${app} ${mode}`;
if(mode==='suggest'){await f.locator('input[name=subject]').pressSequentially('reset password',{delay:50});await f.locator('textarea[name=description]').fill('QA RT 3189-06 keep me');await f.locator('select[name=priority]').selectOption({index:2});await p.waitForTimeout(3500);
 o.rows=await f.$$eval('[class*=suggestions__row]',e=>e.map(x=>x.innerText.split('\n')[0]));await p.screenshot({path:SS+`3189-06-live-widget-${app}-rows.png`});
 const before=await f.$$eval('input[name=subject],textarea,select',e=>e.map(x=>x.value));
 await f.locator('[class*=suggestions__row]').first().click();await p.waitForTimeout(3500);await p.screenshot({path:SS+`3189-06-live-widget-${app}-overlay.png`});
 o.overlay=await f.evaluate(()=>{const x=document.querySelector('[class*=suggested]');return x?(x.getAttribute('role')||'')+' | '+x.innerText.slice(0,80).replace(/\s+/g,' '):'none'});
 const c=f.locator('[class*=suggested] button[aria-label*=Close i], [class*=suggested] button:has-text("Back"), [class*=suggested] button:has-text("Close")').first();if(await c.count())await c.click();else await p.keyboard.press('Escape');await p.waitForTimeout(1500);
 const after=await f.$$eval('input[name=subject],textarea,select',e=>e.map(x=>x.value));o.kept=JSON.stringify(before)===JSON.stringify(after)?'all kept':'CHANGED '+JSON.stringify([before,after]);
 await f.locator('input[name=subject]').fill(subj);
}else{await f.locator('input[name=subject]').fill(subj);await f.locator('textarea[name=description]').fill('QA RT 3197 test ticket from the in-app Help menu, will be deleted.')}
if(mode==='errors'||mode==='failupload'){await f.getByRole('button',{name:/Include page errors/i}).click();await p.waitForTimeout(1500);
 o.errorList=(await f.locator('body').innerText()).match(/page errors[\s\S]{0,400}/i)?.[0].replace(/\s+/g,' ').slice(0,400);await p.screenshot({path:SS+`3197-05-stg-${app}-errors.png`});
 if(mode==='errors'){const rm=f.getByRole('button',{name:/remove/i});o.removeButtons=await rm.count();if(await rm.count()>=3){await rm.nth(1).click();await p.waitForTimeout(500);await rm.nth(1).click()}await p.waitForTimeout(800);o.afterRemove=(await f.locator('body').innerText()).match(/page errors[\s\S]{0,300}/i)?.[0].replace(/\s+/g,' ').slice(0,300)}}
const uploadsBefore=all.filter(x=>/upload|file|attach/i.test(x.u)).length;o.uploadCallsBeforeSubmit=all.filter(x=>/upload|attach|\/files/i.test(x.u)).map(x=>x.m+' '+x.u);o.pageUrl=p.url();
submitAt=Date.now();await f.getByRole('button',{name:/^Submit$/}).click();for(let i=0;i<45;i++){await p.waitForTimeout(1000);const tx=await f.locator('body').innerText();if(/We got your ticket|Couldn.t|could not|failed|try again/i.test(tx)&&!/Submitting/.test(tx))break}
o.afterSubmit=(await f.locator('body').innerText()).replace(/\s+/g,' ').slice(0,300);await p.screenshot({path:SS+`3197-stg-${app}-${mode}-submitted.png`});
o.callsAfterSubmit=all.filter(x=>x.t>=submitAt).map(x=>x.m+' '+x.u);o.pageErrs=errs.filter(e=>/QA RT/.test(e)).length;
fs.appendFileSync(require('path').resolve(__dirname,'../ledger.md'),`- ${new Date().toISOString().slice(0,19)} LIVE desk (from NDC-Staging ${app} Help): ticket "${subj}" by ndc-staging-owner — DELETE\n`);
console.log(JSON.stringify(o,null,1));await b.close()})().catch(e=>{console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
