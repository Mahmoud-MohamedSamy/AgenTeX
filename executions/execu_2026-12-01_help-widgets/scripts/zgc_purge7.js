const {chromium}=require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/node_modules/playwright-core');const SP='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/zhw';const fs=require('fs');const EV=process.argv[2];
const txt=p=>p.evaluate(()=>document.body.innerText.replace(/\s+/g,' '));
const api=(page,m,u,body)=>page.evaluate(async([m,u,body])=>{const c=(document.cookie.match(/crmcsr=([^;]+)/)||[])[1];const r=await fetch(u,{method:m,headers:{'X-ZCSRF-TOKEN':'crmcsrfparam='+c,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined,credentials:'include'});return r.status+' '+(await r.text()).slice(0,160)},[m,u,body]);
const CNT='/supportapi/api/v1/gc/guides/count?orgId=950158207&categoryId=1467971000000006907&categoryType=desk';const ST='/supportapi/zd/qaanywarehw/api/v1/zohogc/updateGCStatus?orgId=949796069';
(async()=>{const b=await chromium.launch({channel:'msedge',headless:false});const o={};let page;try{const ctx=await b.newContext({storageState:SP+'/zstate2.json',viewport:{width:1440,height:900}});page=await ctx.newPage();
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/setup',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await page.waitForTimeout(12000);
o.en=await api(page,'POST',ST,{status:'enabled'});
let ok=false;for(let t=0;t<4&&!ok;t++){await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/setup#setup/general/1467971000000006907/gc/flows',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});ok=await page.locator('[data-id=deletedFlows_Tab]').first().waitFor({timeout:60000}).then(()=>true).catch(()=>false);if(!ok)await page.reload().catch(()=>{})}
if(!ok)throw new Error('flows page did not load');

await page.waitForTimeout(3000);await page.locator('[data-id=deletedFlows_Tab]').first().dispatchEvent('click');await page.screenshot({path:EV+'/zp4b.png'});
const row=page.getByText('QA GC compare flow',{exact:true}).first();await row.waitFor({timeout:30000});const modal=await page.getByText('A decade of customer happiness').first().waitFor({timeout:20000}).then(()=>true).catch(()=>false);o.modal=modal;await page.waitForTimeout(2000);o.hid=await page.evaluate(()=>{let n=0;for(const e of document.querySelectorAll('body *')){const s=getComputedStyle(e);if((s.position==='fixed'||s.position==='absolute')&&/decade of customer happiness/i.test(e.innerText||'')&&!e.querySelector('[data-id=deletedFlows_Tab]')){e.style.display='none';n++}}for(const e of document.querySelectorAll('body *')){const s=getComputedStyle(e);const r=e.getBoundingClientRect();if(s.position==='fixed'&&r.width>1000&&r.height>700&&!e.querySelector('[data-id=deletedFlows_Tab]')&&!(e.innerText||'').trim()){e.style.display='none';n++}}return n});await page.waitForTimeout(1000);await page.screenshot({path:EV+'/zp4c.png'});
await row.hover();await page.waitForTimeout(1000);
const rb=await row.boundingBox();o.rowY=rb&&Math.round(rb.y+rb.height/2);
if(!rb||Math.abs(rb.y+rb.height/2-380)>15)throw new Error('row not where expected '+JSON.stringify(rb));
await page.mouse.click(1380,380);
await page.getByText('Proceed to delete?').waitFor({timeout:15000});await page.screenshot({path:EV+'/zp5-confirm.png'});
await page.getByText('Delete',{exact:true}).last().click();await page.waitForTimeout(5000);
o.cnt=await api(page,'GET',CNT);await page.screenshot({path:EV+'/zp6-after-purge.png'});
}catch(e){o.err=e.message.slice(0,300);if(page){await page.screenshot({path:EV+'/zp-err.png'}).catch(()=>{});o.at=(await txt(page).catch(()=>'')).slice(-300)}}finally{if(page){o.off=await api(page,'POST',ST,{status:'disabled'}).catch(e=>e.message);o.st=await api(page,'GET','/supportapi/zd/qaanywarehw/api/v1/zohogc?orgId=949796069').catch(()=>'')}await b.close()}console.log(JSON.stringify(o,null,1))})();
