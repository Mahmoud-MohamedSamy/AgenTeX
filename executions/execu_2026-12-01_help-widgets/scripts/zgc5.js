const {chromium}=require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/node_modules/playwright-core');const SP='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/zhw';const fs=require('fs');const EV=process.argv[2];
(async()=>{const b=await chromium.launch({channel:'msedge',headless:false});const o={};const net=[];try{const ctx=await b.newContext({storageState:SP+'/zstate2.json',viewport:{width:1440,height:900}});const page=await ctx.newPage();
page.on('response',async r=>{const u=r.url();const m=r.request().method();if(m!=='GET'&&/zohogc|gc/i.test(u))net.push(m+' '+u.replace(/^https:\/\/[^/]+/,'').slice(0,140)+' '+r.status()+' '+(await r.text().catch(()=>'')).slice(0,200))});
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/setup#setup/general/1467971000000006907/gc/flows',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await page.waitForTimeout(14000);
await page.keyboard.press('Escape');{const c=page.locator('i.icon-close-e');const n=await c.count();for(let i=0;i<n;i++)await c.nth(i).click({timeout:2000}).catch(()=>{})}await page.mouse.click(1380,860);await page.waitForTimeout(1500);await page.mouse.click(1420,120);await page.waitForTimeout(1500);
await page.getByText('Enable Guided Conversations',{exact:true}).first().click();await page.waitForTimeout(8000);
o.after1=(await page.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ').slice(-900);await page.screenshot({path:EV+'/z5-enable.png'});
// confirm dialogs if any
for(const t of ['Enable','Confirm','Proceed','Continue','Get Started']){const x=page.getByRole('button',{name:t,exact:true});if(await x.count()){await x.first().click().catch(()=>{});await page.waitForTimeout(8000);o['clicked_'+t]=1}}
await page.waitForTimeout(8000);o.after2=(await page.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ').slice(-900);await page.screenshot({path:EV+'/z6-after-enable.png'});o.url=page.url();o.net=net;
fs.writeFileSync(SP+'/zstate2.json',JSON.stringify(await ctx.storageState()));}catch(e){o.err=e.message.slice(0,300)}finally{await b.close()}console.log(JSON.stringify(o,null,1))})();
