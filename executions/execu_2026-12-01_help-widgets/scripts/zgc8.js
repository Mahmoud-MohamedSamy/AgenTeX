const {chromium}=require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/node_modules/playwright-core');const SP='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/zhw';const fs=require('fs');const EV=process.argv[2];
const txt=p=>p.evaluate(()=>document.body.innerText.replace(/\s+/g,' '));
(async()=>{const b=await chromium.launch({channel:'msedge',headless:false});const o={};const net=[];try{const ctx=await b.newContext({storageState:SP+'/zstate2.json',viewport:{width:1440,height:900}});const page=await ctx.newPage();
page.on('response',async r=>{const u=r.url();const m=r.request().method();if(m!=='GET'&&/\/gc\//i.test(u))net.push(m+' '+u.replace(/^https:\/\/[^/]+/,'').slice(0,130)+' '+r.status()+' '+(r.request().postData()||'').slice(0,200)+' => '+(await r.text().catch(()=>'')).slice(0,200))});
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/setup',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await page.waitForTimeout(12000);
{const c=page.locator('i.icon-close-e');const n=await c.count();for(let i=0;i<n;i++)await c.nth(i).click({timeout:2000}).catch(()=>{})}
await page.locator('[data-title="Guided Conversations"]').first().click().catch(()=>{});await page.waitForTimeout(3000);
await page.getByText('GC Flows',{exact:true}).first().click().catch(e=>o.e1=e.message.slice(0,80));
for(let i=0;i<20;i++){await page.waitForTimeout(2000);if((await txt(page)).includes('Create Flow'))break}
await page.mouse.click(1380,860);await page.waitForTimeout(1000);
await page.getByText('Create Flow',{exact:true}).first().click();await page.waitForTimeout(4000);
await page.getByText('Custom flow',{exact:true}).first().click();await page.waitForTimeout(6000);
o.s1=(await txt(page)).slice(-700);await page.screenshot({path:EV+'/z9-custom.png'});
o.inputs=await page.evaluate(()=>[...document.querySelectorAll('input,textarea')].filter(e=>e.offsetParent).map(e=>(e.getAttribute('placeholder')||e.getAttribute('aria-label')||e.name)+'|'+e.type));
o.net=net;
fs.writeFileSync(SP+'/zstate2.json',JSON.stringify(await ctx.storageState()));}catch(e){o.err=e.message.slice(0,300);await (await b.contexts()[0]?.pages()[0])?.screenshot({path:EV+'/z9-err.png'}).catch(()=>{})}finally{await b.close()}console.log(JSON.stringify(o,null,1))})();
