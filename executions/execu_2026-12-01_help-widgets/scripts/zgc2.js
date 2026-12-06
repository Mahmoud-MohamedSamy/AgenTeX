const {chromium}=require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/node_modules/playwright-core');const SP='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/zhw';const fs=require('fs');const EV=process.argv[2];
(async()=>{const b=await chromium.launch({channel:'msedge',headless:false});const o={};try{const ctx=await b.newContext({storageState:SP+'/zstate2.json',viewport:{width:1440,height:900}});const page=await ctx.newPage();
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/setup',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await page.waitForTimeout(12000);o.url=page.url();
const t=(await page.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ');const i=t.search(/Guided/i);o.around=i>=0?t.slice(Math.max(0,i-300),i+300):t.slice(0,800);
o.links=await page.evaluate(()=>[...document.querySelectorAll('a')].filter(a=>/guided|gc|bot|zia/i.test(a.innerText+a.href)).map(a=>a.innerText.trim()+' -> '+a.getAttribute('href')).slice(0,20));
await page.screenshot({path:EV+'/z2-setup.png'});
const g=page.getByText(/Guided Conversations/i).first();if(await g.count()){await g.click();await page.waitForTimeout(10000);o.gcUrl=page.url();o.gcText=(await page.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ').slice(0,900);await page.screenshot({path:EV+'/z3-gc.png'})}
fs.writeFileSync(SP+'/zstate2.json',JSON.stringify(await ctx.storageState()));}catch(e){o.err=e.message.slice(0,300)}finally{await b.close()}console.log(JSON.stringify(o,null,1))})();
