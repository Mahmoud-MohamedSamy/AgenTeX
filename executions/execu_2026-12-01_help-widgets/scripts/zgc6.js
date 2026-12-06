const {chromium}=require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/node_modules/playwright-core');const SP='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/zhw';const fs=require('fs');const EV=process.argv[2];
(async()=>{const b=await chromium.launch({channel:'msedge',headless:false});const o={};try{const ctx=await b.newContext({storageState:SP+'/zstate2.json',viewport:{width:1440,height:900}});const page=await ctx.newPage();
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/setup#setup/general/1467971000000006907/gc/flows',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await page.waitForTimeout(25000);
await page.keyboard.press('Escape');{const c=page.locator('i.icon-close-e');const n=await c.count();for(let i=0;i<n;i++)await c.nth(i).click({timeout:2000}).catch(()=>{})}
o.frames=page.frames().map(f=>f.url().slice(0,120));
for(const f of page.frames()){if(f===page.mainFrame())continue;const t=await f.evaluate(()=>document.body.innerText).catch(()=>'');if(t.trim())o['frame:'+f.url().slice(0,60)]=t.replace(/\s+/g,' ').slice(0,800)}
await page.screenshot({path:EV+'/z7-flows.png'});
fs.writeFileSync(SP+'/zstate2.json',JSON.stringify(await ctx.storageState()));}catch(e){o.err=e.message.slice(0,300)}finally{await b.close()}console.log(JSON.stringify(o,null,1))})();
