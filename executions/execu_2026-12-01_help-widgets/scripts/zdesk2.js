const {chromium}=require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/node_modules/playwright-core');const SP='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/zhw';
(async()=>{const b=await chromium.launch({channel:'msedge',headless:false});const ctx=await b.newContext({storageState:SP+'/zstate.json',viewport:{width:1440,height:900}});const p=await ctx.newPage();
await p.goto('https://desk.zoho.com/agent',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await p.waitForTimeout(18000);
await p.getByPlaceholder('Enter your company name').fill('QA Anyware HW');await p.getByPlaceholder('Portal Name').fill('qaanywarehw');await p.getByPlaceholder('Enter your phone number').fill('+201000000000');
await p.getByRole('button',{name:'Create Zoho Desk account'}).click();await p.waitForTimeout(25000);
const t=(await p.innerText('body').catch(()=>'')).replace(/\s+/g,' ');console.log(JSON.stringify({url:p.url().replace(/[?].*/,''),text:t.slice(0,300),err:(t.match(/(already|invalid|not available|error)[^.]{0,80}/i)||[''])[0]}));
await p.screenshot({path:SP+'/desk2.png'});await ctx.storageState({path:SP+'/zstate2.json'});await b.close()})();
