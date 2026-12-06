const {chromium}=require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/node_modules/playwright-core');const SP='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/zhw';const fs=require('fs');const EV=process.argv[2];
(async()=>{const b=await chromium.launch({channel:'msedge',headless:false});const o={};const net=[];try{const ctx=await b.newContext({storageState:SP+'/zstate2.json',viewport:{width:1440,height:900}});const page=await ctx.newPage();
page.on('response',async r=>{const u=r.url();if(/gc\.zoho|\/gc\/|zohogc|flow/i.test(u)&&!/\.(js|css|png|svg|woff)/.test(u))net.push(r.request().method()+' '+u.replace(/^https:\/\/[^/]+/,'').slice(0,130)+' '+r.status()+' '+(r.request().postData()||'').slice(0,150)+' => '+(await r.text().catch(()=>'')).slice(0,250))});
await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/setup#setup/general/1467971000000006907/gc/flows',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await page.getByText('Create Flow',{exact:true}).first().waitFor({timeout:60000});
await page.getByText('Create Flow',{exact:true}).first().click();await page.waitForTimeout(5000);
o.dialog=(await page.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ').slice(-900);await page.screenshot({path:EV+'/z8-create.png'});
o.inputs=await page.evaluate(()=>[...document.querySelectorAll('input,textarea,select,[role=combobox]')].filter(e=>e.offsetParent).map(e=>(e.getAttribute('placeholder')||e.getAttribute('aria-label')||e.name||e.tagName)+'|'+e.type));
o.net=net.slice(-12);
fs.writeFileSync(SP+'/zstate2.json',JSON.stringify(await ctx.storageState()));}catch(e){o.err=e.message.slice(0,300)}finally{await b.close()}console.log(JSON.stringify(o,null,1))})();
